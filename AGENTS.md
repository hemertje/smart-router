# Smart Router - Cascade/Windsurf Project Context

> Dit bestand wordt automatisch geladen door Windsurf/Cascade als projectcontext.
> Lees dit bij elke sessie zodat je volledige context hebt van het project.
> 
> **🆕 AGENT SKILLS INTEGRATION**: Smart Router gebruikt nu Agent Skills open standard met .agents/skills directory

---

## Project: Smart Router v2.8.0

**Type:** Cursor-extensie (TypeScript, VS Code–compatible API)
**Doel:** Automatische AI model routing op basis van intent classificatie, zonder GitHub Copilot vereiste
**Locatie:** `C:\Dev\smart-router-v2.0.0\`
**GitHub:** https://github.com/universal-vibe/smart-router
**Deploy target:** `C:\Users\Gebruiker\.vscode\extensions\universal-vibe.smart-router-2.7.0\`

---

## 🆕 Agent Skills Integration

### Skills Directory Structure
```
.agents/skills/
├── model-routing/SKILL.md        # Optimal model selection based on task complexity
├── cost-optimization/SKILL.md   # Cost analysis and budget management strategies  
├── context-engineering/SKILL.md  # Phil Schmid's context engineering principles
├── vibe-coding-cursor/SKILL.md   # Cursor workflow: intent, escalation, context discipline
└── [future skills...]             # Extensible skill system
```

### Cursor (IDE)

- **Project rules:** `.cursor/rules/*.mdc` — altijd actief: vibe-coding workflow + context/token efficiency.
- **Gids:** `VIBE-CODING-CURSOR.md` — principes, commando’s, prompt-voorbeelden (ook via **Smart Router: Open Vibe Coding Guide (Cursor)**).
- **Setup:** zie `CURSOR-SETUP-GUIDE.md` voor MacBook/Cursor settings en provider-URL.

### Skills Loading System
- **Progressive Disclosure**: Discovery (~100 tokens) → Activation (<5000 tokens) → Execution
- **On-Demand Loading**: Skills loaded only when relevant to task
- **Prompt Bloat Solution**: Reduces context from 5000 to 200 tokens for discovery
- **Smart Matching**: Keyword-based relevance scoring for task-skill matching

### Available Skills
1. **model-routing**: Routes requests to optimal AI models based on complexity and cost
2. **cost-optimization**: Analyzes spending patterns and implements cost-saving strategies
3. **context-engineering**: Implements Phil Schmid's framework for magical product results
4. **vibe-coding-cursor**: Cursor-optimized workflow — intent labels, escalation, minimal context, Smart Router habits

### Skills Manager Integration
- **File**: `src/skillsManager.ts`
- **Discovery Phase**: Get skill names and descriptions (~100 tokens per skill)
- **Activation Phase**: Load full SKILL.md content when task matches
- **Execution Phase**: Agent follows skill instructions with relevant tools

---

## Werkwijze

### Ontwikkeling
- **Windsurf/Cascade** = primary development omgeving (hier)
- **Cursor** = primaire runtime voor Smart Router + extensie testen (Command Palette)
- Alle code schrijven en committen vanuit Windsurf

### Deploy workflow (na elke code wijziging)
```bash
npx tsc -p ./
node deploy_ext.js
cmd /c "rmdir /s /q C:\Users\Gebruiker\.vscode\extensions\universal-vibe.smart-router-2.7.0\node_modules"
# Dan in Cursor: Cmd/Ctrl+Shift+P → Developer: Reload Window
```

### Dagelijkse monitoring
- `DailyEvaluator` draait automatisch bij Cursor startup (1x per dag)
- Checkt OpenRouter op nieuwe/verdwenen modellen
- Update `WATCHLIST.md` en werkplan automatisch
- Handmatig: `Ctrl+Shift+P` → **Smart Router: Run Daily Evaluation Now**

---

## Kernbestanden

| Bestand | Doel |
|---|---|
| `src/extension.ts` | Entry point, alle commands registreren |
| `src/models.ts` | MODEL_ROUTING + ARENA_BATTLE_GROUPS |
| `src/classifier.ts` | Intent classificatie |
| `src/openrouter.ts` | OpenRouter API client |
| `src/proactiveValidator.ts` | Systeem health check bij startup |
| `src/dailyEvaluator.ts` | Dagelijkse automatische model monitoring |
| `src/skillsManager.ts` | 🆕 Agent Skills loading en management |
| `.cursor/rules/*.mdc` | Cursor AI: vibe coding + context efficiency |
| `VIBE-CODING-CURSOR.md` | Gids voor effectieve Cursor + Smart Router sessies |
| `src/smartRouterPanel.ts` | Webview chat panel (geen Copilot nodig) |
| `src/rooCodeBridge.ts` | Roo Code integratie |
| `src/logger.ts` | Logger singleton — gebruik `Logger.getInstance().info()` |
| `SMART_ROUTER_ANALYSIS_OPTIMIZED.md` | Volledig werkplan + roadmap |
| `WATCHLIST.md` | Dagelijkse monitoring van nieuwe AI modellen |
| `.agents/skills/` | 🆕 Agent Skills directory met SKILL.md files |

---

## Actieve routing (geverifieerd op OpenRouter)

| Intent | Model | Context | Kosten |
|---|---|---|---|
| `simple` | `xiaomi/mimo-v2-flash` | 4K | FREE |
| `code_gen` | `qwen/qwen3-235b-a22b` | 8K | FREE |
| `debug` | `minimax/minimax-m2.5` | 8K | $0.28 |
| `architecture` | `qwen/qwen3-235b-a22b` | 8K | FREE |
| `architecture_screening` | `qwen/qwen3-235b-a22b` | 8K | FREE |
| `architecture_screening_alt` | `qwen/qwen3.5-397b-a17b` | 262K | $0.36 |
| `architecture_premium` | `anthropic/claude-opus-4.6` | 1M | $5.00 |
| `roo_code_gen` | `anthropic/claude-haiku-4.5` | 200K | $0.80 |
| `roo_architect` | `anthropic/claude-sonnet-4.6` | 1M | $3.00 |
| `roo_debug` | `google/gemini-2.0-flash-001` | 1M | $0.10 |
| `roo_premium` | `anthropic/claude-opus-4.6` | 1M | $15.00 |

---

## Bekende limitaties

| Limitatie | Oorzaak | Workaround |
|---|---|---|
| `@smart` → "Language model unavailable" | Cursor Chat / LM provider niet beschikbaar zonder Copilot-achtige provider | Gebruik `smart.openChat` panel |
| `claude-haiku-4.6` bestaat niet | Anthropic heeft geen 4.6 haiku uitgebracht | `claude-haiku-4.5` is correct |
| Ling-2.5-1T / Ring-2.5-1T niet beschikbaar | Nog niet op OpenRouter | WATCHLIST, dagelijks gecheckt |

---

## Kritieke regels

1. **Logger:** altijd `Logger.getInstance().info()` — NOOIT `Logger.log()`
2. **Model IDs:** altijd dot-notatie (`4.6` niet `4-6`)
3. **Versiefilter:** DailyEvaluator rapporteert alleen modellen nieuwer dan huidige max (4.6)
4. **Na elke sessie:** git commit + push naar GitHub
5. **WATCHLIST.md:** dagelijks checken op nieuwe modellen
6. **🆕 Skills:** Gebruik Agent Skills voor modulaire, herbruikbare capabilities

---

## Roadmap

### v2.8.0 (volgende sprint)
- Nieuwe routing intents: `computer_use`, `reasoning`, `ultra_long`, `multimodal`
- Agent Marketplace
- Dynamic model updates op basis van OpenRouter rankings
- **🆕 Advanced Agent Skills**: Security monitoring, market intelligence, autonomous agents

### Watchlist prioriteit
1. `inclusionAI/Ling-2.5-1T` → `debug` routing (75% goedkoper)
2. `inclusionAI/Ring-2.5-1T` → `reasoning` intent
3. `qwen/qwen3-max-thinking` → `architecture_premium` alternatief
4. `qwen/qwen3-coder-next` → `code_gen` upgrade

---

## Changelog vandaag (28 feb 2026)

- ✅ Chat Panel zonder Copilot (`smart.openChat`)
- ✅ Model IDs dot-notatie fix (4.6)
- ✅ Claude Sonnet 4.6 1M context
- ✅ DailyEvaluator: automatische dagelijkse monitoring
- ✅ Auto routing update bij WATCHLIST hit
- ✅ Auto git commit na wijzigingen
- ✅ Versiefilter: alleen modellen nieuwer dan 4.6 rapporteren
- ✅ 3 unavailable models vervangen (glm-4-32b, gpt-5.3-codex, gemini-3-flash)
- 🆕 **Agent Skills Integration**: LM-Kit open standard met .agents/skills directory
- 🆕 **Skills Manager**: On-demand loading met progressive disclosure
- 🆕 **Prompt Bloat Solution**: 200→5000 tokens reduction
- 🆕 **Three Core Skills**: model-routing, cost-optimization, context-engineering
- 🆕 **Collaboration Ready**: External skill files voor non-developer access

## Changelog (21 mrt 2026)

- 🆕 **Cursor rules**: `.cursor/rules/vibe-coding-cursor.mdc`, `cursor-context-efficiency.mdc`
- 🆕 **Skill `vibe-coding-cursor`**: workflow voor intent, escalatie en token-besparing
- 🆕 **VIBE-CODING-CURSOR.md** + commando **Open Vibe Coding Guide (Cursor)** (`smart.openVibeCodingGuide`)
