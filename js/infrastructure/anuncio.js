/**
 * Anúncio próprio (Kerux Ads) abaixo da ferramenta.
 *
 * O link que a pessoa digita nunca entra aqui: o Kerux só recebe o site, a
 * posição, o idioma e um código aleatório para não repetir demais o anúncio.
 * Sem anúncio ou sem internet, o espaço continua escondido.
 */
const espaco = document.getElementById('anuncio');

if (espaco) {
    (window.keruxFila = window.keruxFila || []).push(async () => {
        const ads = window.Kerux.init({ site: 'qrcode', chave: 'pk_3217c9b53810b5341b86d439', idioma: 'pt' });
        const alvo = document.createElement('div');
        espaco.appendChild(alvo);
        espaco.hidden = !(await ads.mostrar('faixa', alvo));
    });

    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://kerux.kingdomapps.net/sdk.js';
    document.head.appendChild(script);
}
