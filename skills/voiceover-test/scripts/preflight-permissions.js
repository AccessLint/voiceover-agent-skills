ObjC.import('Foundation')
ObjC.import('CoreServices')
ObjC.import('ApplicationServices')

ObjC.bindFunction('AEDeterminePermissionToAutomateTarget', [
  'int', ['void *', 'unsigned int', 'unsigned int', 'bool']
])

const anyEvent = 0x2A2A2A2A // Apple Events wildcard '****'.
const automationResults = {
  0: 'allowed',
  '-1743': 'not permitted',
  '-1744': 'consent required',
  '-600': 'target not running'
}

function automationStatus(bundleID) {
  const target = $.NSAppleEventDescriptor.descriptorWithBundleIdentifier(bundleID)
  const askUserIfNeeded = false
  const status = $.AEDeterminePermissionToAutomateTarget(
    target.aeDesc, anyEvent, anyEvent, askUserIfNeeded
  )
  return { status, result: automationResults[status] || 'unknown' }
}

function run() {
  return JSON.stringify({
    accessibilityTrusted: $.AXIsProcessTrusted(),
    systemEvents: automationStatus('com.apple.systemevents'),
    voiceOver: automationStatus('com.apple.VoiceOver')
  }, null, 2)
}
