import type { AgentDefinition } from '@anthropic-ai/claude-agent-sdk';
import { TEST_COVERAGE_ANALYZER_PROMPT } from '../prompts/test-coverage-analyzer.prompt.js';

/**
 * Test Coverage Analyzer Agent
 *
 * Reviews the testing status of one modified source file
 * to determine whether its functionality is properly tested.
 *
 * Identifies functions, methods, and conditional paths
 * that may not have sufficient test coverage.
 *
 * Recommends additional test scenarios with meaningful
 * assertions to improve overall testing completeness.
 *
 * Generates a structured TestCoverageResult JSON object
 * containing the findings for the analyzed file.
 */
export const testCoverageAnalyzer: AgentDefinition = {
  description: [
    'Examines test coverage for an individual changed source file.',
    'Detects functions, methods, and execution paths lacking tests.',
    'Recommends relevant test scenarios with useful assertions.',
    'Produces a TestCoverageResult JSON object for the analyzed file.',
    'Use this agent when reviewing the completeness of existing tests.'
  ].join(' '),

  prompt: TEST_COVERAGE_ANALYZER_PROMPT,

  model: 'inherit',

  tools: [
    'Read',
    'Grep',
    'Glob',
    'Skill',
  ],
};