import { copyFile, mkdir } from 'node:fs/promises'
import { resolve } from 'node:path'

const dist = resolve('dist')
await mkdir(dist, { recursive: true })
await copyFile(resolve(dist, '404', 'index.html'), resolve(dist, '404.html'))
console.log('Created static 404.html fallback.')
