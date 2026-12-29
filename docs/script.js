const $ = id => document.getElementById(id)
const root = document.documentElement

$('theme-button').onclick = () => {
  root.dataset.theme = root.dataset.theme === 'night' ? 'day' : 'night'
  try { localStorage.setItem('theme', root.dataset.theme) } catch {}
}

$('menu-button').onclick = () =>
  $('menu-button').setAttribute('aria-expanded', document.body.classList.toggle('menu-open'))

const current = document.querySelector('#menu [aria-current]')
if (current) $('menu').scrollTop = current.offsetTop - $('menu').clientHeight / 2

document.querySelectorAll('.copy').forEach(button => button.onclick = async () => {
  try {
    await navigator.clipboard.writeText(button.nextElementSibling.textContent)
    button.textContent = 'Copied'
  } catch { button.textContent = 'Not copied' }
  setTimeout(() => button.textContent = 'Copy', 1500)
})

// ── section being read ────────────────────────────────────────────
const links = [...document.querySelectorAll('#contents a')]
const sections = links.map(link => $(decodeURIComponent(link.hash.slice(1))))
function follow() {
  if (!links.length) return
  const atEnd = innerHeight + scrollY >= document.body.scrollHeight - 4
  const passed = sections.filter(section => section.getBoundingClientRect().top < 130).length
  const active = atEnd && scrollY > 0 ? links.length - 1 : Math.max(0, passed - 1)
  links.forEach((link, i) => link.classList.toggle('active', i === active))
}
addEventListener('scroll', follow, { passive: true })
follow()

// ── search ────────────────────────────────────────────────────────
const dialog = $('search'), input = dialog.querySelector('input'), results = $('results')
let selected = 0

const open = () => { if (!dialog.open) { dialog.showModal(); input.select(); search() } }
$('search-button').onclick = open
addEventListener('keydown', event => {
  const typing = /INPUT|TEXTAREA/.test(event.target.tagName)
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k' || event.key === '/' && !typing) { event.preventDefault(); open() }
})
dialog.onclick = event => { if (event.target === dialog || event.target.closest('a')) dialog.close() }

function search() {
  const words = input.value.toLowerCase().split(/\s+/).filter(Boolean)
  results.replaceChildren()
  selected = 0
  if (!words.length) return message('Write a command, a setting or an action')

  const found = window.SEARCH.map(entry => {
    const title = entry.title.toLowerCase(), page = entry.page.toLowerCase(), text = entry.text.toLowerCase()
    let score = 0
    for (const word of words) {
      const points = (title.includes(word) && 10) + (page.includes(word) && 4) + (text.includes(word) && 1)
      if (!points) return null
      score += points
    }
    return { entry, score }
  }).filter(Boolean).sort((a, b) => b.score - a.score).slice(0, 12)

  if (!found.length) return message(`Nothing found for "${input.value}"`)
  found.forEach(({ entry }) => {
    const link = document.createElement('a'), title = document.createElement('span'), text = document.createElement('small')
    link.href = entry.url
    mark(title, entry.title === entry.page ? entry.page : `${entry.page} › ${entry.title}`, words)
    const at = entry.text.toLowerCase().indexOf(words[0])
    mark(text, (at > 40 ? '…' : '') + entry.text.slice(Math.max(0, at - 40), at + 120), words)
    link.append(title, text)
    results.append(link)
  })
  select(0)
}

function mark(element, text, words) {
  const pattern = new RegExp(`(${words.map(word => word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi')
  text.split(pattern).forEach((part, i) => {
    if (i % 2 === 0) return element.append(part)
    const bold = document.createElement('b')
    bold.textContent = part
    element.append(bold)
  })
}

function message(text) {
  const line = document.createElement('p')
  line.textContent = text
  results.append(line)
}

function select(i) {
  const all = results.querySelectorAll('a')
  if (!all.length) return
  selected = (i + all.length) % all.length
  all.forEach((link, n) => link.classList.toggle('selected', n === selected))
  all[selected].scrollIntoView({ block: 'nearest' })
}

input.oninput = search
input.onkeydown = event => {
  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') { event.preventDefault(); select(selected + (event.key === 'ArrowDown' ? 1 : -1)) }
  if (event.key === 'Enter') results.querySelectorAll('a')[selected]?.click()
}
