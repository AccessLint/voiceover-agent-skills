# VoiceOver Testing

A coding agent plugin for testing with macOS VoiceOver. Running requires an interactive Mac. The agent will guide you through prerequisite setup.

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

## Try it

> Use VoiceOver Testing to run the bundled smoke test in Safari. Report the rotor jump, the save announcement, and focus after closing help.

> Test the checkout form at the provided staging URL with VoiceOver in Safari. Start with an empty form, exercise validation with test data, and report the commands, announcements, and focus changes.

The workflow adapts foreground sequential testing, bounded navigation, and VoiceOver phrase sampling from [AccessLint's screenreaders repository](https://github.com/AccessLint/screenreaders).

The smoke test was run with Safari 26.5 and VoiceOver on macOS 26.5.1. VoiceOver announced the level-one heading, jumped to **Delivery settings** from the rotor, announced **Delivery saved for Test Recipient.**, and returned focus to **Open delivery help** after closing the dialog. The help heading was reachable through the rotor. Backward navigation from **Close help** also encountered an empty background region while keyboard focus remained on the close button.
