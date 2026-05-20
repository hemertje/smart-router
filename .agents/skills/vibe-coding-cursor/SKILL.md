---
name: vibe-coding-cursor
description: >-
  Optimal workflow for "vibe coding" in Cursor — clear intent, model/time efficiency,
  Smart Router alignment, and minimal context waste. Use when the user wants flow,
  faster iterations, or cost-aware AI pairing in the editor.
license: MIT
metadata:
  author: smart-router
  version: "1.0"
  category: workflow
  compatibility: Cursor IDE + Smart Router extension
---

# Vibe coding in Cursor

## Goal

Maximize **flow** (fewer interrupts), **time** (right effort per task), and **model efficiency** (cheap/fast when enough, strong when necessary).

## 1. Label intent first

At the start of a request, state one line:

- **quick** — typo, rename, single function tweak  
- **code** — new feature, multiple files, APIs  
- **debug** — errors, failing tests, traces  
- **design** — architecture, boundaries, tradeoffs  
- **review** — security, correctness read-only pass  

This maps cleanly to Smart Router intents and avoids defaulting to overkill models.

## 2. Escalation ladder

1. Smallest change that could work (local reasoning + small diff).  
2. If stuck twice on the same error → add **exact error text**, **file:line**, **what you already tried**.  
3. Escalate to heavier reasoning only for: cross-cutting design, subtle concurrency, security, or large refactors.

## 3. Context discipline (Cursor)

- Prefer `@file` / folder scope over pasting whole files.  
- Do not attach unrelated open tabs.  
- For logs: last relevant chunk only, plus command you ran.

## 4. Smart Router habits

- Use **Explain Routing** when unsure which path the extension will take.  
- Use **Show Model Costs** / budget settings for long sessions.  
- **Run Daily Evaluation** periodically so routing tables stay aligned with OpenRouter.  
- Prefer **Open Chat Panel** when Cursor Chat has no suitable LM provider (per project docs).

## 5. Session rhythm

- Short plan → implement → run tests/build → next slice.  
- Avoid stacking multiple large "rewrite everything" requests without a checkpoint.
