# Chelsea Squads · 1992/93 to today

A small website for learning Chelsea FC history season by season:

- **Squad**: the season's main formation, up to 3 players per position (first = usual starter) with squad numbers. Extra players go to the **Subs** list.
- **Hover a name** (or tap it on a phone) to see the player's photo, nationality, position, appearances and goals.
- **Click a name** for the player's full Chelsea profile across all seasons in the app.
- **Season info**: manager(s), formation, league finish, cups, trophies, top scorer.
- **Players**: searchable list of every player.
- **Quiz**: 10 random questions built from the data (numbers, managers, positions, finishes, top scorers, photos).

Plain HTML/CSS/JS, no build step. It also works if you open `index.html` directly from your computer.

## Deploy on GitHub Pages

1. Create a new repository on GitHub (for example `chelsea-squads`) and upload all files in this folder.
2. In the repository: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, branch `main`, folder `/ (root)`.
3. After a minute the site is live at `https://<your-username>.github.io/chelsea-squads/`.

## Add player photos

One photo per player in `photos/pitch/`, named after the player's **id** in `data/players.js` (WebP, JPG, PNG or JPEG):

```
photos/pitch/palmer.webp
photos/pitch/terry.png
```

- The same photo shows on the pitch for the bold first choice (no frame, so a transparent cut-out looks best), and in the hover card, profile, Players grid and quiz.
- No photo → the pitch shows the shirt and number, cards show a silhouette.
- The player profile shows the exact file name when a photo is missing. More details in `photos/README.md`.

## Install on Android

Open the site in Chrome on the phone, then tap **Install** in the top bar (or Chrome menu ⋮ → **Install app** / **Add to Home screen**).
The app gets its own icon, opens full screen and works offline after the first visit (`sw.js` caches the app, the data and the photos you have opened).

## Quizzes

- **Quiz** tab: 10 multiple-choice questions from all seasons.
- **Quiz this season** (button next to the season picker): pick a mode for that season only.
  - *Multiple choice*: 10 questions about that season (numbers, positions, manager, formation, results, cup runs, transfers, captain, photos).
  - *Drag the players*: every name on the pitch (up to 3 per position) is in a shuffled list. Drag each one to his position, or tap a name and then a position.
    A wrong drop counts as a mistake and the player goes back to the list. Any spot with the same role counts (e.g. either CB spot).
    At the end you see how many you placed right first time and how many wrong moves you made.

## Add a new season

1. Copy one of the files in `data/seasons/` (for example `2004-05.js`) and rename it, e.g. `2005-06.js`.
2. Edit it:
   - `formation`: the formation of the manager who was in charge longest. Available: `4-4-2`, `4-3-3`, `4-2-3-1`, `3-4-2-1`, `3-4-3`, `3-5-2`, `4-1-4-1`, `4-3-1-2`, `4-4-1-1` (see `js/formations.js`).
   - `lineup`: one list per slot of that formation (`GK`, `LB`, `LCB`…), ordered by appearances/starts. The first 3 appear on the pitch; the rest go to Subs.
   - Each player: `{ p: "player-id", no: 8, apps: 58, gls: 19 }`. Optional: `captain: true`, `joined: { type: "signed" | "loan" | "returned", from, fee, date, until }`, `left: { type: "sold" | "loan" | "free" | "released", to, fee, date, until }`, `back: true`. Use `null` for unknown values.
3. Add any new players to `data/players.js` (each player only once, ever).
4. Add the season id to `data/manifest.js`.

Open the browser console (F12) to see warnings such as a missing player id or a slot name that does not match the formation.

## Notes on the data

- All seasons from 1992/93 to 2026/27 are included.
- Appearances include substitute appearances, all competitions. Within a position, players are ordered by starts (first = usual starter). From 2021/22 the 2025 Club World Cup is counted in 2024/25.
- The formation is the main shape of the manager who was in charge for most of the season.
- Mid-season moves are recorded with `joined` / `left` (club, date, fee or loan period). `back: true` marks a player who went on a short loan and came back in the same season.
- 1992/93 had no fixed squad numbers (shirts 1–11 changed from match to match). The app shows the number a player wore most often where it is known; a dash means not verified yet.
- 2026/27 is in progress: appearances as of 5 Dec 2026, goals not added yet.
- Main sources: the Chelsea season pages on Wikipedia, the season summaries on bounder.friardale.co.uk, and chelseafc.com season reviews.

## Credits

Flag emojis use the Twemoji Country Flags font (`fonts/`), from [country-flag-emoji-polyfill](https://github.com/talkjs/country-flag-emoji-polyfill) (MIT), based on [Twemoji](https://github.com/twitter/twemoji) graphics (CC-BY 4.0).
