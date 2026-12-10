CFC.addSeason({
  id: "2021-22",
  label: "2021/22",
  managers: [{ name: "Thomas Tuchel", period: "Jul 2021 – May 2022" }],
  formationBy: "Thomas Tuchel",
  formation: "3-4-2-1",
  competition: "Premier League",
  league: { pos: 3, of: 20, p: 38, w: 21, d: 11, l: 6, gf: 76, ga: 33, pts: 74 },
  cups: [
    { name: "UEFA Super Cup", result: "Winners (v Villarreal, penalties)" },
    { name: "Club World Cup", result: "Winners (2–1 a.e.t. v Palmeiras)" },
    { name: "FA Cup", result: "Runners-up (Liverpool, penalties)" },
    { name: "League Cup", result: "Runners-up (Liverpool, 11–10 on penalties)" },
    { name: "Champions League", result: "Quarter-finals (lost 5–4 agg. to Real Madrid)" },
  ],
  trophies: ["UEFA Super Cup", "Club World Cup"],
  topScorer: { p: "lukaku", goals: 15 },
  statsNote: "Appearances include substitute appearances, all competitions. Order within a position: most starts first.",
  notes: [
    "Romelu Lukaku returned from Inter for £97.5m.",
    "Two trophies, plus two domestic finals lost to Liverpool on penalties.",
    "In spring 2022 owner Roman Abramovich was sanctioned; the club was sold to a Todd Boehly-led consortium in May 2022.",
  ],
  lineup: {
    GK: [
      { p: "mendy-e", no: 16, apps: 49, gls: 0 },
      { p: "kepa", no: 1, apps: 15, gls: 0 },
      { p: "bettinelli", no: 13, apps: 1, gls: 0 },
    ],
    LCB: [
      { p: "rudiger", no: 2, apps: 54, gls: 5 },
      { p: "sarr-malang", no: 31, apps: 21, gls: 0 },
    ],
    CB: [
      { p: "thiago-silva", no: 6, apps: 48, gls: 3 },
      { p: "christensen", no: 4, apps: 34, gls: 2 },
      { p: "zouma", no: 15, apps: 1, gls: 0, left: { type: "sold", to: "West Ham United", fee: "£31.5m", date: "28 Aug 2021" } },
    ],
    RCB: [
      { p: "azpilicueta", no: 28, apps: 47, gls: 3, captain: true },
      { p: "chalobah-t", no: 14, apps: 30, gls: 4 },
    ],
    LWB: [
      { p: "alonso-m", no: 3, apps: 46, gls: 5 },
      { p: "chilwell", no: 21, apps: 13, gls: 3 },
      { p: "kenedy", back: true, no: 23, apps: 3, gls: 0, left: { type: "loan", to: "Flamengo", date: "18 Aug 2021", until: "13 Jan 2022 (recalled)" } },
      { p: "hall-l", no: null, apps: 1, gls: 0 },
      { p: "emerson", no: 33, apps: 1, gls: 0, left: { type: "loan", to: "Lyon", date: "19 Aug 2021", until: "end of season" } },
    ],
    RWB: [{ p: "james-r", no: 24, apps: 39, gls: 6 }],
    LCM: [
      { p: "jorginho", no: 5, apps: 47, gls: 9 },
      { p: "kovacic", no: 8, apps: 44, gls: 2 },
      { p: "saul", no: 17, apps: 23, gls: 1, joined: { type: "loan", from: "Atlético Madrid", until: "end of season", date: "31 Aug 2021" } },
    ],
    RCM: [
      { p: "kante", no: 7, apps: 42, gls: 2 },
      { p: "loftus-cheek", no: 12, apps: 40, gls: 1 },
      { p: "barkley", no: 18, apps: 14, gls: 1 },
      { p: "simons-x", no: null, apps: 1, gls: 0 },
    ],
    LAM: [
      { p: "mount", no: 19, apps: 53, gls: 13 },
      { p: "hudson-odoi", no: 20, apps: 28, gls: 3 },
      { p: "pulisic", no: 10, apps: 38, gls: 8 },
    ],
    RAM: [
      { p: "havertz", no: 29, apps: 47, gls: 14 },
      { p: "ziyech", no: 22, apps: 44, gls: 8 },
      { p: "vale", no: 68, apps: 5, gls: 0 },
    ],
    ST: [
      { p: "lukaku", no: 9, apps: 44, gls: 15 },
      { p: "werner", no: 11, apps: 37, gls: 11 },
      { p: "soonsup-bell", no: null, apps: 1, gls: 0 },
    ],
  },
});
