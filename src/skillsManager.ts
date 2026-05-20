import * as vscode from 'vscode';
import * as fs from 'fs';
import * as path from 'path';
import { Logger } from './logger';

export interface SkillTrace {
  skillName: string;
  timestamp: number;
  action: 'load' | 'activate' | 'search' | 'error';
  duration?: number;
  metadata?: Record<string, any>;
  error?: string;
}

export interface SkillEvalCheck {
  id: string;
  description: string;
  type: 'content' | 'metadata' | 'structure';
  expected: any;
  actual?: any;
  passed: boolean;
}

export interface SkillEvalResult {
  skillName: string;
  timestamp: number;
  checks: SkillEvalCheck[];
  passed: number;
  failed: number;
  overall: boolean;
}

export interface SkillImprovementSuggestion {
  skillName: string;
  type: 'content' | 'metadata' | 'structure' | 'performance';
  suggestion: string;
  priority: 'high' | 'medium' | 'low';
  expectedImpact: string;
}

export interface Skill {
  name: string;
  description: string;
  license?: string;
  metadata?: Record<string, string>;
  compatibility?: string;
  allowedTools?: string[];
  content: string;
  directory: string;
  references?: Reference[]; // Dynamic content references (Langfuse best practice)
  lastUpdated?: string; // Timestamp for version management
}

export interface Reference {
  type: 'url' | 'file' | 'api' | 'documentation';
  location: string;
  description?: string;
}

export interface SkillMetadata {
  name: string;
  description: string;
  license?: string;
  metadata?: Record<string, string>;
  compatibility?: string;
  allowedTools?: string[];
}

export class SkillsManager {
  private skills: Map<string, Skill> = new Map();
  private skillsDirectory: string;
  private context: vscode.ExtensionContext;
  private traces: SkillTrace[] = [];
  private maxTraces = 1000;

  constructor(context: vscode.ExtensionContext) {
    this.context = context;
    this.skillsDirectory = path.join(context.extensionPath, '.agents', 'skills');
    this.loadTraces();
    this.loadSkills();
  }

  /**
   * Load traces from storage
   */
  private loadTraces(): void {
    try {
      const tracesData = this.context.globalState.get<SkillTrace[]>('skillTraces', []);
      this.traces = tracesData;
      Logger.getInstance().info(`Loaded ${this.traces.length} skill traces`);
    } catch (error: any) {
      Logger.getInstance().error(`Failed to load traces: ${error.message}`);
    }
  }

  /**
   * Save traces to storage
   */
  private saveTraces(): void {
    try {
      this.context.globalState.update('skillTraces', this.traces);
    } catch (error: any) {
      Logger.getInstance().error(`Failed to save traces: ${error.message}`);
    }
  }

  /**
   * Record a skill trace
   */
  private recordTrace(trace: SkillTrace): void {
    this.traces.push(trace);
    if (this.traces.length > this.maxTraces) {
      this.traces = this.traces.slice(-this.maxTraces);
    }
    this.saveTraces();
  }

  /**
   * Load all skills from the .agents/skills directory
   */
  private async loadSkills(): Promise<void> {
    try {
      if (!fs.existsSync(this.skillsDirectory)) {
        Logger.getInstance().info('Skills directory not found, creating it...');
        fs.mkdirSync(this.skillsDirectory, { recursive: true });
        return;
      }

      const skillDirs = fs.readdirSync(this.skillsDirectory, { withFileTypes: true })
        .filter(dirent => dirent.isDirectory())
        .map(dirent => dirent.name);

      for (const skillDir of skillDirs) {
        await this.loadSkill(skillDir);
      }

      Logger.getInstance().info(`Loaded ${this.skills.size} skills from ${skillDirs.length} directories`);
    } catch (error: any) {
      Logger.getInstance().error(`Failed to load skills: ${error.message}`);
    }
  }

  /**
   * Load a single skill from its directory
   */
  private async loadSkill(skillDir: string): Promise<void> {
    const startTime = Date.now();
    try {
      const skillPath = path.join(this.skillsDirectory, skillDir);
      const skillMdPath = path.join(skillPath, 'SKILL.md');

      if (!fs.existsSync(skillMdPath)) {
        Logger.getInstance().warn(`SKILL.md not found in ${skillDir}`);
        this.recordTrace({
          skillName: skillDir,
          timestamp: Date.now(),
          action: 'error',
          duration: Date.now() - startTime,
          error: 'SKILL.md not found'
        });
        return;
      }

      const content = fs.readFileSync(skillMdPath, 'utf8');
      const skill = this.parseSkillFile(content, skillDir);

      if (skill) {
        this.skills.set(skill.name, skill);
        Logger.getInstance().info(`Loaded skill: ${skill.name}`);
        this.recordTrace({
          skillName: skill.name,
          timestamp: Date.now(),
          action: 'load',
          duration: Date.now() - startTime,
          metadata: { directory: skillDir, contentLength: content.length }
        });
      }
    } catch (error: any) {
      Logger.getInstance().error(`Failed to load skill ${skillDir}: ${error.message}`);
      this.recordTrace({
        skillName: skillDir,
        timestamp: Date.now(),
        action: 'error',
        duration: Date.now() - startTime,
        error: error.message
      });
    }
  }

  /**
   * Parse SKILL.md file and extract metadata and content
   */
  private parseSkillFile(content: string, skillDir: string): Skill | null {
    try {
      // Extract YAML frontmatter
      const frontmatterMatch = content.match(/^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/);
      if (!frontmatterMatch) {
        Logger.getInstance().warn(`Invalid SKILL.md format in ${skillDir}`);
        return null;
      }

      const [, frontmatter, body] = frontmatterMatch;

      // Parse YAML frontmatter (simple implementation)
      const metadata = this.parseYamlFrontmatter(frontmatter);

      if (!metadata.name || !metadata.description) {
        Logger.getInstance().warn(`Missing required fields in ${skillDir}`);
        return null;
      }

      // Parse references if present
      const references = this.parseReferences(frontmatter);

      return {
        name: metadata.name,
        description: metadata.description,
        license: metadata.license,
        metadata: metadata.metadata,
        compatibility: metadata.compatibility,
        allowedTools: metadata.allowedTools,
        content: body.trim(),
        directory: skillDir,
        references,
        lastUpdated: new Date().toISOString()
      };
    } catch (error: any) {
      Logger.getInstance().error(`Failed to parse skill file ${skillDir}: ${error.message}`);
      return null;
    }
  }

  /**
   * Simple YAML frontmatter parser
   */
  private parseYamlFrontmatter(frontmatter: string): SkillMetadata {
    const lines = frontmatter.split('\n');
    const metadata: any = {};

    for (const line of lines) {
      const match = line.match(/^(\w+):\s*(.+)$/);
      if (match) {
        const [, key, value] = match;

        // Handle nested metadata
        if (key === 'metadata') {
          metadata[key] = this.parseNestedMetadata(value);
        } else {
          metadata[key] = value.replace(/^["']|["']$/g, ''); // Remove quotes
        }
      }
    }

    return metadata;
  }

  /**
   * Parse nested metadata field
   */
  private parseNestedMetadata(value: string): Record<string, string> {
    const metadata: Record<string, string> = {};
    // Simple implementation - in production, use a proper YAML parser
    return metadata;
  }

  /**
   * Parse references from frontmatter (Langfuse best practice: dynamic content referencing)
   */
  private parseReferences(frontmatter: string): Reference[] | undefined {
    const references: Reference[] = [];
    const lines = frontmatter.split('\n');

    for (const line of lines) {
      // Look for reference patterns: - type: url location: https://...
      const refMatch = line.match(/^\s*-\s*type:\s*(url|file|api|documentation)\s+location:\s*(.+)$/);
      if (refMatch) {
        const [, type, location] = refMatch;
        references.push({
          type: type as 'url' | 'file' | 'api' | 'documentation',
          location: location.trim()
        });
      }
    }

    return references.length > 0 ? references : undefined;
  }

  /**
   * Get all available skills (discovery phase - ~100 tokens)
   */
  public getAvailableSkills(): Skill[] {
    return Array.from(this.skills.values());
  }

  /**
   * Get skill by name (activation phase - full content)
   */
  public getSkill(name: string): Skill | undefined {
    const startTime = Date.now();
    const skill = this.skills.get(name);
    if (skill) {
      this.recordTrace({
        skillName: name,
        timestamp: Date.now(),
        action: 'activate',
        duration: Date.now() - startTime,
        metadata: { contentLength: skill.content.length }
      });
    }
    return skill;
  }

  /**
   * Search skills by description (for task matching)
   */
  public searchSkills(query: string): Skill[] {
    const startTime = Date.now();
    const lowercaseQuery = query.toLowerCase();
    const results = Array.from(this.skills.values()).filter(skill =>
      skill.name.toLowerCase().includes(lowercaseQuery) ||
      skill.description.toLowerCase().includes(lowercaseQuery)
    );
    this.recordTrace({
      skillName: 'search',
      timestamp: Date.now(),
      action: 'search',
      duration: Date.now() - startTime,
      metadata: { query, resultCount: results.length }
    });
    return results;
  }

  /**
   * Natural language search endpoint for skills discovery (Langfuse best practice)
   * This helps agents find relevant skills without crawling all documentation
   */
  public searchSkillsNaturalLanguage(query: string): {
    skills: Array<{
      skill: Skill;
      relevanceScore: number;
      matchedKeywords: string[];
    }>;
    metadata: {
      query: string;
      totalSkills: number;
      searchDuration: number;
    };
  } {
    const startTime = Date.now();
    const keywords = this.extractKeywords(query);
    const results: Array<{
      skill: Skill;
      relevanceScore: number;
      matchedKeywords: string[];
    }> = [];

    for (const skill of this.skills.values()) {
      const relevanceScore = this.calculateRelevanceScore(skill, keywords);
      if (relevanceScore > 0.2) { // Lower threshold for discovery
        const matchedKeywords = keywords.filter(keyword =>
          skill.name.toLowerCase().includes(keyword) ||
          skill.description.toLowerCase().includes(keyword) ||
          skill.content.toLowerCase().includes(keyword)
        );

        results.push({
          skill,
          relevanceScore,
          matchedKeywords
        });
      }
    }

    // Sort by relevance score
    results.sort((a, b) => b.relevanceScore - a.relevanceScore);

    this.recordTrace({
      skillName: 'natural_search',
      timestamp: Date.now(),
      action: 'search',
      duration: Date.now() - startTime,
      metadata: {
        query,
        resultCount: results.length,
        keywords: keywords.join(', ')
      }
    });

    return {
      skills: results,
      metadata: {
        query,
        totalSkills: this.skills.size,
        searchDuration: Date.now() - startTime
      }
    };
  }

  /**
   * Get skills relevant to a specific task
   */
  public getRelevantSkills(task: string): Skill[] {
    const keywords = this.extractKeywords(task);
    const relevantSkills: Skill[] = [];

    for (const skill of this.skills.values()) {
      const relevanceScore = this.calculateRelevanceScore(skill, keywords);
      if (relevanceScore > 0.3) { // Threshold for relevance
        relevantSkills.push(skill);
      }
    }

    return relevantSkills.sort((a, b) =>
      this.calculateRelevanceScore(b, keywords) - this.calculateRelevanceScore(a, keywords)
    );
  }

  /**
   * Extract keywords from task description
   */
  private extractKeywords(task: string): string[] {
    // Simple keyword extraction - in production, use NLP
    const keywords = task.toLowerCase()
      .split(/\s+/)
      .filter(word => word.length > 2)
      .filter(word => !this.isStopWord(word));

    return [...new Set(keywords)];
  }

  /**
   * Simple stop word filter
   */
  private isStopWord(word: string): boolean {
    const stopWords = ['the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'is', 'are', 'was', 'were', 'be', 'been', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could', 'should', 'may', 'might', 'can', 'must', 'shall', 'i', 'you', 'he', 'she', 'it', 'we', 'they', 'me', 'him', 'her', 'us', 'them', 'my', 'your', 'his', 'her', 'its', 'our', 'their'];
    return stopWords.includes(word);
  }

  /**
   * Calculate relevance score between skill and task keywords
   */
  private calculateRelevanceScore(skill: Skill, keywords: string[]): number {
    const skillText = `${skill.name} ${skill.description}`.toLowerCase();
    let score = 0;
    let matches = 0;

    for (const keyword of keywords) {
      if (skillText.includes(keyword)) {
        matches++;
        // Higher score for name matches
        if (skill.name.toLowerCase().includes(keyword)) {
          score += 2;
        } else {
          score += 1;
        }
      }
    }

    return keywords.length > 0 ? score / keywords.length : 0;
  }

  /**
   * Reload skills from disk
   */
  public async reloadSkills(): Promise<void> {
    this.skills.clear();
    await this.loadSkills();
  }

  /**
   * Get skill statistics
   */
  public getStatistics(): {
    totalSkills: number;
    totalTokens: number;
    averageTokensPerSkill: number;
    categories: Record<string, number>;
  } {
    const skills = Array.from(this.skills.values());
    const totalTokens = skills.reduce((sum, skill) => sum + skill.content.length, 0);

    const categories: Record<string, number> = {};
    for (const skill of skills) {
      const category = skill.metadata?.category || 'uncategorized';
      categories[category] = (categories[category] || 0) + 1;
    }

    return {
      totalSkills: skills.length,
      totalTokens,
      averageTokensPerSkill: skills.length > 0 ? Math.round(totalTokens / skills.length) : 0,
      categories
    };
  }

  /**
   * Enable on-demand skill loading for prompt optimization
   */
  public createSkillContext(task: string): string {
    const relevantSkills = this.getRelevantSkills(task);

    if (relevantSkills.length === 0) {
      return '';
    }

    // Progressive disclosure: start with discovery, then load full content
    const topSkill = relevantSkills[0];
    const skillContext = `
# Available Skill: ${topSkill.name}

${topSkill.description}

## Instructions
${topSkill.content}
`;

    return skillContext;
  }

  /**
   * Get skill loading statistics for optimization
   */
  public getLoadingStats(): {
    discoveryTokens: number;
    activationTokens: number;
    totalSavings: number;
  } {
    const skills = Array.from(this.skills.values());
    const discoveryTokens = skills.length * 100; // ~100 tokens per skill discovery
    const activationTokens = skills.reduce((sum, skill) => sum + skill.content.length, 0);
    const totalTokens = discoveryTokens + activationTokens;
    const traditionalApproach = skills.length * 5000; // Traditional: all skills loaded
    const totalSavings = traditionalApproach - totalTokens;

    return {
      discoveryTokens,
      activationTokens,
      totalSavings
    };
  }

  /**
   * Get skill traces for analysis
   */
  public getTraces(filter?: {
    skillName?: string;
    action?: 'load' | 'activate' | 'search' | 'error';
    since?: number;
  }): SkillTrace[] {
    let filtered = this.traces;
    if (filter?.skillName) {
      filtered = filtered.filter(t => t.skillName === filter.skillName);
    }
    if (filter?.action) {
      filtered = filtered.filter(t => t.action === filter.action);
    }
    if (filter?.since !== undefined) {
      filtered = filtered.filter(t => t.timestamp >= (filter.since as number));
    }
    return filtered;
  }

  /**
   * Get trace statistics
   */
  public getTraceStats(): {
    totalTraces: number;
    byAction: Record<string, number>;
    bySkill: Record<string, number>;
    averageDuration: number;
    errorRate: number;
  } {
    const byAction: Record<string, number> = {};
    const bySkill: Record<string, number> = {};
    let totalDuration = 0;
    let errorCount = 0;
    for (const trace of this.traces) {
      byAction[trace.action] = (byAction[trace.action] || 0) + 1;
      bySkill[trace.skillName] = (bySkill[trace.skillName] || 0) + 1;
      if (trace.duration) {
        totalDuration += trace.duration;
      }
      if (trace.action === 'error') {
        errorCount++;
      }
    }
    const tracesWithDuration = this.traces.filter(t => t.duration !== undefined);
    const averageDuration = tracesWithDuration.length > 0 ? totalDuration / tracesWithDuration.length : 0;
    return {
      totalTraces: this.traces.length,
      byAction,
      bySkill,
      averageDuration,
      errorRate: this.traces.length > 0 ? errorCount / this.traces.length : 0
    };
  }

  /**
   * Clear old traces (keep last maxTraces)
   */
  public clearOldTraces(): void {
    if (this.traces.length > this.maxTraces) {
      this.traces = this.traces.slice(-this.maxTraces);
      this.saveTraces();
    }
  }

  /**
   * Evaluate a skill (Langfuse best practice: basic eval setup is better than none)
   */
  public evaluateSkill(skillName: string): SkillEvalResult {
    const skill = this.skills.get(skillName);
    if (!skill) {
      return {
        skillName,
        timestamp: Date.now(),
        checks: [],
        passed: 0,
        failed: 1,
        overall: false
      };
    }

    const checks: SkillEvalCheck[] = [];
    let passed = 0;
    let failed = 0;

    // Check 1: Required fields present
    checks.push({
      id: 'required_fields',
      description: 'Required fields (name, description) present',
      type: 'structure',
      expected: true,
      actual: !!skill.name && !!skill.description,
      passed: !!skill.name && !!skill.description
    });

    // Check 2: Content not empty
    checks.push({
      id: 'content_not_empty',
      description: 'Content is not empty',
      type: 'content',
      expected: true,
      actual: skill.content.length > 0,
      passed: skill.content.length > 0
    });

    // Check 3: Content minimum length (100 chars)
    checks.push({
      id: 'content_min_length',
      description: 'Content has minimum length (100 chars)',
      type: 'content',
      expected: 100,
      actual: skill.content.length,
      passed: skill.content.length >= 100
    });

    // Check 4: Description minimum length (20 chars)
    checks.push({
      id: 'description_min_length',
      description: 'Description has minimum length (20 chars)',
      type: 'content',
      expected: 20,
      actual: skill.description.length,
      passed: skill.description.length >= 20
    });

    // Check 5: Directory is set
    checks.push({
      id: 'directory_set',
      description: 'Directory is set',
      type: 'structure',
      expected: true,
      actual: !!skill.directory,
      passed: !!skill.directory
    });

    for (const check of checks) {
      if (check.passed) {
        passed++;
      } else {
        failed++;
      }
    }

    const result: SkillEvalResult = {
      skillName,
      timestamp: Date.now(),
      checks,
      passed,
      failed,
      overall: failed === 0
    };

    this.recordTrace({
      skillName,
      timestamp: Date.now(),
      action: 'search',
      metadata: { eval: result }
    });

    return result;
  }

  /**
   * Evaluate all skills
   */
  public evaluateAllSkills(): SkillEvalResult[] {
    const results: SkillEvalResult[] = [];
    for (const skillName of this.skills.keys()) {
      results.push(this.evaluateSkill(skillName));
    }
    return results;
  }

  /**
   * Get eval statistics
   */
  public getEvalStats(): {
    totalSkills: number;
    passed: number;
    failed: number;
    passRate: number;
    byCheck: Record<string, { passed: number; failed: number }>;
  } {
    const results = this.evaluateAllSkills();
    const totalSkills = results.length;
    const passed = results.filter(r => r.overall).length;
    const failed = totalSkills - passed;
    const passRate = totalSkills > 0 ? passed / totalSkills : 0;

    const byCheck: Record<string, { passed: number; failed: number }> = {};
    for (const result of results) {
      for (const check of result.checks) {
        if (!byCheck[check.id]) {
          byCheck[check.id] = { passed: 0, failed: 0 };
        }
        if (check.passed) {
          byCheck[check.id].passed++;
        } else {
          byCheck[check.id].failed++;
        }
      }
    }

    return {
      totalSkills,
      passed,
      failed,
      passRate,
      byCheck
    };
  }

  /**
   * Check if skills are outdated (Langfuse best practice: timestamp mechanism)
   * Returns skills that are older than maxAgeDays
   */
  public getOutdatedSkills(maxAgeDays: number = 30): Array<{
    skillName: string;
    lastUpdated: string;
    daysOld: number;
  }> {
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - maxAgeDays);
    const outdated: Array<{
      skillName: string;
      lastUpdated: string;
      daysOld: number;
    }> = [];

    for (const [name, skill] of this.skills.entries()) {
      if (skill.lastUpdated) {
        const lastUpdated = new Date(skill.lastUpdated);
        if (lastUpdated < cutoffDate) {
          const daysOld = Math.floor((Date.now() - lastUpdated.getTime()) / (1000 * 60 * 60 * 24));
          outdated.push({
            skillName: name,
            lastUpdated: skill.lastUpdated,
            daysOld
          });
        }
      }
    }

    return outdated;
  }

  /**
   * Validate references (Langfuse best practice: dynamic content referencing)
   */
  public validateReferences(skillName: string): {
    valid: Reference[];
    invalid: Reference[];
    total: number;
  } {
    const skill = this.skills.get(skillName);
    if (!skill || !skill.references) {
      return { valid: [], invalid: [], total: 0 };
    }

    const valid: Reference[] = [];
    const invalid: Reference[] = [];

    for (const ref of skill.references) {
      if (ref.type === 'url') {
        // Basic URL validation
        const urlValid = ref.location.startsWith('http://') || ref.location.startsWith('https://');
        if (urlValid) {
          valid.push(ref);
        } else {
          invalid.push(ref);
        }
      } else if (ref.type === 'file') {
        // File path validation
        const filePath = path.join(this.skillsDirectory, skill.directory, ref.location);
        const fileValid = fs.existsSync(filePath);
        if (fileValid) {
          valid.push(ref);
        } else {
          invalid.push(ref);
        }
      } else {
        // API and documentation references are marked as valid by default
        valid.push(ref);
      }
    }

    return { valid, invalid, total: skill.references.length };
  }

  /**
   * Auto research for skill improvement (Langfuse best practice)
   * Analyzes traces and eval results to generate improvement suggestions
   */
  public autoResearchSkill(skillName: string, targetFunction?: 'reduce_errors' | 'improve_relevance' | 'optimize_performance'): SkillImprovementSuggestion[] {
    const suggestions: SkillImprovementSuggestion[] = [];
    const skill = this.skills.get(skillName);

    if (!skill) {
      return suggestions;
    }

    // Analyze traces for patterns
    const skillTraces = this.getTraces({ skillName });
    const errorRate = skillTraces.filter(t => t.action === 'error').length / Math.max(skillTraces.length, 1);
    const avgDuration = skillTraces
      .filter(t => t.duration !== undefined)
      .reduce((sum, t) => sum + (t.duration || 0), 0) / Math.max(skillTraces.filter(t => t.duration !== undefined).length, 1);

    // Analyze eval results
    const evalResult = this.evaluateSkill(skillName);

    // Generate suggestions based on target function
    if (targetFunction === 'reduce_errors' || !targetFunction) {
      if (errorRate > 0.1) {
        suggestions.push({
          skillName,
          type: 'structure',
          suggestion: 'High error rate detected. Review error patterns and add fallback logic.',
          priority: 'high',
          expectedImpact: 'Reduce error rate by 50%'
        });
      }
    }

    if (targetFunction === 'improve_relevance' || !targetFunction) {
      if (!skill.description || skill.description.length < 50) {
        suggestions.push({
          skillName,
          type: 'metadata',
          suggestion: 'Description too short. Add more detailed description to improve search relevance.',
          priority: 'medium',
          expectedImpact: 'Improve search relevance by 30%'
        });
      }
    }

    if (targetFunction === 'optimize_performance' || !targetFunction) {
      if (avgDuration > 100) {
        suggestions.push({
          skillName,
          type: 'performance',
          suggestion: 'Slow loading detected. Optimize content length or add caching.',
          priority: 'medium',
          expectedImpact: 'Reduce load time by 40%'
        });
      }
    }

    // Check for outdated content
    if (!skill.lastUpdated || (Date.now() - new Date(skill.lastUpdated).getTime()) > 90 * 24 * 60 * 60 * 1000) {
      suggestions.push({
        skillName,
        type: 'content',
        suggestion: 'Content is older than 90 days. Review and update with latest best practices.',
        priority: 'low',
        expectedImpact: 'Improve accuracy with current context'
      });
    }

    // Check for missing references
    if (!skill.references || skill.references.length === 0) {
      suggestions.push({
        skillName,
        type: 'structure',
        suggestion: 'No references found. Add dynamic content references to avoid stale documentation.',
        priority: 'medium',
        expectedImpact: 'Ensure content stays up-to-date'
      });
    }

    // Record research trace
    this.recordTrace({
      skillName,
      timestamp: Date.now(),
      action: 'search',
      metadata: {
        autoResearch: true,
        suggestionsCount: suggestions.length,
        targetFunction
      }
    });

    return suggestions;
  }

  /**
   * Auto research all skills
   */
  public autoResearchAllSkills(targetFunction?: 'reduce_errors' | 'improve_relevance' | 'optimize_performance'): Record<string, SkillImprovementSuggestion[]> {
    const results: Record<string, SkillImprovementSuggestion[]> = {};

    for (const skillName of this.skills.keys()) {
      results[skillName] = this.autoResearchSkill(skillName, targetFunction);
    }

    return results;
  }
}
