import { Project } from "@/core/Project";
import { loadAllServicesBeforeInit, loadAllServicesAfterInit } from "@/core/loadAllServices";
import { URI } from "vscode-uri";
import { store, activeTabAtom } from "@/state";
import { Settings } from "@/core/service/Settings";

export function getActiveProject(): Project {
  const project = store.get(activeTabAtom);
  if (!project) {
    throw new Error("No active project. Please open a .prg file first.");
  }
  return project as unknown as Project;
}

export async function createNewProject(outputPath: string): Promise<Project> {
  const project = Project.newDraft();
  project.uri = URI.file(outputPath);
  loadAllServicesBeforeInit(project);
  await project.init();
  loadAllServicesAfterInit(project);
  return project;
}

export async function openExistingProject(filePath: string, source: string): Promise<Project> {
  const { onOpenFile } = await import("@/core/service/GlobalMenu");

  const prevAutoImport = Settings.autoImportTxtFileWhenOpenPrg;
  Settings.autoImportTxtFileWhenOpenPrg = false;

  try {
    const project = await onOpenFile(URI.file(filePath), source);
    if (project) return project;

    const activeProject = store.get(activeTabAtom);
    if (activeProject) return activeProject as unknown as Project;

    throw new Error(`Failed to open project: ${filePath}`);
  } finally {
    Settings.autoImportTxtFileWhenOpenPrg = prevAutoImport;
  }
}
