# Apply, test & optimaliseer — Cursor + Smart Router

Stappen 5–7 van je setup: configuratie toepassen, integratie testen en zo nodig optimaliseren.

---

## 5. Apply configuratie

### Eenmalig

1. **Cursor openen** in de Smart Router workspace:
   ```bash
   cursor ~/Development/smart-router/
   ```

2. **User settings** staan al in:
   - `~/Library/Application Support/Cursor/User/settings.json`
   - `~/Library/Application Support/Cursor/User/keybindings.json`  
   Geen actie nodig tenzij je ze hebt gewijzigd; anders terugzetten of mergen.

3. **Cursor Models instellen** (belangrijk voor Smart Router):
   - **Cmd+,** → Cursor Settings (of **Cursor → Settings → Cursor Settings**)
   - Ga naar **Models**
   - Zet **Use custom endpoint** aan
   - **Base URL:** `http://localhost:3000/api/v1`
   - **Model:** `auto` of `cursor-sonnet`
   - **API key:** leeg laten als je server geen key vraagt (lokaal vaak zo)

4. **Extensies installeren** (optioneel, batterijvriendelijk):
   - **Cmd+Shift+X** → bij openen van deze workspace krijg je aanbevelingen
   - Of handmatig: Error Lens, Todo Tree, Path Intellisense, EditorConfig

5. **Window herladen** na wijzigingen aan settings:
   - **Cmd+Shift+P** → “Developer: Reload Window”

---

## 6. Test integratie

### Smart Router moet draaien

```bash
cd ~/Development/smart-router
npm run cursor-server
```

Wacht tot je iets als “Smart Router server is responding” ziet.

### Automatische test (in een tweede terminal)

```bash
cd ~/Development/smart-router
chmod +x scripts/test-cursor-integration.sh
./scripts/test-cursor-integration.sh
```

- **Health OK + Chat 200** → klaar om in Cursor te testen.
- **Health fail** → Smart Router niet gestart of verkeerde poort.
- **Chat niet 200** → controleer API keys in `.env.cursor`.

### Handmatige test in Cursor

1. **Cmd+K** in een editor → inline AI (tab completion); zou via Smart Router moeten gaan.
2. **Cmd+Shift+I** → Composer openen; stel een korte vraag en controleer of je een antwoord krijgt.
3. **Cmd+Shift+N** → nieuwe AI chat; idem.

Als je hier antwoorden krijgt, gebruikt Cursor je Smart Router.

---

## 7. Optimaliseer indien nodig

| Probleem | Actie |
|----------|--------|
| Cursor gebruikt Smart Router niet | Cursor Settings → Models → Base URL exact `http://localhost:3000/api/v1`, model `auto` of `cursor-sonnet`, herlaad window. |
| “Connection refused” / timeouts | `npm run cursor-server` in smart-router; controleer of poort 3000 vrij is. |
| Slechte batterijduur | settings.json heeft al: geen smooth scrolling, minimap uit, file watcher exclusions, beperkte tab count. Sluit onnodige Cursor-windows en zware extensies. |
| Trage AI-respons | In Smart Router: snellere modellen voor eenvoudige taken (bijv. cursor-haiku voor autocomplete); in .env.cursor eventueel `PERFORMANCE_MODE` / model-keuze aanpassen. |
| API/key errors in Smart Router logs | Vul in `.env.cursor` o.a. `ANTHROPIC_API_KEY`, `OPENAI_API_KEY`, `GOOGLE_API_KEY` (voor de modellen die je gebruikt). |

### Snel herstarten

- Stop Smart Router (Ctrl+C in de terminal waar `cursor-server` draait).
- Opnieuw: `npm run cursor-server`.
- In Cursor: **Cmd+Shift+P** → “Developer: Reload Window” als je alleen Cursor wilt herladen.

---

## Checklist

- [ ] Smart Router draait (`npm run cursor-server`)
- [ ] `./scripts/test-cursor-integration.sh` slaagt
- [ ] Cursor → Models → custom endpoint `http://localhost:3000/api/v1`
- [ ] Cmd+K / Cmd+Shift+I werken en geven antwoord
- [ ] Na wijzigingen: Reload Window indien nodig

Daarna ben je klaar voor batterijvriendelijke vibe coding met Smart Router.
