import { writeStdout } from "@/utils/otherApi";
import { writeTextFile } from "@tauri-apps/plugin-fs";
import { getActiveProject } from "../../utils";

export async function exportPlainText(outputPath: string) {
  const project = getActiveProject();
  const entities = project.stageManager.getEntities();
  const content = project.stageExport.getPlainTextByEntities(entities);

  await writeTextFile(outputPath, content);
  writeStdout(`Successfully exported plain text to "${outputPath}"`);
}
