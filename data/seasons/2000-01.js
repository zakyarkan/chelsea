CFC.addSeason({
  id: "2000-01",
  label: "2000/01",
  managers: [
    { name: "Gianluca Vialli", period: "Jul 2000 – 12 Sep 2000" },
    { name: "Claudio Ranieri", period: "18 Sep 2000 – May 2001" },
  ],
  formationBy: "Claudio Ranieri",
  formation: "4-4-2",
  competition: "Premier League",
  league: { pos: 6, of: 20, p: 38, w: 17, d: 10, l: 11, gf: 68, ga: 45, pts: 61 },
  cups: [
    { name: "Charity Shield", result: "Winners (2–0 v Man Utd)" },
    { name: "UEFA Cup", result: "First round (St. Gallen)" },
    { name: "FA Cup", result: "Fifth round (Arsenal)" },
    { name: "League Cup", result: "Third round (Liverpool)" },
  ],
  trophies: ["Charity Shield"],
  topScorer: { p: "hasselbaink", goals: 26 },
  statsNote: "Appearances include substitute appearances, all competitions. Order within a position: most starts first.",
  notes: [
    "A slow start cost Vialli his job in September, despite five trophies since 1998; Claudio Ranieri replaced him.",
    "The Charity Shield win over Man Utd was the last club game at the old Wembley.",
    "Hasselbaink, a £15m signing from Atlético Madrid, scored 23 league goals.",
  ],
  lineup: {
    GK: [
      { p: "cudicini", no: 23, apps: 29, gls: 0 },
      { p: "de-goey", no: 1, apps: 17, gls: 0 },
    ],
    RB: [
      { p: "melchiot", no: 15, apps: 35, gls: 1 },
      { p: "ferrer", no: 17, apps: 17, gls: 0 },
      { p: "panucci", no: 2, apps: 10, gls: 1, joined: { type: "loan", from: "Internazionale" } },
    ],
    RCB: [
      { p: "desailly", no: 6, apps: 39, gls: 2, captain: true },
      { p: "terry", no: 26, apps: 26, gls: 1 },
      { p: "thome", no: 30, apps: 1, gls: 0, left: { type: "sold", to: "Sunderland", fee: "£4.5m", date: "31 Aug 2000" } },
    ],
    LCB: [
      { p: "leboeuf", no: 5, apps: 30, gls: 0 },
      { p: "bogarde", no: 7, apps: 11, gls: 0, joined: { type: "signed", from: "Barcelona", fee: "Free", date: "31 Aug 2000" } },
      { p: "lambourde", no: 21, apps: 1, gls: 0 },
    ],
    LB: [
      { p: "babayaro", no: 3, apps: 28, gls: 0 },
      { p: "le-saux", no: 14, apps: 25, gls: 0 },
      { p: "harley", no: 34, apps: 12, gls: 0 },
    ],
    RM: [
      { p: "stanic", no: 12, apps: 15, gls: 2 },
      { p: "gronkjaer", no: 30, apps: 16, gls: 3, joined: { type: "signed", from: "Ajax", fee: "£7.5m", date: "29 Dec 2000" } },
      { p: "aleksidze", no: 27, apps: 3, gls: 0 },
    ],
    RCM: [
      { p: "dalla-bona", no: 24, apps: 32, gls: 2 },
      { p: "di-matteo", no: 16, apps: 10, gls: 0 },
    ],
    LCM: [
      { p: "wise", no: 11, apps: 42, gls: 3 },
      { p: "morris-j", no: 20, apps: 26, gls: 0 },
      { p: "jokanovic", no: 10, apps: 22, gls: 0, joined: { type: "signed", from: "Deportivo La Coruña", fee: "£1.7m", date: "10 Oct 2000" } },
    ],
    LM: [{ p: "poyet", no: 8, apps: 35, gls: 12 }],
    LS: [
      { p: "zola", no: 25, apps: 43, gls: 12 },
      { p: "gudjohnsen", no: 22, apps: 37, gls: 13 },
    ],
    RS: [
      { p: "hasselbaink", no: 9, apps: 41, gls: 26 },
      { p: "flo", no: 19, apps: 17, gls: 3, left: { type: "sold", to: "Rangers", fee: "£12m", date: "23 Nov 2000" } },
    ],
  },
});
