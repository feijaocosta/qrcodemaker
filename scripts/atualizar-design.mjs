// Copia do pacote @kingdomapps/design só o que este app usa.
import { cpSync, rmSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
const de = new URL('../node_modules/@kingdomapps/design/', import.meta.url)
const para = new URL('../vendor/ka/', import.meta.url)
rmSync(para, { recursive: true, force: true })
mkdirSync(para, { recursive: true })
for (const f of ['ka.css', 'ka.js', 'analytics.js', 'interface.svg', 'fontes', 'icones/fundo/qrcode.svg', 'icones/escuro/qrcode.svg']) {
  cpSync(new URL('dist/' + f, de), new URL(f, para), { recursive: true })
}
const { version } = JSON.parse(readFileSync(new URL('package.json', de), 'utf8'))
writeFileSync(new URL('VERSAO', para), version + '\n')
console.log('design', version)
