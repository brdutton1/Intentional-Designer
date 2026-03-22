"""Main carousel agent — orchestrates research, rendering, and publishing."""

from pathlib import Path

import yaml

from .publisher import publish_carousel
from .renderer import render_carousel
from .researcher import refine_content, research_topic


DEFAULT_CONFIG_PATH = Path(__file__).parent.parent / "config" / "default.yaml"


def load_config(config_path: str | None = None) -> dict:
    """Load configuration from YAML file."""
    path = Path(config_path) if config_path else DEFAULT_CONFIG_PATH
    with open(path) as f:
        return yaml.safe_load(f)


def build_carousel(
    topic: str,
    context: str = "",
    tone: str = "professional",
    config_path: str | None = None,
    publish_to: list[str] | None = None,
) -> dict:
    """End-to-end carousel creation: research → refine → render → publish.

    Args:
        topic: The topic to create a carousel about.
        context: Optional angle or additional context.
        tone: Content tone — professional, casual, bold, educational.
        config_path: Path to config YAML (uses default if None).
        publish_to: List of platforms to publish to, or None for render-only.

    Returns:
        Dict with research data, slide paths, and publish results.
    """
    config = load_config(config_path)
    brand = config["brand"]
    carousel = config["carousel"]
    output_dir = config["output"]["directory"]

    # Step 1: Research the topic
    print(f"🔍 Researching: {topic}")
    research = research_topic(topic, context)
    print(f"   Found {len(research['key_points'])} key points")

    # Step 2: Refine content for the target tone
    print(f"✍️  Refining content ({tone} tone)")
    refined = refine_content(research, tone)

    # Step 3: Render slides
    print("🎨 Rendering carousel slides")
    slides = render_carousel(refined, brand, carousel, output_dir)
    print(f"   Generated {len(slides)} slides")

    result = {
        "topic": refined["topic"],
        "research": refined,
        "slides": slides,
        "slide_count": len(slides),
    }

    # Step 4: Publish (if requested)
    if publish_to:
        caption = f"{refined['hook']}\n\n{refined['topic']}"
        hashtags = refined.get("hashtags", [])
        print(f"📤 Publishing to: {', '.join(publish_to)}")
        pub_results = publish_carousel(slides, caption, hashtags, publish_to)
        result["publish_results"] = pub_results
        for pr in pub_results:
            status = "✅" if pr["status"] == "published" else "❌"
            print(f"   {status} {pr['platform']}: {pr['status']}")
    else:
        print("📁 Slides saved locally (no publishing requested)")

    return result
