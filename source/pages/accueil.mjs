/* Accueil MColoTV (direction « Cabine de nuit »), v2 : environ 9 écrans sur ordinateur.
   Ordre : ouverture (pare-brise), dernière vidéo (écran de dashcam), qui conduit (chaînes et Kit PL), épisodes,
   le verdict du bitume (jeu), Café Bitume, Euro Truck Simulator 2, partenaires, appel final.
   Effets propres : pluie, dashcam, portrait, tableau-de-bord, convoi, phares, verdict, neon, ligne-blanche, essuie-glace (gabarit). */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'grok/accueil-ouverture-1280.webp' };

const ext = (href, contenu, classe = '', attrs = '') => html`<a href="${href}" target="_blank" rel="noopener"${classe ? brut(` class="${classe}"`) : ''}${brut(attrs ? ' ' + attrs : '')}>${contenu}</a>`;
const ROLES = ['routier', 'automobiliste', 'motard', 'cycliste', 'pieton', 'passager', 'temoin'];
/* Verdict du bitume : réponses, lettre affichée, part des votes (simulée dans la maquette) et bonne réponse. */
const REPONSES = [
  { cle: 'camion', lettre: 'A', part: 9 },
  { cle: 'voiture', lettre: 'B', part: 74, juste: true },
  { cle: 'deux', lettre: 'A+B', part: 17 },
];
const EPISODE_VERDICT = 'kk7VMr-iAWg'; /* DASHCAM 3 : « Surprises, refus de priorité, les classiques en camion » */

/* Miniature YouTube dans son cadre unique (écran sombre, coins arrondis, bouton de lecture au survol). */
export const vignette = (c, x, sizes, classe = 'carte-video-media') => html`<span class="vignette">${c.media({ nom: `videos/${x.image}`, alt: '', classe, sizes })}<span class="vignette-lecture" aria-hidden="true"><span class="icone-lecture"></span></span></span>`;

/* Croquis vu du dessus : autoroute, bretelle d'insertion, camion A, voiture B. Les positions écrites ici sont
   l'état final (sans JavaScript) ; site.js fait avancer les véhicules au défilement. */
const CROQUIS = brut(`<defs><marker id="fleche-trajet" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#F2F0EB"/></marker></defs>
<rect x="0" y="0" width="640" height="380" fill="#22252a"/>
<rect x="0" y="78" width="640" height="172" fill="#36393f"/>
<polygon points="0,245 600,245 450,307 0,307" fill="#36393f"/>
<line x1="0" y1="86" x2="640" y2="86" stroke="#F2F0EB" stroke-width="4"/>
<line x1="0" y1="165" x2="640" y2="165" stroke="#F2F0EB" stroke-width="4" stroke-dasharray="40 46"/>
<line x1="0" y1="247" x2="560" y2="247" stroke="#F2F0EB" stroke-width="6" stroke-dasharray="18 14"/>
<line x1="560" y1="247" x2="640" y2="247" stroke="#F2F0EB" stroke-width="4"/>
<polyline points="0,303 450,303 600,249" fill="none" stroke="#F2F0EB" stroke-width="4"/>
<g transform="translate(70 338)"><polygon points="-20,-16 20,-16 0,18" fill="#F2F0EB" stroke="#FF3B30" stroke-width="5" stroke-linejoin="round"/></g>
<path d="M 210 275 L 330 275 C 392 275 404 205 476 205" fill="none" stroke="#F2F0EB" stroke-width="3" stroke-dasharray="7 9" stroke-linecap="round" marker-end="url(#fleche-trajet)" opacity=".75"/>
<g data-alerte><line x1="146" y1="184" x2="222" y2="184" stroke="#121417" stroke-width="6" stroke-linecap="round"/><line x1="146" y1="226" x2="222" y2="226" stroke="#121417" stroke-width="6" stroke-linecap="round"/></g>
<g data-camion transform="translate(220 205)"><rect x="0" y="-28" width="150" height="56" rx="5" fill="#E9E6DF"/><rect x="154" y="-28" width="40" height="56" rx="7" fill="#FFA41B"/><rect x="180" y="-22" width="9" height="44" rx="3" fill="#121417" opacity=".55"/><circle cx="75" cy="0" r="20" fill="#111316"/><text data-audit-ignorer x="75" y="10" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="28" font-weight="500" fill="#F2F0EB">A</text></g>
<g data-voiture transform="translate(424 205)"><rect x="0" y="-20" width="80" height="40" rx="10" fill="#FF3B30"/><rect x="50" y="-16" width="14" height="32" rx="4" fill="#121417" opacity=".45"/><circle cx="28" cy="0" r="19" fill="#111316"/><text data-audit-ignorer x="28" y="10" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="28" font-weight="500" fill="#F2F0EB">B</text></g>
<g data-alerte transform="translate(414 146)"><circle r="20" fill="#FFA41B"/><text data-audit-ignorer y="10" text-anchor="middle" font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-size="30" font-weight="800" fill="#111316">!</text></g>`);

export default (c) => {
  const v = c.donnees.videos;
  const derniere = v[0];
  const suite = v.slice(1, 12);
  const r = c.site.reseaux;
  const episode = v.find((x) => x.id === EPISODE_VERDICT);
  return html`
<section class="hero ecran" id="debut">
  ${c.media({ nom: 'grok/accueil-ouverture', alt: c.s('accueil.hero.alt'), cadrage: '50% 60%', priorite: true, classe: 'hero-media', sizes: '100vw', attrs: 'data-fx="parallaxe" data-fx-force="8" data-boucle-css' })}
  <canvas class="hero-pluie" data-effet="pluie" aria-hidden="true"></canvas>
  <button type="button" class="indice-pare-brise" data-essuie-glace><span class="indice-icone" aria-hidden="true"></span>${c.t('accueil.hero.indice')}</button>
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
        <span class="ecran-barre" aria-hidden="true"><span class="hud-rec"><span class="rec-point"></span>REC</span><span class="hud-num">${derniere.numero}</span></span>
        <div class="ecran-image">
          ${c.media({ nom: `videos/${derniere.image}`, alt: `${derniere.numero} : ${derniere.titre}`, classe: 'ecran-dashcam-media', sizes: '(max-width: 760px) 100vw, 58vw' })}
          <span class="hud-lecture" aria-hidden="true"><span class="icone-lecture"></span></span>
        </div>
        <span class="ecran-barre ecran-barre--bas" aria-hidden="true"><span class="hud-temps"><span data-dashcam-temps>00:00</span> / ${derniere.duree}</span><span class="ecran-progres"><span data-dashcam-progres></span></span></span>
      </a>
    </div>
  </div>
</section>

<section class="qui clair" id="qui">
  <div class="mots-geants" data-fx="mots-geants" aria-hidden="true" data-ruban data-visuel data-audit-ignorer>
    <p data-fx-rangee>Dashcam · Vlog · Moto · Café Bitume · ETS2 · Dashcam · Vlog · Moto · Café Bitume · ETS2 ·</p>
    <p data-fx-rangee data-sens="-1" class="contour">Routier · Bitume · Cabine · Route · Routier · Bitume · Cabine · Route ·</p>
  </div>
  <div class="conteneur qui-grille">
    <div class="qui-visuel" data-effet="portrait">
      <div class="qui-cadre">${c.media({ nom: 'nicolas', alt: c.s('accueil.qui.altPortrait'), classe: 'qui-nicolas', sizes: '(max-width: 760px) 70vw, 30vw' })}</div>
      <span class="qui-signature" aria-hidden="true"><img src="/assets/images/mcolo-signature-600.webp" alt="" width="300" height="173" loading="lazy"></span>
    </div>
    <div class="qui-texte">
      <p class="surtitre" data-anime>${c.t('accueil.qui.sur')}</p>
      <h2 data-anime="lignes">${c.t('accueil.qui.titre')}</h2>
      <p data-anime>${c.t('accueil.qui.texte')}</p>
      <p class="qui-chaines-titre" data-anime>${c.t('accueil.qui.chaines')}</p>
      <ul class="qui-chaines" data-anime="cascade">
        <li>${ext(r.youtube, html`<span class="chaine-pastille">${c.media({ nom: 'avatar', alt: '', sizes: '44px' })}</span><span><strong>YouTube @mcolotv</strong><span>${c.t('accueil.qui.mcolotv')}</span></span>`)}</li>
        <li>${ext(r.youtubeMcolo, html`<span class="chaine-pastille" aria-hidden="true">YT</span><span><strong>YouTube @mcolo</strong><span>${c.t('accueil.qui.mcolo')}</span></span>`)}</li>
        <li>${ext(r.instagram, html`<span class="chaine-pastille" aria-hidden="true">IG</span><span><strong>Instagram @mcolooff</strong><span>${c.t('accueil.qui.instagram')}</span></span>`)}</li>
      </ul>
      ${c.site.giveaway && c.site.giveaway.ouvert ? html`<p class="giveaway-ouvert" data-anime><strong>${c.t('accueil.communaute.giveaway')}</strong> · ${c.t('accueil.communaute.giveawayCode')}</p>` : ''}
    </div>
  </div>
  <div class="conteneur qui-cabine">
    <div class="qui-cabine-tete" data-anime>
      <h3>${c.t('accueil.qui.cabineTitre')}</h3>
      <p>${c.t('accueil.qui.cabineTexte')}</p>
    </div>
    <div class="cabine-piste" tabindex="0" role="region" aria-label="${c.s('accueil.qui.cabineRegion')}"><ul class="cabine-objets" data-effet="tableau-de-bord">
      ${c.donnees.kit.map((k, i) => html`<li class="objet" style="--i:${i}">
        <span class="objet-flotte">${c.media({ nom: k.image, alt: '', classe: 'objet-media', sizes: '(max-width: 760px) 30vw, 132px' })}</span>
        <span class="objet-nom">${k.nom}</span>
      </li>`)}
    </ul></div>
  </div>
</section>

<section class="liste" id="episodes">
  <div class="conteneur liste-tete">
    <h2 data-anime="lignes">${c.t('accueil.liste.titre')}</h2>
    <p data-anime>${c.t('accueil.liste.texte')}</p>
    <div class="convoi-fleches">
      <button type="button" class="convoi-fleche" data-convoi="-1" aria-label="${c.s('accueil.liste.precedent')}" aria-controls="convoi-piste"><span aria-hidden="true">←</span></button>
      <button type="button" class="convoi-fleche" data-convoi="1" aria-label="${c.s('accueil.liste.suivant')}" aria-controls="convoi-piste"><span aria-hidden="true">→</span></button>
    </div>
  </div>
  <div class="convoi">
    <div class="convoi-piste" id="convoi-piste" tabindex="0" role="region" aria-label="${c.s('accueil.liste.region')}"><ul class="convoi-liste" data-effet="convoi">
      ${suite.map((x) => html`<li class="carte-video">
        <a href="${c.url('videos', '', `v=${x.id}`)}" data-libelle="${c.libelle('videos')}" data-lecteur="${x.id}">
          ${vignette(c, x, '(max-width: 760px) 78vw, 28vw')}
          <span class="carte-video-num mono">${x.numero}${x.duree ? html` · ${x.duree}` : ''}</span>
          <span class="carte-video-titre">${x.titre}</span>
        </a>
      </li>`)}
      <li class="carte-video carte-video--tout">${c.lien('videos', { texte: html`<strong>${c.t('accueil.liste.toutTitre', { n: v.length })}</strong><span>${c.t('accueil.liste.toutLien')} →</span>` })}</li>
    </ul></div>
    <div class="convoi-progres" aria-hidden="true"><span data-convoi-progres></span></div>
    <span class="phares" aria-hidden="true" data-effet="phares" data-audit-ignorer></span>
  </div>
</section>

<section class="verdict clair" id="verdict" data-verdict>
  <div class="conteneur verdict-grille">
    <figure class="verdict-scene">
      <svg class="croquis" viewBox="0 0 640 380" role="img" aria-label="${c.s('accueil.verdict.alt')}" data-effet="verdict">${CROQUIS}</svg>
      <figcaption class="verdict-legende mono">${c.t('accueil.verdict.legende')}</figcaption>
    </figure>
    <div class="verdict-texte">
      <p class="surtitre" data-anime>${c.t('accueil.verdict.sur')}</p>
      <h2 data-anime="lignes">${c.t('accueil.verdict.titre')}</h2>
      <p class="verdict-situation" data-anime>${c.t('accueil.verdict.situation')}</p>
      <div class="verdict-choix" role="group" aria-label="${c.s('accueil.verdict.question')}">
        ${REPONSES.map((x) => html`<button type="button" class="reponse" data-reponse="${x.cle}"${x.juste ? brut(' data-juste') : ''} style="--part:${x.part / 100}"><span class="reponse-barre" aria-hidden="true"></span><span class="reponse-lettre">${x.lettre}</span><span>${c.t(`accueil.verdict.${x.cle}`)}</span><span class="reponse-part">${c.t('accueil.verdict.votes', { n: x.part })}</span></button>`)}
      </div>
      <p class="visuellement-cache" role="status" data-verdict-annonce></p>
      <div class="verdict-resultat">
        <p class="verdict-titre" data-verdict-titre data-juste="${c.s('accueil.verdict.juste')}" data-faux="${c.s('accueil.verdict.faux')}">${c.t('accueil.verdict.juste')}</p>
        <p data-verdict-explication>${c.t('accueil.verdict.explication')}</p>
        <p class="verdict-note mono">${c.t('accueil.verdict.note')}</p>
        <p class="verdict-liens"><a class="lien-fleche" href="${c.url('videos', '', `v=${episode.id}`)}" data-libelle="${c.libelle('videos')}" data-lecteur="${episode.id}">${c.t('accueil.verdict.episode')}</a>${c.lien('cafe-bitume', { ancre: 'histoire', classe: 'lien-fleche', texte: c.t('accueil.verdict.proposer') })}</p>
      </div>
    </div>
  </div>
</section>

<section class="cafe" id="cafe-bitume">
  ${c.media({ nom: 'grok/accueil-cafe', alt: c.s('accueil.cafe.alt'), cadrage: '70% 55%', classe: 'cafe-fond', sizes: '100vw', attrs: 'data-fx="parallaxe" data-fx-force="10"' })}
  <div class="conteneur cafe-contenu">
    <p class="cafe-enseigne" data-effet="neon"><img src="/assets/images/cafe-enseigne-600.webp" srcset="/assets/images/cafe-enseigne-600.webp 600w, /assets/images/cafe-enseigne-1200.webp 1200w" sizes="(max-width: 760px) 60vw, 300px" alt="Café Bitume" width="300" height="300" loading="lazy"></p>
    <h2 class="titre-1" data-anime="mots">${c.t('accueil.cafe.titre')}</h2>
    <p data-anime>${c.t('accueil.cafe.texte')}</p>
    <p class="cafe-roles-titre" data-anime>${c.t('accueil.cafe.roles')}</p>
    <ul class="jetons" data-anime="cascade">
      ${ROLES.map((x) => html`<li>${c.lien('cafe-bitume', { ancre: 'histoire', params: `role=${x}`, classe: 'jeton', texte: c.t(`roles.${x}`) })}</li>`)}
    </ul>
    <p class="cafe-actions" data-anime>${c.lien('cafe-bitume', { ancre: 'histoire', classe: 'bouton', texte: c.t('commun.raconter'), attrs: 'data-survol="magnetique"' })}<span class="mono cafe-info">${c.t('accueil.cafe.info')}</span></p>
    <p class="cafe-phrase" data-anime="mots">${c.t('accueil.cafe.phrase')}</p>
  </div>
</section>

<section class="ets clair univers-jeu" id="ets2">
  <div class="conteneur">
    <div class="ets-image">
      ${c.media({ nom: 'ets/skins-alignes', alt: c.s('ets.alt'), cadrage: '55% 70%', classe: 'ets-media', sizes: '(max-width: 1340px) 96vw, 1280px', attrs: 'data-fx="zoom" data-fx-force="12"' })}
      <p class="ets-badge"><img src="/assets/images/ets/logo-250.webp" srcset="/assets/images/ets/logo-250.webp 250w, /assets/images/ets/logo-500.webp 500w" sizes="130px" alt="Euro Truck Simulator 2" width="130" height="71" loading="lazy"></p>
    </div>
    <div class="ets-bas">
      <div class="ets-texte">
        <p class="surtitre" data-anime>${c.t('accueil.ets.sur')}</p>
        <h2 data-anime="lettres">${c.t('accueil.ets.titre')}</h2>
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
  </div>
</section>

<section class="partenaires" id="partenaires">
  <div class="conteneur">
    <p class="surtitre" data-anime>${c.t('accueil.partenaires.sur')}</p>
    <h2 class="titre-3" data-anime="mots">${c.t('accueil.partenaires.titre')}</h2>
    <ul class="partenaires-grille" data-anime="cascade">
      <li class="partenaire partenaire--devenir">
        <h3>${c.t('accueil.partenaires.devenir')}</h3>
        <p>${c.t('accueil.partenaires.devenirTexte')}</p>
        ${c.lien('contact', { ancre: 'ecrire', params: 'sujet=partenariat', classe: 'bouton', texte: c.t('accueil.partenaires.devenirLien') })}
      </li>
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

/* Visionneuse vidéo (partagée avec la page Vidéos) : depuis une miniature, la vidéo se lance tout de suite (1 clic) ;
   depuis un lien propre (?v=ID), le visiteur lance lui-même la lecture : rien ne se charge depuis YouTube sans son geste. */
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
