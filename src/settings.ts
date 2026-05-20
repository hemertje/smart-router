import * as vscode from 'vscode';

export interface SmartRouterSettings {
  enabled: boolean;
  openrouterApiKey: string;
  defaultModel: string;
  costWarningThreshold: number;
  localClassifier: string;
  budgetAlerts: boolean;
  monthlyBudget: number;
  preferredModels: Record<string, string>;
  zhipuApiKey: string;
  minimaxApiKey: string;
  alibabaApiKey: string;
  rooCodeIntegration: boolean;
  rooCodeAutoDelegate: boolean;
  rooCodePreferredMode: string;
  hecoUrl: string;
  hecoProjectPath: string;
  hecoApiToken: string;
}

export class SettingsManager {
  private static readonly CONFIG_SECTION = 'smartRouter';

  static getSettings(): SmartRouterSettings {
    const config = vscode.workspace.getConfiguration(this.CONFIG_SECTION);
    
    return {
      enabled: config.get<boolean>('enabled', true),
      openrouterApiKey: config.get<string>('openrouterApiKey', ''),
      defaultModel: config.get<string>('defaultModel', 'free-tier'),
      costWarningThreshold: config.get<number>('costWarningThreshold', 5.0),
      localClassifier: config.get<string>('localClassifier', 'ollama:qwen3:8b'),
      budgetAlerts: config.get<boolean>('budgetAlerts', true),
      monthlyBudget: config.get<number>('monthlyBudget', 50),
      preferredModels: config.get<Record<string, string>>('preferredModels', {}),
      zhipuApiKey: config.get<string>('zhipuApiKey', ''),
      minimaxApiKey: config.get<string>('minimaxApiKey', ''),
      alibabaApiKey: config.get<string>('alibabaApiKey', ''),
      rooCodeIntegration: config.get<boolean>('rooCodeIntegration', true),
      rooCodeAutoDelegate: config.get<boolean>('rooCodeAutoDelegate', false),
      rooCodePreferredMode: config.get<string>('rooCodePreferredMode', 'code'),
      hecoUrl: config.get<string>('hecoUrl', 'http://homeassistant.tailaf9b6d.ts.net:1880'),
      hecoProjectPath: config.get<string>('hecoProjectPath', 'C:\\Dev\\HECO'),
      hecoApiToken: config.get<string>('hecoApiToken', '')
    };
  }

  static async updateSetting(key: keyof SmartRouterSettings, value: any): Promise<void> {
    const config = vscode.workspace.getConfiguration(this.CONFIG_SECTION);
    await config.update(key, value, vscode.ConfigurationTarget.Global);
  }

  static async openSettings(): Promise<void> {
    // Extension id must match package.json publisher + name (Cursor: Settings search @ext:...)
    await vscode.commands.executeCommand(
      'workbench.action.openSettings',
      '@ext:jeroenvanhemert.smart-router'
    );
  }

  static validateSettings(settings: SmartRouterSettings): { valid: boolean; errors: string[] } {
    const errors: string[] = [];

    if (!settings.openrouterApiKey) {
      errors.push('OpenRouter API key is required for full functionality');
    }

    if (settings.costWarningThreshold < 0) {
      errors.push('Cost warning threshold must be positive');
    }

    if (settings.monthlyBudget < 0) {
      errors.push('Monthly budget must be positive');
    }

    const validModels = ['free-tier', 'budget', 'mid', 'premium'];
    if (!validModels.includes(settings.defaultModel)) {
      errors.push(`Default model must be one of: ${validModels.join(', ')}`);
    }

    return {
      valid: errors.length === 0,
      errors
    };
  }
}
