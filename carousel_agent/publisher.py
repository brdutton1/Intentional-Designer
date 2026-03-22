"""Publishing module — uploads carousels to social platforms."""

import os
from pathlib import Path

import requests


class PublishError(Exception):
    """Raised when a publishing operation fails."""


def publish_instagram(
    slide_paths: list[str],
    caption: str,
    hashtags: list[str],
) -> dict:
    """Publish a carousel to Instagram via the Graph API.

    Requires INSTAGRAM_ACCESS_TOKEN and INSTAGRAM_BUSINESS_ACCOUNT_ID
    environment variables.

    Args:
        slide_paths: List of image file paths for the carousel.
        caption: Post caption text.
        hashtags: List of hashtags to append.

    Returns:
        Dict with creation_id and status.
    """
    access_token = os.environ.get("INSTAGRAM_ACCESS_TOKEN")
    account_id = os.environ.get("INSTAGRAM_BUSINESS_ACCOUNT_ID")

    if not access_token or not account_id:
        raise PublishError(
            "Instagram credentials not configured. "
            "Set INSTAGRAM_ACCESS_TOKEN and INSTAGRAM_BUSINESS_ACCOUNT_ID in .env"
        )

    base_url = f"https://graph.facebook.com/v18.0/{account_id}"
    full_caption = f"{caption}\n\n{' '.join(f'#{h}' for h in hashtags)}"

    # Step 1: Create individual media containers for each slide
    children_ids = []
    for path in slide_paths:
        if not Path(path).exists():
            raise PublishError(f"Slide file not found: {path}")

        # In production, images need to be hosted at a public URL.
        # This placeholder shows the API flow — you'd upload to a CDN first.
        resp = requests.post(
            f"{base_url}/media",
            data={
                "image_url": path,  # Replace with public URL in production
                "is_carousel_item": "true",
                "access_token": access_token,
            },
            timeout=30,
        )
        resp.raise_for_status()
        children_ids.append(resp.json()["id"])

    # Step 2: Create the carousel container
    resp = requests.post(
        f"{base_url}/media",
        data={
            "media_type": "CAROUSEL",
            "children": ",".join(children_ids),
            "caption": full_caption,
            "access_token": access_token,
        },
        timeout=30,
    )
    resp.raise_for_status()
    creation_id = resp.json()["id"]

    # Step 3: Publish the carousel
    resp = requests.post(
        f"{base_url}/media_publish",
        data={
            "creation_id": creation_id,
            "access_token": access_token,
        },
        timeout=30,
    )
    resp.raise_for_status()

    return {"platform": "instagram", "creation_id": creation_id, "status": "published"}


def publish_linkedin(
    slide_paths: list[str],
    caption: str,
    hashtags: list[str],
) -> dict:
    """Publish a carousel (as document post) to LinkedIn.

    Requires LINKEDIN_ACCESS_TOKEN and LINKEDIN_ORGANIZATION_ID
    environment variables.

    Args:
        slide_paths: List of image file paths for the carousel.
        caption: Post caption text.
        hashtags: List of hashtags to append.

    Returns:
        Dict with post_id and status.
    """
    access_token = os.environ.get("LINKEDIN_ACCESS_TOKEN")
    org_id = os.environ.get("LINKEDIN_ORGANIZATION_ID")

    if not access_token or not org_id:
        raise PublishError(
            "LinkedIn credentials not configured. "
            "Set LINKEDIN_ACCESS_TOKEN and LINKEDIN_ORGANIZATION_ID in .env"
        )

    full_caption = f"{caption}\n\n{' '.join(f'#{h}' for h in hashtags)}"

    # LinkedIn carousel posts use the document upload flow.
    # Step 1: Register an upload
    headers = {
        "Authorization": f"Bearer {access_token}",
        "Content-Type": "application/json",
        "X-Restli-Protocol-Version": "2.0.0",
    }

    register_body = {
        "registerUploadRequest": {
            "recipes": ["urn:li:digitalmediaRecipe:feedshare-document"],
            "owner": f"urn:li:organization:{org_id}",
            "serviceRelationships": [
                {
                    "relationshipType": "OWNER",
                    "identifier": "urn:li:userGeneratedContent",
                }
            ],
        }
    }

    resp = requests.post(
        "https://api.linkedin.com/v2/assets?action=registerUpload",
        json=register_body,
        headers=headers,
        timeout=30,
    )
    resp.raise_for_status()
    upload_data = resp.json()

    upload_url = upload_data["value"]["uploadMechanism"][
        "com.linkedin.digitalmedia.uploading.MediaUploadHttpRequest"
    ]["uploadUrl"]
    asset_urn = upload_data["value"]["asset"]

    # Step 2: Upload the first slide as document (PDF carousel recommended
    # for LinkedIn — in production, combine slides into a PDF)
    first_slide = slide_paths[0]
    with open(first_slide, "rb") as f:
        resp = requests.put(
            upload_url,
            data=f,
            headers={
                "Authorization": f"Bearer {access_token}",
                "Content-Type": "application/octet-stream",
            },
            timeout=60,
        )
        resp.raise_for_status()

    # Step 3: Create the post
    post_body = {
        "author": f"urn:li:organization:{org_id}",
        "lifecycleState": "PUBLISHED",
        "specificContent": {
            "com.linkedin.ugc.ShareContent": {
                "shareCommentary": {"text": full_caption},
                "shareMediaCategory": "ARTICLE",
                "media": [
                    {
                        "status": "READY",
                        "media": asset_urn,
                    }
                ],
            }
        },
        "visibility": {"com.linkedin.ugc.MemberNetworkVisibility": "PUBLIC"},
    }

    resp = requests.post(
        "https://api.linkedin.com/v2/ugcPosts",
        json=post_body,
        headers=headers,
        timeout=30,
    )
    resp.raise_for_status()

    return {
        "platform": "linkedin",
        "post_id": resp.json().get("id", "unknown"),
        "status": "published",
    }


PUBLISHERS = {
    "instagram": publish_instagram,
    "linkedin": publish_linkedin,
}


def publish_carousel(
    slide_paths: list[str],
    caption: str,
    hashtags: list[str],
    platforms: list[str],
) -> list[dict]:
    """Publish a carousel to one or more platforms.

    Args:
        slide_paths: List of rendered slide image paths.
        caption: Post caption.
        hashtags: List of hashtags.
        platforms: List of platform names to publish to.

    Returns:
        List of result dicts, one per platform.
    """
    results = []
    for platform in platforms:
        publisher = PUBLISHERS.get(platform)
        if not publisher:
            results.append(
                {"platform": platform, "status": "error", "message": f"Unknown platform: {platform}"}
            )
            continue
        try:
            result = publisher(slide_paths, caption, hashtags)
            results.append(result)
        except (PublishError, requests.RequestException) as e:
            results.append({"platform": platform, "status": "error", "message": str(e)})

    return results
