import { LLMProvider, LLMResponse } from '.';

export class MockLLMProvider implements LLMProvider {
  private mode: 'deterministic' | 'variance';
  constructor(mode: 'deterministic' | 'variance' = 'deterministic') {
    this.mode = mode;
  }

  async generate(prompt: string): Promise<LLMResponse> {
    const start = Date.now();
    // deterministic mapping: hash prompt length
    const normalized = prompt.trim().toLowerCase();
    let output = '';
    if (normalized.includes('playwright fixtures')) {
      if (normalized.includes('senior qa')) {
        output = 'Playwright fixtures are reusable setup code. Example: defineFixture...';
      } else if (normalized.includes('concise')) {
        output = 'Fixtures are reusable setup/teardown helpers.';
      } else {
        output = 'Fixtures provide setup for tests and can be reused.';
      }
    } else if (normalized.includes('api testing')) {
      output = 'API testing involves validating endpoints, status codes, and payloads.';
    } else {
      output = `Echo: ${prompt.slice(0, 200)}`;
    }

    const responseTimeMs = 50 + (normalized.length % 200);

    return {
      output,
      responseTimeMs,
      tokenUsage: Math.max(1, Math.floor(output.length / 4)),
    };
  }
}
