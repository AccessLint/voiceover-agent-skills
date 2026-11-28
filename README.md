# VoiceOver Testing

A plugin for task-based testing with macOS VoiceOver from Codex or Claude Code. It includes the `voiceover-test` skill, a local Safari smoke fixture, and optional AppleScript helpers for system-wide key delivery and phrase sampling. Live runs need an interactive Mac, a working VoiceOver input route, and an observable output channel. See the [macOS setup and permission checks](skills/voiceover-test/references/macos.md).

## Install from GitHub

### Codex

```sh
codex plugin marketplace add AccessLint/skills
codex plugin add voiceover-testing@accesslint
```

Select **VoiceOver Testing** in a new Codex chat on the Mac where you want to run the test. [Codex marketplace documentation](https://developers.openai.com/plugins/build/plugins#add-a-marketplace-from-the-cli)

### Claude Code

```sh
claude plugin marketplace add AccessLint/skills
claude plugin install voiceover-testing@accesslint
```

If you already have the AccessLint marketplace, run `claude plugin marketplace update accesslint` before installing. Start an interactive Claude Code session on the Mac and invoke `/voiceover-testing:voiceover-test` or ask for a VoiceOver test in plain language. See the [Claude Code desktop setup](skills/voiceover-test/references/macos.md#claude-code) for input and observation options.

## Install from a checkout or ZIP in Codex

Open this standalone project folder in Codex, then find **VoiceOver Testing** under the **VoiceOver Testing Local** source in the Plugins Directory. Restart the desktop app if the source was just added.

If you received the ZIP, extract it into a directory you keep for local plugins. A standalone marketplace directory can contain the extracted `voiceover-testing/` folder next to an `.agents/` folder. Save the following catalog as `.agents/plugins/marketplace.json`.

```json
{
  "name": "voiceover-testing-local",
  "interface": {"displayName": "VoiceOver Testing Local"},
  "plugins": [
    {
      "name": "voiceover-testing",
      "source": {"source": "local", "path": "./voiceover-testing"},
      "policy": {"installation": "AVAILABLE", "authentication": "ON_INSTALL"},
      "category": "Developer Tools"
    }
  ]
}
```

Run the following from the marketplace directory. Then select the plugin in a new Codex chat. [OpenAI local plugin documentation](https://developers.openai.com/plugins/build/plugins#add-a-marketplace-from-the-cli)

```sh
codex plugin marketplace add .
codex plugin add voiceover-testing@voiceover-testing-local
```

## Run a test

> Use VoiceOver Testing to run the bundled smoke test in Safari. Report the rotor jump, the save announcement, and focus after closing help.

> Test the checkout form at the provided staging URL with VoiceOver in Safari. Start with an empty form, exercise validation with test data, and report the commands, announcements, and focus changes.

See the [agent workflow](skills/voiceover-test/SKILL.md) and [design rationale](skills/voiceover-test/references/test-cases.md#design-from-accesslints-screen-reader-tooling). The workflow adapts foreground sequential testing, bounded navigation, and VoiceOver phrase sampling from [AccessLint's screenreaders repository](https://github.com/AccessLint/screenreaders).

The smoke test was run with Safari 26.5 and VoiceOver on macOS 26.5.1. VoiceOver announced the level-one heading, jumped to **Delivery settings** from the rotor, announced **Delivery saved for Test Recipient.**, and returned focus to **Open delivery help** after closing the dialog. The help heading was reachable through the rotor. Backward navigation from **Close help** also encountered an empty background region while keyboard focus remained on the close button.
