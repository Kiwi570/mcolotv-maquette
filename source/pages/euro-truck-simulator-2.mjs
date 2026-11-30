/* Euro Truck Simulator 2 : skins de MrKalash62, DLC (Eneba), Grand Utopia Maps, mods de L7CFox, actus du blog. */
import { html, brut } from '../../outils/gabarit.mjs';
import { vignette } from './accueil.mjs';

export const page = { cle: 'euro-truck-simulator-2', fichier: 'euro-truck-simulator-2', imagePartage: 'ets/skins-alignes-1280.webp' };
const ext = (href, contenu, classe = '') => html`<a href="${href}" target="_blank" rel="noopener"${classe ? brut(` class="${classe}"`) : ''}>${contenu}</a>`;

export default (c) => {
  const e = c.donnees.ets, r = c.site.reseaux;
  return html`
<section class="page-ouverture ouverture-ets univers-jeu" id="debut">
  ${c.media({ nom: 'ets/skins-alignes', alt: c.s('ets.alt'), cadrage: '55% 70%', cadrageMobile: '60% 70%', priorite: true, classe: 'ouverture-ets-media', sizes: '100vw', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
  <div class="conteneur ouverture-ets-texte" data-iris-centre>
    <p class="ouverture-ets-logo" data-anime="gsap"><img src="/assets/images/ets/logo-250.webp" srcset="/assets/images/ets/logo-250.webp 250w, /assets/images/ets/logo-500.webp 500w" sizes="170px" alt="Euro Truck Simulator 2" width="170" height="93"></p>
    <h1 class="titre-page" data-anime="gsap"><span class="hero-ligne-masque"><span class="hero-ligne">${c.t('ets.titre')}</span></span></h1>
    <p class="masque-ecran-bas masque-petit" data-anime="gsap">${c.t('ets.texte')}</p>
    <p class="ouverture-actions" data-anime="gsap"><a class="bouton" href="#skins" data-action-principale>${c.t('ets.action')}</a></p>
    <p class="mono ouverture-info" data-info-cle data-anime="gsap">${c.t('ets.info')}</p>
  </div>
  <div class="ets-compteur" aria-hidden="true" data-effet="gps" data-audit-ignorer><span class="gps-trace"></span></div>
</section>

<section class="skins clair univers-jeu" id="skins">
  <div class="conteneur">
    <div class="section-tete">
      <h2 data-anime="lignes">${c.t('ets.skinsTitre')}</h2>
      <p data-anime>${c.t('ets.skinsTexte')}</p>
    </div>
    <ul class="skins-grille">
      ${e.skins.map((s, i) => html`<li class="skin" data-survol="incline" data-survol-force="5">
        ${c.media({ nom: s.image, alt: s.nom, classe: 'skin-media', ratio: '4 / 3', cadrage: i === 0 ? '55% 70%' : '50% 60%', sizes: '(max-width: 760px) 92vw, 30vw', attrs: 'data-anime="rideau"' })}
        <h3 data-anime>${s.nom}</h3>
        <p class="mono" data-anime>MrKalash62</p>
      </li>`)}
    </ul>
  </div>
</section>

<section class="ets-blocs univers-jeu" id="dlc">
  <div class="conteneur ets-blocs-grille">
    <article class="bloc-ets">
      <p class="bloc-ets-logo bloc-ets-logo--sombre"><img src="/assets/images/partenaires/eneba-300.webp" alt="Eneba" width="200" height="62" loading="lazy"></p>
      <h2 data-anime="lignes">${c.t('ets.dlcTitre')}</h2>
      <p>${c.t('ets.dlcTexte')}</p>
      <p>${ext(r.eneba, c.t('ets.dlcLien'), 'bouton')}</p>
    </article>
    <article class="bloc-ets" id="cartes">
      <p class="bloc-ets-logo"><img src="/assets/images/partenaires/grand-utopia-300.webp" alt="Grand Utopia" width="120" height="116" loading="lazy"></p>
      <h2 data-anime="lignes">${c.t('ets.cartesTitre')}</h2>
      <p>${c.t('ets.cartesTexte')}</p>
      <p>${ext(r.grandUtopia, c.t('ets.cartesLien'), 'bouton bouton--contour')}</p>
    </article>
    <article class="bloc-ets" id="mods">
      ${c.media({ nom: 'actus/volant-hori', alt: 'Miniature de la review du volant Hori par L7CFox', classe: 'bloc-ets-media', sizes: '(max-width: 760px) 92vw, 28vw' })}
      <h2 data-anime="lignes">${c.t('ets.modsTitre')}</h2>
      <p>${c.t('ets.modsTexte')}</p>
      <p>${ext(r.modsL7cfox, c.t('ets.modsLien'), 'bouton bouton--contour')}</p>
    </article>
  </div>
</section>

<section class="actus clair univers-jeu" id="actus">
  <div class="conteneur">
    <div class="section-tete">
      <h2 data-anime="lignes">${c.t('ets.actusTitre')}</h2>
      <p data-anime>${c.t('ets.actusTexte')}</p>
    </div>
    <ul class="actus-liste" data-anime="cascade">
      ${e.actus.map((a) => html`<li class="actu">
        ${c.media({ nom: a.image, alt: '', classe: 'actu-media', sizes: '120px' })}
        <h3>${a.titre}</h3>
      </li>`)}
    </ul>
  </div>
</section>

<section class="appel" id="appel">
  <div class="conteneur appel-grille">
    <div>
      <h2 data-anime="lignes">${c.t('ets.fin.titre')}</h2>
      <p data-anime>${c.t('ets.fin.texte')}</p>
      <p data-anime>${c.lien('videos', { classe: 'bouton', texte: c.t('ets.fin.action') })}</p>
    </div>
    <ul class="appel-miniatures" data-anime="cascade">${c.donnees.videos.slice(5, 8).map((x) => html`<li><a href="${c.url('videos', '', `v=${x.id}`)}" data-libelle="${c.libelle('videos')}" data-lecteur="${x.id}" aria-label="${x.numero} : ${x.titre}">${vignette(c, x, '(max-width: 760px) 30vw, 14vw', 'appel-miniature')}</a></li>`)}</ul>
  </div>
</section>
`;
};
