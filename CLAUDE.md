# CLAUDE.md - Intentional Designer

This file provides guidance for AI assistants (Claude, etc.) working in this repository.

## Project Overview

**Intentional Designer** is a new project repository. This document should be updated as the project takes shape with specific architecture decisions, conventions, and workflows.

## Repository Status

This repository is in its initial setup phase. No source code, dependencies, or configuration files have been added yet.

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
├── CLAUDE.md          # This file - AI assistant guidance
└── (project files to be added)
```

## Development Setup

<!-- Update this section when tooling is configured -->

```sh
# Clone the repository
git clone <repository-url>
cd Intentional-Designer

# Install dependencies (update when package manager is chosen)
# npm install / pip install -r requirements.txt / etc.

# Run tests (update when test framework is chosen)
# npm test / pytest / etc.

# Start development server (update when applicable)
# npm run dev / python manage.py runserver / etc.
```

## Tech Stack

<!-- Update this section when technology choices are made -->

- **Language:** TBD
- **Framework:** TBD
- **Testing:** TBD
- **CI/CD:** TBD

## Key Conventions

<!-- Update this section as conventions are established -->

- File naming: TBD
- Code formatting: TBD
- Branch naming: `feature/`, `fix/`, `claude/` prefixes
- PR process: TBD

---

*This CLAUDE.md should be kept up to date as the project evolves. When adding new tools, frameworks, or conventions, update the relevant sections above.*
