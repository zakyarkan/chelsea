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
  // One photo per player: photos/pitch/<id>.webp|jpg|png|jpeg (transparent cut-out works best).
  // Used for the bold starter on the pitch, the hover card, the profile, the Players grid and the quiz.
  // Without a photo the pitch shows the shirt and number, and cards show a silhouette.
  // Custom file name: "photo" field in players.js (path relative to photos/).
  const PHOTO_EXTS = ["webp", "jpg", "png", "jpeg"];
  const probeCache = {}; // id -> Promise<url | null>
  const photoCache = {}; // id -> url | null (once resolved)
  function resolvePhoto(id) {
    if (id in probeCache) return probeCache[id];
    const custom = player(id).photo;
    const urls = custom ? [`photos/${custom}`] : PHOTO_EXTS.map((ext) => `photos/pitch/${id}.${ext}`);
    return (probeCache[id] = new Promise((resolve) => {
      let i = 0;
      const img = new Image();
      img.onload = () => resolve((photoCache[id] = urls[i]));
      img.onerror = () => { i++; if (i < urls.length) img.src = urls[i]; else resolve((photoCache[id] = null)); };
      img.src = urls[i];
    }));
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
    else if (view === "quiz") routeQuiz(parts[1], parts[2]);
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
    const qb = $("#seasonQuizBtn");
    qb.hidden = !s; qb.href = `#/quiz/${id}`;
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
      resolvePhoto(pid).then((url) => {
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
        <div class="sub">${flag ? `<span class="flag">${flag}</span>` : ""} ${esc(natName)} · ${esc(ROLE_NAME[e.role] || e.role)}</div>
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
          <p>${flag ? `<span class="flag">${flag}</span>` : ""} ${esc(natName)} · ${esc(POS_NAME[pl.pos] || pl.pos)}${numbers.length ? ` · No. ${numbers.join(", ")}` : ""}</p>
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
        <p class="small-note photo-hint" hidden>No photo yet. Add it as <code>photos/pitch/${esc(pid)}.webp</code> (or .jpg / .png).</p>
      </div>`;
    fillPhoto($(".profile-photo", $("#modalBody")), pid);
    resolvePhoto(pid).then((url) => { const h = $(".photo-hint", $("#modalBody")); if (h && !url) h.hidden = false; });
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
  const QUIZ_LEN = 10;
  const quiz = { key: null, scope: null, qs: [], i: 0, score: 0, answered: false };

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

  // Season quiz: questions about one season only.
  function seasonGens(sid) {
    const s = CFC.seasons[sid];
    const L = s.label;
    const E = allEntries().filter((x) => x.season === sid);
    const nm = (pid) => player(pid).name;
    const names = E.map((x) => nm(x.pid));
    const roleName = (r) => ROLE_NAME[r] || r;
    const mk = (q, correct, pool, explain, extra = {}) => {
      const options = makeOptions(correct, pool);
      return options && { q, options, answer: correct, explain, season: sid, ...extra };
    };
    const allMoves = (field) => allEntries().map((x) => x[field]).filter((m) => m && typeof m === "object");
    return {
      number() {
        const e = pick(E.filter((x) => x.no != null));
        if (!e || E.filter((x) => x.no === e.no).length > 1) return null;
        return mk(`Who wore the No. ${e.no} shirt in ${L}?`, nm(e.pid), names,
          `<b>${esc(nm(e.pid))}</b> wore No. ${e.no} (${esc(roleName(e.role))}).`);
      },
      shirt() {
        const e = pick(E.filter((x) => x.no != null));
        if (!e) return null;
        const pool = E.filter((x) => x.no != null && x.no !== e.no).map((x) => `No. ${x.no}`);
        return mk(`Which squad number did ${nm(e.pid)} wear in ${L}?`, `No. ${e.no}`, pool,
          `${esc(nm(e.pid))} wore <b>No. ${e.no}</b>.`);
      },
      role() {
        const e = pick(E);
        const line = (r) => (r === "GK" ? 0 : ["CB", "LB", "RB", "LWB", "RWB"].includes(r) ? 1 : ["DM", "CM", "AM", "LM", "RM"].includes(r) ? 2 : 3);
        const pool = Object.keys(ROLE_NAME).filter((r) => line(r) !== line(e.role)).map(roleName);
        return mk(`Which position did ${nm(e.pid)} play in ${L}?`, roleName(e.role), pool,
          `${esc(nm(e.pid))} was ${e.depth === 0 ? "the first choice" : "an option"} at <b>${esc(roleName(e.role))}</b>.`);
      },
      manager() {
        const pool = [...AVAILABLE.flatMap((id) => CFC.seasons[id].managers.map((m) => m.name)), ...EXTRA_MANAGERS];
        return mk(`Who was Chelsea's manager for most of ${L}?`, s.formationBy, pool,
          `<b>${esc(s.formationBy)}</b> was in charge for most of the season.`);
      },
      formation() {
        return mk(`Which formation did ${s.formationBy} mostly use in ${L}?`, s.formation, Object.keys(CFC.formations),
          `Mostly <b>${esc(s.formation)}</b>.`);
      },
      finish() {
        if (s.inProgress || !s.league) return null;
        const pool = Array.from({ length: Math.min(s.league.of, 14) }, (_, i) => ordinal(i + 1));
        return mk(`Where did Chelsea finish in the league in ${L}?`, ordinal(s.league.pos), pool,
          `<b>${ordinal(s.league.pos)}</b>, with ${s.league.pts} points (W${s.league.w} D${s.league.d} L${s.league.l}).`);
      },
      points() {
        if (s.inProgress || !s.league) return null;
        const p = s.league.pts;
        const pool = [-9, -6, -3, 3, 6, 9].map((d) => p + d).filter((v) => v > 0).map(String);
        return mk(`How many league points did Chelsea get in ${L}?`, String(p), pool,
          `<b>${p} points</b>, finishing ${ordinal(s.league.pos)}.`);
      },
      scorer() {
        if (!s.topScorer || !s.topScorer.p) return null;
        const pool = E.filter((x) => x.role !== "GK").map((x) => nm(x.pid));
        return mk(`Who was Chelsea's top scorer in ${L}?`, nm(s.topScorer.p), pool,
          `<b>${esc(nm(s.topScorer.p))}</b>${s.topScorer.goals != null ? ` with ${s.topScorer.goals} goals` : ""}.`);
      },
      apps() {
        const withApps = E.filter((x) => x.apps != null);
        if (withApps.length < 4) return null;
        const max = Math.max(...withApps.map((x) => x.apps));
        const top = withApps.filter((x) => x.apps === max);
        if (top.length !== 1) return null;
        return mk(`Who made the most appearances in ${L}?`, nm(top[0].pid), withApps.map((x) => nm(x.pid)),
          `<b>${esc(nm(top[0].pid))}</b> played ${max} games in all competitions.`);
      },
      cup() {
        const c = pick((s.cups || []).filter((c) => c.result));
        if (!c) return null;
        const pool = [
          ...AVAILABLE.flatMap((id) => (CFC.seasons[id].cups || []).filter((x) => x.name === c.name).map((x) => x.result)),
          "Winners", "Runners-up", "Semi-finals", "Quarter-finals", "Fourth round", "Third round",
        ];
        return mk(`How far did Chelsea go in the ${c.name} in ${L}?`, c.result, pool, `${esc(c.name)}: <b>${esc(c.result)}</b>.`);
      },
      out() {
        const e = pick(E.filter((x) => x.left && typeof x.left === "object" && x.left.to && !x.back));
        if (!e) return null;
        const pool = allMoves("left").map((m) => m.to).filter(Boolean);
        return mk(`${nm(e.pid)} left Chelsea during ${L}. Where did he go?`, e.left.to, pool,
          `${esc(nm(e.pid))}: <b>${esc(leftText(e.left))}</b>.`);
      },
      in() {
        const e = pick(E.filter((x) => x.joined && typeof x.joined === "object" && x.joined.from && x.joined.type !== "returned"));
        if (!e) return null;
        const pool = allMoves("joined").map((m) => m.from).filter(Boolean);
        return mk(`${nm(e.pid)} joined Chelsea during ${L}. Which club did he come from?`, e.joined.from, pool,
          `${esc(nm(e.pid))}: <b>${esc(joinedText(e.joined))}</b>.`);
      },
      captain() {
        const e = E.find((x) => x.captain);
        if (!e) return null;
        return mk(`Who was Chelsea's captain in ${L}?`, nm(e.pid), names, `<b>${esc(nm(e.pid))}</b> wore the armband.`);
      },
      photo() {
        const e = pick(E.filter((x) => photoCache[x.pid]));
        if (!e) return null;
        return mk(`Who is this ${L} player?`, nm(e.pid), names, `That's <b>${esc(nm(e.pid))}</b>.`, { photo: photoCache[e.pid] });
      },
    };
  }

  // Routes: #/quiz (all seasons) · #/quiz/<season> (pick a mode) · #/quiz/<season>/mc · #/quiz/<season>/drag
  function routeQuiz(sid, mode) {
    const scope = CFC.seasons[sid] ? sid : null;
    const key = scope ? `${scope}/${mode || ""}` : "all";
    const s = scope && CFC.seasons[scope];
    $("#quizTitle").textContent = s ? `${s.label} Quiz` : "Blues Quiz";
    $("#quizIntro").innerHTML = !s
      ? "10 questions drawn from every season in the app. For one season only, open that season and tap <b>Quiz this season</b>."
      : mode === "drag" ? `Drag every player to the position he played in ${s.label} (${esc(s.formation)}).`
      : mode === "mc" ? `10 questions about the ${s.label} season.`
      : `Two ways to test yourself on the ${s.label} squad.`;
    if (key === quiz.key && (mode || !scope)) return; // keep a running game when coming back
    quiz.key = key;
    if (s && mode === "drag") startDrag(scope);
    else if (s && mode === "mc") startQuiz(scope);
    else if (s) drawModes(scope);
    else startQuiz(null);
  }

  function drawModes(sid) {
    const s = CFC.seasons[sid];
    const n = dragItems(sid).length;
    $("#quiz").innerHTML = `
      <div class="quiz-modes">
        <a class="mode-card" href="#/quiz/${sid}/mc">
          <span class="mode-ico">?</span>
          <b>Multiple choice</b>
          <small>10 questions about ${esc(s.label)}: squad numbers, positions, transfers, results.</small>
        </a>
        <a class="mode-card" href="#/quiz/${sid}/drag">
          <span class="mode-ico">⇅</span>
          <b>Drag the players</b>
          <small>Put all ${n} players from the pitch into their positions in the ${esc(s.formation)}.</small>
        </a>
      </div>
      <p><a class="btn ghost no-ml" href="#/squad/${sid}">‹ Back to ${esc(s.label)} squad</a></p>`;
  }

  async function startQuiz(scope) {
    quiz.scope = scope;
    $("#quiz").innerHTML = `<div class="card quiz-card"><p class="subs-empty">Building your quiz…</p></div>`;
    // Probe photos so photo questions can be used when photos exist.
    const ids = scope ? [...new Set(allEntries().filter((x) => x.season === scope).map((x) => x.pid))] : shuffle(Object.keys(careers)).slice(0, 24);
    await Promise.all(ids.map(resolvePhoto));
    const gens = scope ? seasonGens(scope) : generators;
    const kinds = Object.keys(gens);
    const cap = scope ? 2 : 3; // max questions of one kind
    const qs = [], seen = new Set(), used = {};
    let tries = 0;
    while (qs.length < QUIZ_LEN && tries++ < 600) {
      const k = pick(kinds);
      if ((used[k] || 0) >= cap && tries < 400) continue;
      const q = gens[k]();
      if (q && !seen.has(q.q)) { seen.add(q.q); qs.push(q); used[k] = (used[k] || 0) + 1; }
    }
    Object.assign(quiz, { qs, i: 0, score: 0, answered: false });
    drawQuiz();
  }
  function drawQuiz() {
    $("#quiz").innerHTML = `<div class="card quiz-card" id="quizBox"></div>`;
    const box = $("#quizBox");
    const sid = quiz.scope;
    if (quiz.i >= quiz.qs.length) {
      const n = quiz.qs.length, sc = quiz.score;
      const msg = sc === n ? "Perfect! True Blue." : sc >= n * 0.7 ? "Great knowledge!" : sc >= n * 0.4 ? "Not bad – keep learning." : "Time to study the squads!";
      box.innerHTML = `<div class="quiz-score"><div class="big">${sc}/${n}</div>
        <p class="result-split"><span class="ok">✓ ${sc} correct</span><span class="bad">✗ ${n - sc} wrong</span></p><p>${msg}</p>
        <button class="btn" id="quizAgain">Play again</button>
        ${sid ? `<a class="btn ghost" href="#/quiz/${sid}/drag">Drag the players</a><a class="btn ghost" href="#/squad/${sid}">Back to squad</a>`
              : `<a class="btn ghost" href="#/squad">Study the squads</a>`}</div>`;
      $("#quizAgain").onclick = () => startQuiz(sid);
      return;
    }
    const q = quiz.qs[quiz.i];
    box.innerHTML = `
      <div class="quiz-progress"><span>Question ${quiz.i + 1} of ${quiz.qs.length}</span><span>✓ ${quiz.score} · ✗ ${quiz.i - quiz.score}</span></div>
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
      ${quiz.scope ? "" : `<a class="btn ghost" href="#/squad/${q.season}">View ${seasonLabelFromId(q.season)}</a>`}</div>`;
    $("#quizNext").onclick = () => { quiz.i++; drawQuiz(); };
  }

  // ---------- drag quiz ----------
  // Every name shown on the pitch (up to 3 per position) goes into a shuffled list.
  // A drop is right when the position has the same role (e.g. any CB spot for a centre-back) and still has room.
  // A wrong drop counts as a mistake and the player goes back to the list to try again.
  const drag = { sid: null, targets: [], items: [], wrong: 0, firstTry: 0, placed: 0, sel: null };

  function dragItems(sid) {
    const s = CFC.seasons[sid];
    const out = [];
    (CFC.formations[s.formation] || []).forEach((t) => {
      (s.lineup[t.slot] || []).slice(0, MAX_PER_SLOT).forEach((e, depth) => out.push({ e, role: t.role, slot: t.slot, depth }));
    });
    return out;
  }
  function startDrag(sid) {
    const s = CFC.seasons[sid];
    const tpl = CFC.formations[s.formation] || [];
    const targets = tpl
      .map((t) => ({ t, cap: Math.min((s.lineup[t.slot] || []).length, MAX_PER_SLOT), placed: [] }))
      .filter((x) => x.cap > 0);
    const items = shuffle(dragItems(sid)).map((x, k) => ({ ...x, k, tries: 0, done: false }));
    Object.assign(drag, { sid, targets, items, wrong: 0, firstTry: 0, placed: 0, sel: null });
    drawDrag();
  }

  function dragSlotHTML(tg, i) {
    const placed = tg.placed.slice().sort((a, b) => a.depth - b.depth);
    const names = placed.map((it) =>
      `<li><span class="pname ${it.depth === 0 ? "starter" : "backup"}"><span class="no${it.e.no == null ? " unk" : ""}">${fmt(it.e.no)}</span>${esc(player(it.e.p).short)}</span></li>`).join("");
    const holes = Array.from({ length: tg.cap - placed.length }, () => `<li><span class="ph"></span></li>`).join("");
    return `<span class="role-tag big">${tg.t.role}</span><ul class="names">${names}${holes}</ul>`;
  }
  function chipHTML(it) {
    return `<button type="button" class="chip-p" data-k="${it.k}"><span class="no${it.e.no == null ? " unk" : ""}">${fmt(it.e.no)}</span>${esc(player(it.e.p).short)}</button>`;
  }

  function drawDrag() {
    const s = CFC.seasons[drag.sid];
    const lines = $("#pitch .pitch-lines").outerHTML;
    $("#quiz").innerHTML = `
      <div class="drag-head">
        <div class="drag-stats">
          <span>Placed <b id="dPlaced">0</b>/${drag.items.length}</span>
          <span class="ok">✓ <b id="dOk">0</b></span>
          <span class="bad">✗ <b id="dBad">0</b></span>
        </div>
        <a class="btn ghost small" href="#/quiz/${drag.sid}">Modes</a>
      </div>
      <div class="drag-layout">
        <div class="pitch-col">
          <div class="pitch drag-pitch">${lines}<div class="center-circle" aria-hidden="true"></div>
            <div class="slots">${drag.targets.map((tg, i) =>
              `<div class="slot dslot" data-i="${i}" style="left:${tg.t.x}%;top:${tg.t.y}%">${dragSlotHTML(tg, i)}</div>`).join("")}</div>
          </div>
          <p class="hint">${HOVER ? "Drag a name onto his position" : "Drag a name onto his position"} · or tap a name, then tap the position.</p>
        </div>
        <aside class="drag-pool">
          <h2 class="card-title">Players <small id="dLeft">${drag.items.length} left</small></h2>
          <div class="pool" id="dragPool">${drag.items.map(chipHTML).join("")}</div>
        </aside>
      </div>
      <div id="dragResult"></div>
      <div class="drag-toast" id="dragToast" hidden></div>`;
    bindDrag();
  }

  function dragStats() {
    $("#dPlaced").textContent = drag.placed;
    $("#dOk").textContent = drag.placed;
    $("#dBad").textContent = drag.wrong;
    $("#dLeft").textContent = `${drag.items.length - drag.placed} left`;
  }
  let toastTimer = null;
  function toast(msg, kind) {
    const t = $("#dragToast");
    if (!t) return;
    t.textContent = msg; t.className = `drag-toast ${kind}`; t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => (t.hidden = true), 1400);
  }
  function flash(el, cls) {
    el.classList.remove("flash-ok", "flash-bad"); void el.offsetWidth; el.classList.add(cls);
  }

  // Returns true when the player was placed.
  function dropOn(it, i) {
    const tg = drag.targets[i];
    const slotEl = document.querySelector(`.dslot[data-i="${i}"]`);
    const chip = document.querySelector(`.chip-p[data-k="${it.k}"]`);
    const name = player(it.e.p).short;
    if (tg.t.role === it.role && tg.placed.length >= tg.cap) {
      toast(`That ${tg.t.role} spot is full – try the other one`, "info");
      return false;
    }
    if (tg.t.role !== it.role) {
      it.tries++; drag.wrong++;
      flash(slotEl, "flash-bad");
      if (chip) {
        flash(chip, "shake");
        chip.addEventListener("animationend", () => chip.classList.remove("shake"), { once: true });
      }
      toast(`✗ ${name} is not a ${tg.t.role}`, "bad");
      if (navigator.vibrate) navigator.vibrate(60);
      dragStats();
      return false;
    }
    tg.placed.push(it); it.done = true; drag.placed++;
    if (it.tries === 0) drag.firstTry++;
    slotEl.innerHTML = dragSlotHTML(tg, i);
    flash(slotEl, "flash-ok");
    if (chip) chip.remove();
    toast(`✓ ${name} – ${ROLE_NAME[it.role] || it.role}`, "ok");
    dragStats();
    if (drag.placed === drag.items.length) setTimeout(finishDrag, 500);
    return true;
  }

  function selectChip(chip) {
    document.querySelectorAll(".chip-p.sel").forEach((c) => c !== chip && c.classList.remove("sel"));
    const on = chip && !chip.classList.contains("sel");
    if (chip) chip.classList.toggle("sel", on);
    drag.sel = on ? +chip.dataset.k : null;
    document.querySelector(".drag-pitch").classList.toggle("picking", drag.sel !== null);
  }

  function bindDrag() {
    const pool = $("#dragPool");
    const pitch = document.querySelector(".drag-pitch");
    let st = null;

    const slotAt = (x, y) => { const el = document.elementFromPoint(x, y); return el && el.closest(".dslot"); };
    const setOver = (el) => {
      document.querySelectorAll(".dslot.over").forEach((d) => d !== el && d.classList.remove("over"));
      if (el) el.classList.add("over");
    };

    function onMove(ev) {
      if (!st || ev.pointerId !== st.id) return;
      st.x = ev.clientX; st.y = ev.clientY;
      if (!st.ghost) {
        if (Math.hypot(st.x - st.x0, st.y - st.y0) < 6) return;
        const r = st.chip.getBoundingClientRect();
        st.dx = st.x0 - r.left; st.dy = st.y0 - r.top;
        st.ghost = st.chip.cloneNode(true);
        // The copy that follows the finger must not carry the red "shake" animation from an earlier wrong drop,
        // otherwise the animation overrides its position and it jumps to the top-left corner.
        st.ghost.classList.remove("sel", "shake", "dragging");
        st.ghost.classList.add("ghost");
        document.body.appendChild(st.ghost);
        st.chip.classList.add("dragging");
        selectChip(null);
        st.scroller = setInterval(() => {
          const edge = 70;
          if (st.y < edge) window.scrollBy(0, -10);
          else if (st.y > innerHeight - edge && !pool.contains(document.elementFromPoint(st.x, st.y))) window.scrollBy(0, 10);
        }, 16);
      }
      ev.preventDefault();
      st.ghost.style.left = `${st.x - st.dx}px`;
      st.ghost.style.top = `${st.y - st.dy}px`;
      setOver(slotAt(st.x, st.y));
    }
    function end(ev, cancel) {
      if (!st || ev.pointerId !== st.id) return;
      const s0 = st; st = null;
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onCancel);
      clearInterval(s0.scroller);
      setOver(null);
      if (!s0.ghost) { if (!cancel) selectChip(s0.chip); return; }
      const it = drag.items[+s0.chip.dataset.k];
      const target = cancel ? null : slotAt(s0.x, s0.y);
      const ok = target ? dropOn(it, +target.dataset.i) : false;
      s0.chip.classList.remove("dragging");
      if (ok) { s0.ghost.remove(); return; }
      // fly back to the list
      const r = s0.chip.isConnected ? s0.chip.getBoundingClientRect() : null;
      s0.ghost.classList.add("back");
      if (r) { s0.ghost.style.left = `${r.left}px`; s0.ghost.style.top = `${r.top}px`; }
      setTimeout(() => s0.ghost.remove(), 260);
    }
    const onUp = (ev) => end(ev, false);
    const onCancel = (ev) => end(ev, true);

    pool.addEventListener("pointerdown", (ev) => {
      const chip = ev.target.closest(".chip-p");
      if (!chip || st || (ev.pointerType === "mouse" && ev.button !== 0)) return;
      ev.preventDefault();
      st = { id: ev.pointerId, chip, x0: ev.clientX, y0: ev.clientY, x: ev.clientX, y: ev.clientY, ghost: null };
      window.addEventListener("pointermove", onMove, { passive: false });
      window.addEventListener("pointerup", onUp);
      window.addEventListener("pointercancel", onCancel);
    });
    pool.addEventListener("keydown", (ev) => {
      const chip = ev.target.closest(".chip-p");
      if (chip && (ev.key === "Enter" || ev.key === " ")) { ev.preventDefault(); selectChip(chip); }
    });
    // Tap mode: tap a name, then tap a position.
    pitch.addEventListener("click", (ev) => {
      const slot = ev.target.closest(".dslot");
      if (!slot || drag.sel === null) return;
      const k = drag.sel;
      if (dropOn(drag.items[k], +slot.dataset.i)) selectChip(null);
    });
  }

  function finishDrag() {
    const s = CFC.seasons[drag.sid];
    const n = drag.items.length, ok = drag.firstTry, bad = drag.wrong;
    const pct = Math.round((ok / n) * 100);
    const msg = bad === 0 ? "Perfect! You know this squad inside out." : pct >= 80 ? "Great job!" : pct >= 50 ? "Not bad – keep studying." : "Time to study this squad!";
    const missed = drag.items.filter((it) => it.tries > 0).sort((a, b) => b.tries - a.tries);
    $(".drag-pool").hidden = true;
    $("#dragResult").innerHTML = `
      <div class="card quiz-card drag-result">
        <div class="quiz-score">
          <div class="big">${ok}/${n}</div>
          <p class="result-split"><span class="ok">✓ ${ok} right first time</span><span class="bad">✗ ${bad} wrong move${bad === 1 ? "" : "s"}</span></p>
          <p>${msg}</p>
        </div>
        ${missed.length ? `<h3 class="missed-title">Players you got wrong</h3><ul class="missed">${missed.map((it) =>
          `<li><b>${esc(player(it.e.p).name)}</b> · ${esc(ROLE_NAME[it.role] || it.role)} <span class="bad">✗ ${it.tries}</span></li>`).join("")}</ul>` : ""}
        <div class="quiz-score">
          <button class="btn" id="dragAgain">Play again</button>
          <a class="btn ghost" href="#/quiz/${drag.sid}/mc">Multiple choice</a>
          <a class="btn ghost" href="#/squad/${drag.sid}">Back to squad</a>
        </div>
      </div>`;
    $("#dragAgain").onclick = () => startDrag(drag.sid);
    $("#dragResult").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  // ---------- installable app (PWA) ----------
  let installEvt = null;
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault(); installEvt = e;
    const b = $("#installBtn"); if (b) b.hidden = false;
  });
  window.addEventListener("appinstalled", () => { installEvt = null; const b = $("#installBtn"); if (b) b.hidden = true; });
  function initInstall() {
    const b = $("#installBtn");
    if (!b) return;
    b.addEventListener("click", async () => {
      if (!installEvt) return;
      installEvt.prompt();
      await installEvt.userChoice.catch(() => null);
      installEvt = null; b.hidden = true;
    });
    if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
      navigator.serviceWorker.register("sw.js").catch((err) => console.warn("Service worker not registered", err));
    }
  }

  // ---------- boot ----------
  async function boot() {
    await Promise.all(CFC.manifest.map((id) => loadScript(`data/seasons/${id}.js`)));
    buildIndex();
    if (!AVAILABLE.length) { $("#app").innerHTML = "<p>No season data found.</p>"; return; }
    initSeasonControls();
    initInstall();
    window.addEventListener("hashchange", route);
    route();
  }
  boot();
})();
