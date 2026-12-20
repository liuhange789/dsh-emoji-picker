# Emoji Picker — find the right emoji by English or Chinese keyword

No config. No API key. Offline. Zero dependencies.

- 150+ emojis in 10 categories: smileys, gestures, hearts, animals, food, activity, travel, objects, work, symbols
- Search in **English or Chinese**: `smile`, `fire`, `握手`, `周报`, `ok`, `庆祝`…
- Insert by emoji character, English name (`fire`) or Chinese name (`火`) — one call returns the character
- Recently used list, max 20, most-recent-first, stored in `<workspace>/.dsh/emoji-picker/recent.json`

DSH ≥ 0.2.0 · any model · works offline

## Install

```bash
dsh plugin --profile web add dsh-emoji-picker
```

Then ask "find an emoji for celebrating" or type:

```text
/emoji 火
/emoji :fire
/emoji categories
/emoji recent
```

## Tools

| Tool | What it does |
| --- | --- |
| `emoji_search` | search by keyword(s) or browse a category (`limit` up to 60) |
| `emoji_insert` | resolve an emoji by character/name/Chinese name and record it as recent |
| `emoji_recent` | list recently used emojis, or `clear: true` to reset |

## Commands

| Command | What it does |
| --- | --- |
| `/emoji <keyword>` · `/emoji :<name>` · `/emoji list` · `/emoji categories` · `/emoji recent` | everything above from the command line |

## Compatibility

- `dsh` >= 0.2.2-rc.5 < 0.3.0, Node >= 20, MIT
- Zero dependencies, no network; dataset is embedded (150+ curated emoji, CJK + English keywords)

## Limits

The dataset is curated, not the full Unicode set: uncommon or newer emojis may be missing. `emoji_insert` returns the character — it does not edit your message for you.

---

If Emoji Picker makes your notes a little brighter, a ⭐ on [github.com/liuhange789/dsh-emoji-picker](https://github.com/liuhange789/dsh-emoji-picker) helps others find it.

[中文说明](./README.zh.md)