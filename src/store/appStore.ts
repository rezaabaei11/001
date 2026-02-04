import { create } from "zustand";
import { FileNode, Message, ProjectMetadata } from "../types/types";

const now = () => new Date().toISOString();

const defaultMessages: Message[] = [
  {
    id: "m-1",
    role: "user",
    content: "Build a lightweight platform that turns goals into runnable software.",
    timestamp: now()
  },
  {
    id: "m-2",
    role: "assistant",
    content: "Researching competitors and preparing the architecture blueprint.",
    timestamp: now()
  }
];

const loadMessages = () => {
  const cached = localStorage.getItem("psf-messages");
  if (!cached) {
    return defaultMessages;
  }
  try {
    return JSON.parse(cached) as Message[];
  } catch {
    return defaultMessages;
  }
};

const initialFiles: FileNode[] = [
  {
    id: "f-1",
    name: "src",
    type: "folder",
    updatedAt: now(),
    notes: "Core product surfaces",
    children: [
      {
        id: "f-1-1",
        name: "pages",
        type: "folder",
        updatedAt: now(),
        children: [
          { id: "f-1-1-1", name: "GoalInput.tsx", type: "file", updatedAt: now() },
          { id: "f-1-1-2", name: "CodeExplorer.tsx", type: "file", updatedAt: now() },
          { id: "f-1-1-3", name: "LivePreview.tsx", type: "file", updatedAt: now() }
        ]
      },
      {
        id: "f-1-2",
        name: "services",
        type: "folder",
        updatedAt: now(),
        notes: "AI + RAG orchestration",
        children: [
          { id: "f-1-2-1", name: "apiService.ts", type: "file", updatedAt: now() },
          { id: "f-1-2-2", name: "aiOrchestrator.ts", type: "file", updatedAt: now() },
          { id: "f-1-2-3", name: "ragService.ts", type: "file", updatedAt: now() }
        ]
      }
    ]
  }
];

type AppState = {
  project: ProjectMetadata | null;
  messages: Message[];
  files: FileNode[];
  setProject: (project: ProjectMetadata) => void;
  addMessage: (message: Message) => void;
};

export const useAppStore = create<AppState>((set) => ({
  project: null,
  messages: loadMessages(),
  files: initialFiles,
  setProject: (project) => set({ project }),
  addMessage: (message) =>
    set((state) => ({
      messages: (() => {
        const nextMessages = [...state.messages, message];
        localStorage.setItem("psf-messages", JSON.stringify(nextMessages));
        return nextMessages;
      })()
    }))
}));
