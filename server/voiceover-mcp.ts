import { spawn } from 'node:child_process'
import { join } from 'node:path'
import { McpServer } from '@modelcontextprotocol/server'
import { serveStdio } from '@modelcontextprotocol/server/stdio'
import { createVoiceOverTools, type RunScript } from './voiceover-tools.ts'

const scripts = join(__dirname, '../../skills/voiceover-test/scripts')
const maxOutput = 256 * 1024

const runScript: RunScript = (script, args, { signal } = {}) => {
  signal?.throwIfAborted()

  return new Promise((resolve, reject) => {
    const child = spawn('/usr/bin/osascript', [join(scripts, script), ...args], {
      stdio: ['ignore', 'pipe', 'pipe'],
      signal
    })
    let stdout = ''
    let stderr = ''
    let failure: Error | undefined

    function terminate(message: string) {
      failure ??= new Error(message)
      child.kill('SIGKILL')
    }

    const timeout = setTimeout(() => terminate('The macOS helper timed out.'), 5000)

    child.stdout.setEncoding('utf8').on('data', (chunk: string) => {
      if (stdout.length + chunk.length <= maxOutput) stdout += chunk
      else terminate('The macOS helper returned too much output.')
    })
    child.stderr.setEncoding('utf8').on('data', (chunk: string) => {
      if (stderr.length + chunk.length <= maxOutput) stderr += chunk
      else terminate('The macOS helper returned too much error output.')
    })

    child.on('error', error => { failure ??= error })
    child.once('close', code => {
      clearTimeout(timeout)
      if (failure) reject(failure)
      else if (code !== 0) reject(Object.assign(new Error('The macOS helper failed.'), { stderr }))
      else resolve(stdout.trim())
    })
  })
}

function result(output: object) {
  return { content: [{ type: 'text' as const, text: JSON.stringify(output) }], structuredContent: { ...output } }
}

serveStdio(() => {
  const server = new McpServer({ name: 'voiceover-testing', version: '0.1.2' }, {
    instructions: 'Use a developer-selected foreground macOS test window. Use the desktop to start VoiceOver and set up Activities. Confirm the current VoiceOver item before activating or typing.',
    supportedProtocolVersions: ['2026-07-28', '2025-11-25', '2025-06-18', '2024-11-05']
  })
  const { voiceover_status, voiceover_observe, voiceover_act } = createVoiceOverTools({ runScript })

  server.registerTool('voiceover_status', voiceover_status, async (args, ctx) =>
    result(await voiceover_status.run(args, { signal: ctx.mcpReq.signal })))
  server.registerTool('voiceover_observe', voiceover_observe, async (args, ctx) =>
    result(await voiceover_observe.run(args, { signal: ctx.mcpReq.signal })))
  server.registerTool('voiceover_act', voiceover_act, async (args, ctx) =>
    result(await voiceover_act.run(args, { signal: ctx.mcpReq.signal })))

  return server
})
