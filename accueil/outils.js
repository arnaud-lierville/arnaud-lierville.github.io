/*
  La liste des outils de la page d'accueil.
  Pour ajouter un outil : copier un bloc { ... }, le coller à sa place et changer les valeurs.

  theme   : un des identifiants de THEMES
  niveaux : 1, 2, 3, 4 pour les cycles, "lycée" pour le lycée
  image   : un fichier du dossier accueil/vignettes (800 x 450 pixels)
  nouveau : date d'arrivée, "AAAA-MM-JJ", pour afficher la pastille « Nouveau » (facultatif)
  maj     : { date: "AAAA-MM-JJ", texte: "ce qui change" } pour la pastille « Mis à jour » (facultatif)
            À remplir seulement quand le changement compte pour un enseignant.

  Les pastilles disparaissent toutes seules au bout de DUREE_PASTILLES mois.
  Si un outil a les deux, « Nouveau » l'emporte.
*/

const DUREE_PASTILLES = 3;

const THEMES = [
  { id: "nombres",      nom: "Nombres et numération",    court: "Nombres",              fort: "#1668b8", clair: "#45a9f5" },
  { id: "operations",   nom: "Calcul et opérations",     court: "Calcul",               fort: "#2c7a2a", clair: "#6abd45" },
  { id: "fractions",    nom: "Fractions et décimaux",    court: "Fractions",            fort: "#bf3038", clair: "#ff6b6e" },
  { id: "problemes",    nom: "Résolution de problèmes",  court: "Problèmes",            fort: "#a34f00", clair: "#ffa04d" },
  { id: "geometrie",    nom: "Géométrie et mesures",     court: "Géométrie et mesures", fort: "#7140b0", clair: "#c69cff" },
  { id: "probabilites", nom: "Probabilités",             court: "Probabilités",         fort: "#0b7280", clair: "#4cc9d6" }
];

const SITE = "https://arnaud-lierville.github.io/";
const GEOGEBRA = "https://www.geogebra.org/classic/";

const OUTILS = [
  // Nombres et numération
  { theme: "nombres", nom: "Les réglettes", texte: "Assembler des réglettes de 1 à 10", niveaux: [1, 2], lien: SITE + "rod-plus.html", image: "reglettes.webp" },
  { theme: "nombres", nom: "Numicons", texte: "Assembler des plaques à trous, de 1 à 10", niveaux: [1, 2], lien: SITE + "numicons.html", image: "numicons.webp" },
  { theme: "nombres", nom: "Fourmillion", texte: "Dénombrer des centaines d’œufs en les rangeant par 10", niveaux: [2, 3], lien: SITE + "fourmillion/", image: "fourmillion.webp", nouveau: "2026-12-25" },
  { theme: "nombres", nom: "Le multibase", texte: "Grouper des cubes, des barres et des plaques", niveaux: [2, 3], lien: SITE + "multibase.html", image: "multibase.webp" },
  { theme: "nombres", nom: "L’abaque", texte: "Grouper ou casser des jetons, multiplier ou diviser par 10", niveaux: [2, 3], lien: SITE + "abacus.html", image: "abaque.webp" },
  { theme: "nombres", nom: "Chiffroscope", texte: "Coder un nombre avec des cartes-chiffres et des cartes-unités", niveaux: [2, 3], lien: SITE + "chiffroscope.html", image: "chiffroscope.webp" },
  { theme: "nombres", nom: "Glisse nombre", texte: "Multiplier ou diviser par 10, 100, 1 000 en glissant", niveaux: [3], lien: SITE + "number-slide.html", image: "glisse-nombre.webp" },

  // Calcul et opérations
  { theme: "operations", nom: "L’addition posée", texte: "Poser avec des jetons et comprendre la retenue", niveaux: [2, 3], lien: SITE + "addition.html", image: "addition.webp" },
  { theme: "operations", nom: "La soustraction posée", texte: "Poser en cassant une dizaine ou une centaine", niveaux: [2, 3], lien: SITE + "substraction.html", image: "soustraction.webp" },
  { theme: "operations", nom: "Visualiseur de multiplication", texte: "Voir un produit de décimaux comme l’aire d’un rectangle", niveaux: [3, 4], lien: GEOGEBRA + "qbwhpjzk", image: "multiplication.webp" },
  { theme: "operations", nom: "Auto Mult", texte: "S’entraîner aux tables de 2 à 13, sur trois niveaux", niveaux: [2, 3, 4], lien: SITE + "mult-auto/", image: "auto-mult.webp" },
  { theme: "operations", nom: "Décomposition en facteurs premiers", texte: "Voir un nombre se partager en facteurs premiers", niveaux: ["lycée"], lien: SITE + "prime-factor-decomposition/", image: "facteurs.webp", nouveau: "2026-12-25" },
  { theme: "operations", nom: "Fenêtre sur grille", texte: "Retrouver les deux entiers dont les multiples colorent la grille", niveaux: [4, "lycée"], lien: SITE + "gridwindow.html", image: "fenetre-grille.webp", nouveau: "2026-12-26" },
  { theme: "operations", nom: "Atelier des motifs", texte: "Colorier une figure qui grandit et trouver sa formule pour l’étape 100", niveaux: [4, "lycée"], lien: "https://color-pattern.vercel.app/", image: "motifs.webp", nouveau: "2026-12-26" },

  // Fractions et décimaux
  { theme: "fractions", nom: "De la part à la barre", texte: "Deviner la fraction coloriée d’une barre", niveaux: [2, 3], lien: GEOGEBRA + "d2qkmhgc", image: "part-barre.webp" },
  { theme: "fractions", nom: "De la part au disque", texte: "Deviner la fraction coloriée d’un disque", niveaux: [2, 3], lien: GEOGEBRA + "szekghtm", image: "part-disque.webp" },
  { theme: "fractions", nom: "Course aux nombres", texte: "Placer un décimal sur la droite graduée", niveaux: [3], lien: GEOGEBRA + "py4qxk2k", image: "course-aux-nombres.webp" },

  // Résolution de problèmes
  { theme: "problemes", nom: "Problèmes en ligne", texte: "Chercher un énoncé, du CP au CM2", niveaux: [2, 3], lien: "https://live-problem.web.app/", image: "problemes.webp" },
  { theme: "problemes", nom: "Créateur de modèles", texte: "Taper une opération sur son téléphone, voir le modèle en barres au tableau", niveaux: [2, 3], lien: "https://rodmaker-9541f.web.app/", image: "modeles-1.webp" },
  { theme: "problemes", nom: "Créateur de modèles 2", texte: "Écrire une égalité, obtenir son modèle en barres", niveaux: [2, 3, 4], lien: SITE + "rodmaker2.html", image: "modeles-2.webp" },

  // Géométrie et mesures
  { theme: "geometrie", nom: "RestFigBank", texte: "Trouver une figure, la restaurer en ligne ou créer la sienne", niveaux: [2, 3, 4], lien: SITE + "RestFigBank/", image: "restfigbank.webp", maj: { date: "2026-12-30", texte: "Un atelier et un éditeur de figures s’ajoutent à la banque" } },
  { theme: "geometrie", nom: "La monnaie", texte: "Composer une somme, échanger des pièces et des billets", niveaux: [2, 3], lien: SITE + "money.html", image: "monnaie.webp" },

  // Probabilités
  { theme: "probabilites", nom: "SpirAlea", texte: "Colorier au hasard, trier, lire un diagramme en barres", niveaux: [3, 4], lien: SITE + "spiralea/", image: "spiralea.webp", nouveau: "2026-12-25" }
];
