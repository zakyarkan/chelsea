CFC.addSeason({
  id: "2015-16",
  label: "2015/16",
  managers: [
    { name: "José Mourinho", period: "Jul 2015 – 17 Dec 2015" },
    { name: "Guus Hiddink", period: "19 Dec 2015 – May 2016", note: "interim" },
  ],
  formationBy: "Guus Hiddink",
  formation: "4-2-3-1",
  competition: "Premier League",
  league: { pos: 10, of: 20, p: 38, w: 12, d: 14, l: 12, gf: 59, ga: 53, pts: 50 },
  cups: [
    { name: "Champions League", result: "Round of 16 (PSG, 4–2 agg.)" },
    { name: "FA Cup", result: "Quarter-finals (Everton)" },
    { name: "League Cup", result: "Fourth round (Stoke, penalties)" },
    { name: "Community Shield", result: "Runners-up (0–1 v Arsenal)" },
  ],
  trophies: [],
  topScorer: { p: "costa", goals: 16 },
  statsNote: "Appearances include substitute appearances, all competitions. Order within a position: most starts first. Formation shown is Hiddink's, who took charge of more league games.",
  notes: [
    "The defending champions slumped; Mourinho was sacked in December with the team just above the relegation zone.",
    "Guus Hiddink returned as interim manager and steadied the side to a 10th-place finish.",
    "The first season since 2003/04 without Petr Čech, who joined Arsenal.",
  ],
  lineup: {
    GK: [
      { p: "courtois", no: 13, apps: 30, gls: 0 },
      { p: "begovic", no: 1, apps: 25, gls: 0 },
    ],
    RB: [
      { p: "ivanovic", no: 2, apps: 43, gls: 2 },
      { p: "tomori", no: 43, apps: 1, gls: 0 },
    ],
    RCB: [
      { p: "cahill", no: 24, apps: 37, gls: 4 },
      { p: "zouma", no: 5, apps: 32, gls: 2 },
      { p: "miazga", no: 20, apps: 2, gls: 0, joined: { type: "signed", from: "New York Red Bulls", date: "30 Jan 2016" } },
    ],
    LCB: [
      { p: "terry", no: 26, apps: 33, gls: 1, captain: true },
      { p: "clarke-salter", no: 37, apps: 1, gls: 0 },
      { p: "djilobodji", no: 15, apps: 1, gls: 0, joined: { type: "signed", from: "Nantes", date: "1 Sep 2015" }, left: { type: "loan", to: "Werder Bremen", date: "21 Jan 2016", until: "30 Jun 2016" } },
    ],
    LB: [
      { p: "azpilicueta", no: 28, apps: 49, gls: 2 },
      { p: "rahman", no: 6, apps: 23, gls: 0, joined: { type: "signed", from: "FC Augsburg", fee: "£20m", date: "16 Aug 2015" } },
    ],
    LDM: [
      { p: "matic", no: 21, apps: 43, gls: 2 },
      { p: "mikel", no: 12, apps: 33, gls: 1 },
      { p: "loftus-cheek", no: 36, apps: 17, gls: 2 },
    ],
    RDM: [
      { p: "fabregas", no: 4, apps: 49, gls: 6 },
      { p: "ramires", no: 7, apps: 21, gls: 3, left: { type: "sold", to: "Jiangsu Suning", fee: "£25m", date: "27 Jan 2016" } },
    ],
    LAM: [
      { p: "hazard", no: 10, apps: 43, gls: 6 },
      { p: "kenedy", no: 16, apps: 20, gls: 2, joined: { type: "signed", from: "Fluminense", date: "22 Aug 2015" } },
      { p: "traore-b", no: 14, apps: 16, gls: 4 },
    ],
    CAM: [{ p: "oscar", no: 8, apps: 40, gls: 8 }],
    RAM: [
      { p: "willian", no: 22, apps: 49, gls: 11 },
      { p: "pedro", no: 17, apps: 40, gls: 8, joined: { type: "signed", from: "Barcelona", date: "20 Aug 2015" } },
      { p: "moses", no: null, apps: 1, gls: 0, left: { type: "loan", to: "West Ham United", date: "1 Sep 2015", until: "30 Jun 2016" } },
      { p: "cuadrado", no: null, apps: 1, gls: 0, left: { type: "loan", to: "Juventus", date: "25 Aug 2015", until: "30 Jun 2016" } },
    ],
    ST: [
      { p: "costa", no: 19, apps: 41, gls: 16 },
      { p: "remy", no: 18, apps: 20, gls: 3 },
      { p: "falcao", no: 9, apps: 12, gls: 1, joined: { type: "loan", from: "Monaco", until: "end of season" } },
      { p: "pato", no: 11, apps: 2, gls: 1, joined: { type: "loan", from: "Corinthians", until: "end of season", date: "Jan 2016" } },
      { p: "abraham", no: 42, apps: 2, gls: 0 },
    ],
  },
});
