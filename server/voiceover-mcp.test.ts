/// <reference lib="es2024.promise" />

import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { createInterface } from 'node:readline'
import { setImmediate, setTimeout } from 'node:timers/promises'
import { fileURLToPath } from 'node:url'
import { test } from 'node:test'
import { createVoiceOverTools } from './voiceover-tools.ts'

const target = { bundleId: 'com.apple.Safari', windowTitle: 'VoiceOver QA' }
const action = { target, action: 'vo-next', observationMs: 100 } as const
const options = { signal: new AbortController().signal }
const before = { phrase: 'Before the action\nHeading', voiceOverCursor: 'Heading', keyboardCursor: 'Save' }
const after = { phrase: 'Delivery saved', voiceOverCursor: 'Save', keyboardCursor: 'Save' }

type ScriptResult<T> = T | Promise<T>
type VoiceOverSample = typeof before
type MockOptions = {
  checkTarget?: (args: string[]) => ScriptResult<string>
  sample?: () => ScriptResult<VoiceOverSample>
  send?: (args: string[]) => ScriptResult<string>
}

function mockTools({ checkTarget = () => '123', sample = () => before, send = () => '' }: MockOptions = {}) {
  const calls: { script: string; args: string[] }[] = []
  const tools = createVoiceOverTools({
    platform: 'darwin',
    async runScript(script: string, args: string[]) {
      const [operation] = args
      calls.push({ script, args: args.map(String) })
      if (script === 'observe.applescript') {
        if (operation === 'status') return 'on'
        if (operation === 'sample') return JSON.stringify(await sample())
      }
      if (script === 'send-key.applescript') {
        if (operation === 'target') return checkTarget(args)
        if (operation === 'vo-next' || operation === 'type-test-text') return send(args)
      }
      throw new Error(`Unexpected script call: ${script} ${operation}`)
    },
  })
  return { tools, calls }
}

test('act captures the baseline and a new phrase around one PID-guarded key', async () => {
  let sent = false
  const { tools, calls } = mockTools({
    sample: () => sent ? after : before,
    send: () => { sent = true; return ''; },
  })

  const result = await tools.voiceover_act.run(action, options)

  assert.equal(result.outcome, 'observed')
  assert.equal(result.actionStatus, 'sent')
  const pressIndex = calls.findIndex(({ args }) => args[0] === 'vo-next')
  assert.deepEqual(calls.filter(({ args }) => args[0] === 'vo-next'), [{
    script: 'send-key.applescript', args: ['vo-next', target.bundleId, target.windowTitle, '123'],
  }])
  assert.ok(calls.slice(0, pressIndex).some(({ args }) => args[0] === 'sample'))
  assert.ok(calls.slice(pressIndex + 1).some(({ args }) => args[0] === 'sample'))
  assert.ok(calls.slice(pressIndex + 1).some(({ args }) => args[0] === 'target' && args[3] === '123'))
  assert.ok('baseline' in result && result.baseline)
  assert.equal(result.baseline.phrase, before.phrase)
  assert.ok('samples' in result && result.samples)
  assert.ok(result.samples.some(({ phrase }) => phrase === after.phrase))
  assert.ok('after' in result && result.after)
  assert.equal(result.after.phrase, after.phrase)
})

test('act can observe a transient phrase before the input helper returns', { timeout: 5000 }, async () => {
  const finishInput = Promise.withResolvers<string>()
  let dispatched = false
  let sawTransientPhrase = false
  const { tools } = mockTools({
    sample: () => {
      if (!dispatched || sawTransientPhrase) return before
      sawTransientPhrase = true
      finishInput.resolve('')
      return after
    },
    send: () => {
      dispatched = true
      return finishInput.promise
    },
  })

  const result = await tools.voiceover_act.run(action, options)

  assert.equal(result.actionStatus, 'sent')
  assert.ok(result.samples?.some(({ phrase }) => phrase === after.phrase))
})

test('an observation completed after the capture window is excluded', async () => {
  let sent = false
  const { tools } = mockTools({
    sample: async () => {
      if (!sent) return before
      await setTimeout(200)
      return after
    },
    send: () => { sent = true; return '' },
  })

  const result = await tools.voiceover_act.run(action, options)

  assert.equal(result.outcome, 'interrupted')
  assert.equal(result.actionStatus, 'sent')
  assert.deepEqual(result.samples, [])
})

test('typing sends test text as a distinct argument before the verified PID', async () => {
  const { tools, calls } = mockTools()
  const text = 'Test "Recipient" $name'

  const result = await tools.voiceover_act.run({ ...action, action: 'type-test-text', text }, options)

  assert.equal(result.actionStatus, 'sent')
  assert.deepEqual(calls.filter(({ args }) => args[0] === 'type-test-text'), [{
    script: 'send-key.applescript', args: ['type-test-text', target.bundleId, target.windowTitle, text, '123'],
  }])
})

test('a target failure blocks an action before dispatch', async () => {
  const { tools, calls } = mockTools({
    checkTarget: () => { throw new Error('Foreground window changed'); },
  })

  const result = await tools.voiceover_act.run(action, options)

  assert.equal(result.outcome, 'blocked')
  assert.equal(result.actionStatus, 'not-sent')
  assert.ok(calls.some(({ args }) => args[0] === 'target'))
  assert.equal(calls.some(({ args }) => args[0] === 'vo-next' || args[0] === 'sample'), false)
})

test('a target rejection inside the input helper establishes that no key was sent', async () => {
  const message = 'Execution error: The foreground window changed. (-27001)'
  const { tools } = mockTools({
    send: () => { throw Object.assign(new Error(message), { stderr: message }); },
  })

  const result = await tools.voiceover_act.run(action, options)

  assert.equal(result.outcome, 'blocked')
  assert.equal(result.actionStatus, 'not-sent')
})

test('failure during key delivery leaves delivery uncertain and sends no retry', async () => {
  const { tools, calls } = mockTools({
    send: () => { throw new Error('System Events stopped responding'); },
  })

  const result = await tools.voiceover_act.run(action, options)

  assert.equal(result.outcome, 'interrupted')
  assert.equal(result.actionStatus, 'unknown')
  assert.equal(calls.filter(({ args }) => args[0] === 'vo-next').length, 1)
})

test('a target change after dispatch interrupts observation and preserves delivery status', async () => {
  let sent = false
  const { tools, calls } = mockTools({
    checkTarget: () => {
      if (sent) throw new Error('Foreground window changed')
      return '123'
    },
    send: () => { sent = true; return ''; },
  })

  const result = await tools.voiceover_act.run(action, options)

  assert.equal(result.outcome, 'interrupted')
  assert.equal(result.actionStatus, 'sent')
  assert.ok('samples' in result)
  assert.deepEqual(result.samples, [])
  assert.equal(calls.filter(({ args }) => args[0] === 'sample').length, 1)
})

test('observe discards a sample if the target changes during its capture', async () => {
  let sampled = false
  const { tools, calls } = mockTools({
    checkTarget: () => {
      if (sampled) throw new Error('Foreground window changed')
      return '123'
    },
    sample: () => {
      sampled = true
      return { ...after, phrase: 'Output from a different window' }
    },
  })

  const result = await tools.voiceover_observe.run({ target }, options)

  const observationIndex = calls.findIndex(({ args }) => args[0] === 'sample')
  assert.ok(observationIndex >= 0)
  assert.ok(calls.slice(observationIndex + 1).some(({ args }) => args[0] === 'target'))
  assert.equal('observation' in result, false)
  assert.equal(JSON.stringify(result).includes('Output from a different window'), false)
})

test('an action cannot reach the desktop while another observation is in progress', { timeout: 5000 }, async () => {
  const entered = Promise.withResolvers<void>()
  const release = Promise.withResolvers<void>()
  const { tools, calls } = mockTools({
    sample: async () => {
      entered.resolve()
      await release.promise
      return before
    },
  })

  const observing = tools.voiceover_observe.run({ target }, options)
  await entered.promise
  const firstCallCount = calls.length
  let concurrentOutcome: string | undefined
  const acting = Promise.resolve(tools.voiceover_act.run(action, options)).then((result) => {
    concurrentOutcome = result.outcome
  })
  try {
    await setImmediate()
    assert.equal(concurrentOutcome, 'blocked')
    assert.equal(calls.length, firstCallCount)
  } finally {
    release.resolve()
    await Promise.all([observing, acting])
  }
})

type RpcResponse = {
  jsonrpc: string
  id?: number
  result?: Record<string, unknown>
  error?: { code: number; message: string }
}

test('stdio MCP supports initialization, tool discovery, and a read-only status call', { timeout: 8000 }, async (t) => {
  const entry = fileURLToPath(new URL('./dist/voiceover-mcp.cjs', import.meta.url))
  const child = spawn(process.execPath, [entry], { stdio: ['pipe', 'pipe', 'pipe'] })
  const lines = createInterface({ input: child.stdout })
  const pending = new Map<number, ReturnType<typeof Promise.withResolvers<RpcResponse>>>()
  let nextId = 0
  let stderr = ''

  function failPending(error: unknown) {
    for (const { reject } of pending.values()) reject(error)
    pending.clear()
  }

  child.stderr.setEncoding('utf8')
  child.stderr.on('data', (chunk) => { stderr = (stderr + chunk).slice(-2000); })
  child.stdin.on('error', failPending)
  child.on('error', failPending)
  child.on('close', (code) => failPending(new Error(`MCP process exited (${code}) ${stderr}`)))
  lines.on('line', (line) => {
    try {
      const message: RpcResponse = JSON.parse(line)
      const id = message.id
      const waiting = id === undefined ? undefined : pending.get(id)
      if (id !== undefined && waiting) {
        pending.delete(id)
        waiting.resolve(message)
      }
    } catch (error) {
      failPending(error)
    }
  })
  t.after(() => { lines.close(); child.stdin.end(); child.kill(); })

  function send(message: { id?: number; method: string; params?: Record<string, unknown> }) {
    child.stdin.write(`${JSON.stringify({ jsonrpc: '2.0', ...message })}\n`)
  }

  async function request(method: string, params: Record<string, unknown> = {}) {
    const id = ++nextId
    const deferred = Promise.withResolvers<RpcResponse>()
    pending.set(id, deferred)
    send({ id, method, params })
    const response = await deferred.promise
    assert.equal(response.jsonrpc, '2.0')
    assert.equal(response.error, undefined)
    assert.ok(response.result)
    return response.result
  }

  const protocolVersion = '2025-11-25'
  const info = await request('initialize', { protocolVersion, capabilities: {}, clientInfo: { name: 'test', version: '1' } })
  assert.equal(info.protocolVersion, protocolVersion)
  send({ method: 'notifications/initialized' })
  assert.deepEqual(await request('ping'), {})

  const { tools } = await request('tools/list')
  assert.ok(Array.isArray(tools))
  assert.deepEqual(tools.map(({ name }) => name).sort(), ['voiceover_act', 'voiceover_observe', 'voiceover_status'])
  for (const tool of tools) assert.equal(tool.inputSchema.type, 'object')

  const result = await request('tools/call', { name: 'voiceover_status', arguments: {} })
  assert.ok(result.structuredContent && typeof result.structuredContent === 'object')
  assert.ok('platform' in result.structuredContent)
  assert.equal(result.structuredContent.platform, process.platform)
  if (process.platform === 'darwin') {
    assert.ok('voiceOverRunning' in result.structuredContent)
    assert.equal(typeof result.structuredContent.voiceOverRunning, 'boolean')
  }
})
