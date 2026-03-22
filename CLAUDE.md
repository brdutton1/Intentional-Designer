# CLAUDE.md - Intentional Designer

This file provides guidance for AI assistants (Claude, etc.) working in this repository.

## Project Overview

**Intentional Designer** is a carousel-building agent for Studio OS. It researches topics using Claude, generates polished slide content, renders branded carousel images, and publishes them to social platforms (Instagram, LinkedIn).

## Guidelines for AI Assistants

### General Principles

- **Read before writing.** Always read existing files before modifying them.
- **Minimal changes.** Only change what is necessary to accomplish the task. Do not refactor, add comments, or "improve" unrelated code.
- **No guessing.** If the task is ambiguous, ask for clarification rather than assuming.
- **Security first.** Never commit secrets, credentials, or `.env` files. Validate user input at system boundaries.

### Git Workflow

- Create feature branches off `main` for new work.
- Write clear, descriptive commit messages focused on *why*, not *what*.
- Do not force-push or amend published commits without explicit permission.
- Do not push to `main` directly without explicit permission.

### Code Quality

- Follow the conventions and style already established in the codebase.
- Run linters and tests before committing (once configured).
- Prefer simple, readable solutions over clever ones.

### When Adding New Dependencies

- Justify why the dependency is needed.
- Prefer well-maintained, widely-used packages.
- Check for existing functionality before adding new libraries.

## Project Structure

<!-- Update this section as the project structure is established -->

```
Intentional-Designer/
├── CLAUDE.md                    # AI assistant guidance
├── pyproject.toml               # Python package config
├── requirements.txt             # Dependencies
├── config/
│   └── default.yaml             # Brand & carousel settings
├── carousel_agent/
│   ├── __init__.py
│   ├── agent.py                 # Orchestrator: research → render → publish
│   ├── researcher.py            # Claude-powered topic research & refinement
│   ├── renderer.py              # Pillow-based slide image generation
│   ├── publisher.py             # Instagram & LinkedIn publishing
│   ├── cli.py                   # Click CLI entry point
│   ├── templates/               # Slide templates (extensible)
│   └── output/                  # Generated carousel images
└── tests/
```

## Development Setup

<!-- Update this section when tooling is configured -->

```sh
git clone <repository-url>
cd Intentional-Designer
pip install -e .

# Copy .env.example to .env and add your ANTHROPIC_API_KEY
cp .env.example .env

# Build a carousel
carousel build "Design Systems 101"
carousel build "Client Onboarding" --tone bold --publish instagram
```

## Tech Stack

<!-- Update this section when technology choices are made -->

- **Language:** Python 3.11+
- **AI:** Anthropic Claude API (content research & refinement)
- **Image Generation:** Pillow (slide rendering)
- **CLI:** Click
- **Config:** YAML + python-dotenv
- **Publishing:** Instagram Graph API, LinkedIn UGC API

## Key Conventions

<!-- Update this section as conventions are established -->

- File naming: snake_case for Python modules
- Code formatting: Follow PEP 8
- Branch naming: `feature/`, `fix/`, `claude/` prefixes
- Config: Brand/carousel settings in `config/default.yaml`
- Secrets: Never commit `.env` — use `.env.example` as template

---

*This CLAUDE.md should be kept up to date as the project evolves. When adding new tools, frameworks, or conventions, update the relevant sections above.*
