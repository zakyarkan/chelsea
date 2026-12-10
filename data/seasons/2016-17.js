CFC.addSeason({
  id: "2016-17",
  label: "2016/17",
  managers: [{ name: "Antonio Conte", period: "Jul 2016 – May 2017" }],
  formationBy: "Antonio Conte",
  formation: "3-4-3",
  competition: "Premier League",
  league: { pos: 1, of: 20, p: 38, w: 30, d: 3, l: 5, gf: 85, ga: 33, pts: 93 },
  cups: [
    { name: "FA Cup", result: "Runners-up (lost 2–1 to Arsenal)" },
    { name: "League Cup", result: "Fourth round (West Ham)" },
  ],
  trophies: ["Premier League"],
  topScorer: { p: "costa", goals: 22 },
  statsNote: "Appearances include substitute appearances, all competitions. Order within a position: most starts first.",
  notes: [
    "Conte switched to a back three in the autumn and Chelsea won 13 league games in a row.",
    "30 league wins and 93 points; no European football this season.",
    "N'Golo Kanté, signed from Leicester, was the Premier League Player of the Season.",
  ],
  lineup: {
    GK: [
      { p: "courtois", no: 13, apps: 39, gls: 0 },
      { p: "begovic", no: 1, apps: 8, gls: 0 },
    ],
    LCB: [
      { p: "cahill", no: 24, apps: 43, gls: 8 },
      { p: "ake", no: 6, apps: 5, gls: 0, joined: { type: "returned", from: "Bournemouth (recalled)", date: "8 Jan 2017" } },
    ],
    CB: [
      { p: "luiz", no: 30, apps: 38, gls: 1, joined: { type: "signed", from: "Paris Saint-Germain", date: "31 Aug 2016" } },
      { p: "terry", no: 26, apps: 14, gls: 1, captain: true },
      { p: "zouma", no: 5, apps: 13, gls: 0 },
    ],
    RCB: [
      { p: "azpilicueta", no: 28, apps: 47, gls: 2 },
      { p: "ivanovic", no: 2, apps: 16, gls: 1, left: { type: "free", to: "Zenit Saint Petersburg", date: "1 Feb 2017" } },
    ],
    LWB: [
      { p: "alonso-m", no: 3, apps: 35, gls: 6, joined: { type: "signed", from: "Fiorentina", date: "31 Aug 2016" } },
      { p: "kenedy", back: true, no: 16, apps: 2, gls: 0, left: { type: "loan", to: "Watford", date: "30 Aug 2016", until: "12 Dec 2016 (recalled)" } },
    ],
    RWB: [
      { p: "moses", no: 15, apps: 40, gls: 4 },
      { p: "aina", no: 34, apps: 6, gls: 0 },
    ],
    LCM: [
      { p: "kante", no: 7, apps: 41, gls: 2 },
      { p: "fabregas", no: 4, apps: 37, gls: 7 },
      { p: "chalobah", no: 29, apps: 15, gls: 0 },
    ],
    RCM: [
      { p: "matic", no: 21, apps: 40, gls: 2 },
      { p: "oscar", no: 8, apps: 11, gls: 0, left: { type: "sold", to: "Shanghai SIPG", fee: "£60m", date: "23 Dec 2016" } },
      { p: "loftus-cheek", no: 14, apps: 11, gls: 0 },
    ],
    LW: [{ p: "hazard", no: 10, apps: 43, gls: 17 }],
    RW: [
      { p: "pedro", no: 11, apps: 43, gls: 13 },
      { p: "willian", no: 22, apps: 41, gls: 12 },
    ],
    ST: [
      { p: "costa", no: 19, apps: 42, gls: 22 },
      { p: "batshuayi", no: 23, apps: 28, gls: 9 },
    ],
  },
});
