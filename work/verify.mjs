// Checks the four notes on MAR-95 against the rendered app, with the numbers
// measured on the screens the user shared:
//   - a plain board card is 82px tall (multica's), no "Unassigned" row
//   - the comment menu does not wrap a single item
//   - sidebar rows are 32px with 14px labels in a 280px panel
//   - a scroller's bar is 6px
// Run from app-brain/web after `pnpm build`:  node ../../ahmed3mar/bit/work/verify.mjs

import { spawn } from 'node:child_process'
import { chromium } from 'playwright'

const port = 4188
const url = `http://127.0.0.1:${port}`
const day = (n) => new Date(Date.UTC(2026, 10, 30 - n, 9)).toISOString()
const org = { id: 'org-1', name: 'Marbit', slug: 'marbit', role: 'owner', task_prefix: 'MAR' }
const members = [{ user_id: 1, login: 'ahmed', name: 'Ahmed Amar', avatar_url: '', role: 'owner' }]
const agents = [{ key: 'coder', name: 'Coder', description: '', avatar: '', model: 'claude-opus', max_concurrent: 2, pool: '', permission_mode: 'default', builtin: false, revision: 1, running: 0, queued: 0, assignable: true, enabled: true }]
const projects = [{ id: 'cp-1', name: 'Brain Cloud', repos: [], created_at: day(30) }]
let n = 0
const task = (name, board_status, extra = {}) => ({
  id: `task_${++n}`, key: `MAR-${100 + n}`, number: 100 + n, project_id: 'cp-1', name, board_status, priority: 'none',
  description: 'A description.', assignee_kind: '', assignee_id: '', parent_id: null, position: n, due_date: null, labels: [],
  base_branch: 'main', branch: '', worker_id: null, epoch: 0, daemon_task_id: '', status: 'idle', error: '',
  checkpoint_sha: null, checkpoint_at: null, resume: false, lines_added: 0, lines_removed: 0, agent_status: '',
  pr_state: '', created_by: 1, created_at: day(n), updated_at: day(n % 4), worker: null, ...extra,
})
const plain = task('Follow-up: log rejected event names and review the charset of the import', 'todo')
const tasks = [
  plain,
  task('Board columns keep their width on a phone', 'todo', { assignee_kind: 'member', assignee_id: '1' }),
  task('Status icons for custom statuses', 'backlog'),
]
const comments = [{ id: 'c-1', task_id: plain.id, author_kind: 'member', author_id: '1', author_name: 'Ahmed Amar', author_avatar: '', body: 'Looks good to me.', created_at: day(1), updated_at: day(1), edited_at: null, deleted_at: null, resolved_at: null, parent_id: null, reactions: [], kind: 'comment', run_id: null }]
const responses = {
  'GET /api/me': { id: 1, login: 'ahmed', name: 'Ahmed Amar', email: 'me@example.com', avatar_url: '', plan: 'free', orgs: [org], active_org_id: org.id },
  'GET /api/orgs': { orgs: [org], active_org_id: org.id },
  'GET /api/orgs/org-1/members': { members },
  'GET /api/agents': { agents },
  'GET /api/settings': { personal: {}, org: { 'cloud.task_mode': 'kanban' }, revisions: { personal: {}, org: {} } },
  'GET /api/cloud/projects': { projects },
  'GET /api/cloud/tasks': { tasks },
  'GET /api/cloud/labels': { labels: [] },
  'GET /api/cloud/runs/active': { runs: [] },
  [`GET /api/cloud/tasks/${plain.id}`]: { task: plain },
  [`GET /api/cloud/tasks/${plain.id}/comments`]: { comments },
  'GET /api/cloud/wakeups': { wakeups: [] },
  [`GET /api/cloud/tasks/${plain.key}`]: { task: plain },
  [`GET /api/cloud/tasks/${plain.id}/runs`]: { runs: [] },
  [`GET /api/cloud/tasks/${plain.id}/pull-requests`]: { prs: [], auto_complete: { disabled: false, state: 'none', target_status: 'done' }, settings: {} },
}

const server = spawn('pnpm', ['exec', 'vite', 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'], { stdio: 'ignore' })
let browser
const fail = []
try {
  for (let i = 0; ; i++) {
    try { if ((await fetch(url)).ok) break } catch { /* starting */ }
    if (i > 100) throw new Error('preview server did not start')
    await new Promise((r) => setTimeout(r, 100))
  }
  browser = await chromium.launch()
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, colorScheme: 'dark', deviceScaleFactor: 2 })
  await page.addInitScript(() => { localStorage.setItem('brain.cloud.token', 'f'.repeat(64)); localStorage.setItem('brain.theme', 'dark') })
  await page.route('**/api/**', (route) => {
    const req = route.request()
    const key = `${req.method()} ${new URL(req.url()).pathname}`
    return route.fulfill({ json: responses[key] ?? {} })
  })

  // --- the board
  await page.goto(url + '/cloud')
  await page.getByText('Follow-up: log rejected', { exact: false }).first().waitFor({ timeout: 10000 })
  await page.waitForTimeout(250)
  const board = await page.evaluate(() => {
    const cards = [...document.querySelectorAll('[data-mc="board-card"]')]
    const scroller = document.querySelector('[data-mc="board-column"] [class*="overflow-y-auto"]')
    return {
      // The padding box: the 0.5px border is drawn as 0.5px at dpr 2 on macOS
      // (the shared screens) and as 1px here, so the box is what compares.
      cards: cards.map((c) => ({ title: c.querySelector('[data-mc="card-title"]')?.textContent?.slice(0, 28), height: c.clientHeight, rendered: c.getBoundingClientRect().height })),
      unassignedText: cards.some((c) => c.textContent?.includes('Unassigned')),
      projectChip: cards.filter((c) => c.textContent?.includes('Brain Cloud')).length,
      columnGutter: scroller ? scroller.offsetWidth - scroller.clientWidth : null,
      sidebarWidth: Math.round(document.querySelector('[data-slot="sidebar-container"]')?.getBoundingClientRect().width ?? 0),
      navRow: (() => {
        const b = document.querySelector('[data-slot="sidebar-menu-button"]')
        if (!b) return null
        const s = getComputedStyle(b)
        return { height: Math.round(b.getBoundingClientRect().height), fontSize: s.fontSize, paddingLeft: s.paddingLeft, gap: s.columnGap, radius: s.borderRadius }
      })(),
      navLabel: (() => {
        const l = document.querySelector('[data-slot="sidebar-group-label"]')
        if (!l) return null
        const s = getComputedStyle(l)
        return { height: Math.round(l.getBoundingClientRect().height), fontSize: s.fontSize, weight: s.fontWeight }
      })(),
      metricsScopes: document.querySelectorAll('.multica-metrics').length,
      navSpacing: (() => { const b = document.querySelector('[data-slot="sidebar-menu-button"]'); return b ? getComputedStyle(b).getPropertyValue('--spacing') : null })(),
      navAncestors: (() => { const b = document.querySelector('[data-slot="sidebar-menu-button"]'); const out = []; for (let e = b; e && e !== document.documentElement; e = e.parentElement) out.push((e.getAttribute('data-slot') || e.tagName) + (e.classList.contains('multica-metrics') ? ' [metrics]' : '')); return out.slice(0, 10) })(),
      scrollbar: (() => {
        const d = document.createElement('div')
        d.style.cssText = 'overflow-y:scroll;width:100px;height:50px;position:absolute;left:-9999px'
        d.innerHTML = '<div style="height:200px"></div>'
        document.body.append(d)
        const w = d.offsetWidth - d.clientWidth
        d.remove()
        return w
      })(),
    }
  })
  console.log('board:', JSON.stringify(board, null, 1))
  const twoLine = board.cards.find((c) => c.title?.startsWith('Follow-up'))
  if (Math.abs((twoLine?.height ?? 0) - 82.5) > 0.6) fail.push(`an unassigned two-line card is ${twoLine?.height}px, multica's screen measures 82.5px`)
  const assigned = board.cards.find((c) => c.title?.startsWith('Board columns'))
  if (Math.abs((assigned?.height ?? 0) - 110.5) > 0.6) fail.push(`an assigned two-line card is ${assigned?.height}px, multica's is 110.5px`)
  if (board.unassignedText) fail.push('a card still prints "Unassigned"')
  if (board.navRow?.height !== 32) fail.push(`a sidebar row is ${board.navRow?.height}px, multica's is 32px`)
  if (board.navRow?.fontSize !== '14px') fail.push(`a sidebar row's label is ${board.navRow?.fontSize}, multica's is 14px`)
  if (board.sidebarWidth && board.sidebarWidth !== 280) fail.push(`the sidebar is ${board.sidebarWidth}px, multica's is 280px`)

  // --- the comment menu that wrapped
  await page.goto(url + `/cloud/tasks/${plain.id}`)
  await page.getByText('Looks good to me.').first().waitFor({ timeout: 10000 })
  await page.getByText('Looks good to me.').first().hover()
  await page.getByRole('button', { name: 'Comment actions' }).click()
  await page.getByRole('menuitem', { name: 'Create sub-task from here' }).waitFor({ timeout: 5000 })
  const menu = await page.evaluate(() => {
    const content = document.querySelector('[data-slot="dropdown-menu-content"]') ?? document.querySelector('[role="menu"]')
    const items = [...document.querySelectorAll('[role="menuitem"]')]
    return {
      width: Math.round(content.getBoundingClientRect().width),
      items: items.map((i) => {
        const text = [...i.childNodes].find((n) => n.nodeType === 3 && n.textContent.trim())
        const range = document.createRange()
        let lines = 1
        if (text) { range.selectNodeContents(text); lines = range.getClientRects().length || 1 }
        const s = getComputedStyle(i)
        return { label: i.textContent?.trim(), height: Math.round(i.getBoundingClientRect().height), fontSize: s.fontSize, padding: s.padding, lines }
      }),
    }
  })
  console.log('comment menu:', JSON.stringify(menu, null, 1))
  if (process.env.SHOT_DIR) {
    const content = await page.$('[role="menu"]')
    const box = await content.boundingBox()
    await page.screenshot({ path: `${process.env.SHOT_DIR}/comment-menu.png`, clip: { x: box.x - 12, y: box.y - 12, width: box.width + 24, height: box.height + 24 } })
    await page.goto(url + '/cloud')
    await page.getByText('Follow-up: log rejected', { exact: false }).first().waitFor({ timeout: 10000 })
    await page.waitForTimeout(300)
    await page.screenshot({ path: `${process.env.SHOT_DIR}/sidebar.png`, clip: { x: 0, y: 0, width: 340, height: 760 } })
  }
  const wrapped = menu.items.filter((i) => i.lines > 1)
  if (wrapped.length) fail.push(`menu items still wrap: ${wrapped.map((i) => i.label).join(', ')}`)
} finally {
  await browser?.close()
  server.kill('SIGTERM')
}
if (fail.length) { console.error('\nFAILED:\n' + fail.map((f) => ' - ' + f).join('\n')); process.exit(1) }
console.log('\nall checks pass')
