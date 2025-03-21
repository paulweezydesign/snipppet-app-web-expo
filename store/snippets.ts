import { create } from 'zustand';

interface Snippet {
  id: string;
  title: string;
  content: string;
  language: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

interface SnippetsStore {
  snippets: Snippet[];
  addSnippet: (snippet: Omit<Snippet, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateSnippet: (id: string, snippet: Partial<Snippet>) => void;
  deleteSnippet: (id: string) => void;
}

export const useSnippetsStore = create<SnippetsStore>((set) => ({
  snippets: [],
  addSnippet: (snippet) =>
    set((state) => ({
      snippets: [
        ...state.snippets,
        {
          ...snippet,
          id: Math.random().toString(36).substring(7),
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ],
    })),
  updateSnippet: (id, snippet) =>
    set((state) => ({
      snippets: state.snippets.map((s) =>
        s.id === id
          ? { ...s, ...snippet, updatedAt: new Date() }
          : s
      ),
    })),
  deleteSnippet: (id) =>
    set((state) => ({
      snippets: state.snippets.filter((s) => s.id !== id),
    })),
}));