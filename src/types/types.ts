export type ProjectStatus = "planning" | "building" | "validating" | "shipped";

export type WorkspaceView = "goal" | "explorer" | "preview";

export type ProjectMetadata = {
  name: string;
  status: ProjectStatus;
  lastUpdated: string;
  activeEnvironment: "local" | "sandbox" | "cloud";
  buildStep: string;
};

export type MessageRole = "user" | "assistant";

export type Message = {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: string;
};

export type FileNode = {
  id: string;
  name: string;
  type: "file" | "folder";
  children?: FileNode[];
  updatedAt?: string;
  notes?: string;
};
