# VoiceOver smoke test

Open [the bundled fixture](../fixtures/smoke.html) in a new foreground Safari tab on the Mac running VoiceOver. Resolve the path relative to the loaded skill and confirm the file exists. Safari may show a file chooser to confirm the local file. Reload before each independent run. The page has no external assets, requests, or persistent data.

If Safari cannot load the installed file, copy the fixture to a temporary directory and serve it on loopback. Run the following from the loaded skill directory in a local shell that can stay running.

```sh
voiceover_fixture_dir=$(mktemp -d -t voiceover-smoke) &&
  cp fixtures/smoke.html "$voiceover_fixture_dir/" &&
  python3 -u -m http.server 0 --bind 127.0.0.1 --directory "$voiceover_fixture_dir"
```

Use the port the server prints and check that `http://127.0.0.1:<port>/smoke.html` returns HTTP 200 before opening it in Safari. Stop the server when the test ends.

1. **Verify the observation channel.** Start VoiceOver and enter Safari's web content. Find the level-one heading **VoiceOver test fixture** through sequential VoiceOver navigation. Capture its words and heading semantics using captions, speech, or the phrase helper. If you cannot observe VoiceOver output, diagnose the setup before proceeding.
2. **Test a rotor jump.** From the web area, open the web rotor, choose **Headings**, and select **Delivery settings**. Record the item in the rotor and the cursor destination. From there, navigate to **Recipient name** and verify the text field and its required state when exposed by the configured verbosity.
3. **Test a live status update.** Focus **Recipient name**, type `Test Recipient`, and move keyboard focus to **Save delivery**. Verify the button is also in the VoiceOver cursor before activating it through VoiceOver. Observe without pressing another key for approximately three seconds after activation. Expect the visible and announced message **Delivery saved for Test Recipient.**, with keyboard focus remaining on the save button. Record both the announcement and focus evidence. A visible status message or an unchanged sample alone leaves the announcement unverified.
4. **Test dialog focus.** Move keyboard focus and the VoiceOver cursor to **Open delivery help** and activate it. Verify keyboard focus starts on **Close help** before trying to read dialog content. If the opening phrase contains only the close button, use the **Headings** rotor to reach **Delivery help** and read the instructions below it. Return to **Close help**, activate it, and check that focus returns to **Open delivery help** before moving again. Record what VoiceOver announces on each transition and note any unexpected cursor movement.

For a shell-only run, use the [AppleScript input and evidence setup](macos.md#claude-code). After confirming both cursors are at **Recipient name**, enter the fixture's sample value from the skill directory with `/usr/bin/osascript scripts/send-key.applescript type-test-text com.apple.Safari "VoiceOver test fixture" "Test Recipient"`. Capture `watch` output across the save and dialog transitions and check `cursors` immediately afterward.

Use [the case format](test-cases.md) for the results. Wording and role order can vary by browser and VoiceOver configuration.
