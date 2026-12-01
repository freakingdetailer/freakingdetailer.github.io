/* Validation du formulaire + envoi de la demande par WhatsApp */
(function () {
  const f = document.getElementById("formulaire"); if (!f) return;
  const sel = f.prestation;
  sel.innerHTML = '<option value="">Choisir…</option>' + CONFIG.services.map(s => `<option>${s.titre}</option>`).concat(CONFIG.forfaits.map(x => `<option>Forfait ${x.nom}</option>`)).join("");
  const p = new URLSearchParams(location.search).get("prestation");
  if (p) { const s = CONFIG.services.find(x => x.id === p); const v = s ? s.titre : "Forfait " + p; [...sel.options].forEach(o => { if (o.text === v) o.selected = true; }); }
  const regles = {
    nom: v => v.trim().length >= 3 || "Indiquez votre nom et prénom.",
    telephone: v => /^[+\d][\d\s.]{7,}$/.test(v.trim()) || "Numéro de téléphone invalide.",
    email: v => /^\S+@\S+\.\S+$/.test(v) || "Adresse e-mail invalide.",
    marque: v => v.trim() !== "" || "Indiquez la marque.",
    modele: v => v.trim() !== "" || "Indiquez le modèle.",
    prestation: v => v !== "" || "Choisissez une prestation.",
    date: v => v !== "" || "Choisissez une date."
  };
  f.onsubmit = e => {
    e.preventDefault(); let ok = true;
    for (const [n, r] of Object.entries(regles)) {
      const champ = f[n], res = r(champ.value), err = champ.parentElement.querySelector(".erreur");
      err.textContent = res === true ? "" : res; if (res !== true) ok = false;
    }
    if (!ok) return;
    const d = Object.fromEntries(new FormData(f));
    const msg = `Demande de rendez-vous — ${CONFIG.nom}\nNom : ${d.nom}\nTél : ${d.telephone}\nE-mail : ${d.email}\nVéhicule : ${d.marque} ${d.modele} ${d.annee}\nPrestation : ${d.prestation}\nDate souhaitée : ${d.date} ${d.heure}\nMessage : ${d.message}`;
    document.getElementById("confirmation").hidden = false;
    document.getElementById("lien-wa").href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
  };
  const c = document.getElementById("coord");
  c.innerHTML = `<p>${CONFIG.adresse}</p><p>${CONFIG.telephone}</p><p>${CONFIG.email}</p>` + CONFIG.horaires.map(h => `<p>${h[0]} : ${h[1]}</p>`).join("")
    + (CONFIG.mapsEmbed ? `<iframe src="${CONFIG.mapsEmbed}" loading="lazy" title="Carte"></iframe>` : "");
})();
