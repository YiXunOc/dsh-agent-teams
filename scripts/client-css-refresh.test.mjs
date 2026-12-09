import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import vm from 'node:vm'
import test from 'node:test'
import { spawn } from 'node:child_process'
import { createServer } from 'node:http'

const bundle = readFileSync(process.env.AGENT_TEAMS_CLIENT ?? new URL('../lib/client.js', import.meta.url), 'utf8')
const blocks = [...bundle.matchAll(/const css(?:\$\d+)? = "(?:\\.|[^"\\])*";[\s\S]*?var (\w+_module_css_default) = (\{[\s\S]*?\});/g)].map(m => ({
  code: m[0], mapName: m[1], map: JSON.parse(m[2]),
  id: /const tagId(?:\$\d+)? = ("[^"\n]+")/.exec(m[0])?.[1],
})).map(b => ({ ...b, id: JSON.parse(b.id) }))
assert.equal(blocks.length, 4, 'test the four actual built CSS modules')

function fixture(id, copies = 1) {
  const tags = []
  const make = () => ({ dataset: {}, textContent: '', remove() { tags.splice(tags.indexOf(this), 1) } })
  for (let i = 0; i < copies; i++) tags.push(Object.assign(make(), { dataset: { pluginCss: id }, textContent: '.Y8YJ_G_chatEntry img {width:22px;height:22px}' }))
  const select = selector => tags.filter(t => selector.includes(JSON.stringify(t.dataset.pluginCss)))
  const document = { querySelector: s => select(s)[0] ?? null, querySelectorAll: select, createElement: make, head: { appendChild: t => tags.push(t) } }
  return { tags, context: vm.createContext({ document }) }
}

for (const b of blocks) {
  test(`${b.id}: replaces old rules, is idempotent and removes duplicate owned tags`, () => {
    const f = fixture(b.id, 2)
    vm.runInContext(`(()=>{${b.code}})()`, f.context)
    assert.equal(f.tags.length, 1, 'keep a single owned style')
    assert.ok(f.tags[0].textContent.includes(Object.values(b.map)[0]))
    assert.ok(!f.tags[0].textContent.includes('Y8YJ_G'))
    const tag = f.tags[0], css = tag.textContent
    vm.runInContext(`(()=>{${b.code}})()`, f.context)
    assert.equal(f.tags.length, 1)
    assert.equal(f.tags[0], tag)
    assert.equal(tag.textContent, css)
  })
  test(`${b.id}: cold load adds the owned style`, () => {
    const f = fixture(b.id, 0)
    vm.runInContext(`(()=>{${b.code}})()`, f.context)
    assert.equal(f.tags.length, 1)
    assert.equal(f.tags[0].dataset.plugin, '@nanmicoder/dsh-agent-teams')
  })
}

test('Chromium: stale CSS is replaced and header/panel image dimensions are restored', { skip: !process.env.AGENT_TEAMS_CHROMIUM }, async () => {
  const byName = name => blocks.find(b => b.id.endsWith(`/${name}.module.css`))
  const card = byName('AgentTeamsCard'), panel = byName('ActivityPanel'), consoleCss = byName('TeamConsole'), workspace = byName('WorkspaceActivity')
  const png = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256"></svg>')
  const image = (id, cls = '') => `<img id="${id}" class="${cls}" src="${png}">`
  const stale = blocks.map(b => `<style data-plugin-css='${b.id}' data-plugin="@nanmicoder/dsh-agent-teams">.Y8YJ_G_chatEntry img{width:22px;height:22px}</style>`).join('')
  const body = `<button class="${card.map.chatEntry}">${image('header')}</button>${image('lead', panel.map.leadAvatar)}${image('member', panel.map.memberArt)}<div class="${consoleCss.map.heading}">${image('console')}</div><div class="${workspace.map.heading}">${image('workspace')}</div>`
  const html = `<!doctype html><head>${stale}</head><body>${body}<script>
    const before=getComputedStyle(document.getElementById('header')).width;
    ${blocks.map(b => `(()=>{${b.code}})();`).join('\n')}
    ${blocks.map(b => `(()=>{${b.code}})();`).join('\n')}
    const dimensions=Object.fromEntries(['header','lead','member','console','workspace'].map(id=>[id,getComputedStyle(document.getElementById(id)).width]));
    const out=document.createElement('pre');out.id='result';out.textContent=JSON.stringify({before,dimensions,tags:document.querySelectorAll('style[data-plugin-css]').length});document.body.appendChild(out);
  </script></body>`
  const server = createServer((_req, res) => { res.setHeader('Content-Type', 'text/html'); res.end(html) })
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  let r
  try {
    r = await new Promise((resolve, reject) => {
      const child = spawn(process.env.AGENT_TEAMS_CHROMIUM, ['--headless','--no-sandbox','--disable-gpu','--disable-background-networking','--no-first-run','--dump-dom',`http://127.0.0.1:${server.address().port}/`])
      let stdout = '', stderr = ''
      child.stdout.on('data', data => { stdout += data })
      child.stderr.on('data', data => { stderr += data })
      const timer = setTimeout(() => child.kill('SIGKILL'), 30000)
      child.once('error', error => { clearTimeout(timer); reject(error) })
      child.once('close', status => { clearTimeout(timer); resolve({ status, stdout, stderr }) })
    })
  } finally { await new Promise(resolve => server.close(resolve)) }
  assert.equal(r.status, 0, r.stderr?.slice(-1000))
  const match = /<pre id="result">([^<]+)<\/pre>/.exec(r.stdout)
  assert.ok(match, r.stdout.slice(-1000))
  const result = JSON.parse(match[1].replaceAll('&quot;', '"').replaceAll('&amp;', '&'))
  assert.equal(result.before, '256px')
  assert.deepEqual(result.dimensions, { header:'22px', lead:'44px', member:'40px', console:'42px', workspace:'32px' })
  assert.equal(result.tags, 4)
  console.log('Chromium computed styles:', JSON.stringify(result))
})
