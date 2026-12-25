/* Kingdom Apps: comportamento de janelas, abas e recados. Sem dependências, roda em navegador antigo. */
(function (w, d) {
  var aberta = null, origem = null
  function foco(el) { return [].slice.call(el.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select,textarea,[tabindex="0"]')) }
  function sobe(el, attr) { while (el && el.nodeType === 1) { if (el.hasAttribute(attr)) return el; el = el.parentNode } return null }
  function abrir(id) {
    var j = d.getElementById(id); if (!j) return
    fechar(); origem = d.activeElement; aberta = j; j.hidden = false
    var f = foco(j)[0]; if (f) f.focus()
  }
  function fechar() { if (!aberta) return; aberta.hidden = true; aberta = null; if (origem) origem.focus() }
  function aba(b) {
    var l = sobe(b, 'data-ka-abas'), t = l.querySelectorAll('[role="tab"]')
    for (var i = 0; i < t.length; i++) {
      var s = t[i] === b, p = d.getElementById(t[i].getAttribute('aria-controls'))
      t[i].setAttribute('aria-selected', s ? 'true' : 'false'); t[i].tabIndex = s ? 0 : -1; if (p) p.hidden = !s
    }
  }
  function recado(texto) {
    var r = d.getElementById('ka-recado')
    if (!r) { r = d.createElement('div'); r.id = 'ka-recado'; r.className = 'ka-recado'; r.setAttribute('role', 'status'); d.body.appendChild(r) }
    r.textContent = texto; r.className = 'ka-recado ka-recado-visivel'
    clearTimeout(recado.t); recado.t = setTimeout(function () { r.className = 'ka-recado' }, 5000)
  }
  d.addEventListener('click', function (e) {
    var a = sobe(e.target, 'data-ka-abre'), f = sobe(e.target, 'data-ka-fecha'), r = sobe(e.target, 'data-ka-recado')
    if (a) abrir(a.getAttribute('data-ka-abre')); else if (f || (aberta && e.target === aberta)) fechar()
    if (r) recado(r.getAttribute('data-ka-recado'))
    if (e.target.getAttribute && e.target.getAttribute('role') === 'tab' && sobe(e.target, 'data-ka-abas')) aba(e.target)
  })
  d.addEventListener('keydown', function (e) {
    var k = e.keyCode
    if (aberta && k === 27) return fechar()
    if (aberta && k === 9) {
      var f = foco(aberta), u = f[f.length - 1]
      if (e.shiftKey && d.activeElement === f[0]) { e.preventDefault(); u.focus() } else if (!e.shiftKey && d.activeElement === u) { e.preventDefault(); f[0].focus() }
    }
    if ((k === 37 || k === 39) && e.target.getAttribute('role') === 'tab') {
      var l = sobe(e.target, 'data-ka-abas'); if (!l) return
      var t = [].slice.call(l.querySelectorAll('[role="tab"]')), n = t[(t.indexOf(e.target) + (k === 39 ? 1 : t.length - 1)) % t.length]
      aba(n); n.focus()
    }
  })
  w.ka = { abrir: abrir, fechar: fechar, recado: recado }
})(window, document)
