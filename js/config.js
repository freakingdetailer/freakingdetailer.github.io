/* =====================================================================
   CONFIGURATION CENTRALE DU SITE
   ===================================================================== */

/* ---- 1. DOSSIERS DES IMAGES ---- */
const D = {
  logo: "assets/images/logo/",
  hero: "assets/images/hero/",
  vehicules: "assets/images/vehicles/",
  services: "assets/images/services/",
  galerie: "assets/images/gallery/",
  avantApres: "assets/images/before-after/",
  videos: "assets/videos/"
};

window.CONFIG = {
  dossiers: D,

  /* ---- 2. ENTREPRISE ---- */
  nom: "Freaking Detailer",
  logo: D.logo + "logo.jpg",

  /* ---- 3. COORDONNÉES ---- */
  telephone: "+261 38 82 675 99",
  whatsapp: "261388267599",      // format international
  email: "kantonias@gmail.com",
  adresse: "Foodzania Ambohitrarahaba",
  reseaux: [{ nom: "Instagram", url: "https://www.instagram.com/kan_asss" }, { nom: "Facebook", url: "https://www.facebook.com/freakingdetailer" }, { nom: "Facebook", url: "https://www.tiktok.com/@freakingdetailer" }],
  horaires: [["Lundi – Samedi", "7h00 – 18h00"], ["NB", "Sur rendez-vous uniquement"], ["Dimanche et jours fériés", "Fermé"]],
  mapsEmbed: "",                // URL « Intégrer une carte » de Google Maps

  /* ---- 4. COULEURS ---- */
  couleurs: {
    "--bleu-petrole": "#2E7D90",
    "--bleu-profond": "#17647E",
    "--turquoise": "#3DA6AB",
    "--creme": "#F4EEE0",
    "--noir": "#010300",
    "--anthracite": "#222121"
  },

  /* ---- 5. PHOTOS ET VIDÉOS DE LA PAGE D'ACCUEIL ---- */
  images: {
    hero: D.hero + "cayenne.png",
    presentation: D.galerie + "freaking.jpg",
    r8: D.vehicules + "r8.jpg",
    brabus: D.vehicules + "demon.jpg",
    avant: D.avantApres + "avantt.jpeg",
    apres: D.avantApres + "apress.jpeg"
  },
  videos: {
   // hero: D.videos + "video.mkv"
  },

  /* ---- 6. TEXTES DE LA PAGE D'ACCUEIL ---- */
  textes: {
    heroTitre: "L'EXCELLENCE AUTOMOBILE\nSE CACHE DANS LES DÉTAILS.",
    heroTexte: "Bien plus qu'un simple lavage. Découvrez l'art du detailing automobile et redonnez à votre véhicule tout son éclat.",
    boutonPrestations: "DÉCOUVRIR NOS PRESTATIONS",
    boutonRdv: "PRENDRE RENDEZ-VOUS",
    presTitre: "BIEN PLUS QU'UN SIMPLE LAVAGE.",
    presTexte: "Chez Freaking Detailer, chaque véhicule mérite une attention particulière. Nous associons précision, savoir-faire et produits professionnels pour sublimer votre automobile.",
    prestationsTitre: "NOS PRESTATIONS",
    vehiculesTitre: "LES BELLES MÉCANIQUES MÉRITENT UN SOIN D'EXCEPTION.",
    avantApresTitre: "AVANT / APRÈS",
    engagementsTitre: "NOS ENGAGEMENTS",
    ctaTitre: "PRÊT À REDONNER DE L'ÉCLAT À VOTRE VÉHICULE ?"
  },
  engagements: ["Précision et minutie", "Produits professionnels", "Travail de qualité", "Attention à chaque détail"],

  /* ---- 7. PRESTATIONS ---- */
  services: [
    { id: "interieur", titre: "Detailing intérieur", img: D.services + "interieur.jpeg", duree: "À définir",
      desc: "Nettoyage en profondeur des sièges, cuirs, plastiques, tapis et vitres intérieures.",
      avantages: ["Habitacle assaini", "Cuir nourri et protégé"], etapes: ["Aspiration", "Nettoyage des surfaces"] },
    { id: "Extérieur", titre: "Néttoyage extérieur", img: D.services + "exterieur.jpg", duree: "À définir",
      desc: "Nettoyage approfondi de la carrosserie pour éliminer les saletés, poussières et résidus de la route.",
      avantages: ["Reflets nets", "Éclat retrouvé"], etapes: ["Shampoing mousse", "Lavage haute pression"] },
    { id: "Moteur", titre: "Nettoyage et dégraissage moteur", img: D.services + "moteur.jpg", duree: "À définir",
      desc: "Nettoyage miutieux du compartiment moteur à l'aide d'un produit dégraissant",
      avantages: ["Un moteur comme neuf"], etapes: ["Pulveriser un produit dégraissant", "Rincer à haute pression", "Passer la soufflette"] },
    { id: "Finition", titre: "Sechage et finition prenium", img: D.services + "finition.jpg", duree: "À définir",
      desc: "Chaque détail compte, sechage à l'air comprimé dans les moindres recoins, essuyage minutieux à la micro fibre.",
      avantages: ["Finition homogène"], etapes: ["Intérieur", "Extérieur", "Contrôle final"] }
  ],

  /* ---- 8. FORFAITS ET TARIFS ---- */
  forfaits: [
    { nom: "ESSENTIELLE", desc: "L'entretien soigné de l'habitacle.", inclus: ["Detailing intérieur"], duree: "À définir", tarif: "Sur devis" },
    { nom: "PREMIUM", desc: "Le traitement ultime.", inclus: ["Detailing complet", "Intérieur, extérieur et moteur"], duree: "À définir", tarif: "Sur devis" },
    { nom: "FINITION", desc: "La finition haut de gamme.", inclus: ["Séchage à l'air comprimé", "Essuyage de finition et contrôle qualité final"], duree: "", tarif: "" },
  ]
};
