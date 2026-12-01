# FREAKING DETAILER

##
| Nom, logo, coordonnées, couleurs, textes d'accueil, prestations, tarifs, photos, vidéo | `js/config.js` |
| Les photos de la galerie | `js/gallery.js` |
| L'apparence (tailles, polices, espacements) | `css/style.css` |
| Le titre de l'onglet et la description Google d'une page | l'en-tête (`<head>`) de chaque fichier `.html` |

## 1. Ajouter une photo à la galerie
1. Copiez votre photo dans le bon dossier, par exemple `assets/images/vehicles/audi-r8/r8.jpg`.
2. Ouvrez `js/gallery.js` et copiez-collez une ligne du tableau `GALERIE`, puis modifiez-la :
   `{ src: D.vehicules + "audi-r8/r8.jpg", vehicule: "Audi R8", categorie: "Audi R8", description: "Polissage de la carrosserie" },`

## 2. Remplacer une photo
- **Méthode :** copiez la nouvelle photo dans le même dossier avec **exactement le même nom** que l'ancienne (acceptez de remplacer).
- Photo principale d'accueil : déposez-la dans `assets/images/hero/` puis modifiez `hero: D.hero + "audi-r8.jpg"` dans `js/config.js`.

## 3. Supprimer une photo
1. Supprimez une ligne dans `js/gallery.js` (pour la galerie) ou changez la ligne dans `js/config.js`.

## 4. Ajouter une vidéo
1. Dans `js/config.js`, rubrique `videos`, écrivez : `hero: D.videos + "hero.mp4"`.
2. La vidéo remplace la photo du hero. Pour revenir à la photo, remettez `hero: ""`.

## 5. Modifier les tarifs
Dans `js/config.js`, rubrique `forfaits`, changez `tarif` :
`tarif: "à partir de 150 €"` (ou `"Sur devis"`). Les durées se changent avec `duree`.

## 6. Modifier les prestations
Dans `js/config.js`, rubrique `services`. Chaque prestation est un bloc `{ … }` avec : `id`, `titre`, `img`, `duree`, `desc`, `avantages`, `etapes`.

## 7. Couleurs, nom, logo et coordonnées (`js/config.js`)
- **Couleurs :** rubrique `couleurs` (codes `#RRGGBB`). Les polices, tailles `:root` en haut de `css/style.css`.
- **Logo :** `assets/images/logo/logo.jpg`
- **Coordonnées :** `telephone`, `email`, `adresse`, `reseaux`, `horaires`.
- **WhatsApp :** `whatsapp`, au format international sans + ni espace
- **Carte Google Maps :** Google Maps > Partager > Intégrer une carte, `src` dans `mapsEmbed`.
- **Textes de l'accueil :** rubrique `textes` et `engagements`.