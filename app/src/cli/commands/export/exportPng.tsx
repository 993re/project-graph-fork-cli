import { writeStdout } from "@/utils/otherApi";
import { writeFile } from "@tauri-apps/plugin-fs";
import { getActiveProject } from "../../utils";

export async function exportPng(outputPath: string) {
  const project = getActiveProject();
  const controller = new AbortController();

  const blob = await new Promise<Blob>((resolve, reject) => {
    const emitter = project.stageExportPng.exportStage(controller.signal);
    emitter.on("complete", resolve);
    emitter.on("error", reject);
  });

  await writeFile(outputPath, new Uint8Array(await blob.arrayBuffer()));
  writeStdout(`Successfully exported PNG to "${outputPath}"`);
}
