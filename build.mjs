import { build } from 'esbuild'
import { readFile,writeFile } from 'node:fs/promises'
import { createHash } from 'node:crypto'
const result = await build({entryPoints:['src/main.js'],loader:{'.mp3':'base64'},bundle:true,write:false,minify:true,legalComments:'inline',target:'es2020'})
const html = await readFile('src/page.html','utf8')
const license=await readFile('node_modules/three/LICENSE','utf8')
// Shown at the bottom of the game. The short code follows from the content, so
// it changes with every real change and stays the same otherwise.
const {version}=JSON.parse(await readFile('package.json','utf8'))
const code=createHash('sha256').update(html).update(result.outputFiles[0].text).digest('hex').slice(0,6)
const date=new Date().toLocaleDateString('de-DE',{day:'2-digit',month:'2-digit',year:'numeric',timeZone:'Europe/Berlin'})
await writeFile('index.html', html.replace('<!--version-->',`Version ${version} · ${date} · ${code}`).replace('<!--game-->',()=>`<!-- Three.js\n${license} -->\n<script>${result.outputFiles[0].text}</script>`))
