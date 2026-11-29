import { performance } from 'node:perf_hooks'
import { setTimeout as delay } from 'node:timers/promises'
import { z } from 'zod/v4'

const inputScript = 'send-key.applescript'
const observationScript = 'observe.applescript'
const afterLastCharacter = '(?![\\s\\S])'

const actionSchema = z.enum([
  'vo-next', 'vo-previous', 'vo-interact', 'vo-stop-interacting',
  'vo-to-keyboard', 'vo-activate', 'vo-rotor',
  'left', 'right', 'up', 'down', 'return', 'escape', 'tab', 'shift-tab',
  'type-test-text'
])

const targetSchema = z.strictObject({
  bundleId: z.string().max(255).regex(new RegExp(`^[A-Za-z0-9.-]+${afterLastCharacter}`))
    .describe('Bundle identifier of the foreground app, such as com.apple.Safari.'),
  windowTitle: z.string().min(1).max(1024).regex(/^[^\x00]+$/u)
    .describe('Exact, unique title of the intended focused window.'),
  processId: z.number().int().min(1).max(2147483647).optional()
    .describe('Use the process ID from an earlier result to keep the same app instance.')
})

const statusInput = z.strictObject({})
const observeInput = z.strictObject({ target: targetSchema })
const actInput = z.strictObject({
  target: targetSchema,
  action: actionSchema,
  text: z.string().min(1).max(1024).regex(new RegExp(`^[ -~]+${afterLastCharacter}`)).optional()
    .describe('Printable ASCII test data. Required only for type-test-text.'),
  observationMs: z.number().int().min(100).max(5000).optional()
    .describe('Milliseconds to accept samples after the input helper returns. Defaults to 1000.')
})

const sampleSchema = z.object({
  phrase: z.string(),
  voiceOverCursor: z.string(),
  keyboardCursor: z.string()
})

type Target = z.infer<typeof targetSchema>
type VerifiedTarget = Target & { processId: number }
type Observation = z.infer<typeof sampleSchema> & { timeMs: number }
type Options = { signal?: AbortSignal }
export type RunScript = (
  script: typeof inputScript | typeof observationScript,
  args: string[],
  options?: Options
) => Promise<string>

type ObserveResult = {
  outcome: 'observed' | 'blocked'
  message?: string
  target?: VerifiedTarget
  observation?: Observation
}

type ActResult = {
  outcome: 'observed' | 'blocked' | 'interrupted'
  actionStatus: 'not-sent' | 'sent' | 'unknown'
  message?: string
  target?: VerifiedTarget
  action?: z.infer<typeof actionSchema>
  baseline?: Observation
  samples?: Observation[]
  after?: Observation
}

function describeError(error: unknown) {
  const stderr = typeof error === 'object' && error !== null && 'stderr' in error ? error.stderr : undefined
  const reason = typeof stderr === 'string' && stderr.trim() ? stderr : error instanceof Error ? error.message : String(error)
  return reason.trim().replace(/^.*?execution error: /is, '') || 'The macOS helper failed.'
}

function targetArgs({ bundleId, windowTitle, processId }: Target) {
  return processId === undefined ? [bundleId, windowTitle] : [bundleId, windowTitle, String(processId)]
}

export function createVoiceOverTools({ runScript, platform = process.platform }: {
  runScript: RunScript
  platform?: NodeJS.Platform
}) {
  let active = false

  async function withTarget<T>(operation: () => Promise<T>, blocked: (message: string) => T): Promise<T> {
    if (platform !== 'darwin') return blocked('Use an interactive macOS desktop.')
    if (active) return blocked('Another VoiceOver tool is using this desktop.')

    active = true
    try {
      return await operation()
    } finally {
      active = false
    }
  }

  async function checkTarget(target: Target, options?: Options): Promise<VerifiedTarget> {
    const output = await runScript(inputScript, ['target', ...targetArgs(target)], options)
    const processId = Number(output)
    if (!Number.isSafeInteger(processId) || processId < 1) {
      throw new Error('The target check did not return a valid process ID.')
    }
    if (target.processId !== undefined && processId !== target.processId) {
      throw new Error('The foreground app process changed.')
    }
    return { ...target, processId }
  }

  async function sample(target: VerifiedTarget, options?: Options): Promise<Observation> {
    await checkTarget(target, options)
    const output = await runScript(observationScript, ['sample'], options)
    const timeMs = Date.now()
    await checkTarget(target, options)
    return { timeMs, ...sampleSchema.parse(JSON.parse(output)) }
  }

  return {
    voiceover_status: {
      description: 'Check whether VoiceOver is running without starting VoiceOver or inspecting the foreground app.',
      inputSchema: statusInput,
      annotations: { readOnlyHint: true, openWorldHint: false },
      async run(_args: z.infer<typeof statusInput>, options?: Options) {
        if (platform !== 'darwin') return { outcome: 'blocked', platform, message: 'Use an interactive macOS desktop.' }
        try {
          const output = await runScript(observationScript, ['status'], options)
          if (output !== 'on' && output !== 'off') throw new Error('VoiceOver status is unavailable.')
          return { platform, voiceOverRunning: output === 'on' }
        } catch (error) {
          return { outcome: 'blocked', platform, message: describeError(error) }
        }
      }
    },

    voiceover_observe: {
      description: 'Sample the desktop-wide VoiceOver phrase and both cursor texts while the specified test window is foreground. The phrase can predate the observation or come from a system notification.',
      inputSchema: observeInput,
      annotations: { readOnlyHint: true, openWorldHint: false },
      run({ target }: z.infer<typeof observeInput>, options?: Options): Promise<ObserveResult> {
        const blocked = (message: string): ObserveResult => ({ outcome: 'blocked', message })
        return withTarget(async () => {
          try {
            const verifiedTarget = await checkTarget(target, options)
            const observation = await sample(verifiedTarget, options)
            return { outcome: 'observed', target: verifiedTarget, observation }
          } catch (error) {
            return blocked(describeError(error))
          }
        }, blocked)
      }
    },

    voiceover_act: {
      description: 'Send one guarded VoiceOver or keyboard action to the specified foreground test window while sampling phrases and cursors. Verify the current item before activating or typing.',
      inputSchema: actInput,
      annotations: { idempotentHint: false, openWorldHint: true },
      async run({ target, action, text, observationMs = 1000 }: z.infer<typeof actInput>, options?: Options): Promise<ActResult> {
        const blocked = (message: string): ActResult => ({ outcome: 'blocked', actionStatus: 'not-sent', message })
        if ((action === 'type-test-text') !== (text !== undefined)) {
          return blocked('Supply text only for type-test-text.')
        }

        return withTarget(async () => {
          let verifiedTarget: VerifiedTarget
          let baseline: Observation
          try {
            verifiedTarget = await checkTarget(target, options)
            baseline = await sample(verifiedTarget, options)
            options?.signal?.throwIfAborted()
          } catch (error) {
            return blocked(describeError(error))
          }

          const details = { target: verifiedTarget, action, baseline }
          const inputArgs = action === 'type-test-text' && text !== undefined
            ? [action, verifiedTarget.bundleId, verifiedTarget.windowTitle, text, String(verifiedTarget.processId)]
            : [action, ...targetArgs(verifiedTarget)]

          const samples: Observation[] = []
          let deadline = Infinity
          const input = runScript(inputScript, inputArgs, options).then(
            () => { deadline = performance.now() + observationMs },
            (error: unknown) => {
              deadline = -Infinity
              throw error
            }
          )

          const sampling = (async () => {
            while (performance.now() <= deadline) {
              const next = await sample(verifiedTarget, options)
              const remaining = deadline - performance.now()
              if (remaining < 0) break
              const previous = samples.at(-1)
              if (!previous || next.phrase !== previous.phrase ||
                  next.voiceOverCursor !== previous.voiceOverCursor ||
                  next.keyboardCursor !== previous.keyboardCursor) {
                samples.push(next)
              }
              if (remaining === 0) break
              await delay(Math.min(150, remaining), undefined, { signal: options?.signal })
            }
          })()

          // Hold the desktop guard until both routes exit, even after a timeout or cancellation.
          const [sent, captured] = await Promise.allSettled([input, sampling])
          if (sent.status === 'rejected') {
            const message = describeError(sent.reason)
            if (/\(-(27001|1719)\)$/.test(message)) return { ...blocked(message), ...details }
            return { outcome: 'interrupted', ...details, actionStatus: 'unknown', message }
          }

          const evidence = { ...details, actionStatus: 'sent' as const, samples, after: samples.at(-1) }
          if (captured.status === 'rejected') {
            return { outcome: 'interrupted', ...evidence, message: describeError(captured.reason) }
          }
          if (samples.length === 0) {
            return { outcome: 'interrupted', ...evidence, message: 'No guarded sample completed within the capture window.' }
          }
          return { outcome: 'observed', ...evidence }
        }, blocked)
      }
    }
  }
}
