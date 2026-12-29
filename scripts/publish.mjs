import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { createServer } from 'vite'
import { POEMS } from '../src/data/poems.js'
import { origin, poemPath } from '../src/publication.js'

const template = await readFile('dist/index.html', 'utf8')
if (!template.includes('<!--publication-head-->') || !template.includes('<div id="root"></div>')) {
  throw new Error('The built HTML template is missing the publication head or React root.')
}
const paths = ['/', '/poems/', ...POEMS.map(poemPath)]
const server = await createServer({ server: { middlewareMode: true, hmr: false }, appType: 'custom' })
try {
  const { render } = await server.ssrLoadModule('/src/prerender.jsx')
  for (const path of paths) {
    const { head, body } = render(path)
    const directory = join('dist', path)
    await mkdir(directory, { recursive: true })
    await writeFile(
      join(directory, 'index.html'),
      template
        .replace('<!--publication-head-->', () => head)
        .replace('<div id="root"></div>', () => '<div id="root">' + body + '</div>'),
    )
  }
} finally {
  await server.close()
}

const entries = paths.map((path) => '  <url><loc>' + origin + path + '</loc></url>')
await writeFile(
  'dist/sitemap.xml',
  [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    '</urlset>',
    '',
  ].join('\n'),
)
await writeFile('dist/robots.txt', 'User-agent: *\nAllow: /\n\nSitemap: ' + origin + '/sitemap.xml\n')

// Check both routes into the collection and every typeset line before deployment.
const { default: assert } = await import('node:assert/strict')
const page = (path) => readFile(join('dist', path, 'index.html'), 'utf8')
for (const path of ['/', '/poems/']) {
  const html = await page(path)
  const list = html.match(/<ol[^>]*>(.*?)<\/ol>/s)[1]
  assert.deepEqual(
    [...list.matchAll(/href="([^"]+)"/g)].map((m) => m[1]),
    POEMS.map(poemPath),
  )
}
const escape = (text) =>
  text
    .replaceAll('&', '&amp;')
    .replaceAll("'", '&#x27;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
for (const poem of POEMS) {
  const html = await page(poemPath(poem))
  const expected = poem.body.split(/\r?\n\r?\n/).map((s) => s.split(/\r?\n/).map(escape))
  const actual = [...html.matchAll(/<p>(<span>.*?)<\/p>/gs)].map((m) =>
    [...m[1].matchAll(/<span>(.*?)<\/span>/gs)].map((line) => line[1]),
  )
  assert.deepEqual(actual, expected, poem.title)
  assert.ok(html.includes('id="poem-title">' + escape(poem.title) + '</h1>'))
  assert.ok(html.includes('class="epigraph">' + escape(poem.epigraph) + '</p>'))
  assert.ok(html.includes('rel="canonical" href="' + origin + poemPath(poem) + '"'))
}
console.log('Verified both indexes, 13 poems, titles, epigraphs, lineation and canonical URLs.')
