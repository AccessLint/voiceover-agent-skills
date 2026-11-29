import { McpServer } from '@modelcontextprotocol/server'
import { serveStdio } from '@modelcontextprotocol/server/stdio'
import { z } from 'zod/v4'
import { createVoiceOverTools } from './voiceover-tools.ts'
import { runScript, startVoiceOver, withStartupLock } from './voiceover-macos.ts'

function result(output: Record<string, unknown>) {
  return { content: [{ type: 'text' as const, text: JSON.stringify(output) }], structuredContent: output }
}

const tools = createVoiceOverTools({ runScript, startVoiceOver })
const { voiceover_status, voiceover_start, voiceover_stop, voiceover_observe, voiceover_act } = tools
const identity = z.string().min(1).max(256)
const codexMetadata = z.object({
  sessionId: identity,
  'x-codex-turn-metadata': z.object({ turn_id: identity })
})

const stdio = serveStdio(() => {
  const server = new McpServer({ name: 'voiceover-testing', version: '0.1.6' }, {
    instructions: 'Use a developer-selected foreground macOS test window. Use voiceover_start for authorized QA and select the VoiceOver QA Activity by default. Restore the prior Activity and temporary settings before calling voiceover_stop on the same connection. Confirm the current VoiceOver item before activating or typing.',
    supportedProtocolVersions: ['2026-07-28', '2025-11-25', '2025-06-18', '2024-11-05']
  })
  server.registerTool('voiceover_status', voiceover_status, async (args, ctx) =>
    result(await voiceover_status.run(args, { signal: ctx.mcpReq.signal })))
  server.registerTool('voiceover_start', voiceover_start, async (args, ctx) => {
    const { signal, _meta } = ctx.mcpReq
    const metadata = codexMetadata.safeParse(_meta)
    const turn = metadata.success ? {
      sessionId: metadata.data.sessionId,
      turnId: metadata.data['x-codex-turn-metadata'].turn_id
    } : undefined
    try {
      return result(await withStartupLock(() => voiceover_start.run(args, { signal, turn }), signal))
    } catch (error) {
      const busy = error instanceof Error && 'code' in error && error.code === 75
      const message = busy ? 'Another VoiceOver MCP connection is starting VoiceOver.' :
        error instanceof Error ? error.message : 'Could not acquire the VoiceOver startup lock.'
      return result({ outcome: 'blocked', message })
    }
  })
  server.registerTool('voiceover_stop', voiceover_stop, async (args, ctx) =>
    result(await voiceover_stop.run(args, { signal: ctx.mcpReq.signal })))
  server.registerTool('voiceover_interrupt_cleanup', {
    description: 'Codex Interrupt hook. Queue cleanup for VoiceOver started by the interrupted turn.',
    inputSchema: z.strictObject({ session_id: identity, turn_id: identity }),
    annotations: { idempotentHint: true, openWorldHint: false }
  }, async ({ session_id, turn_id }) => {
    void tools.interrupt({ sessionId: session_id, turnId: turn_id })?.then(cleanup => {
      if (cleanup.outcome === 'blocked') console.error(`VoiceOver interrupt cleanup was blocked. ${cleanup.message}`)
    })
    return { content: [] }
  })
  server.registerTool('voiceover_observe', voiceover_observe, async (args, ctx) =>
    result(await voiceover_observe.run(args, { signal: ctx.mcpReq.signal })))
  server.registerTool('voiceover_act', voiceover_act, async (args, ctx) =>
    result(await voiceover_act.run(args, { signal: ctx.mcpReq.signal })))

  return server
})

let shutdownTask: Promise<void> | undefined

function shutdown() {
  shutdownTask ??= (async () => {
    try {
      await stdio.close()
    } finally {
      const cleanup = await tools.cleanup()
      if (cleanup.outcome === 'blocked') {
        console.error(`VoiceOver cleanup was blocked. ${cleanup.message}`)
      }
    }
  })().catch(error => {
    console.error('The VoiceOver MCP could not shut down cleanly.', error)
    process.exitCode = 1
  })
}

process.stdin.once('end', shutdown)
process.once('SIGINT', shutdown)
process.once('SIGTERM', shutdown)
