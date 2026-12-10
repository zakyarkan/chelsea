CFC.addSeason({
  id: "2012-13",
  label: "2012/13",
  managers: [
    { name: "Roberto Di Matteo", period: "Jun 2012 – 21 Nov 2012" },
    { name: "Rafael Benítez", period: "21 Nov 2012 – May 2013", note: "interim" },
  ],
  formationBy: "Rafael Benítez",
  formation: "4-2-3-1",
  competition: "Premier League",
  league: { pos: 3, of: 20, p: 38, w: 22, d: 9, l: 7, gf: 75, ga: 39, pts: 75 },
  cups: [
    { name: "Europa League", result: "Winners (2–1 v Benfica)" },
    { name: "Champions League", result: "Group stage" },
    { name: "FA Cup", result: "Semi-finals (Man City)" },
    { name: "League Cup", result: "Semi-finals (Swansea)" },
    { name: "Club World Cup", result: "Runners-up (Corinthians)" },
    { name: "UEFA Super Cup", result: "Runners-up (1–4 v Atlético Madrid)" },
    { name: "Community Shield", result: "Runners-up (2–3 v Man City)" },
  ],
  trophies: ["Europa League"],
  topScorer: { p: "torres", goals: 22 },
  statsNote: "Appearances include substitute appearances, all competitions. Order within a position: most starts first.",
  notes: [
    "Di Matteo was sacked in November; interim manager Rafael Benítez won the Europa League.",
    "Chelsea played in seven competitions. Eden Hazard (from Lille) and Oscar arrived in the summer.",
    "Lampard became Chelsea's all-time record goalscorer in May 2013.",
  ],
  lineup: {
    GK: [
      { p: "cech", no: 1, apps: 63, gls: 0 },
      { p: "turnbull", no: 22, apps: 7, gls: 0 },
    ],
    RB: [
      { p: "ivanovic", no: 2, apps: 59, gls: 8 },
      { p: "azpilicueta", no: 28, apps: 48, gls: 0, joined: { type: "signed", from: "Marseille", fee: "£7m", date: "24 Aug 2012" } },
      { p: "ferreira", no: 19, apps: 7, gls: 0 },
    ],
    RCB: [{ p: "cahill", no: 24, apps: 45, gls: 6 }],
    LCB: [
      { p: "luiz", no: 4, apps: 57, gls: 7 },
      { p: "terry", no: 26, apps: 27, gls: 6, captain: true },
    ],
    LB: [
      { p: "cole-a", no: 3, apps: 51, gls: 1 },
      { p: "bertrand", no: 34, apps: 38, gls: 2 },
      { p: "ake", no: 57, apps: 6, gls: 0 },
    ],
    LDM: [
      { p: "ramires", no: 7, apps: 62, gls: 9 },
      { p: "romeu", no: 6, apps: 9, gls: 1 },
    ],
    RDM: [
      { p: "lampard", no: 8, apps: 50, gls: 17 },
      { p: "mikel", no: 12, apps: 38, gls: 0 },
      { p: "meireles", no: 16, apps: 3, gls: 0, left: { type: "sold", to: "Fenerbahçe", fee: "£8m", date: "3 Sep 2012" } },
    ],
    LAM: [
      { p: "hazard", no: 17, apps: 62, gls: 13 },
      { p: "moses", no: 13, apps: 43, gls: 10, joined: { type: "signed", from: "Wigan Athletic", fee: "£7m", date: "24 Aug 2012" } },
      { p: "marin", no: 21, apps: 16, gls: 1 },
    ],
    CAM: [
      { p: "oscar", no: 11, apps: 64, gls: 12 },
      { p: "benayoun", back: true, no: 30, apps: 13, gls: 0, left: { type: "loan", to: "West Ham United", date: "31 Aug 2012", until: "3 Jan 2013 (then returned)" } },
      { p: "piazon", no: 35, apps: 3, gls: 0 },
    ],
    RAM: [{ p: "mata", no: 10, apps: 64, gls: 20 }],
    ST: [
      { p: "torres", no: 9, apps: 64, gls: 22 },
      { p: "ba", no: 29, apps: 22, gls: 6, joined: { type: "signed", from: "Newcastle United", fee: "£7m", date: "4 Jan 2013" } },
      { p: "sturridge", no: 23, apps: 12, gls: 2, left: { type: "sold", to: "Liverpool", fee: "£12m", date: "2 Jan 2013" } },
    ],
  },
});
