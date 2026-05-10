// This file is responsible for handling CLI commands and assign them to the appropriate functions.
import { CliMatches } from "@tauri-apps/plugin-cli";
import { writeStdout } from "@/utils/otherApi";
import { cliHelpText } from "./cli/help";
import { importMarkdown } from "./cli/commands/import/importMarkdown";
import { importMermaid } from "./cli/commands/import/importMermaid";
import { exportSvg } from "./cli/commands/export/exportSvg";

export async function runCli(matches: CliMatches) {
  if (matches.args.help?.occurrences > 0) {
    writeStdout(cliHelpText);
    return;
  }

  if (matches.subcommand) {
    const sub = matches.subcommand;

    if (sub.name === "import") {
      await handleImport(sub.matches);
      return;
    }
  }

  if (matches.args.output?.occurrences > 0) {
    await exportSvg(matches);
    return;
  }
}

async function handleImport(matches: CliMatches) {
  if (!matches.subcommand) {
    throw new Error("Missing import subcommand. Available: markdown, mermaid");
  }

  // recognize which subcommand is selected by user. using switch
  const sub = matches.subcommand;

  switch (sub.name) {
    case "markdown":
      await importMarkdown(sub.matches);
      break;
    case "mermaid":
      await importMermaid(sub.matches);
      break;
    default:
      throw new Error(`Unknown import subcommand: ${sub.name}. Available: markdown, mermaid`);
  }
}
