(function () {
  "use strict";

  const MAX_PER_SLOT = 3; // names shown on the pitch per position; extras go to "Subs"
  const HOVER = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const NATIONS = {
    ENG: ["England", "🏴󠁧󠁢󠁥󠁮󠁧󠁿"], SCO: ["Scotland", "🏴󠁧󠁢󠁳󠁣󠁴󠁿"], WAL: ["Wales", "🏴󠁧󠁢󠁷󠁬󠁳󠁿"], NIR: ["Northern Ireland", "🇬🇧"],
    IRL: ["Republic of Ireland", "🇮🇪"], JAM: ["Jamaica", "🇯🇲"], RUS: ["Russia", "🇷🇺"], NOR: ["Norway", "🇳🇴"],
    CZE: ["Czech Republic", "🇨🇿"], ITA: ["Italy", "🇮🇹"], POR: ["Portugal", "🇵🇹"], FRA: ["France", "🇫🇷"],
    GER: ["Germany", "🇩🇪"], NGA: ["Nigeria", "🇳🇬"], CMR: ["Cameroon", "🇨🇲"], NED: ["Netherlands", "🇳🇱"],
    CIV: ["Ivory Coast", "🇨🇮"], ISL: ["Iceland", "🇮🇸"], SCG: ["Serbia and Montenegro", "🇷🇸"], FIN: ["Finland", "🇫🇮"],
    ROU: ["Romania", "🇷🇴"], ARG: ["Argentina", "🇦🇷"], BEL: ["Belgium", "🇧🇪"], ESP: ["Spain", "🇪🇸"],
    USA: ["United States", "🇺🇸"], ECU: ["Ecuador", "🇪🇨"], BRA: ["Brazil", "🇧🇷"],
    URU: ["Uruguay", "🇺🇾"], SEN: ["Senegal", "🇸🇳"], GHA: ["Ghana", "🇬🇭"], DEN: ["Denmark", "🇩🇰"],
    SRB: ["Serbia", "🇷🇸"], CRO: ["Croatia", "🇭🇷"], SUI: ["Switzerland", "🇨🇭"], AUS: ["Australia", "🇦🇺"],
    UKR: ["Ukraine", "🇺🇦"], MAR: ["Morocco", "🇲🇦"], COL: ["Colombia", "🇨🇴"], MLI: ["Mali", "🇲🇱"],
    GRE: ["Greece", "🇬🇷"], TUR: ["Turkey", "🇹🇷"], KOR: ["South Korea", "🇰🇷"], JPN: ["Japan", "🇯🇵"],
    ISR: ["Israel", "🇮🇱"], BUL: ["Bulgaria", "🇧🇬"], SVK: ["Slovakia", "🇸🇰"], POL: ["Poland", "🇵🇱"],
    AUT: ["Austria", "🇦🇹"], SWE: ["Sweden", "🇸🇪"], CHI: ["Chile", "🇨🇱"], PER: ["Peru", "🇵🇪"],
    RSA: ["South Africa", "🇿🇦"], GEO: ["Georgia", "🇬🇪"], SVN: ["Slovenia", "🇸🇮"], NGR: ["Nigeria", "🇳🇬"],
    CRC: ["Costa Rica", "🇨🇷"], PAR: ["Paraguay", "🇵🇾"], EGY: ["Egypt", "🇪🇬"], GAB: ["Gabon", "🇬🇦"],
    BIH: ["Bosnia and Herzegovina", "🇧🇦"], SLE: ["Sierra Leone", "🇸🇱"], ZAM: ["Zambia", "🇿🇲"], HUN: ["Hungary", "🇭🇺"],
    ALG: ["Algeria", "🇩🇿"], ALB: ["Albania", "🇦🇱"], ZIM: ["Zimbabwe", "🇿🇼"], SWE: ["Sweden", "🇸🇪"], CYP: ["Cyprus", "🇨🇾"], UGA: ["Uganda", "🇺🇬"], LBR: ["Liberia", "🇱🇷"], TOG: ["Togo", "🇹🇬"], ANG: ["Angola", "🇦🇴"],
    MNE: ["Montenegro", "🇲🇪"], KSA: ["Saudi Arabia", "🇸🇦"], IRN: ["Iran", "🇮🇷"], BUR: ["Burkina Faso", "🇧🇫"], CPV: ["Cape Verde", "🇨🇻"],
    GUI: ["Guinea", "🇬🇳"], COD: ["DR Congo", "🇨🇩"], CAN: ["Canada", "🇨🇦"], NZL: ["New Zealand", "🇳🇿"], TRI: ["Trinidad and Tobago", "🇹🇹"],
  };
  const POS_NAME = { GK: "Goalkeeper", DF: "Defender", MF: "Midfielder", FW: "Forward" };
  const ROLE_NAME = {
    GK: "Goalkeeper", CB: "Centre-back", LB: "Left-back", RB: "Right-back", LWB: "Left wing-back", RWB: "Right wing-back",
    DM: "Defensive midfield", CM: "Central midfield", AM: "Attacking midfield", LM: "Left midfield", RM: "Right midfield",
    LW: "Left wing", RW: "Right wing", SS: "Second striker", ST: "Striker",
  };
  const EXTRA_MANAGERS = [
    "Glenn Hoddle", "Ruud Gullit", "Gianluca Vialli", "Claudio Ranieri", "Avram Grant", "Luiz Felipe Scolari",
    "Guus Hiddink", "Carlo Ancelotti", "André Villas-Boas", "Roberto Di Matteo", "Rafael Benítez", "Antonio Conte",
    "Maurizio Sarri", "Frank Lampard", "Thomas Tuchel", "Graham Potter", "Mauricio Pochettino", "Enzo Maresca",
  ];

  // ---------- helpers ----------
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const ordinal = (n) => { const s = ["th", "st", "nd", "rd"], v = n % 100; return n + (s[(v - 20) % 10] || s[v] || s[0]); };
  const fmt = (v) => (v === null || v === undefined ? "–" : v);
  // Mid-season moves. "left"/"joined" can be a plain string or an object.
  // Add back: true when a player left on a short loan and returned during the same season.
  // left:   { type: "sold" | "loan" | "free" | "released" | "retired", to, fee, date, until }
  // joined: { type: "signed" | "loan" | "returned", from, fee, date, until }
  function leftText(m) {
    if (!m) return "";
    if (typeof m === "string") return `Left: ${m}`;
    const d = m.date ? ` · ${m.date}` : "";
    switch (m.type) {
      case "loan": return `Loaned to ${m.to}${m.until ? ` until ${m.until}` : ""}${m.date ? ` · from ${m.date}` : ""}`;
      case "free": return `Free transfer to ${m.to}${d}`;
      case "released": return `Released${m.to ? ` · joined ${m.to}` : ""}${d}`;
      case "retired": return `Retired${d}`;
      default: return `Sold to ${m.to}${m.fee ? ` · ${m.fee}` : ""}${d}`;
    }
  }
  function joinedText(m) {
    if (!m) return "";
    if (typeof m === "string") return `Joined: ${m}`;
    const d = m.date ? ` · ${m.date}` : "";
    if (m.type === "loan") return `On loan from ${m.from}${m.until ? ` until ${m.until}` : ""}${d}`;
    if (m.type === "returned") return `Back from loan at ${m.from}${d}`;
    return `Joined from ${m.from}${m.fee ? ` · ${m.fee}` : ""}${d}`;
  }
  const nation = (code) => NATIONS[code] || [code || "Unknown", ""];
  const player = (id) => CFC.players[id] || { name: id, short: id, nat: "", pos: "" };

  function seasonIdFromYear(y) { return `${y}-${String((y + 1) % 100).padStart(2, "0")}`; }
  function seasonLabelFromId(id) { const [a, b] = id.split("-"); return `${a}/${b}`; }

  const ALL_SEASONS = [];
  for (let y = CFC.firstSeason; y <= CFC.lastSeason; y++) ALL_SEASONS.push(seasonIdFromYear(y));
  let AVAILABLE = [];

  // ---------- data loading ----------
  function loadScript(src) {
    return new Promise((resolve) => {
      const s = document.createElement("script");
      s.src = src; s.onload = resolve;
      s.onerror = () => { console.warn("Could not load", src); resolve(); };
      document.body.appendChild(s);
    });
  }

  // Index: player id -> list of seasons he appears in
  const careers = {};
  function buildIndex() {
    AVAILABLE = ALL_SEASONS.filter((id) => CFC.seasons[id]);
    for (const id of AVAILABLE) {
      const s = CFC.seasons[id];
      const tpl = CFC.formations[s.formation] || [];
      for (const t of tpl) {
        (s.lineup[t.slot] || []).forEach((e, i) => {
          (careers[e.p] = careers[e.p] || []).push({ season: id, slot: t.slot, role: t.role, depth: i, ...e });
        });
      }
      for (const slot of Object.keys(s.lineup)) {
        if (!tpl.find((t) => t.slot === slot)) console.warn(`Season ${id}: slot "${slot}" not in formation ${s.formation}`);
      }
    }
    for (const pid of Object.keys(careers)) if (!CFC.players[pid]) console.warn("Missing player in players.js:", pid);
  }

  // ---------- photos ----------
  // Two photos per player:
  //   official (pitch) photo: photos/pitch/<id>.webp|jpg|png|jpeg  -> face on the pitch for the bold starter
  //   card photo (any picture): photos/<id>.webp|jpg|png|jpeg      -> hover card, profile, players grid, quiz
  // The card falls back to the official photo; the pitch falls back to the shirt and number.
  // Custom file names: "photo" / "pitchPhoto" fields in players.js (paths relative to photos/).
  const PHOTO_EXTS = ["webp", "jpg", "png", "jpeg"];
  const probeCache = {}; // "kind:id" -> url | null
  const photoCache = {}; // id -> card url (with fallback) | null
  function probe(kind, id) {
    const key = `${kind}:${id}`;
    if (key in probeCache) return probeCache[key];
    const pl = player(id);
    const custom = kind === "pitch" ? pl.pitchPhoto : pl.photo;
    const dir = kind === "pitch" ? "photos/pitch/" : "photos/";
    const urls = custom ? [`photos/${custom}`] : PHOTO_EXTS.map((ext) => `${dir}${id}.${ext}`);
    return (probeCache[key] = new Promise((resolve) => {
      let i = 0;
      const img = new Image();
      img.onload = () => resolve(urls[i]);
      img.onerror = () => { i++; if (i < urls.length) img.src = urls[i]; else resolve(null); };
      img.src = urls[i];
    }));
  }
  function resolvePitchPhoto(id) { return probe("pitch", id); }
  function resolvePhoto(id) {
    return probe("card", id)
      .then((url) => url || probe("pitch", id))
      .then((url) => (photoCache[id] = url));
  }
  const SILHOUETTE = `<svg class="silhouette" viewBox="0 0 100 116" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <circle class="head" cx="50" cy="40" r="20"/>
      <path class="torso" d="M12 116 Q14 74 50 70 Q86 74 88 116 Z"/></svg>`;
  function fillPhoto(container, id, alt) {
    container.insertAdjacentHTML("afterbegin", SILHOUETTE);
    resolvePhoto(id).then((url) => {
      if (!url || !container.isConnected) return;
      const img = document.createElement("img");
      img.src = url; img.alt = alt || player(id).name;
      container.querySelector(".silhouette")?.remove();
      container.prepend(img);
    });
  }

  // ---------- shirt icon ----------
  function shirtSVG(no, gk) {
    return `<svg class="shirt ${gk ? "gk" : ""}" viewBox="0 0 60 56" aria-hidden="true">
      <path class="body" d="M19 3 L25 1.5 Q30 7 35 1.5 L41 3 L57.5 13.5 L51.5 26 L45.5 22.5 L45.5 54 L14.5 54 L14.5 22.5 L8.5 26 L2.5 13.5 Z"/>
      <text x="30" y="38" text-anchor="middle">${no ?? ""}</text></svg>`;
  }

  // ---------- router ----------
  let currentSeason = null;
  function route() {
    const parts = location.hash.replace(/^#\/?/, "").split("/");
    const view = ["squad", "players", "quiz"].includes(parts[0]) ? parts[0] : "squad";
    document.querySelectorAll(".view").forEach((v) => (v.hidden = v.id !== `view-${view}`));
    document.querySelectorAll(".tabs a").forEach((a) => a.classList.toggle("active", a.dataset.tab === view));
    hideCard();
    if (view === "squad") {
      const id = ALL_SEASONS.includes(parts[1]) ? parts[1] : currentSeason || AVAILABLE[AVAILABLE.length - 1];
      renderSquad(id);
    } else if (view === "players") renderPlayers();
    else if (view === "quiz") { if (!quiz.started) startQuiz(); }
    window.scrollTo(0, 0);
  }
  const goSeason = (id) => { location.hash = `#/squad/${id}`; };

  // ---------- squad view ----------
  function initSeasonControls() {
    const sel = $("#seasonSelect");
    sel.innerHTML = ALL_SEASONS.slice().reverse().map((id) => {
      const ok = !!CFC.seasons[id];
      return `<option value="${id}" ${ok ? "" : "disabled"}>${seasonLabelFromId(id)}${ok ? "" : "  · coming soon"}</option>`;
    }).join("");
    sel.addEventListener("change", () => goSeason(sel.value));
    $("#prevSeason").addEventListener("click", () => stepSeason(-1));
    $("#nextSeason").addEventListener("click", () => stepSeason(1));
    document.addEventListener("keydown", (e) => {
      if ($("#view-squad").hidden || !$("#modal").hidden || e.target.matches("input, select")) return;
      if (e.key === "ArrowLeft") stepSeason(-1);
      if (e.key === "ArrowRight") stepSeason(1);
    });
  }
  function stepSeason(dir) {
    const i = AVAILABLE.indexOf(currentSeason);
    const next = AVAILABLE[i + dir];
    if (next) goSeason(next);
  }

  function renderSquad(id) {
    currentSeason = id;
    const s = CFC.seasons[id];
    $("#seasonSelect").value = id;
    const idx = AVAILABLE.indexOf(id);
    $("#prevSeason").disabled = idx <= 0;
    $("#nextSeason").disabled = idx === -1 || idx >= AVAILABLE.length - 1;
    document.title = `Chelsea ${seasonLabelFromId(id)} · Chelsea Squads`;

    const slotsEl = $("#slots");
    if (!s) {
      $("#pitchSubtitle").textContent = `SQUAD ${seasonLabelFromId(id)}`;
      slotsEl.innerHTML = `<div class="slot" style="left:50%;top:50%;width:80%"><span class="pname starter" style="pointer-events:none">Coming soon</span></div>`;
      $("#seasonInfo").innerHTML = `<h2 class="card-title">${seasonLabelFromId(id)}</h2><p class="subs-empty">This season has not been added yet.</p>`;
      $("#subsList").innerHTML = "";
      return;
    }

    $("#pitchSubtitle").textContent = `SQUAD DEPTH FOR ${s.label} · ${s.formation}`;
    $("#pitchHint").textContent = HOVER
      ? "Hover a name to see the player · click for his full Chelsea story · ← → to change season"
      : "Tap a name to see the player";

    const tpl = CFC.formations[s.formation];
    if (!tpl) { slotsEl.innerHTML = ""; console.error("Unknown formation", s.formation); return; }
    const subs = [];
    slotsEl.innerHTML = tpl.map((t) => {
      const list = s.lineup[t.slot] || [];
      const shown = list.slice(0, MAX_PER_SLOT);
      list.slice(MAX_PER_SLOT).forEach((e) => subs.push({ ...e, role: t.role }));
      const starter = shown[0];
      const names = shown.map((e, i) => {
        const pl = player(e.p);
        const cls = ["pname", i === 0 ? "starter" : "backup", e.left && !e.back ? "left" : ""].join(" ");
        return `<li><span class="${cls}" data-p="${esc(e.p)}" tabindex="0" role="button"><span class="no${e.no == null ? " unk" : ""}">${fmt(e.no)}</span>${esc(pl.short)}</span></li>`;
      }).join("");
      const extra = list.length > MAX_PER_SLOT ? `<span class="more-tag">+${list.length - MAX_PER_SLOT} in subs</span>` : "";
      return `<div class="slot" style="left:${t.x}%;top:${t.y}%">
          <span class="kit${t.role === "GK" ? " gk" : ""}"${starter ? ` data-photo="${esc(starter.p)}"` : ""}>${shirtSVG(starter ? starter.no : "", t.role === "GK")}</span>
          <span class="role-tag">${t.role}</span>
          <ul class="names">${names}</ul>${extra}
        </div>`;
    }).join("");

    // Starters: show the face on the pitch once a photo exists; keep the shirt and number otherwise.
    slotsEl.querySelectorAll(".kit[data-photo]").forEach((kit) => {
      const pid = kit.dataset.photo;
      resolvePitchPhoto(pid).then((url) => {
        if (!url || !kit.isConnected) return;
        kit.classList.add("has-face");
        kit.innerHTML = `<img class="face" src="${esc(url)}" alt="${esc(player(pid).name)}">`;
      });
    });

    renderSeasonInfo(s);
    renderSubs(subs);
  }

  function renderSeasonInfo(s) {
    const L = s.league;
    const mgrs = s.managers.map((m) => `${esc(m.name)}${m.caretaker ? " (caretaker)" : ""}<small>${esc(m.period)}</small>`).join("");
    const formNote = s.managers.length > 1 ? `<small>${esc(s.formationBy)}'s shape (longest in charge)</small>` : "";
    const trophies = s.trophies.length
      ? `<div class="trophy-list">${s.trophies.map((t) => `<span class="trophy">🏆 ${esc(t)}</span>`).join("")}</div>`
      : `<p class="no-trophy">${s.inProgress ? "No trophies yet this season." : "No major trophies this season."}</p>`;
    const cups = s.cups.map((c) => `<div class="info-row"><span class="k">${esc(c.name)}</span><span class="v">${esc(c.result)}</span></div>`).join("");
    const ts = s.topScorer ? `<div class="info-row"><span class="k">Top scorer</span><span class="v"><span class="pname-link" data-p="${esc(s.topScorer.p)}">${esc(player(s.topScorer.p).name)}</span><small>${s.topScorer.goals} goals, all comps${s.topScorer.note ? ` · ${esc(s.topScorer.note)}` : ""}</small></span></div>` : "";
    $("#seasonInfo").innerHTML = `
      <h2 class="card-title">Season ${esc(s.label)}${s.inProgress ? '<span class="badge-live">LIVE</span>' : ""}</h2>
      ${trophies}
      <div class="info-row"><span class="k">Manager${s.managers.length > 1 ? "s" : ""}</span><span class="v">${mgrs}</span></div>
      <div class="info-row"><span class="k">Formation</span><span class="v">${esc(s.formation)}${formNote}</span></div>
      <div class="info-row"><span class="k">${esc(s.competition)}</span><span class="v">${ordinal(L.pos)} of ${L.of}${L.asOf ? " (so far)" : ""}
        <small>P${L.p} W${L.w} D${L.d} L${L.l} · ${L.gf}–${L.ga} · ${L.pts} pts${L.asOf ? ` · as of ${esc(L.asOf)}` : ""}</small></span></div>
      ${cups}${ts}
      ${s.notes && s.notes.length ? `<ul class="notes">${s.notes.map((n) => `<li>${esc(n)}</li>`).join("")}</ul>` : ""}
      ${s.statsNote ? `<p class="small-note">${esc(s.statsNote)}</p>` : ""}
      ${s.numbersNote ? `<p class="small-note">ℹ️ ${esc(s.numbersNote)}</p>` : ""}`;
  }

  function renderSubs(subs) {
    const box = $("#subsList");
    if (!subs.length) { box.innerHTML = `<p class="subs-empty">Nobody beyond the ${MAX_PER_SLOT} names per position this season.</p>`; return; }
    const groups = {};
    subs.forEach((e) => (groups[e.role] = groups[e.role] || []).push(e));
    box.innerHTML = Object.entries(groups).map(([role, list]) => `
      <div class="subs-group"><h3>${esc(ROLE_NAME[role] || role)}</h3>
        ${list.map((e) => `<button class="subs-item" data-p="${esc(e.p)}">
          <span class="no">${fmt(e.no)}</span><span class="nm">${esc(player(e.p).name)}${e.left ? `<small class="mv">${esc(leftText(e.left))}</small>` : ""}</span>
          <span class="tag">${fmt(e.apps)} apps</span></button>`).join("")}
      </div>`).join("");
  }

  // ---------- floating player card ----------
  const card = $("#pcard");
  let cardFor = null;

  function entryFor(pid, seasonId) {
    return (careers[pid] || []).find((c) => c.season === seasonId);
  }
  function showCard(target, pid) {
    const e = entryFor(pid, currentSeason);
    if (!e) return;
    const pl = player(pid);
    const [natName, flag] = nation(pl.nat);
    const chips = [
      e.captain ? `<span class="chip cap">Captain</span>` : "",
      e.joined ? `<span class="chip in">${esc(joinedText(e.joined))}</span>` : "",
      e.left ? `<span class="chip out">${esc(leftText(e.left))}</span>` : "",
      e.note ? `<span class="chip">${esc(e.note)}</span>` : "",
    ].join("");
    card.innerHTML = `
      <div class="photo"><span class="big-no">${e.no ?? ""}</span></div>
      <div class="meta">
        <div class="nm">${esc(pl.name)}</div>
        <div class="sub">${flag} ${esc(natName)} · ${esc(ROLE_NAME[e.role] || e.role)}</div>
        <div class="stats">
          <div class="stat"><b>${fmt(e.apps)}</b><span>Apps</span></div>
          <div class="stat"><b>${fmt(e.gls)}</b><span>Goals</span></div>
          <div class="stat"><b>${(careers[pid] || []).length}</b><span>Seasons*</span></div>
        </div>
        ${chips ? `<div class="flags">${chips}</div>` : ""}
        ${HOVER ? "" : `<button class="go" data-profile="${esc(pid)}">Full profile →</button>`}
      </div>`;
    fillPhoto($(".photo", card), pid);
    card.classList.toggle("touch", !HOVER);
    card.hidden = false;
    cardFor = target;
    document.querySelectorAll(".pname.active, .subs-item.active").forEach((n) => n.classList.remove("active"));
    target.classList.add("active");
    positionCard(target);
  }
  function positionCard(target) {
    const r = target.getBoundingClientRect();
    const cw = card.offsetWidth, ch = card.offsetHeight;
    const vw = window.innerWidth, vh = window.innerHeight, gap = 10;
    let left, top;
    if (vw < 560) {
      left = (vw - cw) / 2;
      top = r.bottom + gap + ch < vh ? r.bottom + gap : r.top - ch - gap;
    } else {
      left = r.right + gap + cw < vw ? r.right + gap : r.left - cw - gap;
      top = r.top + r.height / 2 - ch / 2;
    }
    top = Math.max(8, Math.min(top, vh - ch - 8));
    left = Math.max(8, Math.min(left, vw - cw - 8));
    card.style.left = `${left}px`;
    card.style.top = `${top}px`;
  }
  function hideCard() {
    card.hidden = true; cardFor = null;
    document.querySelectorAll(".pname.active, .subs-item.active").forEach((n) => n.classList.remove("active"));
  }

  document.addEventListener("mouseover", (ev) => {
    if (!HOVER) return;
    const t = ev.target.closest(".pname[data-p], .subs-item[data-p]");
    if (t && t !== cardFor) showCard(t, t.dataset.p);
  });
  document.addEventListener("mouseout", (ev) => {
    if (!HOVER) return;
    const t = ev.target.closest(".pname[data-p], .subs-item[data-p]");
    if (t && !t.contains(ev.relatedTarget)) hideCard();
  });
  document.addEventListener("focusin", (ev) => {
    const t = ev.target.closest(".pname[data-p], .subs-item[data-p]");
    if (t && HOVER) showCard(t, t.dataset.p);
  });
  document.addEventListener("click", (ev) => {
    const prof = ev.target.closest("[data-profile]");
    if (prof) { hideCard(); openProfile(prof.dataset.profile); return; }
    const link = ev.target.closest(".pname-link[data-p], .ptile[data-p]");
    if (link) { openProfile(link.dataset.p); return; }
    const t = ev.target.closest(".pname[data-p], .subs-item[data-p]");
    if (t) {
      if (HOVER) { hideCard(); openProfile(t.dataset.p); }
      else if (cardFor === t) hideCard();
      else showCard(t, t.dataset.p);
      return;
    }
    if (!ev.target.closest("#pcard")) hideCard();
  });
  document.addEventListener("keydown", (ev) => {
    const t = ev.target.closest && ev.target.closest(".pname[data-p]");
    if (t && (ev.key === "Enter" || ev.key === " ")) { ev.preventDefault(); hideCard(); openProfile(t.dataset.p); }
    if (ev.key === "Escape") { hideCard(); closeProfile(); }
  });
  window.addEventListener("scroll", () => { if (HOVER) hideCard(); else if (cardFor) positionCard(cardFor); }, { passive: true });
  window.addEventListener("resize", hideCard);

  // ---------- profile modal ----------
  function openProfile(pid) {
    const pl = player(pid);
    const list = (careers[pid] || []).slice().sort((a, b) => a.season.localeCompare(b.season));
    const [natName, flag] = nation(pl.nat);
    const sum = (k) => list.reduce((t, c) => t + (typeof c[k] === "number" ? c[k] : 0), 0);
    const numbers = [...new Set(list.map((c) => c.no).filter((n) => n !== null && n !== undefined))];
    const span = list.length ? `${seasonLabelFromId(list[0].season)} – ${seasonLabelFromId(list[list.length - 1].season)}` : "";
    $("#modalBody").innerHTML = `
      <div class="profile-head">
        <div class="profile-photo"></div>
        <div>
          <h2 id="modalTitle">${esc(pl.name)}</h2>
          <p>${flag} ${esc(natName)} · ${esc(POS_NAME[pl.pos] || pl.pos)}${numbers.length ? ` · No. ${numbers.join(", ")}` : ""}</p>
          <p>${esc(span)}</p>
          <div class="profile-totals">
            <div class="stat"><b>${list.length}</b><span>Seasons*</span></div>
            <div class="stat"><b>${sum("apps")}</b><span>Apps*</span></div>
            <div class="stat"><b>${sum("gls")}</b><span>Goals*</span></div>
          </div>
        </div>
      </div>
      <div class="table-wrap">
        <table class="seasons">
          <thead><tr><th>Season</th><th>No.</th><th>Position</th><th>Apps</th><th>Goals</th></tr></thead>
          <tbody>${list.map((c) => `<tr class="clickable" data-season="${c.season}">
              <td>${seasonLabelFromId(c.season)}${c.captain ? " ©" : ""}${c.joined ? `<div class="move in">↘ ${esc(joinedText(c.joined))}</div>` : ""}${c.left ? `<div class="move out">↗ ${esc(leftText(c.left))}</div>` : ""}</td>
              <td class="num">${fmt(c.no)}</td><td>${esc(ROLE_NAME[c.role] || c.role)}</td>
              <td>${fmt(c.apps)}</td><td>${fmt(c.gls)}</td></tr>`).join("")}</tbody>
        </table>
        <p class="small-note">* Counted only from seasons already added to the app. Click a season to see that squad.</p>
        <p class="small-note photo-hint" data-kind="pitch" hidden>No official photo yet (face on the pitch). Add it as <code>photos/pitch/${esc(pid)}.webp</code> (or .jpg / .png).</p>
        <p class="small-note photo-hint" data-kind="card" hidden>No card photo yet. Add it as <code>photos/${esc(pid)}.webp</code> (or .jpg / .png).</p>
      </div>`;
    fillPhoto($(".profile-photo", $("#modalBody")), pid);
    ["pitch", "card"].forEach((kind) => probe(kind, pid).then((url) => {
      const h = $(`.photo-hint[data-kind="${kind}"]`, $("#modalBody")); if (h && !url) h.hidden = false;
    }));
    $("#modal").hidden = false;
    document.body.style.overflow = "hidden";
  }
  function closeProfile() {
    $("#modal").hidden = true;
    document.body.style.overflow = "";
  }
  $("#modal").addEventListener("click", (ev) => {
    if (ev.target.closest("[data-close]")) { closeProfile(); return; }
    const row = ev.target.closest("tr[data-season]");
    if (row) { closeProfile(); goSeason(row.dataset.season); }
  });

  // ---------- players page ----------
  let playersInit = false;
  function renderPlayers() {
    if (!playersInit) {
      playersInit = true;
      $("#playerSearch").addEventListener("input", drawPlayers);
      $("#posFilter").addEventListener("change", drawPlayers);
    }
    drawPlayers();
  }
  function norm(s) { return s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); }
  function drawPlayers() {
    const q = norm($("#playerSearch").value.trim());
    const pos = $("#posFilter").value;
    const ids = Object.keys(careers)
      .filter((id) => !pos || player(id).pos === pos)
      .filter((id) => !q || norm(player(id).name).includes(q))
      .sort((a, b) => norm(player(a).short).localeCompare(norm(player(b).short)));
    const grid = $("#playerGrid");
    if (!ids.length) { grid.innerHTML = `<p class="empty">No players found.</p>`; return; }
    grid.innerHTML = ids.map((id) => {
      const pl = player(id), c = careers[id];
      const yrs = c.map((x) => seasonLabelFromId(x.season));
      return `<button class="ptile" data-p="${esc(id)}"><span class="thumb" data-thumb="${esc(id)}"></span>
        <span><b>${esc(pl.name)}</b><span>${nation(pl.nat)[1]} ${esc(POS_NAME[pl.pos] || "")} · ${yrs.length === 1 ? yrs[0] : `${yrs[0]} – ${yrs[yrs.length - 1]}`}</span></span></button>`;
    }).join("");
    grid.querySelectorAll("[data-thumb]").forEach((el) => fillPhoto(el, el.dataset.thumb));
  }

  // ---------- quiz ----------
  const quiz = { started: false, qs: [], i: 0, score: 0, answered: false };

  function allEntries() {
    const out = [];
    for (const pid of Object.keys(careers)) for (const c of careers[pid]) out.push({ pid, ...c });
    return out;
  }
  function makeOptions(correct, pool) {
    const d = shuffle([...new Set(pool.filter((x) => x !== correct))]).slice(0, 3);
    return d.length >= 2 ? shuffle([correct, ...d]) : null;
  }

  const generators = {
    number() {
      const e = pick(allEntries().filter((x) => x.no !== null && x.no !== undefined));
      if (!e) return null;
      const same = allEntries().filter((x) => x.season === e.season && x.no === e.no);
      if (same.length > 1) return null;
      const s = CFC.seasons[e.season];
      const correct = player(e.pid).name;
      const pool = allEntries().filter((x) => x.season === e.season).map((x) => player(x.pid).name);
      const options = makeOptions(correct, pool);
      return options && { q: `Who wore the No. ${e.no} shirt for Chelsea in ${s.label}?`, options, answer: correct,
        explain: `<b>${esc(correct)}</b> wore No. ${e.no} in ${s.label} (${ROLE_NAME[e.role] || e.role}).`, season: e.season };
    },
    manager() {
      const s = CFC.seasons[pick(AVAILABLE)];
      const correct = s.formationBy;
      const pool = [...AVAILABLE.flatMap((id) => CFC.seasons[id].managers.map((m) => m.name)), ...EXTRA_MANAGERS];
      const options = makeOptions(correct, pool);
      return options && { q: `Who was Chelsea's manager for most of the ${s.label} season?`, options, answer: correct,
        explain: `<b>${esc(correct)}</b> led Chelsea in ${s.label}, playing mostly ${s.formation}.`, season: s.id };
    },
    finish() {
      const done = AVAILABLE.filter((id) => !CFC.seasons[id].inProgress);
      if (!done.length) return null;
      const s = CFC.seasons[pick(done)];
      const correct = ordinal(s.league.pos);
      const pool = Array.from({ length: Math.min(s.league.of, 16) }, (_, i) => ordinal(i + 1));
      const options = makeOptions(correct, pool);
      return options && { q: `Where did Chelsea finish in the league in ${s.label}?`, options, answer: correct,
        explain: `Chelsea finished <b>${correct}</b> with ${s.league.pts} points in ${s.label}.`, season: s.id };
    },
    scorer() {
      const withTs = AVAILABLE.filter((id) => CFC.seasons[id].topScorer);
      if (!withTs.length) return null;
      const s = CFC.seasons[pick(withTs)];
      const correct = player(s.topScorer.p).name;
      const pool = allEntries().filter((x) => x.season === s.id && player(x.pid).pos !== "GK").map((x) => player(x.pid).name);
      const options = makeOptions(correct, pool);
      return options && { q: `Who was Chelsea's top scorer in ${s.label}?`, options, answer: correct,
        explain: `<b>${esc(correct)}</b> scored ${s.topScorer.goals} goals in all competitions.`, season: s.id };
    },
    role() {
      const e = pick(allEntries().filter((x) => x.depth === 0));
      const s = CFC.seasons[e.season];
      const correct = ROLE_NAME[e.role] || e.role;
      // Distractors come from other lines of the team so the answer is never ambiguous (e.g. DM vs CM).
      const line = (r) => (r === "GK" ? 0 : ["CB", "LB", "RB", "LWB", "RWB"].includes(r) ? 1 : ["DM", "CM", "AM", "LM", "RM"].includes(r) ? 2 : 3);
      const pool = Object.keys(ROLE_NAME).filter((r) => line(r) !== line(e.role)).map((r) => ROLE_NAME[r]);
      const options = makeOptions(correct, pool);
      return options && { q: `Which position did ${player(e.pid).name} usually play in ${s.label}?`, options, answer: correct,
        explain: `${esc(player(e.pid).name)} was the first choice at <b>${esc(correct)}</b> in ${s.label}.`, season: e.season };
    },
    season() {
      const pid = pick(Object.keys(careers));
      const mine = careers[pid].map((c) => c.season);
      const others = AVAILABLE.filter((id) => !mine.includes(id)).map(seasonLabelFromId);
      if (others.length < 2) return null;
      const correct = seasonLabelFromId(pick(mine));
      const options = makeOptions(correct, others);
      return options && { q: `In which of these seasons did ${player(pid).name} play for Chelsea?`, options, answer: correct,
        explain: `${esc(player(pid).name)} was in the squad in <b>${correct}</b>.`, season: careers[pid][0].season };
    },
    photo() {
      const withPhoto = Object.keys(careers).filter((id) => photoCache[id]);
      if (!withPhoto.length) return null;
      const pid = pick(withPhoto);
      const correct = player(pid).name;
      const options = makeOptions(correct, Object.keys(careers).map((id) => player(id).name));
      return options && { q: "Who is this player?", photo: photoCache[pid], options, answer: correct,
        explain: `That's <b>${esc(correct)}</b>.`, season: careers[pid][0].season };
    },
  };

  async function startQuiz() {
    quiz.started = true;
    $("#quiz").innerHTML = `<p class="subs-empty">Building your quiz…</p>`;
    // Probe a sample of photos so photo questions can be used when photos exist.
    const sample = shuffle(Object.keys(careers)).slice(0, 24);
    await Promise.all(sample.map(resolvePhoto));
    const kinds = Object.keys(generators);
    const qs = [], seen = new Set();
    let tries = 0;
    while (qs.length < 10 && tries++ < 400) {
      const q = generators[pick(kinds)]();
      if (q && !seen.has(q.q)) { seen.add(q.q); qs.push(q); }
    }
    Object.assign(quiz, { qs, i: 0, score: 0, answered: false });
    drawQuiz();
  }
  function drawQuiz() {
    const box = $("#quiz");
    if (quiz.i >= quiz.qs.length) {
      const n = quiz.qs.length, sc = quiz.score;
      const msg = sc === n ? "Perfect! True Blue." : sc >= n * 0.7 ? "Great knowledge!" : sc >= n * 0.4 ? "Not bad – keep learning." : "Time to study the squads!";
      box.innerHTML = `<div class="quiz-score"><div class="big">${sc}/${n}</div><p>${msg}</p>
        <button class="btn" id="quizAgain">Play again</button><a class="btn ghost" href="#/squad">Study the squads</a></div>`;
      $("#quizAgain").onclick = startQuiz;
      return;
    }
    const q = quiz.qs[quiz.i];
    box.innerHTML = `
      <div class="quiz-progress"><span>Question ${quiz.i + 1} of ${quiz.qs.length}</span><span>Score: ${quiz.score}</span></div>
      <div class="quiz-bar"><i style="width:${(quiz.i / quiz.qs.length) * 100}%"></i></div>
      ${q.photo ? `<div class="quiz-photo"><img src="${esc(q.photo)}" alt="Mystery player"></div>` : ""}
      <p class="quiz-q">${esc(q.q)}</p>
      <div class="quiz-opts">${q.options.map((o) => `<button class="quiz-opt" data-o="${esc(o)}">${esc(o)}</button>`).join("")}</div>
      <div class="quiz-feedback" id="quizFb"></div>`;
    quiz.answered = false;
    box.querySelectorAll(".quiz-opt").forEach((b) => b.addEventListener("click", () => answer(b)));
  }
  function answer(btn) {
    if (quiz.answered) return;
    quiz.answered = true;
    const q = quiz.qs[quiz.i];
    const ok = btn.dataset.o === q.answer;
    if (ok) quiz.score++;
    document.querySelectorAll(".quiz-opt").forEach((b) => {
      b.disabled = true;
      if (b.dataset.o === q.answer) b.classList.add("correct");
      else if (b === btn) b.classList.add("wrong");
    });
    $("#quizFb").innerHTML = `${ok ? "✅ Correct!" : "❌ Not quite."} ${q.explain}
      <div><button class="btn" id="quizNext">${quiz.i + 1 < quiz.qs.length ? "Next question" : "See score"}</button>
      <a class="btn ghost" href="#/squad/${q.season}">View ${seasonLabelFromId(q.season)}</a></div>`;
    $("#quizNext").onclick = () => { quiz.i++; drawQuiz(); };
  }

  // ---------- boot ----------
  async function boot() {
    await Promise.all(CFC.manifest.map((id) => loadScript(`data/seasons/${id}.js`)));
    buildIndex();
    if (!AVAILABLE.length) { $("#app").innerHTML = "<p>No season data found.</p>"; return; }
    initSeasonControls();
    window.addEventListener("hashchange", route);
    route();
  }
  boot();
})();
