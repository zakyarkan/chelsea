CFC.addSeason({
  id: "2018-19",
  label: "2018/19",
  managers: [{ name: "Maurizio Sarri", period: "Jul 2018 – Jun 2019" }],
  formationBy: "Maurizio Sarri",
  formation: "4-3-3",
  competition: "Premier League",
  league: { pos: 3, of: 20, p: 38, w: 21, d: 9, l: 8, gf: 63, ga: 39, pts: 72 },
  cups: [
    { name: "Europa League", result: "Winners (4–1 v Arsenal in Baku)" },
    { name: "League Cup", result: "Runners-up (Man City, penalties)" },
    { name: "FA Cup", result: "Fifth round (Man Utd)" },
    { name: "Community Shield", result: "Runners-up (0–2 v Man City)" },
  ],
  trophies: ["Europa League"],
  topScorer: { p: "hazard", goals: 21 },
  statsNote: "Appearances include substitute appearances, all competitions. Order within a position: most starts first.",
  notes: [
    "Sarri's only season: Jorginho followed him from Napoli and Kepa replaced Courtois in goal.",
    "Eden Hazard's last season; he joined Real Madrid in June 2019.",
    "Christian Pulisic was signed from Dortmund in January and loaned straight back until the summer.",
  ],
  lineup: {
    GK: [
      { p: "kepa", no: 1, apps: 54, gls: 0 },
      { p: "caballero", no: 13, apps: 9, gls: 0 },
    ],
    RB: [
      { p: "azpilicueta", no: 28, apps: 57, gls: 1, captain: true },
      { p: "zappacosta", no: 21, apps: 17, gls: 0 },
    ],
    RCB: [
      { p: "rudiger", no: 2, apps: 44, gls: 1 },
      { p: "christensen", no: 27, apps: 29, gls: 0 },
      { p: "cahill", no: 24, apps: 8, gls: 0 },
    ],
    LCB: [{ p: "luiz", no: 30, apps: 50, gls: 3 }],
    LB: [
      { p: "alonso-m", no: 3, apps: 39, gls: 4 },
      { p: "emerson", no: 33, apps: 27, gls: 1 },
    ],
    DM: [
      { p: "jorginho", no: 5, apps: 54, gls: 2 },
      { p: "fabregas", no: 4, apps: 16, gls: 1, left: { type: "sold", to: "Monaco", fee: "£8.1m", date: "11 Jan 2019" } },
      { p: "ampadu", no: 44, apps: 5, gls: 0 },
    ],
    RCM: [
      { p: "kante", no: 7, apps: 53, gls: 5 },
      { p: "loftus-cheek", no: 12, apps: 40, gls: 10 },
    ],
    LCM: [
      { p: "kovacic", no: 17, apps: 51, gls: 0, joined: { type: "loan", from: "Real Madrid", until: "30 Jun 2019", date: "9 Aug 2018" } },
      { p: "barkley", no: 8, apps: 48, gls: 5 },
      { p: "drinkwater", no: 6, apps: 1, gls: 0 },
    ],
    RW: [
      { p: "willian", no: 22, apps: 56, gls: 8 },
      { p: "pedro", no: 11, apps: 52, gls: 13 },
      { p: "moses", no: 15, apps: 6, gls: 0, left: { type: "loan", to: "Fenerbahçe", date: "25 Jan 2019", until: "30 Jun 2020" } },
    ],
    LW: [
      { p: "hazard", no: 10, apps: 52, gls: 21 },
      { p: "hudson-odoi", no: 20, apps: 24, gls: 5 },
    ],
    ST: [
      { p: "giroud", no: 18, apps: 45, gls: 13 },
      { p: "morata", no: 29, apps: 24, gls: 9, left: { type: "loan", to: "Atlético Madrid", date: "28 Jan 2019", until: "30 Jun 2020" } },
      { p: "higuain", no: 9, apps: 18, gls: 5, joined: { type: "loan", from: "Juventus", until: "30 Jun 2019", date: "23 Jan 2019" } },
      { p: "abraham", no: 19, apps: 1, gls: 0, left: { type: "loan", to: "Aston Villa", date: "31 Aug 2018", until: "31 May 2019" } },
    ],
  },
});
