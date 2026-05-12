import { CliMatches } from "@tauri-apps/plugin-cli";
import { exportSvg } from "./exportSvg";
import { exportPng } from "./exportPng";
import { exportMermaid } from "./exportMermaid";
import { exportMarkdown } from "./exportMarkdown";
import { exportPlainText } from "./exportPlainText";

export async function exportEngine(matches: CliMatches) {
  const outputPath = matches.args.output?.value as string | undefined;

  if (!outputPath) {
    throw new Error("Missing output path. Usage: project-graph <PROJECT> -o <OUTPUT>");
  }

  const ext = outputPath.toLowerCase().split(".").pop();

  switch (ext) {
    case "svg":
      await exportSvg(outputPath);
      return;
    case "png":
      await exportPng(outputPath);
      return;
    case "mmd":
    case "mermaid":
      await exportMermaid(outputPath);
      return;
    case "md":
    case "markdown":
      await exportMarkdown(outputPath);
      return;
    case "txt":
      await exportPlainText(outputPath);
      return;
    default:
      throw new Error(`Unsupported export format: .${ext}. Supported: .svg, .png, .mmd, .md, .txt`);
  }
}
