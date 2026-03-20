---
description: "Verify latest shadcn/ui component API, props, and imports"
globs: ["**/*.tsx", "**/*.ts", "**/*.jsx", "**/*.js", "**/*.mdx", "**/*.html", "**/*.css"]
alwaysApply: false
---
# shadcn/ui Docs Check

## When this rule applies
Whenever you are **designing or implementing UI** using:
- `shadcn/ui` components
- `shadcn/ui` component props, expected usage patterns, and composition patterns
- Import paths and component exports from `shadcn/ui` (and your local shadcn component setup)

## Required action (before finalizing UI changes)
1. **Confirm the latest API in official shadcn/ui docs**
   - Verify component props/types, import paths, and any required setup steps.
2. **Use Context7 docs lookup if available**
   - Prefer using the `documentation-lookup` skill (Context7 MCP) to fetch current shadcn/ui component snippets instead of relying on memory.
3. **If docs differ from the existing codebase**
   - Prefer the updated, correct component usage.
   - If updating requires refactors (e.g. changed imports or component composition), make that explicit and adjust tests if needed.

## Output expectations
When you apply this rule:
- Don’t just “assume” shadcn/ui component props/imports are still valid—tie them to the latest verified pattern.
- If something is ambiguous after checking docs, ask a clarifying question rather than guessing.

