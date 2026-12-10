CFC.addSeason({
  id: "1992-93",
  label: "1992/93",
  managers: [
    { name: "Ian Porterfield", period: "Jul 1992 – Feb 1993" },
    { name: "David Webb", period: "Feb 1993 – May 1993", caretaker: true },
  ],
  formationBy: "Ian Porterfield",
  formation: "4-4-2",
  competition: "Premier League",
  league: { pos: 11, of: 22, p: 42, w: 14, d: 14, l: 14, gf: 51, ga: 54, pts: 56 },
  cups: [
    { name: "FA Cup", result: "Third round" },
    { name: "League Cup", result: "Quarter-finals" },
  ],
  trophies: [],
  topScorer: { p: "harford", goals: 11 },
  statsNote: "Appearances include substitute appearances, all competitions.",
  numbersNote:
    "No fixed squad numbers in 1992/93 (shirts 1–11 changed match to match). Numbers shown are the ones each player wore most often; a dash means not yet verified.",
  notes: [
    "The first season of the new FA Premier League.",
    "Porterfield was sacked in February; David Webb took over until the end of the season.",
    "Graeme Le Saux was sold to Blackburn in March, with Steve Livingstone moving the other way.",
  ],
  // Players per slot, ordered by appearances (first = usual starter).
  // If a slot has more than 3 players, the extras appear in the "Subs" list.
  lineup: {
    GK: [
      { p: "hitchcock", no: 1, apps: 27, gls: 0 },
      { p: "beasant", no: 1, apps: 17, gls: 0 },
      { p: "kharine", no: 1, apps: 5, gls: 0, joined: { type: "signed", from: "CSKA Moscow", fee: "£400k", date: "22 Dec 1992" } },
      { p: "peyton", no: null, apps: 1, gls: 0, joined: { type: "loan", from: "Everton" } },
    ],
    RB: [
      { p: "hall-g", no: null, apps: 41, gls: 2 },
      { p: "clarke-s", no: null, apps: 22, gls: 0 },
      { p: "barness", no: null, apps: 2, gls: 0, joined: { type: "signed", from: "Charlton Athletic", fee: "£350k", date: "8 Sep 1992" } },
    ],
    RCB: [
      { p: "sinclair", no: null, apps: 39, gls: 1 },
      { p: "johnsen", no: null, apps: 13, gls: 0 },
    ],
    LCB: [
      { p: "lee-d", no: null, apps: 32, gls: 2 },
      { p: "elliott-p", no: null, apps: 7, gls: 0 },
      { p: "pearce-i", no: null, apps: 1, gls: 0 },
    ],
    LB: [
      { p: "donaghy", no: null, apps: 46, gls: 2 },
      { p: "le-saux", no: null, apps: 19, gls: 0, left: { type: "sold", to: "Blackburn Rovers", fee: "£700k", date: "25 Mar 1993" } },
      { p: "myers", no: null, apps: 4, gls: 0 },
    ],
    RM: [
      { p: "stuart", no: null, apps: 46, gls: 10 },
      { p: "hopkin", no: null, apps: 4, gls: 0, joined: { type: "signed", from: "Morton", fee: "£300k", date: "25 Sep 1992" } },
    ],
    RCM: [
      { p: "newton", no: null, apps: 41, gls: 6 },
      { p: "jones-v", no: null, apps: 7, gls: 1, left: { type: "sold", to: "Wimbledon", fee: "£700k", date: "10 Sep 1992" } },
      { p: "burley", no: null, apps: 4, gls: 0 },
    ],
    LCM: [
      { p: "townsend", no: 4, apps: 48, gls: 7 },
      { p: "spackman", no: null, apps: 8, gls: 0, joined: { type: "signed", from: "Rangers", fee: "£485k", date: "8 Sep 1992" } },
      { p: "matthew", no: null, apps: 4, gls: 0 },
    ],
    LM: [
      { p: "wise", no: null, apps: 32, gls: 4, captain: true },
      { p: "barnard", no: 7, apps: 14, gls: 1 },
    ],
    RS: [
      { p: "harford", no: null, apps: 34, gls: 11, left: { type: "sold", to: "Sunderland", fee: "£250k", date: "18 Mar 1993" } },
      { p: "cascarino", no: null, apps: 9, gls: 2 },
      { p: "allon", no: null, apps: 3, gls: 0, left: { type: "sold", to: "Brentford", fee: "£275k", date: "19 Nov 1992" } },
    ],
    LS: [
      { p: "fleck", no: null, apps: 38, gls: 3 },
      { p: "spencer", no: 8, apps: 26, gls: 7 },
      { p: "shipperley", no: null, apps: 3, gls: 1 },
      { p: "livingstone", no: null, apps: 1, gls: 0, joined: { type: "signed", from: "Blackburn Rovers", fee: "£350k", date: "23 Mar 1993" } },
    ],
  },
});
