# Scenic Route: two ways to play — release 43

The home screen now offers:

- **Surprise me** — the host picks a mix for the journey. This remains the default, with the journey-length slider visible.
- **Choose our games** — pick one favourite or a whole session. This uses the game-controller icon. One selected game starts normally; additional games create a longer session. The standard/longer/remove tap cycle and moving time estimate remain available.

The separate One Game choice has been removed from the home screen. The custom-mode heading and summary now say Your game time and Your games, avoiding the music-playlist wording.

This update also includes the previous Spotter picker change: sixteen visible games, with Spotter running automatically as a companion challenge rather than taking a tile. The original artwork, Meet the Host, car-seat player setup and Advanced settings are retained.

## Upload

Use this ZIP instead of the preceding Spotter-only update. Extract Scenic-Route-Two-Modes-Update.zip and merge its scenicroute/ folder into your existing Bluffle checkout. Replace app.js, index.html, style.css and sw.js, then commit/push with your usual workflow. Keep every other file. After Pages deploys, close and reopen the game while online to load the updated offline edition.

No audio or image uploads are needed. PATCH-MANIFEST.json lists the replacements and hashes. This update is prepared locally and has not been published by Codex. The original private ChatGPT Site is unchanged.

Checked: exactly two visible mode choices; game-controller icon; one selected game starts with the chosen round length and companion Spotter; sixteen tiles without Spotter; default slider and custom estimate switch correctly; player seats, add/remove and age persistence at phone widths 320/390/430 and desktop 1280; Meet the Host playback; static /scenicroute/ hosting and offline access.
