CFC.addSeason({
  id: "2005-06",
  label: "2005/06",
  managers: [{ name: "José Mourinho", period: "Jul 2005 – May 2006" }],
  formationBy: "José Mourinho",
  formation: "4-3-3",
  competition: "Premier League",
  league: { pos: 1, of: 20, p: 38, w: 29, d: 4, l: 5, gf: 72, ga: 22, pts: 91 },
  cups: [
    { name: "Community Shield", result: "Winners (2–1 v Arsenal)" },
    { name: "Champions League", result: "Round of 16 (Barcelona)" },
    { name: "FA Cup", result: "Semi-finals (Liverpool)" },
    { name: "League Cup", result: "Third round (Charlton, penalties)" },
  ],
  trophies: ["Premier League", "Community Shield"],
  topScorer: { p: "lampard", goals: 20 },
  statsNote: "Appearances include substitute appearances, all competitions. Order within a position: most starts first.",
  notes: [
    "Centenary season: a second straight league title.",
    "20 wins from the first 22 league games.",
    "Michael Essien (£24.4m from Lyon) and Shaun Wright-Phillips (£21m from Man City) arrived.",
  ],
  lineup: {
    GK: [
      { p: "cech", no: 1, apps: 42, gls: 0 },
      { p: "cudicini", no: 23, apps: 12, gls: 0 },
      { p: "pidgeley", no: 40, apps: 1, gls: 0, left: { type: "loan", to: "Millwall", date: "28 Nov 2005" } },
    ],
    RB: [
      { p: "ferreira", no: 20, apps: 32, gls: 1 },
      { p: "johnson-g", no: 2, apps: 8, gls: 0 },
    ],
    RCB: [
      { p: "terry", no: 26, apps: 50, gls: 7, captain: true },
      { p: "huth", no: 29, apps: 21, gls: 0 },
    ],
    LCB: [
      { p: "gallas", no: 13, apps: 45, gls: 5 },
      { p: "carvalho", no: 6, apps: 35, gls: 3 },
    ],
    LB: [
      { p: "del-horno", no: 3, apps: 34, gls: 1 },
      { p: "bridge", no: 18, apps: 2, gls: 0, left: { type: "loan", to: "Fulham", until: "end of season", date: "Jan 2006" } },
    ],
    DM: [
      { p: "makelele", no: 4, apps: 41, gls: 0 },
      { p: "diarra-l", no: 19, apps: 7, gls: 0 },
    ],
    RCM: [
      { p: "lampard", no: 8, apps: 50, gls: 20 },
      { p: "geremi", no: 14, apps: 22, gls: 2 },
      { p: "maniche", no: 7, apps: 11, gls: 0, joined: { type: "loan", from: "Dynamo Moscow", until: "end of season", date: "4 Jan 2006" } },
      { p: "tiago", no: 30, apps: 1, gls: 0, left: { type: "sold", to: "Lyon", fee: "£6.5m", date: "Aug 2005" } },
    ],
    LCM: [
      { p: "essien", no: 5, apps: 42, gls: 2, joined: { type: "signed", from: "Lyon", fee: "£24.4m", date: "19 Aug 2005" } },
      { p: "gudjohnsen", no: 22, apps: 37, gls: 3 },
      { p: "smith-jimmy", no: 46, apps: 1, gls: 0 },
    ],
    RW: [
      { p: "cole-j", no: 10, apps: 48, gls: 10 },
      { p: "wright-phillips", no: 24, apps: 39, gls: 0 },
    ],
    LW: [
      { p: "robben", no: 16, apps: 40, gls: 7 },
      { p: "duff", no: 11, apps: 40, gls: 3 },
    ],
    ST: [
      { p: "drogba", no: 15, apps: 41, gls: 16 },
      { p: "crespo", no: 9, apps: 42, gls: 13 },
      { p: "cole-c", no: 12, apps: 13, gls: 1 },
    ],
  },
});
