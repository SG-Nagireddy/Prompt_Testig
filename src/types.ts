export interface Prompt {
  id: string;
  name: string;
  description?: string;
  createdAt: string;
  createdBy: string;
  tags: string[];
  status: string;
}

export interface PromptVersion {
  id: string;
  promptId: string;
  version: string;
  text: string;
  description?: string;
  createdAt: string;
  createdBy: string;
  parentId?: string | null;
  changeSummary?: string;
  status?: string;
}
