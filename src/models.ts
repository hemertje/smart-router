// Bijgewerkt: 2026-06-24 — OpenRouter modellen geverifieerd (343+ modellen)

export const MODEL_ROUTING = {
  // GRATIS TIER
  simple: {
    model: 'qwen/qwen3-next-80b-a3b-instruct:free',
    cost: 0,
    maxTokens: 262144,
    description: 'Qwen3 Next 80B (FREE, 262K ctx) — simpele vragen',
    supportsThinking: false,
  },
  code_gen: {
    model: 'qwen/qwen3-coder-next',
    cost: 0.11,
    maxTokens: 262144,
    description: 'Qwen3 Coder Next ($0.11/M) — watchlist code generation',
    supportsThinking: true,
  },
  code_gen_free: {
    model: 'qwen/qwen3-coder:free',
    cost: 0,
    maxTokens: 1048576,
    description: 'Qwen3 Coder (FREE, 1M ctx) — fallback code generatie',
    supportsThinking: true,
  },
  multimodal: {
    model: 'qwen/qwen3-vl-8b-thinking',
    cost: 0.12,
    maxTokens: 256000,
    description: 'Qwen3 VL 8B Thinking — vision + reasoning (watchlist)',
    supportsThinking: true,
    supportsVision: true,
  },
  multimodal_legacy: {
    model: 'qwen/qwen3-vl-32b-instruct',
    cost: 0.10,
    maxTokens: 262144,
    description: 'Qwen3 VL 32B — vision fallback',
    supportsThinking: false,
    supportsVision: true,
  },

  // GOEDKOPE TIER
  debug: {
    model: 'deepseek/deepseek-v4-flash',
    cost: 0.10,
    maxTokens: 1048576,
    description: 'DeepSeek V4 Flash ($0.10/M, 1M ctx) — debugging',
    supportsThinking: true,
  },
  architecture: {
    model: 'qwen/qwen3-235b-a22b-2507',
    cost: 0.09,
    maxTokens: 262144,
    description: 'Qwen3 235B 2507 ($0.09/M) — architectuur screening',
    supportsThinking: true,
  },
  architecture_screening: {
    model: 'qwen/qwen3-235b-a22b-thinking-2507',
    cost: 0.10,
    maxTokens: 262144,
    description: 'Qwen3 235B Thinking 2507 ($0.10/M) — diepere analyse',
    supportsThinking: true,
  },

  // MID TIER
  architecture_screening_alt: {
    model: 'qwen/qwen3.7-max',
    cost: 1.25,
    maxTokens: 1000000,
    description: 'Qwen3.7 Max ($1.25/M, 1M ctx) — premium screening',
    supportsThinking: true,
  },
  architecture_screening_legacy: {
    model: 'qwen/qwen3.5-397b-a17b',
    cost: 0.39,
    maxTokens: 256000,
    description: 'Qwen3.5 397B ($0.39/M) — legacy visual agentic',
    supportsThinking: true,
  },
  architecture_premium: {
    model: 'qwen/qwen3-max-thinking',
    cost: 0.78,
    maxTokens: 262144,
    description: 'Qwen3 Max Thinking ($0.78/M) — premium reasoning (watchlist)',
    supportsThinking: true,
  },

  // CLAUDE / GEMINI TIER (Roo Code)
  roo_code_gen: {
    model: 'anthropic/claude-haiku-4.5',
    cost: 1.0,
    maxTokens: 200000,
    description: 'Claude Haiku 4.5 ($1/M) — snelle code taken',
    supportsThinking: false,
  },
  roo_architect: {
    model: 'anthropic/claude-sonnet-4.6',
    cost: 3.0,
    maxTokens: 1000000,
    description: 'Claude Sonnet 4.6 ($3/M, 1M ctx) — architect mode',
    supportsThinking: true,
    supportsVision: true,
  },
  roo_debug: {
    model: 'google/gemini-2.5-flash-lite',
    cost: 0.10,
    maxTokens: 1048576,
    description: 'Gemini 2.5 Flash Lite ($0.10/M, 1M ctx) — snelle debug',
    supportsThinking: true,
    supportsVision: true,
  },
  roo_premium: {
    model: 'anthropic/claude-opus-4.8',
    cost: 5.0,
    maxTokens: 1000000,
    description: 'Claude Opus 4.8 ($5/M, 1M ctx) — zwaarste taken',
    supportsThinking: true,
    supportsVision: true,
  },
};

export const ARENA_BATTLE_GROUPS = {
  frontier: {
    name: 'Frontier',
    models: [
      'anthropic/claude-opus-4.8',
      'anthropic/claude-sonnet-4.6',
      'openai/gpt-5.5',
      'google/gemini-3.1-pro-preview',
    ],
    description: 'Beste modellen — maximale kwaliteit',
  },
  free: {
    name: 'Free',
    models: [
      'qwen/qwen3-coder:free',
      'qwen/qwen3-next-80b-a3b-instruct:free',
      'nvidia/nemotron-3-super-120b-a12b:free',
      'qwen/qwen3-235b-a22b',
    ],
    description: 'Volledig gratis modellen',
  },
  coding: {
    name: 'Coding',
    models: [
      'qwen/qwen3-coder-next',
      'qwen/qwen3-coder:free',
      'openai/gpt-5.3-codex',
      'anthropic/claude-sonnet-4.6',
    ],
    description: 'Beste coding modellen',
  },
  fast: {
    name: 'Fast',
    models: [
      'deepseek/deepseek-v4-flash',
      'google/gemini-2.5-flash-lite',
      'xiaomi/mimo-v2.5',
      'anthropic/claude-haiku-4.5',
    ],
    description: 'Snelste modellen — laagste latency',
  },
  hybrid: {
    name: 'Hybrid',
    models: [
      'anthropic/claude-sonnet-4.6',
      'qwen/qwen3.7-plus',
      'deepseek/deepseek-v4-pro',
      'openai/gpt-5.1',
    ],
    description: 'Beste prijs/kwaliteit balans',
  },
  reasoning: {
    name: 'Reasoning',
    models: [
      'qwen/qwen3-max-thinking',
      'qwen/qwen3-235b-a22b-thinking-2507',
      'deepseek/deepseek-r1-0528',
      'openai/o3',
    ],
    description: 'Thinking modellen voor complexe problemen',
  },
  vision: {
    name: 'Vision',
    models: [
      'qwen/qwen3-vl-8b-thinking',
      'qwen/qwen3-vl-32b-instruct',
      'anthropic/claude-sonnet-4.6',
      'google/gemini-2.5-flash',
    ],
    description: 'Vision modellen — afbeeldingen analyseren',
  },
};

export const CHINESE_MODELS = {
  qwen_coder_free: {
    model: 'qwen/qwen3-coder:free',
    cost: 0,
    maxTokens: 1048576,
    description: 'Qwen3 Coder (GRATIS, 1M ctx)',
  },
  qwen_coder_next: {
    model: 'qwen/qwen3-coder-next',
    cost: 0.11,
    maxTokens: 262144,
    description: 'Qwen3 Coder Next ($0.11/M)',
  },
  qwen_next_free: {
    model: 'qwen/qwen3-next-80b-a3b-instruct:free',
    cost: 0,
    maxTokens: 262144,
    description: 'Qwen3 Next 80B (GRATIS)',
  },
  qwen37_plus: {
    model: 'qwen/qwen3.7-plus',
    cost: 0.32,
    maxTokens: 1000000,
    description: 'Qwen3.7 Plus ($0.32/M, 1M ctx)',
  },
  qwen37_max: {
    model: 'qwen/qwen3.7-max',
    cost: 1.25,
    maxTokens: 1000000,
    description: 'Qwen3.7 Max ($1.25/M)',
  },
  qwen35_plus_dated: {
    model: 'qwen/qwen3.5-plus-20260420',
    cost: 0.30,
    maxTokens: 1000000,
    description: 'Qwen3.5 Plus 2026-04-20 ($0.30/M)',
  },
  minimax: {
    model: 'minimax/minimax-m2.7',
    cost: 0.26,
    maxTokens: 204800,
    description: 'MiniMax M2.7 ($0.26/M)',
  },
  deepseek_fast: {
    model: 'deepseek/deepseek-v4-flash',
    cost: 0.10,
    maxTokens: 1048576,
    description: 'DeepSeek V4 Flash ($0.10/M)',
  },
  mimo: {
    model: 'xiaomi/mimo-v2.5',
    cost: 0.11,
    maxTokens: 1048576,
    description: 'Xiaomi Mimo v2.5 ($0.11/M, 1M ctx)',
  },
  kimi_premium: {
    model: 'moonshotai/kimi-k2.5',
    cost: 0.40,
    maxTokens: 262144,
    description: 'Kimi K2.5 ($0.40/M)',
  },
};

export type Intent = keyof typeof MODEL_ROUTING;
export type BattleGroup = keyof typeof ARENA_BATTLE_GROUPS;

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
