# Cursor Agents Workflow

A Cursor-first AI coding profile that turns Cursor into a disciplined full-stack development assistant.

This profile provides:

- Opinionated rules for testing, security, coding style, and workflows
- Reusable skills for API design, frontend/backend patterns, TDD, E2E testing, security review, etc.
- Context and safety guards via `.cursorignore` plus security-focused rules

The goal is to make Cursor behave like a senior engineer that follows a strong software development lifecycle (SDLC): **Plan -> Design -> TDD -> Implement -> Review -> Verify -> Deploy**.

---

## 1. What this repo is (and is not)

- **Is:**
  - A configuration/profile repo for Cursor
  - A set of always-on rules in `.cursor/rules`
  - A library of domain skills in `.cursor/skills`
  - Context & safety guard configuration via `.cursorignore`
  - Guidance in `AGENTS.md` on how and when to use Cursor’s subagents (`planner`, `architect`, `tdd-guide`, etc.)

- **Is not:**
  - An application codebase
  - A Claude-specific plugin (this profile is Cursor-only)
  - A place where agents are defined as separate binaries — they’re Cursor Task subagents, not local scripts

Use this repo side-by-side with your actual projects. Cursor will apply these rules/skills when this folder is open or when you use it as a profile.

---

## 2. Core principles

Defined in `AGENTS.md` and `.cursor/rules/common-*.md`:

- Agent-first: Delegate to the right Cursor subagent (`planner`, `architect`, `tdd-guide`, `code-reviewer`, `security-reviewer`, etc.)
- Test-driven (TDD): Write tests first, aim for 80%+ coverage (unit, integration, and E2E)
- Security-first: No hardcoded secrets; validate all inputs; protect against SQLi, XSS, CSRF; verify auth/authorization
- Immutability: Prefer creating new objects over mutating existing ones
- Plan before execute: Complex work starts with planning (requirements, risks, phases)

---

## 3. How to use this profile in practice

### 3.1 Typical SDLC flow with Cursor

For any non-trivial feature or fix:

1. **Plan**
   - Ask Cursor (with this repo open):
     > "Use the planner and architect subagents to plan this feature: ..."
   - Expect: high-level plan, phases, trade-offs, and a todo list.

2. **Design APIs and data**
   - Ask:
     > "Lean on the API design and backend-patterns skills to design the API and data model for ..."
   - Use:
     - `.cursor/skills/api-design/SKILL.md`
     - `.cursor/skills/backend-patterns/SKILL.md`
     - `.cursor/skills/database-migrations/SKILL.md` if schema changes are involved.

3. **Design frontend**
   - Ask:
     > "Using the frontend-patterns and coding-standards skills, design the React/Next.js components for ..."

4. **Follow TDD**
   - Ask:
     > "Use the tdd-workflow skill to define tests first and guide implementation for ..."
   - Write:
     - Unit tests (logic, components, utilities)
     - Integration tests (APIs, DB)
     - E2E tests (see below)

5. **Implement**
   - Let Cursor help you write code in small, test-driven increments
   - Keep files small and focused; avoid deep nesting

6. **E2E tests**
   - Ask:
     > "Use the e2e-testing skill to add Playwright tests for the main flows of ..."

7. **Verification loop**
   - Ask:
     > "Run the verification-loop skill: describe the commands I should run for build, test, lint, typecheck, security."
   - Execute the recommended commands locally/CI.

8. **Security review**
   - Ask:
     > "Use the security-review skill to review this change for secrets, input validation, and injection risks."

9. **Code review & docs**
   - Ask the `code-reviewer` subagent (via AGENTS.md guidance) to review your changes
   - Use `.cursor/skills/coding-standards` + `.cursor/skills/documentation-lookup` for cleanup and docs

10. **Deploy**
    - Use `.cursor/skills/deployment-patterns` and `.cursor/skills/docker-patterns` (if applicable) to plan CI/CD and containerization.

---

## 4. Important folders

- **`AGENTS.md`**
  - High-level description of this profile
  - Lists Cursor subagents (planner, architect, tdd-guide, code-reviewer, etc.)
  - Explains when to use each and how to orchestrate them in parallel

- **`.cursor/rules`**
  - `common-*.md`: global rules for:
    - Testing, security, patterns, performance, git workflow, development workflow, coding style
  - `typescript-*.md`, `python-*.md`: language-specific rules for testing, security, patterns, style
  - These are always applied when you work in matching files

- **`.cursor/skills`**
  - Each folder is a skill, described in `SKILL.md`, e.g.:
    - `api-design`, `backend-patterns`, `frontend-patterns`
    - `coding-standards`, `tdd-workflow`, `e2e-testing`, `verification-loop`
    - `security-review`, `database-migrations`, `deployment-patterns`, `docker-patterns`, etc.
  - You invoke skills by asking the assistant to use them, e.g.:
    - "Use the `tdd-workflow` skill to drive this feature."
    - "Use the `security-review` skill to audit this diff."

- **`.cursorignore`**
  - Excludes sensitive files and large/noisy artifacts from Cursor context/indexing
  - Commonly ignored: `.env*`, private keys (`*.pem`, `*.key`), credentials files, `node_modules/`, and build outputs
  - This keeps your template safe and keeps agent context focused without relying on hook scripts

---

## 5. Context & Safety Guards

This template uses two layers:

1. **`.cursorignore` (context filtering)**
   - Prevents Cursor from ingesting sensitive files (like `.env*` and private keys) and large build artifacts.
   - Improves context quality for every new project that uses this template.

2. **Rules (behavior enforcement)**
   - Security-focused rules (in `common-security.md`, etc.) instruct the assistant to avoid secrets, validate inputs, prevent injection/XSS/CSRF, and follow an SDLC workflow.
   - If a rule warns you, treat it as a signal to adjust the plan or implementation.

---

## 6. How to work with subagents

Cursor exposes subagents (via the Task tool/UI). This profile expects you to use them like this:

- `planner`: break down complex features and refactors
- `architect`: system/data/API architecture decisions
- `tdd-guide`: tests-first implementation guidance
- `code-reviewer`: review new or modified code; enforce standards
- `security-reviewer`: deep security pass on anything touching auth, secrets, or external inputs
- `build-error-resolver`: when builds or typechecks fail
- `e2e-runner`: for creating and maintaining E2E tests
- `refactor-cleaner`: for dead-code cleanup and refactors
- Language reviewers (e.g. `python-reviewer`): for language-specific review

Use parallel subagents when their work is independent (e.g. run `code-reviewer` and `security-reviewer` at the same time on a PR).

---

## 7. Recommended habits

- Always start with a plan for anything non-trivial
- Write tests first (TDD) and require 80%+ coverage before calling a feature “done”
- Run the verification loop (build, tests, lint, typecheck, security) before merge/deploy
- Never paste secrets into prompts; use environment variables and secure stores
- Keep files and functions small; refactor often; rely on `refactor-cleaner` and `code-reviewer` subagents
- Let the profile steer you — if a rule warns you, take it seriously and adjust

---

## 8. Getting started quickly

1. Clone or open this repo in Cursor.
2. Optionally, install the profile into another project (one command from the target repo):
   - macOS/Linux:
     ```bash
     /absolute/path/to/cursor-workflow/install.sh
     ```
   - Windows (PowerShell):
     ```powershell
     & "C:\path\to\cursor-workflow\install.ps1"
     ```
   - If needed:
     - add `--overwrite` to the install command to replace existing files

3. Open your target project in Cursor and follow the SDLC flow above.
