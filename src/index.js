import path from 'node:path'
import { createLogger, registerCommand, registerTool, workspacePath } from './kit/host.js'
import { JsonStore } from './kit/store.js'
import { CATEGORIES, RECENT_LIMIT, findEmoji, pushRecent, recentsToEmojis, renderCategories, renderEmojiList, searchEmojis } from './core/emoji.js'

export const name = 'dsh-emoji-picker'
export const inject = ['commands', 'tools']

const RECENT_REL = '.dsh/emoji-picker/recent.json'

async function loadRecents(workspace) {
  const store = new JsonStore(path.join(workspace, RECENT_REL), { recent: [] })
  const data = await store.load()
  if (!Array.isArray(data.recent)) data.recent = []
  return { store, data }
}

export function apply(ctx) {
  const log = createLogger(ctx, name)
  const disposers = []

  disposers.push(
    registerTool(ctx, {
      name: 'emoji_search',
      description:
        'Search the built-in emoji set by English or Chinese keyword (e.g. "smile", "fire", "握手", "周报", "ok"), or by category. Returns emoji characters with English/Chinese names. Categories: smileys, gestures, hearts, animals, food, activity, travel, objects, work, symbols.',
      parameters: {
        type: 'object',
        additionalProperties: false,
        properties: {
          query: { type: 'string', description: 'Keyword(s) in English or Chinese; empty = browse a category' },
          category: { type: 'string', description: 'Optional category id' },
          limit: { type: 'number', description: 'Max results (default 15, max 60)' },
        },
      },
      async execute(args) {
        const items = searchEmojis(args.query ?? '', { category: args.category, limit: args.limit })
        log.info(`emoji_search "${args.query ?? ''}" → ${items.length}`)
        return renderEmojiList(items, args.query || args.category || '')
      },
    }),
  )

  disposers.push(
    registerTool(ctx, {
      name: 'emoji_insert',
      description: 'Pick an emoji by character, English name or Chinese name — returns the character to paste and records it in "recently used" (max 20).',
      parameters: {
        type: 'object',
        additionalProperties: false,
        required: ['emoji'],
        properties: { emoji: { type: 'string', description: 'Emoji character, English name (e.g. "fire") or Chinese name (e.g. "火")' } },
      },
      async execute(args, exec) {
        const found = findEmoji(args.emoji)
        if (!found) return `❌ No emoji matches "${args.emoji}". Use emoji_search to find one.`
        const { store, data } = await loadRecents(workspacePath(exec))
        data.recent = pushRecent(data.recent, found.char)
        await store.save(data)
        return `${found.char}  (${found.name} · ${found.zh}) — added to recent (${data.recent.length}/${RECENT_LIMIT}).`
      },
    }),
  )

  disposers.push(
    registerTool(ctx, {
      name: 'emoji_recent',
      description: 'Show the recently used emojis (max 20), or clear the list with clear=true.',
      parameters: {
        type: 'object',
        additionalProperties: false,
        properties: { clear: { type: 'boolean', description: 'Clear the recent list' } },
      },
      async execute(args, exec) {
        const { store, data } = await loadRecents(workspacePath(exec))
        if (args.clear) {
          data.recent = []
          await store.save(data)
          return 'Recent emojis cleared.'
        }
        if (!data.recent.length) return 'No recent emojis yet. Use emoji_insert or emoji_search.'
        return `Recently used (${data.recent.length}):\n\n${renderEmojiList(recentsToEmojis(data.recent), 'recent')}`
      },
    }),
  )

  disposers.push(
    registerCommand(ctx, {
      name: 'emoji',
      description: 'Emoji Picker: /emoji <keyword> | /emoji :<name> | /emoji list | /emoji categories | /emoji recent',
      input: '<keyword> | :name | list | categories | recent',
      handler: async (raw, invocation) => {
        const inv = typeof raw === 'string' ? invocation ?? {} : raw ?? {}
        const input = String(typeof raw === 'string' ? raw : raw?.rawInput ?? '').trim()
        if (!input || input === 'list') return renderEmojiList(searchEmojis('', { limit: 60 }), 'all')
        if (input === 'categories') return renderCategories()
        if (input === 'recent') {
          const { data } = await loadRecents(workspacePath(inv))
          return data.recent.length ? `Recently used:\n${renderEmojiList(recentsToEmojis(data.recent), 'recent')}` : 'No recent emojis yet.'
        }
        if (input.startsWith(':')) {
          const found = findEmoji(input.slice(1))
          if (!found) throw new Error(`No emoji named "${input.slice(1)}"`)
          const { store, data } = await loadRecents(workspacePath(inv))
          data.recent = pushRecent(data.recent, found.char)
          await store.save(data)
          return `${found.char} ${found.zh}`
        }
        return renderEmojiList(searchEmojis(input, { limit: 15 }), input)
      },
    }),
  )

  return () => {
    for (const dispose of disposers) {
      try {
        dispose?.()
      } catch {
        // best effort
      }
    }
  }
}