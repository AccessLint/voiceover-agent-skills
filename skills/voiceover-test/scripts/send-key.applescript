on run arguments
    set argumentCount to count of arguments
    if argumentCount is 1 and item 1 of arguments is "frontmost" then
        return my frontmostBundleID()
    end if
    if argumentCount is 2 and item 1 of arguments is "focus" then
        return my focusApp(item 2 of arguments)
    end if
    if argumentCount is 2 or argumentCount is 3 then
        set shortcut to my shortcutFor(item 1 of arguments)
        set expectedWindow to missing value
        if argumentCount is 3 then set expectedWindow to item 3 of arguments
        return my sendKey(shortcut, item 2 of arguments, expectedWindow)
    end if
    error "Usage: osascript send-key.applescript frontmost | focus APP-ID | ACTION APP-ID [WINDOW-TITLE]"
end run

on frontmostBundleID()
    with timeout of 3 seconds
        tell application id "com.apple.systemevents"
            return bundle identifier of first application process whose frontmost is true
        end tell
    end timeout
end frontmostBundleID

on focusApp(expectedBundleID)
    with timeout of 3 seconds
        tell application id "com.apple.systemevents"
            try
                set targetProcess to first application process whose bundle identifier is expectedBundleID
            on error errorText number errorCode
                if errorCode is -1728 then error "Open the target app before focusing it." number errorCode
                error errorText number errorCode
            end try
            set frontmost of targetProcess to true
        end tell
    end timeout
end focusApp

on sendKey(shortcut, expectedBundleID, expectedWindow)
    if not (application id "com.apple.VoiceOver" is running) then
        error "VoiceOver is off. Turn it on before sending test keys."
    end if

    set keyboardCode to item 2 of shortcut
    set heldKeys to item 3 of shortcut
    with timeout of 3 seconds
        tell application id "com.apple.systemevents"
            set activeProcess to first application process whose frontmost is true
            set activeBundleID to bundle identifier of activeProcess
            if activeBundleID is not expectedBundleID then
                error "Expected foreground app " & expectedBundleID & ". Focus it and retry."
            end if
            if expectedWindow is not missing value then
                set focusedWindow to value of attribute "AXFocusedWindow" of activeProcess
                if focusedWindow is missing value then error "The foreground app has no focused window."
                if name of focusedWindow is not expectedWindow then
                    error "The foreground window does not match the intended test window."
                end if
            end if
            try
                key code keyboardCode using heldKeys
            on error errorText number errorCode
                if errorCode is -1719 then
                    error "macOS blocked keyboard delivery. Check Accessibility access for the app hosting this shell." number errorCode
                end if
                error errorText number errorCode
            end try
        end tell
    end timeout
end sendKey

on shortcutFor(actionName)
    using terms from application id "com.apple.systemevents"
        set shortcuts to {¬
            {"vo-next", 124, {control down, option down}}, ¬
            {"vo-previous", 123, {control down, option down}}, ¬
            {"vo-interact", 125, {control down, option down, shift down}}, ¬
            {"vo-stop-interacting", 126, {control down, option down, shift down}}, ¬
            {"vo-to-keyboard", 118, {control down, option down, shift down}}, ¬
            {"vo-activate", 49, {control down, option down}}, ¬
            {"vo-rotor", 32, {control down, option down}}, ¬
            {"left", 123, {}}, {"right", 124, {}}, {"up", 126, {}}, {"down", 125, {}}, ¬
            {"return", 36, {}}, {"escape", 53, {}}, {"tab", 48, {}}, {"shift-tab", 48, {shift down}}}
    end using terms from
    repeat with shortcut in shortcuts
        if item 1 of shortcut is actionName then return contents of shortcut
    end repeat
    error "Unknown action. See the VoiceOver Testing skill for supported actions."
end shortcutFor
