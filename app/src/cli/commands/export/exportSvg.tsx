import { writeStdout } from "@/utils/otherApi";
import { writeTextFile } from "@tauri-apps/plugin-fs";
import { getActiveProject } from "../../utils";

export async function exportSvg(outputPath: string) {
  const project = getActiveProject();
  const content = project.stageExportSvg.dumpStageToSVGString();

  if (outputPath === "-") {
    writeStdout(content);
  } else {
    await writeTextFile(outputPath, content);
    writeStdout(`Successfully exported SVG to "${outputPath}"`);
  }
}
