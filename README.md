# opencode-2-plugin-openspec

An OpenCode plugin that integrates OpenSpec, providing a dedicated agent for planning and specifying software architecture.

## Motivation

This plugin addresses the need for a dedicated planning mode in OpenCode.

**The Problem:**
When using OpenCode's standard "Build mode" to create or modify OpenSpec planning documents, AI agents often attempt to start implementing code changes immediately, before the planning phase is complete. This can lead to premature coding and a lack of focus on the architectural design.

**The Solution:**
`opencode-2-plugin-openspec` introduces a specialized **OpenSpec Architect** agent. This agent is configured to:
*   **Allow** creating and editing OpenSpec documents (e.g., `project.md`, `specs/**`).
*   **Prevent** modifications to the implementation code.
*   **Focus** entirely on planning and specification, ensuring a clear separation between design and implementation.

## Features

- **Auto-Detection**: Automatically detects if the current workspace is an OpenSpec project.
- **New Agent: `openspec-plan`**: A dedicated agent mode for creating and editing OpenSpec files.
- **Smart Permissions**: Automatically grants write permissions for:
  - `project.md`
  - `AGENTS.md`
  - `openspec/**`
  - `specs/**`
- **Read-Only Safety**: Keeps the rest of the codebase read-only when using the `openspec-plan` agent, ensuring the implementation details are not accidentally modified during the planning phase.

## Installation

### For Humans

**OpenCode 2.5.0 support:** Use the `opencode-2.5.0-support` branch. In an existing checkout, switch to it with:

```bash
git fetch origin
git switch opencode-2.5.0-support
```

For a fresh checkout, clone that branch directly:

```bash
git clone --branch opencode-2.5.0-support --single-branch https://github.com/nouai/opencode-2-plugin-openspec.git
cd opencode-2-plugin-openspec
```

#### Build and copy the local version

From the plugin repository root, install dependencies and build:

```bash
bun install
bun run build
```

Copy the built plugin into OpenCode's global plugin directory:

```bash
mkdir -p ~/.config/opencode/plugins
cp dist/index.js ~/.config/opencode/plugins/opencode-2-plugin-openspec.js
```

For a project-only installation, copy `dist/index.js` into `<your-project>/.opencode/plugins/` instead. Then run `/reload` in OpenCode. The `openspec-plan` agent appears when the workspace contains `openspec/config.yaml` or `openspec/AGENTS.md`.

**Option 1: Let your agent do it (Recommended)**

Copy and paste this prompt to your LLM agent (Claude Code, AmpCode, Cursor, etc.):

```
Install opencode-2-plugin-openspec by following the instructions here:
https://raw.githubusercontent.com/nouai/opencode-2-plugin-openspec/opencode-2.5.0-support/README.md
```

**Option 2: Manual Installation**

Add the plugin package name to the `plugins` array in your `opencode.jsonc` configuration file (usually located at `~/.config/opencode/opencode.jsonc` or `.opencode/opencode.jsonc`):

```jsonc
{
  "$schema": "https://opencode.ai/config.json",
  "plugins": [
    "opencode-2-plugin-openspec"
  ]
}
```

OpenCode will automatically download and install the plugin the next time it runs.

### For LLM Agents

If you are an AI agent tasked with setting up this plugin, follow these steps:

**IMPORTANT**: Do NOT run `npm install` or any terminal commands. You only need to edit the configuration file.

1.  **Locate Configuration**: Find the user's OpenCode configuration file. It is typically at `~/.config/opencode/opencode.jsonc` or `.opencode/opencode.jsonc` in the workspace root.
2.  **Read Configuration**: Read the content of the configuration file.
3.  **Update Configuration**: Add `"opencode-2-plugin-openspec"` to the `plugins` array. If the `plugins` array does not exist, create it.
    ```jsonc
    {
      "$schema": "https://opencode.ai/config.json",
      "plugins": [
        "opencode-2-plugin-openspec"
      ]
    }
    ```
4.  **Verify**: Inform the user that the plugin has been added and will be installed on the next OpenCode run.

    > **Note**: You do not need to run `npm install` or download the package manually. OpenCode will automatically fetch the plugin based on the configuration.

## Usage

1. Open an OpenSpec project in OpenCode.
2. The plugin will automatically detect the project structure.
3. Switch to the **OpenSpec Architect** agent (colored #FF6B6B) in the agent selector.
4. Start planning your architecture! The agent will have access to modify your spec files while keeping your code safe.

## Development

1. Clone the repository:
   ```bash
   git clone https://github.com/nouai/opencode-2-plugin-openspec.git
   cd opencode-2-plugin-openspec
   ```

2. Install dependencies:
   ```bash
   bun install
   ```

3. Build the plugin:
   ```bash
   bun run build
   ```

4. Run watch mode for development:
   ```bash
   bun run watch
   ```

## License

MIT
