"""Slide renderer — generates carousel images from structured content."""

from pathlib import Path

from PIL import Image, ImageDraw, ImageFont


def _load_font(name: str, size: int) -> ImageFont.FreeTypeFont:
    """Attempt to load a TrueType font, falling back to default."""
    search_paths = [
        f"/usr/share/fonts/truetype/{name.lower()}.ttf",
        f"/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        f"/usr/share/fonts/TTF/{name}.ttf",
    ]
    for path in search_paths:
        if Path(path).exists():
            return ImageFont.truetype(path, size)
    # Fallback to default
    try:
        return ImageFont.truetype("DejaVuSans.ttf", size)
    except OSError:
        return ImageFont.load_default()


def _wrap_text(draw: ImageDraw.Draw, text: str, font: ImageFont.FreeTypeFont, max_width: int) -> list[str]:
    """Word-wrap text to fit within max_width pixels."""
    words = text.split()
    lines = []
    current_line = ""

    for word in words:
        test_line = f"{current_line} {word}".strip()
        bbox = draw.textbbox((0, 0), test_line, font=font)
        if bbox[2] - bbox[0] <= max_width:
            current_line = test_line
        else:
            if current_line:
                lines.append(current_line)
            current_line = word

    if current_line:
        lines.append(current_line)

    return lines


def _hex_to_rgb(hex_color: str) -> tuple[int, int, int]:
    """Convert hex color string to RGB tuple."""
    hex_color = hex_color.lstrip("#")
    return tuple(int(hex_color[i : i + 2], 16) for i in (0, 2, 4))


def render_cover_slide(
    title: str,
    hook: str,
    brand_config: dict,
    carousel_config: dict,
) -> Image.Image:
    """Render the cover (first) slide of a carousel."""
    w = carousel_config["width"]
    h = carousel_config["height"]
    pad = carousel_config["padding"]

    bg = _hex_to_rgb(brand_config["primary_color"])
    accent = _hex_to_rgb(brand_config["secondary_color"])
    text_color = (255, 255, 255)

    img = Image.new("RGB", (w, h), bg)
    draw = ImageDraw.Draw(img)

    # Accent bar at top
    draw.rectangle([(0, 0), (w, 12)], fill=accent)

    # Brand name
    brand_font = _load_font(brand_config.get("font_body", "Arial"), 24)
    draw.text((pad, pad), brand_config["name"].upper(), fill=accent, font=brand_font)

    # Title
    title_font = _load_font(brand_config.get("font_title", "Arial-Bold"), carousel_config["title_font_size"])
    title_lines = _wrap_text(draw, title, title_font, w - 2 * pad)
    y = h // 3
    for line in title_lines:
        draw.text((pad, y), line, fill=text_color, font=title_font)
        bbox = draw.textbbox((0, 0), line, font=title_font)
        y += (bbox[3] - bbox[1]) + 12

    # Hook subtitle
    y += 30
    body_font = _load_font(brand_config.get("font_body", "Arial"), carousel_config["body_font_size"])
    hook_lines = _wrap_text(draw, hook, body_font, w - 2 * pad)
    for line in hook_lines:
        draw.text((pad, y), line, fill=(*accent, 220), font=body_font)
        bbox = draw.textbbox((0, 0), line, font=body_font)
        y += (bbox[3] - bbox[1]) + 8

    # Swipe indicator
    swipe_font = _load_font(brand_config.get("font_body", "Arial"), 22)
    draw.text((w - pad - 150, h - pad), "SWIPE →", fill=accent, font=swipe_font)

    return img


def render_content_slide(
    slide_number: int,
    total_slides: int,
    heading: str,
    body: str,
    icon_hint: str,
    brand_config: dict,
    carousel_config: dict,
) -> Image.Image:
    """Render a content slide with heading and body text."""
    w = carousel_config["width"]
    h = carousel_config["height"]
    pad = carousel_config["padding"]

    bg = _hex_to_rgb(brand_config["background_color"])
    primary = _hex_to_rgb(brand_config["primary_color"])
    accent = _hex_to_rgb(brand_config["secondary_color"])

    img = Image.new("RGB", (w, h), bg)
    draw = ImageDraw.Draw(img)

    # Accent bar at top
    draw.rectangle([(0, 0), (w, 8)], fill=accent)

    # Slide counter
    counter_font = _load_font(brand_config.get("font_body", "Arial"), 20)
    draw.text((pad, pad), f"{slide_number}/{total_slides}", fill=(*primary, 150), font=counter_font)

    # Icon hint (emoji)
    icon_font = _load_font(brand_config.get("font_body", "Arial"), 64)
    draw.text((pad, h // 4 - 60), icon_hint, font=icon_font)

    # Heading
    title_font = _load_font(brand_config.get("font_title", "Arial-Bold"), carousel_config["title_font_size"])
    heading_lines = _wrap_text(draw, heading, title_font, w - 2 * pad)
    y = h // 4 + 30
    for line in heading_lines:
        draw.text((pad, y), line, fill=primary, font=title_font)
        bbox = draw.textbbox((0, 0), line, font=title_font)
        y += (bbox[3] - bbox[1]) + 10

    # Body text
    y += 30
    body_font = _load_font(brand_config.get("font_body", "Arial"), carousel_config["body_font_size"])
    body_lines = _wrap_text(draw, body, body_font, w - 2 * pad)
    for line in body_lines:
        draw.text((pad, y), line, fill=(*primary, 200), font=body_font)
        bbox = draw.textbbox((0, 0), line, font=body_font)
        y += (bbox[3] - bbox[1]) + 8

    # Brand watermark
    brand_font = _load_font(brand_config.get("font_body", "Arial"), 18)
    draw.text((pad, h - pad), brand_config["name"], fill=(*primary, 100), font=brand_font)

    return img


def render_cta_slide(
    cta_text: str,
    brand_config: dict,
    carousel_config: dict,
) -> Image.Image:
    """Render the final CTA (call-to-action) slide."""
    w = carousel_config["width"]
    h = carousel_config["height"]
    pad = carousel_config["padding"]

    bg = _hex_to_rgb(brand_config["secondary_color"])
    text_color = (255, 255, 255)

    img = Image.new("RGB", (w, h), bg)
    draw = ImageDraw.Draw(img)

    # Brand name centered
    brand_font = _load_font(brand_config.get("font_body", "Arial"), 28)
    bbox = draw.textbbox((0, 0), brand_config["name"].upper(), font=brand_font)
    bw = bbox[2] - bbox[0]
    draw.text(((w - bw) // 2, pad + 40), brand_config["name"].upper(), fill=text_color, font=brand_font)

    # CTA text
    cta_font = _load_font(brand_config.get("font_title", "Arial-Bold"), carousel_config["title_font_size"] - 4)
    cta_lines = _wrap_text(draw, cta_text, cta_font, w - 2 * pad)
    y = h // 3
    for line in cta_lines:
        bbox = draw.textbbox((0, 0), line, font=cta_font)
        lw = bbox[2] - bbox[0]
        draw.text(((w - lw) // 2, y), line, fill=text_color, font=cta_font)
        y += (bbox[3] - bbox[1]) + 14

    # Follow / Save / Share prompt
    y += 50
    action_font = _load_font(brand_config.get("font_body", "Arial"), carousel_config["cta_font_size"])
    actions = "Follow  ·  Save  ·  Share"
    bbox = draw.textbbox((0, 0), actions, font=action_font)
    aw = bbox[2] - bbox[0]
    draw.text(((w - aw) // 2, y), actions, fill=(*text_color, 200), font=action_font)

    # Studio OS tag
    tag_font = _load_font(brand_config.get("font_body", "Arial"), 20)
    tag = "Studio OS"
    bbox = draw.textbbox((0, 0), tag, font=tag_font)
    tw = bbox[2] - bbox[0]
    draw.text(((w - tw) // 2, h - pad - 20), tag, fill=(*text_color, 150), font=tag_font)

    return img


def render_carousel(research: dict, brand_config: dict, carousel_config: dict, output_dir: str) -> list[str]:
    """Render a full carousel from research data and save to disk.

    Args:
        research: Structured research dict with topic, hook, key_points, cta.
        brand_config: Brand styling configuration.
        carousel_config: Carousel dimensions and typography config.
        output_dir: Directory to save rendered slides.

    Returns:
        List of file paths for the rendered slides.
    """
    output_path = Path(output_dir)
    output_path.mkdir(parents=True, exist_ok=True)

    slides = []
    topic_slug = research["topic"].lower().replace(" ", "-")[:40]

    # 1. Cover slide
    cover = render_cover_slide(
        title=research["topic"],
        hook=research["hook"],
        brand_config=brand_config,
        carousel_config=carousel_config,
    )
    cover_path = str(output_path / f"{topic_slug}_01_cover.png")
    cover.save(cover_path, "PNG", quality=95)
    slides.append(cover_path)

    # 2. Content slides
    total = len(research["key_points"]) + 2  # +cover +cta
    for i, point in enumerate(research["key_points"], start=2):
        slide = render_content_slide(
            slide_number=i,
            total_slides=total,
            heading=point["heading"],
            body=point["body"],
            icon_hint=point.get("icon_hint", "💡"),
            brand_config=brand_config,
            carousel_config=carousel_config,
        )
        slide_path = str(output_path / f"{topic_slug}_{i:02d}_content.png")
        slide.save(slide_path, "PNG", quality=95)
        slides.append(slide_path)

    # 3. CTA slide
    cta = render_cta_slide(
        cta_text=research["cta"],
        brand_config=brand_config,
        carousel_config=carousel_config,
    )
    cta_path = str(output_path / f"{topic_slug}_{total:02d}_cta.png")
    cta.save(cta_path, "PNG", quality=95)
    slides.append(cta_path)

    return slides
