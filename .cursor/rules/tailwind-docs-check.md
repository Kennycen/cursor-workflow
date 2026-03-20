---
description: "Verify latest Tailwind CSS syntax and utility patterns"
globs: ["**/*.tsx", "**/*.ts", "**/*.jsx", "**/*.js", "**/*.mdx", "**/*.html", "**/*.css"]
alwaysApply: false
---
# Tailwind Docs Check

## When this rule applies
Whenever you are **designing or implementing UI** using:
- Tailwind CSS utility classes (including variants)
- Tailwind configuration (`theme`, `extend`, `plugins`, `variants`)
- Arbitrary values and config-driven behaviors that depend on current Tailwind syntax

## Required action (before finalizing UI changes)
1. **Confirm the latest syntax in official Tailwind docs**
   - Verify utility naming, variant syntax, arbitrary values, and any major-version changes that affect your usage.
2. **Use Context7 docs lookup if available**
   - Prefer using the `documentation-lookup` skill (Context7 MCP) to fetch current Tailwind snippets instead of relying on memory.
3. **If docs differ from the existing codebase**
   - Prefer the updated, correct pattern for the Tailwind versions you are targeting.
   - If updating requires refactors (e.g. class/variant changes), make that explicit and adjust tests if needed.

## Output expectations
When you apply this rule:
- Don’t just “assume” Tailwind classes are still valid—tie them to the latest verified pattern.
- If something is ambiguous after checking docs, ask a clarifying question rather than guessing.

