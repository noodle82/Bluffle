# Scenic Route: names, microphone and audio update

This is an incremental update for the existing `scenicroute/` folder in `noodle82/Bluffle`. The private ChatGPT Site is unchanged. Nothing in this update has been published by Codex.

## Upload

1. Extract `Scenic-Route-Incremental-Fix.zip`.
2. Copy its `scenicroute` folder into your existing Bluffle checkout, merging folders and replacing the listed files. Keep all other files, especially the existing audio folder. Do not delete the deployed folder first.
3. Commit and push those changed/new files using your usual GitHub upload workflow. The ZIP itself is not the website.
4. After GitHub Pages finishes, close the old game tab and open https://www.bluffle.co.uk/scenicroute/ while online. Allow the updated offline cache to finish; if an already open tab shows the previous edition, close and reopen it again.

The ZIP contains 13 game files. Only two audio files are new: Joe's pause instruction and a small listening cue. Every pre-existing MP3/WAV was checked against the previously uploaded version and is unchanged. You do not need to upload the full audio library again. `PATCH-MANIFEST.json` lists the exact replacement/addition paths and SHA-256 hashes.

## General name handling

There are no Vera-specific or Annie-specific dictionary entries or new recordings. Recognition compares speech with the current player list, checks alternative recognition results and accepts unique phonetic/near-spelling matches. Ambiguous matches are left unresolved. In setup, Test a name shows what the recogniser heard; a passenger may confirm a pronunciation for any entered player. Those confirmations stay in that browser and apply to that roster name, without changing its displayed spelling.

Before starting the game, playback checks each entered name. A failed name holds the start screen for retry. During mixed narration, a failed fragment no longer silences all subsequent recorded phrases, and failed narration cannot start the question timer. Device speech is primed from the Start gesture. Scores 0-10 use the existing spoken-word recordings, including One and Two.

These are separate speech paths: Joe uses saved recordings; an unrecorded name uses device speech. This static GitHub Pages build does not automatically generate a Joe recording for every newly entered name. That production feature needs a secure generation service, with name audio downloaded and cached before travel. The ElevenLabs authoring key must remain outside the public site. Browser speech recognition also cannot guarantee every name or offline recognition; native offline recognition remains future app work.

## Other fixes in this patch

- Thinking music and the listening cue use HTML media playback, the same playback route as Joe's recordings. No replacement music file is needed. Short rounds retain the final beeps.
- Setup separates microphone permission from speech recognition, reports actual service errors, and includes a music/end-cue test.
- Automatic long breathers are removed. Joe explains that players can say pause when the microphone is listening, or tap the small pause button. Resume uses the button.
- Offline audio uses cached media with byte-range responses for seeking. Updating reuses existing cached recordings and limits new downloads to three at once.
- The one-screen game layout is retained. Question drafts and existing decks are unchanged.

## Checks completed

Automated browser checks passed all 16 sequential games, simulated automatic scoring and pause, two-listen sound timing, arbitrary-name failure/retry and recognition alternatives, ambiguous-name handling, all 100 real sound clips, Joe catalogue coverage (697 saved clips including superseded lines), timer alignment/cancellation/mute, static `/scenicroute/` hosting, offline game/audio/workshop access, audio byte-range requests, and preservation of another game's cache. Browser speech/recognition simulations verify application sequencing, not actual iPhone speech-service accuracy.

## iPhone and car check

Before setting off, add the actual players, press Check microphone access, then Test a name for each person. Confirm an unfamiliar pronunciation only if you actually said that name. Use Test music and end cue. Start a short game and check that the name check, questions, winner prompt, recognition and next round all complete. Try a new name that has never been recorded.

Still to verify on the physical iPhone: Siri/speech-service availability, device-name playback after Joe, microphone permission and recovery, silent-mode behaviour, Bluetooth/car-speaker routing, echo, sound balance, and interruptions/backgrounding. An allowed microphone does not by itself prove Safari's speech-recognition service is available. See Apple's WebKit notes: https://webkit.org/blog/11648/new-webkit-features-in-safari-14-1/.
