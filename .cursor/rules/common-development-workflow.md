---
description: "Development workflow: plan, TDD, review, commit pipeline"
alwaysApply: true
---
# Development Workflow

> This rule extends the git workflow rule with the full feature development process that happens before git operations.

The Feature Implementation Workflow describes the development pipeline: planning, TDD, code review, and then committing to git.

## Feature Implementation Workflow

1. **Plan First**
   - Use **planner** agent to create implementation plan
   - Identify dependencies and risks
   - Break down into phases

2. **TDD Approach**
   - Use **tdd-guide** agent
   - Write tests first (RED)
   - Implement to pass tests (GREEN)
   - Refactor (IMPROVE)
   - Verify 80%+ coverage

3. **Code Review**
   - Use **code-reviewer** agent immediately after writing code
   - Address CRITICAL and HIGH issues
   - Fix MEDIUM issues when possible

4. **Commit & Push**
   - Detailed commit messages
   - Follow conventional commits format
   - See the git workflow rule for commit message format and PR process

## Task Tracking with TodoWrite

Use the TodoWrite tool on every multi-step task:
- Track progress visibly so work can be steered in real time
- Reveal out-of-order steps, missing items, or wrong granularity early
- Only one task `in_progress` at a time; mark complete immediately when done
- Create todos as `in_progress` on first write and begin work in the same batch

## Knowledge Capture

Save knowledge in the right place:
- Personal debugging notes, preferences, temporary context → auto memory
- Team/project knowledge (architecture decisions, API changes, runbooks) → project's existing docs structure
- If a task already produces the relevant docs or code comments, do not duplicate the same info elsewhere
- If there is no obvious project doc location, ask before creating a new top-level file
