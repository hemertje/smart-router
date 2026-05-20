# Vibe coding in Cursor (Smart Router)

This guide aligns **Cursor** usage with **Smart Router**: less wasted context, faster iterations, and deliberate model use.

## Principles

| Principle | What to do |
|-----------|----------------|
| **Intent first** | One line: quick / code / debug / design / review. |
| **Escalate on evidence** | Upgrade model or depth only after narrow attempts + concrete errors. |
| **Minimize context** | `@` only what matters; no full-repo dumps unless necessary. |
| **Checkpoint** | Build/test after a slice before asking for the next big change. |

## Cursor-specific

- **Composer** for multi-file edits; keep the prompt scoped to one goal per run when possible.  
- **Inline / quick asks** for renames and tiny edits — often faster than a full agent turn.  
- **Project rules**: this repo ships `.cursor/rules/` — keep them short so they stay effective.

## Smart Router commands (Command Palette)

| Command | When |
|---------|------|
| **Smart Router: Explain Routing Logic** | Understand intents → models |
| **Smart Router: Open Chat Panel** | Chat without Copilot dependency |
| **Smart Router: Show Model Costs** | Budget awareness |
| **Smart Router: Run Daily Evaluation Now** | Refresh model intel / watchlist |
| **Smart Router: Show Status** | Quick health |
| **Smart Router: Validate System** | API keys, connectivity |

## Agent Skills (this repo)

Discovery loads from `.agents/skills/` — relevant skills:

- `model-routing` — task → model tier  
- `cost-optimization` — budget patterns  
- `context-engineering` — context shape and quality  
- `vibe-coding-cursor` — this workflow (meta)

## Prompt starters (examples)

- `quick: fix the null check in handleSubmit`  
- `debug: Jest fails with [paste 15 lines max] — file src/foo.test.ts`  
- `design: outline module boundaries for X before we edit code`  
- `code: add endpoint POST /v1/… following existing patterns in routes/`  

## Further ideas to adopt

- **Timebox** exploration: "15 minutes spike, then pick one approach."  
- **Single owner per task** in Composer: avoid conflicting instructions mid-thread.  
- **Weekly**: run daily eval + skim `WATCHLIST.md` for routing upgrades.

---

*Bundled with the Smart Router extension — Command Palette: **Smart Router: Open Vibe Coding Guide**.*
