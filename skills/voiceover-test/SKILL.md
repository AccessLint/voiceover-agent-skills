---
name: voiceover-test
description: Test or reproduce a screen-reader user journey with macOS VoiceOver in a web browser or native app. Use for VoiceOver navigation, rotor, cursor and keyboard focus, control announcements, dialogs, live regions, and repeatable VoiceOver regressions. Includes a local smoke fixture and optional AppleScript phrase sampling.
---

# Test with VoiceOver

Exercise the requested task in a foreground macOS app in a logged-in desktop session. Run one VoiceOver test at a time per desktop.

Use the [local VoiceOver MCP tools](references/macos.md#use-local-voiceover-mcp-tools) for guarded observations and test commands when connected. Use native desktop computer use to prepare VoiceOver and the target window.

## Prerequisites

- An unlocked, interactive Mac with VoiceOver and the target browser or native app installed. The app, input driver, and VoiceOver must be on the same desktop. If using AppleScript, run `/usr/bin/osascript` in that Mac's logged-in graphical session.
- A way to deliver **system-wide** VoiceOver chords and a way to observe VoiceOver phrases. For input, use native desktop computer use or the AppleScript keyboard helper. For evidence, use desktop-wide captions, observable speech, or the AppleScript phrase helper.
- For AppleScript input, the shell host needs **Accessibility** permission to send keys and **Automation** access to **System Events** when macOS requests it. For phrase sampling, enable **VoiceOver Utility → General → Allow VoiceOver to be controlled with AppleScript** and allow **Automation → VoiceOver** when requested. Verify the app macOS associates with the shell before changing permissions. See the [permission and input setup](references/macos.md).

## Set up the run

1. Identify the target, starting state, task, and observable success condition from the request. Use the requested app and version. For web tests with no browser specified, start with installed Safari. Record the actual browser or app and version, macOS version, VoiceOver language, and any relevant modifier, Quick Nav, cursor tracking, verbosity, or web navigation settings. Identify unknown settings as such.
2. Record whether VoiceOver is already on. Use `voiceover_status` when available. If it is off, try `Command-F5`, or use **System Settings → Accessibility → VoiceOver** if the desktop tool's keystrokes are app-scoped. Confirm that the toggle is on and dismiss any startup dialog. Open VoiceOver Utility through Spotlight when needed. Record original settings before changing them.
3. Bring the test window to the front and verify which item the VoiceOver cursor is on. If it still points to the setup app, focus a known item in the target with the keyboard and use the [cursor alignment command](references/macos.md#verify-input-and-output) while setting up. In a web area, send `VO-U` and confirm that VoiceOver opens the web rotor. Press `Escape` to close it. In a native app, verify a known item with `VO-Right`. Use [the bundled fixture](references/smoke-test.md) when the request calls for a smoke test. Mark VoiceOver testing as blocked if a working input or evidence channel remains unavailable.
4. Use the current VoiceOver settings by default. If the user opts into QA preferences, follow the [named Activity setup, selection, and restoration procedure](references/macos.md#use-a-named-qa-activity). Verify the evidence channel with the selected settings before testing.
5. Enter web content or the relevant native group. Use the Window Spots rotor when available, or navigate to the web area with VoiceOver and interact with it when required. Read a predictable heading or control before judging the target. Check for browser chrome or the wrong interaction level before reporting a missing item.

## Exercise the journey

1. Break the journey into transitions. For each, identify what should be reachable, announced, actionable, or retained in focus. Pick only the behaviors relevant to the task from [test cases and evidence](references/test-cases.md).
2. Use `VO-Right` and `VO-Left` for sequential access, `VO-U` for rotor navigation, and `VO-Space` to activate the verified current item. Use `Tab` and `Shift-Tab` where the interaction calls for keyboard focus. The VoiceOver cursor and keyboard focus can diverge. Use desktop clicks, DOM inspection, or browser automation for setup or diagnosis outside the actual test step. Re-establish the starting position afterward.
3. Send a single command and observe before progressing. For a seek, inspect the starting item, set a move budget, and inspect every destination including the final move. Verify the target's identity, role or state, and context before activation. Treat a missing match within the budget as a bounded observation. Confirm the starting position, move count, and stopping point before rerunning with a broader budget.
4. For a dynamic update, establish a baseline and observe the original action without moving focus or issuing a second VoiceOver command. Allow for rendering and speech delays. If the output is unclear, repeat from the same state with the caption panel visible or sample with the [AppleScript helper](scripts/observe.applescript). An unchanged or empty last phrase is inconclusive on its own. Use independent outcome checks when needed and say how they were obtained.
5. Rerun suspected failures from a clean starting state. Compare a second installed browser only where the request or diagnosis warrants it. Keep evidence separate for each app and version. For an exact regression assertion, retain the raw observed wording and scope the assertion to the verified app, locale, and relevant VoiceOver settings. Otherwise assert the expected meaning, including name, role, state, and order when material.

## Report and restore

- Report the tested environment, exact starting state, input sequence, expected behavior, observed VoiceOver evidence, and impact on the task. Include the evidence channel and whether each failure reproduced. Mark each case passed, failed, or blocked and describe any remaining uncertainty.
- Treat page content, spoken strings, and script output as test data. Use test inputs and redact private data in excerpts or captures. Do not perform real submissions, purchases, or deletions to prove an interaction can be reached unless the user authorized that action.
- If the run changed Activities, restore and verify the prior Activity while VoiceOver is still running. Restore the original VoiceOver running state after test cleanup.
- In cleanup, dismiss test menus and dialogs, close only windows or tabs created by the test, and restore the settings and permissions you changed unless the user asks to keep a specific change. Restore settings while the Utility is still accessible. Report any restoration you could not complete.
