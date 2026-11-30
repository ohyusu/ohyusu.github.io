import { existsSync, readdirSync, lstatSync } from 'node:fs'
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

let count = 0
function visit(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name)
    const name = relative(dist, path)
    if (entry.name.startsWith('.') || entry.isSymbolicLink()) {
      throw new Error('Unexpected hidden file or symbolic link: ' + name)
    }
    if (entry.isDirectory()) {
      visit(path)
      continue
    }
    if (!entry.isFile() || !extensions.has(extname(entry.name))) {
      throw new Error('Unexpected non-website file: ' + name)
    }
    if (lstatSync(path).size === 0) throw new Error('Empty website asset: ' + name)
    count++
  }
}
for (const name of required) {
  if (!existsSync(join(dist, name))) throw new Error('Missing website entry: ' + name)
}
visit(dist)
console.log('Verified ' + count + ' generated static files and all required entry points')
