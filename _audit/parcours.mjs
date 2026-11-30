/* Parcours propres à MColoTV : filtres et recherche du fil, visionneuse (ouverture, lien propre, Échap),
   formulaire en étapes du Café Bitume (erreur, étapes, ticket, double envoi), rôle prérempli. */
export default async function ({ contexte, attendrePret, attendre, BASE, R, T }) {
  for (const taille of ['390×844', '1366×768']) {
    const { ctx, page } = await contexte({ taille: T(taille) });
    try {
      /* Fil des vidéos : filtre Dashcam, recherche sans accents. */
      await page.goto(BASE + '/videos', { waitUntil: 'load' });
      await attendrePret(page);
      await page.click('[data-fil-filtre="materiel"]');
      await attendre(500);
      let n = await page.locator('.carte-video--fil:not([hidden])').count();
      if (n !== 1) R.echec('fil des vidéos', `filtre Matériel : ${n} vidéo(s) au lieu de 1`, { page: '/videos', taille });
      if (!/serie=materiel/.test(page.url())) R.echec('fil des vidéos', 'le filtre n’est pas gardé dans l’adresse', { page: '/videos', taille });
      await page.click('[data-fil-filtre="tout"]');
      await page.fill('[data-fil-recherche]', 'NEIGE');
      await attendre(600);
      n = await page.locator('.carte-video--fil:not([hidden])').count();
      if (n !== 1) R.echec('fil des vidéos', `recherche « NEIGE » : ${n} vidéo(s) au lieu de 1 (Premières neiges)`, { page: '/videos', taille });
      await page.fill('[data-fil-recherche]', '');
      await attendre(400);

      /* Visionneuse : ouverte depuis une carte, fermée par Échap, focus rendu. */
      await page.locator('.carte-video--fil a').first().click();
      await attendre(600);
      if (await page.locator('[data-lecteur-fenetre]').isHidden()) R.echec('visionneuse', 'ne s’ouvre pas depuis la carte', { page: '/videos', taille });
      await page.keyboard.press('Escape');
      await attendre(400);
      if (await page.locator('[data-lecteur-fenetre]').isVisible()) R.echec('visionneuse', 'ne se ferme pas avec Échap', { page: '/videos', taille });

      /* Lien propre d'une vidéo. */
      await page.goto(BASE + '/videos?v=mysFC-FHMzo', { waitUntil: 'load' });
      await attendrePret(page);
      await attendre(800);
      const titre = await page.locator('[data-lecteur-titre]').textContent();
      if (!(await page.locator('[data-lecteur-fenetre]').isVisible()) || !/Police/.test(titre || '')) R.echec('visionneuse', 'le lien ?v=ID n’ouvre pas la bonne vidéo', { page: '/videos?v=…', taille });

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
