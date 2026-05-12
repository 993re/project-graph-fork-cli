import { CliMatches } from "@tauri-apps/plugin-cli";
import { importMarkdown } from "./importMarkdown";
import { importMermaid } from "./importMermaid";
import { importGraph } from "./importGraph";
import { importTree } from "./importTree";
import { importTreeFromNode } from "./importTreeFromNode";

export async function importEngine(matches: CliMatches) {
  if (matches.subcommand) {
    const sub = matches.subcommand;
    switch (sub.name) {
      case "graph":
        await importGraph(sub.matches);
        return;
      case "tree":
        await importTree(sub.matches);
        return;
      case "tree-from-node":
        await importTreeFromNode(sub.matches);
        return;
      default:
        throw new Error(`Unknown import subcommand: ${sub.name}. Available: graph, tree, tree-from-node`);
    }
  }

  const sourcePath = matches.args.source?.value as string | undefined;
  if (!sourcePath) {
    throw new Error("Missing source file path. Usage: project-graph import <SOURCE> [-p <PROJECT>] [-o <OUTPUT>]");
  }

  const ext = sourcePath.toLowerCase().split(".").pop();

  switch (ext) {
    case "md":
    case "markdown":
      await importMarkdown(matches);
      return;
    case "mmd":
    case "mermaid":
      await importMermaid(matches);
      return;
    default:
      throw new Error(
        `Cannot auto-detect format from extension ".${ext}". ` +
          `Use a subcommand: project-graph import graph|tree|tree-from-node <SOURCE>`,
      );
  }
}
