export const cliHelpText = `
    ____               _           __  ______                 __
   / __ \\_________    (_)__  _____/ \\/ ____/________ _____  / /_
  / /_/ / ___/ __ \\  / / _ \\/ ___/ __\\/ __/ ___/ __ \\/ __ \\/ __ \\
 / ____/ /  / /_/ / / /  __/ /__/ /_/ \\/_/ / /  / /_/ / /_/ / / / /
/_/   /_/   \\____/_/ /\\___/\\___/\\__\\/____/_/   \\__,_/ .___/_/ /_/
                /___/                              /_/

Project Graph CLI
https://project-graph.top/zh/features/cli

USAGE:
  project-graph [SUBCOMMANDS] [OPTIONS]

SUBCOMMANDS:
  import
    USAGE:     project-graph import <SOURCE> [OPTIONS]
      Auto-detects format from file extension:
      .md, .markdown  → Markdown
      .mmd, .mermaid  → Mermaid

    OPTIONS:
      -o, --output <PATH>    Output .prg file path (creates a new project)
      -p, --path <PATH>      Existing .prg file to import into
      --no-layout            Disable auto tree layout

    EXAMPLES:
      project-graph import notes.md -o output.prg
      project-graph import notes.mmd -p existing.prg

    
    SUBCOMMANDS: For .txt files or any format where auto-detection is not possible.
      graph:
        project-graph import graph <SOURCE> [-p <PROJECT>] [-o <OUTPUT>]
        Format: A --> B (edges), A -label-> B (labeled edges), A (standalone)
      tree:
        project-graph import tree <SOURCE> [-p <PROJECT>] [-o <OUTPUT>] [--indent <N>]
        Format: Indentation-based tree text (default indent: 2 spaces)
      tree-from-node:
        project-graph import tree-from-node <SOURCE> --uuid <UUID> -p <PROJECT> [--indent <N>]
        Like tree, but attaches children to an existing node specified by UUID.
  
EXPORT:
  USAGE:       project-graph [<PATH>] -o <OUTPUT-PATH>
    Detects output format from file extension.
  SUPPORTED FORMATS:
    .svg       Vector graphics
    .png       Raster image
    .mmd       Mermaid diagram
    .md        Markdown
    .txt       Plain text
  EXAMPLE:
    project-graph project.prg -o export.svg
    project-graph project.prg -o export.png
`;
