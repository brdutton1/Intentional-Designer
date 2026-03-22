"""Research module for gathering topic insights and documentation."""

import anthropic


RESEARCH_SYSTEM_PROMPT = """You are a research assistant for the Intentional Designer's Studio OS.
Your role is to deeply research a given topic and produce structured insights
that will be turned into a social media carousel.

Studio OS is a system for running a creative design studio with intentionality —
covering brand strategy, design thinking, client workflows, and creative operations.

When researching, focus on:
- Actionable insights practitioners can use immediately
- Frameworks and mental models that simplify complex ideas
- Real-world examples and case studies
- Counter-intuitive truths that challenge conventional wisdom
- Clear, jargon-free language that educates without intimidating

Return your research as structured JSON with this format:
{
  "topic": "the refined topic title",
  "hook": "a compelling 1-sentence hook to open the carousel",
  "key_points": [
    {"heading": "short heading", "body": "2-3 sentence explanation", "icon_hint": "emoji suggestion"}
  ],
  "cta": "call-to-action text for the final slide",
  "hashtags": ["relevant", "hashtags"],
  "target_audience": "who this carousel is for"
}

Aim for 5-8 key points to create a carousel of 7-10 slides (cover + points + CTA).
"""


def research_topic(topic: str, context: str = "") -> dict:
    """Research a topic using Claude and return structured carousel content.

    Args:
        topic: The topic to research for carousel content.
        context: Optional additional context or angle to focus on.

    Returns:
        Dict with structured research results for carousel generation.
    """
    client = anthropic.Anthropic()

    user_message = f"Research the following topic for a Studio OS carousel:\n\nTopic: {topic}"
    if context:
        user_message += f"\n\nAdditional context/angle: {context}"

    message = client.messages.create(
        model="claude-sonnet-4-6",
        max_tokens=2048,
        system=RESEARCH_SYSTEM_PROMPT,
        messages=[{"role": "user", "content": user_message}],
    )

    # Extract the text content
    text = message.content[0].text

    # Parse the JSON from the response
    import json

    # Find JSON block in response (may be wrapped in markdown code fences)
    if "```json" in text:
        text = text.split("```json")[1].split("```")[0]
    elif "```" in text:
        text = text.split("```")[1].split("```")[0]

    return json.loads(text.strip())


def refine_content(research: dict, tone: str = "professional") -> dict:
    """Refine research content for carousel-ready copy.

    Args:
        research: The raw research dict from research_topic.
        tone: Desired tone — professional, casual, bold, educational.

    Returns:
        Refined research dict with polished copy.
    """
    client = anthropic.Anthropic()

    import json

    message = client.messages.create(
        model="claude-sonnet-4-6",
        max_tokens=2048,
        system=f"""You refine carousel content for the Intentional Designer's Studio OS.
Take the provided research and rewrite it for a {tone} tone.

Rules:
- Headings: max 5 words, punchy
- Body text: max 2 sentences, clear and direct
- Hook: must stop the scroll — provocative, surprising, or deeply relatable
- CTA: specific and actionable

Return the same JSON structure with refined copy.""",
        messages=[
            {
                "role": "user",
                "content": f"Refine this carousel content:\n\n{json.dumps(research, indent=2)}",
            }
        ],
    )

    text = message.content[0].text
    if "```json" in text:
        text = text.split("```json")[1].split("```")[0]
    elif "```" in text:
        text = text.split("```")[1].split("```")[0]

    return json.loads(text.strip())
