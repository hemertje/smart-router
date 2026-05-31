// Bijgewerkt: 2026-05-31 — actuele OpenRouter prijzen en modellen
export const MODEL_ROUTING = {
  // GRATIS TIER
  simple: {
    model: 'qwen/qwen3-next-80b-a3b-instruct:free',
    cost: 0,
    maxTokens: 262144,
    description: 'Qwen3 Next 80B (FREE, 262K ctx) — simpele vragen',
    supportsThinking: false
  },
  code_gen: {
    model: 'qwen/qwen3-coder:free',
    cost: 0,
    maxTokens: 1048576,
    description: 'Qwen3 Coder (FREE, 1M ctx) — code generatie',
    supportsThinking: true
  },
  multimodal: {
    model: 'qwen/qwen3-vl-32b-instruct',
    cost: 0.10,
    maxTokens: 262144,
    description: 'Qwen3 VL 32B — vision + code (afbeeldingen analyseren)',
    supportsThinking: false,
    supportsVision: true
  },

  // GOEDKOPE TIER ($0.10–$0.50/M)
  debug: {
    model: 'deepseek/deepseek-v4-flash',
    cost: 0.10,
    maxTokens: 1048576,
    description: 'DeepSeek V4 Flash ($0.10/M, 1M ctx) — debugging',
    supportsThinking: true
  },
  architecture: {
    model: 'qwen/qwen3-235b-a22b-2507',
    cost: 0.07,
    maxTokens: 262144,
    description: 'Qwen3 235B 2507 ($0.07/M) — architectuur screening',
    supportsThinking: true
  },
  architecture_screening: {
    model: 'qwen/qwen3-235b-a22b-thinking-2507',
    cost: 0.10,
    maxTokens: 262144,
    description: 'Qwen3 235B Thinking 2507 ($0.10/M) — diepere analyse',
    supportsThinking: true
  },

  // MID TIER ($0.50–$3/M)
  architecture_screening_alt: {
    model: 'deepseek/deepseek-v4-pro',
    cost: 0.43,
    maxTokens: 1048576,
    description: 'DeepSeek V4 Pro ($0.43/M, 1M ctx) — complexe architectuur',
    supportsThinking: true
  },
  architecture_premium: {
    model: 'moonshotai/kimi-k2.5',
    cost: 0.40,
    maxTokens: 262144,
    description: 'Kimi K2.5 ($0.40/M, 262K ctx) — premium architectuur',
    supportsThinking: true
  },

  // CLAUDE TIER (kwaliteit + MCP)
  roo_code_gen: {
    model: 'anthropic/claude-haiku-4.5',
    cost: 1.0,
    maxTokens: 200000,
    description: 'Claude Haiku 4.5 ($1/M) — snelle code taken',
    supportsThinking: false
  },
  roo_architect: {
    model: 'anthropic/claude-sonnet-4.6',
    cost: 3.0,
    maxTokens: 1000000,
    description: 'Claude Sonnet 4.6 ($3/M, 1M ctx) — architect mode',
    supportsThinking: true,
    supportsVision: true
  },
  roo_debug: {
    model: 'google/gemini-3.1-flash-lite',
    cost: 0.25,
    maxTokens: 1048576,
    description: 'Gemini 3.1 Flash Lite ($0.25/M, 1M ctx) — snelle debug',
    supportsThinking: true,
    supportsVision: true
  },
  roo_premium: {
    model: 'anthropic/claude-opus-4.8',
    cost: 5.0,
    maxTokens: 1000000,
    description: 'Claude Opus 4.8 ($5/M, 1M ctx) — zwaarste taken',
    supportsThinking: true,
    supportsVision: true
  },
};

// Arena Mode Battle Groups — bijgewerkt 2026-05-31 (343 modellen geanalyseerd)
export const ARENA_BATTLE_GROUPS = {
  // Absolute top — beste kwaliteit, kosten geen factor
  frontier: {
    name: 'Frontier',
    models: [
      'anthropic/claude-opus-4.8',      // $5/M, 1M ctx — nieuwste Opus
      'openai/gpt-5.5',                  // $5/M, 1M ctx — beste GPT
      'x-ai/grok-4.20',                  // $1.25/M, 2M ctx — langste context
      'google/gemini-3.1-pro-preview',   // $2/M, 1M ctx — Gemini top
    ],
    description: 'Beste modellen — maximale kwaliteit, kosten geen factor'
  },

  // Gratis — nul kosten, verrassend sterk
  free: {
    name: 'Free',
    models: [
      'qwen/qwen3-coder:free',                        // 1M ctx — beste gratis coder
      'qwen/qwen3-next-80b-a3b-instruct:free',        // 262K ctx — algemeen
      'moonshotai/kimi-k2.6:free',                    // 262K ctx — Kimi gratis
      'nvidia/nemotron-3-super-120b-a12b:free',       // 1M ctx — NVIDIA gratis
    ],
    description: 'Volledig gratis modellen — nul kosten'
  },

  // Coding — beste modellen voor code schrijven
  coding: {
    name: 'Coding',
    models: [
      'qwen/qwen3-coder:free',           // gratis, 1M ctx
      'openai/gpt-5.1-codex',            // $1.25/M — codex specialist
      'openai/gpt-5.3-codex',            // $1.75/M — nieuwere codex
      'anthropic/claude-sonnet-4.6',     // $3/M, 1M ctx — best algemeen
    ],
    description: 'Beste coding modellen — code generatie en refactoring'
  },

  // Fast — snelste respons, laagste latency
  fast: {
    name: 'Fast',
    models: [
      'deepseek/deepseek-v4-flash',      // $0.10/M, 1M ctx
      'google/gemini-3.1-flash-lite',    // $0.25/M, 1M ctx
      'bytedance-seed/seed-1.6-flash',   // $0.07/M, 262K ctx
      'anthropic/claude-haiku-4.5',      // $1/M — snelste Claude
    ],
    description: 'Snelste modellen — laagste latency en kosten'
  },

  // Hybrid — beste prijs/kwaliteit balans
  hybrid: {
    name: 'Hybrid',
    models: [
      'anthropic/claude-sonnet-4.6',     // $3/M — beste balans
      'moonshotai/kimi-k2.5',            // $0.40/M, 262K ctx
      'deepseek/deepseek-v4-pro',        // $0.43/M, 1M ctx
      'openai/gpt-5.1',                  // $1.25/M, 400K ctx
    ],
    description: 'Beste prijs/kwaliteit verhouding'
  },

  // Redeneren — thinking modellen voor complexe problemen
  reasoning: {
    name: 'Reasoning',
    models: [
      'qwen/qwen3-235b-a22b-thinking-2507',  // $0.10/M — gratis thinking
      'deepseek/deepseek-r1-0528',            // $0.50/M — beste R1
      'openai/o3',                            // $2/M — OpenAI reasoning
      'google/gemini-3.1-pro-preview',        // $2/M — Gemini reasoning
    ],
    description: 'Thinking/reasoning modellen voor complexe problemen'
  },

  // Vision — modellen die afbeeldingen kunnen zien
  vision: {
    name: 'Vision',
    models: [
      'qwen/qwen3-vl-32b-instruct',          // $0.10/M — beste gratis vision
      'anthropic/claude-sonnet-4.6',          // $3/M — Claude vision
      'google/gemini-2.5-flash',              // $0.30/M — Gemini vision
      'openai/gpt-5.4',                       // $2.50/M — GPT vision
    ],
    description: 'Modellen met vision support — kunnen afbeeldingen analyseren'
  },
};

// Actuele goedkoopste/gratis modellen per categorie — bijgewerkt 2026-05-31
export const CHINESE_MODELS = {
  qwen_coder_free: {
    model: 'qwen/qwen3-coder:free',
    cost: 0,
    maxTokens: 1048576,
    description: 'Qwen3 Coder (GRATIS, 1M ctx) — beste gratis coding model'
  },
  qwen_next_free: {
    model: 'qwen/qwen3-next-80b-a3b-instruct:free',
    cost: 0,
    maxTokens: 262144,
    description: 'Qwen3 Next 80B (GRATIS) — algemeen gebruik'
  },
  kimi_free: {
    model: 'moonshotai/kimi-k2.6:free',
    cost: 0,
    maxTokens: 262144,
    description: 'Kimi K2.6 (GRATIS, 262K ctx) — sterk Chinees model'
  },
  glm_free: {
    model: 'z-ai/glm-4.5-air:free',
    cost: 0,
    maxTokens: 131072,
    description: 'GLM 4.5 Air (GRATIS) — Chinese AI'
  },
  minimax: {
    model: 'minimax/minimax-m2.7',
    cost: 0.26,
    maxTokens: 204800,
    description: 'MiniMax M2.7 ($0.26/M, 204K ctx) — nieuwste MiniMax'
  },
  deepseek_fast: {
    model: 'deepseek/deepseek-v4-flash',
    cost: 0.10,
    maxTokens: 1048576,
    description: 'DeepSeek V4 Flash ($0.10/M, 1M ctx) — snel en goedkoop'
  },
  kimi_premium: {
    model: 'moonshotai/kimi-k2.5',
    cost: 0.40,
    maxTokens: 262144,
    description: 'Kimi K2.5 ($0.40/M) — premium Kimi'
  }
};

export type Intent = 'simple' | 'code_gen' | 'debug' | 'architecture' | 'architecture_screening' | 'architecture_screening_alt' | 'architecture_premium' | 'roo_code_gen' | 'roo_architect' | 'roo_debug' | 'roo_premium' | 'multimodal';
export type BattleGroup = 'frontier' | 'free' | 'coding' | 'fast' | 'hybrid' | 'reasoning' | 'vision';
export type BattleGroupName = BattleGroup;

export interface ModelConfig {
  model: string;
  cost: number;
  maxTokens: number;
  description: string;
  supportsThinking?: boolean;
  supportsVision?: boolean;
}

export interface RoutingResult {
  intent: Intent;
  config: ModelConfig;
  confidence: number;
}

export interface ArenaModeConfig {
  enabled: boolean;
  battleGroup: BattleGroup;
  models: string[];
  costMultiplier: number;
}

export interface ChineseModelConfig {
  enabled: boolean;
  costAdvantage: number;
  preferredModels: string[];
}
