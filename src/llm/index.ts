export interface LLMResponse {
  output: string;
  responseTimeMs: number;
  tokenUsage?: number;
}

export interface LLMProvider {
  generate(prompt: string): Promise<LLMResponse>;
}

export * from './mockProvider';
