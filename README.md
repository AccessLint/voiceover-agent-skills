# VoiceOver Testing

A coding agent plugin for testing with macOS VoiceOver on an interactive Mac. The agent starts the test with your current settings and guides you through setup.



## Installation

The AccessLint marketplace installs the published VoiceOver testing skill. Use the MCP preview to test the bundled local server.

### Codex

```sh
codex plugin marketplace add AccessLint/skills
codex plugin add voiceover-testing@accesslint
```

### Claude Code

```sh
claude plugin marketplace add AccessLint/skills
claude plugin install voiceover-testing@accesslint
```

### MCP preview for Codex

The preview ZIP includes the skill, AppleScript helpers, and a prebuilt MCP server. You need the Codex CLI and Node.js 22 or later on the test Mac. Keep the Mac unlocked and run Codex in the same desktop session as the app under test. [Download from GitHub Releases](https://github.com/AccessLint/voiceover-agent-skills/releases)

Extract the ZIP and open Terminal in the folder containing `INSTALL.txt`. Keep that folder as the local marketplace source.

```sh
codex plugin marketplace add "$PWD"
codex plugin add voiceover-testing@voiceover-testing-local
```

If you have both versions installed, select **VoiceOver Testing** from **VoiceOver Testing Local** for the preview.

### MCP preview for Claude Code

Download the same ZIP and run this command on the test Mac from the directory containing the archive.

```sh
claude --plugin-dir ./voiceover-testing-preview.zip
```

The preview loads for that session. Invoke `/voiceover-testing:voiceover-test` or ask for the bundled Safari smoke test.

## First-launch setup

On the Mac you want to test, open a new Codex chat, select `@VoiceOver Testing`, and send the suggested Safari smoke-test prompt.

In the preview, the MCP tools can start VoiceOver for an authorized test, observe the current phrase and cursors, and send one guarded command to the foreground test window. The agent reuses any existing VoiceOver session. When the server starts VoiceOver, the agent restores prior settings before asking the server to stop its own session. Desktop controls bring the test window forward and provide a fallback if MCP startup is blocked. [VoiceOver setup and permissions](skills/voiceover-test/references/macos.md)

## Try it on your site

> Test the checkout form at the provided staging URL with VoiceOver in Safari. Start with an empty form, exercise validation with test data, and report the commands, announcements, and focus changes.

## Repository layout

- `skills/voiceover-test/` contains the workflow, smoke fixture, and macOS helpers. [VoiceOver testing skill](skills/voiceover-test/SKILL.md)
- `server/` contains the TypeScript MCP server and its tests. `server/dist/` holds the runtime included in the preview ZIP. [MCP server source](server/voiceover-mcp.ts)
- The root `plugin.json` and `mcp.json` define the portable plugin and its local server. The `.codex-plugin/` and `.claude-plugin/` manifests provide compatibility with those hosts. `.agents/plugins/marketplace.json` defines the local Codex marketplace entry. [OpenAI's packaging guide](https://developers.openai.com/plugins/build/plugins#plugin-structure)
- `scripts/package-preview.mjs` assembles the ZIP and writes its `INSTALL.txt`. [Preview packager](scripts/package-preview.mjs)

## Development

Run these commands from the repository root to install development dependencies, check types, and build and test the bundled server.

```sh
npm ci
npm run check
npm test
```

Build a ZIP to share with testers.

```sh
npm run package:preview -- /absolute/path/voiceover-testing-preview.zip
```

To install the working tree in Codex, use the [MCP preview commands](#mcp-preview-for-codex) from the repository root. Claude Code can load the checkout with `claude --plugin-dir "$PWD"`. To register the server on its own in Codex, run `codex mcp add voiceover -- node "$PWD/server/dist/voiceover-mcp.cjs"`.
