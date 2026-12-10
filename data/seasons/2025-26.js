CFC.addSeason({
  id: "2025-26",
  label: "2025/26",
  managers: [
    { name: "Enzo Maresca", period: "Jul 2025 – 1 Jan 2026" },
    { name: "Calum McFarlane", period: "1 – 8 Jan 2026", caretaker: true },
    { name: "Liam Rosenior", period: "8 Jan 2026 – 22 Apr 2026" },
    { name: "Calum McFarlane", period: "22 Apr 2026 – May 2026", note: "interim" },
  ],
  formationBy: "Enzo Maresca",
  formation: "4-2-3-1",
  competition: "Premier League",
  league: { pos: 10, of: 20, p: 38, w: 14, d: 10, l: 14, gf: 58, ga: 52, pts: 52 },
  cups: [
    { name: "FA Cup", result: "Runners-up (lost 1–0 to Man City)" },
    { name: "League Cup", result: "Semi-finals (lost 4–2 agg. to Arsenal)" },
    { name: "Champions League", result: "Round of 16 (Paris Saint-Germain)" },
  ],
  trophies: [],
  topScorer: { p: "joao-pedro", goals: 20 },
  statsNote: "Appearances include substitute appearances, all competitions. Order within a position: most starts first.",
  notes: [
    "The season started only 35 days after the Club World Cup final – Chelsea's shortest-ever summer break.",
    "Maresca left by mutual consent on New Year's Day with Chelsea fifth; Liam Rosenior lasted 107 days.",
    "Tenth place meant no European football. João Pedro (20 goals) was voted Player of the Season.",
  ],
  lineup: {
    GK: [
      { p: "sanchez-r", no: 1, apps: 50, gls: 0 },
      { p: "jorgensen", no: 12, apps: 12, gls: 0 },
    ],
    RB: [
      { p: "gusto", no: 27, apps: 49, gls: 3 },
      { p: "james-r", no: 24, apps: 39, gls: 2, captain: true },
    ],
    RCB: [
      { p: "chalobah-t", no: 23, apps: 47, gls: 3 },
      { p: "adarabioyo", no: 4, apps: 29, gls: 2 },
      { p: "acheampong", no: 34, apps: 30, gls: 2 },
    ],
    LCB: [
      { p: "fofana-w", no: 29, apps: 38, gls: 0 },
      { p: "badiashile", no: 5, apps: 16, gls: 0 },
      { p: "sarr-mamadou", no: 19, apps: 6, gls: 0, joined: { type: "returned", from: "Strasbourg", date: "Jan 2026" } },
      { p: "colwill", no: 6, apps: 4, gls: 0 },
    ],
    LB: [
      { p: "cucurella", no: 3, apps: 50, gls: 1 },
      { p: "hato", no: 21, apps: 36, gls: 2 },
    ],
    LDM: [
      { p: "caicedo", no: 25, apps: 50, gls: 5 },
      { p: "lavia", no: 45, apps: 20, gls: 0 },
      { p: "essugo", no: 14, apps: 5, gls: 0 },
    ],
    RDM: [
      { p: "fernandez-e", no: 8, apps: 54, gls: 15 },
      { p: "santos-a", no: 17, apps: 43, gls: 3 },
      { p: "walsh-r", no: null, apps: 2, gls: 0 },
    ],
    CAM: [
      { p: "palmer", no: 10, apps: 34, gls: 11 },
      { p: "buonanotte", no: null, apps: 8, gls: 1 },
    ],
    LAM: [
      { p: "garnacho", no: 49, apps: 43, gls: 8, joined: { type: "signed", from: "Manchester United", date: "Aug 2025" } },
      { p: "gittens", no: 11, apps: 27, gls: 1 },
      { p: "george-t", no: null, apps: 11, gls: 3 },
      { p: "mheuka", no: null, apps: 4, gls: 0 },
    ],
    RAM: [
      { p: "neto-p", no: 7, apps: 52, gls: 10 },
      { p: "estevao", no: 41, apps: 36, gls: 8 },
      { p: "derry", no: null, apps: 3, gls: 0 },
      { p: "kavuma-mcqueen", no: null, apps: 1, gls: 0 },
    ],
    ST: [
      { p: "joao-pedro", no: 20, apps: 50, gls: 20 },
      { p: "delap", no: 9, apps: 41, gls: 2 },
      { p: "guiu", no: 38, apps: 13, gls: 2, back: true, left: { type: "loan", to: "Sunderland", until: "recalled early" } },
    ],
  },
});
