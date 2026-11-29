# VoiceOver Testing

VoiceOver Testing lets a coding agent try a task in Safari, Chrome, or other app using the real macOS screen reader. The agent sends VoiceOver commands, captures what it announces, and checks where keyboard focus lands. That makes hands-on screen-reader testing repeatable and helps developers catch issues like a silent save confirmation or focus getting lost when a dialog closes.

## Installation

VoiceOver testing requires the local VoiceOver MCP server. Install VoiceOver Testing on the test Mac with Node.js 22 or later. Keep the Mac unlocked and run the coding agent in the same desktop session as the app under test. Installing from the AccessLint catalog gives you the skill and bundled server.

### Codex

```sh
codex plugin marketplace add AccessLint/skills
codex plugin add voiceover-testing@accesslint
```

If the catalog is already registered, run `codex plugin marketplace upgrade accesslint` before installing.

### Claude Code

```sh
claude plugin marketplace add AccessLint/skills
claude plugin install voiceover-testing@accesslint
```

To update an existing installation, run `claude plugin marketplace update accesslint`, then `claude plugin update voiceover-testing@accesslint`. Open a new session and invoke `/voiceover-testing:voiceover-test`.

### Release ZIP

The release ZIP contains the skill, AppleScript helpers, and prebuilt MCP server. For Codex, extract it and follow `INSTALL.txt`. For Claude Code, run `claude --plugin-dir ./voiceover-testing.zip` from the download folder to load the plugin for that session. [Download from GitHub Releases](https://github.com/AccessLint/voiceover-agent-skills/releases)

## First-launch setup

On the Mac you want to test, open a new Codex chat, select **VoiceOver Testing** from **AccessLint**, and send the suggested Safari smoke-test prompt.

The agent checks the MCP connection before starting. The tools can start VoiceOver for an authorized test, observe the current phrase and cursors, and send one guarded command to the foreground test window. The agent reuses any existing VoiceOver session. When the server starts VoiceOver, the agent restores prior settings before asking the server to stop its own session. Desktop controls bring the test window forward and help with permission prompts or Activity setup. [VoiceOver setup and permissions](skills/voiceover-test/references/macos.md)

## Try it on your site

> Test the checkout form at the provided staging URL with VoiceOver in Safari. Start with an empty form, exercise validation with test data, and report the commands, announcements, and focus changes.

## Repository layout

- `skills/voiceover-test/` contains the workflow, smoke fixture, and macOS helpers. [VoiceOver testing skill](skills/voiceover-test/SKILL.md)
- `server/` contains the TypeScript MCP server and its tests. `server/dist/` holds the runtime included in the release ZIP. [MCP server source](server/voiceover-mcp.ts)
- The root `plugin.json` and `mcp.json` define the portable plugin and its local server. The `.codex-plugin/` and `.claude-plugin/` manifests provide compatibility with those hosts. `.agents/plugins/marketplace.json` defines the local Codex marketplace entry. [OpenAI's packaging guide](https://developers.openai.com/plugins/build/plugins#plugin-structure)
- `scripts/package-preview.mjs` assembles the ZIP and writes its `INSTALL.txt`. [ZIP packager](scripts/package-preview.mjs)

## Development

Run these commands from the repository root to install development dependencies, check types, and build and test the bundled server.

```sh
npm ci
npm run check
npm test
```

Build a ZIP to share with testers.

```sh
npm run package:preview -- /absolute/path/voiceover-testing.zip
```

To install the working tree in Codex, run the following commands from the repository root.

```sh
codex plugin marketplace add "$PWD"
codex plugin add voiceover-testing@voiceover-testing-local
```

Claude Code can load the checkout with `claude --plugin-dir "$PWD"`. To register the server on its own in Codex, run `codex mcp add voiceover -- node "$PWD/server/dist/voiceover-mcp.cjs"`.
