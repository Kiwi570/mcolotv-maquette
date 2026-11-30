/* Gabarit commun : head, en-tête, menu, pied de page, barre fixe du téléphone, voile.
   Les conventions data-* sont celles que lisent le socle JavaScript et l'audit (voir le README). */
import { html, brut } from '../../outils/gabarit.mjs';

const navigation = (c) => c.site.navigation.filter((cle) => c.pages[cle] && (c.pages[cle].langues || c.langues).includes(c.l));
/* Lien « Collaborer » : les marques trouvent leur entrée dès l'en-tête (page Contact, sujet partenariat). */
const collaborer = (c, classe = '') => c.lien('contact', { ancre: 'ecrire', params: 'sujet=partenariat', classe, texte: c.t('commun.collaborer') });

function tete(c) {
  const p = c.page, cle = p.cle;
  const titre = c.s(`pages.${cle}.titre`), description = c.s(`pages.${cle}.description`);
  const ici = c.abs(c.url(cle));
  const imagePartage = c.abs(`/assets/partage/${p.partage === false ? 'accueil' : cle}-${c.l}.jpg`);
  const autres = c.alternatives(cle);
  const structure = c.donnees.structure ? JSON.stringify(c.donnees.structure).replace(/</g, '\\u003c') : '';
  return html`<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${titre}</title>
<meta name="description" content="${description}">
<meta name="robots" content="noindex, nofollow">
<link rel="canonical" href="${ici}">
${autres.length > 1 ? autres.map((a) => html`<link rel="alternate" hreflang="${a.l}" href="${c.abs(a.url)}">\n`) : ''}${autres.length > 1 ? html`<link rel="alternate" hreflang="x-default" href="${c.abs(c.alternatives(cle)[0].url)}">` : ''}
<style>${brut(c.critique.css)}</style>
<script>${brut(c.critique.js)}</script>
${(c.site.polices || []).map((f) => html`<link rel="preload" href="${f}" as="font" type="font/woff2" crossorigin>\n`)}<link rel="stylesheet" href="${c.asset('css/socle.css')}">
<link rel="stylesheet" href="${c.asset('css/site.css')}">
<link rel="modulepreload" href="${c.asset('js/site.js')}">
<link rel="modulepreload" href="${c.asset('js/socle/index.js')}">
<script src="/assets/vendor/gsap.min.js" defer></script>
<script src="/assets/vendor/ScrollTrigger.min.js" defer></script>
<script src="/assets/vendor/SplitText.min.js" defer></script>
<script type="module" src="${c.asset('js/site.js')}"></script>
<meta name="theme-color" content="${c.site.couleurs.theme || c.site.couleurs.fond}">
<link rel="icon" href="/assets/images/favicon.png" type="image/png">
<link rel="apple-touch-icon" href="/assets/images/apple-touch-icon.png">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${c.site.nom}">
<meta property="og:locale" content="${c.l === 'fr' ? 'fr_FR' : c.l === 'en' ? 'en_GB' : c.l}">
<meta property="og:title" content="${titre}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${ici}">
<meta property="og:image" content="${imagePartage}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${c.s(`pages.${p.partage === false ? 'accueil' : cle}.partageAlt`)}">
<meta name="twitter:card" content="summary_large_image">
${structure ? html`<script type="application/ld+json">${brut(structure)}</script>` : ''}
</head>`;
}


function entete(c) {
  const sub = c.site.reseaux.youtube + '?sub_confirmation=1';
  return html`<header data-entete>
  <div class="entete-rangee">
    <a class="entete-logo" href="${c.url('accueil')}" data-libelle="${c.libelle('accueil')}" aria-label="${c.s('commun.logoAccueil')}"${c.page.cle === 'accueil' ? brut(' aria-current="page"') : ''}>
      <img src="/assets/images/logo-240.webp" srcset="/assets/images/logo-240.webp 240w, /assets/images/logo-480.webp 480w" sizes="140px" alt="" width="140" height="40">
    </a>
    <nav data-nav aria-label="${c.s('commun.navigation')}">
      <ul>${navigation(c).filter((k) => k !== 'accueil').map((k) => html`<li>${c.lien(k)}</li>`)}<li>${collaborer(c)}</li></ul>
    </nav>
    <div class="entete-actions">
      <a class="bouton bouton--rec" href="${sub}" target="_blank" rel="noopener"><span class="rec-point" aria-hidden="true"></span>${c.t('commun.sabonner')}</a>
      <button type="button" data-menu-bouton aria-controls="menu" aria-expanded="false" data-libelle-ouvrir="${c.s('commun.menu')}" data-libelle-fermer="${c.s('commun.fermer')}"><span data-libelle-bouton>${c.t('commun.menu')}</span></button>
      <a class="menu-sansjs" href="#menu" data-menu-lien>${c.t('commun.menu')}</a>
    </div>
  </div>
</header>
<script>/* Avant le premier affichage : rangées de la navigation (même règle que ajusterNav dans assets/js/socle/entete.js)
   et hauteur réelle de l'en-tête, pour que rien ne saute quand le JavaScript du site prend la main. */
(function () {
  var h = document.documentElement, u = document.querySelector('[data-nav] ul'), e = document.querySelector('[data-entete]');
  if (u) {
    var deborde = function () { return u.scrollWidth > u.clientWidth + 1; }, c = deborde();
    if (c && window.matchMedia('(min-width: 900px)').matches) {
      h.classList.add('nav-deux-rangees'); c = deborde();
      if (c) { h.classList.add('nav-deux-lignes'); var a = u.querySelector('a'); c = !a || u.getBoundingClientRect().height > a.getBoundingClientRect().height * 2.5; }
      if (c) h.classList.remove('nav-deux-rangees', 'nav-deux-lignes');
    }
    if (c) h.classList.add('nav-compacte');
  }
  if (e) h.style.setProperty('--entete-h', Math.round(e.getBoundingClientRect().height) + 'px');
})();</script>
<span id="menu-ferme" aria-hidden="true"></span>
<div id="menu" data-menu role="dialog" aria-modal="true" aria-label="${c.s('commun.menu')}">
  <p class="menu-sansjs-fermer"><a href="#menu-ferme">${c.t('commun.fermer')}</a></p>
  <ul>${navigation(c).map((k, i) => html`<li style="--i:${i}">${c.lien(k, { classe: 'menu-lien' })}</li>`)}<li style="--i:${navigation(c).length}">${collaborer(c, 'menu-lien')}</li></ul>
  <p class="menu-actions"><a class="bouton" href="${sub}" target="_blank" rel="noopener">${c.t('commun.sabonnerLong')}</a></p>
  <p class="menu-reseaux"><a href="${c.site.reseaux.youtube}" target="_blank" rel="noopener">YouTube @mcolotv</a> <a href="${c.site.reseaux.instagram}" target="_blank" rel="noopener">Instagram @mcolooff</a></p>
</div>`;
}

function pied(c) {
  const r = c.site.reseaux;
  return html`<footer class="pied" id="pied" data-masque-barre>
  <div class="pied-route" aria-hidden="true"></div>
  <div class="conteneur pied-grille">
    <div class="pied-marque">
      <img src="/assets/images/logo-480.webp" alt="MColoTV" width="210" height="61" loading="lazy">
      <p>${c.t('commun.introLigne')}.</p>
    </div>
    <nav aria-label="${c.s('commun.sommaire')}">
      <p class="pied-titre">${c.t('commun.sommaire')}</p>
      <ul>${navigation(c).map((k) => html`<li>${c.lien(k)}</li>`)}<li>${collaborer(c)}</li></ul>
    </nav>
    <div>
      <p class="pied-titre">${c.t('commun.reseaux')}</p>
      <ul>
        <li><a href="${r.youtube}" target="_blank" rel="noopener">YouTube @mcolotv</a></li>
        <li><a href="${r.youtubeMcolo}" target="_blank" rel="noopener">YouTube @mcolo</a></li>
        <li><a href="${r.instagram}" target="_blank" rel="noopener">Instagram @mcolooff</a></li>
      </ul>
    </div>
    <div>
      <p class="pied-titre">${c.t('commun.ecrire')}</p>
      <p class="pied-mail"><span class="selection">${c.site.contact.email}</span><br><span class="selection">${c.site.contact.emailCollab}</span></p>
      <p><a href="#haut" data-sans-transition>${c.t('commun.retourHaut')}</a></p>
    </div>
  </div>
  <div class="conteneur pied-bas"><p>${c.t('commun.mentions')} · ${c.t('commun.confidentialite')}</p><p>${c.t('commun.maquette')}</p><p>© MColoTV</p></div>
</footer>`;
}

function barre(c) {
  return html`<div data-barre-fixe>
  <a class="bouton bouton--contour" href="${c.url('cafe-bitume')}" data-libelle="${c.libelle('cafe-bitume')}">${c.t('commun.raconter')}</a>
  <a class="bouton" href="${c.site.reseaux.youtube}?sub_confirmation=1" target="_blank" rel="noopener">${c.t('commun.sabonner')}</a>
</div>`;
}

/* Voile : sa forme (glisse, iris, vague, rideau) vient de donnees/site.json (formeVoile) ; voir assets/js/socle/voile.js. */
const FORMES_VOILE = ['glisse', 'iris', 'vague', 'rideau', 'essuie-glace'];
function voile(c) {
  const forme = FORMES_VOILE.includes(c.site.formeVoile) ? c.site.formeVoile : 'glisse';
  const vagues = forme === 'vague'
    ? html`<svg class="voile-vague voile-vague--haut" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 120 C 240 20 480 20 720 70 S 1200 130 1440 40 V 120 H 0 Z"/></svg><svg class="voile-vague voile-vague--bas" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0 C 240 100 480 100 720 50 S 1200 -10 1440 80 V 0 H 0 Z"/></svg>`
    : '';
  return html`<div data-voile data-forme="${forme}" aria-hidden="true">${vagues}<div class="voile-contenu"><img src="/assets/images/logo-240.webp" alt="" width="140" height="40"><span data-voile-libelle>${c.libelle(c.page.cle)}</span></div></div>`;
}

export function page(c, contenu) {
  return html`<!doctype html>
<html lang="${c.l}" data-v="${c.v}"${c.site.curseur ? brut(' data-curseur') : ''}>
${tete(c)}
<body id="haut">
${voile(c)}
<div class="ouverture-panneau" data-ouverture aria-hidden="true" data-gouttiere="#0C0E10">
  <canvas class="ouverture-pluie" data-effet="pluie-intro"></canvas>
  <img class="ouverture-logo" src="/assets/images/logo-480.webp" alt="" width="280" height="81" data-ouverture-objet>
  <p class="ouverture-ligne">${c.t('commun.introLigne')}</p>
</div>
<div class="balai" aria-hidden="true" data-effet="essuie-glace"><span></span></div>
<div class="ligne-blanche" aria-hidden="true" data-effet="ligne-blanche" data-audit-ignorer><span class="ligne-blanche-tirets"></span><span class="ligne-blanche-camion"></span></div>
<a class="evitement" href="#contenu">${c.t('commun.evitement')}</a>
${entete(c)}
<main id="contenu" tabindex="-1"${c.page.sansAction ? brut(' data-sans-action') : ''}${c.page.sansEffet ? brut(' data-sans-effet') : ''}>
${contenu}
</main>
${pied(c)}
${barre(c)}
</body>
</html>`;
}
