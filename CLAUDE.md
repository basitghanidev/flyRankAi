# CLAUDE.md

Stack and conventions for the capstone.

- Editor: VS Code or Cursor
- Runtime: Node.js LTS
- Git: Conventional Commits for commit messages

Stack:
- Node.js (LTS)
- Optional: TypeScript, Express, React (pick as needed)

Conventions:
- Commits: follow Conventional Commits (e.g. `feat(api): add login route`).
- Branches: use `main` as the protected default branch.
- Formatting: prefer Prettier and ESLint if added.

Rules learned from FE-03:
- Settings forms must validate every saved field before writing state. For this project, project name, owner email, daily review goal, response tone, and review strictness all need explicit validation.
- Validation should return field-level errors that the UI can attach to the correct input with `aria-describedby`, `aria-invalid`, and a visible `role="alert"` message.
- Numeric settings must be parsed and range-checked before saving. The daily review goal is valid only as a whole number from 1 to 8.
- Saved settings should be normalized before display or storage: trim text fields and store email addresses lowercase.
- A branch is not ready for review until the feature can run locally and the validation logic has at least one automated test for valid input, invalid input, and normalization.

Editor integration:
- If using Claude Code or Cursor, set up the terminal integration and ensure prompts reference this `CLAUDE.md` for project rules.

Purpose: Provide reviewers and AI assistants a single source of truth for stack and conventions.
