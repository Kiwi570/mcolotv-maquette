# MColoTV · maquette

Maquette du futur site de MColoTV (www.mcolotv.fr), direction « Cabine de nuit » : bitume, feux ambrés, ligne blanche.
Adresse de présentation : https://mcolotv-maquette.vercel.app

## Pages

| Page | Ouverture | Contenu |
|---|---|---|
| Accueil | La route de nuit derrière le pare-brise (« Touchez le pare-brise ») ; intro à l'essuie-glace | Dernière vidéo dans un écran de dashcam, qui conduit (chaînes et Kit PL), épisodes précédents (flèches), le verdict du bitume (jeu), Café Bitume, Euro Truck Simulator 2, partenaires, appel final |
| Vidéos | Titre et cabine filmée côte à côte, ruban de miniatures | Vidéo à la une, fil de 24 vidéos filtrable par thème (`?theme=`), recherche, visionneuse qui lance la vidéo en un clic, lien propre (`/videos?v=ID`) |
| Café Bitume | Enseigne, titre, gobelet qui fume | Formulaire en quatre étapes (simulé) et ticket de comptoir rempli en direct ; `?role=motard` préremplit le rôle |
| Euro Truck Simulator 2 | Capture des skins de MrKalash62 en plein cadre | Skins, DLC chez Eneba, Grand Utopia Maps, mods de L7CFox, dernières actus ETS |
| Contact | Micro de la CB et ses ondes | Adresses à copier, formulaire simulé (`?sujet=partenariat`), partenaires, réseaux |
| 404 | La route qui finit dans un champ | Retour à l'accueil |

Pages du site actuel non reprises dans cette version (disponibles en v2) : MConnect, Giveaway (page à part), Cinéma, Setup, Kit PL (page à part), Partenaires (page à part), le blog d'actus complet.

## Ce que le client doit fournir (à compléter)

- Mentions légales : éditeur (nom, statut), directeur de la publication, adresse ou moyen de contact, SIRET si une activité est déclarée.
- Hébergeur du futur site : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (adresse relevée le 26 novembre 2026).
- Politique de confidentialité (le formulaire du Café Bitume et celui du contact recueillent des données).
- Crédits des illustrations générées : les grandes images de route, de cabine, de café, de CB et de la 404 sont des illustrations générées (mention « Illustration générée » à garder sur le site final).
- Informations retirées ou remplacées faute de source sur le site actuel :
  - durées des vidéos DASHCAM 3 à 14 (non affichées) ;
  - liste détaillée des DLC (remplacée par un lien vers Eneba) ;
  - noms et liens exacts des objets du Kit PL (noms génériques tirés des photos, pas de lien) ;
  - lien de la chaîne SMColo (non repris) ;
  - adresses des articles du blog (les actus ETS sont affichées sans lien).

## À la mise en ligne définitive

- Retirer : `noindex` (balise robots dans `source/gabarits/commun.mjs` et en-tête X-Robots-Tag dans `vercel.json`), les formulaires simulés (Café Bitume, contact), les mentions « à compléter » du pied de page une fois les pages légales écrites.
- Garder : la mention « Illustration générée » sur les images créées par IA.
- La visionneuse charge le lecteur YouTube (youtube-nocookie.com) seulement quand le visiteur lance la vidéo : clic sur une miniature, ou bouton « Lancer la vidéo » quand il arrive par un lien `/videos?v=ID`.
- Le verdict du bitume affiche des votes simulés : à brancher sur un vrai vote (ou à retirer) à la mise en ligne définitive.
- Le giveaway n'apparaît sur l'accueil que quand il est ouvert : `giveaway.ouvert` dans `donnees/site.json`.

## Travailler sur la maquette

- Textes : `donnees/textes/fr.json` ; vidéos : `donnees/videos.json` (thèmes du filtre dans `themes`) ; Kit PL : `donnees/kit.json` ; ETS2 : `donnees/ets.json`.
- Générer les pages : `node outils/generer.mjs` (ne jamais modifier les pages `.html` à la main).
- Images : `plan-images.json`, puis le pipeline de la bibliothèque (`produire.mjs`, `partage.mjs`).
- Audit : `node _audit/audit.mjs` (standard), `--complet` pour la version finale.
