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
})
test('o link vai seguro e sem mudar de destino', () => {
  assert.equal(URLValidator.sanitize(" https://exemplo.com.br/d'agua "), 'https://exemplo.com.br/d%27agua')
  assert.equal(URLValidator.sanitize('https://a.com/?q=<b "x">'), 'https://a.com/?q=%3Cb %22x%22%3E')
  assert.equal(URLValidator.destination('https://www.golpe.com/banco.com.br'), 'www.golpe.com')
})
test('recusa links que disfarçam o destino', () => {
  for (const u of ['https://banco.com.br@golpe.com', 'https://banco.com.br:x@golpe.com/a', 'https://@golpe.com', 'https:banco.com.br@golpe.com', 'https://golpe.com\\@banco.com.br']) assert.equal(URLValidator.validate(u).isValid, false, u)
  for (const u of ['https://www.youtube.com/@edificandosp', 'https://a.com/?email=x@y.com', 'https://a.com:8080/x#@y']) assert.equal(URLValidator.validate(u).isValid, true, u)
})

test('o anúncio não recebe o link digitado e a página só fala com o Kerux e o Analytics', () => {
  const anuncio = ler('js/infrastructure/anuncio.js')
  assert.doesNotMatch(anuncio.replace(/\/\*[\s\S]*?\*\//g, ''), /urlInput|resultLink|location/)
  const csp = html.match(/Content-Security-Policy" content="([^"]+)"/)[1]
  const externos = [...csp.matchAll(/https:\/\/[^\s;]+/g)].map(m => m[0])
  assert.deepEqual([...new Set(externos)].sort(), ['https://*.analytics.google.com', 'https://*.google-analytics.com', 'https://kerux-cdn.kingdomapps.net', 'https://kerux.kingdomapps.net', 'https://www.googletagmanager.com'])
})

test('o Analytics nunca recebe o link digitado', () => {
  const eventos = [...ler('js/app.js').matchAll(/this\.contar\(([^;]*)\);/g)].map(m => m[1])
  assert.deepEqual(eventos, ["'qr_criado', { tamanho: size }", "'qr_baixado'"])
})
