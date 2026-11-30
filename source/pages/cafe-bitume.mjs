/* Café Bitume : formulaire en quatre étapes (simulé) et ticket de comptoir qui se remplit en direct.
   ?role=motard préremplit le rôle ; #histoire mène au formulaire. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'cafe-bitume', fichier: 'cafe-bitume', imagePartage: 'grok/cafe-ouverture-1024.webp' };

const ROLES = ['routier', 'automobiliste', 'motard', 'cycliste', 'pieton', 'passager', 'temoin', 'autre'];
const MOTIVATIONS = ['rire', 'temoigner', 'avis', 'sensibiliser', 'autre'];

export default (c) => html`
<section class="page-ouverture ouverture-cafe" id="debut">
  <div class="conteneur ouverture-cafe-grille">
    <div class="ouverture-texte">
      <p class="ouverture-enseigne" data-anime="gsap"><img src="/assets/images/cafe-enseigne-600.webp" alt="Café Bitume" width="150" height="150"></p>
      <h1 class="titre-page" data-anime="gsap"><span class="hero-ligne-masque"><span class="hero-ligne">${c.t('cafe.titre1')}</span></span><span class="hero-ligne-masque"><span class="hero-ligne accent">${c.t('cafe.titre2')}</span></span></h1>
      <p class="masque-ecran-bas masque-petit" data-anime="gsap">${c.t('cafe.texte')}</p>
      <p class="ouverture-actions" data-anime="gsap"><a class="bouton" href="#histoire" data-action-principale>${c.t('cafe.action')}</a></p>
      <p class="mono ouverture-info" data-info-cle data-anime="gsap">${c.t('cafe.info')}</p>
    </div>
    <div class="ouverture-cafe-visuel" data-iris-centre data-effet="vapeur">
      ${c.media({ nom: 'grok/cafe-ouverture', alt: c.s('cafe.alt'), cadrage: '50% 55%', priorite: true, classe: 'ouverture-cafe-media', sizes: '(max-width: 760px) 100vw, 40vw' })}
      <span class="vapeur" aria-hidden="true" data-audit-ignorer><i></i><i></i><i></i></span>
    </div>
  </div>
</section>

<section class="histoire clair" id="histoire">
  <div class="conteneur histoire-grille">
    <div class="histoire-form">
      <h2 data-anime="lignes">${c.t('cafe.formTitre')}</h2>
      <p class="histoire-intro" data-anime>${c.t('cafe.formIntro')}</p>
      <ol class="etapes-progres" aria-hidden="true" data-etapes-progres>${[1, 2, 3, 4].map((n) => html`<li${n === 1 ? html` class="actif"` : ''}></li>`)}</ol>
      <form class="formulaire" data-histoire novalidate data-anime>
        <fieldset class="etape" data-etape="1">
          <legend><span class="mono">${c.t('cafe.etape', { n: 1 })}</span> ${c.t('cafe.e1')}</legend>
          <div class="champ"><label for="h-titre">${c.t('cafe.titreHistoire')}</label><input id="h-titre" name="titre" required data-ticket="titre" aria-describedby="h-titre-aide h-titre-err"><p class="aide" id="h-titre-aide">${c.t('cafe.titreAide')}</p><p class="erreur" id="h-titre-err" data-erreur="${c.s('cafe.erreurTitre')}" aria-live="polite"></p></div>
          <div class="champ"><label for="h-recit">${c.t('cafe.recit')}</label><textarea id="h-recit" name="recit" rows="6" required aria-describedby="h-recit-aide h-recit-err"></textarea><p class="aide" id="h-recit-aide">${c.t('cafe.recitAide')}</p><p class="erreur" id="h-recit-err" data-erreur="${c.s('cafe.erreurRecit')}" aria-live="polite"></p></div>
        </fieldset>
        <fieldset class="etape" data-etape="2">
          <legend><span class="mono">${c.t('cafe.etape', { n: 2 })}</span> ${c.t('cafe.e2')}</legend>
          <div class="champs-2">
            <div class="champ"><label for="h-lieu">${c.t('cafe.lieu')}</label><input id="h-lieu" name="lieu" placeholder="${c.s('cafe.lieuAide')}" data-ticket="lieu"></div>
            <div class="champ"><label for="h-date">${c.t('cafe.date')}</label><input id="h-date" name="date" type="date" data-ticket="date"></div>
          </div>
          <fieldset class="choix"><legend>${c.t('cafe.role')}</legend>
            <div class="jetons">${ROLES.map((r) => html`<label class="jeton jeton--choix"><input type="radio" name="role" value="${r}" data-ticket="role" data-libelle-choix="${c.s(`roles.${r}`)}"><span>${c.t(`roles.${r}`)}</span></label>`)}</div>
          </fieldset>
        </fieldset>
        <fieldset class="etape" data-etape="3">
          <legend><span class="mono">${c.t('cafe.etape', { n: 3 })}</span> ${c.t('cafe.e3')}</legend>
          <div class="champ"><label for="h-fichiers">${c.t('cafe.fichiers')}</label><input id="h-fichiers" name="fichiers" type="file" accept="image/*,video/*" multiple aria-describedby="h-fichiers-aide"><p class="aide" id="h-fichiers-aide">${c.t('cafe.fichiersAide')}</p></div>
          <div class="champ"><label for="h-lien">${c.t('cafe.lienMedia')}</label><input id="h-lien" name="lien" type="url" placeholder="https://"></div>
          <div class="champs-2">
            <div class="champ"><label for="h-pseudo">${c.t('cafe.pseudo')}</label><input id="h-pseudo" name="pseudo" data-ticket="pseudo" autocomplete="nickname"></div>
            <div class="champ"><label for="h-email">${c.t('cafe.email')}</label><input id="h-email" name="email" type="email" autocomplete="email" aria-describedby="h-email-err"><p class="erreur" id="h-email-err" data-erreur="${c.s('cafe.erreurEmail')}" aria-live="polite"></p></div>
          </div>
          <label class="case"><input type="checkbox" name="anonyme" data-ticket="anonyme"><span>${c.t('cafe.anonyme')}</span></label>
        </fieldset>
        <fieldset class="etape" data-etape="4">
          <legend><span class="mono">${c.t('cafe.etape', { n: 4 })}</span> ${c.t('cafe.e4')}</legend>
          <fieldset class="choix"><legend>${c.t('cafe.motivation')}</legend>
            <div class="jetons">${MOTIVATIONS.map((m) => html`<label class="jeton jeton--choix"><input type="checkbox" name="motivation" value="${m}" data-ticket="pour" data-libelle-choix="${c.s(`motivations.${m}`)}"><span>${c.t(`motivations.${m}`)}</span></label>`)}</div>
          </fieldset>
          <p class="rgpd">${c.t('cafe.rgpd')} <span class="rgpd-lien">${c.t('cafe.rgpdLien')}</span></p>
        </fieldset>
        <div class="etapes-boutons">
          <button type="button" class="bouton bouton--contour" data-etape-precedente hidden>${c.t('cafe.precedent')}</button>
          <button type="button" class="bouton" data-etape-suivante>${c.t('cafe.suivant')}</button>
          <button type="submit" class="bouton" data-etape-envoyer hidden>${c.t('cafe.envoyer')}</button>
        </div>
        <p class="message-envoi" data-message-envoi role="status" hidden>${c.t('cafe.merci')}</p>
      </form>
    </div>
    <aside class="ticket" aria-label="${c.s('cafe.ticket')}" data-effet="ticket">
      <div class="ticket-papier">
        <p class="ticket-tete"><img src="/assets/images/cafe-enseigne-600.webp" alt="" width="84" height="84" loading="lazy"><span class="mono">${c.t('cafe.ticket')}</span></p>
        <p class="ticket-vide" data-ticket-vide>${c.t('cafe.ticketVide')}</p>
        <dl class="ticket-lignes mono">
          <div data-ligne="titre" hidden><dt>${c.t('cafe.ticketTitre')}</dt><dd></dd></div>
          <div data-ligne="lieu" hidden><dt>${c.t('cafe.ticketLieu')}</dt><dd></dd></div>
          <div data-ligne="date" hidden><dt>${c.t('cafe.ticketDate')}</dt><dd></dd></div>
          <div data-ligne="role" hidden><dt>${c.t('cafe.ticketRole')}</dt><dd></dd></div>
          <div data-ligne="pseudo" hidden><dt>${c.t('cafe.ticketPseudo')}</dt><dd data-anonyme="${c.s('cafe.ticketAnonyme')}"></dd></div>
          <div data-ligne="pour" hidden><dt>${c.t('cafe.ticketPour')}</dt><dd></dd></div>
        </dl>
        <p class="ticket-pied mono" aria-hidden="true">· · · · · · · · · · · · · · · ·</p>
      </div>
    </aside>
  </div>
</section>

<section class="appel" id="appel">
  <div class="conteneur appel-grille">
    <div>
      <h2 data-anime="lignes">${c.t('cafe.fin.titre')}</h2>
      <p data-anime>${c.t('cafe.fin.texte')}</p>
      <p data-anime>${c.lien('videos', { classe: 'bouton', texte: c.t('cafe.fin.action') })}</p>
    </div>
    <ul class="appel-miniatures" data-anime="cascade">${c.donnees.videos.slice(2, 5).map((x) => html`<li>${c.media({ nom: `videos/${x.image}`, alt: '', classe: 'appel-miniature', sizes: '(max-width: 760px) 30vw, 14vw' })}</li>`)}</ul>
  </div>
</section>
`;
