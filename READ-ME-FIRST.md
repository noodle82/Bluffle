# Scenic Route home artwork update — release 40

Restores the original yellow family-car artwork on the home screen and brings Meet the host back beside the welcome text. It plays the existing Joe preview. Technical voice tests, host/device voice settings and music volume remain in the closed Advanced settings section.

The simplified setup is retained: choose how to play, add players, then set journey time or choose games. Surprise Me continues to hide the game picker. Playlist lengths and the moving car estimate are unchanged.

## Upload

This patch applies after the playlist/setup update (release 39).

1. Extract `Scenic-Route-Home-Art-Update.zip`.
2. Merge its `scenicroute/` folder into your existing Bluffle checkout, replacing index.html, style.css and sw.js.
3. Commit/push those three files using your usual workflow. Keep every other file.
4. Once Pages deploys, close and reopen the game while online to load the updated offline version.

The original hero.webp and all audio already exist on the site; neither needs uploading again. PATCH-MANIFEST.json lists the three replacements and their hashes. This update is prepared locally and has not been published by Codex. The private ChatGPT Site remains unchanged.

Checked at iPhone-sized and desktop viewports: the original image loads, one visible Meet the host button plays Joe's recorded preview, Advanced settings stays collapsed, conditional setup works, and there is no horizontal overflow. Static `/scenicroute/` hosting and offline checks also pass. Actual iPhone audio output continues to need a quick device check after upload.
