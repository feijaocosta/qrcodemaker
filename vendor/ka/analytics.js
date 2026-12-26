/* Kingdom Apps: Google Analytics 4 com aviso de cookies. Sem dependências, roda em navegador antigo.
   Nada do Google é carregado antes de a pessoa tocar em "Aceitar".
   Uso: <script src="analytics.js" data-app="semear" defer></script>
   Opções na tag: data-app (nome do app nos relatórios), data-ga (outro ID; sem ele, só liga em kingdomapps.net)
   e data-politica (endereço da política de privacidade).
   Um botão com data-ka-cookies abre o aviso de novo. */
(function (w, d) {
  var DOMINIO = 'kingdomapps.net', PADRAO = 'G-NJ030BJ0Z8', NOME = 'ka_cookies', DIAS = 180
  var s = d.currentScript || d.querySelector('script[src*="analytics.js"]')
  function op(n) { return (s && s.getAttribute('data-' + n)) || '' }
  var h = w.location.hostname, nosso = h === DOMINIO || h.slice(-DOMINIO.length - 1) === '.' + DOMINIO
  var local = h === 'localhost' || h === '127.0.0.1'
  var id = op('ga') || (nosso || local ? PADRAO : ''), app = op('app') || h, ligado = false, aviso = null, volta = null
  var politica = op('politica') || 'https://kingdomapps.net/privacidade/'
  var T = {
    pt: ['Cookies', 'Usamos cookies para medir as visitas e melhorar o app. Você escolhe.', 'Política de privacidade', 'Recusar', 'Aceitar'],
    en: ['Cookies', 'We use cookies to measure visits and improve the app. Your choice.', 'Privacy policy', 'Decline', 'Accept'],
    es: ['Cookies', 'Usamos cookies para medir las visitas y mejorar la app. Tú eliges.', 'Política de privacidad', 'Rechazar', 'Aceptar'],
    fr: ['Cookies', 'Nous utilisons des cookies pour mesurer les visites et améliorer l’app. À vous de choisir.', 'Politique de confidentialité', 'Refuser', 'Accepter']
  }

  // A escolha vale para todos os endereços de kingdomapps.net
  function fim(dias) { return '; path=/; SameSite=Lax; max-age=' + dias * 86400 + (nosso ? '; domain=.' + DOMINIO : '') + (w.location.protocol === 'https:' ? '; Secure' : '') }
  function escolha() { var m = d.cookie.match(/(?:^|; )ka_cookies=(sim|nao)/); return m ? m[1] : '' }
  function guardar(v) { d.cookie = NOME + '=' + v + fim(DIAS) }

  // O endereço vai sem os parâmetros, para nunca levar dado de alguém. Só ficam os de campanha.
  function endereco() {
    var p = w.location.search.slice(1).split('&'), u = []
    for (var i = 0; i < p.length; i++) if (/^utm_[a-z]+=/.test(p[i])) u.push(p[i])
    return w.location.protocol + '//' + w.location.host + w.location.pathname + (u.length ? '?' + u.join('&') : '')
  }
  function ligar() {
    w['ga-disable-' + id] = false
    if (ligado) return
    ligado = true
    w.dataLayer = w.dataLayer || []
    if (typeof w.gtag !== 'function') w.gtag = function () { w.dataLayer.push(arguments) }
    w.gtag('js', new Date())
    w.gtag('config', id, { page_location: endereco(), app: app, allow_google_signals: false, allow_ad_personalization_signals: false })
    if (local) return
    var g = d.createElement('script'); g.async = true; g.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id)
    d.head.appendChild(g)
  }
  function desligar() {
    w['ga-disable-' + id] = true
    var c = d.cookie.split('; ')
    for (var i = 0; i < c.length; i++) { var n = c[i].split('=')[0]; if (/^_ga/.test(n)) d.cookie = n + '=' + fim(0) }
  }

  // Estilo pelo próprio script: funciona com regra de segurança que proíbe style no HTML
  function el(tag, estilo, texto) {
    var e = d.createElement(tag), k
    for (k in estilo) e.style.setProperty(k, estilo[k])
    if (texto) e.textContent = texto
    return e
  }
  function botao(texto, valor) {
    var b = el('button', { flex: '1 1 120px', margin: '4px', padding: '12px 16px', 'min-height': '44px', border: '2px solid var(--ka-acao, #4B3C8F)', 'border-radius': '999px', background: 'var(--ka-cartao, #fff)', color: 'var(--ka-acao, #4B3C8F)', font: 'inherit', 'font-weight': '700', cursor: 'pointer' }, texto)
    b.type = 'button'
    b.onclick = function () {
      guardar(valor); fechar()
      if (valor === 'sim') ligar(); else desligar()
    }
    return b
  }
  function fechar() { if (!aviso) return; aviso.parentNode.removeChild(aviso); aviso = null; if (volta && volta.focus) volta.focus(); volta = null }
  function mostrar() {
    if (aviso || !id) return
    var t = T[(d.documentElement.lang || 'pt').slice(0, 2).toLowerCase()] || T.en
    aviso = el('div', { position: 'fixed', left: '12px', right: '12px', bottom: '12px', 'z-index': '2147483000', 'max-width': '520px', margin: '0 auto', padding: '16px', 'box-sizing': 'border-box', 'border-radius': '16px', border: '1px solid var(--ka-linha, #DEDAEA)', background: 'var(--ka-cartao, #fff)', color: 'var(--ka-texto, #16122B)', 'box-shadow': '0 12px 32px rgba(22,18,43,.28)', font: '400 15px/1.45 Inter, system-ui, -apple-system, sans-serif', 'text-align': 'left' })
    aviso.setAttribute('role', 'region'); aviso.setAttribute('aria-label', t[0]); aviso.id = 'ka-cookies'
    var p = el('p', { margin: '0 4px 8px' }, t[1] + ' ')
    var a = el('a', { color: 'var(--ka-acao, #4B3C8F)', 'text-decoration': 'underline' }, t[2]); a.href = politica
    p.appendChild(a); aviso.appendChild(p)
    var l = el('div', { display: 'flex', 'flex-wrap': 'wrap' }); l.appendChild(botao(t[3], 'nao')); l.appendChild(botao(t[4], 'sim'))
    aviso.appendChild(l); d.body.appendChild(aviso)
  }

  w.kaAnalytics = {
    // Conta uma ação. Sem aceite, não faz nada.
    evento: function (nome, dados) { if (ligado && escolha() === 'sim') { dados = dados || {}; dados.app = app; w.gtag('event', nome, dados) } },
    preferencias: mostrar
  }
  d.addEventListener('click', function (e) {
    var x = e.target
    while (x && x.nodeType === 1) {
      if (x.hasAttribute('data-ka-cookies')) { e.preventDefault(); volta = x; mostrar(); if (aviso) aviso.querySelector('button').focus(); return }
      x = x.parentNode
    }
  })
  function iniciar() {
    if (!id) return
    var v = escolha()
    if (v === 'sim') ligar(); else if (!v) mostrar()
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', iniciar); else iniciar()
})(window, document)
