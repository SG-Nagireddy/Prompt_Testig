import { LLMResponse } from '../llm';

export interface EvaluationResult {
  score: number;
  details: {
    keywordScore: number;
    formatScore: number;
    lengthScore: number;
    timeScore: number;
    reasons: string[];
  };
  pass: boolean;
}

export function evaluateResponse(
  response: LLMResponse,
  expectedKeywords: string[] = [],
  expectedFormat?: RegExp,
  minScore = 70,
  maxResponseTimeMs = 3000
): EvaluationResult {
  const reasons: string[] = [];
  const text = response.output.toLowerCase();

  // keyword score
  const found = expectedKeywords.filter((k) => text.includes(k.toLowerCase()));
  const keywordScore = expectedKeywords.length ? (found.length / expectedKeywords.length) * 100 : 100;
  if (found.length < expectedKeywords.length) reasons.push('Missing required keywords');

  // format score
  let formatScore = 100;
  if (expectedFormat) {
    formatScore = expectedFormat.test(response.output) ? 100 : 0;
    if (formatScore === 0) reasons.push('Format mismatch');
  }

  // length score (simple)
  const lengthScore = Math.min(100, Math.max(10, (response.output.length / 200) * 100));

  // time score
  const timeScore = response.responseTimeMs <= maxResponseTimeMs ? 100 : 0;
  if (timeScore === 0) reasons.push('Response time exceeded');

  const score = (keywordScore * 0.4 + formatScore * 0.2 + lengthScore * 0.2 + timeScore * 0.2);
  const pass = score >= minScore && timeScore === 100 && found.length >= expectedKeywords.length;

  return {
    score,
    details: {
      keywordScore,
      formatScore,
      lengthScore,
      timeScore,
      reasons,
    },
    pass,
  };
}
