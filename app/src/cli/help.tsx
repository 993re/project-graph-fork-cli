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
  project-graph [OPTIONS]
  project-graph import <SUBCOMMAND> [OPTIONS]

IMPORT SUBCOMMANDS:
  markdown     Import a Markdown file into a project
    USAGE:     project-graph import markdown <SOURCE> [OPTIONS]

    OPTIONS:
      -o, --output <PATH>    Output .prg file path (creates a new project)
      -p, --path <PATH>      Existing .prg file to import into
      --no-layout            Disable auto tree layout

    EXAMPLES:
      project-graph import markdown notes.md -o output.prg
      project-graph import markdown notes.md -p existing.prg

  mermaid      Import a Mermaid diagram file into a project
    USAGE:     project-graph import mermaid <SOURCE> [OPTIONS]

    OPTIONS:
      -o, --output <PATH>    Output .prg file path (creates a new project)
      -p, --path <PATH>      Existing .prg file to import into

    EXAMPLE:
      project-graph import mermaid diagram.mmd -o output.prg

EXPORT (flag-based):
  USAGE:       project-graph [<PATH>] -o <OUTPUT>

  OPTIONS:
    -o, --output <PATH>    Output file path (.svg supported)
    <PATH>                 Input .prg project file

  EXAMPLE:
    project-graph project.prg -o export.svg
`;
