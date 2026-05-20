#!/usr/bin/env bash
# Test Smart Router ↔ Cursor integratie
# Gebruik: ./scripts/test-cursor-integration.sh

set -e
BASE_URL="${CURSOR_SMART_ROUTER_URL:-http://localhost:3000}"
API_URL="${BASE_URL}/api/v1"

echo "🔍 Smart Router integratie test"
echo "   Base: $BASE_URL"
echo ""

# 1. Health check
echo "1️⃣  Health check..."
if curl -sf "${BASE_URL}/health" > /dev/null; then
  echo "   ✅ Smart Router is bereikbaar"
else
  echo "   ❌ Smart Router reageert niet op ${BASE_URL}/health"
  echo "   Start met: npm run cursor-server"
  exit 1
fi

# 2. API endpoint (chat/completions) bereikbaar
echo "2️⃣  Chat API check..."
HTTP_CODE=$(curl -s -o /tmp/smart-router-test.json -w "%{http_code}" -X POST "${API_URL}/chat/completions" \
  -H "Content-Type: application/json" \
  -d '{"model":"cursor-haiku","messages":[{"role":"user","content":"Hi"}],"max_tokens":5}' 2>/dev/null || echo "000")

if [[ "$HTTP_CODE" == "200" ]]; then
  echo "   ✅ Chat completions endpoint OK (200)"
elif [[ "$HTTP_CODE" == "000" ]]; then
  echo "   ❌ Geen verbinding met ${API_URL}/chat/completions"
  exit 1
else
  echo "   ⚠️  Response: HTTP $HTTP_CODE (controlleer .env.cursor API keys)"
  cat /tmp/smart-router-test.json 2>/dev/null | head -3 || true
fi

# 3. Cursor settings hint
echo ""
echo "3️⃣  Cursor configuratie"
echo "   Controleer in Cursor: Settings → Cursor Settings → Models"
echo "   → Custom endpoint Base URL: ${API_URL}"
echo "   → Model: auto (of cursor-sonnet)"
echo ""
echo "✅ Basis integratie getest. Open Cursor, Cmd+K voor inline AI of Cmd+Shift+I voor Composer."
