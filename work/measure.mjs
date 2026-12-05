// Measures the rendered board against multica's own values. Reuses the mocked
// API from web/scripts/design-shots.mjs by importing nothing: it spawns the
// built preview and reads computed styles.
//
//   node work/measure.mjs            (run from app-brain/web)

import { spawn } from 'node:child_process'
import { chromium } from 'playwright'

const port = 4181
const url = `http://127.0.0.1:${port}`

const day = (n) => new Date(Date.UTC(2026, 10, 30 - n, 9)).toISOString()
const org = { id: 'org-1', name: 'Marbit', slug: 'marbit', role: 'owner', task_prefix: 'MAR' }
const members = [{ user_id: 1, login: 'ahmed', name: 'Ahmed Amar', avatar_url: '', role: 'owner' }]
const agents = [{ key: 'coder', name: 'Coder', description: '', avatar: '', model: 'claude-opus', max_concurrent: 2, pool: '', permission_mode: 'default', builtin: false, revision: 1, running: 1, queued: 0, assignable: true, enabled: true }]
const labels = [{ id: 'l-1', name: 'frontend', color: '#3b82f6' }, { id: 'l-2', name: 'bug', color: '#ef4444' }]
const project = { id: 'cp-1', name: 'Brain Cloud', repos: [], created_at: day(30) }
let n = 0
const task = (name, board_status, priority, extra = {}) => ({
  id: `task_${++n}`, key: `MAR-${100 + n}`, number: 100 + n, project_id: project.id, name, board_status, priority,
  description: '', assignee_kind: '', assignee_id: '', parent_id: null, position: n, due_date: null, labels: [],
  base_branch: 'main', branch: '', worker_id: null, epoch: 0, daemon_task_id: '', status: 'idle', error: '',
  checkpoint_sha: null, checkpoint_at: null, resume: false, lines_added: 0, lines_removed: 0, agent_status: '',
  pr_state: '', created_by: 1, created_at: day(n), updated_at: day(n % 4), worker: null, ...extra,
})
const tasks = [
  task('Port multica tokens into the web client', 'in_progress', 'high', { assignee_kind: 'agent', assignee_id: 'coder', labels: [labels[0], labels[1]], subtasks: { total: 4, done: 1 }, pr_state: 'open' }),
  task('Board columns keep their width on a phone', 'todo', 'medium', { assignee_kind: 'member', assignee_id: '1', labels: [labels[0]] }),
  task('Status icons for custom statuses', 'backlog', 'low', {}),
  task('Review: priority icons match multica', 'in_review', 'medium', {}),
  task('Dark mode page canvas', 'done', 'low', {}),
]
const responses = {
  'GET /api/me': { id: 1, login: 'ahmed', name: 'Ahmed Amar', email: 'me@example.com', avatar_url: '', plan: 'free', orgs: [org], active_org_id: org.id },
  'GET /api/orgs': { orgs: [org], active_org_id: org.id },
  'GET /api/orgs/org-1/members': { members },
  'GET /api/agents': { agents },
  'GET /api/settings': { personal: {}, org: { 'cloud.task_mode': 'kanban' }, revisions: { personal: {}, org: {} } },
  'GET /api/cloud/projects': { projects: [project] },
  'GET /api/cloud/tasks': { tasks },
  'GET /api/cloud/labels': { labels },
  'GET /api/cloud/runs/active': { runs: [] },
}

const server = spawn('pnpm', ['exec', 'vite', 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'], { stdio: 'ignore' })
let browser
try {
  for (let i = 0; ; i++) {
    try { if ((await fetch(url)).ok) break } catch { /* starting */ }
    if (i > 100) throw new Error('preview server did not start')
    await new Promise((r) => setTimeout(r, 100))
  }
  browser = await chromium.launch()
  for (const scheme of ['light', 'dark']) {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, colorScheme: scheme })
    await page.addInitScript((s) => { localStorage.setItem('brain.cloud.token', 'f'.repeat(64)); localStorage.setItem('brain.theme', s) }, scheme)
    await page.route('**/api/**', (route) => {
      const req = route.request()
      const key = `${req.method()} ${new URL(req.url()).pathname}`
      return route.fulfill({ json: responses[key] ?? {} })
    })
    await page.goto(url + '/cloud')
    await page.getByText('Port multica tokens', { exact: false }).first().waitFor({ timeout: 8000 })
    await page.waitForTimeout(300)
    const out = await page.evaluate(() => {
      const pick = (el, props) => {
        const s = getComputedStyle(el)
        return Object.fromEntries(props.map((p) => [p, s.getPropertyValue(p)]))
      }
      const card = document.querySelector('[data-mc="board-card"]')
      const column = document.querySelector('[data-mc="board-column"]')
      const scroller = document.querySelector('[data-board-scroller]')
      const head = column?.querySelector('[data-mc="board-column-heading"]')
      const count = column?.querySelector('[data-mc="board-column-count"]')
      const btn = column?.querySelector('button[aria-label*="Add"]')
      const title = card?.querySelector('[data-mc="card-title"]')
      const ident = card?.querySelector('[data-mc="card-identifier"]')
      const chip = card?.querySelector('[data-slot="label-chip"]')
      const o = {}
      if (scroller) o.scroller = { ...pick(scroller, ['gap', 'padding']), }
      if (column) o.column = { width: column.getBoundingClientRect().width, ...pick(column, ['padding', 'border-radius', 'background-color']) }
      if (head) o.heading = pick(head, ['font-size', 'font-weight', 'line-height'])
      if (count) o.count = pick(count, ['font-size', 'color'])
      if (btn) o.addButton = { size: btn.getBoundingClientRect().width, ...pick(btn, ['border-radius']) }
      if (card) o.card = { width: card.getBoundingClientRect().width, ...pick(card, ['padding', 'border-radius', 'border-width', 'border-color', 'background-color', 'box-shadow']) }
      if (title) o.title = pick(title, ['font-size', 'font-weight', 'line-height'])
      if (ident) o.identifier = pick(ident, ['font-size', 'color'])
      if (chip) o.labelChip = pick(chip, ['font-size', 'font-weight', 'padding', 'border-radius', 'background-color', 'color'])
      const cards = [...document.querySelectorAll('[data-mc="board-card"]')]
      if (cards.length > 1) o.cardGap = cards[1].getBoundingClientRect().top - cards[0].getBoundingClientRect().bottom
      const cols = [...document.querySelectorAll('[data-mc="board-column"]')]
      if (cols.length > 1) {
        o.columnPitch = cols[1].getBoundingClientRect().left - cols[0].getBoundingClientRect().left
        o.columnWashes = cols.map((c) => getComputedStyle(c).backgroundColor)
      }
      return o
    })
    console.log(`\n=== ${scheme} ===`)
    console.log(JSON.stringify(out, null, 1))
    await page.close()
  }
} finally {
  await browser?.close()
  server.kill('SIGTERM')
}
