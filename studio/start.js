/// Startseite: Bühne mit Rondell, Wand, Vergleich, Über mich, Fragen und Kontakt.
(function () {
  "use strict";

  const { W, ruhig, sicher, setzen, text, apps, app, wege, claim, auftritt, beleben, tiefe, auftauchen, kopf, fuss, uebergang } = window.STUDIO;
  const $ = (s) => document.querySelector(s), n = apps.length, schritt = Math.PI * 2 / n;

  const buehne = $(".buehne"), film = $(".film"), ring = $(".dreher"), kulisse = $(".kulisse"), dock = $(".dock"), ansage = $(".ansage");
  document.body.prepend($(".sprung"), kopf(null, true));
  $(".sprung").textContent = text("nav.sprung");
  buehne.setAttribute("aria-label", W.buehne.name);
  $(".ring3d").setAttribute("aria-label", W.buehne.ring);
  dock.setAttribute("aria-label", W.buehne.dock);
  $(".zurueck").setAttribute("aria-label", W.buehne.zurueck);
  $(".vor").setAttribute("aria-label", W.buehne.vor);
  $(".hinab").textContent = W.nav.apps;

  /// Wählt die Aufnahme, die auf dem Gerät im Rondell läuft.
  function schirmbild(a) {
    const b = window.STUDIO.aufnahmen(a.id);
    return b.find((x) => a.id === "yourfilm" && /sammlung/.test(x.datei)) || b[0];
  }
  function geraet(a, i) {
    const b = schirmbild(a), quer = a.gruppen.includes("windows"), art = quer ? "schirm" : "hoch";
    let innen = "", spiegel = "";
    if (b) { innen = `<img data-src="${sicher(b.datei)}" alt="" draggable="false">`; spiegel = quer ? "" : `<span class="spiegel">${innen}</span>`; }
    else if (quer) innen = `<span class="tisch"><span class="streifen">${(text("setupleiste.vorschauFelder") || []).slice(0, 8).map((f) => `<i>${sicher(f.name)} <b>${sicher(f.wert)}</b></i>`).join("")}</span><img data-src="${a.symbol}" alt="" draggable="false"></span>`;
    else innen = `<span class="schild"><img data-src="bilder/welt/${a.id}-900.webp" alt="" draggable="false"><img data-src="${a.symbol}" alt="" draggable="false"><b>${window.STUDIO.name(a.id)}</b></span>`;
    return `<button type="button" class="tafel3d ${art}" tabindex="-1" data-i="${i}" aria-label="${sicher(setzen(W.buehne.oeffnen, { name: a.name }))}"><span class="koerper"><span class="glas">${innen}<i class="glanz"></i></span>${quer ? '<span class="fuss3d"></span>' : ""}<i class="dunkel"></i></span>${spiegel}</button>`;
  }
  ring.innerHTML = apps.map(geraet).join("");
  dock.innerHTML = apps.map((a, i) => `<button type="button" data-i="${i}" aria-label="${sicher(a.name)}" title="${sicher(a.name)}"><img src="${a.symbol}" alt="" width="64" height="64"></button>`).join("");
  const tafeln = [...ring.children].map((el) => ({ el, breit: el.classList.contains("schirm"), dunkel: el.querySelector(".dunkel"), glanz: el.querySelector(".glanz") })), punkte = [...dock.children];
  const rest = (i) => ((i % n) + n) % n;

  let gemerkt = 0;
  try { gemerkt = Math.max(0, apps.findIndex((a) => a.id === (location.hash.slice(1) || sessionStorage.getItem("studio_vorn")))); } catch (e) { gemerkt = 0; }
  let ziel = gemerkt, ist = gemerkt, laeuft = 0, aktuell = -1;

  /// Stellt alle Geräte nach dem Drehwinkel auf und lädt nur die sichtbaren Aufnahmen.
  function stellen() {
    const b = tafeln[0].el.offsetWidth;
    tafeln.forEach(({ el, breit, dunkel, glanz }, i) => {
      let w = (i - ist) * schritt; w = Math.atan2(Math.sin(w), Math.cos(w)) / schritt;
      const k = Math.abs(w), seite = Math.sign(w), da = k < 3, x = seite * b * 1.16 * (1 - Math.exp(-k * .95));
      el.style.visibility = da ? "visible" : "hidden";
      if (!da) return;
      if (!el.dataset.geladen) { el.dataset.geladen = "1"; el.querySelectorAll("[data-src]").forEach((m) => { m.src = m.dataset.src; }); }
      el.style.opacity = Math.min(1, 3 - k);
      el.style.transform = `translate3d(${x.toFixed(2)}px, 0, ${(-k * 160).toFixed(1)}px) rotateY(${(seite * Math.min(k, 1) * 40).toFixed(2)}deg)${breit ? ` scale(${(1 - Math.min(k, 1) * .52).toFixed(3)})` : ""}`;
      el.style.zIndex = Math.round(100 - k * 10);
      dunkel.style.opacity = Math.min(.74, k * .36).toFixed(3);
      glanz.style.transform = `translateX(${(w * 60).toFixed(1)}%)`;
    });
  }
  function lauf() {
    ist += (ziel - ist) * (ruhig ? 1 : .115);
    if (Math.abs(ziel - ist) < .001) { ist = ziel; laeuft = 0; } else laeuft = requestAnimationFrame(lauf);
    stellen();
  }
  const los = () => { if (!laeuft) laeuft = requestAnimationFrame(lauf); };

  /// Holt die Kulissen links und rechts schon vor dem Dreh.
  function vorladen(i) {
    [i + 1, i - 1].forEach((k) => {
      const p = `bilder/welt/${apps[rest(k)].id}`, m = new Image();
      m.sizes = "(max-width: 860px) 400px, 100vw"; m.srcset = `${p}-900.webp 900w, ${p}-1600.webp 1600w, ${p}-2560.webp 2560w`;
    });
  }

  /// Fährt die Kamera zur Kulisse der gewählten App.
  function kulisseWechseln(i, richtung) {
    if (i === aktuell) return;
    const erste = aktuell < 0, id = apps[i].id, alt = [...kulisse.children], neu = document.createElement("section");
    aktuell = i;
    neu.dataset.welt = id;
    neu.innerHTML = auftritt(id, { groesse: "(max-width: 860px) 400px, 100vw", sofort: true });
    const fahrt = !erste && !ruhig;
    neu.className = fahrt ? `kommt ${richtung < 0 ? "links" : "rechts"}` : "steht";
    alt.forEach((a) => { a.className = `geht ${richtung < 0 ? "links" : "rechts"}`; a.inert = true; });
    kulisse.append(neu);
    document.querySelector(".steuer").style.setProperty("--akzent", getComputedStyle(neu).getPropertyValue("--akzent"));
    beleben(neu);
    const weg = () => alt.forEach((a) => a.remove());
    if (fahrt) setTimeout(weg, 1050); else weg();
    punkte.forEach((p, k) => (k === i ? p.setAttribute("aria-current", "true") : p.removeAttribute("aria-current")));
    const p = punkte[i];
    dock.scrollTo({ left: p.offsetLeft - dock.clientWidth / 2 + p.offsetWidth / 2, behavior: erste || ruhig ? "auto" : "smooth" });
    if (!erste) { ansage.textContent = setzen(W.buehne.vorn, { name: apps[i].name }); vorladen(i); }
    try { sessionStorage.setItem("studio_vorn", id); } catch (e) { return; }
  }
  function drehen(d) { ziel = Math.round(ziel) + d; los(); kulisseWechseln(rest(ziel), d); }
  function gehe(i) { let d = i - rest(Math.round(ziel)); if (d > n / 2) d -= n; if (d < -n / 2) d += n; if (d) drehen(d); }

  $(".zurueck").addEventListener("click", () => drehen(-1));
  $(".vor").addEventListener("click", () => drehen(1));
  dock.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) gehe(+b.dataset.i); });
  addEventListener("keydown", (e) => {
    if (scrollY > innerHeight * .6 || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName) || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === "ArrowLeft") drehen(-1);
    if (e.key === "ArrowRight") drehen(1);
    if (e.key === "Enter" && e.target === $(".ring3d")) location.href = apps[aktuell].seite;
  });

  let griff = null, gezogen = false, rad = 0;
  ring.addEventListener("pointerdown", (e) => { griff = { x: e.clientX, z: ziel, t: e.timeStamp }; gezogen = false; });
  addEventListener("pointermove", (e) => {
    if (!griff) return;
    const d = e.clientX - griff.x;
    if (Math.abs(d) > 6) { gezogen = true; ring.classList.add("zieht"); }
    if (gezogen) { ziel = griff.z - d / (tafeln[0].el.offsetWidth * 1.05); los(); }
  });
  const lassen = (e) => {
    if (!griff) return;
    const { x, z, t } = griff, d = e.clientX - x, tempo = d / Math.max(1, e.timeStamp - t);
    griff = null; ring.classList.remove("zieht");
    if (!gezogen) return;
    ziel = Math.round(ziel);
    if (ziel === z && Math.abs(tempo) > .35 && Math.abs(d) > 24) ziel = z - Math.sign(d);
    los(); kulisseWechseln(rest(ziel), ziel - z);
  };
  addEventListener("pointerup", lassen); addEventListener("pointercancel", lassen);
  ring.addEventListener("click", (e) => {
    const t = e.target.closest(".tafel3d"); if (!t || gezogen) return;
    const i = +t.dataset.i; if (i === rest(ziel)) location.href = apps[i].seite; else gehe(i);
  });
  buehne.addEventListener("wheel", (e) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    e.preventDefault(); rad += e.deltaX; if (Math.abs(rad) > 90) { drehen(Math.sign(rad)); rad = 0; }
  }, { passive: false });
  addEventListener("hashchange", () => { const i = apps.findIndex((a) => a.id === location.hash.slice(1)); if (i >= 0) { scrollTo({ top: 0 }); gehe(i); } });
  addEventListener("resize", stellen);
  new IntersectionObserver((e) => film.classList.toggle("ruht", !e[0].isIntersecting)).observe($(".fuehler"));
  tiefe(buehne, () => { const s = kulisse.lastElementChild; return [[s.querySelector(".bild"), -20], [s.querySelector(".luft"), 26], [$(".studio"), -8], [ring, 12]]; });

  stellen(); kulisseWechseln(rest(ziel), 1);
  addEventListener("load", () => (window.requestIdleCallback || setTimeout)(() => vorladen(aktuell)));

  /// Wand.
  const FORM = { fanica: "gross", instinct: "", neonpunkt: "", campus: "gross", setupleiste: "lang", yourfilm: "halb stapel", zeitwissen: "halb stapel", familie: "gross", tankspur: "", scheinbar: "", ablesbar: "gross", scorewerk: "halb stapel", topfteig: "halb", grow: "", empire: "gross" };
  const wand = $(".wand"), gruppen = text("start.gruppen") || {};
  $(".wandkopf").innerHTML = `<h2>${W.wand.titel}</h2><p>${sicher(text("start.leitsatz"))}</p>
    <div class="filter" role="group" aria-label="${W.wand.filter}">${Object.entries(gruppen).map(([k, name]) => `<button type="button" data-g="${k}" aria-pressed="${k === "alle"}">${sicher(name)}</button>`).join("")}</div><p class="nurlesen" aria-live="polite"></p>`;
  wand.innerHTML = Object.keys(FORM).map((id) => `<section class="kachel auf ${FORM[id]}" data-welt="${id}" aria-label="${sicher(app(id).name)}">${auftritt(id, { ebene: "h3", groesse: "(max-width: 860px) 400px, (max-width: 1500px) 1000px, 70vw" })}<a class="flaeche" href="${app(id).seite}" tabindex="-1" aria-hidden="true"></a></section>`).join("");
  const kacheln = [...wand.children];
  const wecker = new IntersectionObserver((e) => e.forEach((x) => { if (x.isIntersecting) { wecker.unobserve(x.target); beleben(x.target); } }), { rootMargin: "700px 0px" });
  kacheln.forEach((k) => wecker.observe(k));
  $(".filter").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    document.querySelectorAll(".filter button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    const alle = b.dataset.g === "alle", umstellen = () => {
      wand.classList.add("gefiltert");
      kacheln.forEach((k) => { k.hidden = !alle && !app(k.dataset.welt).gruppen.includes(b.dataset.g); k.classList.remove("f6", "f12"); });
      const da = kacheln.filter((k) => !k.hidden);
      $(".wandkopf .nurlesen").textContent = setzen(W.wand.gezeigt, { n: da.length });
      if (alle) return;
      const frei = da.filter((k) => !k.classList.contains("lang")), breit = frei.length % 2 ? frei.find((k) => k.classList.contains("gross")) || frei[0] : null;
      frei.forEach((k) => k.classList.add(k === breit ? "f12" : "f6"));
    };
    if (!document.startViewTransition || ruhig) { umstellen(); return; }
    kacheln.forEach((k) => { k.style.viewTransitionName = `k-${k.dataset.welt}`; });
    const fertig = () => kacheln.forEach((k) => { k.style.viewTransitionName = ""; });
    document.startViewTransition(umstellen).finished.then(fertig, fertig);
  });

  /// Vergleich.
  (function () {
    const v = text("vergleich"), ort = $("#vergleich"), wahl = v.spalten.map((s, i) => [apps.find((a) => a.name === s.replace(/\u00ad/g, "")), i]).filter(([a]) => a);
    const paar = [wahl[0], wahl[1]];
    ort.innerHTML = `<h2>${sicher(v.titel)}</h2><div class="duell">${["links", "rechts"].map((s) => `<div class="d-seite ${s}"><div class="d-bild"></div><label><span class="nurlesen">${W.vergleich[s]}</span><select>${wahl.map(([a]) => `<option value="${a.id}">${sicher(a.name)}</option>`).join("")}</select></label><p class="d-claim"></p><div class="d-wege"></div></div>`).join("")}
      <table><caption class="nurlesen">${sicher(v.titel)}</caption><thead class="nurlesen"><tr><th scope="col"></th><td></td><th scope="col"></th></tr></thead><tbody></tbody></table></div>
      <details class="hinweise"><summary>${W.vergleich.hinweise}</summary><p>${sicher(v.text)}</p><p>${sicher(v.fuss)}</p></details>`;
    const seiten = [...ort.querySelectorAll(".d-seite")], koepfe = ort.querySelectorAll("thead th"), rumpf = ort.querySelector("tbody");
    const malen = () => {
      seiten.forEach((s, i) => {
        const [a] = paar[i];
        s.dataset.ton = a.id; s.querySelector("select").value = a.id; koepfe[i].textContent = a.name;
        s.querySelector(".d-bild").innerHTML = window.STUDIO.bild(a.id, { groesse: "(max-width: 860px) 400px, 55vw" });
        s.querySelector(".d-claim").textContent = claim(a.id); s.querySelector(".d-wege").innerHTML = wege(a.id);
      });
      rumpf.innerHTML = v.zeilen.map((z) => { const [x, y] = [z.werte[paar[0][1] - 1], z.werte[paar[1][1] - 1]]; return `<tr${x === y ? ' class="gleich"' : ""}><td>${sicher(x)}</td><th scope="row">${sicher(z.name)}</th><td>${sicher(y)}</td></tr>`; }).join("");
    };
    seiten.forEach((s, i) => s.querySelector("select").addEventListener("change", (e) => {
      const neu = wahl.find(([a]) => a.id === e.target.value);
      if (paar[1 - i] === neu) paar[1 - i] = paar[i];
      paar[i] = neu; malen();
    }));
    malen();
  })();

  /// Über mich, Fragen, Kontakt.
  const u = text("ueber"), f = text("fragen"), k = text("kontakt"), post = k.knopf;
  $("#ueber").innerHTML = `<div class="u-bild">${window.STUDIO.bild("studio")}</div><div class="u-text"><h2>${sicher(u.titel)}</h2><p>${sicher(u.text)}</p></div><h3 class="nurlesen">${sicher(u.ablaufTitel)}</h3><ol>${u.ablauf.map((x) => `<li class="auf"><b>${sicher(x.titel)}</b><span>${sicher(x.text)}</span></li>`).join("")}</ol>`;
  $("#fragen").innerHTML = `<h2>${sicher(f.titel)}</h2><div>${f.liste.map((x) => `<details name="fragen"><summary>${sicher(x.f)}</summary><p>${sicher(x.a)}${x.l ? ` <a href="datenschutz.html">${sicher(x.l)}</a>` : ""}</p></details>`).join("")}</div>`;
  $("#kontakt").innerHTML = `<div class="ko-text"><h2>${sicher(k.titel)}</h2><p>${sicher(k.text)}</p><a class="post" href="mailto:${sicher(post)}">${sicher(post)}</a><dl>${k.wobei.map((x) => `<div><dt>${sicher(x.was)}</dt><dd>${sicher(x.text)}</dd></div>`).join("")}</dl><p class="klein">${sicher(k.antwortzeit)}</p></div>
    <form novalidate><p class="ko-kopf">${sicher(k.klappText)}</p>
      <label>${sicher(k.formThema)}<select id="kf-thema" required>${k.formThemen.map((t) => `<option>${sicher(t)}</option>`).join("")}</select></label>
      <label>${sicher(k.formName)}<input type="text" id="kf-name" autocomplete="given-name" required placeholder="${sicher(k.formNamePlatz)}"></label>
      <label>${sicher(k.formMail)}<input type="email" id="kf-mail" autocomplete="email" placeholder="${sicher(k.formMailPlatz)}"></label>
      <label class="breit">${sicher(k.formText)}<textarea id="kf-text" rows="6" required placeholder="${sicher(k.formTextPlatz)}"></textarea></label>
      <div class="breit"><button type="submit">${sicher(k.formKnopf)}</button><p class="fehler" id="kf-fehler" role="alert" hidden></p><p class="klein">${sicher(k.formHinweis)}</p></div></form>`;

  /// Baut aus dem Formular eine fertige Nachricht und öffnet damit das E-Mail-Programm.
  (function () {
    const form = $("#kontakt form"), feld = (x) => form.querySelector("#kf-" + x), [thema, name, mail, nachricht] = ["thema", "name", "mail", "text"].map(feld), fehler = form.querySelector(".fehler");
    const ruhe = () => { fehler.hidden = true; [name, mail, nachricht].forEach((x) => { x.removeAttribute("aria-invalid"); x.removeAttribute("aria-describedby"); }); };
    const melden = (satz, ziel) => { ruhe(); fehler.textContent = satz; fehler.hidden = false; ziel.setAttribute("aria-invalid", "true"); ziel.setAttribute("aria-describedby", "kf-fehler"); ziel.focus(); };
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!name.value.trim() || !nachricht.value.trim()) { melden(k.formFehlt, name.value.trim() ? nachricht : name); return; }
      if (mail.value.trim() && !mail.validity.valid) { melden(k.formMailFalsch, mail); return; }
      const koerper = `${nachricht.value.trim()}\n\n---\n${k.mailVon}: ${name.value.trim()}${mail.value.trim() ? `\n${k.mailAntwort}: ${mail.value.trim()}` : ""}\n${k.mailGesendet}`;
      const adresse = `mailto:${post}?subject=${encodeURIComponent("[FaNiCa] " + thema.value)}&body=${encodeURIComponent(koerper)}`;
      if (adresse.length > 1900) { melden(k.formZuLang, nachricht); return; }
      location.href = adresse;
    });
    [name, mail, nachricht].forEach((x) => x.addEventListener("input", ruhe));
  })();

  document.body.append(fuss());
  document.title = text("meta.titel");
  $('meta[name="description"]').content = text("meta.beschreibung");
  uebergang(); auftauchen();
  if (location.hash === "#produkte") $("#apps").scrollIntoView();
})();
