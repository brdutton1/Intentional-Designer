"""CLI interface for the Intentional Designer carousel agent."""

import json
import sys

import click
from dotenv import load_dotenv

from .agent import build_carousel, load_config


@click.group()
@click.version_option(version="0.1.0")
def cli():
    """Intentional Designer — Carousel Agent for Studio OS.

    Build, render, and publish carousels from any topic.
    """
    load_dotenv()


@cli.command()
@click.argument("topic")
@click.option("--context", "-c", default="", help="Additional context or angle for the topic.")
@click.option(
    "--tone",
    "-t",
    type=click.Choice(["professional", "casual", "bold", "educational"]),
    default="professional",
    help="Content tone.",
)
@click.option("--config", "config_path", default=None, help="Path to config YAML.")
@click.option(
    "--publish",
    "-p",
    multiple=True,
    type=click.Choice(["instagram", "linkedin"]),
    help="Platform(s) to publish to. Omit for render-only.",
)
@click.option("--json-output", is_flag=True, help="Output result as JSON.")
def build(topic, context, tone, config_path, publish, json_output):
    """Build a carousel from a topic.

    Examples:

        carousel build "Design Systems 101"

        carousel build "Client Onboarding" --tone bold --publish instagram

        carousel build "Creative Pricing" -c "for freelance designers" -t educational
    """
    try:
        result = build_carousel(
            topic=topic,
            context=context,
            tone=tone,
            config_path=config_path,
            publish_to=list(publish) if publish else None,
        )

        if json_output:
            click.echo(json.dumps(result, indent=2))
        else:
            click.echo(f"\n✅ Carousel ready: {result['topic']}")
            click.echo(f"   Slides: {result['slide_count']}")
            for slide in result["slides"]:
                click.echo(f"   → {slide}")

    except Exception as e:
        click.echo(f"❌ Error: {e}", err=True)
        sys.exit(1)


@cli.command()
@click.option("--config", "config_path", default=None, help="Path to config YAML.")
def config(config_path):
    """Show current configuration."""
    cfg = load_config(config_path)
    click.echo(json.dumps(cfg, indent=2))


@cli.command()
def platforms():
    """List supported publishing platforms."""
    click.echo("Supported platforms:")
    click.echo("  instagram  — Requires INSTAGRAM_ACCESS_TOKEN, INSTAGRAM_BUSINESS_ACCOUNT_ID")
    click.echo("  linkedin   — Requires LINKEDIN_ACCESS_TOKEN, LINKEDIN_ORGANIZATION_ID")


if __name__ == "__main__":
    cli()
