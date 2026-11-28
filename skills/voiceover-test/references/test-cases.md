# Test cases and evidence

Choose cases tied to the requested journey. Specify the expected user outcome before moving or activating anything.

| Behavior | What to exercise | Evidence to keep |
| --- | --- | --- |
| Reading order and grouping | Traverse the relevant section in both directions. Enter and exit groups where necessary. | Ordered phrases, cursor locations, skipped or repeated content, and any recovery command. |
| Discovery by rotor | Locate a known heading, landmark, link, or form control in the relevant list. Jump to it and continue from there. | Category and item as presented, landing location, and whether the next meaningful control is reachable. |
| Control semantics | Find a meaningful control, verify name, role and applicable state, activate it, then inspect the result. | VoiceOver output before and after activation plus the resulting UI state. |
| Form instructions and errors | Find the label and instructions. Submit invalid test data, find the error and its field, then correct it. | Label, role and required state when material, error text, where focus lands, and whether the user can recover. |
| Dialog and focus | Open the dialog from its trigger, navigate inside, dismiss with the expected keys, then continue the task. | Opening announcement or discoverable context, initial and subsequent focus, and where focus lands on dismissal. |
| Status or live update | Trigger an asynchronous or inline update once. Keep focus stationary and observe through the relevant interval. | Baseline, update timing and announced text, and evidence of whether the cursor or keyboard focus moved. |
| Keyboard versus VoiceOver | Compare sequential VoiceOver navigation with the keyboard path where focus behavior matters. | Command mode used, separate VoiceOver cursor and keyboard focus observations, and any effect of Quick Nav. |

Use one record per case or failure. Quote visible captions or directly captured phrases exactly after redaction. If you paraphrase audible speech, label it as a paraphrase.

```text
Case and status:
App/browser version, macOS, locale and relevant settings:
URL or app screen, starting state, and test data:
Input sequence:
Expected:
Observed and evidence channel:
User impact:
Rerun outcome:
```

Use **passed** when the expected behavior was observed. Use **failed** when the evidence establishes a different outcome. Use **blocked** when setup or missing evidence prevents a verdict. A missing phrase from an incomplete capture warrants another observation pass before assigning failure. When an accessibility tree or DOM check helps explain the result, identify it as diagnostic evidence and keep the original VoiceOver observation.
