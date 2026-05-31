import express from 'express';
import cors from 'cors';
import * as https from 'https';
import * as dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json({ limit: '10mb' }));

const PORT = process.env.PROXY_PORT || 3100;
const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY || '';

// Model routing tabel — cost in $/M tokens
const MODEL_ROUTING: Record<string, { model: string; cost: number; maxTokens: number; description: string }> = {
  simple:                   { model: 'xiaomi/mimo-v2-flash',       cost: 0,     maxTokens: 4096,    description: 'Simpele vragen (FREE)' },
  code_gen:                 { model: 'qwen/qwen3-coder-next',       cost: 0,     maxTokens: 8192,    description: 'Code generatie (FREE)' },
  debug:                    { model: 'minimax/minimax-m2.5',        cost: 0.28,  maxTokens: 8192,    description: 'Debugging' },
  architecture:             { model: 'qwen/qwen3-235b-a22b',        cost: 0,     maxTokens: 8192,    description: 'Architectuur (FREE)' },
  architecture_premium:     { model: 'qwen/qwen3-max-thinking',     cost: 0,     maxTokens: 1000000, description: 'Premium architectuur (FREE)' },
  multimodal:               { model: 'qwen/qwen3-vl-8b-thinking',   cost: 0,     maxTokens: 8192,    description: 'Vision (FREE)' },
};

// Intent classificatie op basis van keywords
function classifyIntent(query: string): string {
  const q = query.toLowerCase();

  // Multimodal check
  if (q.includes('screenshot') || q.includes('afbeelding') || q.includes('image') || q.includes('foto')) {
    return 'multimodal';
  }

  // Architecture/planning
  if (/\b(ontwerp|architect|plan|structuur|hoe\s+moet|aanpak|strategie|design|best practice)\b/.test(q)) {
    return query.length > 300 ? 'architecture_premium' : 'architecture';
  }

  // Debug
  if (/\b(error|fout|werkt niet|fix|debug|probleem|issue|broken|why|waarom)\b/.test(q)) {
    return 'debug';
  }

  // Code generatie
  if (/\b(maak|schrijf|genereer|implementeer|bouw|create|generate|code|function|class|api|script)\b/.test(q)) {
    return 'code_gen';
  }

  // Lang = waarschijnlijk complex
  if (query.length > 500) return 'architecture';

  return 'simple';
}

// OpenRouter API call
function openRouterRequest(body: object): Promise<any> {
  return new Promise((resolve, reject) => {
    const data = JSON.stringify(body);
    const req = https.request({
      hostname: 'openrouter.ai',
      port: 443,
      path: '/api/v1/chat/completions',
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(data),
        'HTTP-Referer': 'https://github.com/hemertje/smart-router',
        'X-Title': 'Smart Router Proxy',
      },
    }, (res) => {
      let raw = '';
      res.on('data', chunk => raw += chunk);
      res.on('end', () => {
        try { resolve(JSON.parse(raw)); }
        catch { resolve(raw); }
      });
    });
    req.on('error', reject);
    req.setTimeout(60000, () => { req.destroy(new Error('Timeout')); });
    req.write(data);
    req.end();
  });
}

let totalRequests = 0;
let totalCostSaved = 0;

// Health endpoint
app.get('/health', (_req, res) => {
  res.json({
    status: 'ok',
    port: PORT,
    totalRequests,
    totalCostSaved: `$${totalCostSaved.toFixed(4)}`,
    apiKey: OPENROUTER_API_KEY ? '✓ geconfigureerd' : '✗ ontbreekt',
  });
});

// Models endpoint
app.get('/v1/models', (_req, res) => {
  res.json({
    object: 'list',
    data: Object.entries(MODEL_ROUTING).map(([id, cfg]) => ({
      id, object: 'model', created: Date.now(), owned_by: 'smart-router',
      description: cfg.description, cost: cfg.cost,
    })),
  });
});

// Chat completions — hoofd endpoint
app.post('/v1/chat/completions', async (req, res) => {
  const { messages, model: requestedModel, stream, max_tokens, temperature } = req.body;

  if (!messages?.length) {
    return res.status(400).json({ error: 'messages required' });
  }

  // Laatste user bericht voor classificatie
  const lastUser = [...messages].reverse().find((m: any) => m.role === 'user');
  const query = typeof lastUser?.content === 'string'
    ? lastUser.content
    : (lastUser?.content?.find((c: any) => c.type === 'text')?.text ?? '');

  // Model kiezen
  const intent = (!requestedModel || requestedModel === 'smart-router' || requestedModel === 'auto')
    ? classifyIntent(query)
    : 'simple';

  const routing = MODEL_ROUTING[intent] ?? MODEL_ROUTING.simple;
  const chosenModel = (!requestedModel || requestedModel === 'smart-router' || requestedModel === 'auto')
    ? routing.model
    : requestedModel;

  // Kosten besparing bijhouden (baseline = Sonnet $3/M)
  const saved = Math.max(0, 3.0 - routing.cost) * (query.length / 1_000_000);
  totalCostSaved += saved;
  totalRequests++;

  console.log(`[SmartRouter] #${totalRequests} intent=${intent} → ${chosenModel} ($${routing.cost}/M) | bespaard: $${totalCostSaved.toFixed(5)}`);

  // Streaming niet ondersteund in deze versie — fallback naar non-streaming
  if (stream) {
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
  }

  try {
    const result = await openRouterRequest({
      model: chosenModel,
      messages,
      stream: false,
      max_tokens: max_tokens ?? routing.maxTokens,
      temperature: temperature ?? 0.7,
    });

    if (stream) {
      const content = result.choices?.[0]?.message?.content ?? '';
      const chunk = JSON.stringify({
        id: `chatcmpl-${Date.now()}`,
        object: 'chat.completion.chunk',
        model: chosenModel,
        choices: [{ index: 0, delta: { role: 'assistant', content }, finish_reason: 'stop' }],
        'x-smart-router': { intent, model: chosenModel, cost: routing.cost },
      });
      res.write(`data: ${chunk}\n\ndata: [DONE]\n\n`);
      return res.end();
    }

    return res.json({
      id: `chatcmpl-${Date.now()}`,
      object: 'chat.completion',
      created: Math.floor(Date.now() / 1000),
      model: chosenModel,
      choices: result.choices ?? [],
      usage: result.usage ?? {},
      'x-smart-router': { intent, model: chosenModel, cost: routing.cost },
    });
  } catch (err: any) {
    console.error('[SmartRouter] Fout:', err.message);
    return res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`\n✅ Smart Router Proxy actief op http://localhost:${PORT}`);
  console.log(`   ${Object.keys(MODEL_ROUTING).length} intents geconfigureerd`);
  console.log(`   OpenRouter: ${OPENROUTER_API_KEY ? '✓' : '✗ OPENROUTER_API_KEY ontbreekt in .env'}\n`);
});
