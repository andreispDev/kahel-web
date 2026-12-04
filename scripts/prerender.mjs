// Puts the server-rendered page into dist/index.html so the HTML has real content before any JS runs.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const dist = path.resolve('dist')
const ssr = path.resolve('dist-ssr', 'entry-server.js')
const { render } = await import(pathToFileURL(ssr).href)

const file = path.join(dist, 'index.html')
const html = fs.readFileSync(file, 'utf8')
if (!html.includes('<!--app-->')) throw new Error('index.html is missing the <!--app--> marker')
fs.writeFileSync(file, html.replace('<!--app-->', render()))
fs.rmSync(path.resolve('dist-ssr'), { recursive: true, force: true })
console.log('prerendered dist/index.html')
