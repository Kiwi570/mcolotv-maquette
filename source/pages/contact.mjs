/* Contact et partenaires : adresses en texte à copier, formulaire simulé (?sujet=partenariat), partenaires, réseaux. */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'contact', fichier: 'contact', imagePartage: 'grok/contact-ouverture-1024.webp' };
const ext = (href, contenu, classe = '') => html`<a href="${href}" target="_blank" rel="noopener"${classe ? brut(` class="${classe}"`) : ''}>${contenu}</a>`;
const SUJETS = ['partenariat', 'cafe', 'ets', 'autre'];
const LIB = { partenariat: 'sujetPartenariat', cafe: 'sujetCafe', ets: 'sujetEts', autre: 'sujetAutre' };

export default (c) => {
  const r = c.site.reseaux;
  return html`
<section class="page-ouverture ouverture-contact" id="debut">
  <div class="conteneur ouverture-contact-grille">
    <div class="ouverture-texte">
      <p class="surtitre" data-anime="gsap"><span class="rec-point" aria-hidden="true"></span>${c.t('contact.sur')}</p>
      <h1 class="titre-page" data-anime="gsap"><span class="hero-ligne-masque"><span class="hero-ligne">${c.t('contact.titre1')}</span></span><span class="hero-ligne-masque"><span class="hero-ligne accent">${c.t('contact.titre2')}</span></span></h1>
      <p class="ouverture-actions" data-anime="gsap"><a class="bouton" href="#ecrire" data-action-principale>${c.t('contact.formTitre')}</a><span class="mono" data-info-cle>${c.t('contact.info')}</span></p>
      <dl class="adresses masque-ecran-tres-bas masque-petit" data-anime="gsap">
        <div><dt class="mono">${c.t('contact.general')}</dt><dd><span class="selection">${c.site.contact.email}</span> <button type="button" class="copier" data-copier="${c.site.contact.email}" data-copie="${c.s('commun.copie')}">${c.t('commun.copier')}</button></dd></div>
        <div><dt class="mono">${c.t('contact.collab')}</dt><dd><span class="selection">${c.site.contact.emailCollab}</span> <button type="button" class="copier" data-copier="${c.site.contact.emailCollab}" data-copie="${c.s('commun.copie')}">${c.t('commun.copier')}</button></dd></div>
      </dl>
    </div>
    <div class="ouverture-contact-visuel" data-iris-centre data-effet="cb">
      ${c.media({ nom: 'grok/contact-ouverture', alt: c.s('contact.alt'), cadrage: '50% 50%', priorite: true, classe: 'ouverture-contact-media', sizes: '(max-width: 760px) 100vw, 40vw' })}
      <span class="ondes" aria-hidden="true" data-audit-ignorer><i></i><i></i><i></i></span>
    </div>
  </div>
</section>

<section class="ecrire clair" id="ecrire">
  <div class="conteneur ecrire-grille">
    <div>
      <h2 data-anime="lignes">${c.t('contact.formTitre')}</h2>
      <form class="formulaire" data-formulaire novalidate data-anime>
        <div class="champ"><label for="c-sujet">${c.t('contact.sujet')}</label><select id="c-sujet" name="sujet">${SUJETS.map((s) => html`<option value="${s}">${c.t(`contact.${LIB[s]}`)}</option>`)}</select></div>
        <div class="champs-2">
          <div class="champ"><label for="c-nom">${c.t('contact.nom')}</label><input id="c-nom" name="nom" required autocomplete="name"></div>
          <div class="champ"><label for="c-email">${c.t('contact.email')}</label><input id="c-email" name="email" type="email" required autocomplete="email"></div>
        </div>
        <div class="champ"><label for="c-message">${c.t('contact.message')}</label><textarea id="c-message" name="message" rows="5" required></textarea></div>
        <p class="rgpd">${c.t('contact.rgpd')} <span class="rgpd-lien">${c.t('contact.rgpdLien')}</span></p>
        <p><button type="submit" class="bouton">${c.t('contact.envoyer')}</button></p>
        <p class="message-envoi" data-message-envoi role="status" data-texte="${c.s('contact.envoye')}" hidden>${c.t('contact.envoye')}</p>
      </form>
    </div>
    <aside class="contact-cote">
      <div class="contact-bloc contact-bloc--partenaire" id="collaborer" data-anime>
        <h3>${c.t('contact.devenirTitre')}</h3>
        <p>${c.t('contact.devenirTexte')}</p>
        <ul class="formats">
          <li><span class="mono">01</span><span>${c.t('contact.format1')}</span></li>
          <li><span class="mono">02</span><span>${c.t('contact.format2')}</span></li>
          <li><span class="mono">03</span><span>${c.t('contact.format3')}</span></li>
        </ul>
        <p><span class="selection">${c.site.contact.emailCollab}</span></p>
      </div>
      <div class="contact-bloc" data-anime>
        <h3>${c.t('contact.partenairesTitre')}</h3>
        <p class="bloc-ets-logo bloc-ets-logo--sombre"><img src="/assets/images/partenaires/eneba-300.webp" alt="Eneba" width="200" height="62" loading="lazy"></p>
        <p>${c.t('contact.eneba')}</p>
        <p>${ext(r.eneba, 'eneba.com', 'lien-fleche')}</p>
      </div>
      <div class="contact-bloc" data-anime>
        <h3>${c.t('contact.reseauxTitre')}</h3>
        <ul class="liste-simple">
          <li>${ext(r.youtube, 'YouTube @mcolotv', 'lien-fleche')}</li>
          <li>${ext(r.youtubeMcolo, 'YouTube @mcolo', 'lien-fleche')}</li>
          <li>${ext(r.instagram, 'Instagram @mcolooff', 'lien-fleche')}</li>
        </ul>
      </div>

    </aside>
  </div>
</section>

<section class="appel" id="appel">
  <div class="conteneur appel-grille">
    <div>
      <h2 data-anime="lignes">${c.t('contact.fin.titre')}</h2>
      <p data-anime>${c.t('contact.fin.texte')}</p>
      <p data-anime>${c.lien('cafe-bitume', { classe: 'bouton', texte: c.t('contact.fin.action') })}</p>
    </div>
    <p class="appel-enseigne" data-effet="neon"><img src="/assets/images/cafe-enseigne-600.webp" alt="Café Bitume" width="300" height="300" loading="lazy"></p>
  </div>
</section>
`;
};
