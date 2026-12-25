import { mkdir, writeFile, access } from 'node:fs/promises'
import { resolve } from 'node:path'
import sharp from 'sharp'

const directory = resolve('public', 'images')
const source = 'https://lumenixsourcing.com'
const assets = [
  'wordmark-reversed.png',
  'wordmark-master1.png',
  'gallery-port.jpg',
  'gallery-line.jpg',
  'gallery-3pl.jpg',
  'og-image.png',
  'parcelfire-mark-white.png',
]
const localNames = {
  'wordmark-reversed.png': 'lumenix-reversed.png',
  'wordmark-master1.png': 'lumenix-master.png',
}

await mkdir(directory, { recursive: true })

for (const asset of assets) {
  const localName = localNames[asset] || asset
  const destination = resolve(directory, localName)
  try {
    await access(destination)
  } catch {
    const candidates = [`${source}/${asset}`, `${source}/images/${localName}`]
    let downloaded = false
    let lastStatus = 'unknown'
    for (const url of candidates) {
      const response = await fetch(url)
      lastStatus = response.status
      if (!response.ok) continue
      const contentType = response.headers.get('content-type') || ''
      if (!contentType.startsWith('image/')) continue
      await writeFile(destination, Buffer.from(await response.arrayBuffer()))
      console.log(`Fetched ${localName}`)
      downloaded = true
      break
    }
    if (!downloaded) throw new Error(`Unable to fetch ${asset}: HTTP ${lastStatus}`)
  }
}

for (const name of ['gallery-port', 'gallery-line', 'gallery-3pl']) {
  for (const width of [640, 1200]) {
    await sharp(resolve(directory, `${name}.jpg`))
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 82, effort: 6 })
      .toFile(resolve(directory, `${name}-${width}.webp`))
  }
}

for (const name of ['lumenix-reversed', 'lumenix-master']) {
  await sharp(resolve(directory, `${name}.png`))
    .resize({ width: 640 })
    .webp({ quality: 90, effort: 6 })
    .toFile(resolve(directory, `${name}-640.webp`))
}

console.log('Brand and industrial images are ready.')
