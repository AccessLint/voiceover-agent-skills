# macOS VoiceOver setup and tools

Keep the test app, VoiceOver, and any input or observation helper on the same logged-in macOS desktop. For a blocked run, use the fix that addresses the observed blocker. Record the original value of any setting or permission you change.

[Start and stop VoiceOver](#start-and-stop-voiceover) · [Set up a QA Activity](#use-a-named-qa-activity) · [Use the MCP tools](#use-local-voiceover-mcp-tools) · [Troubleshoot permissions](#diagnose-applescript-permissions)

## Start and stop VoiceOver

1. Use `voiceover_status` when available to read the running state. Reuse VoiceOver if it is already running. If it is off and the requested run authorizes startup, call `voiceover_start` through the connected local MCP server. The server starts VoiceOver through macOS's bundled `VoiceOverStarter` and tracks the process it started. Confirm VoiceOver is running and the expected test window is still in front.
2. If another MCP connection is starting VoiceOver, wait for startup to settle. If MCP startup is unavailable or blocked, check the running state again before trying the native fallback. Use `Command-F5` or **System Settings → Accessibility → VoiceOver** if the run authorizes startup. For a manual connection, have the person at the test Mac start VoiceOver and confirm the state. Record how it started so cleanup uses the appropriate route.
3. Restore the prior Activity and temporary settings before stopping VoiceOver. If the MCP server started it for the run, call `voiceover_stop` on that same connection. The server verifies the owned process before sending `Command-F5` through System Events, and attempts the same cleanup when its standard input closes or it receives `SIGTERM`. For native startup, use the native controls to stop a session the run started and can still identify. Leave any pre-existing or replaced session running, confirm the resulting state, and report any cleanup that could not be verified.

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

Use the connected VoiceOver MCP tools when available. The server’s Node.js process runs on the Mac and in the logged-in session where the test runs. Use desktop interaction to select the Activity and bring the intended window forward. The MCP keyboard helper sends VoiceOver chords with Control+Option. If the test Mac uses Caps Lock only, use a desktop input tool that can send the configured modifier.

1. Call `voiceover_status` to check VoiceOver and the tool environment. Confirm the exact target app and window. For `voiceover_observe` and `voiceover_act`, use a target with `bundleId` and `windowTitle`, and include `processId` when the app instance has been verified. Use the tool’s exposed schema for the call.
2. Call `voiceover_observe` to establish the target and baseline. For one test action, call `voiceover_act` with the same target and one supported action, such as `vo-next`, `vo-activate`, or `tab`. The server uses the bundled AppleScript helper to send the action and checks the target before delivery and around observation. Read the cursor and phrase observations before sending another command. The phrase is sampled from desktop-wide VoiceOver output and may be stale or unrelated. If an expected navigation changes the title, verify the new window or tab before using it as the next target.
3. For `outcome: observed`, compare the observations with the case’s expected behavior. For `outcome: interrupted` or `outcome: blocked`, read the reason and the available delivery evidence. If delivery is uncertain, re-observe the target and establish a known state before retrying. Use the desktop or AppleScript fallback for the missing input or evidence channel when the case can continue safely. Check its actual permission host if setup is blocked.

## Verify input and output

| What you see | What to check |
| --- | --- |
| Native desktop computer use is unavailable | If the shell runs on the test Mac, have the user bring the target forward if needed and use the [keyboard helper](#deliver-a-key-with-applescript-when-needed). If neither the desktop tool nor the shell can reach the Mac, resume from a local session. |
| `Command-F5` leaves VoiceOver off | Turn it on in **System Settings → Accessibility → VoiceOver** if the run authorizes startup. Verify the switch or use the helper's `status` command. Dismiss any VoiceOver startup dialog. |
| The target responds to ordinary keys but the VoiceOver rotor or cursor does not respond | Confirm the foreground app and check the configured modifier in [VoiceOver Utility](#check-voiceover-utility). If the desktop tool is app-scoped, use the [keyboard helper](#deliver-a-key-with-applescript-when-needed) from the same Mac. Verify one system-wide chord. |
| VoiceOver still speaks items from the previous window | Focus a known item in the target with the keyboard, then press `VO-Shift-Fn-F4` or `VO-Shift-F4` to move the VoiceOver cursor there. Confirm both locations before resuming. |
| VoiceOver output is unavailable | If audible speech or an existing capture channel is unavailable, use [VoiceOver Utility](#check-voiceover-utility) to show captions and capture them with a desktop-wide view. If that is unavailable, use [the phrase helper](#read-voiceover-phrases-with-applescript). |
| An AppleScript helper reports an Automation error (`-1743` or `-1744`), System Events denies assistive access during key delivery (`-1719`), or VoiceOver reports that scripting is disabled | Run the [permission preflight](#diagnose-applescript-permissions). |
| The phrase helper times out or cannot get the last phrase | Check for a pending authorization dialog from VoiceOver Utility. If authorization is blocking the helper, run the [permission preflight](#diagnose-applescript-permissions). Otherwise, check that VoiceOver is on, focus the target, generate a known announcement, and retry `phrase`. If the helper still fails, restart VoiceOver when doing so will avoid interrupting the user. |

## Diagnose AppleScript permissions

Run the [permission preflight](../scripts/preflight-permissions.js) only when an AppleScript permission issue blocks input or evidence collection. Use the same local shell that ran the blocked helper. From the skill directory, run:

```sh
/usr/bin/osascript -l JavaScript scripts/preflight-permissions.js
```

The script reports Accessibility trust and per-app Automation status as JSON without prompting or launching either app. Read the result for the route that failed. For keyboard input, check `accessibilityTrusted` and `systemEvents`. For phrase or cursor sampling, check `voiceOver`.

- If `accessibilityTrusted` is `false` and keyboard delivery is blocked, check **Privacy & Security → Accessibility** for the shell host. The desktop computer-use service can have a separate entry.
- If the relevant Automation result is `-1743` (denied) or `-1744` (consent required), check **Privacy & Security → Automation** for the shell host and the affected app. Use the actual helper's macOS permission prompt if the user needs to grant access.
- If the relevant result is `-600`, the target app is stopped and its Automation status is unknown. Resume diagnosis when that app is running for the test.
- If VoiceOver Automation reports `0` and phrase or cursor sampling is blocked, check **VoiceOver Utility → General → Allow VoiceOver to be controlled with AppleScript**. The preflight checks macOS permissions. The Utility setting and actual helper behavior are verified separately.

After addressing the blocker, verify the actual helper on a predictable item before resuming the test.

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

## Claude Code

If desktop computer use is unavailable in Claude Code, check whether the local session is eligible for its built-in `computer-use` server. Team and Enterprise plans and noninteractive `-p` sessions lack that server. On eligible sessions, enable it through `/mcp` and follow Claude Code's macOS and per-app permission prompts. Browser access may be view-only. [Claude Code computer use](https://code.claude.com/docs/en/computer-use)

For a shell-only run, have the person bring the target forward if needed. Use the [VoiceOver startup procedure](#start-and-stop-voiceover) and the AppleScript helpers below for missing input or evidence. Verify their permissions from inside Claude Code and check the target app and window before sending an input. If the CLI reports that its OAuth session expired and could not refresh, sign in again with `/login` and retry the blocked action.

## Read VoiceOver phrases with AppleScript

Run the helper in a local shell on the test desktop and keep the target in front. If permissions block sampling, follow the [permission preflight](#diagnose-applescript-permissions). VoiceOver Utility may request local authentication when enabling scripting. If access is unavailable or declined, use captions or audible speech if possible.

Run the relevant command from the skill directory or use the script's absolute path.

```sh
/usr/bin/osascript scripts/observe.applescript status
/usr/bin/osascript scripts/observe.applescript phrase
/usr/bin/osascript scripts/observe.applescript cursors
/usr/bin/osascript scripts/observe.applescript watch 8
```

`status` checks whether VoiceOver is running without starting it. `phrase` reads the most recent phrase. `cursors` reads the items at the VoiceOver and keyboard cursors. Use the cursor output as evidence of location. `watch` takes a baseline and samples for the requested interval from 1 to 30 seconds, returning its observations when done. Start the sampler before a single action and make the action while the sampler is active. Use a background shell process if necessary. The sample may miss brief announcements or identical consecutive phrases. Keep baseline and subsequent observations separate. Check the caption panel or audible speech if a phrase stayed the same or if several announcements may have occurred between samples. A last phrase can be a hint or a menu announcement from earlier interaction. Confirm its context before attributing it to the action.

## Deliver a key with AppleScript when needed

If desktop computer use is app-scoped, use [the bundled keyboard helper](../scripts/send-key.applescript) through **System Events**. If permissions block key delivery, follow the [permission preflight](#diagnose-applescript-permissions).

Open the target before invoking this helper. Confirm Control+Option is one of the configured VoiceOver modifiers. Run from the skill directory, or pass the script's absolute path. These examples use Safari's bundle ID and the bundled fixture title.

```sh
/usr/bin/osascript scripts/send-key.applescript frontmost
/usr/bin/osascript scripts/send-key.applescript focus com.apple.Safari
/usr/bin/osascript scripts/send-key.applescript vo-rotor com.apple.Safari "VoiceOver test fixture"
```

Use `focus` only to establish or recover the foreground app. Check the target window visually after focusing. Each input checks that VoiceOver is running and the expected app is in the foreground. You can include a window title on any action where the active window has a stable title. For commands while a menu is open, verify the menu and use the app guard if the window title changes. Send one command and inspect its result before sending the next.

| Action names | Input |
| --- | --- |
| `vo-next`, `vo-previous` | VO-Right, VO-Left |
| `vo-interact`, `vo-stop-interacting` | VO-Shift-Down, VO-Shift-Up |
| `vo-to-keyboard` | Move the VoiceOver cursor to keyboard focus |
| `vo-activate`, `vo-rotor` | VO-Space, VO-U |
| `left`, `right`, `up`, `down`, `return`, `escape` | Menu and rotor navigation |
| `tab`, `shift-tab` | Keyboard focus navigation |
| `type-test-text APP-ID WINDOW-TITLE TEXT` | Enter printable ASCII test data in the focused text field. Confirm its identity first. |
| `close-test-tab APP-ID WINDOW-TITLE` | Close the test's own tab after confirming its title and that the test created it. |

## Resume the test

Return to the target window. Confirm a working input and evidence channel on a predictable item, discard observations from setup, and collect a fresh baseline for the interrupted step. At the end, restore temporary Accessibility or Automation grants in System Settings and the AppleScript setting in VoiceOver Utility, keeping any changes the user explicitly asks to retain.

Apple documents [VoiceOver commands](https://support.apple.com/guide/voiceover/cpvokys01/10/mac/26), [web rotor navigation](https://support.apple.com/guide/voiceover/voiceover-rotor-mchlp2719/10/mac/26), [cursor tracking](https://support.apple.com/guide/voiceover/vo15534/mac), [caption panel settings](https://support.apple.com/guide/voiceover/panels-and-menus-tab-cpvouviscap/mac), [the AppleScript toggle](https://support.apple.com/guide/voiceover/cpvougen/mac), [Automation access](https://support.apple.com/guide/mac-help/mchl108e1718/mac), and [Accessibility access](https://support.apple.com/guide/mac-help/mh43185/mac).
