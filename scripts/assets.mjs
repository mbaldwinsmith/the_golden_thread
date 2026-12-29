import sharp from 'sharp'
import { mkdir, copyFile } from 'node:fs/promises'
import { POEMS } from '../src/data/poems.js'

await mkdir('public/images', { recursive: true })
await copyFile('project/CNAME', 'public/CNAME')
for (const font of ['eb-garamond', 'cormorant-garamond']) {
  const dir = 'node_modules/@fontsource-variable/' + font
  await copyFile(dir + '/LICENSE', 'public/' + font + '-LICENSE.txt')
  for (const style of ['normal', 'italic']) {
    await copyFile(
      dir + '/files/' + font + '-latin-wght-' + style + '.woff2',
      'public/' + font + '-' + style + '.woff2',
    )
  }
}
await sharp('project/images/favicon.png').resize(64).png().toFile('public/images/favicon.png')
for (const p of POEMS) {
  const img = sharp('project/' + p.image)
  await img
    .clone()
    .resize(384, 384)
    .webp({ quality: 86 })
    .toFile('public/images/' + p.id + '.webp')
  await copyFile('project/' + p.image, 'public/' + p.image)
}

// Frame the complete painting in a wide preview, preserving the original art.
for (const p of [...POEMS, { id: 'garden', image: 'images/favicon.png' }]) {
  const art = sharp('project/' + p.image).flatten({ background: '#fffaf0' })
  const centre = await art
    .clone()
    .resize(630, 630, { fit: 'contain', background: '#fffaf0' })
    .png()
    .toBuffer()
  await art
    .resize(1200, 630)
    .blur(40)
    .modulate({ brightness: 0.75 })
    .composite([{ input: centre }])
    .jpeg({ quality: 88 })
    .toFile('public/images/card-' + p.id + '.jpeg')
}
