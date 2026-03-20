---
description: "Performance: model selection, context management, build troubleshooting"
alwaysApply: true
---
# Performance Optimization

## Model Selection Strategy

**Fast model** (e.g. Claude Haiku — high speed, lower cost):
- Lightweight agents with frequent invocation
- Pair programming and code generation
- Worker agents in multi-agent systems

**Balanced model** (e.g. Claude Sonnet — best coding performance):
- Main development work
- Orchestrating multi-agent workflows
- Complex coding tasks

**Reasoning model** (e.g. Claude Opus — deepest reasoning):
- Complex architectural decisions
- Maximum reasoning requirements
- Research and analysis tasks

## Context Window Management

Avoid last 20% of context window for:
- Large-scale refactoring
- Feature implementation spanning multiple files
- Debugging complex interactions

Lower context sensitivity tasks:
- Single-file edits
- Independent utility creation
- Documentation updates
- Simple bug fixes

## Extended Thinking + Plan Mode

Extended thinking is enabled by default, reserving up to 31,999 tokens for internal reasoning.

Control extended thinking via:
- **Toggle**: Cursor command palette or keyboard shortcut (if configured)
- **Config**: Set `alwaysThinkingEnabled` in your Cursor `settings.json`
- **Budget cap**: `export MAX_THINKING_TOKENS=10000`
- **Verbose mode**: Ctrl+O to see thinking output

For complex tasks requiring deep reasoning:
1. Ensure extended thinking is enabled (on by default)
2. Enable **Plan Mode** for structured approach
3. Use multiple critique rounds for thorough analysis
4. Use split role sub-agents for diverse perspectives

## Build Troubleshooting

If build fails:
1. Use **build-error-resolver** agent
2. Analyze error messages
3. Fix incrementally
4. Verify after each fix
