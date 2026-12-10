// Global registry. Data files call CFC.addPlayers(...) and CFC.addSeason(...).
window.CFC = {
  players: {},
  seasons: {},
  addPlayers(obj) {
    Object.assign(this.players, obj);
  },
  addSeason(season) {
    this.seasons[season.id] = season;
  },
};
