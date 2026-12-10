CFC.addSeason({
  id: "2022-23",
  label: "2022/23",
  managers: [
    { name: "Thomas Tuchel", period: "Jul 2022 – 7 Sep 2022" },
    { name: "Graham Potter", period: "8 Sep 2022 – 2 Apr 2023" },
    { name: "Bruno Saltor", period: "2 – 6 Apr 2023", caretaker: true },
    { name: "Frank Lampard", period: "6 Apr 2023 – 28 May 2023", note: "interim" },
  ],
  formationBy: "Graham Potter",
  formation: "3-4-2-1",
  competition: "Premier League",
  league: { pos: 12, of: 20, p: 38, w: 11, d: 11, l: 16, gf: 38, ga: 47, pts: 44 },
  cups: [
    { name: "Champions League", result: "Quarter-finals (lost 4–0 agg. to Real Madrid)" },
    { name: "FA Cup", result: "Third round (Man City)" },
    { name: "League Cup", result: "Third round (Man City)" },
  ],
  trophies: [],
  topScorer: { p: "havertz", goals: 9, note: "joint with Raheem Sterling" },
  statsNote: "Appearances include substitute appearances, all competitions. Order within a position: most starts first. Potter switched between a back three and a back four.",
  notes: [
    "The first season under owner Todd Boehly, who completed the takeover on 30 May 2022.",
    "Four different men led the team; Tuchel was sacked in September.",
    "Huge January spending: Enzo Fernández (£106.8m), Mudryk (£62m), Badiashile, Madueke and more.",
  ],
  lineup: {
    GK: [
      { p: "kepa", no: 1, apps: 39, gls: 0 },
      { p: "mendy-e", no: 16, apps: 12, gls: 0 },
    ],
    LCB: [
      { p: "koulibaly", no: 26, apps: 32, gls: 2 },
      { p: "badiashile", no: 4, apps: 11, gls: 1, joined: { type: "signed", from: "Monaco", fee: "£35m", date: "5 Jan 2023" } },
      { p: "humphreys", no: 42, apps: 1, gls: 0, left: { type: "loan", to: "SC Paderborn", date: "27 Jan 2023", until: "end of season" } },
    ],
    CB: [
      { p: "thiago-silva", no: 6, apps: 35, gls: 0 },
      { p: "fofana-w", no: 33, apps: 20, gls: 2, joined: { type: "signed", from: "Leicester City", date: "1 Sep 2022" } },
    ],
    RCB: [
      { p: "chalobah-t", no: 14, apps: 33, gls: 0 },
      { p: "azpilicueta", no: 28, apps: 32, gls: 0, captain: true },
    ],
    LWB: [
      { p: "cucurella", no: 32, apps: 33, gls: 0 },
      { p: "chilwell", no: 21, apps: 30, gls: 2 },
      { p: "hall-l", no: 67, apps: 11, gls: 0 },
    ],
    RWB: [{ p: "james-r", no: 24, apps: 24, gls: 2 }],
    LCM: [
      { p: "kovacic", no: 8, apps: 37, gls: 2 },
      { p: "jorginho", no: 5, apps: 25, gls: 3, left: { type: "sold", to: "Arsenal", fee: "£12m", date: "31 Jan 2023" } },
      { p: "kante", no: 7, apps: 9, gls: 0 },
    ],
    RCM: [
      { p: "fernandez-e", no: 5, apps: 22, gls: 0, joined: { type: "signed", from: "Benfica", fee: "£106.8m", date: "31 Jan 2023" } },
      { p: "loftus-cheek", no: 12, apps: 33, gls: 0 },
      { p: "gallagher", no: 23, apps: 45, gls: 3 },
      { p: "zakaria", no: 20, apps: 11, gls: 1, joined: { type: "loan", from: "Juventus", until: "end of season", date: "1 Sep 2022" } },
    ],
    LAM: [
      { p: "sterling-r", no: 17, apps: 38, gls: 9 },
      { p: "pulisic", no: 10, apps: 30, gls: 1 },
      { p: "mudryk", no: 15, apps: 17, gls: 0, joined: { type: "signed", from: "Shakhtar Donetsk", fee: "£62m", date: "15 Jan 2023" } },
      { p: "hutchinson-o", no: 56, apps: 2, gls: 0 },
    ],
    RAM: [
      { p: "mount", no: 19, apps: 35, gls: 3 },
      { p: "ziyech", no: 22, apps: 24, gls: 0 },
      { p: "madueke", no: 31, apps: 12, gls: 1, joined: { type: "signed", from: "PSV Eindhoven", fee: "£29m", date: "20 Jan 2023" } },
      { p: "chukwuemeka", no: 30, apps: 15, gls: 0 },
    ],
    ST: [
      { p: "havertz", no: 29, apps: 47, gls: 9 },
      { p: "felix", no: 11, apps: 20, gls: 4, joined: { type: "loan", from: "Atlético Madrid", until: "end of season", date: "11 Jan 2023" } },
      { p: "aubameyang", no: 9, apps: 21, gls: 3, joined: { type: "signed", from: "Barcelona", fee: "£10.3m", date: "1 Sep 2022" } },
      { p: "broja", no: 18, apps: 18, gls: 1 },
      { p: "fofana-dd", no: 27, apps: 4, gls: 0, joined: { type: "signed", from: "Molde", fee: "£10m", date: "7 Jan 2023" } },
    ],
  },
});
