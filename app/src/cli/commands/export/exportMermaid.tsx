import { writeStdout } from "@/utils/otherApi";
import { writeTextFile } from "@tauri-apps/plugin-fs";
import { getActiveProject } from "../../utils";

export async function exportMermaid(outputPath: string) {
  const project = getActiveProject();
  const entities = project.stageManager.getEntities();
  const content = project.stageExport.getMermaidTextByEntities(entities);

  await writeTextFile(outputPath, content);
  writeStdout(`Successfully exported Mermaid to "${outputPath}"`);
}
