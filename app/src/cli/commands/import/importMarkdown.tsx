import { CliMatches } from "@tauri-apps/plugin-cli";
import { writeStdout } from "@/utils/otherApi";
import { readFile } from "@tauri-apps/plugin-fs";
import { Vector } from "@graphif/data-structures";
import { createNewProject, openExistingProject } from "../../utils";

export async function importMarkdown(matches: CliMatches) {
  const sourcePath = matches.args.source?.value as string | undefined;
  const projectPath = matches.args.path?.value as string | undefined;
  const outputPath = matches.args.output?.value as string | undefined;
  const autoLayout = !matches.args["no-layout"]?.occurrences;

  if (!sourcePath) {
    throw new Error("Missing source file path. Usage: project-graph import <SOURCE> [-p <PROJECT>] [-o <OUTPUT>]");
  }

  const markdownBytes = await readFile(sourcePath);
  const markdownText = new TextDecoder().decode(markdownBytes);

  if (!markdownText.trim()) {
    throw new Error(`Markdown file is empty: ${sourcePath}`);
  }

  const project = projectPath
    ? await openExistingProject(projectPath, "CLI导入Markdown")
    : await createNewProject(outputPath || sourcePath.replace(/\.(md|markdown)$/i, ".prg"));

  project.stageImport.addNodeByMarkdown(markdownText, Vector.getZero(), autoLayout);

  await project.save();

  writeStdout(
    `Successfully imported markdown from "${sourcePath}" to "${project.uri.fsPath}". ` +
      `${project.stage.length} stage objects created.`,
  );
}
