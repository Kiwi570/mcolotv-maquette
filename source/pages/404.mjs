import { html } from '../../outils/gabarit.mjs';

export const page = { cle: '404', fichier: '404', partage: false };

export default (c) => html`
<section class="page-ouverture ouverture-404" id="debut">
  ${c.media({ nom: 'grok/page-404', alt: c.s('erreur.alt'), cadrage: '70% 60%', priorite: true, classe: 'ouverture-404-media', sizes: '100vw', attrs: 'data-fx="parallaxe" data-fx-force="6"' })}
  <div class="conteneur ouverture-404-texte" data-iris-centre>
    <p class="surtitre" data-anime="gsap"><span class="rec-point" aria-hidden="true"></span>${c.t('erreur.sur')}</p>
    <h1 class="titre-page" data-anime="gsap"><span class="hero-ligne-masque"><span class="hero-ligne accent">${c.t('erreur.titre')}</span></span></h1>
    <p class="masque-petit" data-anime="gsap">${c.t('erreur.texte')}</p>
    <p class="ouverture-actions" data-anime="gsap">${c.lien('accueil', { classe: 'bouton', texte: c.t('erreur.accueil'), attrs: 'data-action-principale' })}${c.lien('videos', { classe: 'bouton bouton--contour', texte: c.t('erreur.videos') })}</p>
    <p class="mono" data-info-cle data-anime="gsap">contact@mcolotv.fr</p>
  </div>
</section>
`;
