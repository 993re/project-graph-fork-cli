import { CliMatches } from "@tauri-apps/plugin-cli";
import { writeStdout } from "@/utils/otherApi";
import { readFile } from "@tauri-apps/plugin-fs";
import { openExistingProject } from "../../utils";

export async function importTreeFromNode(matches: CliMatches) {
  const sourcePath = matches.args.source?.value as string | undefined;
  const projectPath = matches.args.path?.value as string | undefined;
  const uuid = matches.args.uuid?.value as string | undefined;
  const indent = parseInt((matches.args.indent?.value as string) || "2", 10);

  if (!sourcePath) {
    throw new Error(
      "Missing source file path. Usage: project-graph import tree-from-node <SOURCE> --uuid <UUID> -p <PROJECT>",
    );
  }

  if (!uuid) {
    throw new Error("Missing --uuid. Usage: project-graph import tree-from-node <SOURCE> --uuid <UUID> -p <PROJECT>");
  }

  if (!projectPath) {
    throw new Error("tree-from-node requires an existing project. Use -p <PROJECT> to specify the target .prg file.");
  }

  const treeBytes = await readFile(sourcePath);
  const treeText = new TextDecoder().decode(treeBytes);

  if (!treeText.trim()) {
    throw new Error(`Tree file is empty: ${sourcePath}`);
  }

  const project = await openExistingProject(projectPath, "CLI导入TreeFromNode");

  const result = project.stageImport.addNodeTreeByTextFromNode(uuid, treeText, indent);

  if (!result.success) {
    throw new Error(`Failed to import tree from node "${uuid}": ${result.error || "unknown error"}`);
  }

  await project.save();

  writeStdout(
    `Successfully imported tree from "${sourcePath}" attached to node "${uuid}" in "${project.uri.fsPath}". ` +
      `${result.nodeCount || 0} nodes created.`,
  );
}
