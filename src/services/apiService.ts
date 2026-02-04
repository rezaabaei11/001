import { ProjectMetadata } from "../types/types";

export const fetchProjectMetadata = async (): Promise<ProjectMetadata> => {
  const cached = localStorage.getItem("psf-project-metadata");
  if (cached) {
    return JSON.parse(cached) as ProjectMetadata;
  }

  const metadata: ProjectMetadata = {
    name: "Personal Software Factory AI",
    lastUpdated: new Date().toISOString(),
    status: "planning",
    activeEnvironment: "sandbox",
    buildStep: "Collecting requirements and competitor signals"
  };

  localStorage.setItem("psf-project-metadata", JSON.stringify(metadata));
  return metadata;
};
