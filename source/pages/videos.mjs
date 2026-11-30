/* Vidéos : fil filtrable (série dans l'adresse), recherche sans accents, visionneuse avec lien propre (?v=ID). */
import { html, brut } from '../../outils/gabarit.mjs';
import { lecteur } from './accueil.mjs';

export const page = { cle: 'videos', fichier: 'videos', imagePartage: 'grok/videos-ouverture-1024.webp' };

const SERIES = ['tout', 'dashcam', 'vlog', 'materiel'];

export default (c) => {
  const v = c.donnees.videos;
  return html`
<section class="page-ouverture ouverture-videos" id="debut">
  <div class="conteneur ouverture-videos-grille">
    <div class="ouverture-texte">
      <p class="surtitre" data-anime="gsap"><span class="rec-point" aria-hidden="true"></span>${c.t('videos.sur')} · ${c.t('videos.compte', { n: v.length })}</p>
      <h1 class="titre-page" data-anime="gsap"><span class="hero-ligne-masque"><span class="hero-ligne">${c.t('videos.titre')}</span></span></h1>
      <p class="masque-ecran-bas masque-petit" data-anime="gsap">${c.t('videos.texte')}</p>
      <p class="ouverture-actions" data-anime="gsap"><a class="bouton" href="#fil" data-action-principale>${c.t('commun.regarder')}</a><span class="mono" data-info-cle>${c.t('videos.info')}</span></p>
    </div>
    <div class="ouverture-videos-visuel" data-iris-centre data-effet="viseur">
      ${c.media({ nom: 'grok/videos-ouverture', alt: c.s('videos.alt'), cadrage: '50% 45%', priorite: true, classe: 'ouverture-videos-media', sizes: '(max-width: 760px) 100vw, 42vw' })}
      <span class="ecran-hud" aria-hidden="true"><span class="hud-rec"><span class="rec-point"></span>REC</span><span class="hud-coin hud-coin--hg"></span><span class="hud-coin hud-coin--hd"></span><span class="hud-coin hud-coin--bg"></span><span class="hud-coin hud-coin--bd"></span></span>
    </div>
  </div>
  <div class="ruban-miniatures" aria-hidden="true" data-ruban data-visuel data-effet="ruban-miniatures">
    <div class="ruban-miniatures-piste">${[...v.slice(0, 10), ...v.slice(0, 10)].map((x) => html`<img src="/assets/images/videos/${x.image}-480.webp" alt="" width="480" height="270" loading="lazy">`)}</div>
  </div>
</section>

<section class="fil" id="fil">
  <div class="conteneur">
    <div class="fil-outils">
      <h2 class="visuellement-cache">${c.t('videos.titre')}</h2>
      <div class="fil-recherche">
        <label for="recherche" class="etiquette">${c.t('videos.chercher')}</label>
        <input id="recherche" type="search" placeholder="${c.s('videos.chercherAide')}" autocomplete="off" data-fil-recherche>
      </div>
      <div class="fil-filtres" role="group" aria-label="${c.s('videos.filtres')}">
        ${SERIES.map((s) => html`<button type="button" class="filtre" data-fil-filtre="${s}" aria-pressed="${s === 'tout' ? 'true' : 'false'}">${c.t(`videos.${s}`)} <span class="filtre-n mono">${s === 'tout' ? v.length : v.filter((x) => x.serie === s).length}</span></button>`)}
      </div>
      <p class="fil-statut mono" role="status" data-fil-statut data-modele="${c.s('videos.resultats')}">${c.t('videos.resultats', { n: v.length })}</p>
    </div>
    <ul class="fil-grille" data-fil-grille data-anime="cascade">
      ${v.map((x) => html`<li class="carte-video carte-video--fil" data-serie="${x.serie}" data-texte="${x.numero} ${x.titre}">
        <a href="${c.url('videos', '', `v=${x.id}`)}" data-lecteur="${x.id}" data-sans-transition>
          ${c.media({ nom: `videos/${x.image}`, alt: '', classe: 'carte-video-media', sizes: '(max-width: 760px) 92vw, (max-width: 1100px) 45vw, 30vw' })}
          <span class="carte-video-num mono">${x.numero}${x.duree ? html` · ${x.duree}` : ''}</span>
          <span class="carte-video-titre">${x.titre}</span>
        </a>
      </li>`)}
    </ul>
    <p class="fil-vide" data-fil-vide hidden>${c.t('videos.aucune')}</p>
  </div>
</section>

<section class="appel" id="appel">
  <div class="conteneur appel-grille">
    <div>
      <h2 data-anime="lignes">${c.t('videos.fin.titre')}</h2>
      <p data-anime>${c.t('videos.fin.texte')}</p>
      <p data-anime>${c.lien('cafe-bitume', { classe: 'bouton', texte: c.t('videos.fin.action') })}</p>
    </div>
    <p class="appel-enseigne" data-effet="neon"><img src="/assets/images/cafe-enseigne-600.webp" alt="Café Bitume" width="300" height="300" loading="lazy"></p>
  </div>
</section>
${lecteur(c)}

`;
};
