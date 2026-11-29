# macOS controls and evidence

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

Use the connected VoiceOver MCP tools when available. The server’s Node.js process runs on the Mac and in the logged-in session where the test runs. Use desktop interaction for VoiceOver startup and shutdown, selecting the Activity, and bringing the intended window forward. The MCP keyboard helper sends VoiceOver chords with Control+Option. If the test Mac uses Caps Lock only, use a desktop input tool that can send the configured modifier.

1. Call `voiceover_status` to check VoiceOver and the tool environment. Confirm the exact target app and window. For `voiceover_observe` and `voiceover_act`, use a target with `bundleId` and `windowTitle`, and include `processId` when the app instance has been verified. Use the tool’s exposed schema for the call.
2. Call `voiceover_observe` to establish the target and baseline. For one test action, call `voiceover_act` with the same target and one supported action, such as `vo-next`, `vo-activate`, or `tab`. The server uses the bundled AppleScript helper to send the action and checks the target before delivery and around observation. Read the cursor and phrase observations before sending another command. The phrase is sampled from desktop-wide VoiceOver output and may be stale or unrelated. If an expected navigation changes the title, verify the new window or tab before using it as the next target.
3. For `outcome: observed`, compare the observations with the case’s expected behavior. For `outcome: interrupted` or `outcome: blocked`, read the reason and the available delivery evidence. If delivery is uncertain, re-observe the target and establish a known state before retrying. Use the desktop or AppleScript fallback for the missing input or evidence channel when the case can continue safely. Check its actual permission host if setup is blocked.

## Start with desktop computer use

In Codex, use native desktop computer use for the target app and VoiceOver Utility. An app-targeted or browser automation keypress might reach the window without reaching VoiceOver. Verify a system chord by observing the VoiceOver cursor move or the VoiceOver rotor open. Use ordinary keyboard commands for browser setup. Once the task starts, drive the target with VoiceOver and keyboard actions appropriate to the control.

- `Command-F5` toggles VoiceOver. Check whether it is currently on before using it. If the desktop tool cannot send that shortcut system-wide, open **System Settings → Accessibility → VoiceOver** and use the switch. Verify the resulting state there or with the `status` command below. A list of app windows may omit VoiceOver even when it is running.
- Open **VoiceOver Utility** through Spotlight, or use `VO-Fn-F8` with VoiceOver on. Depending on function-key settings, `VO-F8` may work. In **Commands**, confirm the modifier and whether Quick Nav is active. `VO` means the configured VoiceOver modifier. Examples below use Control+Option.
- In **Visuals → Panels and Menus**, locate **Show caption panel**. Read it from a desktop screenshot after each action and capture it promptly for transient announcements. A screenshot scoped to the target window may omit the separate caption panel. Use a desktop-wide view, audible speech, or AppleScript sampling if available. Record the actual panel text and whether it was truncated or replaced. Leave speech, verbosity, cursor tracking, and rotor preferences at their starting values unless the test needs a particular setting. The **Web → Web Rotor** options can explain unavailable categories.

| Intent | Input |
| --- | --- |
| Move the VoiceOver cursor | `VO-Right Arrow` or `VO-Left Arrow` |
| Enter or leave an area or group | `VO-Shift-Down Arrow` or `VO-Shift-Up Arrow` |
| Activate the item in the VoiceOver cursor | `VO-Space` |
| Open and use the web rotor | `VO-U`, then Left/Right to change lists, Up/Down to choose, Return or Space to jump. If plain Left/Right moves between entries on your setup, use `VO-Left` or `VO-Right` and confirm the announced list. Escape dismisses it. |
| Move the VoiceOver cursor to keyboard focus during setup | `VO-Shift-Fn-F4` or `VO-Shift-F4` according to function-key settings. |
| Test keyboard focus or a widget's own keyboard handling | `Tab`, `Shift-Tab`, or the widget's documented keys. Check Quick Nav if an arrow key is intercepted. |

For web content, try the rotor's **Window Spots** list when available and select the entry corresponding to the page's content. Verify the entry before pressing Return. Otherwise navigate to the web area with VoiceOver and interact when required. After a rotor jump, check where the VoiceOver cursor actually landed. Rotor category names and contents depend on the app, language, settings, and page.

### Claude Code

Run the skill from a local Claude Code session on the test Mac. The built-in `computer-use` server requires an eligible interactive session. Team and Enterprise plans and noninteractive `-p` sessions lack that server. On eligible sessions, enable it through `/mcp` and follow Claude Code's macOS and per-app permission prompts. Browser access may be view-only. [Claude Code computer use](https://code.claude.com/docs/en/computer-use)

For a shell-only run, have the person open the fixture in a new Safari tab and start VoiceOver if the session lacks macOS desktop access. Use the bundled AppleScript helpers for input and evidence from the shell on the same Mac. Verify their permissions from inside Claude Code and check the target app and window before sending an input. A CLI authentication error can stop the run before the skill executes. If the CLI reports that its OAuth session expired and could not refresh, sign in again with `/login` and retry the preflight.

## Verify input and output

| What you see | What to check |
| --- | --- |
| `Command-F5` leaves VoiceOver off | Turn it on through System Settings and verify the switch or the helper's `status` command. |
| The target responds to ordinary keys but the VoiceOver rotor or cursor does not respond | Verify the modifier in Utility and the actual foreground app. Test one system-wide chord. If the tool targets the app window directly, use the keyboard helper below from the same Mac. |
| VoiceOver still speaks items from the setup window after switching apps | After focusing a known item in the target with the keyboard, move the VoiceOver cursor to keyboard focus. Confirm both locations. Use this to establish a starting position before testing and leave focus behavior undisturbed while measuring a transition. |
| VoiceOver is on and the target screenshot lacks captions | Check **Show caption panel** in Utility and use a desktop-wide capture that includes overlays. If using a desktop recorder, follow its macOS Screen & System Audio Recording setup. If full desktop capture or speech is unavailable, use the phrase helper. |
| macOS denies an Apple event | Check **Privacy & Security → Automation** for the app hosting the shell and the specific target. Check the Utility toggle when reading VoiceOver phrases. Use a permission prompt presented by macOS when authorization is needed. |
| System Events reports `-1719` or “not allowed assistive access” | Check **Privacy & Security → Accessibility** for the shell's host app. The desktop computer-use service and the app hosting the shell may be separate entries. Verify the route again from the actual test shell after any approved change. |
| The phrase helper times out or cannot get the last phrase | Check for a pending macOS authorization dialog from VoiceOver Utility. After it clears, verify scripting and Automation are on. If the helper still fails, restart VoiceOver when doing so will avoid interrupting the user. Focus the target, generate a known announcement, and retry `phrase`. |

## Read VoiceOver phrases with AppleScript

Use this only on the same Mac and desktop as the test. Run the helper via a local shell that does not steal foreground focus. Keep the target in front and verify the frontmost window if a permission dialog appears.

1. In **VoiceOver Utility → General**, enable **Allow VoiceOver to be controlled with AppleScript** if needed and allowed in the test session. Keep a record of the original setting. Utility may request local authentication separately from the privacy permissions in System Settings. Verify that the checkbox is on after the prompt clears.
2. macOS may ask to allow the invoking app to automate VoiceOver. Use the supported OS permission prompt or **System Settings → Privacy & Security → Automation** for the actual runner. Have the user handle a permission prompt that requires their approval. If permission is unavailable or declined, continue with captions or audible speech if possible. The read-only helper has no `System Events` dependency.
3. From the skill directory, run one of these commands. Use an absolute path to the script if the shell has a different working directory.

```sh
/usr/bin/osascript scripts/observe.applescript status
/usr/bin/osascript scripts/observe.applescript phrase
/usr/bin/osascript scripts/observe.applescript cursors
/usr/bin/osascript scripts/observe.applescript watch 8
```

`status` checks whether VoiceOver is running without starting it. `phrase` reads the most recent phrase. `cursors` reads the items at the VoiceOver and keyboard cursors. Use the cursor output as evidence of location. `watch` takes a baseline and samples for the requested interval from 1 to 30 seconds, returning its observations when done. Start the sampler before a single action and make the action while the sampler is active. Use a background shell process if necessary. The sample may miss brief announcements or identical consecutive phrases. Keep baseline and subsequent observations separate. Check the caption panel or audible speech if a phrase stayed the same or if several announcements may have occurred between samples. A last phrase can be a hint or a menu announcement from earlier interaction. Confirm its context before attributing it to the action.

## Deliver a key with AppleScript when needed

If desktop computer use is app-scoped, use [the bundled keyboard helper](../scripts/send-key.applescript) through **System Events**. In **System Settings → Privacy & Security → Accessibility**, confirm the shell host is authorized to post keys. In **Automation**, allow that host to control **System Events** if macOS requests it. A person may need to authorize these changes in macOS. Keep a record of original permissions so they can be restored.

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

Discard setup observations produced by focusing Utility, granting a permission, or bringing the target forward. Recheck the target and collect a new baseline. Use System Settings to restore temporary Accessibility or Automation grants and VoiceOver Utility to restore its AppleScript setting. Keep changes the user explicitly asks to retain.

Apple documents [VoiceOver commands](https://support.apple.com/guide/voiceover/cpvokys01/10/mac/26), [web rotor navigation](https://support.apple.com/guide/voiceover/voiceover-rotor-mchlp2719/10/mac/26), [cursor tracking](https://support.apple.com/guide/voiceover/vo15534/mac), [caption panel settings](https://support.apple.com/guide/voiceover/panels-and-menus-tab-cpvouviscap/mac), [the AppleScript toggle](https://support.apple.com/guide/voiceover/cpvougen/mac), [Automation access](https://support.apple.com/guide/mac-help/mchl108e1718/mac), and [Accessibility access](https://support.apple.com/guide/mac-help/mh43185/mac).
