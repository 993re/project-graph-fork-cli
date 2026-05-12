import { CliMatches } from "@tauri-apps/plugin-cli";
import { writeStdout } from "@/utils/otherApi";
import { readFile } from "@tauri-apps/plugin-fs";
import { Vector } from "@graphif/data-structures";
import { createNewProject, openExistingProject } from "../../utils";

export async function importMermaid(matches: CliMatches) {
  const sourcePath = matches.args.source?.value as string | undefined;
  const projectPath = matches.args.path?.value as string | undefined;
  const outputPath = matches.args.output?.value as string | undefined;

  if (!sourcePath) {
    throw new Error("Missing source file path. Usage: project-graph import <SOURCE> [-p <PROJECT>] [-o <OUTPUT>]");
  }

  const mermaidBytes = await readFile(sourcePath);
  const mermaidText = new TextDecoder().decode(mermaidBytes);

  if (!mermaidText.trim()) {
    throw new Error(`Mermaid file is empty: ${sourcePath}`);
  }

  const project = projectPath
    ? await openExistingProject(projectPath, "CLI导入Mermaid")
    : await createNewProject(outputPath || sourcePath.replace(/\.(mmd|mermaid)$/i, ".prg"));

  project.stageImport.addNodeMermaidByText(mermaidText, Vector.getZero());

  await project.save();

  writeStdout(
    `Successfully imported mermaid from "${sourcePath}" to "${project.uri.fsPath}". ` +
      `${project.stage.length} stage objects created.`,
  );
}
