// Provider catalog system (inspired by free-claude-code)
// Multi-provider support for dynamic model routing

export interface ProviderModelInfo {
  modelId: string;
  supportsThinking?: boolean;
  maxTokens?: number;
  costPer1M?: number;
}

export interface ProviderConfig {
  name: string;
  baseUrl: string;
  apiKey?: string;
  models: ProviderModelInfo[];
  supportsTools?: boolean;
}

export class ProviderCatalog {
  private providers: Map<string, ProviderConfig> = new Map();

  constructor() {
    this.initializeProviders();
  }

  private initializeProviders(): void {
    // OpenRouter (primary provider)
    this.providers.set('openrouter', {
      name: 'OpenRouter',
      baseUrl: 'https://openrouter.ai/api/v1',
      models: [
        { modelId: 'xiaomi/mimo-v2-flash', supportsThinking: false, maxTokens: 4096, costPer1M: 0 },
        { modelId: 'qwen/qwen3-coder-next', supportsThinking: false, maxTokens: 8192, costPer1M: 0 },
        { modelId: 'minimax/minimax-m2.5', supportsThinking: false, maxTokens: 8192, costPer1M: 0.15 },
        { modelId: 'qwen/qwen3-235b-a22b', supportsThinking: false, maxTokens: 8192, costPer1M: 0 },
        { modelId: 'qwen/qwen3.5-397b-a17b', supportsThinking: false, maxTokens: 262144, costPer1M: 0.36 },
        { modelId: 'qwen/qwen3-max-thinking', supportsThinking: true, maxTokens: 1000000, costPer1M: 0 },
        { modelId: 'qwen/qwen3-vl-8b-thinking', supportsThinking: true, maxTokens: 8192, costPer1M: 0 },
        { modelId: 'anthropic/claude-haiku-4.5', supportsThinking: false, maxTokens: 200000, costPer1M: 0.8 },
        { modelId: 'anthropic/claude-sonnet-4.6', supportsThinking: true, maxTokens: 1000000, costPer1M: 3.0 },
        { modelId: 'google/gemini-2.0-flash-001', supportsThinking: false, maxTokens: 1000000, costPer1M: 0.1 },
        { modelId: 'anthropic/claude-opus-4.6', supportsThinking: true, maxTokens: 1000000, costPer1M: 15.0 },
        { modelId: 'qwen/qwen3-vl-32b-instruct', supportsThinking: false, maxTokens: 32768, costPer1M: 0.45 },
      ],
      supportsTools: true
    });

    // Future providers can be added here (DeepSeek, Kimi, etc.)
  }

  getProvider(providerName: string): ProviderConfig | undefined {
    return this.providers.get(providerName);
  }

  getAllProviders(): ProviderConfig[] {
    return Array.from(this.providers.values());
  }

  getModelInfo(modelId: string): ProviderModelInfo | undefined {
    for (const provider of this.providers.values()) {
      const model = provider.models.find(m => m.modelId === modelId);
      if (model) return model;
    }
    return undefined;
  }

  getModelsByCapability(supportsThinking: boolean): ProviderModelInfo[] {
    const allModels: ProviderModelInfo[] = [];
    for (const provider of this.providers.values()) {
      allModels.push(...provider.models.filter(m => m.supportsThinking === supportsThinking));
    }
    return allModels;
  }

  addProvider(providerName: string, config: ProviderConfig): void {
    this.providers.set(providerName, config);
  }

  removeProvider(providerName: string): boolean {
    return this.providers.delete(providerName);
  }
}

// Singleton instance
export const providerCatalog = new ProviderCatalog();
