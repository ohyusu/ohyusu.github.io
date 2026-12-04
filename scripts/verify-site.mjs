import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { existsSync, readdirSync, lstatSync, readFileSync, writeFileSync } from 'node:fs'
import { join, relative, extname } from 'node:path'
import { fileURLToPath } from 'node:url'

const dist = fileURLToPath(new URL('../dist/', import.meta.url))
const required = [
  'index.html', '404.html', 'projects/index.html', 'posts/index.html',
  'notes/index.html', 'about/index.html', 'rss.xml', 'sitemap-index.xml', 'favicon.svg',
]
const extensions = new Set([
  '.html', '.css', '.js', '.xml', '.svg', '.png', '.jpg', '.jpeg',
  '.webp', '.avif', '.ico', '.txt', '.woff', '.woff2',
])

const files = {}
const digest = path => createHash('sha256').update(readFileSync(path)).digest('hex')
const commit = execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim()
if (process.env.GITHUB_SHA && process.env.GITHUB_SHA !== commit) throw new Error('Unexpected source revision')
if (process.env.GITHUB_SHA && execFileSync('git', ['status', '--porcelain'], { encoding: 'utf8' }).trim()) {
  throw new Error('Publishing requires a clean source checkout')
}

function visit(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name)
    const name = relative(dist, path)
    if (entry.name.startsWith('.') || entry.isSymbolicLink()) {
      throw new Error('Unexpected hidden file or symbolic link: ' + name)
    }
    if (name === 'release.json') {
      if (!entry.isFile()) throw new Error('Invalid release manifest path')
      continue
    }
    if (entry.isDirectory()) {
      visit(path)
      continue
    }
    if (!entry.isFile() || !extensions.has(extname(entry.name))) {
      throw new Error('Unexpected non-website file: ' + name)
    }
    if (lstatSync(path).size === 0) throw new Error('Empty website asset: ' + name)
    files[name.replaceAll('\\', '/')] = digest(path)
  }
}
for (const name of required) {
  if (!existsSync(join(dist, name))) throw new Error('Missing website entry: ' + name)
}
visit(dist)
const manifest = { repository: 'ohyusu/ohyusu.github.io', commit, files: Object.fromEntries(Object.entries(files).sort(([a], [b]) => a.localeCompare(b))) }
writeFileSync(join(dist, 'release.json'), JSON.stringify(manifest, null, 2) + '\n')
console.log('Verified ' + Object.keys(files).length + ' generated static files and wrote release.json')
