// FILE: src/types/index.ts
// PURPOSE: Global TypeScript interfaces for the Notepad app

export interface Document {
  id: string;
  title: string;
  content: Record<string, unknown>; // JSONB representation of TipTap content
  created_at: string;
  updated_at: string;
}

export type SaveStatus = 'idle' | 'saving' | 'saved' | 'error';
