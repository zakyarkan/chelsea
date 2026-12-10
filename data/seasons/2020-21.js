CFC.addSeason({
  id: "2020-21",
  label: "2020/21",
  managers: [
    { name: "Frank Lampard", period: "Aug 2020 – 25 Jan 2021" },
    { name: "Thomas Tuchel", period: "26 Jan 2021 – May 2021" },
  ],
  formationBy: "Thomas Tuchel",
  formation: "3-4-2-1",
  competition: "Premier League",
  league: { pos: 4, of: 20, p: 38, w: 19, d: 10, l: 9, gf: 58, ga: 36, pts: 67 },
  cups: [
    { name: "Champions League", result: "Winners (1–0 v Man City)" },
    { name: "FA Cup", result: "Runners-up (lost 1–0 to Leicester)" },
    { name: "League Cup", result: "Fourth round (Tottenham, penalties)" },
  ],
  trophies: ["Champions League"],
  topScorer: { p: "werner", goals: 12, note: "joint with Tammy Abraham" },
  statsNote: "Appearances in all competitions (source does not split starts and sub appearances; order is by appearances and role). Formation shown is Tuchel's back three; Lampard mostly used a back four.",
  notes: [
    "Big summer spending: Werner, Havertz, Chilwell, Ziyech, Thiago Silva and goalkeeper Mendy all arrived.",
    "Lampard was sacked in January; Thomas Tuchel switched to a back three.",
    "Chelsea won their second Champions League, beating Man City 1–0 in Porto with a Havertz goal.",
  ],
  lineup: {
    GK: [
      { p: "mendy-e", no: 16, apps: 44, gls: 0, joined: { type: "signed", from: "Rennes", fee: "£21.6m", date: "24 Sep 2020" } },
      { p: "kepa", no: 1, apps: 14, gls: 0 },
      { p: "caballero", no: 13, apps: 2, gls: 0 },
    ],
    LCB: [
      { p: "rudiger", no: 2, apps: 34, gls: 1 },
      { p: "tomori", no: 14, apps: 4, gls: 0, left: { type: "loan", to: "AC Milan", date: "22 Jan 2021", until: "end of season" } },
    ],
    CB: [
      { p: "thiago-silva", no: 6, apps: 34, gls: 2 },
      { p: "christensen", no: 4, apps: 27, gls: 0 },
    ],
    RCB: [
      { p: "azpilicueta", no: 28, apps: 43, gls: 1, captain: true },
      { p: "zouma", no: 15, apps: 36, gls: 5 },
    ],
    LWB: [
      { p: "chilwell", no: 21, apps: 42, gls: 4 },
      { p: "alonso-m", no: 3, apps: 17, gls: 2 },
      { p: "emerson", no: 33, apps: 15, gls: 1 },
    ],
    RWB: [
      { p: "james-r", no: 24, apps: 47, gls: 1 },
      { p: "hudson-odoi", no: 20, apps: 37, gls: 5 },
    ],
    LCM: [
      { p: "kante", no: 7, apps: 48, gls: 0 },
      { p: "gilmour", no: 23, apps: 11, gls: 0 },
      { p: "anjorin", no: 55, apps: 3, gls: 0 },
    ],
    RCM: [
      { p: "jorginho", no: 5, apps: 43, gls: 8 },
      { p: "kovacic", no: 17, apps: 42, gls: 0 },
      { p: "barkley", no: 8, apps: 3, gls: 1, left: { type: "loan", to: "Aston Villa", date: "30 Sep 2020", until: "end of season" } },
      { p: "loftus-cheek", no: 12, apps: 1, gls: 0, left: { type: "loan", to: "Fulham", until: "end of season" } },
    ],
    LAM: [
      { p: "havertz", no: 29, apps: 45, gls: 9, joined: { type: "signed", from: "Bayer Leverkusen", fee: "£72m", date: "4 Sep 2020" } },
      { p: "pulisic", no: 10, apps: 43, gls: 6 },
    ],
    RAM: [
      { p: "mount", no: 19, apps: 54, gls: 9 },
      { p: "ziyech", no: 22, apps: 39, gls: 6 },
    ],
    ST: [
      { p: "werner", no: 11, apps: 52, gls: 12 },
      { p: "abraham", no: 9, apps: 32, gls: 12 },
      { p: "giroud", no: 18, apps: 31, gls: 11 },
    ],
  },
});
