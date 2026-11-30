/* Parcours propres à MColoTV : filtres par thème et recherche du fil, visionneuse (lecture en un clic, lien propre, Échap),
   verdict du bitume (réponse, résultats), flèches des épisodes, formulaire en étapes du Café Bitume
   (erreur, étapes, ticket, double envoi), rôle prérempli. */
export default async function ({ contexte, attendrePret, attendre, BASE, R, T }) {
  for (const taille of ['390×844', '1366×768']) {
    const { ctx, page } = await contexte({ taille: T(taille) });
    try {
      /* Accueil : verdict du bitume (une réponse affiche les votes et l'explication), flèches des épisodes. */
      await page.goto(BASE + '/', { waitUntil: 'load' });
      await attendrePret(page);
      await page.locator('#verdict').scrollIntoViewIfNeeded();
      await page.click('[data-reponse="voiture"]');
      await attendre(700);
      if (!(await page.locator('.verdict-resultat').isVisible())) R.echec('verdict du bitume', 'aucun résultat après une réponse', { page: '/', taille });
      if (!/Bonne/.test((await page.locator('[data-verdict-titre]').textContent()) || '')) R.echec('verdict du bitume', 'la bonne réponse n’est pas reconnue', { page: '/', taille });
      if (taille === '1366×768') {
        await page.locator('#episodes').scrollIntoViewIfNeeded();
        const x0 = await page.locator('.convoi-piste').evaluate((e) => e.scrollLeft);
        await page.click('[data-convoi="1"]');
        await attendre(900);
        const x1 = await page.locator('.convoi-piste').evaluate((e) => e.scrollLeft);
        if (!(x1 > x0)) R.echec('épisodes', 'la flèche ne fait pas avancer la rangée', { page: '/', taille });
      }

      /* Fil des vidéos : filtre par thème, recherche sans accents. */
      await page.goto(BASE + '/videos', { waitUntil: 'load' });
      await attendrePret(page);
      await page.click('[data-fil-filtre="solidarite"]');
      await attendre(500);
      let n = await page.locator('.carte-video--fil:not([hidden])').count();
      if (n !== 4) R.echec('fil des vidéos', `thème Partage de la route : ${n} vidéo(s) au lieu de 4`, { page: '/videos', taille });
      if (!/theme=solidarite/.test(page.url())) R.echec('fil des vidéos', 'le filtre n’est pas gardé dans l’adresse', { page: '/videos', taille });
      await page.click('[data-fil-filtre="tout"]');
      await page.fill('[data-fil-recherche]', 'NEIGE');
      await attendre(600);
      n = await page.locator('.carte-video--fil:not([hidden])').count();
      if (n !== 1) R.echec('fil des vidéos', `recherche « NEIGE » : ${n} vidéo(s) au lieu de 1 (Premières neiges)`, { page: '/videos', taille });
      await page.fill('[data-fil-recherche]', '');
      await attendre(400);

      /* Visionneuse : ouverte depuis une carte avec la lecture lancée (1 clic), fermée par Échap, focus rendu. */
      await page.locator('.carte-video--fil a').first().click();
      await attendre(600);
      if (await page.locator('[data-lecteur-fenetre]').isHidden()) R.echec('visionneuse', 'ne s’ouvre pas depuis la carte', { page: '/videos', taille });
      if (!(await page.locator('[data-lecteur-ecran] iframe').count())) R.echec('visionneuse', 'la lecture ne se lance pas au clic sur la miniature', { page: '/videos', taille });
      await page.keyboard.press('Escape');
      await attendre(400);
      if (await page.locator('[data-lecteur-fenetre]').isVisible()) R.echec('visionneuse', 'ne se ferme pas avec Échap', { page: '/videos', taille });

      /* Lien propre d'une vidéo. */
      await page.goto(BASE + '/videos?v=mysFC-FHMzo', { waitUntil: 'load' });
      await attendrePret(page);
      await attendre(800);
      const titre = await page.locator('[data-lecteur-titre]').textContent();
      if (!(await page.locator('[data-lecteur-fenetre]').isVisible()) || !/Police/.test(titre || '')) R.echec('visionneuse', 'le lien ?v=ID n’ouvre pas la bonne vidéo', { page: '/videos?v=…', taille });
      if (await page.locator('[data-lecteur-ecran] iframe').count()) R.echec('visionneuse', 'le lien ?v=ID charge YouTube sans geste du visiteur', { page: '/videos?v=…', taille });

      /* Café Bitume : rôle prérempli, champ obligatoire, étapes, ticket, double envoi. */
      await page.goto(BASE + '/cafe-bitume?role=motard#histoire', { waitUntil: 'load' });
      await attendrePret(page);
      await page.click('[data-etape-suivante]');
      await attendre(300);
      if (!(await page.locator('#h-titre-err').textContent()).trim()) R.echec('Café Bitume', 'aucune erreur quand le titre manque', { page: '/cafe-bitume', taille });
      await page.fill('#h-titre', 'Le camping-car à contresens');
      await page.fill('#h-recit', 'Un récit de test assez long pour passer.');
      await attendre(200);
      const ticket = await page.locator('[data-ligne="titre"] dd').textContent();
      if (!/camping-car/.test(ticket || '')) R.echec('Café Bitume', 'le ticket ne reprend pas le titre', { page: '/cafe-bitume', taille });
      await page.click('[data-etape-suivante]');
      await attendre(500);
      if (!(await page.locator('input[name="role"][value="motard"]').isChecked())) R.echec('Café Bitume', '?role=motard ne préremplit pas le rôle', { page: '/cafe-bitume', taille });
      await page.click('[data-etape-suivante]'); await attendre(500);
      await page.click('[data-etape-suivante]'); await attendre(500);
      await page.click('[data-etape-envoyer]');
      await attendre(300);
      if (!(await page.locator('[data-etape-envoyer]').isDisabled())) R.echec('Café Bitume', 'le bouton d’envoi reste actif (double envoi possible)', { page: '/cafe-bitume', taille });
      if (await page.locator('[data-message-envoi]').isHidden()) R.echec('Café Bitume', 'aucun message après l’envoi simulé', { page: '/cafe-bitume', taille });
    } catch (err) {
      R.echec('parcours MColoTV', `arrêté : ${String(err.message || err).slice(0, 160)}`, { taille });
    } finally { await ctx.close(); }
  }
}
