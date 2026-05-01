import { writeStdout } from "@/utils/otherApi";
import { writeTextFile } from "@tauri-apps/plugin-fs";
import { CliMatches } from "@tauri-apps/plugin-cli";
import { store, activeProjectAtom } from "@/state";

export async function exportSvg(matches: CliMatches) {
  const outputPath = matches.args.output?.value as string | undefined;

  if (!outputPath) {
    throw new Error("Missing output path. Usage: project-graph <PROJECT> -o <OUTPUT.svg>");
  }

  const project = store.get(activeProjectAtom);
  if (!project) {
    throw new Error("No active project. Please open a .prg file first. Usage: project-graph <PROJECT> -o <OUTPUT.svg>");
  }

  const svgContent = project.stageExportSvg.dumpStageToSVGString();

  if (outputPath === "-") {
    writeStdout(svgContent);
  } else {
    await writeTextFile(outputPath, svgContent);
    writeStdout(`Successfully exported SVG to "${outputPath}"`);
  }
}
