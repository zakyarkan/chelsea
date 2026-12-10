CFC.addSeason({
  id: "2013-14",
  label: "2013/14",
  managers: [{ name: "José Mourinho", period: "Jun 2013 – May 2014" }],
  formationBy: "José Mourinho",
  formation: "4-2-3-1",
  competition: "Premier League",
  league: { pos: 3, of: 20, p: 38, w: 25, d: 7, l: 6, gf: 71, ga: 27, pts: 82 },
  cups: [
    { name: "Champions League", result: "Semi-finals (lost 3–1 agg. to Atlético Madrid)" },
    { name: "UEFA Super Cup", result: "Lost on penalties to Bayern Munich" },
    { name: "FA Cup", result: "Fifth round (Man City)" },
    { name: "League Cup", result: "Quarter-finals (Sunderland)" },
  ],
  trophies: [],
  topScorer: { p: "hazard", goals: 17 },
  statsNote: "Appearances include substitute appearances, all competitions. Order within a position: most starts first.",
  notes: [
    "Mourinho returned for a second spell in June 2013.",
    "No trophy, but 82 points was the best league tally since 2009/10.",
    "January: Mata sold to Man Utd for £37.1m; Matić and Salah arrived.",
  ],
  lineup: {
    GK: [
      { p: "cech", no: 1, apps: 46, gls: 0 },
      { p: "schwarzer", no: 23, apps: 12, gls: 0 },
    ],
    RB: [{ p: "ivanovic", no: 2, apps: 50, gls: 3 }],
    RCB: [
      { p: "cahill", no: 24, apps: 47, gls: 2 },
      { p: "luiz", no: 4, apps: 34, gls: 0 },
    ],
    LCB: [
      { p: "terry", no: 26, apps: 47, gls: 2, captain: true },
      { p: "kalas", no: 33, apps: 4, gls: 0 },
    ],
    LB: [
      { p: "azpilicueta", no: 28, apps: 44, gls: 1 },
      { p: "cole-a", no: 3, apps: 26, gls: 0 },
      { p: "bertrand", no: 34, apps: 3, gls: 0, left: { type: "loan", to: "Aston Villa", date: "17 Jan 2014", until: "30 Jun 2014" } },
      { p: "ake", no: 27, apps: 1, gls: 0 },
    ],
    LDM: [
      { p: "ramires", no: 7, apps: 46, gls: 4 },
      { p: "matic", no: 21, apps: 19, gls: 0, joined: { type: "signed", from: "Benfica", date: "15 Jan 2014" } },
      { p: "van-ginkel", no: 16, apps: 4, gls: 0 },
    ],
    RDM: [
      { p: "lampard", no: 8, apps: 40, gls: 8 },
      { p: "mikel", no: 12, apps: 36, gls: 2 },
      { p: "essien", no: 5, apps: 9, gls: 0, left: { type: "free", to: "AC Milan", date: "27 Jan 2014" } },
      { p: "baker", no: 47, apps: 1, gls: 0 },
    ],
    LAM: [
      { p: "hazard", no: 17, apps: 49, gls: 17 },
      { p: "schurrle", no: 14, apps: 43, gls: 9 },
    ],
    CAM: [
      { p: "oscar", no: 11, apps: 47, gls: 11 },
      { p: "mata", no: 10, apps: 17, gls: 1, left: { type: "sold", to: "Manchester United", fee: "£37.1m", date: "25 Jan 2014" } },
      { p: "de-bruyne", no: 15, apps: 9, gls: 0, left: { type: "sold", to: "VfL Wolfsburg", fee: "£16.5m", date: "18 Jan 2014" } },
    ],
    RAM: [
      { p: "willian", no: 22, apps: 42, gls: 4, joined: { type: "signed", from: "Anzhi Makhachkala", fee: "£32m", date: "Aug 2013" } },
      { p: "salah", no: 15, apps: 11, gls: 2, joined: { type: "signed", from: "FC Basel", fee: "£11m", date: "26 Jan 2014" } },
      { p: "swift", no: 49, apps: 1, gls: 0 },
    ],
    ST: [
      { p: "etoo", no: 29, apps: 35, gls: 12, joined: { type: "signed", from: "Anzhi Makhachkala", fee: "Free", date: "29 Aug 2013" } },
      { p: "torres", no: 9, apps: 41, gls: 11 },
      { p: "ba", no: 19, apps: 29, gls: 8 },
      { p: "lukaku", no: 18, apps: 3, gls: 0, left: { type: "loan", to: "Everton", date: "2 Sep 2013", until: "30 Jun 2014" } },
    ],
  },
});
