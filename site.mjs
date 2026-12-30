// Builds the update site for one public releases repository.
//
// This file is copied into that repository by `node scripts/release.mjs init`
// and runs there in GitHub Actions: `node site.mjs channels _site`. It reads
// each `channels/<name>.json`, downloads the packages it names from the
// repository's own releases, checks their SHA-256 and writes:
//
//   _site/<channel>/latest.json            the feed the app reads
//   _site/<channel>/<version>/<package>    update packages, same origin as the feed
//   _site/index.html                       download links for first installs
//
// The app refuses redirects and packages on another origin, so the feed and
// the packages are served from the same Pages site. Installers for first
// installs stay on the release pages. No dependencies; Node 22 or newer.
import { spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

/// Platforms every release must cover, as the updater names them.
export const PLATFORMS = ['darwin-aarch64', 'darwin-x86_64', 'windows-x86_64']
const NAME = /^[A-Za-z0-9][A-Za-z0-9._-]{0,120}$/

export const plain = (v) =>
  typeof v === 'string' && /^(0|[1-9]\d{0,8})\.(0|[1-9]\d{0,8})\.(0|[1-9]\d{0,8})$/.test(v)
export function compare(a, b) {
  const x = a.split('.').map(Number)
  const y = b.split('.').map(Number)
  for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] < y[i] ? -1 : 1
  return 0
}
function fail(message) {
  throw Error(message)
}

function entry(e, where) {
  if (!e || typeof e !== 'object') fail(`${where}: missing release`)
  if (!plain(e.version)) fail(`${where}: version must be X.Y.Z`)
  if (typeof e.notes !== 'string' || e.notes.length > 8000) fail(`${where}: notes`)
  if (e.words !== undefined) {
    const all = Object.entries(e.words ?? {})
    const line = (l) => typeof l === 'string' && l.trim() && l.length <= 160
    if (!all.length || all.length > 8) fail(`${where}: words`)
    for (const [lang, lines] of all)
      if (!/^[a-z]{2}$/.test(lang) || !Array.isArray(lines) || !lines.length || lines.length > 4 || !lines.every(line))
        fail(`${where}: words for ${lang} must be one to four short lines`)
  }
  if (Number.isNaN(Date.parse(e.pub_date))) fail(`${where}: pub_date`)
  for (const p of PLATFORMS) {
    const x = e.platforms?.[p]
    if (!x || !NAME.test(x.file) || !/^[a-f0-9]{64}$/.test(x.sha256))
      fail(`${where}: ${p} needs a file and its SHA-256`)
    if (typeof x.signature !== 'string' || x.signature.length < 45 || x.signature.length > 4096)
      fail(`${where}: ${p} needs its updater signature`)
  }
  if (Object.keys(e.platforms).some((p) => !PLATFORMS.includes(p))) fail(`${where}: unknown platform`)
}

/// Throws unless the channel state is one the app can be given safely.
export function validate(state) {
  if (!state || typeof state !== 'object') fail('Channel state must be an object')
  if (!/^[a-z]{2,16}$/.test(state.channel)) fail('channel')
  const site = new URL(state.site)
  if (
    site.protocol !== 'https:' ||
    site.username ||
    site.password ||
    site.search ||
    site.hash ||
    state.site.endsWith('/')
  )
    fail('site must be an https address without a trailing slash, query or credentials')
  if (!Number.isInteger(state.keep) || state.keep < 2 || state.keep > 5) fail('keep must be 2 to 5')
  const p = state.policy
  if (!p || !Number.isInteger(p.rollout) || p.rollout < 0 || p.rollout > 100)
    fail('policy.rollout must be a whole number from 0 to 100')
  if (p.minimum !== null && !plain(p.minimum)) fail('policy.minimum must be X.Y.Z or null')
  if (!Array.isArray(state.previous) || !Array.isArray(state.withdrawn)) fail('previous, withdrawn')
  if (!state.withdrawn.every(plain)) fail('withdrawn')
  if (state.current === null) {
    if (state.previous.length || p.minimum) fail('An empty channel has no history or minimum')
    return state
  }
  entry(state.current, 'current')
  if (state.withdrawn.includes(state.current.version)) fail('current is withdrawn')
  if (p.minimum && compare(p.minimum, state.current.version) > 0)
    fail('The minimum cannot be above the version on offer: nobody could reach it')
  if (state.previous.length > state.keep - 1) fail('More previous releases than keep allows')
  let last = state.current.version
  state.previous.forEach((e, i) => {
    entry(e, `previous[${i}]`)
    if (compare(e.version, last) >= 0) fail('previous releases must be older, newest first')
    last = e.version
  })
  return state
}

/// The feed the app reads. Unknown policy keys are refused by the app, so
/// only `minimum` (when set) and `rollout` are written.
export function feed(state) {
  const c = state.current
  return {
    version: c.version,
    notes: c.notes,
    ...(c.words ? { words: c.words } : {}),
    pub_date: c.pub_date,
    platforms: Object.fromEntries(
      PLATFORMS.map((p) => [
        p,
        {
          signature: c.platforms[p].signature,
          url: `${state.site}/${state.channel}/${c.version}/${c.platforms[p].file}`,
        },
      ]),
    ),
    policy: {
      ...(state.policy.minimum ? { minimum: state.policy.minimum } : {}),
      rollout: state.policy.rollout,
    },
  }
}

const E = (t) =>
  String(t).replace(
    /[<>&"']/g,
    (k) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&#39;' })[k],
  )
const labels = {
  'darwin-aarch64': 'Mac (Apple Silicon)',
  'darwin-x86_64': 'Mac (Intel)',
  'windows-x86_64': 'Windows (x64)',
}

/// A plain download page for first installs. No scripts.
export function page(states, repo) {
  const rows = states
    .filter((s) => s.current)
    .map((s) => {
      const c = s.current
      const links = PLATFORMS.map((p) => {
        const i = c.installers?.[p]
        if (!i || !NAME.test(i.file)) return ''
        const href = `https://github.com/${repo}/releases/download/v${c.version}/${encodeURIComponent(i.file)}`
        return `<li><a href="${E(href)}">${labels[p]}</a> <code>${E(i.sha256)}</code></li>`
      }).join('')
      return `<section><h2>${E(s.channel)} · ${E(c.version)}</h2><ul>${links}</ul><pre>${E(c.notes)}</pre></section>`
    })
    .join('')
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Download Vibemon for Mac and Windows</title><style>body{font:15px/1.6 system-ui,sans-serif;max-width:720px;margin:40px auto;padding:0 20px;color:#1d1a14;background:#fffdf8}code{font-size:11px;color:#6b6457;word-break:break-all}pre{white-space:pre-wrap;background:#f5f1e8;padding:12px;border-radius:8px}</style></head><body><h1>Vibemon for Mac and Windows</h1><p>Once it is installed, the app gets its signed updates from this site.</p>${rows || '<p>No version is out yet.</p>'}</body></html>\n`
}

const sha256 = (file) => createHash('sha256').update(readFileSync(file)).digest('hex')

function download(repo, version, files, dir) {
  mkdirSync(dir, { recursive: true })
  const args = ['release', 'download', 'v' + version, '-R', repo, '-D', dir, '--clobber']
  for (const f of files) args.push('-p', f)
  const r = spawnSync('gh', args, { stdio: 'inherit' })
  if (r.status !== 0) fail(`Could not download the packages of ${version}`)
}

export function build(channels, out, repo) {
  if (!/^[A-Za-z0-9-]+\/[A-Za-z0-9._-]+$/.test(repo || '')) fail('GITHUB_REPOSITORY is not set')
  const states = readdirSync(channels)
    .filter((f) => f.endsWith('.json'))
    .sort()
    .map((f) => validate(JSON.parse(readFileSync(join(channels, f), 'utf8'))))
  for (const s of states) {
    if (!s.current) continue
    for (const e of [s.current, ...s.previous]) {
      const dir = join(out, s.channel, e.version)
      const files = PLATFORMS.map((p) => e.platforms[p].file)
      download(repo, e.version, files, dir)
      for (const p of PLATFORMS)
        if (sha256(join(dir, e.platforms[p].file)) !== e.platforms[p].sha256)
          fail(`${e.version} ${p}: the downloaded package does not match its SHA-256`)
    }
    writeFileSync(join(out, s.channel, 'latest.json'), JSON.stringify(feed(s), null, 2) + '\n')
    console.log('FEED', s.channel, s.current.version, JSON.stringify(s.policy))
  }
  mkdirSync(out, { recursive: true })
  writeFileSync(join(out, 'index.html'), page(states, repo))
  writeFileSync(join(out, '.nojekyll'), '')
}

if (process.argv[1]?.endsWith('site.mjs'))
  build(process.argv[2] || 'channels', process.argv[3] || '_site', process.env.GITHUB_REPOSITORY)
