import type { AgentDefinition } from '@anthropic-ai/claude-agent-sdk';
import { CODE_QUALITY_ANALYZER_PROMPT } from '../prompts/code-quality-analyzer.prompt.js';

/**
 * Code Quality Analyzer Agent
 *
 * Reviews individual modified source files to identify
 * potential security risks, performance concerns, and
 * areas where code readability or maintenance can improve.
 *
 * Produces a structured CodeQualityResult JSON response
 * containing the findings for the reviewed file.
 */
export const codeQualityAnalyzer: AgentDefinition = {
  description: [
    'Reviews one modified source file at a time.',
    'Checks for security risks, performance concerns, and code maintainability.',
    'Provides findings as a CodeQualityResult JSON object.',
    'Use this agent when evaluating the overall quality of a changed file.'
  ].join(' '),

  prompt: CODE_QUALITY_ANALYZER_PROMPT,

  model: 'inherit',

  tools: [
    'Read',
    'Grep',
    'Glob',
    'Skill',
    'mcp__eslint__lint-files',
  ],
};