# Scenic Route music update — release 38

This is a small update for the existing `scenicroute/` folder in your Bluffle repository, following the microphone/name update (release 37).

## What changes

- Music defaults to 35%, down from 70%. The previous 70% default is migrated to 35%; other saved custom levels and mute are preserved.
- The music recordings are also mixed 4 dB quieter than the previous bed (-27 LUFS music target versus -23 LUFS), so the change does not depend solely on a browser volume slider.
- The host randomly picks from three elevator-style recordings for each game, excluding the previous game's track. The selected recording stays with that game through its questions. There is no music chooser in player setup.
- The last four seconds contain three short beeps, then a longer, higher beep. The short beeps are 660 Hz; the last is 990 Hz. Ten- and fifteen-second rounds use the corresponding end of the same thirty-second recording.
- All three tracks download for offline use. The existing audio library stays in place.

Tracks: Lobby Time, Bossa Antigua and Local Forecast – Elevator, by Kevin MacLeod (incompetech.com), CC BY 4.0. Visible attribution, source links, licence and adaptation details are included in the game, sound-check page and `scenicroute/audio/music/CREDITS.md`. No ElevenLabs credits were used.

## Upload only this update

1. Extract `Scenic-Route-Music-Update.zip`.
2. Merge its `scenicroute/` folder into the existing folder in your Bluffle checkout. Replace matching files; keep every other existing file. Do not delete the folder or upload the old complete audio archive.
3. Commit/push the added and changed files using your usual GitHub workflow. Upload the extracted files rather than the ZIP itself.
4. After Pages deploys, close the game tab and reopen https://www.bluffle.co.uk/scenicroute/ while online. Allow time for the three new music clips to cache before testing offline. An already open old tab may need closing and reopening once the updated worker finishes.

`PATCH-MANIFEST.json` lists all files and SHA-256 hashes. Only the three new music MP3s are included; no existing MP3/WAV is replaced. This release has been prepared locally and has not been published by Codex. The original private ChatGPT Site is unchanged.

## Check

Start two different games: the background track should change automatically, with the same track retained between questions within each game. Listen for three short beeps and a longer, higher fourth beep on a short timed question. The sound-check page retains an audition selector for reviewing the recordings, separate from the game setup.

Automated checks cover quieter defaults and migration, custom volume/mute preservation, absence of a game music chooser, non-repeating game track selection, stable music within a game, real MP3 playback, 10/15/30-second timer alignment, mute/cancellation, offline playback and byte-range seeking. Signal analysis confirms all three short beeps at approximately 660 Hz and the longer beep at approximately 990 Hz in every encoded track. All 100 sound clues and the static `/scenicroute/` hosting checks pass. The complete sixteen-game journey also passes with exactly one track selection per game, no consecutive music repeat, automatic simulated scoring and correct audio/timer ordering.

Physical iPhone/car testing is still needed for relative music/host/beep volume, Bluetooth routing and interruptions. Your microphone and Safari speech-recognition permission are now confirmed working on your iPhone.
