/* ===== GALERIE ===== */
const GALERIE = [
  { src: D.vehicules + "jeep.jpg", vehicule: "Jeep Wrangler Rubicon", categorie: "Jeep Wrangler", description: "erf" },
  { src: D.vehicules + "porsche.jpeg", vehicule: "Porsche Cayenne Turbo", categorie: "Porsche Cayenne", description: "Image temporaire" },
  { src: D.vehicules + "kia.jpg", vehicule: "Kia Sorento 4", categorie: "Kia Sorento", description: "Image temporaire" },
  { src: D.vehicules + "golf.jpg", vehicule: "Golf 7R", categorie: "Golf", description: "Image temporaire" },
  { src: D.vehicules + "toyota.jpg", vehicule: "Toyota LC300", categorie: "Toyota LC300", description: "Image temporaire" },
  { src: D.vehicules + "ford.jpg", vehicule: "Ford Raptor", categorie: "Ford Raptor", description: "Image temporaire" }
];

(function () {
  const grille = document.getElementById("grille"); if (!grille) return;
  const filtres = document.getElementById("filtres"), box = document.getElementById("lightbox");
  let visibles = [], index = 0;
  const cats = ["Tout", ...new Set(GALERIE.map(g => g.categorie))];
  filtres.innerHTML = cats.map((c, i) => `<button class="${i ? "" : "actif"}" data-c="${c}">${c}</button>`).join("");
  function afficher(cat) {
    visibles = GALERIE.filter(g => cat === "Tout" || g.categorie === cat);
    grille.innerHTML = visibles.map((g, i) => `<button class="vignette" data-i="${i}" aria-label="Agrandir : ${g.vehicule}">
      <figure class="ph"><img src="${g.src}" alt="${g.alt || g.vehicule}" loading="lazy" onerror="this.remove()"></figure><span>${g.vehicule}</span></button>`).join("");
  }
  function ouvrir(i) {
    index = (i + visibles.length) % visibles.length; const g = visibles[index];
    box.querySelector("img").src = g.src; box.querySelector("img").alt = g.alt || g.vehicule;
    box.querySelector("p").textContent = g.vehicule + " — " + g.description; box.hidden = false;
  }
  filtres.onclick = e => { if (!e.target.dataset.c) return; filtres.querySelector(".actif").classList.remove("actif"); e.target.classList.add("actif"); afficher(e.target.dataset.c); };
  grille.onclick = e => { const v = e.target.closest(".vignette"); if (v) ouvrir(+v.dataset.i); };
  box.querySelector(".fermer").onclick = () => box.hidden = true;
  box.querySelector(".prec").onclick = () => ouvrir(index - 1);
  box.querySelector(".suiv").onclick = () => ouvrir(index + 1);
  addEventListener("keydown", e => { if (box.hidden) return; if (e.key === "Escape") box.hidden = true; if (e.key === "ArrowLeft") ouvrir(index - 1); if (e.key === "ArrowRight") ouvrir(index + 1); });
  afficher("Tout");
})();
