/* Comportements communs : en-tête, pied de page, menu, animations, comparateur, rendu des données de config */
const C = window.CONFIG;
const PAGES = [["index.html", "Accueil"], ["prestations.html", "Prestations"], ["forfaits.html", "Forfaits"], ["galerie.html", "Galerie"], ["apropos.html", "À propos"], ["contact.html", "Contact"]];
const courante = location.pathname.split("/").pop() || "index.html";

/* Applique les couleurs de config.js */
Object.entries(C.couleurs).forEach(([nom, valeur]) => document.documentElement.style.setProperty(nom, valeur));

/* Image avec repli : si le fichier est absent, un fond dégradé reste affiché */
const photo = (src, alt) => `<figure class="ph"><img src="${src}" alt="${alt}" loading="lazy" onerror="this.remove()"></figure>`;

function rendreEnteteEtPied() {
  document.getElementById("entete").innerHTML = `
    <a class="logo" href="index.html"><img src="${C.logo}" alt="${C.nom}"></a>
    <button class="burger" aria-label="Ouvrir le menu" aria-expanded="false"><span></span><span></span><span></span></button>
    <nav id="nav">${PAGES.map(([h, t]) => `<a href="${h}" ${h === courante ? 'aria-current="page"' : ""}>${t}</a>`).join("")}
      <a class="btn" href="contact.html#reservation">Prendre rendez-vous</a></nav>`;
  document.getElementById("pied").innerHTML = `
    <img class="logo-pied" src="${C.logo}" alt="${C.nom}">
    <div><p>${C.adresse}</p><p>${C.telephone}</p><p>${C.email}</p></div>
    <div>${C.horaires.map(h => `<p>${h[0]} : ${h[1]}</p>`).join("")}</div>
    <div>${C.reseaux.map(r => `<a href="${r.url}">${r.nom}</a>`).join("<br>")}<p>© ${new Date().getFullYear()} ${C.nom}</p></div>`;
  const burger = document.querySelector(".burger"), entete = document.getElementById("entete");
  burger.onclick = () => { const o = entete.classList.toggle("ouvert"); burger.setAttribute("aria-expanded", o); };
  const maj = () => entete.classList.toggle("sombre", scrollY > 60);
  addEventListener("scroll", maj, { passive: true }); maj();
}

function rendreDonnees() {
  const g = (id) => document.getElementById(id);
  if (g("liste-services")) g("liste-services").innerHTML = C.services.map(s => `
    <article class="service reveal">${photo(s.img, s.titre)}<h3>${s.titre}</h3><p>${s.desc}</p>
    <a href="prestations.html#${s.id}">En savoir plus</a></article>`).join("");
  if (g("detail-services")) g("detail-services").innerHTML = C.services.map((s, i) => `
    <article class="detail ${i % 2 ? "inverse" : ""} reveal" id="${s.id}">${photo(s.img, s.titre)}
    <div><h2>${s.titre}</h2><p>${s.desc}</p><p><strong>Durée indicative :</strong> ${s.duree}</p>
    <h4>Avantages</h4><ul>${s.avantages.map(a => `<li>${a}</li>`).join("")}</ul>
    <h4>Étapes</h4><ol>${s.etapes.map(a => `<li>${a}</li>`).join("")}</ol>
    <a class="btn" href="contact.html?prestation=${s.id}#reservation">Réserver</a></div></article>`).join("");
  if (g("liste-forfaits")) g("liste-forfaits").innerHTML = C.forfaits.map(f => `
    <article class="forfait reveal"><h3>${f.nom}</h3><p>${f.desc}</p>
    <ul>${f.inclus.map(a => `<li>${a}</li>`).join("")}</ul>
    <p>Durée : ${f.duree}</p><p class="tarif">${f.tarif}</p>
    <a class="btn" href="contact.html?prestation=${encodeURIComponent(f.nom)}#reservation">Réserver</a></article>`).join("");
  document.querySelectorAll("[data-texte]").forEach(el => el.innerHTML = C.textes[el.dataset.texte].replace(/\n/g, "<br>"));
  if (g("liste-engagements")) g("liste-engagements").innerHTML = C.engagements.map(t => `<div><h3>${t}</h3></div>`).join("");
  document.querySelectorAll("[data-img]").forEach(el => el.innerHTML = photo(C.images[el.dataset.img], el.dataset.alt || ""));
  const hv = g("hero-fond");
  if (hv) hv.innerHTML = C.videos.hero ? `<video src="${C.videos.hero}" autoplay muted loop playsinline></video>` : photo(C.images.hero, "Audi R8 V10");
}

function animerApparitions() {
  const obs = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("vu"); obs.unobserve(e.target); } }), { threshold: .15 });
  document.querySelectorAll(".reveal").forEach(el => obs.observe(el));
}

function comparateur() {
  const box = document.querySelector(".compare"); if (!box) return;
  const range = box.querySelector("input");
  range.oninput = () => box.style.setProperty("--pos", range.value + "%");
}

/* Transition entre les pages */
document.addEventListener("click", e => {
  const a = e.target.closest("a[href]");
  if (!a || a.target || /^(http|mailto|tel|#)/.test(a.getAttribute("href")) || e.ctrlKey) return;
  e.preventDefault(); document.body.classList.add("sortie"); setTimeout(() => location.href = a.href, 250);
});

document.addEventListener("DOMContentLoaded", () => { rendreEnteteEtPied(); rendreDonnees(); animerApparitions(); comparateur(); });
