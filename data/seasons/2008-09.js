CFC.addSeason({
  id: "2008-09",
  label: "2008/09",
  managers: [
    { name: "Luiz Felipe Scolari", period: "1 Jul 2008 – 9 Feb 2009" },
    { name: "Ray Wilkins", period: "Feb 2009", caretaker: true },
    { name: "Guus Hiddink", period: "11 Feb 2009 – May 2009", note: "interim" },
  ],
  formationBy: "Luiz Felipe Scolari",
  formation: "4-3-3",
  competition: "Premier League",
  league: { pos: 3, of: 20, p: 38, w: 25, d: 8, l: 5, gf: 68, ga: 24, pts: 83 },
  cups: [
    { name: "FA Cup", result: "Winners (2–1 v Everton)" },
    { name: "Champions League", result: "Semi-finals (Barcelona)" },
    { name: "League Cup", result: "Fourth round (Burnley, penalties)" },
  ],
  trophies: ["FA Cup"],
  topScorer: { p: "anelka", goals: 25 },
  statsNote: "Appearances include substitute appearances, all competitions. Order within a position: most starts first.",
  notes: [
    "Scolari's side started strongly but he was dismissed in February; Guus Hiddink took over until the end of the season.",
    "Chelsea won the FA Cup for the fifth time, beating Everton at Wembley.",
    "Anelka won the Premier League Golden Boot with 19 league goals.",
  ],
  lineup: {
    GK: [
      { p: "cech", no: 1, apps: 54, gls: 0 },
      { p: "cudicini", no: 23, apps: 4, gls: 0, left: { type: "free", to: "Tottenham Hotspur", date: "26 Jan 2009" } },
      { p: "hilario", no: 40, apps: 1, gls: 0 },
    ],
    RB: [
      { p: "bosingwa", no: 17, apps: 48, gls: 2 },
      { p: "belletti", no: 35, apps: 34, gls: 3 },
      { p: "ferreira", no: 19, apps: 12, gls: 0 },
    ],
    RCB: [
      { p: "alex", no: 33, apps: 41, gls: 4 },
      { p: "carvalho", no: 6, apps: 18, gls: 1 },
      { p: "mancienne", back: true, no: 42, apps: 6, gls: 0, left: { type: "loan", to: "Wolverhampton Wanderers", date: "27 Oct 2008", until: "29 Dec 2008" } },
    ],
    LCB: [
      { p: "terry", no: 26, apps: 51, gls: 3, captain: true },
      { p: "ivanovic", no: 2, apps: 26, gls: 2 },
    ],
    LB: [
      { p: "cole-a", no: 3, apps: 49, gls: 1 },
      { p: "bridge", no: 18, apps: 12, gls: 0, left: { type: "sold", to: "Manchester City", fee: "£12m", date: "3 Jan 2009" } },
    ],
    DM: [
      { p: "mikel", no: 12, apps: 49, gls: 0 },
      { p: "mineiro", no: 27, apps: 2, gls: 0, joined: { type: "signed", from: "Hertha BSC", fee: "Free", date: "24 Sep 2008" } },
    ],
    RCM: [
      { p: "lampard", no: 8, apps: 57, gls: 20 },
      { p: "essien", no: 5, apps: 19, gls: 3 },
    ],
    LCM: [
      { p: "ballack", no: 13, apps: 46, gls: 4 },
      { p: "deco", no: 20, apps: 30, gls: 3 },
    ],
    RW: [
      { p: "kalou", no: 21, apps: 43, gls: 10 },
      { p: "cole-j", no: 10, apps: 20, gls: 3 },
      { p: "quaresma", no: 18, apps: 5, gls: 0, joined: { type: "loan", from: "Inter Milan", until: "end of season", date: "2 Feb 2009" } },
      { p: "wright-phillips", no: 24, apps: 1, gls: 0, left: { type: "sold", to: "Manchester City", fee: "£9m", date: "28 Aug 2008" } },
    ],
    LW: [
      { p: "malouda", no: 15, apps: 47, gls: 9 },
      { p: "stoch", no: 43, apps: 5, gls: 0 },
      { p: "sinclair-s", back: true, no: 16, apps: 4, gls: 0, left: { type: "loan", to: "Birmingham City", date: "6 Jan 2009", until: "3 Feb 2009" } },
    ],
    ST: [
      { p: "anelka", no: 39, apps: 54, gls: 25 },
      { p: "drogba", no: 11, apps: 42, gls: 14 },
      { p: "di-santo", no: 9, apps: 16, gls: 0 },
    ],
  },
});
