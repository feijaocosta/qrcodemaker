// Protege o app quando o design system muda: tudo o que ele usa precisa existir no pacote.
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { URLValidator } from '../js/domain/URLValidator.js'
const ler = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8')
const html = ler('index.html'), css = ler('vendor/ka/ka.css'), proprio = ler('styles/main.css')

test('as classes usadas existem no design system', () => {
  const usadas = new Set([...html.matchAll(/class="([^"]+)"/g)].flatMap(m => m[1].split(/\s+/)).filter(c => /^ka-/.test(c)).concat(['ka-campo-erro', 'ka-girando']))
  for (const c of usadas) assert.ok(new RegExp('\\.' + c + '(?![\\w-])').test(css), c)
})
test('as variáveis usadas existem', () => {
  for (const [, v] of proprio.matchAll(/var\((--ka-[\w-]+)/g)) assert.ok(css.includes(v + ':'), v)
})
test('os arquivos citados existem', () => {
  for (const [, f] of html.matchAll(/(?:src|href)="\.\/([^"#]+)/g)) assert.ok(existsSync(new URL('../' + f, import.meta.url)), f)
})
test('links', () => {
  assert.equal(URLValidator.validate('https://kingdomapps.net').isValid, true)
  for (const ruim of ['', 'exemplo', 'javascript:alert(1)']) assert.equal(URLValidator.validate(ruim).isValid, false)
  assert.equal(URLValidator.sanitize(" https://exemplo.com.br/d'agua "), "https://exemplo.com.br/d'agua")
})
