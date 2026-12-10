# Player photos

Each player can have two photos. Name them with the player id and use `.webp`, `.jpg`, `.png` or `.jpeg`.

| Photo | Where it goes | Shown in |
|---|---|---|
| Official photo | `photos/pitch/<player-id>.webp` | The face on the pitch for the bold (first-choice) player |
| Card photo (any picture you like) | `photos/<player-id>.webp` | Hover card, player profile, Players grid, quiz |

Examples: `photos/pitch/terry.webp` (official headshot) and `photos/terry.jpg` (lifting a trophy).

- If the official photo is missing, the pitch shows the shirt and number.
- If the card photo is missing, the card uses the official photo; if both are missing, a silhouette.
- The player id is the key in `data/players.js`. A player's profile in the app shows the exact file names still missing.
- Official photo: square or portrait with the face near the top (it is cropped to a circle).
  Card photo: portrait (about 3:4) looks best.
- Other file names: add `pitchPhoto: "pitch/terry-2005.png"` or `photo: "terry-ucl.jpg"` to the player in `data/players.js`.
