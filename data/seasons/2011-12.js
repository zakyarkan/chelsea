CFC.addSeason({
  id: "2011-12",
  label: "2011/12",
  managers: [
    { name: "André Villas-Boas", period: "Jun 2011 – 4 Mar 2012" },
    { name: "Roberto Di Matteo", period: "4 Mar 2012 – May 2012", caretaker: true },
  ],
  formationBy: "André Villas-Boas",
  formation: "4-3-3",
  competition: "Premier League",
  league: { pos: 6, of: 20, p: 38, w: 18, d: 10, l: 10, gf: 65, ga: 46, pts: 64 },
  cups: [
    { name: "Champions League", result: "Winners (beat Bayern Munich on penalties)" },
    { name: "FA Cup", result: "Winners (2–1 v Liverpool)" },
    { name: "League Cup", result: "Quarter-finals (Liverpool)" },
  ],
  trophies: ["Champions League", "FA Cup"],
  topScorer: { p: "lampard", goals: 16 },
  statsNote: "Appearances include substitute appearances, all competitions. Order within a position: most starts first.",
  notes: [
    "Villas-Boas was sacked in March; caretaker Roberto Di Matteo then won the FA Cup and Chelsea's first Champions League.",
    "In the Munich final Drogba equalised late and scored the winning penalty against Bayern.",
    "Sixth place was the club's lowest league finish since 2001/02.",
  ],
  lineup: {
    GK: [
      { p: "cech", no: 1, apps: 56, gls: 0 },
      { p: "turnbull", no: 22, apps: 5, gls: 0 },
      { p: "hilario", no: 40, apps: 2, gls: 0 },
    ],
    RB: [
      { p: "ivanovic", no: 2, apps: 45, gls: 5 },
      { p: "bosingwa", no: 17, apps: 43, gls: 1 },
      { p: "ferreira", no: 19, apps: 9, gls: 0 },
    ],
    RCB: [
      { p: "luiz", no: 4, apps: 40, gls: 3 },
      { p: "cahill", no: 24, apps: 19, gls: 2, joined: { type: "signed", from: "Bolton Wanderers", fee: "£7m", date: "16 Jan 2012" } },
      { p: "alex", no: 33, apps: 9, gls: 0, left: { type: "sold", to: "Paris Saint-Germain", fee: "£4.2m", date: "27 Jan 2012" } },
      { p: "hutchinson", no: 27, apps: 2, gls: 0 },
    ],
    LCB: [{ p: "terry", no: 26, apps: 44, gls: 7, captain: true }],
    LB: [
      { p: "cole-a", no: 3, apps: 48, gls: 0 },
      { p: "bertrand", no: 34, apps: 15, gls: 0 },
    ],
    DM: [
      { p: "mikel", no: 12, apps: 37, gls: 0 },
      { p: "romeu", no: 6, apps: 24, gls: 0 },
      { p: "essien", no: 5, apps: 19, gls: 0 },
    ],
    RCM: [
      { p: "ramires", no: 7, apps: 47, gls: 12 },
      { p: "meireles", no: 16, apps: 45, gls: 6, joined: { type: "signed", from: "Liverpool", fee: "£12m", date: "31 Aug 2011" } },
    ],
    LCM: [
      { p: "lampard", no: 8, apps: 49, gls: 16 },
      { p: "mceachran", no: 20, apps: 5, gls: 0, left: { type: "loan", to: "Swansea City", date: "15 Jan 2012", until: "31 May 2012" } },
      { p: "benayoun", no: 30, apps: 1, gls: 0, left: { type: "loan", to: "Arsenal", date: "31 Aug 2011", until: "31 May 2012" } },
    ],
    RW: [
      { p: "mata", no: 10, apps: 54, gls: 12, joined: { type: "signed", from: "Valencia", fee: "£23.5m", date: "24 Aug 2011" } },
      { p: "sturridge", no: 23, apps: 43, gls: 13 },
      { p: "kalou", no: 21, apps: 26, gls: 5 },
    ],
    LW: [{ p: "malouda", no: 15, apps: 43, gls: 3 }],
    ST: [
      { p: "torres", no: 9, apps: 49, gls: 11 },
      { p: "drogba", no: 11, apps: 35, gls: 13 },
      { p: "anelka", no: 39, apps: 15, gls: 1, left: { type: "sold", to: "Shanghai Shenhua", fee: "Undisclosed", date: "1 Jan 2012" } },
      { p: "lukaku", no: 18, apps: 12, gls: 0, joined: { type: "signed", from: "Anderlecht", fee: "£18m", date: "18 Aug 2011" } },
    ],
  },
});
