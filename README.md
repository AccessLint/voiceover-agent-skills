# VoiceOver Testing

A coding agent plugin for testing with macOS VoiceOver. Running requires an interactive Mac. The agent will guide you through prerequisite setup.

The bundled local MCP server requires Node.js 22 or later on the agent host's `PATH`. Run the agent and test app in the same unlocked macOS desktop session. The plugin includes the compiled server, its JavaScript dependencies, and the AppleScript helpers. Installing the plugin requires no `npm install` step.

## Installation

### Codex

```sh
codex plugin marketplace add AccessLint/skills
codex plugin add voiceover-testing@accesslint
```

Use `@VoiceOver Testing` with guidance on what to test in a new Codex chat on the Mac where you want to run the test.

### Claude Code

```sh
claude plugin marketplace add AccessLint/skills
claude plugin install voiceover-testing@accesslint
```

If you already have the AccessLint marketplace, run `claude plugin marketplace update accesslint` before installing. Start an Claude Code session on the Mac and invoke `/voiceover-testing:voiceover-test` or ask for a VoiceOver test in plain language.

### From a local checkout

To install the Codex plugin with its skill and MCP server, run these commands from the repository root.

```sh
codex plugin marketplace add "$PWD"
codex plugin add voiceover-testing@voiceover-testing-local
```

In Claude Code, run `claude --plugin-dir "$PWD"` from the repository root. To register just the MCP server in Codex, run the following from the repository root.

```sh
codex mcp add voiceover -- node "$PWD/server/dist/voiceover-mcp.cjs"
```

If Codex cannot find `node`, use the absolute path to your Node.js executable in the registration command.

## Try it

> Use VoiceOver Testing to run the bundled smoke test in Safari. Report the rotor jump, the save announcement, and focus after closing help.

> Test the checkout form at the provided staging URL with VoiceOver in Safari. Start with an empty form, exercise validation with test data, and report the commands, announcements, and focus changes.

## Development

Run these commands from the repository root when changing the TypeScript server. Build the bundle before testing the plugin from source.

```sh
npm ci
npm run build
npm run check
npm test
```

The workflow adapts foreground sequential testing, bounded navigation, and VoiceOver phrase sampling from [AccessLint's screenreaders repository](https://github.com/AccessLint/screenreaders).

The smoke test was run with Safari 26.5 and VoiceOver on macOS 26.5.1. VoiceOver announced the level-one heading, jumped to **Delivery settings** from the rotor, announced **Delivery saved for Test Recipient.**, and returned focus to **Open delivery help** after closing the dialog. The help heading was reachable through the rotor. Backward navigation from **Close help** also encountered an empty background region while keyboard focus remained on the close button.
