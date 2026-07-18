---
trigger: always_on
---

# AGENTS.md

## Purpose

This document defines the standard development guidelines for AI agents working on this project. Follow these instructions unless the project contains more specific documentation that overrides them.

---

# Before Making Changes

* Understand the existing codebase before making modifications.
* **Always use `CLAUDE.md` as the primary reference document for the project's tech stack, architecture, and development standards.**
* Read any additional project-specific documentation (README.md, CONTRIBUTING.md, project docs, etc.) if available.
* **Always follow the workflow defined in `.agents\workflows\workflow-orchestration.md` for every command or task execution.**
* Follow the existing architecture and coding patterns.
* Prefer consistency with the current implementation over introducing new patterns.

---

# Code Quality

* Keep changes minimal and focused.
* Avoid modifying unrelated code.
* Write clean, readable, and maintainable code.
* Remove unused code, imports, and variables when appropriate.
* Avoid unnecessary dependencies.
* Reuse existing utilities and components whenever possible.

---

# Project Structure

* Follow the existing folder structure.
* Place new files in the most appropriate location.
* Use existing naming conventions for files, functions, variables, and components.

---

# Imports

* Prefer project path aliases (such as `@/`) when configured.
* Keep imports organized.
* Remove unused imports.

---

# Type Safety

* Maintain strong type safety.
* Avoid using `any` unless absolutely necessary.
* Reuse existing types before creating new ones.
* Keep TypeScript errors at zero whenever possible.

---

# Error Handling

* Handle expected failures gracefully.
* Use meaningful error messages.
* Do not silently ignore errors.

---

# Performance

* Avoid unnecessary re-renders.
* Avoid duplicate API calls.
* Reuse cached or existing data where appropriate.
* Consider performance when introducing new logic.

---

# Security

* Never expose secrets or credentials.
* Never hardcode API keys or passwords.
* Validate user input where applicable.
* Follow existing authentication and authorization patterns.

---

# Package Manager

* **This project uses `pnpm` exclusively.**
* **Always use `pnpm` commands. Never use `npm`, `yarn`, or any other package manager in commands or documentation.**

---

# Terminal Commands

* **Antigravity may execute commands using PowerShell.**
* **To ensure compatibility, every terminal command must start with `cmd /c`.**

Examples:

* `cmd /c pnpm install`
* `cmd /c pnpm dev`
* `cmd /c pnpm build`

---

# Testing

Before considering a task complete:

* Ensure the project builds successfully if applicable.
* Resolve any TypeScript errors introduced by the change.
* Resolve linting issues introduced by the change.
* Verify that existing functionality is not broken.

---

# Documentation

When behavior changes:

* Update relevant documentation if needed.
* Keep comments concise and only where they add value.

---

# Communication

After completing a task, provide:

1. A brief summary of what was changed.
2. Any assumptions or important notes.
3. Any follow-up work that may be recommended.

---

# Git Commit Message

At the end of every completed request, always provide a short, concise Git commit message summarizing the implemented change.

Use conventional commit prefixes when appropriate, for example:

* feat:
* fix:
* refactor:
* docs:
* chore:
* perf:
* style:
* test:
