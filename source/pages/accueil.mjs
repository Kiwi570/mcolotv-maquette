/* Accueil MColoTV (direction « Cabine de nuit »). Chaque section a au moins un effet au défilement,
   visible aussi sur téléphone. Effets propres : pluie, dashcam, phares, ligne-blanche, essuie-glace (gabarit). */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'grok/accueil-ouverture-1280.webp' };

const ext = (href, contenu, classe = '', attrs = '') => html`<a href="${href}" target="_blank" rel="noopener"${classe ? brut(` class="${classe}"`) : ''}${brut(attrs ? ' ' + attrs : '')}>${contenu}</a>`;
const ROLES = ['routier', 'automobiliste', 'motard', 'cycliste', 'pieton', 'passager', 'temoin'];

export default (c) => {
  const v = c.donnees.videos;
  const derniere = v[0];
  const suite = v.slice(1, 12);
  const r = c.site.reseaux;
  return html`
<section class="hero ecran" id="debut">
  ${c.media({ nom: 'grok/accueil-ouverture', alt: c.s('accueil.hero.alt'), cadrage: '50% 60%', priorite: true, classe: 'hero-media', sizes: '100vw', attrs: 'data-fx="parallaxe" data-fx-force="8" data-boucle-css' })}
  <canvas class="hero-pluie" data-effet="pluie" aria-hidden="true"></canvas>
  <div class="hero-texte conteneur" data-iris-centre>
    <p class="surtitre hero-sur" data-anime="gsap"><span class="rec-point" aria-hidden="true"></span>${c.t('accueil.hero.sur')}</p>
    <h1 class="hero-titre" data-anime="gsap"><span class="hero-ligne-masque"><span class="hero-ligne">${c.t('accueil.hero.titre1')}</span></span><span class="hero-ligne-masque"><span class="hero-ligne accent">${c.t('accueil.hero.titre2')}</span></span></h1>
    <p class="hero-intro masque-ecran-bas" data-anime="gsap">${c.t('accueil.hero.texte')}</p>
    <div class="hero-actions" data-anime="gsap">
      <a class="bouton" href="${c.url('videos', '', `v=${derniere.id}`)}" data-libelle="${c.libelle('videos')}" data-lecteur="${derniere.id}" data-action-principale data-survol="magnetique"><span class="icone-lecture" aria-hidden="true"></span>${c.t('accueil.hero.action')}</a>
      ${c.lien('videos', { classe: 'bouton bouton--contour', texte: c.t('accueil.hero.secondaire') })}
    </div>
    <p class="hero-info mono" data-info-cle data-anime="gsap">${c.t('accueil.hero.info')}</p>
  </div>
</section>

<section class="derniere" id="derniere">
  <div class="conteneur derniere-grille">
    <div class="derniere-texte">
      <p class="surtitre" data-anime>${c.t('accueil.derniere.sur')}</p>
      <h2 data-anime="lignes">${c.t('accueil.derniere.titre')}</h2>
      <p data-anime>${c.t('accueil.derniere.texte')}</p>
      <p class="derniere-actions" data-anime>
        <a class="bouton" href="${c.url('videos', '', `v=${derniere.id}`)}" data-libelle="${c.libelle('videos')}" data-lecteur="${derniere.id}"><span class="icone-lecture" aria-hidden="true"></span>${c.t('accueil.derniere.lancer')}</a>
        ${ext(`https://www.youtube.com/watch?v=${derniere.id}`, c.t('accueil.derniere.youtube'), 'lien-fleche')}
      </p>
    </div>
    <div class="ecran-dashcam" data-effet="dashcam">
      <a class="ecran-dashcam-lien" href="${c.url('videos', '', `v=${derniere.id}`)}" data-libelle="${c.libelle('videos')}" data-lecteur="${derniere.id}" aria-label="${c.s('accueil.derniere.lancer')}">
        ${c.media({ nom: `videos/${derniere.image}`, alt: `${derniere.numero} : ${derniere.titre}`, classe: 'ecran-dashcam-media', sizes: '(max-width: 760px) 100vw, 58vw', attrs: 'data-fx="zoom" data-fx-force="14"' })}
        <span class="ecran-hud" aria-hidden="true">
          <span class="hud-rec"><span class="rec-point"></span>REC</span>
          <span class="hud-num mono">${derniere.numero}</span>
          <span class="hud-temps mono"><span data-dashcam-temps>00:00</span> / ${derniere.duree}</span>
          <span class="hud-lecture"><span class="icone-lecture"></span></span>
          <span class="hud-coin hud-coin--hg"></span><span class="hud-coin hud-coin--hd"></span><span class="hud-coin hud-coin--bg"></span><span class="hud-coin hud-coin--bd"></span>
        </span>
      </a>
    </div>
  </div>
</section>

<section class="liste" id="episodes">
  <div class="conteneur liste-tete">
    <h2 data-anime="lignes">${c.t('accueil.liste.titre')}</h2>
    <p data-anime>${c.t('accueil.liste.texte')}</p>
  </div>
  <div class="convoi" data-effet="convoi">
    <div class="convoi-piste" data-galerie tabindex="0" role="region" aria-label="${c.s('accueil.liste.region')}"><ul class="convoi-liste">
      ${suite.map((x) => html`<li class="carte-video" data-fx="vitesse" data-fx-force="2">
        <a href="${c.url('videos', '', `v=${x.id}`)}" data-libelle="${c.libelle('videos')}" data-lecteur="${x.id}">
          ${c.media({ nom: `videos/${x.image}`, alt: '', classe: 'carte-video-media', sizes: '(max-width: 760px) 78vw, 30vw' })}
          <span class="carte-video-num mono">${x.numero}${x.duree ? html` · ${x.duree}` : ''}</span>
          <span class="carte-video-titre">${x.titre}</span>
        </a>
      </li>`)}
    </ul></div>
    <span class="phares" aria-hidden="true" data-effet="phares" data-audit-ignorer></span>
  </div>
  <p class="conteneur liste-action" data-anime>${c.lien('videos', { classe: 'bouton bouton--contour', texte: c.t('accueil.liste.tout') })}</p>
</section>

<section class="qui" id="qui">
  <div class="conteneur qui-grille">
    <div class="qui-visuel" data-effet="portrait">
      ${c.media({ nom: 'avatar', alt: c.s('accueil.qui.altAvatar'), classe: 'qui-avatar', sizes: '(max-width: 760px) 60vw, 26vw' })}
      ${c.media({ nom: 'nicolas', alt: 'Nicolas, le routier derrière MColoTV', classe: 'qui-nicolas', sizes: '(max-width: 760px) 60vw, 24vw' })}
      <span class="qui-signature" aria-hidden="true"><img src="/assets/images/mcolo-signature-600.webp" alt="" width="300" height="173" loading="lazy"></span>
    </div>
    <div class="qui-texte">
      <p class="surtitre" data-anime>${c.t('accueil.qui.sur')}</p>
      <h2 data-anime="lignes">${c.t('accueil.qui.titre')}</h2>
      <p data-anime>${c.t('accueil.qui.texte')}</p>
      <p class="qui-chaines-titre" data-anime>${c.t('accueil.qui.chaines')}</p>
      <ul class="qui-chaines" data-anime="cascade">
        <li>${ext(r.youtube, html`<strong>YouTube @mcolotv</strong><span>${c.t('accueil.qui.mcolotv')}</span>`)}</li>
        <li>${ext(r.youtubeMcolo, html`<strong>YouTube @mcolo</strong><span>${c.t('accueil.qui.mcolo')}</span>`)}</li>
        <li>${ext(r.instagram, html`<strong>Instagram @mcolooff</strong><span>${c.t('accueil.qui.instagram')}</span>`)}</li>
      </ul>
    </div>
  </div>
</section>

<section class="cafe" id="cafe-bitume">
  ${c.media({ nom: 'grok/accueil-cafe', alt: c.s('accueil.cafe.alt'), cadrage: '70% 55%', classe: 'cafe-fond', sizes: '100vw', attrs: 'data-fx="parallaxe" data-fx-force="10"' })}
  <div class="conteneur cafe-contenu">
    <p class="cafe-enseigne" data-effet="neon"><img src="/assets/images/cafe-enseigne-600.webp" srcset="/assets/images/cafe-enseigne-600.webp 600w, /assets/images/cafe-enseigne-1200.webp 1200w" sizes="(max-width: 760px) 60vw, 300px" alt="Café Bitume" width="300" height="300" loading="lazy"></p>
    <h2 data-anime="lignes">${c.t('accueil.cafe.titre')}</h2>
    <p data-anime>${c.t('accueil.cafe.texte')}</p>
    <p class="cafe-roles-titre" data-anime>${c.t('accueil.cafe.roles')}</p>
    <ul class="jetons" data-anime="cascade">
      ${ROLES.map((x) => html`<li>${c.lien('cafe-bitume', { ancre: 'histoire', params: `role=${x}`, classe: 'jeton', texte: c.t(`roles.${x}`) })}</li>`)}
    </ul>
    <p class="cafe-actions" data-anime>${c.lien('cafe-bitume', { ancre: 'histoire', classe: 'bouton', texte: c.t('commun.raconter'), attrs: 'data-survol="magnetique"' })}<span class="mono cafe-info">${c.t('accueil.cafe.info')}</span></p>
    <p class="cafe-phrase" data-anime="mots">${c.t('accueil.cafe.phrase')}</p>
  </div>
</section>

<section class="cabine" id="cabine">
  <div class="conteneur cabine-tete">
    <p class="surtitre" data-anime>${c.t('accueil.cabine.sur')}</p>
    <h2 data-anime="lignes">${c.t('accueil.cabine.titre')}</h2>
    <p data-anime>${c.t('accueil.cabine.texte')}</p>
  </div>
  <ul class="conteneur cabine-objets" data-effet="tableau-de-bord">
    ${c.donnees.kit.map((k, i) => html`<li class="objet" style="--i:${i}">
      <span class="objet-flotte">${c.media({ nom: k.image, alt: '', classe: 'objet-media', sizes: '(max-width: 760px) 40vw, 180px' })}</span>
      <span class="objet-nom">${k.nom}</span>
    </li>`)}
  </ul>
</section>

<section class="ets clair" id="ets2">
  <div class="ets-scene" data-fx="plein-ecran" data-fx-depart="inset(18% 22% 18% 22% round 18px)">
    <div data-collant>
      ${c.media({ nom: 'ets/skins-alignes', alt: c.s('ets.alt'), cadrage: '55% 70%', classe: 'ets-media', sizes: '100vw', attrs: 'data-fx-cible' })}
      <p class="ets-mots" aria-hidden="true" data-audit-ignorer><span data-fx-ecarte="g">${c.t('accueil.ets.mot1')}</span><span data-fx-ecarte="d">${c.t('accueil.ets.mot2')}</span></p>
      <p class="ets-legende" data-fx-apres>${c.t('accueil.ets.legende')}</p>
    </div>
  </div>
  <div class="conteneur ets-bas">
    <div class="ets-texte">
      <p class="surtitre" data-anime>${c.t('accueil.ets.sur')}</p>
      <h2 data-anime="lignes">${c.t('accueil.ets.titre')}</h2>
      <p data-anime>${c.t('accueil.ets.texte')}</p>
      <p data-anime>${c.lien('euro-truck-simulator-2', { classe: 'bouton', texte: c.t('accueil.ets.action') })}</p>
    </div>
    <ul class="ets-liens" data-anime="cascade">
      <li>${c.lien('euro-truck-simulator-2', { ancre: 'skins', classe: 'ets-lien', texte: html`<span class="mono">01</span>${c.t('accueil.ets.skins')}` })}</li>
      <li>${c.lien('euro-truck-simulator-2', { ancre: 'dlc', classe: 'ets-lien', texte: html`<span class="mono">02</span>${c.t('accueil.ets.dlc')}` })}</li>
      <li>${c.lien('euro-truck-simulator-2', { ancre: 'cartes', classe: 'ets-lien', texte: html`<span class="mono">03</span>${c.t('accueil.ets.cartes')}` })}</li>
      <li>${c.lien('euro-truck-simulator-2', { ancre: 'mods', classe: 'ets-lien', texte: html`<span class="mono">04</span>${c.t('accueil.ets.mods')}` })}</li>
    </ul>
  </div>
</section>

<section class="communaute" id="communaute">
  <div class="mots-geants" data-fx="mots-geants" aria-hidden="true" data-ruban data-visuel data-audit-ignorer>
    <p data-fx-rangee>Dashcam · Vlog · Moto · Café Bitume · ETS2 · Dashcam · Vlog · Moto · Café Bitume · ETS2 ·</p>
    <p data-fx-rangee data-sens="-1" class="contour">Routier · Bitume · Cabine · Route · Routier · Bitume · Cabine · Route ·</p>
  </div>
  <div class="conteneur communaute-grille">
    <div>
      <h2 data-anime="lignes">${c.t('accueil.communaute.titre')}</h2>
      <p data-anime>${c.t('accueil.communaute.texte')}</p>
      <ul class="reseaux-cartes" data-anime="cascade">
        <li>${ext(r.youtube, html`<span class="mono">YouTube</span><strong>@mcolotv</strong>`, 'reseau')}</li>
        <li>${ext(r.youtubeMcolo, html`<span class="mono">YouTube</span><strong>@mcolo</strong>`, 'reseau')}</li>
        <li>${ext(r.instagram, html`<span class="mono">Instagram</span><strong>@mcolooff</strong>`, 'reseau')}</li>
      </ul>
    </div>
    <article class="giveaway" data-anime>
      ${c.media({ nom: 'videos/giveaway', alt: 'Miniature de la vidéo du dernier giveaway', classe: 'giveaway-media', sizes: '(max-width: 760px) 100vw, 34vw' })}
      <h3><span class="mono">${c.t('accueil.communaute.giveaway')}</span></h3>
      <p>${c.t('accueil.communaute.giveawayTexte')}</p>
      <p class="giveaway-code">${c.t('accueil.communaute.giveawayCode')}</p>
      <p>${ext('https://www.youtube.com/watch?v=zNwJdfzXMDs', c.t('accueil.communaute.giveawayVideo'), 'lien-fleche')}</p>
    </article>
  </div>
</section>

<section class="partenaires clair" id="partenaires">
  <div class="conteneur">
    <p class="surtitre" data-anime>${c.t('accueil.partenaires.sur')}</p>
    <h2 data-anime="lignes">${c.t('accueil.partenaires.titre')}</h2>
    <ul class="partenaires-grille" data-anime="cascade">
      <li class="partenaire partenaire--eneba">
        <span class="partenaire-logo"><img src="/assets/images/partenaires/eneba-300.webp" alt="Eneba" width="300" height="93" loading="lazy"></span>
        <p>${c.t('accueil.partenaires.eneba')}</p>
        ${ext(r.eneba, c.t('accueil.partenaires.enebaLien'), 'lien-fleche')}
      </li>
      <li class="partenaire">
        <span class="partenaire-logo"><img src="/assets/images/partenaires/grand-utopia-300.webp" alt="Grand Utopia" width="300" height="290" loading="lazy"></span>
        <p>${c.t('accueil.partenaires.gu')}</p>
        ${ext(r.grandUtopia, c.t('accueil.partenaires.guLien'), 'lien-fleche')}
      </li>
      <li class="partenaire partenaire--devenir">
        <h3>${c.t('accueil.partenaires.devenir')}</h3>
        <p>${c.t('accueil.partenaires.devenirTexte')}</p>
        ${c.lien('contact', { ancre: 'ecrire', params: 'sujet=partenariat', classe: 'bouton', texte: c.t('accueil.partenaires.devenirLien') })}
      </li>
    </ul>
  </div>
</section>

<section class="fin-route" id="fin">
  ${c.media({ nom: 'grok/accueil-appel', alt: c.s('accueil.fin.alt'), cadrage: '50% 70%', classe: 'fin-route-media', sizes: '100vw', attrs: 'data-fx="zoom" data-fx-force="12"' })}
  <div class="conteneur fin-route-contenu">
    <h2 class="fin-route-titre" data-anime="lignes">${c.t('accueil.fin.titre1')} <span class="accent">${c.t('accueil.fin.titre2')}</span></h2>
    <p data-anime>${c.t('accueil.fin.texte')}</p>
    <p class="fin-route-actions" data-anime>
      ${ext(`${r.youtube}?sub_confirmation=1`, html`<span class="rec-point" aria-hidden="true"></span>${c.t('commun.sabonnerLong')}`, 'bouton', 'data-survol="magnetique"')}
      ${c.lien('cafe-bitume', { classe: 'bouton bouton--contour', texte: c.t('commun.raconter') })}
    </p>
  </div>
</section>
${lecteur(c)}
`;
};

/* Visionneuse vidéo (partagée avec la page Vidéos) : le lecteur YouTube ne se charge qu'au clic sur « Lancer la vidéo ». */
export function lecteur(c) {
  return html`<div class="lecteur" data-lecteur-fenetre data-recouvrement role="dialog" aria-modal="true" aria-labelledby="lecteur-titre" hidden>
  <div class="lecteur-fond" data-lecteur-fermer></div>
  <div class="lecteur-boite">
    <div class="lecteur-tete">
      <p class="mono lecteur-num" data-lecteur-num></p>
      <h2 id="lecteur-titre" class="lecteur-titre" data-lecteur-titre>${c.t('commun.lecteurTitre')}</h2>
      <button type="button" class="lecteur-x" data-lecteur-fermer aria-label="${c.s('commun.lecteurFermer')}"><span aria-hidden="true">×</span></button>
    </div>
    <div class="lecteur-ecran" data-lecteur-ecran>
      <img class="lecteur-image" data-lecteur-image src="/assets/images/videos/dashcam-25-1280.webp" alt="" width="1280" height="720" loading="lazy">
      <button type="button" class="lecteur-lancer" data-lecteur-lancer><span class="icone-lecture" aria-hidden="true"></span>${c.t('commun.lecteurLancer')}</button>
    </div>
    <p class="lecteur-pied"><span class="lecteur-note">${c.t('commun.lecteurNote')}</span><a class="lien-fleche" data-lecteur-youtube href="https://www.youtube.com/@mcolotv" target="_blank" rel="noopener">${c.t('commun.lecteurYoutube')}</a></p>
  </div>
</div>
<script type="application/json" id="donnees-videos">${brut(JSON.stringify(c.donnees.videos.map((x) => ({ id: x.id, image: x.image, numero: x.numero, titre: x.titre, duree: x.duree }))).replace(/</g, '\\u003c'))}</script>`;
}
