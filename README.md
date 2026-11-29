# VoiceOver Testing

VoiceOver Testing lets a coding agent try a task in Safari, Chrome, or other app using the real macOS screen reader. The agent sends VoiceOver commands, captures what it announces, and checks where keyboard focus lands. That makes hands-on screen-reader testing repeatable and helps developers catch issues like a silent save confirmation or focus getting lost when a dialog closes.

## Installation

VoiceOver testing requires the local VoiceOver MCP server. Install VoiceOver Testing on the test Mac with Node.js 22 or later. Keep the Mac unlocked and run the coding agent in the same desktop session as the app under test. Installing from the AccessLint catalog gives you the skill and bundled server.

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

### Release ZIP

The release ZIP contains the skill, AppleScript helpers, and prebuilt MCP server. For Codex, extract it and follow `INSTALL.txt`. For Claude Code, run `claude --plugin-dir ./voiceover-testing.zip` from the download folder to load the plugin for that session. [Download from GitHub Releases](https://github.com/AccessLint/voiceover-agent-skills/releases)

## First-launch setup

On the Mac you want to test, open a new Codex chat, select **VoiceOver Testing** from **AccessLint**, and send the suggested Safari smoke-test prompt.

The agent checks the MCP connection and uses the **VoiceOver QA** Activity by default. The Activity shows captions, mutes speech, hides the cursor outline, and keeps VoiceOver navigation independent of keyboard focus. The agent verifies the Activity is active and the MCP can capture evidence, then restores the prior Activity after the test. [Activity setup](skills/voiceover-test/references/macos.md#use-a-named-qa-activity) · [VoiceOver setup and permissions](skills/voiceover-test/references/macos.md)

In Codex, select **Review hooks** in the composer or open **Settings → Hooks**, then approve the plugin’s **Interrupt** hook. Clicking **Stop** in a test turn then queues cleanup for the VoiceOver instance that turn started. [Codex hook review](https://learn.chatgpt.com/docs/hooks#plugin-bundled-hooks)

## Try it on your site

> Test the checkout form at the provided staging URL with VoiceOver in Safari. Start with an empty form, exercise validation with test data, and report the commands, announcements, and focus changes.

## Repository layout

- `skills/voiceover-test/` contains the workflow, smoke fixture, and macOS helpers. [VoiceOver testing skill](skills/voiceover-test/SKILL.md)
- `server/` contains the TypeScript MCP server and its tests. `server/dist/` holds the runtime included in the release ZIP. [MCP server source](server/voiceover-mcp.ts)
- `.codex-plugin/` defines the Codex plugin and references the local server and bundled Interrupt hook. `.claude-plugin/` and `.mcp.json` define the Claude Code plugin and its server launcher. `.agents/plugins/marketplace.json` defines the local Codex marketplace entry. [Codex hook packaging](https://learn.chatgpt.com/docs/hooks#plugin-bundled-hooks)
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
