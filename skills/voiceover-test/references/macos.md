# macOS VoiceOver setup and tools

Keep the test app, VoiceOver, and the local MCP server on the same unlocked, logged-in macOS desktop. Record the original value of any setting or permission you change.

[Install the VoiceOver MCP](#install-the-voiceover-mcp) · [Start and stop VoiceOver](#start-and-stop-voiceover) · [Set up a QA Activity](#use-a-named-qa-activity) · [Use the MCP tools](#use-local-voiceover-mcp-tools) · [Troubleshoot permissions](#diagnose-applescript-permissions)

## Install the VoiceOver MCP

Use Node.js 22 or later and run the coding agent locally on the test Mac. The AccessLint catalog installs the skill and bundled MCP server.

For Codex, run the following commands.

```sh
codex plugin marketplace add AccessLint/skills
codex plugin add voiceover-testing@accesslint
```

If the catalog is already registered, run `codex plugin marketplace upgrade accesslint` before installing. Open a new local Codex chat and select **VoiceOver Testing** from **AccessLint**.

For Claude Code, run the following commands.

```sh
claude plugin marketplace add AccessLint/skills
claude plugin install voiceover-testing@accesslint
```

To update an existing installation, run `claude plugin marketplace update accesslint`, then `claude plugin update voiceover-testing@accesslint`. Open a new local session and invoke `/voiceover-testing:voiceover-test` or ask for the Safari smoke test.

Before doing QA, confirm that the session exposes `voiceover_status`, `voiceover_start`, `voiceover_stop`, `voiceover_observe`, and `voiceover_act`. Call `voiceover_status` and require `platform: darwin` and a boolean `voiceOverRunning`. The check works with VoiceOver off and leaves its state alone. If a tool is missing or the status call fails, report the run as **blocked** and address the connection or startup error. Recheck from the local session before starting QA.

## Start and stop VoiceOver

1. Use `voiceover_status` to read the running state. Reuse VoiceOver if it is already running. If it is off and the requested run authorizes startup, call `voiceover_start`. The server uses macOS's bundled `VoiceOverStarter` and tracks the process it started. Confirm VoiceOver is running and the expected test window is in front.
2. If another MCP connection is starting VoiceOver, wait for startup to settle and check `voiceover_status` again. For other startup failures, address the reported blocker before continuing.
3. Restore the prior Activity and temporary settings while VoiceOver is still running. If the run received `outcome: started`, call `voiceover_stop` on the same connection. The server verifies the process it owns before sending `Command-F5` through System Events, and attempts the same cleanup when its standard input closes or it receives `SIGTERM`. Check the resulting state through `voiceover_status` and report any cleanup that could not be verified.

## Use a named QA Activity

Use a named Activity when the user opts in to QA preferences. If the user asks to create a QA Activity or opts in and has no QA Activity yet, open **VoiceOver Utility → Activities → Add** and name it `VoiceOver QA` or use the requested name. Select the preference groups to override, then click **Set** for each one. For a basic visual QA preset, look for **Visuals → Panels and Menus → Show caption panel** and keep the current speech settings. Check which options the installed Utility offers. For recurring web QA, offer [automatic switching for the test site](#use-automatic-switching-for-a-test-site) when the user wants it. Use the Activity Chooser for ad hoc runs. Reserve `.voprefs` imports for deliberate transfers or backups outside the test run. [Apple’s VoiceOver Activities guide](https://support.apple.com/en-ie/guide/voiceover/vo35752/10/mac/26) · [Apple’s preferences export and import guide](https://support.apple.com/en-ie/guide/voiceover/vo27926/10/mac/26)

For manual selection, use the following sequence.

1. With the test window in front and VoiceOver running, identify the prior Activity or default configuration. Confirm how to return to it before switching. If the requested Activity is already active, keep it. If the prior state or requested Activity is unclear, continue with current settings when the test permits it and report which Activity could be verified.
2. To switch Activities, open the chooser with `VO-X`, move to the requested Activity with Up or Down, and press Return. Verify the selection from the announcement, chooser, or another available evidence channel. Recheck the test window and verify input and output on a predictable item. If the Activity affects speech or captions, verify that the chosen channel can capture the required announcement. Discard setup announcements and capture a fresh baseline.
3. If the test switched Activities, restore the prior Activity while VoiceOver is still running. Use `VO-X-X` when the QA selection was the only Activity change. If another Activity was selected or automatically applied during the run, use `VO-X` to select the recorded prior Activity. Verify restoration and report it as incomplete if it cannot be confirmed or the test no longer owns the foreground. [Apple’s Activity Chooser commands](https://support.apple.com/en-ie/guide/voiceover/vo35752/10/mac/26)

### Use automatic switching for a test site

1. For a recurring test, select the QA Activity in VoiceOver Utility, then choose **Apps and Websites → Add Website** and enter the stable test URL. On a developer’s Mac, scope the association to the test site. Associate the entire browser only when the user wants that scope, such as on a dedicated test Mac. [Apple’s website association instructions](https://support.apple.com/en-ie/guide/voiceover/vo35752/10/mac/26)
2. Record the prior Activity or a known default setting away from the associated site. With VoiceOver running, open the exact test URL in the designated Safari window. Verify the Activity from its name announcement or a known setting override before sending the first test command. Apple documents the announcement at Medium or High verbosity. Use the manual chooser if the trigger cannot be verified. Collect a fresh case baseline after setup. [Apple’s Activity activation instructions](https://support.apple.com/en-ie/guide/voiceover/vo35752/10/mac/26)
3. When leaving the test page, verify the prior setting or Activity explicitly. In Safari 26.5 on macOS 26.5.1, a configured fixture URL applied its caption override, and a different path on the same host did not activate it from a fresh baseline. Navigating away in the same window left the override active during the probe. Switching away from Safari and returning to an unassociated page cleared it. If the override persists, select the recorded prior Activity with `VO-X` where available or recheck after switching contexts. Remove run-created associations or Activities unless the user wants to retain them.

## Use local VoiceOver MCP tools

Use desktop interaction to select an Activity and bring the intended window forward. During QA, use MCP for supported inputs and for observations. Use desktop controls for commands the MCP cannot send and for supplementary evidence such as captions. The MCP keyboard helper sends VoiceOver chords with Control+Option. If the test Mac uses Caps Lock only, use desktop input for the affected chords.

1. Confirm the exact target app and window. For `voiceover_observe` and `voiceover_act`, use a target with `bundleId` and `windowTitle`, and include `processId` when the app instance has been verified. Use the tool’s exposed schema for the call.
2. Call `voiceover_observe` to establish the target and baseline. For one test action, call `voiceover_act` with the same target and one supported action, such as `vo-next`, `vo-activate`, or `tab`. The server uses the bundled AppleScript helper to send the action and checks the target before delivery and around observation. Read the cursor and phrase observations before sending another command. The phrase is sampled from desktop-wide VoiceOver output and may be stale or unrelated. If an expected navigation changes the title, verify the new window or tab before using it as the next target.
3. For `outcome: observed`, compare the observations with the case’s expected behavior. For `outcome: interrupted` or `outcome: blocked`, read the reason and the available delivery evidence. If delivery is uncertain, re-observe the target and establish a known state before retrying. If the MCP becomes unusable, mark the case **blocked** and recover the connection or reported capability before continuing.

## Verify input and output

| What you see | What to check |
| --- | --- |
| Native desktop computer use is unavailable | Have the user bring the target window forward and handle any required Activity or permission UI. Continue with the local MCP tools. |
| VoiceOver stays off after `voiceover_start` | Check the result and call `voiceover_status`. If startup is blocked, resolve the reported error. Dismiss any VoiceOver startup dialog before starting the case. |
| The target responds to ordinary keys but the VoiceOver rotor or cursor does not respond | Confirm the foreground app, check the configured modifier in [VoiceOver Utility](#check-voiceover-utility), and verify one chord. |
| VoiceOver still speaks items from the previous window | Focus a known item in the target with the keyboard, then press `VO-Shift-Fn-F4` or `VO-Shift-F4` to move the VoiceOver cursor there. Confirm both locations before resuming. |
| An MCP sample misses a brief announcement or repeats the last phrase | Supplement the sample with speech or [captions](#check-voiceover-utility). Distinguish live announcements from an unchanged last phrase. |
| An MCP result reports an Automation error (`-1743` or `-1744`), System Events denies assistive access during key delivery (`-1719`), or VoiceOver reports that scripting is disabled | Run the [permission preflight](#diagnose-applescript-permissions). |
| `voiceover_observe` times out or cannot get the last phrase | Check for a pending authorization dialog from VoiceOver Utility. If authorization is blocking the tool, run the [permission preflight](#diagnose-applescript-permissions). Otherwise, check that VoiceOver is on, focus the target, generate a known announcement, and retry `voiceover_observe`. |

## Diagnose AppleScript permissions

Run the read-only [permission preflight](../scripts/preflight-permissions.js) when an AppleScript permission issue blocks MCP input or observation. Use a local shell on the test Mac. Where possible, use the same host app that runs the MCP server, since macOS can attribute permissions differently to different apps. From the skill directory, run the following command.

```sh
/usr/bin/osascript -l JavaScript scripts/preflight-permissions.js
```

The script reports Accessibility trust and per-app Automation status as JSON without prompting or launching either app. Read the result for the route that failed. For keyboard input, check `accessibilityTrusted` and `systemEvents`. For phrase or cursor sampling, check `voiceOver`.

- If `accessibilityTrusted` is `false` and keyboard delivery is blocked, check **Privacy & Security → Accessibility** for the MCP host. The desktop computer-use service can have a separate entry.
- If the relevant Automation result is `-1743` (denied) or `-1744` (consent required), check **Privacy & Security → Automation** for the MCP host and the affected app. Use the macOS permission prompt from the actual MCP call if the user needs to grant access.
- If the relevant result is `-600`, the target app is stopped and its Automation status is unknown. Resume diagnosis when that app is running for the test.
- If VoiceOver Automation reports `0` and phrase or cursor sampling is blocked, check **VoiceOver Utility → General → Allow VoiceOver to be controlled with AppleScript**. The preflight checks macOS permissions. The Utility setting and actual helper behavior are verified separately.

After addressing the blocker, verify the actual MCP call on a predictable item before resuming the test.

## Check VoiceOver Utility

Open VoiceOver Utility through Spotlight or use `VO-Fn-F8` (`VO-F8` on some keyboards). Use **Commands** to check the modifier and Quick Nav if chords or arrows are intercepted. Check **Web → Web Rotor** if a rotor category is unavailable.

If captions are needed, use **Visuals → Panels and Menus → Show caption panel**. Use a desktop-wide view that includes overlays and capture transient captions promptly. Record the observed text and whether it was truncated or replaced. Keep speech, verbosity, cursor tracking, and rotor preferences at their starting values outside a requested Activity or a test requirement.

## Serve the smoke fixture on loopback

If Safari cannot load the installed fixture, confirm `fixtures/smoke.html` exists in the loaded skill. Run the following from the skill directory with Python 3 to serve a temporary copy of the fixture.

```sh
voiceover_fixture_dir=$(mktemp -d -t voiceover-smoke) &&
  cp fixtures/smoke.html "$voiceover_fixture_dir/" &&
  python3 -u -m http.server 0 --bind 127.0.0.1 --directory "$voiceover_fixture_dir"
```

Use the printed port and check that `http://127.0.0.1:<port>/smoke.html` returns HTTP 200 before opening it in Safari. Stop the server and remove the temporary fixture copy when the test ends.

## Resume the test

Return to the target window. Confirm working MCP input and observation on a predictable item, discard observations from setup, and collect a fresh baseline for the interrupted step. At the end, restore temporary Accessibility or Automation grants in System Settings and the AppleScript setting in VoiceOver Utility, keeping any changes the user explicitly asks to retain.

Apple documents [VoiceOver commands](https://support.apple.com/guide/voiceover/cpvokys01/10/mac/26), [web rotor navigation](https://support.apple.com/guide/voiceover/voiceover-rotor-mchlp2719/10/mac/26), [cursor tracking](https://support.apple.com/guide/voiceover/vo15534/mac), [caption panel settings](https://support.apple.com/guide/voiceover/panels-and-menus-tab-cpvouviscap/mac), [the AppleScript toggle](https://support.apple.com/guide/voiceover/cpvougen/mac), [Automation access](https://support.apple.com/guide/mac-help/mchl108e1718/mac), and [Accessibility access](https://support.apple.com/guide/mac-help/mh43185/mac).
