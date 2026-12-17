import { build } from 'esbuild'
import { readFile,writeFile } from 'node:fs/promises'
const result = await build({entryPoints:['src/main.js'],loader:{'.mp3':'base64'},bundle:true,write:false,minify:true,legalComments:'inline',target:'es2020'})
const html = await readFile('src/page.html','utf8')
const license=await readFile('node_modules/three/LICENSE','utf8')
await writeFile('index.html', html.replace('<!--game-->',()=>`<!-- Three.js\n${license} -->\n<script>${result.outputFiles[0].text}</script>`))
