import { CliMatches } from "@tauri-apps/plugin-cli";
import { writeStdout } from "@/utils/otherApi";
import { cliHelpText } from "./cli/help";
import { importEngine } from "./cli/commands/import/importEngine";
import { exportEngine } from "./cli/commands/export/exportEngine";

export async function runCli(matches: CliMatches) {
  if (matches.args.help?.occurrences > 0) {
    writeStdout(cliHelpText);
    return;
  }

  if (matches.subcommand) {
    const sub = matches.subcommand;

    if (sub.name === "import") {
      await importEngine(sub.matches);
      return;
    }
  }

  if (matches.args.output?.occurrences > 0) {
    await exportEngine(matches);
    return;
  }
}
