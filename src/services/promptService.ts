import { v4 as uuidv4 } from 'uuid';
import { Prompt, PromptVersion } from '../types';
import db from '../database/db';

export async function createPrompt(data: any): Promise<Prompt> {
  const id = uuidv4();
  const now = new Date().toISOString();
  const prompt: Prompt = {
    id,
    name: data.name,
    description: data.description || '',
    createdAt: now,
    createdBy: data.createdBy || 'system',
    tags: data.tags || [],
    status: data.status || 'draft',
  };

  const store = db.readDB();
  store.prompts.push(prompt);

  // create initial version v1
  const version: PromptVersion = {
    id: uuidv4(),
    promptId: id,
    version: 'v1',
    text: data.text || '',
    description: data.versionDescription || '',
    createdAt: now,
    createdBy: prompt.createdBy,
    parentId: null,
    changeSummary: 'Initial version',
    status: prompt.status,
  };

  store.prompt_versions.push(version);
  db.writeDB(store);

  return prompt;
}
