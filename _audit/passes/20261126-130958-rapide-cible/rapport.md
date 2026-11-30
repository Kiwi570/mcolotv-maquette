# Rapport d’audit

Projet : `mcolotv-maquette` · 26/11/2026 14:25:00 · 15 min · 6 page(s) · audit RAPIDE : ne vaut pas pour une livraison ciblé sur /,/videos,/cafe-bitume,/euro-truck-simulator-2,/contact,/404

## Résumé

- Statut : **35 échec(s)**
- Passe : `20261126-130958-rapide-cible` · version ?v=1
- Échecs : **35**
- À regarder : **22**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (2), mesures (36), films d’ouverture (10), films de transition (10), bords de l’écran (5), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (16), liens vers la page en cours (5), changements de hauteur (5), tient dans l’écran (2), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (15), souris immobile (2), vitesse (5), captures (1)

## Grille wouahou

| Point | État | Détail |
|---|---|---|
| 1. L’effet signature se manipule | ✗ absent | aucun data-grille="manipuler" sur l’accueil |
| 2. L’intro devient la page | ✗ absent | versObjet absent |
| 3. La transition reprend le motif | ✓ présent | voile en essuie-glace |
| 4. Quelque chose relie les sections et les pages | ✗ absent | sur aucune page |
| 5. Un titre fait l’événement sur chaque page | ✗ absent | sur aucune page |
| 6. La scène est un geste du métier | · sans objet | aucune scène épinglée marquée ni galerie générique |
| 7. L’action principale a un retour physique | ✗ absent | sur aucune page |

Le script vérifie les marques (`data-grille`, `data-iris-centre`, forme du voile, `versObjet`) ; la force et la justesse de chaque point se jugent sur les captures et les films.

## Échecs

### zone tactile sous 44 px (12)

- **zone tactile sous 44 px** — `/` — nav > ul > li:nth-of-type(4) > a « ETS2 » — 38 × 44 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — nav > ul > li:nth-of-type(3) > a « ETS2 » — 37 × 44 px _(844×390 normal)_
- **zone tactile sous 44 px** — `/404` — nav > ul > li:nth-of-type(4) > a « ETS2 » — 38 × 44 px _(390×844 normal, 390×844 sansJs, 844×390 normal, 320×568 sansJs, 390×844 sansWebgl)_
- **zone tactile sous 44 px** — `/404` — nav > ul > li:nth-of-type(3) > a « ETS2 » — 37 × 44 px _(844×390 normal)_
- **zone tactile sous 44 px** — `/cafe-bitume` — nav > ul > li:nth-of-type(4) > a « ETS2 » — 38 × 44 px _(390×844 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/cafe-bitume` — nav > ul > li:nth-of-type(3) > a « ETS2 » — 37 × 44 px _(844×390 normal)_
- **zone tactile sous 44 px** — `/contact` — nav > ul > li:nth-of-type(4) > a « ETS2 » — 38 × 44 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/contact` — nav > ul > li:nth-of-type(3) > a « ETS2 » — 37 × 44 px _(844×390 normal)_
- **zone tactile sous 44 px** — `/euro-truck-simulator-2` — nav > ul > li:nth-of-type(4) > a « ETS2 » — 38 × 44 px _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/euro-truck-simulator-2` — nav > ul > li:nth-of-type(3) > a « ETS2 » — 37 × 44 px _(844×390 normal)_
- **zone tactile sous 44 px** — `/videos` — nav > ul > li:nth-of-type(4) > a « ETS2 » — 38 × 44 px _(390×844 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/videos` — nav > ul > li:nth-of-type(3) > a « ETS2 » — 37 × 44 px _(844×390 normal)_

### contraste insuffisant (4)

- **contraste insuffisant** — `/` — div.ets-scene:nth-of-type(1) > div > p.ets-mots:nth-of-type(1) > span:nth-of-type(1) « LA ROUTE » — 1.19:1 (minimum 3:1) _(390×844 normal, 390×844 sansWebgl, 1366×768 normal, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/` — div.ets-scene:nth-of-type(1) > div > p.ets-mots:nth-of-type(1) > span:nth-of-type(2) « CONTINUE » — 1.19:1 (minimum 3:1) _(390×844 normal, 390×844 sansWebgl, 1366×768 normal, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/` — section#communaute > div.mots-geants:nth-of-type(1) > p.contour:nth-of-type(2) « ROUTIER · BITUME · CABINE · ROUTE · ROUTIER · BITU » — 1.54:1 (minimum 3:1) _(390×844 normal, 390×844 sansWebgl, 1366×768 normal, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/cafe-bitume` — div.histoire-form > ol.etapes-progres > li.actif:nth-of-type(1) > span « 1 » — 1.00:1 (minimum 4.5:1) _(390×844 normal, 844×390 normal, 1366×768 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_

### image non chargée (2)

- **image non chargée** — `/` — div.lecteur > div.lecteur-boite:nth-of-type(2) > div.lecteur-ecran:nth-of-type(2) > img.lecteur-image _(390×844 normal, 390×844 sansWebgl, 1366×768 normal, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **image non chargée** — `/videos` — div.lecteur > div.lecteur-boite:nth-of-type(2) > div.lecteur-ecran:nth-of-type(2) > img.lecteur-image _(1366×768 normal, 390×844 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_

### photo faible affichée en grand (4)

- **photo faible affichée en grand** — `/` — section#debut > figure.media.hero-media > picture > img « La route de nuit vue depuis la cabine d'un poids l » — grok/accueil-ouverture (4/5, faible, 100 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal, 1366×768 normal)_
- **photo faible affichée en grand** — `/` — section#cafe-bitume > figure.media.cafe-fond > picture > img « Un café fumant sur le comptoir d'un relais routier » — grok/accueil-cafe (4/5, faible, 100 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal, 1366×768 normal)_
- **photo faible affichée en grand** — `/` — section#fin > figure.media.fin-route-media > picture > img « Traînées de phares sur un échangeur d'autoroute à  » — grok/accueil-appel (4/5, faible, 100 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal, 1366×768 normal)_
- **photo faible affichée en grand** — `/404` — section#debut > figure.media.ouverture-404-media > picture > img « Une petite route de campagne qui s'arrête dans un  » — grok/page-404 (4/5, faible, 100 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal, 1366×768 normal)_

### accessibilité (axe) : color-contrast (1)

- **accessibilité (axe) : color-contrast** — `/` — .contour — Elements must meet minimum color contrast ratio thresholds _(390×844 normal, 1366×768 normal)_

### accessibilité (axe) : listitem (1)

- **accessibilité (axe) : listitem** — `/` — .carte-video[data-fx="vitesse"][data-fx-force="2"]:nth-child(1) ; .carte-video[data-fx="vitesse"][data-fx-force="2"]:nth-child(2) ; .carte-video[data-fx="vitesse"][data-fx-force="2"]:nth-child(3) — <li> elements must be contained in a <ul> or <ol> _(390×844 normal, 1366×768 normal)_

### premier écran : information clé hors de l’écran (3)

- **premier écran : information clé hors de l’écran** — `/404` — section#debut > div.conteneur.ouverture-404-texte > p.mono:nth-of-type(4) « contact@mcolotv.fr » _(320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/contact` — div.conteneur.ouverture-contact-grille > div.ouverture-texte:nth-of-type(1) > p.ouverture-actions:nth-of-type(2) > span.mono « Réponse par e-mail » _(844×390 normal, 320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/euro-truck-simulator-2` — section#debut > div.conteneur.ouverture-ets-texte:nth-of-type(1) > p.mono.ouverture-info:nth-of-type(4) « Skins de MrKalash62, notre skinneur préféré » _(390×844 sansJs, 320×568 sansJs)_

### premier écran : bouton principal hors de l’écran (1)

- **premier écran : bouton principal hors de l’écran** — `/contact` — div.conteneur.ouverture-contact-grille > div.ouverture-texte:nth-of-type(1) > p.ouverture-actions:nth-of-type(2) > a.bouton « ÉCRIRE À MCOLO » _(844×390 normal, 320×568 sansJs)_

### retour arrière : image isolée différente (flash) (1)

- **retour arrière : image isolée différente (flash)** — `/` — à 88 ms (films/retour-arrière-390.png) _(390×844 retour arrière)_

### lien profond (2)

- **lien profond** — `/ → /euro-truck-simulator-2#cartes` — section cachée sous l'en-tête (8 px) _(1366×768 lien profond)_
- **lien profond** — `/ → /euro-truck-simulator-2#mods` — section cachée sous l'en-tête (8 px) _(1366×768 lien profond)_

### ne tient pas dans l’écran (3)

- **ne tient pas dans l’écran** — `/` — section#ets2 > div.ets-scene:nth-of-type(1) > div > p.ets-mots:nth-of-type(1) « LA ROUTE CONTINUE » — coupé en bas de 4 px (à 4 % de la scène) _(1000×560 épinglé, 1366×768 épinglé)_
- **ne tient pas dans l’écran** — `/` — section#ets2 > div.ets-scene:nth-of-type(1) > div > p.ets-mots:nth-of-type(1) « LA ROUTE CONTINUE » — coupé en bas de 4 px (à 50 % de la scène) _(1000×560 épinglé, 1366×768 épinglé)_
- **ne tient pas dans l’écran** — `/` — section#ets2 > div.ets-scene:nth-of-type(1) > div > p.ets-mots:nth-of-type(1) « LA ROUTE CONTINUE » — coupé en bas de 4 px (à 96 % de la scène) _(1000×560 épinglé, 1366×768 épinglé)_

### section sans effet au défilement (1)

- **section sans effet au défilement** — `/euro-truck-simulator-2` — section#dlc.ets-blocs — aucun élément data-effet (bibliothèque : data-anime="lignes|mots|lettres|cascade|rideau", data-fx ; ou effet du projet marqué data-effet) _(1366×768 normal, 390×844 normal)_

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `cafe-bitume.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### grille : effet signature qui ne se manipule pas (point 1) (1)

- **grille : effet signature qui ne se manipule pas (point 1)** — `/` — aucun élément data-grille="manipuler" sur l’accueil : objet à attraper, faire tourner ou glisser (module objet-a-faire-tourner, lumiere-au-pointeur…)

### grille : l’intro ne finit pas sur la page (point 2) (1)

- **grille : l’intro ne finit pas sur la page (point 2)** — versObjet(tl, …) absent de assets/js : l’intro doit finir sur l’objet d’ouverture (socle : import { versObjet } from './socle/index.js')

### grille : rien ne relie les sections (point 4) (1)

- **grille : rien ne relie les sections (point 4)** — sur aucune page : élément du métier qui relie les sections et les pages (fil dans la marge, objet unique qui change, lumière qui passe, carte, folio, frise), marqué data-grille="fil"

### grille : aucun titre ne fait l’événement (point 5) (1)

- **grille : aucun titre ne fait l’événement (point 5)** — sur aucune page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"

### grille : action principale sans retour physique (point 7) (1)

- **grille : action principale sans retour physique (point 7)** — ajout au panier, réservation, envoi ou filtre : quelque chose de l’objet part, se pose ou se transforme (module envol-vers-le-panier, tampon « reçu »), marqué data-grille="retour"

### texte de contenu sous 13 px (ordinateur) (10)

- **texte de contenu sous 13 px (ordinateur)** — `/` — section#debut > figure.media.hero-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.ecran-dashcam:nth-of-type(2) > a.ecran-dashcam-lien > span.ecran-hud > span.hud-temps.mono:nth-of-type(3) « 00:00 / 20:03 » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#cafe-bitume > figure.media.cafe-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#fin > figure.media.fin-route-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/404` — section#debut > figure.media.ouverture-404-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/cafe-bitume` — div.conteneur.ouverture-cafe-grille > div.ouverture-cafe-visuel:nth-of-type(2) > figure.media.ouverture-cafe-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/cafe-bitume` — form.formulaire > fieldset.etape.active:nth-of-type(1) > legend > span.mono « ÉTAPE 1 SUR 4 » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/contact` — div.ouverture-texte:nth-of-type(1) > dl.adresses > div:nth-of-type(2) > dt.mono « POUR TOUTE OPPORTUNITÉ » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/contact` — div.conteneur.ouverture-contact-grille > div.ouverture-contact-visuel:nth-of-type(2) > figure.media.ouverture-contact-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/videos` — div.conteneur.ouverture-videos-grille:nth-of-type(1) > div.ouverture-videos-visuel:nth-of-type(2) > figure.media.ouverture-videos-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_

### section sans visuel (2)

- **section sans visuel** — `/cafe-bitume` — section#appel « EN ATTENDANT, UNE VIDÉO ? Les épisodes DASHCAM son » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(844×390 normal, 320×568 sansJs)_
- **section sans visuel** — `/euro-truck-simulator-2` — section#appel « LE RESTE DU TEMPS, C'EST LA VRAIE ROUTE La série D » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(844×390 normal, 320×568 sansJs)_

### rechargement au milieu de la page (2)

- **rechargement au milieu de la page** — `/cafe-bitume` — écran différent à la même position après rechargement (6.6 %), voir comparaisons/rechargement-cafe-bitume-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/contact` — écran différent à la même position après rechargement (7.8 %), voir comparaisons/rechargement-contact-*.png _(1366×768)_

### effet qui ne bouge pas au défilement (1)

- **effet qui ne bouge pas au défilement** — `/` — div.convoi — convoi : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(390×844 normal)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 1 étape(s) notée(s), 8 min de travail pour 20 min de budget, 1 min d’attente de l’utilisateur.
- Audit rapide : étapes lourdes sur /, /cafe-bitume, /contact, /euro-truck-simulator-2, /videos.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture / (1366×768) : 2289 ms depuis le premier octet
- Ouverture /cafe-bitume (1366×768) : 2229 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2178 ms depuis le premier octet
- Ouverture /euro-truck-simulator-2 (1366×768) : 2219 ms depuis le premier octet
- film de l'ouverture /euro-truck-simulator-2 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /videos (1366×768) : 2132 ms depuis le premier octet
- Ouverture / (390×844) : 2284 ms depuis le premier octet
- film de l'ouverture / 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /cafe-bitume (390×844) : 2250 ms depuis le premier octet
- Ouverture /contact (390×844) : 2146 ms depuis le premier octet
- Ouverture /euro-truck-simulator-2 (390×844) : 2238 ms depuis le premier octet
- film de l'ouverture /euro-truck-simulator-2 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /videos (390×844) : 2190 ms depuis le premier octet
- bords de l’écran /cafe-bitume 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 246 images d’intro, 17 de voile et 123 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran /cafe-bitume : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /euro-truck-simulator-2 : aucune section épinglée ou plein écran.
- Tient dans l'écran /videos : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 1 % d'images lentes sur 525, tâche la plus longue 0 ms
- Fluidité /cafe-bitume 1366×768 (molette) : 0 % d'images lentes sur 136, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 175, tâche la plus longue 0 ms
- Fluidité /euro-truck-simulator-2 1366×768 (molette) : 0 % d'images lentes sur 235, tâche la plus longue 0 ms
- Fluidité /videos 1366×768 (molette) : 0 % d'images lentes sur 239, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1426, tâche la plus longue 0 ms
- Fluidité /cafe-bitume 390×844 (doigt) : 0 % d'images lentes sur 1345, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1346, tâche la plus longue 0 ms
- Fluidité /euro-truck-simulator-2 390×844 (doigt) : 0 % d'images lentes sur 1340, tâche la plus longue 0 ms
- Fluidité /videos 390×844 (doigt) : 0 % d'images lentes sur 1337, tâche la plus longue 0 ms
- Vitesse / : 0.70 s de calcul au chargement (téléphone ralenti).
- Vitesse /cafe-bitume : 0.41 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.41 s de calcul au chargement (téléphone ralenti).
- Vitesse /euro-truck-simulator-2 : 0.37 s de calcul au chargement (téléphone ralenti).
- Vitesse /videos : 0.46 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --rapide --seulement=fichiers,mesures,films,parcours,ecran,mouvement
```
