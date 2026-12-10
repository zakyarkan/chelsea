# Player photos

One photo per player, saved in `photos/pitch/` and named with the player id:
`photos/pitch/<player-id>.webp` (or `.jpg`, `.png`, `.jpeg`). Example: `photos/pitch/palmer.webp`.

The same photo is used everywhere:
- On the pitch for the bold (first-choice) player, shown without a frame, so a transparent cut-out
  (head and upper body, face near the top) looks best. Without a photo, the shirt and number are shown.
- In the hover card, the player profile, the Players grid and the quiz. Without a photo, a silhouette is shown.

The player id is the key in `data/players.js`; a player's profile in the app shows the exact file name when the photo is missing.
For another file name, add `photo: "pitch/palmer-2024.webp"` to the player in `data/players.js`.
