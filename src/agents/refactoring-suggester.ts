import type { AgentDefinition } from '@anthropic-ai/claude-agent-sdk';
import { REFACTORING_SUGGESTER_PROMPT } from '../prompts/refactoring-suggester.prompt.js';

/**
 * Refactoring Suggester Agent
 *
 * Examines one updated source file at a time to find
 * opportunities for improving its internal structure.
 *
 * Focuses on reusable design patterns, modern coding
 * practices, function extraction, and unused code.
 *
 * Returns the identified improvements in a structured
 * RefactoringSuggestion JSON response for each file.
 */
export const refactoringSuggester: AgentDefinition = {
  description: [
    'Reviews a single modified source file for possible refactoring.',
    'Looks for suitable design patterns and code modernization.',
    'Identifies large functions that could be separated and unused code.',
    'Returns a RefactoringSuggestion JSON object for the reviewed file.',
    'Use this agent when checking code structure and maintainability.'
  ].join(' '),

  prompt: REFACTORING_SUGGESTER_PROMPT,

  model: 'inherit',

  tools: [
    'Read',
    'Grep',
    'Glob',
    'Skill',
  ],
};