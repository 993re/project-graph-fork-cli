import { writeStdout } from "@/utils/otherApi";
import { writeTextFile } from "@tauri-apps/plugin-fs";
import { TextNode } from "@/core/stage/stageObject/entity/TextNode";
import { getActiveProject } from "../../utils";

export async function exportMarkdown(outputPath: string) {
  const project = getActiveProject();
  const entities = project.stageManager.getEntities();
  const textNodes = entities.filter((e: unknown): e is TextNode => e instanceof TextNode);
  const allChildUuids = new Set<string>();

  for (const node of textNodes) {
    for (const child of project.graphMethods.nodeChildrenArray(node)) {
      allChildUuids.add(child.uuid);
    }
  }

  const rootNodes = textNodes.filter((node) => !allChildUuids.has(node.uuid));

  const parts = rootNodes.map((rootNode) => project.stageExport.getMarkdownStringByTextNode(rootNode));
  const content = parts.filter(Boolean).join("\n\n---\n\n");

  await writeTextFile(outputPath, content);
  writeStdout(`Successfully exported Markdown to "${outputPath}"`);
}
