CFC.addSeason({
  id: "2014-15",
  label: "2014/15",
  managers: [{ name: "José Mourinho", period: "Jul 2014 – May 2015" }],
  formationBy: "José Mourinho",
  formation: "4-2-3-1",
  competition: "Premier League",
  league: { pos: 1, of: 20, p: 38, w: 26, d: 9, l: 3, gf: 73, ga: 32, pts: 87 },
  cups: [
    { name: "League Cup", result: "Winners (2–0 v Tottenham)" },
    { name: "Champions League", result: "Round of 16 (PSG, away goals)" },
    { name: "FA Cup", result: "Fourth round" },
  ],
  trophies: ["Premier League", "League Cup"],
  topScorer: { p: "costa", goals: 21 },
  statsNote: "Appearances include substitute appearances, all competitions. Order within a position: most starts first.",
  notes: [
    "Title clinched with a win over Crystal Palace on 3 May 2015.",
    "Diego Costa (from Atlético) scored 20 league goals; Fàbregas made 18 league assists.",
    "Didier Drogba returned for one final season.",
  ],
  lineup: {
    GK: [
      { p: "courtois", no: 13, apps: 39, gls: 0 },
      { p: "cech", no: 1, apps: 16, gls: 0 },
    ],
    RB: [{ p: "ivanovic", no: 2, apps: 49, gls: 6 }],
    RCB: [
      { p: "cahill", no: 24, apps: 48, gls: 3 },
      { p: "zouma", no: 5, apps: 26, gls: 2 },
      { p: "christensen", no: 31, apps: 3, gls: 0 },
    ],
    LCB: [{ p: "terry", no: 26, apps: 49, gls: 8, captain: true }],
    LB: [
      { p: "azpilicueta", no: 28, apps: 40, gls: 0 },
      { p: "filipe-luis", no: 3, apps: 26, gls: 1 },
      { p: "ake", back: true, no: 6, apps: 5, gls: 0, left: { type: "loan", to: "Reading", date: "25 Mar 2015", until: "22 Apr 2015" } },
    ],
    LDM: [
      { p: "matic", no: 21, apps: 49, gls: 3 },
      { p: "mikel", no: 12, apps: 26, gls: 1 },
      { p: "loftus-cheek", no: 36, apps: 4, gls: 0 },
    ],
    RDM: [
      { p: "fabregas", no: 4, apps: 47, gls: 5 },
      { p: "ramires", no: 7, apps: 34, gls: 4 },
    ],
    LAM: [
      { p: "hazard", no: 10, apps: 52, gls: 19 },
      { p: "schurrle", no: 14, apps: 22, gls: 5, left: { type: "sold", to: "VfL Wolfsburg", fee: "£22m", date: "2 Feb 2015" } },
      { p: "brown-i", no: 37, apps: 1, gls: 0 },
    ],
    CAM: [{ p: "oscar", no: 8, apps: 41, gls: 7 }],
    RAM: [
      { p: "willian", no: 22, apps: 49, gls: 4 },
      { p: "cuadrado", no: 23, apps: 14, gls: 0, joined: { type: "signed", from: "Fiorentina", fee: "£26m", date: "2 Feb 2015" } },
      { p: "salah", no: 17, apps: 8, gls: 0, left: { type: "loan", to: "Fiorentina", date: "2 Feb 2015", until: "30 Jun 2015" } },
    ],
    ST: [
      { p: "costa", no: 19, apps: 37, gls: 21 },
      { p: "drogba", no: 11, apps: 40, gls: 7 },
      { p: "remy", no: 18, apps: 27, gls: 9, joined: { type: "signed", from: "QPR", fee: "£10.5m", date: "31 Aug 2014" } },
      { p: "solanke", no: 35, apps: 1, gls: 0 },
    ],
  },
});
