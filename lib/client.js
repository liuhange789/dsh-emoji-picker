// Generated from src/client.js by scripts/build.mjs; do not edit.
;(function () {
  const registry = window.__ModuleLoader__
  if (registry === undefined || typeof registry.load !== 'function') {
    console.error('dsh-emoji-picker: window.__ModuleLoader__ is unavailable')
    return
  }
  registry.load({
    id: 'dsh-emoji-picker',
    factory: function (require) {
      var module = { exports: {} }
      var exports = module.exports
/**
 * Browser half: an emoji chip on the left of the composer. Click it, pick an
 * emoji, it lands in the input at the caret — no round trip to the host.
 */
const React = require('react')

const h = React.createElement

const GROUPS = [
  ['常用', '😀 😄 😂 🤣 😊 😍 🤔 😅 😭 😡 🥳 😴 🤝 👍 👎 👏 🙏 💪 🔥 ⭐ ✅ ❌ ⚠️ 💡 🎉 🚀 💯 👀 🎯 📌 📎 💬 📅 ⏰ ⌛ ☕ 🍺 🎁 🎂 🌹 🌞 🌙 ☔ ❤️ 💔 😱 😇 🤯 🫡 🥲'],
  ['办公', '📄 📃 📑 📊 📈 📉 📋 📁 📂 🗂️ 🔖 📎 🖇️ 📌 📍 📝 ✏️ 🖊️ 🖋️ 📢 📣 📨 📩 📤 📥 📦 📫 📮 🗓️ 📆 ⏱️ ⏲️ 🔒 🔓 🔑 🛠️ ⚙️ 🧾 💼 🧮 📐 📏'],
  ['符号', '✔️ ✔ ✖️ ➕ ➖ ➗ ➰ ➿ ✳️ ✴️ ❇️ ‼️ ⁉️ ❓ ❔ ❕ ❗ 〰️ ©️ ®️ ™️ 🔟 #️⃣ *️⃣ 0️⃣ 1️⃣ 2️⃣ 3️⃣ 4️⃣ 5️⃣ 6️⃣ 7️⃣ 8️⃣ 9️⃣ 🔠 🔡 🔢 🔣'],
]

const chipStyle = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '28px',
  height: '24px',
  borderRadius: '6px',
  border: 'none',
  background: 'transparent',
  color: 'var(--dsw-alias-text-secondary, inherit)',
  fontSize: '14px',
  lineHeight: '1',
  cursor: 'pointer',
  userSelect: 'none',
}

const panelStyle = {
  position: 'absolute',
  bottom: '34px',
  left: '0',
  zIndex: 40,
  width: '320px',
  maxHeight: '260px',
  overflowY: 'auto',
  padding: '8px',
  borderRadius: '10px',
  border: '1px solid var(--dsw-alias-border, rgba(127,127,127,0.25))',
  background: 'var(--dsw-alias-surface-1, Canvas)',
  boxShadow: '0 10px 28px rgba(0,0,0,0.20)',
}

function findComposer() {
  const selectors = ['textarea[data-slot="conversation.input"]', '[data-slot="conversation.input"] textarea', 'textarea', '[contenteditable="true"]']
  for (const selector of selectors) {
    const node = document.querySelector(selector)
    if (node) return node
  }
  return null
}

/** Insert at the caret of a React-controlled textarea, then notify React. */
function insertAtCaret(text) {
  const node = findComposer()
  if (!node) return false
  node.focus()
  if (node.tagName === 'TEXTAREA' || node.tagName === 'INPUT') {
    const proto = node.tagName === 'TEXTAREA' ? window.HTMLTextAreaElement.prototype : window.HTMLInputElement.prototype
    const setter = Object.getOwnPropertyDescriptor(proto, 'value')?.set
    const current = node.value ?? ''
    const start = node.selectionStart ?? current.length
    const end = node.selectionEnd ?? current.length
    const next = `${current.slice(0, start)}${text}${current.slice(end)}`
    if (setter) setter.call(node, next)
    else node.value = next
    node.dispatchEvent(new window.Event('input', { bubbles: true }))
    const caret = start + text.length
    node.setSelectionRange?.(caret, caret)
    return true
  }
  node.textContent = `${node.textContent ?? ''}${text}`
  node.dispatchEvent(new window.InputEvent('input', { bubbles: true, data: text }))
  return true
}

function EmojiPicker() {
  const [open, setOpen] = React.useState(false)
  const [group, setGroup] = React.useState(0)
  const [missed, setMissed] = React.useState('')
  React.useEffect(() => {
    if (!open) return undefined
    const close = (event) => {
      if (event.target instanceof Element && event.target.closest('[data-dsh-emoji-picker]')) return
      setOpen(false)
    }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [open])
  React.useEffect(() => {
    if (!missed) return undefined
    const timer = setTimeout(() => setMissed(''), 2000)
    return () => clearTimeout(timer)
  }, [missed])

  const pick = (char) => {
    const ok = insertAtCaret(char)
    if (!ok) setMissed('输入框未找到')
    setOpen(false)
  }

  const list = GROUPS[group][1].split(' ').filter(Boolean)
  return h('span', { 'data-dsh-emoji-picker': '', style: { position: 'relative', display: 'inline-flex' } },
    h('button', { type: 'button', title: 'Insert emoji (表情)', style: chipStyle, onClick: () => setOpen((v) => !v) }, '🙂'),
    open
      ? h('div', { style: panelStyle },
        h('div', { style: { display: 'flex', gap: '4px', marginBottom: '6px' } },
          GROUPS.map((item, index) => h('button', {
            key: item[0],
            type: 'button',
            onClick: () => setGroup(index),
            style: {
              flex: '1',
              padding: '3px 6px',
              borderRadius: '6px',
              border: 'none',
              cursor: 'pointer',
              fontSize: '11px',
              background: index === group ? 'var(--dsw-alias-surface-3, rgba(127,127,127,0.24))' : 'transparent',
              color: 'inherit',
            },
          }, item[0]))),
        h('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(10, 1fr)', gap: '2px' } },
          list.map((char, index) => h('button', {
            key: `${char}-${index}`,
            type: 'button',
            onClick: () => pick(char),
            style: {
              padding: '4px 0',
              border: 'none',
              borderRadius: '6px',
              background: 'transparent',
              fontSize: '17px',
              lineHeight: '1.2',
              cursor: 'pointer',
            },
          }, char))))
      : null,
    missed ? h('span', {
      style: {
        position: 'absolute',
        bottom: '30px',
        left: '0',
        padding: '3px 6px',
        borderRadius: '6px',
        background: 'rgba(0,0,0,0.75)',
        color: '#fff',
        fontSize: '11px',
        whiteSpace: 'nowrap',
      },
    }, missed) : null)
}

module.exports = {
  name: 'emoji-picker',
  inject: ['slots'],
  internals: { findComposer, insertAtCaret, GROUPS },
  apply(ctx) {
    ctx.slots.inject('conversation.input.left', () => ctx.slots.register({
      name: 'conversation.input.left',
      id: 'emoji-picker',
      order: 20,
      inject: () => ({}),
    }, EmojiPicker))
  },
}

      return module.exports
    },
  })
})()
