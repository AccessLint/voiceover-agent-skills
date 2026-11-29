import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { constants } from 'node:fs'
import { copyFile, lstat, mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { dirname, extname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const repository = fileURLToPath(new URL('../', import.meta.url))
const folder = 'voiceover-testing'
const assets = [
  '.agents/plugins/marketplace.json',
  '.claude-plugin/plugin.json',
  '.codex-plugin/plugin.json',
  '.codex-plugin/mcp.json',
  '.mcp.json',
  'LICENSE',
  'README.md',
  'hooks/codex.json',
  'skills/voiceover-test/SKILL.md',
  'skills/voiceover-test/fixtures/smoke.html',
  'skills/voiceover-test/references/macos.md',
  'skills/voiceover-test/references/smoke-test.md',
  'skills/voiceover-test/references/test-cases.md',
  'skills/voiceover-test/scripts/observe.applescript',
  'skills/voiceover-test/scripts/preflight-permissions.js',
  'skills/voiceover-test/scripts/send-key.applescript',
  'server/dist/voiceover-mcp.cjs',
  'server/dist/THIRD-PARTY-NOTICES.txt',
]

async function readJson(directory, name) {
  return JSON.parse(await readFile(join(directory, name), 'utf8'))
}

async function verifyLauncher(directory, name, pathPrefix) {
  const { mcpServers } = await readJson(directory, name)
  const { type, command, args, cwd } = mcpServers?.voiceover ?? {}
  assert.equal(type, 'stdio', `${name} must use stdio.`)
  assert.equal(command, 'node', `${name} must launch Node.`)
  const entry = args?.[0]
  assert.ok(typeof entry === 'string' && entry.startsWith(pathPrefix), `${name} must resolve inside the plugin.`)
  if (!pathPrefix) assert.equal(cwd, '.', `${name} must launch from the plugin root.`)
  const file = entry.slice(pathPrefix.length)
  assert.ok(file.startsWith('server/dist/') && assets.includes(file), `${name} must reference a bundled server.`)
  return file
}

function instructions(plugin, marketplace) {
  return `VoiceOver Testing

Requirements
An interactive macOS desktop session, Node.js 22 or later, and Codex or Claude
Code.

Install in Codex
Extract this ZIP. Keep the extracted folder because Codex uses it as the local
marketplace source. In Terminal, change to the directory that contains this
INSTALL.txt file, then run these commands.

    codex plugin marketplace add "$PWD"
    codex plugin add ${plugin}@${marketplace.name}

Open a new Codex chat on that Mac and select VoiceOver Testing from
${marketplace.interface.displayName}.
Review the VoiceOver Testing Interrupt hook in Codex Settings > Hooks to enable
cleanup when you stop a test turn.

Try in Claude Code
From the directory containing the downloaded ZIP, run:

    claude --plugin-dir ./voiceover-testing.zip

This loads the plugin for the current session. Invoke /${plugin}:voiceover-test
or ask Claude Code to run the bundled VoiceOver smoke test in Safari.

In either host, follow the macOS permission prompts if they appear.
`
}

const [destination, ...extraArguments] = process.argv.slice(2)
if (!destination || extname(destination).toLowerCase() !== '.zip' || extraArguments.length) {
  console.error('Usage: npm run package:preview -- /absolute/path/voiceover-testing.zip')
  process.exit(1)
}

const output = resolve(destination)
const scratch = await mkdtemp(join(tmpdir(), 'voiceover-package-'))
try {
  const pluginRoot = join(scratch, folder)
  for (const asset of assets) {
    const source = join(repository, asset)
    assert.ok((await lstat(source)).isFile(), `${asset} must be a regular file.`)
    const target = join(pluginRoot, asset)
    await mkdir(dirname(target), { recursive: true })
    await copyFile(source, target)
  }

  const codex = await readJson(pluginRoot, '.codex-plugin/plugin.json')
  const claude = await readJson(pluginRoot, '.claude-plugin/plugin.json')
  const marketplace = await readJson(pluginRoot, '.agents/plugins/marketplace.json')
  const source = marketplace.plugins.find(candidate => candidate.name === codex.name)?.source
  for (const field of ['name', 'version', 'description', 'author', 'repository', 'keywords']) {
    assert.deepEqual(claude[field], codex[field], `The Codex and Claude Code manifests must match for ${field}.`)
  }
  assert.equal(codex.hooks, './hooks/codex.json')
  assert.equal(codex.mcpServers, './.codex-plugin/mcp.json')
  assert.ok(source?.source === 'local' && resolve(pluginRoot, source.path) === pluginRoot,
    'The local marketplace must point to the extracted plugin root.')
  const entry = await verifyLauncher(pluginRoot, '.codex-plugin/mcp.json', '')
  assert.equal(await verifyLauncher(pluginRoot, '.mcp.json', '${CLAUDE_PLUGIN_ROOT}/'), entry,
    'Both MCP manifests must reference the same bundled server.')
  execFileSync(process.execPath, ['--check', join(pluginRoot, entry)], { stdio: 'inherit' })

  await writeFile(join(pluginRoot, 'INSTALL.txt'), instructions(codex.name, marketplace))
  const entries = [...assets, 'INSTALL.txt'].map(name => `${folder}/${name}`)
  const archive = join(scratch, 'voiceover-testing.zip')
  execFileSync('/usr/bin/zip', ['-q', '-X', archive, ...entries], { cwd: scratch, stdio: 'inherit' })
  execFileSync('/usr/bin/unzip', ['-tqq', archive], { stdio: 'inherit' })
  const inventory = execFileSync('/usr/bin/unzip', ['-Z1', archive], { encoding: 'utf8' }).trimEnd().split('\n')
  assert.deepEqual(inventory.sort(), entries.sort(), 'The archive must match the package file list.')

  await copyFile(archive, output, constants.COPYFILE_EXCL)
  console.log(output)
} finally {
  await rm(scratch, { recursive: true, force: true })
}
