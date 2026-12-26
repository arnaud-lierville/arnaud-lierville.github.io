/* Affichage de la page d'accueil. La liste des outils est dans outils.js. */
(function () {
  "use strict";
  const racine = document.documentElement;
  const $ = (id) => document.getElementById(id);
  const lire = (cle) => { try { return localStorage.getItem(cle); } catch (e) { return null; } };
  const garder = (cle, valeur) => { try { localStorage.setItem(cle, valeur); } catch (e) { /* stockage indisponible */ } };
  const element = (balise, classe, texte) => {
    const el = document.createElement(balise);
    if (classe) el.className = classe;
    if (texte !== undefined) el.textContent = texte;
    return el;
  };

  // Mode sombre et affichage « Au tableau », retenus sur l'appareil
  function interrupteur(bouton, attribut, cle, noms) {
    if (!bouton) return;
    const appliquer = (actif) => {
      racine.toggleAttribute(attribut, actif);
      if (noms) bouton.textContent = actif ? noms[1] : noms[0];
      else bouton.setAttribute("aria-pressed", String(actif));
    };
    appliquer(lire(cle) === "oui");
    bouton.addEventListener("click", () => {
      const actif = !racine.hasAttribute(attribut);
      appliquer(actif);
      garder(cle, actif ? "oui" : "non");
    });
  }
  interrupteur($("nuit"), "data-nuit", "mec-nuit", ["Mode sombre", "Mode clair"]);
  interrupteur($("tableau"), "data-tableau", "mec-tableau");

  const mosaique = $("mosaique");
  if (!mosaique) return;

  const choix = { theme: "", niveau: "", mots: [], nouveautes: false };
  const simplifier = (t) => t.toLowerCase().replace(/œ/g, "oe").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const nommerNiveaux = (niveaux) => {
    const cycles = niveaux.filter((n) => typeof n === "number");
    const parties = [];
    if (cycles.length === 1) parties.push("Cycle " + cycles[0]);
    if (cycles.length > 1) parties.push("Cycles " + cycles.slice(0, -1).join(", ") + " et " + cycles[cycles.length - 1]);
    if (niveaux.includes("lycée")) parties.push(parties.length ? "lycée" : "Lycée");
    return parties.join(" et ");
  };

  // Construction de la mosaïque, une seule fois
  const themes = THEMES.map((theme) => {
    const section = element("section", "theme");
    section.style.setProperty("--fort", theme.fort);
    section.style.setProperty("--clair", theme.clair);
    section.setAttribute("aria-label", theme.nom);
    const tete = element("div", "theme-titre");
    const compte = element("div");
    tete.append(element("h2", "", theme.nom), compte);
    section.append(tete);
    const cartes = OUTILS.filter((o) => o.theme === theme.id).map((o) => {
      const carte = element("a", "outil");
      carte.href = o.lien;
      carte.target = "_blank";
      carte.rel = "noopener";
      const cadre = element("div", "vignette");
      const image = element("img");
      image.src = "accueil/vignettes/" + o.image;
      image.alt = "";
      image.width = 800;
      image.height = 450;
      cadre.append(image);
      if (o.nouveau) cadre.append(element("span", "nouveau", "Nouveau"));
      carte.append(cadre, element("h3", "", o.nom), element("p", "texte", o.texte), element("p", "cycles", nommerNiveaux(o.niveaux)));
      section.append(carte);
      return { carte, nouveau: Boolean(o.nouveau), niveaux: o.niveaux.map(String), cherche: simplifier([o.nom, o.texte, theme.nom].join(" ")) };
    });
    mosaique.append(section);
    return { theme, section, compte, cartes };
  });

  function actualiser() {
    let total = 0;
    themes.forEach(({ theme, section, compte, cartes }) => {
      let n = 0;
      cartes.forEach(({ carte, nouveau, niveaux, cherche }) => {
        const garde = (!choix.nouveautes || nouveau) && (!choix.theme || choix.theme === theme.id) && (!choix.niveau || niveaux.includes(choix.niveau)) && choix.mots.every((m) => cherche.includes(m));
        carte.hidden = !garde;
        if (garde) n += 1;
      });
      section.hidden = n === 0;
      compte.textContent = n + (n > 1 ? " outils" : " outil");
      total += n;
    });
    $("vide").hidden = total > 0;
    $("annonce").textContent = total + (total > 1 ? " outils affichés" : " outil affiché");
    const actif = THEMES.find((t) => t.id === choix.theme);
    if (actif) racine.style.setProperty("--oreilles", actif.clair);
    else racine.style.removeProperty("--oreilles");
    [["themes", "theme"], ["niveaux", "niveau"]].forEach(([id, cle]) => {
      $(id).querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.valeur === choix[cle])));
    });
    $("nouveautes").setAttribute("aria-pressed", String(choix.nouveautes));
  }

  function boutons(id, cle, liste) {
    liste.forEach(([valeur, nom]) => {
      const b = element("button", "", nom);
      b.type = "button";
      b.dataset.valeur = valeur;
      b.addEventListener("click", () => { choix[cle] = valeur; actualiser(); });
      $(id).append(b);
    });
  }
  boutons("niveaux", "niveau", [["", "Tous"], ["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"], ["lycée", "Lycée"]]);
  boutons("themes", "theme", [["", "Tous"]].concat(THEMES.map((t) => [t.id, t.court])));
  const recherche = $("recherche");
  const lireMots = () => { choix.mots = simplifier(recherche.value).split(/\s+/).filter(Boolean); };
  recherche.addEventListener("input", () => { lireMots(); actualiser(); });
  // Bouton « Nouveautés », lié à l'adresse #nouveautes pour pouvoir partager le lien
  const lireAdresse = () => { choix.nouveautes = location.hash === "#nouveautes"; };
  const ecrireAdresse = () => { history.replaceState(null, "", choix.nouveautes ? "#nouveautes" : location.pathname + location.search); };
  $("nouveautes").addEventListener("click", () => { choix.nouveautes = !choix.nouveautes; ecrireAdresse(); actualiser(); });
  window.addEventListener("hashchange", () => { lireAdresse(); actualiser(); });
  $("tout").addEventListener("click", () => {
    choix.theme = choix.niveau = "";
    choix.nouveautes = false;
    ecrireAdresse();
    choix.mots = [];
    recherche.value = "";
    actualiser();
    recherche.focus();
  });
  lireMots();
  lireAdresse();
  actualiser();
})();
