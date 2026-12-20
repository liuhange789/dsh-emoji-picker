import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { apply, inject, name } from '../src/index.js'
import { CATEGORIES, EMOJIS, RECENT_LIMIT, findEmoji, pushRecent, searchEmojis } from '../src/core/emoji.js'

function mockCtx() {
  const tools = new Map()
  const commands = new Map()
  return {
    tools,
    commands,
    ctx: {
      log() {},
      tools: { register: (d) => { tools.set(d.name, d); return () => tools.delete(d.name) } },
      commands: { register: (d) => { commands.set(d.name, d); return () => commands.delete(d.name) } },
    },
  }
}

test('plugin contract: 3 tools + 1 command', () => {
  const { ctx, tools, commands } = mockCtx()
  const dispose = apply(ctx)
  assert.equal(name, 'dsh-emoji-picker')
  assert.deepEqual([...inject].sort(), ['commands', 'tools'])
  assert.deepEqual([...tools.keys()].sort(), ['emoji_insert', 'emoji_recent', 'emoji_search'])
  assert.deepEqual([...commands.keys()], ['emoji'])
  dispose()
  assert.equal(tools.size, 0)
})

test('dataset sanity: every category populated, no duplicate chars, every row has zh + keywords', () => {
  for (const c of CATEGORIES) assert.ok(EMOJIS.some((e) => e.category === c.id), `empty category ${c.id}`)
  assert.equal(new Set(EMOJIS.map((e) => e.char)).size, EMOJIS.length)
  for (const e of EMOJIS) {
    assert.ok(e.zh && e.keywords.length > 0, `incomplete ${e.char}`)
  }
})

test('searchEmojis: english, chinese, category and finding by name', () => {
  assert.equal(searchEmojis('fire')[0].char, '🔥')
  assert.equal(searchEmojis('握手')[0].char, '🤝')
  assert.ok(searchEmojis('火').some((e) => e.char === '🔥'))
  const work = searchEmojis('', { category: 'work', limit: 60 })
  assert.ok(work.length >= 10)
  assert.ok(work.every((e) => e.category === 'work'))
  assert.ok(searchEmojis('ok').some((e) => e.char === '👌'))
  assert.equal(searchEmojis('zzzznotfound').length, 0)
  assert.equal(findEmoji('fire').char, '🔥')
  assert.equal(findEmoji('火').char, '🔥')
  assert.equal(findEmoji('🔥').char, '🔥')
  assert.equal(findEmoji('nope'), null)
  assert.equal(findEmoji(''), null)
})

test('pushRecent dedupes, most-recent-first, capped at 20', () => {
  let list = []
  list = pushRecent(list, '🔥')
  list = pushRecent(list, '👍')
  list = pushRecent(list, '🔥')
  assert.deepEqual(list, ['🔥', '👍'])
  for (let i = 0; i < 40; i += 1) list = pushRecent(list, String(i))
  assert.equal(list.length, RECENT_LIMIT)
})

test('tools + command end to end', async () => {
  const { ctx, tools, commands } = mockCtx()
  apply(ctx)
  const dir = await mkdtemp(path.join(os.tmpdir(), 'emoji-'))
  try {
    const exec = { agent: { workspace: { path: dir } } }
    const res = await tools.get('emoji_search').execute({ query: 'smile', limit: 3 }, exec)
    assert.match(res, /😀/)
    const ins = await tools.get('emoji_insert').execute({ emoji: '火' }, exec)
    assert.match(ins, /added to recent \(1\/20\)/)
    const ins2 = await tools.get('emoji_insert').execute({ emoji: 'nope-nope' }, exec)
    assert.match(ins2, /❌/)
    const recent = await tools.get('emoji_recent').execute({}, exec)
    assert.match(recent, /Recently used \(1\)/)
    const cleared = await tools.get('emoji_recent').execute({ clear: true }, exec)
    assert.match(cleared, /cleared/)
    const cmd = await commands.get('emoji').handler({ rawInput: 'fire', agent: { workspace: { path: dir } } })
    assert.equal(cmd.kind, 'success')
    assert.match(cmd.text, /🔥/)
    const cmd2 = await commands.get('emoji').handler({ rawInput: ':fire', agent: { workspace: { path: dir } } })
    assert.match(cmd2.text, /🔥/)
    const cmd3 = await commands.get('emoji').handler({ rawInput: 'categories' })
    assert.match(cmd3.text, /smileys/)
  } finally {
    await rm(dir, { recursive: true, force: true })
  }
})