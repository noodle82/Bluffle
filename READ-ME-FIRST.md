# Scenic Route setup and playlist update — release 39

This small update applies to the music edition already live at https://www.bluffle.co.uk/scenicroute/. It changes four files only: app.js, index.html, style.css and sw.js. No audio, questions or review drafts need uploading again. The original private ChatGPT Site is unchanged. This update is prepared locally and has not been published by Codex.

## Simpler setup

1. **What shall we play?** Choose Surprise Me, Build a Playlist or One Game.
2. **Who's playing?** Add the family; optional ages still tailor Trivia.
3. **Plan the play:** Surprise Me shows the journey-length slider and hides the games list. Build a Playlist shows the game tiles and a car indicating the estimated playlist length. One Game shows the game picker and hides the journey-length slider.

Voice tests, host/device voice selection, automatic-play settings and music volume are under the closed **Advanced settings** section. Existing saved preferences are retained. Start becomes available once a mode, players and any required games have been chosen.

## Playlist taps

Tap a game once for standard length, again for the longer version, and a third time to remove it. The tile shows the actual selected length and playlist order. Extending a game does not move it in the playlist. Spotter is an on/off companion game; it has no artificial question count. On its own, it uses the journey-length slider.

| Game | Standard playlist round | Longer playlist round |
| --- | --- | --- |
| Guess That Noise | 3 sounds | 5 sounds |
| Guess the Animal | 3 sounds | 5 sounds |
| Defend the Ridiculous | 1 turn each, 28 seconds | 1 turn each, 45 seconds |
| Dad Took Us on a Scenic Route | 1 memory list, 60 seconds | 1 memory list, 90 seconds |
| First to Shout | 3 questions | 5 questions |
| Trivia | 1 age-based question each | 2 age-based questions each |
| Threes | 1 turn each | 2 turns each; still ten seconds per turn |
| Would You Rather? | 2 questions | 4 questions |
| Wrong Answers Only | 2 questions | 4 questions |
| Category Tennis | 1 rally | 3 rallies |
| Match the Car | 3 categories | 5 categories |
| The Last Clue | 3 questions | 5 questions |
| Closest Wins | 3 questions | 5 questions |
| Pass the Story | 2 stories | 3 stories |
| Riddles | 3 riddles | 5 riddles |
| The Final Connection | 1 connection | 3 connections |
| Spotter Challenge | Alongside the playlist | Runs alongside; tap again to remove |

Everyone gets equal full turns in Trivia and Threes. Defend keeps its existing one-argument-per-player format and end-of-game vote. Category Tennis rotates the starting player between rallies. Existing questions, host recordings, age bands, individual question timers and scoring rules are retained apart from the explicit 45/90-second extended rounds above.

## Moving car and estimated length

The estimate uses the selected games, standard/longer lengths, player count, host speech, double sound playback, timed thinking and normal scoring time. It uses the same round settings that build the actual games. Story time also allows for the existing minimum time per player. It updates when games are added, extended or removed, and when players change.

The car moves on the road as that estimate changes; the summary remains visible while scrolling the game tiles. The road is labelled 0 minutes to 2 hours+, with the full approximate duration shown beside it and in the trip summary. The playlist indicator is automatic; dragging the time slider is reserved for Surprise Me or Spotter alone. Early answers, pauses and conversation can change the actual duration.

## Upload

1. Extract `Scenic-Route-Playlist-Setup-Update.zip`.
2. Merge the extracted `scenicroute/` folder into your existing Bluffle checkout, replacing only the four matching files. Keep all existing folders and audio.
3. Commit/push using your usual workflow. Upload the extracted files, rather than the ZIP itself.
4. After GitHub Pages deploys, close the existing game tab and reopen the game while online so the updated offline version can install. An older open tab may need closing and reopening after installation.

`PATCH-MANIFEST.json` lists the files and SHA-256 hashes. This ZIP builds on the music update already confirmed live, so that update does not need uploading again.

## Verification

Passed: the complete standard sixteen-game journey; a longer playlist combining Trivia, Threes, Defend, Memory and Category Tennis; correct extended counts and timers; equal full turns for up to eight players; unchanged source decks; touch selection/extension/removal; stable playlist order; normal and reduced-motion car positioning; conditional mode screens; collapsed advanced controls; mobile layout; offline game/audio access; scoped caching and static `/scenicroute/` hosting; and the existing music-selection/volume checks.

Still check the actual tap cycle, sticky car summary and Advanced settings on your iPhone after uploading. The user has already confirmed Safari recognition works after enabling Speech Recognition permission; this update leaves that speech path unchanged.
