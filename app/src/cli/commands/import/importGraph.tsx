import { CliMatches } from "@tauri-apps/plugin-cli";
import { writeStdout } from "@/utils/otherApi";
import { readFile } from "@tauri-apps/plugin-fs";
import { Vector } from "@graphif/data-structures";
import { createNewProject, openExistingProject } from "../../utils";

export async function importGraph(matches: CliMatches) {
  const sourcePath = matches.args.source?.value as string | undefined;
  const projectPath = matches.args.path?.value as string | undefined;
  const outputPath = matches.args.output?.value as string | undefined;

  if (!sourcePath) {
    throw new Error(
      "Missing source file path. Usage: project-graph import graph <SOURCE> [-p <PROJECT>] [-o <OUTPUT>]",
    );
  }

  const graphBytes = await readFile(sourcePath);
  const graphText = new TextDecoder().decode(graphBytes);

  if (!graphText.trim()) {
    throw new Error(`Graph file is empty: ${sourcePath}`);
  }

  const project = projectPath
    ? await openExistingProject(projectPath, "CLI导入Graph")
    : await createNewProject(outputPath || sourcePath.replace(/\.txt$/i, ".prg"));

  project.stageImport.addNodeGraphByText(graphText, Vector.getZero());

  await project.save();

  writeStdout(
    `Successfully imported graph from "${sourcePath}" to "${project.uri.fsPath}". ` +
      `${project.stage.length} stage objects created.`,
  );
}
