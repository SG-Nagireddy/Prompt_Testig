import { test, expect, request } from '@playwright/test';

test.describe('@api Prompt APIs', () => {
  test('create prompt -> returns 201', async ({}) => {
    const req = await request.newContext({ baseURL: process.env.BASE_URL || 'http://localhost:4000' });
    const res = await req.post('/api/prompts', {
      data: {
        name: 'Playwright Interview Explanation',
        description: 'Explain fixtures',
        text: 'Explain Playwright fixtures.',
        createdBy: 'test'
      }
    });
    expect(res.status()).toBe(201);
    const body = await res.json();
    expect(body.id).toBeDefined();
  });
});
