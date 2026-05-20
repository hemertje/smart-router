# Cursor Setup Guide — MacBook Air M5 + Smart Router

**Hardware:** MacBook Air M5, 24GB RAM, 1TB SSD  
**Usage:** Vibe coding, AI development, 8+ hour battery-optimized workflow  
**AI Provider:** Smart Router at `http://localhost:3000/api/v1`

**Vibe coding (this repo):** Cursor laadt automatisch **Project Rules** uit `.cursor/rules/` (intent + context discipline). Volledige gids: `VIBE-CODING-CURSOR.md` of Command Palette → **Smart Router: Open Vibe Coding Guide (Cursor)**.

---

## 1. Settings (settings.json)

Your Cursor user settings are at:

- **macOS:** `~/Library/Application Support/Cursor/User/settings.json`

The configuration already includes:

| Area | What’s configured |
|------|--------------------|
| **Smart Router** | Custom AI provider → `http://localhost:3000/api/v1`, auto model, intelligent routing, cost optimization, fallback |
| **Battery (8+ hr)** | No smooth scrolling, minimap off, heavy file watcher exclusions, TS server memory cap, auto-save after delay |
| **ARM64 / M5** | `cursor.performance.m5` (GPU, parallel, memory, thermal, battery saver), performance monitoring |
| **Minimal UI** | Activity bar hidden, single tab, no breadcrumbs, minimal SCM decorations, Zen options |
| **Auto-save** | `afterDelay` 2s, hot exit on close, trim whitespace/final newlines |
| **Thermal** | Reduced hover/parameter hint work, extensions auto-update off |

After changing `settings.json`, run **Cmd+Shift+P → “Developer: Reload Window”** once.

---

## 2. Recommended Extensions

Install from Cursor: **Cmd+Shift+X** → search by ID or name.

### Core (battery & flow friendly)

| Extension | ID | Why |
|-----------|-----|-----|
| **Error Lens** | `usernamehw.errorlens` | Inline errors → fewer panel opens, better flow |
| **Todo Tree** | `gruntfuggly.todo-tree` | TODOs/FIXMEs in sidebar, low CPU |
| **Path Intellisense** | `christian-kohler.path-intellisense` | Fast path completion |
| **EditorConfig** | `editorconfig.editorconfig` | Consistent formatting across projects |

### AI & Smart Router

| Extension | ID | Why |
|-----------|-----|-----|
| **Smart Router (local)** | Your Smart Router VSIX / built-in | Uses `localhost:3000` from settings |

### Optional (add only if you need them)

| Extension | ID | Why |
|-----------|-----|-----|
| **GitLens** | `eamodio.gitlens` | Rich git info; disable heavy features to save battery |
| **Thunder Client** | `rangav.vscode-thunder-client` | Lightweight API testing |
| **ESLint** | `dbaeumer.vscode-eslint` | JS/TS linting (run on save, not on idle) |
| **Prettier** | `esbenp.prettier-vscode` | Format on save (if not using EditorConfig only) |

### Extensions to avoid for battery

- Heavy language servers you don’t use (disable or uninstall).
- Themes with heavy animations or custom renderers.
- Extensions that poll or index the whole disk; prefer ones that run on save or on demand.

---

## 3. Keyboard Shortcuts (keybindings.json)

Location: `~/Library/Application Support/Cursor/User/keybindings.json`

### AI & Smart Router

| Shortcut | Action |
|----------|--------|
| **Cmd+Shift+N** | New AI chat |
| **Cmd+Shift+I** | Open Composer |
| **Cmd+K** | Trigger inline suggestion (tab completion) |
| **Cmd+Shift+K** | Quick fix |

### Flow & UI

| Shortcut | Action |
|----------|--------|
| **Cmd+Shift+Z** | Toggle Zen mode |
| **Cmd+B** | Toggle sidebar |
| **Cmd+J** | Toggle panel (terminal, etc.) |
| **Ctrl+Cmd+F** | Toggle full screen |

### Navigation

| Shortcut | Action |
|----------|--------|
| **Cmd+P** | Quick open file |
| **Cmd+Shift+P** | Command palette |
| **Cmd+Shift+O** | Go to symbol in file |
| **Cmd+Shift+F** | Find in files |
| **Ctrl+-** | Go back |
| **Ctrl+Shift+-** | Go forward |

### Editor

| Shortcut | Action |
|----------|--------|
| **Cmd+S** | Save |
| **Cmd+Shift+S** | Save all |
| **Shift+Alt+F** | Format document |
| **Cmd+D** | Add next occurrence to selection |
| **Cmd+Shift+L** | Select all occurrences of selection |
| **Alt+Cmd+Up/Down** | Add cursor above/below |
| **Cmd+/** | Toggle line comment |
| **F2** | Rename symbol |
| **Cmd+.** | Quick fix |
| **F8** | Next error |
| **Shift+F8** | Previous error |

### Terminal & Tabs

| Shortcut | Action |
|----------|--------|
| **Ctrl+`** | Toggle terminal |
| **Cmd+Shift+`** | New terminal |
| **Ctrl+Tab** | Next editor tab |
| **Ctrl+Shift+Tab** | Previous editor tab |
| **Cmd+W** | Close editor |
| **Cmd+Shift+T** | Reopen closed editor |

To change any shortcut: **Cmd+Shift+P → “Open Keyboard Shortcuts (JSON)”** and edit `keybindings.json`.

---

## 4. Workspace Organization Tips

### Project layout (Smart Router + vibe coding)

- Keep **Smart Router** at repo root (e.g. `~/Development/smart-router/`) and start it once per day:
  - `npm run cursor-server` (or your script that runs the server on port 3000).
- Use **one Cursor window per project** (or per “focus area”) to limit memory and indexing.

### Folders to exclude from indexing (already in settings)

- `node_modules`, `.git`, `dist`, `build`, `.cache` are in `files.watcherExclude`.
- For very large repos, add more in `settings.json` under `files.watcherExclude` (e.g. `**/vendor/**`, `**/__pycache__/**`) to save CPU and battery.

### Workspace settings (per project)

- Use **.vscode/settings.json** (or Cursor workspace settings) for:
  - Project-specific formatter (e.g. Prettier config path).
  - Language-specific rules (e.g. TypeScript strictness).
  - Paths to tests/linters so they only run on relevant files.
- Use **.editorconfig** for indentation and line endings so Cursor + EditorConfig extension stay consistent with the rest of the team.

### Sessions and battery

- **Before a long session:** Start Smart Router, open Cursor, reload once after changing settings.
- **When battery is low:** Rely on existing settings (no smooth scroll, minimap off, auto-save); avoid opening many terminals or heavy Git history UIs.
- **Thermal:** Settings already reduce hover/parameter work; if the machine gets hot, close unused tabs and extra Cursor windows.

### Backup and sync

- Back up (or version-control) these files so you can restore the same setup:
  - `~/Library/Application Support/Cursor/User/settings.json`
  - `~/Library/Application Support/Cursor/User/keybindings.json`
- You can symlink them from a dotfiles repo or copy them to Smart Router’s repo for reference.

---

## Quick checklist

1. **Smart Router** running at `http://localhost:3000` (e.g. `npm run cursor-server` in `smart-router`).
2. **Cursor** uses `settings.json` and `keybindings.json` from this guide (reload window after edits).
3. **Cursor Models**: Settings → Cursor Settings → Models → Custom endpoint Base URL: `http://localhost:3000/api/v1`, model: `auto`.
4. **Extensions**: see `.vscode/extensions.json` in this repo (Error Lens, Todo Tree, Path Intellisense, EditorConfig); install only what you need for 8+ hour battery.
5. **Workspace**: one window per project, exclude large folders, use `.vscode/settings.json` and `.editorconfig` per repo.

**Apply, test & optimaliseer:** zie [APPLY-TEST-OPTIMIZE.md](./APPLY-TEST-OPTIMIZE.md) voor stappen 5–7 (config toepassen, integratie testen, optimaliseren).  
Test script: `./scripts/test-cursor-integration.sh`.

You’re set for battery-optimized, Smart Router–backed vibe coding on your MacBook Air M5.
