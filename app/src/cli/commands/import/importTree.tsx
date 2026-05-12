import { CliMatches } from "@tauri-apps/plugin-cli";
import { writeStdout } from "@/utils/otherApi";
import { readFile } from "@tauri-apps/plugin-fs";
import { Vector } from "@graphif/data-structures";
import { createNewProject, openExistingProject } from "../../utils";

export async function importTree(matches: CliMatches) {
  const sourcePath = matches.args.source?.value as string | undefined;
  const projectPath = matches.args.path?.value as string | undefined;
  const outputPath = matches.args.output?.value as string | undefined;
  const indent = parseInt((matches.args.indent?.value as string) || "2", 10);

  if (!sourcePath) {
    throw new Error(
      "Missing source file path. Usage: project-graph import tree <SOURCE> [-p <PROJECT>] [-o <OUTPUT>] [--indent <N>]",
    );
  }

  const treeBytes = await readFile(sourcePath);
  const treeText = new TextDecoder().decode(treeBytes);

  if (!treeText.trim()) {
    throw new Error(`Tree file is empty: ${sourcePath}`);
  }

  const project = projectPath
    ? await openExistingProject(projectPath, "CLI导入Tree")
    : await createNewProject(outputPath || sourcePath.replace(/\.txt$/i, ".prg"));

  project.stageImport.addNodeTreeByText(treeText, indent, Vector.getZero());

  await project.save();

  writeStdout(
    `Successfully imported tree from "${sourcePath}" to "${project.uri.fsPath}". ` +
      `${project.stage.length} stage objects created.`,
  );
}
