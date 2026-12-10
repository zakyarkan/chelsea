CFC.addSeason({
  id: "2017-18",
  label: "2017/18",
  managers: [{ name: "Antonio Conte", period: "Jul 2017 – May 2018" }],
  formationBy: "Antonio Conte",
  formation: "3-4-3",
  competition: "Premier League",
  league: { pos: 5, of: 20, p: 38, w: 21, d: 7, l: 10, gf: 62, ga: 38, pts: 70 },
  cups: [
    { name: "FA Cup", result: "Winners (1–0 v Man Utd)" },
    { name: "Champions League", result: "Round of 16 (Barcelona)" },
    { name: "League Cup", result: "Semi-finals (Arsenal)" },
    { name: "Community Shield", result: "Lost on penalties to Arsenal" },
  ],
  trophies: ["FA Cup"],
  topScorer: { p: "hazard", goals: 17 },
  statsNote: "Appearances include substitute appearances, all competitions. Order within a position: most starts first.",
  notes: [
    "The first season since 1997/98 without John Terry, who joined Aston Villa.",
    "Álvaro Morata arrived from Real Madrid; Diego Costa was frozen out and sold to Atlético Madrid in January for £50m.",
    "Fifth place, but Conte signed off with the FA Cup; he left in the summer.",
  ],
  lineup: {
    GK: [
      { p: "courtois", no: 13, apps: 46, gls: 0 },
      { p: "caballero", no: 1, apps: 13, gls: 0 },
    ],
    LCB: [
      { p: "rudiger", no: 2, apps: 45, gls: 3 },
      { p: "cahill", no: 24, apps: 43, gls: 0, captain: true },
    ],
    CB: [
      { p: "christensen", no: 27, apps: 40, gls: 0 },
      { p: "luiz", no: 30, apps: 17, gls: 2 },
      { p: "clarke-salter", no: null, apps: 1, gls: 0, left: { type: "loan", to: "Sunderland", date: "8 Jan 2018", until: "30 Jun 2018" } },
    ],
    RCB: [{ p: "azpilicueta", no: 28, apps: 52, gls: 3 }],
    LWB: [
      { p: "alonso-m", no: 3, apps: 46, gls: 8 },
      { p: "emerson", no: 33, apps: 7, gls: 0, joined: { type: "signed", from: "Roma", date: "30 Jan 2018" } },
      { p: "kenedy", no: 16, apps: 5, gls: 1, left: { type: "loan", to: "Newcastle United", date: "23 Jan 2018", until: "30 Jun 2018" } },
    ],
    RWB: [
      { p: "moses", no: 15, apps: 38, gls: 4 },
      { p: "zappacosta", no: 21, apps: 35, gls: 2, joined: { type: "signed", from: "Torino", date: "31 Aug 2017" } },
      { p: "sterling-d", no: null, apps: 2, gls: 0 },
    ],
    LCM: [
      { p: "kante", no: 7, apps: 48, gls: 1 },
      { p: "drinkwater", no: 6, apps: 22, gls: 1, joined: { type: "signed", from: "Leicester City", date: "31 Aug 2017" } },
      { p: "ampadu", no: 44, apps: 7, gls: 0 },
    ],
    RCM: [
      { p: "fabregas", no: 4, apps: 49, gls: 3 },
      { p: "bakayoko", no: 14, apps: 43, gls: 3 },
      { p: "barkley", no: 8, apps: 4, gls: 0, joined: { type: "signed", from: "Everton", fee: "£15m", date: "5 Jan 2018" } },
    ],
    LW: [
      { p: "hazard", no: 10, apps: 51, gls: 17 },
      { p: "musonda", no: 17, apps: 7, gls: 1, left: { type: "loan", to: "Celtic", date: "29 Jan 2018", until: "17 May 2018" } },
      { p: "boga", no: null, apps: 1, gls: 0, left: { type: "loan", to: "Birmingham City", date: "28 Aug 2017", until: "30 Jun 2018" } },
    ],
    RW: [
      { p: "willian", no: 22, apps: 55, gls: 13 },
      { p: "pedro", no: 11, apps: 48, gls: 7 },
      { p: "hudson-odoi", no: null, apps: 4, gls: 0 },
      { p: "scott-k", no: null, apps: 1, gls: 0 },
    ],
    ST: [
      { p: "morata", no: 9, apps: 48, gls: 15 },
      { p: "batshuayi", no: 23, apps: 25, gls: 10, left: { type: "loan", to: "Borussia Dortmund", date: "31 Jan 2018", until: "30 Jun 2018" } },
      { p: "giroud", no: 18, apps: 18, gls: 5, joined: { type: "signed", from: "Arsenal", date: "31 Jan 2018" } },
    ],
  },
});
