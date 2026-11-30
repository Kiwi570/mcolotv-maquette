/* Vidéos : la vidéo à la une, puis le fil filtrable par thème (dans l'adresse : ?theme=), recherche sans accents,
   visionneuse qui lance la vidéo en un clic, lien propre (?v=ID). */
import { html, brut } from '../../outils/gabarit.mjs';
import { lecteur, vignette } from './accueil.mjs';

export const page = { cle: 'videos', fichier: 'videos', imagePartage: 'grok/videos-ouverture-1024.webp' };

const THEMES = ['tout', 'saisons', 'chauffards', 'solidarite', 'vie'];

export default (c) => {
  const v = c.donnees.videos;
  const une = v[0];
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

<section class="fil clair" id="fil">
  <div class="conteneur">
    <article class="une">
      <a class="une-ecran" href="${c.url('videos', '', `v=${une.id}`)}" data-lecteur="${une.id}" data-sans-transition aria-label="${c.s('commun.regarder')} ${une.numero}">${vignette(c, une, '(max-width: 760px) 92vw, 54vw', 'une-media')}</a>
      <div class="une-texte">
        <p class="surtitre" data-anime>${c.t('videos.une')}</p>
        <h2 class="titre-3" data-anime="lignes">${une.numero} · ${une.titre}</h2>
        <p data-anime>${c.t('videos.uneTexte')}</p>
        <p class="une-actions" data-anime><a class="bouton" href="${c.url('videos', '', `v=${une.id}`)}" data-lecteur="${une.id}" data-sans-transition><span class="icone-lecture" aria-hidden="true"></span>${c.t('commun.regarder')} · ${une.duree}</a></p>
      </div>
    </article>
    <div class="fil-outils">
      <h2 class="visuellement-cache">${c.t('videos.titre')}</h2>
      <div class="fil-recherche">
        <label for="recherche" class="etiquette">${c.t('videos.chercher')}</label>
        <input id="recherche" type="search" placeholder="${c.s('videos.chercherAide')}" autocomplete="off" data-fil-recherche>
      </div>
      <div class="fil-filtres" role="group" aria-label="${c.s('videos.filtres')}">
        ${THEMES.map((t) => html`<button type="button" class="filtre" data-fil-filtre="${t}" aria-pressed="${t === 'tout' ? 'true' : 'false'}">${c.t(`videos.themes.${t}`)} <span class="filtre-n mono">${t === 'tout' ? v.length : v.filter((x) => x.themes.includes(t)).length}</span></button>`)}
      </div>
      <p class="fil-statut mono" role="status" data-fil-statut data-modele="${c.s('videos.resultats')}">${c.t('videos.resultats', { n: v.length })}</p>
    </div>
    <ul class="fil-grille" data-fil-grille data-anime="cascade">
      ${v.map((x) => html`<li class="carte-video carte-video--fil" data-themes="${x.themes.join(' ')}" data-texte="${x.numero} ${x.titre}">
        <a href="${c.url('videos', '', `v=${x.id}`)}" data-lecteur="${x.id}" data-sans-transition>
          ${vignette(c, x, '(max-width: 560px) 46vw, (max-width: 1100px) 45vw, 30vw')}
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
