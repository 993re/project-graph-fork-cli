import { Project } from "@/core/Project";
import { loadAllServicesBeforeInit, loadAllServicesAfterInit } from "@/core/loadAllServices";
import { writeStdout } from "@/utils/otherApi";
import { readFile } from "@tauri-apps/plugin-fs";
import { CliMatches } from "@tauri-apps/plugin-cli";
import { URI } from "vscode-uri";
import { Vector } from "@graphif/data-structures";
import { store, activeProjectAtom } from "@/state";
import { Settings } from "@/core/service/Settings";

async function createNewProject(outputPath: string): Promise<Project> {
  const project = Project.newDraft();
  project.uri = URI.file(outputPath);
  loadAllServicesBeforeInit(project);
  await project.init();
  loadAllServicesAfterInit(project);
  return project;
}

async function openExistingProject(filePath: string): Promise<Project> {
  const { onOpenFile } = await import("@/core/service/GlobalMenu");

  const prevAutoImport = Settings.autoImportTxtFileWhenOpenPrg;
  Settings.autoImportTxtFileWhenOpenPrg = false;

  try {
    const project = await onOpenFile(URI.file(filePath), "CLI导入Markdown");
    if (project) return project;

    const activeProject = store.get(activeProjectAtom);
    if (activeProject) return activeProject;

    throw new Error(`Failed to open project: ${filePath}`);
  } finally {
    Settings.autoImportTxtFileWhenOpenPrg = prevAutoImport;
  }
}

export async function importMarkdown(matches: CliMatches) {
  const sourcePath = matches.args.source?.value as string | undefined;
  const projectPath = matches.args.path?.value as string | undefined;
  const outputPath = matches.args.output?.value as string | undefined;
  const autoLayout = !matches.args["no-layout"]?.occurrences;

  if (!sourcePath) {
    throw new Error(
      "Missing source file path. Usage: project-graph import markdown <SOURCE> [-p <PROJECT>] [-o <OUTPUT>]",
    );
  }

  const markdownBytes = await readFile(sourcePath);
  const markdownText = new TextDecoder().decode(markdownBytes);

  if (!markdownText.trim()) {
    throw new Error(`Markdown file is empty: ${sourcePath}`);
  }

  let project: Project;

  if (projectPath) {
    project = await openExistingProject(projectPath);
  } else {
    const targetPath = outputPath || sourcePath.replace(/\.(md|markdown|txt)$/i, ".prg");
    project = await createNewProject(targetPath);
  }

  project.stageImport.addNodeByMarkdown(markdownText, Vector.getZero(), autoLayout);

  await project.save();

  writeStdout(
    `Successfully imported markdown from "${sourcePath}" to "${project.uri.fsPath}". ` +
      `${project.stage.length} stage objects created.`,
  );
}
