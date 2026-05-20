import { Intent, MODEL_ROUTING } from './models';
import { OpenRouterClient } from './openrouter';

const INTENT_DESCRIPTIONS = {
  simple: 'Simple queries: git commands, file operations, help requests, explanations',
  code_gen: 'Code generation: create functions, classes, APIs, implement features',
  debug: 'Debugging: fix errors, troubleshoot issues, investigate problems',
  architecture: 'Architecture: design patterns, system design, best practices',
  architecture_screening: 'Architecture screening: quick evaluation of design approaches',
  architecture_screening_alt: 'Architecture screening alternative: alternative design evaluation',
  architecture_premium: 'Premium architecture: complex reasoning about system design',
  roo_code_gen: 'Roo Code generation: delegated code generation via Roo Code',
  roo_architect: 'Roo architect: architectural planning via Roo Code',
  roo_debug: 'Roo debug: debugging via Roo Code integration',
  roo_premium: 'Roo premium: complex orchestration via Roo Code',
  multimodal: 'Multimodal: vision-language tasks involving images'
};

const CLASSIFICATION_PROMPT = `Classify the following user query into one of these intents:
- simple: Simple queries (git, file ops, help, explanations)
- code_gen: Code generation (create functions, classes, APIs)
- debug: Debugging (fix errors, troubleshoot issues)
- architecture: Architecture (design patterns, system design)
- architecture_screening: Quick architecture evaluation
- architecture_screening_alt: Alternative architecture evaluation
- architecture_premium: Complex architecture reasoning
- roo_code_gen: Roo Code delegated generation
- roo_architect: Roo Code architectural planning
- roo_debug: Roo Code debugging
- roo_premium: Roo Code complex orchestration
- multimodal: Vision-language tasks

Return ONLY the intent name as a single word, nothing else.

Query:`;

export class IntentClassifier {
  private openRouterClient: OpenRouterClient | undefined;
  private useLLM: boolean;
  private fallbackEnabled: boolean;

  constructor(apiKey?: string, useLLM: boolean = true, fallbackEnabled: boolean = true) {
    if (apiKey) {
      this.openRouterClient = new OpenRouterClient(apiKey);
    }
    this.useLLM = useLLM;
    this.fallbackEnabled = fallbackEnabled;
  }

  async classify(query: string): Promise<Intent> {
    const lowerQuery = query.toLowerCase();

    // Handle empty query
    if (!lowerQuery || lowerQuery.trim() === '') {
      return 'simple';
    }

    // Use LLM-based classification if enabled and client available
    if (this.useLLM && this.openRouterClient) {
      try {
        const intent = await this.classifyWithLLM(query);
        return intent;
      } catch (error) {
        if (this.fallbackEnabled) {
          return this.classifyWithFallback(query);
        }
        throw error;
      }
    }

    // Fallback to rule-based classification
    return this.classifyWithFallback(query);
  }

  classifySync(query: string): Intent {
    return this.classifyWithFallback(query);
  }

  private async classifyWithLLM(query: string): Promise<Intent> {
    if (!this.openRouterClient) {
      throw new Error('OpenRouter client not initialized');
    }

    try {
      const response = await this.openRouterClient.complete(
        'xiaomi/mimo-v2-flash', // Use free model for classification
        [
          { role: 'user', content: `${CLASSIFICATION_PROMPT}\n${query}` }
        ],
        { max_tokens: 50, temperature: 0.1 } // Low temperature for consistent classification
      );

      const intent = response.choices[0]?.message?.content?.trim().toLowerCase() as Intent;

      // Validate the returned intent
      if (this.isValidIntent(intent)) {
        return intent;
      }

      // Fallback if invalid intent returned
      return this.classifyWithFallback(query);
    } catch (error) {
      throw new Error(`LLM classification failed: ${error}`);
    }
  }

  private classifyWithFallback(query: string): Intent {
    const lowerQuery = query.toLowerCase();

    // Fallback to keyword matching
    const patterns = {
      simple: ['git', 'status', 'ls', 'cd', 'help', 'what is', 'list', 'show', 'check', 'verify', 'tell me', 'explain', 'describe'],
      code_gen: ['create', 'generate', 'implement', 'add', 'build', 'write', 'make', 'develop', 'code', 'function', 'class', 'api'],
      debug: ['why', 'error', 'not working', 'failed', 'broken', 'issue', 'problem', 'fix', 'debug', 'troubleshoot', 'wrong'],
      architecture: ['design', 'plan', 'should', 'architecture', 'structure', 'pattern', 'approach', 'strategy', 'best practice', 'organize']
    };

    const scores = {
      simple: this.countMatches(lowerQuery, patterns.simple),
      code_gen: this.countMatches(lowerQuery, patterns.code_gen),
      debug: this.countMatches(lowerQuery, patterns.debug),
      architecture: this.countMatches(lowerQuery, patterns.architecture),
      architecture_screening: 0,
      architecture_screening_alt: 0,
      architecture_premium: 0,
      roo_code_gen: 0,
      roo_architect: 0,
      roo_debug: 0,
      roo_premium: 0,
      multimodal: 0
    };

    const bestIntent = Object.entries(scores).reduce((a, b) =>
      scores[a[0] as Intent] > scores[b[0] as Intent] ? a : b
    )[0] as Intent;

    return scores[bestIntent] > 0 ? bestIntent : 'simple';
  }

  private countMatches(query: string, patterns: string[]): number {
    return patterns.reduce((count, pattern) =>
      query.includes(pattern) ? count + 1 : count, 0
    );
  }

  private isValidIntent(intent: string): intent is Intent {
    const validIntents: Intent[] = [
      'simple', 'code_gen', 'debug', 'architecture',
      'architecture_screening', 'architecture_screening_alt', 'architecture_premium',
      'roo_code_gen', 'roo_architect', 'roo_debug', 'roo_premium', 'multimodal'
    ];
    return validIntents.includes(intent as Intent);
  }

  async getRouting(query: string): Promise<{
    intent: Intent;
    config: any;
    confidence: number;
    method: 'llm' | 'fallback';
  }> {
    const intent = await this.classify(query);
    const method = this.useLLM && this.openRouterClient ? 'llm' : 'fallback';

    return {
      intent,
      config: MODEL_ROUTING[intent],
      confidence: method === 'llm' ? 0.9 : 0.7, // Higher confidence for LLM
      method
    };
  }

  getRoutingSync(query: string): {
    intent: Intent;
    config: any;
    confidence: number;
  } {
    const intent = this.classifySync(query);
    return {
      intent,
      config: MODEL_ROUTING[intent],
      confidence: 0.7
    };
  }

  setUseLLM(enabled: boolean): void {
    this.useLLM = enabled;
  }

  setFallbackEnabled(enabled: boolean): void {
    this.fallbackEnabled = enabled;
  }
}
