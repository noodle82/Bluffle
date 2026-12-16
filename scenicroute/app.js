"use strict";
const $ = id => document.getElementById(id);
const colors = ["#8148c5","#258a6e","#db6f41","#416abf","#b64f90","#937127","#118996","#806457"];
const spotTargets = [
 "a pink car",
 "an orange car",
 "a yellow car",
 "a green car",
 "a purple car",
 "a double-decker bus",
 "a road sign with an animal on it",
 "a bright yellow van",
 "a tractor",
 "a red postbox",
 "an ice cream van",
 "a dog looking out of a car window",
 "a car with a bicycle on the back",
 "a blue house",
 "a caravan",
 "a motorbike",
 "a wind turbine",
 "a horse in a field",
 "sheep in a field",
 "an emergency vehicle",
 "a car wash",
 "a convertible",
 "a vehicle carrying a canoe",
 "a red van",
 "a blue van",
 "a lorry",
 "a bus stop",
 "a zebra crossing",
 "a playground",
 "a church tower",
 "a pond",
 "a dog being walked",
 "a bicycle",
 "a train"
];
const spotPoints = 5;
const spotCheckInterval = 3*60*1000;
function shuffledSpotTargets(previousTarget,skippedTargets=new Set()) {
 const targets=shuffle(spotTargets.filter(target=>!skippedTargets.has(target)));
 if(targets.length>1&&targets[0]===previousTarget)targets.push(targets.shift());
 return targets;
}
const modes = [
 ["random","Surprise me","A mix picked for your journey"],
 ["playlist","Choose our games","Pick one favourite or a whole session"]
];
const speech = window.speechSynthesis;
const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const prefs = readPrefs();
let players = prefs.players, mode = "random", selected = [];
const longerGames=new Set();
const playerAges=new Map(Object.entries(prefs.ages).filter(([,age])=>parseAge(age)!==undefined).map(([key,age])=>[key,parseAge(age)]));
let editingPlayerIndex=null;
let run = null, timer = null, clockTimer = null, phaseSerial = 0, recognition = null, recognitionTimer = null, audioContext, speechToken = 0;
let audioEnabled = prefs.audio, requestVoice = prefs.voice, hostVoice = prefs.hostVoice || "";
let musicLevel=typeof prefs.musicLevel==="number"?prefs.musicLevel:.35;
const allHostPacks=window.SCENIC_HOST_AUDIO?.voicePacks||{};
const testingHost=window.SCENIC_HOST_AUDIO?.testingVoiceId;
const hostPacks=testingHost&&allHostPacks[testingHost]?{[testingHost]:allHostPacks[testingHost]}:allHostPacks;
let recordedHost=hostPacks[prefs.recordedHost]?prefs.recordedHost:window.SCENIC_HOST_AUDIO?.defaultVoiceId||window.SCENIC_HOST_AUDIO?.voice?.id||"";
applyRecordedHost(recordedHost);
ScenicSoundtrack.setLevel(musicLevel);
let soundSources = [], settleSpeech, hostIssue=false, failedVoice="";
let clipPlayer, clipCancel, clipSequence=0;
let recognitionListening=false,lastSpeechError='',micPermissionReady=false,speechPrimed=false,pendingPronunciation=null;
const namePronunciations=(()=>{try{const value=JSON.parse(localStorage.getItem('scenic-name-pronunciations')||'{}');return value&&typeof value==='object'&&!Array.isArray(value)?value:{};}catch{return {};}})();
const escapeHtml = value => String(value).replace(/[&<>"']/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
const cleanName = value => value.normalize("NFKD").replace(/\p{M}/gu,"").toLowerCase().replace(/[^\p{L}\p{N}]+/gu," ").trim();
const fmt = sec => `${Math.floor(sec/60)}:${String(sec%60).padStart(2,"0")}`;
function applyRecordedHost(id){
 const pack=window.SCENIC_HOST_AUDIO?.voicePacks?.[id];
 if(!pack)return;
 window.SCENIC_HOST_AUDIO.voice=pack.voice;window.SCENIC_HOST_AUDIO.assets=pack.assets;window.SCENIC_HOST_AUDIO.model=pack.model;
}

function parseAge(value) {
 if(typeof value!=="string"&&typeof value!=="number")return undefined;
 if(typeof value==="string"&&!value.trim())return undefined;
 const age=Number(value);
 return Number.isInteger(age)&&age>=0&&age<=120?age:undefined;
}
function readPrefs() {
 try {
  const p=JSON.parse(localStorage.getItem("scenic-prefs")||"null");
  if (p && Array.isArray(p.players)) return {players:p.players.filter(x=>typeof x==="string").slice(0,8),ages:p.ages&&typeof p.ages==="object"&&!Array.isArray(p.ages)?p.ages:{},audio:p.audio!==false,voice:p.scoreMode!=="manual",hostVoice:typeof p.hostVoice==="string"?p.hostVoice:"",musicLevel:typeof p.musicLevel==="number"?(p.musicSettingsVersion!==2&&p.musicLevel===.7?.35:Math.max(0,Math.min(1,p.musicLevel))):.35,recordedHost:typeof p.recordedHost==="string"?p.recordedHost:""};
 } catch {}
 return {players:["Mum","Dad"],ages:{},audio:true,voice:true,auto:true};
}
function savePrefs() {
 try { localStorage.setItem("scenic-prefs",JSON.stringify({players,ages:Object.fromEntries(playerAges),audio:audioEnabled,scoreMode:requestVoice?"voice":"manual",hostVoice,musicLevel,musicSettingsVersion:2,recordedHost})); } catch {}
}
function gameArtwork(id,className) {
 const memory=id==="memory";
 const src=memory?"./mini-profile.webp":`./art/${id}.webp`;
 return `<img class="${className}${memory?" memory-art":""}" src="${src}" alt="" width="240" height="240" decoding="async">`;
}
function modeArtwork(id){
 const paths={random:'<path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5Z"/><path d="M20 3v4m-2-2h4"/>',playlist:'<path d="M7 7h10c3 0 5 10 3 11-2 1-4-3-5-3H9c-1 0-3 4-5 3C2 17 4 7 7 7Z"/><path d="M8 10v4m-2-2h4m6-1h.01m2 2h.01"/>'};
 return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+paths[id]+'</svg>';
}
function showPlan() {
 $("gamePanel").hidden=!mode||mode==="random";$("journeyPanel").hidden=!mode||mode==="single";$("tripCard").hidden=!mode;
 $("gamesHeading").innerHTML=mode==="single"?'<span class="step peach" aria-hidden="true">3</span> Pick a game':"Add your games";
 $("start").disabled=!mode||!players.length||(mode!=="random"&&!selected.length);
 $("modes").innerHTML=modes.map(([id,label,desc])=>`<button class="mode ${mode===id?"selected":""}" aria-pressed="${mode===id}" data-mode="${id}"><span class="mode-icon">${modeArtwork(id)}</span><span class="mode-copy"><strong>${label}</strong><span class="mode-detail">${desc}</span></span><span class="mode-check" aria-hidden="true">${mode===id?"✓":""}</span></button>`).join("");
 $("gameHint").textContent=mode==="random"?"Tap any game to play it on its own.":mode==="single"?"Pick a game to play.":"Tap once to add, again for a longer round, and a third time to remove. Spotter runs alongside your games.";
 const playlist=selected.filter(id=>id!=="spotter");
 $("games").innerHTML=GAMES.filter(game=>!game.parallel).map(g=>{
  const chosen=selected.includes(g.id);
  const longer=mode==="playlist"&&chosen&&longerGames.has(g.id);
  const settings=roundSettings(g,mode,players.length,longer);
  const order=playlist.indexOf(g.id);
  const note=g.parallel?(mode==="random"?"Included in Surprise me":"Play alone or alongside games"):g.forFun?"Just for fun":"";
  return `<button class="game ${chosen?"selected":""}${longer?" longer":""}" aria-pressed="${chosen}" data-game="${g.id}" data-length="${longer?"long":"standard"}"${mode==="playlist"?` aria-label="${escapeHtml(g.name)}. ${escapeHtml(settings.label)}. ${!chosen?"Tap to add.":g.parallel?"Tap to remove.":longer?"Longer round selected. Tap to remove.":"Selected. Tap for a longer round."}"`:""}>${gameArtwork(g.art||g.id,"game-icon")}<span class="game-name">${g.name}${mode==="playlist"&&order>=0?" · "+(order+1):""}${mode==="playlist"&&!g.parallel?`<small class="game-length">${longer?"Longer · ":""}${settings.label}</small>`:""}${note?`<small>${note}</small>`:""}</span></button>`;
 }).join("");
 updateTripSummary();
}
function lengthMinutes() {
 return $("journeyMinutes").valueAsNumber;
}
function journeyLabel(minutes,spoken=false) {
 if(!minutes)return spoken?"0 minutes":"0 min";
 const hours=Math.floor(minutes/60), remainder=minutes%60;
 const hourLabel=hours?`${hours} ${spoken?(hours===1?"hour":"hours"):"hr"}`:"";
 const minuteLabel=remainder?`${remainder} ${spoken?(remainder===1?"minute":"minutes"):"min"}`:"";
 return [hourLabel,minuteLabel].filter(Boolean).join(" ");
}
function updateTripSummary() {
 const slider=$("journeyMinutes"),spotter=mode==="random"||selected.includes("spotter")||selected.some(id=>DECK.get(id)&&!DECK.get(id).parallel);
 const count=mode==="random"?plannedRoundCount(lengthMinutes()):selected.filter(id=>id!=="spotter").length;
 const standalone=spotter&&count===0;
 const estimated=mode==="playlist"&&!standalone;
 const minutes=estimated?estimatePlaylistMinutes():lengthMinutes();
 const share=estimated?Math.min(1,estimatePlaylistSeconds()/7200):(minutes-Number(slider.min))/(Number(slider.max)-Number(slider.min));
 const road=$("journeyRoad");road.style.setProperty("--journey-share",share);road.classList.toggle('estimated',estimated);$("journeyPanel").classList.toggle("playlist-summary",estimated);
 slider.hidden=estimated;$("journeyHeading").textContent=estimated?"Your game time":"How long have we got?";
 $("journeyHeading").htmlFor=estimated?'':"journeyMinutes";
 $("journeyValue").textContent=(estimated&&minutes?'≈ ':'')+(minutes?journeyLabel(minutes):'0 min');
 $("journeyValue").setAttribute('aria-live',estimated?'polite':'off');
 $("journeyStart").textContent=estimated?'0 min':'5 min';$("journeyEnd").textContent=estimated?'2 hrs+':'6 hrs';
 $("journeyHint").hidden=!estimated;$("journeyHint").textContent=count?'Includes the host and scoring. Pauses and chatting may make it longer.':'Add games below to plan your trip.';
 if(estimated){road.setAttribute('role','img');road.setAttribute('aria-label','Estimated play time: '+journeyLabel(minutes,true));}
 else{road.removeAttribute('role');road.removeAttribute('aria-label');slider.setAttribute("aria-valuetext",journeyLabel(minutes,true));}
 $("tripTitle").textContent=standalone?"Spotter Challenge":mode==="random"?journeyLabel(minutes)+" of games":mode==="playlist"?"Your games":"Your game";
 const rounds=standalone?journeyLabel(minutes):count+" "+(count===1?"round":"rounds")+(spotter?" + Spotter Challenge":"");
 $("tripInfo").textContent=rounds+(estimated&&count?' · about '+journeyLabel(minutes):'')+" · "+players.length+" "+(players.length===1?"player":"players");
 $("startError").textContent="";
}
function seatIllustration() {
 return '<svg class="seat-art" viewBox="0 0 150 118" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M31 17q44-9 88 0l10 56q2 17-17 25H38Q19 90 21 73z" fill="var(--seat-color)" stroke="#6d5576" stroke-width="2"/><path d="M39 22q36-5 72 0l8 53q-44 7-88 0z" fill="#fff" opacity=".7"/><path d="M35 79q40 6 80 0l-4 17H39z" fill="var(--seat-color)" stroke="#6d5576" stroke-width="2"/><path d="M66 95v8m18-8v8" stroke="#a397ad" stroke-width="3"/><rect x="56" y="101" width="38" height="11" rx="5" fill="var(--seat-color)" stroke="#6d5576" stroke-width="2"/></svg>';
}
function showPlayers() {
 const testing=$("nameToTest").value;$("nameToTest").innerHTML=players.map(name=>`<option value="${escapeHtml(name)}">${escapeHtml(name)}</option>`).join('');if(players.includes(testing))$("nameToTest").value=testing;
 $("crewCount").textContent=players.length+" aboard";
 const occupied=players.map((p,i)=>{
  const age=playerAges.get(cleanName(p));
  return `<div class="player car-seat" style="--seat-color:${colors[i]}"><button type="button" class="seat-person" data-edit-player="${i}" aria-label="Edit ${escapeHtml(p)}${age===undefined?'':', age '+age}">${seatIllustration()}<span class="seat-caption"><span class="player-label">${escapeHtml(p)}</span><span class="seat-age">${age===undefined?'Add age':'Age '+age}</span></span></button></div>`;
 });
 const capacity=Math.min(8,Math.max(2,Math.ceil(players.length/2)*2));
 const empty=Array.from({length:capacity-players.length},()=>`<button type="button" class="car-seat empty-seat" data-add-seat aria-label="Add a player to the car" style="--seat-color:#ded6e6">${seatIllustration()}<span class="seat-caption"><span class="empty-seat-plus" aria-hidden="true">+</span></span></button>`);
 $("players").innerHTML=[...occupied,...empty].join('');
 $("addPlayer").hidden=players.length>=8;
 savePrefs(); showPlan();
}
function openPlayerEditor(index=null) {
 editingPlayerIndex=index;
 const name=index===null?'':players[index];
 if(name===undefined)return;
 $("playerForm").hidden=false;$("playerForm").setAttribute('aria-label',index===null?'Add someone to the car':'Edit '+name);
 $("playerName").value=name;$("playerAge").value=index===null?'':playerAges.get(cleanName(name))??'';
 $("savePlayer").textContent=index===null?'Add to car':'Save';$("removePlayer").hidden=index===null;
 $("playerError").textContent='';$("playerName").focus();
 $("playerForm").scrollIntoView({block:'nearest',behavior:'smooth'});
}
function closePlayerEditor() {
 const previous=editingPlayerIndex;editingPlayerIndex=null;$("playerForm").hidden=true;$("playerError").textContent='';
 ($('players').querySelector(`[data-edit-player="${previous}"]`)||$("addPlayer")).focus({preventScroll:true});
}
function announce(text) { $("announce").textContent=text; }
function cancelAudio() {
 stopClock();speechToken++;
 window.ScenicNarration?.cancel();
 settleSpeech?.(false);
 if(speech?.speaking||speech?.pending)speech.cancel();
 stopClips();
 for (const source of soundSources) { try { source.stop(); } catch {} }
 soundSources=[];
}
function britishVoices() {
 return (speech?.getVoices() || []).filter(voice=>/^en[-_]GB$/i.test(voice.lang))
  .sort((a,b)=>voiceRank(b)-voiceRank(a)||a.name.localeCompare(b.name));
}
function voiceRank(voice) {
 if(/premium|enhanced|natural|neural/i.test(voice.name)) return 3;
 if(/google|serena|jamie|kate|oliver/i.test(voice.name)) return 2;
 return /daniel/i.test(voice.name)?1:0;
}
function updateVoiceChoices() {
 const options=britishVoices();
 $("hostVoice").innerHTML='<option value="">Automatic British English</option>'+options.map(voice=>`<option value="${escapeHtml(voice.voiceURI)}">${escapeHtml(voice.name)}</option>`).join("");
 if(options.some(voice=>voice.voiceURI===hostVoice)) $("hostVoice").value=hostVoice;
 const recorded=window.SCENIC_HOST_AUDIO?.voice;
 const recordedCount=Object.keys(window.SCENIC_HOST_AUDIO?.assets||{}).length;
 $("voiceHint").textContent=recorded?`${recorded.name}: ${recordedCount} recorded ${recordedCount===1?"line":"lines"} ready. Device speech fills lines awaiting recording. Preview with Meet the host.`:options.length?"Device voice active. Preview with Meet the host. The ElevenLabs pack has not been generated yet.":"Device voice active. Your browser hasn’t offered UK voice choices; no ElevenLabs pack has been generated yet.";
}
function updateHostStatus(failed) {
 const changed=hostIssue!==failed;
 hostIssue=failed;
 const status=$("hostStatus");
 if(status)status.hidden=!audioEnabled||!failed;
 const preview=$("voiceHint");
 if(preview&&failed)preview.textContent="The host voice couldn’t play. Try the default voice or open the game in your browser.";
 else if(changed&&preview)updateVoiceChoices();
}
function speakLine(text,voice) {
 return new Promise(resolve=>{
  let startGuard,durationGuard,done=false;
  function finish(ok) {
   if(done)return;
   done=true;clearTimeout(startGuard);clearTimeout(durationGuard);
   if(settleSpeech===finish)settleSpeech=null;
   resolve(ok);
  }
  function timeout() {
   finish(false);
   if(speech.speaking||speech.pending)speech.cancel();
  }
  function started() {
   if(done||durationGuard)return;
   clearTimeout(startGuard);
   durationGuard=setTimeout(timeout,Math.min(42000,3500+text.length*100));
  }
  settleSpeech=finish;
  try {
   const utterance=new window.SpeechSynthesisUtterance(text);
   if(voice)utterance.voice=voice;
   utterance.lang=voice?.lang||"en-GB";
   utterance.onstart=started;
   utterance.onend=()=>finish(true);
   utterance.onerror=()=>finish(false);
   startGuard=setTimeout(()=>{if(speech.speaking&&!speech.paused)started();else timeout();},4000);
   if(speech.paused)speech.resume();
   speech.speak(utterance);
  } catch {finish(false);}
 });
}
async function say(text,{force=false}={}) {
 if(!force&&!audioEnabled)return true;
 const voices=britishVoices();
 const selectedVoice=voices.find(voice=>voice.voiceURI===hostVoice)||voices[0];
 const preferred=selectedVoice?.voiceURI===failedVoice?undefined:selectedVoice;
 const token=speechToken;
 const fallback=async line=>{
  if(!speech||!window.SpeechSynthesisUtterance)return false;
  let ok=await speakLine(line,preferred);
  if(!ok&&preferred&&token===speechToken){failedVoice=preferred.voiceURI;ok=await speakLine(line);}
  return ok;
 };
 const played=window.ScenicNarration?await ScenicNarration.speak(text,fallback,{names:run?.names||players,onNameIssue:name=>{announce(`Name audio could not play for ${name}. Please retry.`);}}):await fallback(text);
 if(token===speechToken)updateHostStatus(!played);
 return played;
}
function unlockAudio() {
 const Ctx=window.AudioContext||window.webkitAudioContext;
 if(!Ctx)return;
 try {
  audioContext ||= new Ctx();
  if(audioContext.state==="suspended"||audioContext.state==="interrupted")audioContext.resume().catch(()=>{});
  ScenicSoundtrack.preload(audioContext);
 } catch {}
}
function unlockHost() {
 unlockAudio();
 window.ScenicSoundtrack?.arm();
 window.ScenicNarration?.arm();
 try{speech?.resume();}catch{}
 if(!speechPrimed&&speech&&window.SpeechSynthesisUtterance){try{const ready=new SpeechSynthesisUtterance('Ready.');ready.volume=0;ready.onstart=()=>{speechPrimed=true;};speech.speak(ready);}catch{}}
}
function tone(at,f,seconds,volume=.12,type="sine",end=f) {
 if(!audioContext) return;
 const osc=audioContext.createOscillator(), gain=audioContext.createGain();
 osc.type=type; osc.frequency.setValueAtTime(f,at);osc.frequency.exponentialRampToValueAtTime(Math.max(1,end),at+seconds);
 gain.gain.setValueAtTime(.001,at);gain.gain.exponentialRampToValueAtTime(volume,at+Math.min(.025,seconds/3));
 gain.gain.exponentialRampToValueAtTime(.001,at+seconds);
 osc.connect(gain).connect(audioContext.destination);osc.start(at);osc.stop(at+seconds+.02);
 soundSources.push(osc);osc.onended=()=>{soundSources=soundSources.filter(s=>s!==osc);osc.disconnect();gain.disconnect();};
}
function playSound(name,force=false) {
 if(!audioEnabled&&!force)return 0;
 if(name==="beep")return ScenicSoundtrack.signal();
 if(!audioContext)return 0;
 const start=audioContext.currentTime+.035;
 if(name==="theme"){
  return ScenicSoundtrack.theme(audioContext);
 }
 if(name==="timeUp")return ScenicSoundtrack.ending(audioContext);
 tone(start,840,.17,.14);
 return 220;
}
function armClips() {
 if(clipPlayer||typeof Audio==="undefined") return;
 clipPlayer=new Audio("./silence.wav");
 clipPlayer.play().catch(()=>{});
}
function stopClips() {
 clipSequence++;
 clipCancel?.();
 clipPlayer?.pause();
}
function playClip(clip,source) {
 return new Promise(resolve=>{
  let lengthTimer, settled=false;
  const startupTimer=setTimeout(()=>finish(false),3800);
  function finish(ok) {
   if(settled)return;
   settled=true;
   clearTimeout(startupTimer);clearTimeout(lengthTimer);
   clipPlayer.removeEventListener("error",failed);
   clipPlayer.removeEventListener("ended",complete);
   clipPlayer.removeEventListener("playing",schedule);
   if(clipCancel===cancel)clipCancel=null;
   clipPlayer.pause();
   resolve(ok);
  }
  const complete=()=>finish(true);
  const failed=()=>finish(false);
  const cancel=()=>finish(false);
  const schedule=()=>{
   clearTimeout(startupTimer);clearTimeout(lengthTimer);
   lengthTimer=setTimeout(complete,clip.duration*1000);
  };
  clipCancel=cancel;
  clipPlayer.addEventListener("error",failed,{once:true});
  clipPlayer.addEventListener("ended",complete,{once:true});
  clipPlayer.addEventListener("playing",schedule,{once:true});
  clipPlayer.src=source;
  clipPlayer.play().catch(failed);
 });
}
async function playClues(names,passes=1,beforeRepeat=()=>{}) {
 armClips();stopClips();
 if(!clipPlayer)return false;
 const token=clipSequence;
 const sequence=Array.isArray(names)?names:[names];
 for(let pass=0;pass<passes;pass++){
  if(pass){await hold(430);if(token!==clipSequence)return false;await beforeRepeat();}
  for(const name of sequence){
   const clip=RECORDINGS[name];
   if(!clip||token!==clipSequence)return false;
   let played=await playClip(clip,clip.url);
   if(!played&&token===clipSequence&&clip.mp3)played=await playClip(clip,clip.mp3);
   if(token!==clipSequence)return false;
   if(!played)return pass>0;
   await hold(230);
  }
 }
 return true;
}
async function playPromptClips(serial) {
 const c=currentCard();
 run.promptReading=true;run.clipUnavailable=false;
 run.clipNote=audioEnabled?"Listen twice. The clock starts after the replay.":"";
 paint();
 const token=clipSequence+1;
 const played=audioEnabled&&await playClues(c.sound,2,()=>say(hostLine("repeat")));
 if(!valid(serial)||(audioEnabled&&token!==clipSequence))return;
 if(played){
  run.clipNote="";
  if(await promptReady(serial))timerFor(c.sec,()=>timeReached(c));
  return;
 }
 run.clipUnavailable=true;
 run.clipNote=audioEnabled?"Recording unavailable. Use Repeat to try again.":"Audio is off. Turn it on and use Repeat.";
 if(!await promptReady(serial)||!run.auto)return;
 if(await narrate(serial,"That recording isn’t available. Let’s move on."))timerFor(2,advanceChallenge);
}
function hold(ms) { return new Promise(resolve=>setTimeout(resolve,ms)); }
async function narrate(serial,...lines) {
 for(const line of lines) {
  if(!valid(serial))return false;
  if(line?.trim()&&await say(line)===false)return false;
 }
 return valid(serial);
}
async function promptReady(serial) {
 if(audioEnabled&&speech)await hold(240);
 if(!valid(serial))return false;
 run.promptReading=false;paint();return true;
}
function current() { return run.rounds[run.ri]; }
function currentCard() { return current().cards[run.ci]; }
function challengeSeconds() {
 return current().game.id==="story"?Math.max(currentCard().sec,run.names.length*18):currentCard().sec;
}
function transition(phase) {
 if (!run) return 0;
 clearInterval(timer);timer=null;cancelAudio();stopRecognition();
 run.paused=false;run.deadline=0;run.remaining=0;run.phase=phase;run.promptReading=phase==="prompt";
 if(phase!=="score")run.scoreReading=false;run.serial=++phaseSerial;
 paint();return run.serial;
}
function valid(serial) { return run&&run.serial===serial&&!run.paused;}
function stopClock() {clearTimeout(clockTimer);clockTimer=null;window.ScenicSoundtrack?.stop();}
function startClock(serial,deadline,seconds) {
 stopClock();
 if(!audioEnabled||run.phase!=="prompt"||["tennis","story","finale","match"].includes(current().game.id)||run.clues)return;
 unlockAudio();
 ScenicSoundtrack.countdown(audioContext,deadline,()=>valid(serial)&&run.deadline===deadline&&audioEnabled,message=>{voiceMessage(message);});
}
function timerFor(seconds,callback) {
 if(!run)return;
 clearInterval(timer);
 const serial=run.serial, deadline=Date.now()+seconds*1000;
 run.remaining=seconds;run.deadline=deadline;run.timerCallback=callback;
 const update=()=>{
  if(!valid(serial)||run.deadline!==deadline){clearInterval(interval);return;}
  run.remaining=Math.max(0,Math.ceil((deadline-Date.now())/1000));
  if($("timer")) $("timer").textContent=fmt(run.remaining);
  if($("spotRemaining"))$("spotRemaining").textContent=fmt(spotTripRemaining());
  if(!run.remaining){clearInterval(interval);timer=null;stopClock();run.deadline=0;callback();}
 };
 const interval=setInterval(update,100);timer=interval;update();
 if(valid(serial)&&run.deadline===deadline){
  startClock(serial,deadline,seconds);
  if(["prompt","answer","spotWatch"].includes(run.phase))listenForPlayCommand(serial);
 }
}
function scoreList() {
 return run.names.map((name,i)=>({name,i,points:run.scores[i]})).sort((a,b)=>b.points-a.points);
}
function scoreBoard() {
 return `<ol class="standings">${scoreList().map(p=>`<li><span>${escapeHtml(p.name)}</span><strong>${p.points} pt${p.points===1?"":"s"}</strong></li>`).join("")}</ol>`;
}
function spotWaitSeconds() {
 if(!run.spotEnabled)return Infinity;
 return Math.max(0,Math.ceil((run.spotCheckAt+spotCheckInterval-Date.now())/1000));
}
function spotTripRemaining() {
 return Math.max(0,Math.ceil((run.spotEndsAt-Date.now())/1000));
}
function activeSpot() { return run.spots[run.spotIndex]; }
function spotAnnouncement() {
 const notices=[run.scoreNotice,run.spotNotice].filter(Boolean);
 run.scoreNotice="";run.spotNotice="";
 return notices.length?notices.join(" ")+" ":"";
}
function spotPanel() {
 return `${ScenicSpotterArt.render(activeSpot(),"spot-panel-art")}<strong>Spot ${escapeHtml(activeSpot())}</strong><p>Who saw it first? · ${spotPoints} points</p><div class="point-names">${run.names.map((name,i)=>`<button class="button yellow" data-action="found${i}">${escapeHtml(name)}</button>`).join("")}</div><button type="button" class="outline" data-action="skipSpot">Skip this target</button><p class="small">Won’t find it on this journey? Skip it, or say “skip spotter”.</p>`;
}
const firstAnswerGames = new Set(["noise","animal","shout","clues","finale"]);
function isThrees() { return current().game.id==="threes"; }
function isMatch() { return current().game.id==="match"; }
function isTrivia() { return current().game.id==="trivia"; }
function isPitchGame(game=current().game) { return game.id==="defend"; }
function isPlayerTurn() { return isThrees()||isTrivia(); }
function turnPlayer() { return run.ci%run.names.length; }
function playerPrompt(question) {
 if(isPitchGame()){
  const name=run.names[currentCard().speaker];
  return `${name}, you’re up ${run.ci===0?"first":"next"}. Defend this. ${question}`;
 }
 if(current().game.id==="tennis")return `${question} ${run.names[(run.rallyStarter+run.ci)%run.names.length]}, you’re up first. Go!`;
 return isPlayerTurn()?`${run.names[turnPlayer()]}, ${question.charAt(0).toLowerCase()}${question.slice(1)}`:question;
}
function scoresQuestion() {
 return !current().game.forFun;
}
function canScoreEarly() {
 return run.phase==="prompt"&&!run.promptReading&&Boolean(run.deadline)&&scoresQuestion()&&(current().game.id!=="finale"||run.clues===currentCard().clues.length)&&!run.clipUnavailable&&firstAnswerGames.has(current().game.id);
}
function playerPointButtons(action,label,multiple=false) {
 return `<div class="point-names">${run.names.map((name,i)=>{
  const pressed=multiple&&run.matchPicks.has(i);
  return `<button class="${multiple&&!pressed?"outline":"button yellow"}" data-action="${action}${i}" aria-label="${escapeHtml(label+" "+name)}"${multiple?` aria-pressed="${pressed}"`:""}>${escapeHtml(name)}</button>`;
 }).join("")}</div>`;
}
function missedPointControl() {
 if(!run.missedPoint)return "";
 const player=run.missedPoint.player;
 const choices=player===undefined?playerPointButtons("missed",run.missedPoint.tennis?"Caught holding serve:":"Award 1 point to"):`<button class="button yellow" data-action="missed${player}">Award 1 point to ${escapeHtml(run.names[player])}</button>`;
 return `<details class="missed-point"><summary>Score last missed question</summary><p class="small">${escapeHtml(run.missedPoint.question)}</p>${choices}</details>`;
}
const controlIcons={
 repeat:'<path d="M4 11a8 8 0 1 1 2.5 6M4 5v6h6"/>',
 skip:'<path d="m5 5 10 7-10 7Zm13 0v14"/>',
 scores:'<path d="M8 21h8m-4-4v4M7 4h10v8a5 5 0 0 1-10 0zM7 6H4v2a4 4 0 0 0 3 4m10-6h3v2a4 4 0 0 1-3 4"/>',
 pause:'<path d="M9 5v14m6-14v14"/>',
 play:'<path d="m9 5 11 7-11 7Z"/>',
 tools:'<path d="M10 3h4l.5 2.3 2 .9 2-.9 2.2 2.2-.9 2 .9 2L23 12v3l-2.3.5-.9 2 .9 2-2.2 2.2-2-.9-2 .9L14 24h-4l-.5-2.3-2-.9-2 .9-2.2-2.2.9-2-.9-2L1 15v-3l2.3-.5.9-2-.9-2 2.2-2.2 2 .9 2-.9Z" transform="translate(1 0) scale(.92)"/><circle cx="12" cy="12.4" r="3"/>'
};
function iconButton(label,action,icon,expanded) {
 return `<button type="button" class="icon-control" data-action="${action}" aria-label="${label}" title="${label}"${expanded===undefined?"":` aria-expanded="${expanded}"`}><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${controlIcons[icon]}</svg></button>`;
}
function paint() {
 if(!run) return;
 const focused=document.activeElement?.dataset?.action;
 const r=current(), c=currentCard(), final=run.phase==="final", tennis=r.game.id==="tennis";
 const actions=(...entries)=>`<div class="controlRow">${entries.join("")}</div>`;
 const button=(text,action,primary=false)=>`<button class="${primary?"button yellow":"outline"}" data-action="${action}">${text}</button>`;
 const timerText=()=>`<div class="timer" id="timer" aria-label="Time remaining">${run.phase==="prompt"&&!run.deadline?"":fmt(run.remaining)}</div>`;
 const promptTimer=()=>run.promptReading?'<p class="listening-label">Listen to the host</p>':timerText();
 let title = r.game.name, intro=r.game.intro, artwork=r.game.art||r.game.id, content="", label=`ROUND ${run.ri+1} OF ${run.rounds.length}${r.game.forFun?" · JUST FOR FUN":""}`;
 if(run.phase==="prepare"){
  label="MEET THE PLAYERS";title=run.nameAudioError?`Let’s check ${run.nameAudioError}`:"Checking everyone’s name";
  intro=run.nameAudioError?"Name audio did not play. Retry it, or return to the players to check pronunciation.":`Listen for ${run.preparingName||run.names[0]}.`;
  content=actions(run.nameAudioError?button("Retry name audio","retryAudio",true):"",button("Back to players","home"));
 } else if(run.phase==="intro"){
  content=run.introReady?actions(button("Start round","begin",true)):'<p class="listening-label">Listen to the rules</p>';
 } else if(run.phase==="prompt"){
  title=playerPrompt(c.q);
  intro=run.clues?c.clues.slice(0,run.clues).join(" · "):c.together?(run.matchCount||"Keep your answer secret until three."):"";
  if(c.repeat||c.together) {
   content=run.matchCount?"":promptTimer();
  } else if(tennis) {
   intro="Take turns. Say a new answer and pass it on. Whoever’s turn it is at the call loses.";
   content=run.promptReading?promptTimer():'<p class="rally">Rally in play</p>'+actions(button("End rally","reveal"));
  } else {
   const next=run.clipUnavailable?"Next question":r.game.id==="story"?"Finish story":isPlayerTurn()||isPitchGame()?"Finish turn":scoresQuestion()?"Reveal & score":"Wrap up";
   content=(run.clipUnavailable?"":promptTimer())+
    actions(c.clues&&run.clues<c.clues.length?button("Next clue","clue"):"",button(next,run.clipUnavailable?"advance":"reveal",true))+
    (c.sound&&run.clipNote?`<p role="status">${escapeHtml(run.clipNote)}</p>`:"");
  }
 } else if(run.phase==="answer"){
  title=tennis?"Game, set and match!":c.repeat?"The answer":r.game.id==="story"?"Story complete":c.q; intro=run.auto?"The host moves on automatically.":"";
  content=`<p class="answer">${escapeHtml(tennis?"Whose turn was it?":run.branch||c.a||"Time’s up!")}</p>`+actions(button(run.ci<r.cards.length-1?(run.auto?"Next challenge now":"Next challenge"):"Finish round","advance",true));
 } else if(run.phase==="score"){
  artwork=tennis?"tennis":"medal";title=scoreQuestion();intro=r.game.name;
  const choices=isPlayerTurn()?actions(button("Yes · 1 point","turnYes",true),button("No","turnNo")):
   playerPointButtons(isMatch()?"matchPick":"point",isMatch()?"Select":tennis?"Caught holding serve:":"Award 1 point to",isMatch());
  content=(run.scoreReveal?`<p class="answer">${escapeHtml(run.scoreReveal)}</p>`:"")+choices+
   actions(isMatch()&&run.matchPicks.size>=2?button("Award points","matchDone",true):"",!isPlayerTurn()?button(isMatch()?"No matches":tennis?"Skip scoring":"Skip point","skipPoint"):"")+
   `<div id="voiceStatus" class="hint" role="status">${escapeHtml(run.voiceStatus||"")}</div>`;
 } else if(run.phase==="roundEnd"){
  artwork="medal";title=run.lastResult;
  const more=run.ci+1<r.cards.length;
  intro=more?"The next challenge is ready.":"That’s the end of the round.";
  content=(run.scoreReveal?`<p class="answer">${escapeHtml(run.scoreReveal)}</p>`:"")+actions(button(more?"Next challenge":"Keep playing","advance",true),canUndoPoint()?button("Undo point","undo"):"");
 } else if(run.phase==="recap"){
  artwork="medal";label="GAME RECAP";title=run.recap.title;intro=run.recap.game;
  content=actions(button("Keep playing","continueRecap",true));
 } else if(run.phase==="break"){
  artwork="break";title="Time for a breather";intro="Stretch your voice, have a snack, or enjoy the view.";
  content=timerText()+actions(button("Next round now","nextRound",true),canUndoPoint()?button("Undo point","undo"):"");
 } else if(run.phase==="spotWatch"){
  artwork="spotter";label="FIVE POINTS PER SIGHTING";title=`Spot ${activeSpot()}`;
  intro="First to spot it gets five points. Keep looking while we play.";
  content=`<div class="timer" id="spotRemaining" aria-label="Journey time remaining">${fmt(spotTripRemaining())}</div>`;
 } else if(run.phase==="spot"){
  artwork="spotter";label=`SPOTTER CHECK · ${spotPoints} POINTS`;title=`Has anyone spotted ${activeSpot()}?`;
  intro=voiceScoringEnabled()?"Say a name, or say “not yet”.":"Tap a name, or choose Still looking.";
  content=`<div class="scoreButtons">${run.names.map((name,i)=>button(escapeHtml(name),"found"+i,true)).join("")}</div>`+
   actions(button("Still looking","spotNo"),button("Skip this target","skipSpot"))+
   `<div id="voiceStatus" class="hint" role="status">${escapeHtml(run.voiceStatus||"")}</div>`;
 } else if(run.phase==="spotResult"){
  artwork="spotter";label="SPOTTER CHALLENGE";title=run.spotResult;
  intro=`New target. Spot ${activeSpot()}.`;
  content=actions(button("Keep playing","spotContinue",true));
 } else if(run.phase==="chapter"){
  artwork="break";label="ON THE ROUTE";title=run.chapter.title;intro=run.chapter.text;
  content=actions(button("Keep playing","chapterNext",true));
 } else if(final) {
  artwork="medal";label="THE FINISH LINE";
  const board=scoreList(), win=board.filter(p=>p.points===board[0]?.points&&p.points>0);
  title=run.finalReading?"The finish line":win.length>1?"It’s a tie!":win.length?`${win[0].name} wins!`:"That’s a wrap!";
  intro=run.finalReading?"Results coming up…":win.length===1?`${win[0].points} points and the Scenic Route crown.`:win.length>1?win.map(p=>p.name).join(" and ")+" share the crown.":"Thanks for taking the scenic route.";
  content=run.exitAfterResults?actions(button("Exit to trip planner","home")):run.finalReading?"":actions(button("Play again","restart",true),button("Plan a new trip","home"));
 }
 const spotLabel=run.spotEnabled?escapeHtml(`Spotter: spot ${activeSpot()} · ${spotPoints} points`):"";
 const spotButton=run.spotEnabled&&!final&&!["spot","spotResult"].includes(run.phase)?`<button type="button" class="icon-control spot-target-control" data-action="toggleSpot" aria-label="${spotLabel}" title="${spotLabel}" aria-expanded="${run.panel==="spot"}">${ScenicSpotterArt.render(activeSpot())}</button>`:"";
 const options=final?"":iconButton("Options","tools","tools",run.panel==="tools");
 const pauseControl=final?"":iconButton(run.paused?"Resume":"Pause","pause",run.paused?"play":"pause");
 const scoreControl=iconButton("Scores","scores","scores",run.panel==="scores");
 const repeatControl=final?"":iconButton("Repeat host","repeat","repeat");
 const skipControl=final||run.spotOnly?"":iconButton("Skip round","skipRound","skip");
 const panel=run.panel==="scores"?scoreBoard()+missedPointControl():run.panel==="spot"?spotPanel():
  run.panel==="tools"?actions(button(audioEnabled?"Mute host":"Turn host on","toggleAudio"),button("Retry voice controls","retryVoice"),button("End games","end")):"";
 $("stage").innerHTML=`<div class="screen${run.phase==="score"?" scoring-screen":""}" tabindex="-1">
 <div class="stage-top"><strong>${final?"Finish line":run.spotOnly?"Spotter Challenge":escapeHtml(r.game.name)}</strong>${!audioEnabled?button("Host muted","toggleAudio"):""}<button id="hostStatus" class="outline" data-action="retryAudio"${!audioEnabled||!hostIssue?" hidden":""}>Retry host audio</button>${options}</div>
 <div class="screen-content">${!["prompt","score"].includes(run.phase)?artwork==="spotter"&&run.spotEnabled?ScenicSpotterArt.render(activeSpot(),"screen-art"):gameArtwork(artwork,"screen-art"):""}<p class="eyebrow">${label}</p><h1>${escapeHtml(title)}</h1>${intro?`<p>${escapeHtml(intro)}</p>`:""}${content}</div>
 <p id="playMicStatus" class="play-mic-status" role="status"></p><div class="stage-bottom" role="group" aria-label="Play controls">${spotButton}${repeatControl}${pauseControl}${skipControl}${scoreControl}</div>
 ${run.panel?`<aside class="stage-panel" aria-label="${run.panel}"><div class="stage-panel-top"><h2>${run.panel==="scores"?"Scores":run.panel==="spot"?"Spotter":"Options"}</h2>${button("Close","closePanel")}</div><div class="stage-panel-content">${panel}</div></aside>`:""}</div>`;

 updateListeningIndicator();
 if(run.paused||run.promptReading||run.scoreReading&&run.phase==="score"){
  const blocked=run.paused?["repeat","skipRound","skipSpot"]:run.promptReading?["clue","reveal"]:["turnYes","turnNo","skipPoint","matchDone"];
  $("stage").querySelectorAll("[data-action]").forEach(el=>{if(blocked.includes(el.dataset.action)||((run.paused||run.scoreReading&&run.phase==="score")&&/^(point|matchPick|found|missed)[0-7]$/.test(el.dataset.action)))el.disabled=true;});
 }
 if(focused){
  const target=$("stage").querySelector(`[data-action="${CSS.escape(focused)}"]:not(:disabled)`)||$("stage").querySelector(run.panel?"[data-action=closePanel]":".screen");
  target?.focus({preventScroll:true});
 }
}
// One definition drives tile labels, the generated rounds and duration estimates.
function roundSettings(game,tripMode,playerCount=players.length,longer=false){
 const countPlayers=Math.max(1,playerCount);
 const turnGame=game.id==='trivia'||game.id==='threes';
 let count=turnGame||game.id==='defend'?countPlayers:game.id==='riddles'?3:['finale','tennis'].includes(game.id)?1:tripMode==='single'?Math.min(5,game.cards.length):game.id==='memory'?1:['Comedy','Story'].includes(game.kind)?2:3;
 let timerOverride;
 if(tripMode==='playlist'&&longer){
  if(turnGame)count=countPlayers*2;
  else if(game.id==='defend')timerOverride=45;
  else if(game.id==='memory')timerOverride=90;
  else if(['tennis','story','finale'].includes(game.id))count=3;
  else if(['debate','wrong'].includes(game.id))count=4;
  else count=5;
 }
 if(game.id!=='trivia')count=Math.min(count,game.cards.length);
 const quantity=(n,singular,plural=singular+'s')=>`${n} ${n===1?singular:plural}`;
 let label;
 if(game.parallel)label='Alongside your games';
 else if(turnGame)label=quantity(count/countPlayers,game.id==='trivia'?'question':'turn')+' each';
 else if(game.id==='defend')label=`1 turn each · ${timerOverride||28} sec`;
 else if(game.id==='memory')label=`1 list · ${timerOverride||60} sec`;
 else if(game.id==='story')label=quantity(count,'story','stories');
 else if(game.id==='tennis')label=quantity(count,'rally','rallies');
 else if(game.id==='finale')label=quantity(count,'connection');
 else label=quantity(count,game.kind==='Listen'?'sound':'question');
 return {count,timerOverride,label};
}
function estimatePlaylistMinutes(){return Math.max(0,Math.ceil(estimatePlaylistSeconds()/60));}
function estimatePlaylistSeconds(){
 const games=selected.map(id=>DECK.get(id)).filter(game=>game&&!game.parallel);
 if(!games.length)return 0;
 const spoken=words=>String(words||'').trim().split(/\s+/).filter(Boolean).length/2.6+.35;
 const average=list=>list.reduce((sum,n)=>sum+n,0)/Math.max(1,list.length);
 // Allow for the welcome/name check, then normal host delivery and a prompt reply.
 // This is an estimate: early answers, pauses and cabin conversation change the trip.
 let seconds=spoken(HOST_SCRIPT.welcome[0])+spoken(HOST_PAUSE_HELP)+players.reduce((sum,name)=>sum+spoken(name),0)+15;
 for(const game of games){
  const settings=roundSettings(game,'playlist',players.length,longerGames.has(game.id));
  const deck=game.id==='trivia'?players.flatMap(name=>triviaCards(triviaLevel(playerAges.get(cleanName(name))))):game.cards;
  seconds+=spoken(game.name)+spoken(game.intro)+5;
  const questionTime=deck.map(c=>{
   let timer=settings.timerOverride||c.sec;
   if(game.id==='story')timer=Math.max(timer,players.length*18);
   if(game.id==='tennis')timer=23.5;
   if(c.clues)timer=c.sec*c.clues.length+c.clues.reduce((sum,line)=>sum+spoken(line),0);
   const sounds=c.sound?(Array.isArray(c.sound)?c.sound:[c.sound]):[];
   const playback=sounds.length?2*sounds.reduce((sum,id)=>sum+(RECORDINGS[id]?.duration||3)+.23,0)+spoken('Here it is once more.')+.43:0;
   const prompt=spoken(c.q)+(c.repeat?spoken(c.q)+spoken('Here it is once more.'):0)+(game.id==='trivia'||game.id==='threes'?1:0);
   const scoring=game.forFun?3:game.id==='defend'?1:spoken('Who gets the point? Say the winner’s name after the beep.')+4+spoken('One point to the winner.')+4;
   return prompt+playback+timer+spoken(c.a)+scoring+(c.together?5:0);
  });
  seconds+=settings.count*average(questionTime);
  // Voting is once per Defend game; a short recap follows scored games.
  seconds+=game.id==='defend'?20:game.forFun?3:12+players.length*2;
 }
 return seconds;
}

function buildRounds(games,tripMode,playerCount=players.length) {
 const used=new Map();
 const triviaDecks=new Map();
 function pickTrivia(name) {
  const level=triviaLevel(playerAges.get(cleanName(name)));
  let deck=triviaDecks.get(level);
  if(!deck?.length){deck=shuffle(triviaCards(level));triviaDecks.set(level,deck);}
  return deck.pop();
 }
 return games.map((game,i)=>{
  const settings=roundSettings(game,tripMode,playerCount,tripMode==="playlist"&&longerGames.has(game.id));
  const take=settings.count;
  if(game.id==="trivia")return {game,cards:Array.from({length:take},(_,turn)=>pickTrivia(players[turn%playerCount])),index:i};
  let pool=used.get(game.id)||[];
  if(pool.length<take) {
   const rest=shuffle(game.cards.filter(card=>!pool.includes(card)));
   pool=[...pool,...rest];
  }
  if(game.id==="noise"&&!pool.slice(0,take).some(card=>card.instrument)){
   const index=pool.findIndex(card=>card.instrument);
   const instrument=index>=0?pool.splice(index,1)[0]:shuffle(game.cards.filter(card=>card.instrument))[0];
   pool.splice(take-1,0,instrument);
  }
  let cards=pool.slice(0,take);
  if(settings.timerOverride)cards=cards.map(c=>({...c,sec:settings.timerOverride}));
  if(isPitchGame(game)){
   const order=shuffle(Array.from({length:playerCount},(_,index)=>index));
   cards=cards.map((card,index)=>({...card,speaker:order[index]}));
  }
  used.set(game.id,pool.slice(take));
  return {game,cards,index:i};
 });
}
function startShow() {
 const minutes=mode==="playlist"&&selected.some(id=>id!=="spotter")?estimatePlaylistMinutes():lengthMinutes();
 const plan=prepareShow(mode,selected,minutes);
 if(plan.length&&!plan.some(game=>game.parallel))plan.unshift(DECK.get("spotter"));
 const spotEnabled=plan.some(game=>game.parallel);
 const games=plan.filter(game=>!game.parallel);
 const spotOnly=spotEnabled&&games.length===0;
 if(!plan.length){$("startError").textContent="Pick a game to start.";return;}
 if(!players.length){$("startError").textContent="Add at least one player to start.";return;}
 cancelAudio();stopRecognition();updateHostStatus(false);unlockHost();armClips();
 const started=Date.now();
 const spots=spotEnabled?shuffledSpotTargets():[];
 run={mode,minutes,names:[...players],scores:players.map(()=>0),awards:[],rounds:buildRounds(spotOnly?plan:games,mode),ri:0,ci:0,serial:0,phase:"intro",clues:0,auto:$("autoplay").checked,started,paused:false,voiceStatus:"",chapterDone:new Set(),voiceBlocked:false,spotEnabled,spotOnly,spotEndsAt:started+minutes*60000,spots,skippedSpots:new Set(),spotIndex:0,spotCheckAt:started,panel:null,matchPicks:new Set(),spotNotice:spotEnabled?`Spotter challenge! First to spot ${spots[0]} gets five points. Keep looking while we play.`:""};
 document.body.classList.add("playing");$("setup").hidden=true;$("stage").hidden=false;window.scrollTo(0,0);
 prepareNameAudio();
}
async function prepareNameAudio(){
 const serial=transition('prepare');run.nameAudioError='';
 unlockHost();
 if(audioEnabled)for(const name of run.names){run.preparingName=name;paint();if(!await narrate(serial,name)){if(valid(serial)){run.nameAudioError=name;paint();}return;}}
 if(!valid(serial))return;
 run.started=Date.now();run.spotEndsAt=run.started+run.minutes*60000;
 if(run.spotOnly)watchSpotter();else launchRound(true);
}
function selectGameMusic(){const game=run.spotOnly?"spotter":run.ri;if(run.musicRound!==game){ScenicSoundtrack.nextTrack();run.musicRound=game;}}
async function launchRound(first=false) {
 selectGameMusic();
 run.introReady=false;
 run.rallyStarter=Math.floor(Math.random()*run.names.length);
 const serial=transition("intro");
 if(first&&!run.welcomed){
  const welcome=hostLine("welcome");
  if(!await narrate(serial,welcome,HOST_PAUSE_HELP))return;
  run.welcomed=true;
  await hold(playSound("theme"));
  if(!valid(serial))return;
 }
 const handoff=hostLine("next");
 const game=current().game;
 if(!await narrate(serial,spotAnnouncement(),(first?"First up, ":handoff)+game.name+".",game.intro))return;
 run.introReady=true;paint();
 if(run.auto)timerFor(2,prompt);
}
async function prompt(lead="") {
 if(!run||run.phase==="intro"&&!run.introReady)return;
 run.matchPicks.clear();run.matchCount="";
 run.branch="";run.clues=0;run.clipUnavailable=false;run.clipNote="";run.scoreReveal="";run.voiceStatus="";
 const serial=transition("prompt"), c=currentCard();
 if(!await narrate(serial,spotAnnouncement(),lead,playerPrompt(c.q)))return;
 if(c.repeat&&!await narrate(serial,"Here it is once more.",c.q))return;
 if(c.clues){giveClue();return;}
 if(!await promptReady(serial))return;
 if(current().game.id==="tennis"){
  timerFor(16+Math.floor(Math.random()*16),endRally);return;
 }
 if(c.sound){playPromptClips(serial);return;}
 if(valid(serial))timerFor(challengeSeconds(),()=>timeReached(c));
}
async function giveClue() {
 const c=currentCard(), serial=transition("prompt");
 run.clues=Math.min(run.clues+1,c.clues.length);paint();
 if(!await narrate(serial,c.clues[run.clues-1])||!await promptReady(serial))return;
 timerFor(c.sec,()=>run.clues<c.clues.length?giveClue():reveal());
}
async function countMatch() {
 const serial=run.serial;
 run.promptReading=true;
 run.matchCount="After three, all shout your answer.";paint();
 if(!await narrate(serial,run.matchCount))return;
 for(const count of ["One","Two","Three"]){
  run.matchCount=count;paint();
  if(!await narrate(serial,count))return;
  await hold(420);
  if(!valid(serial))return;
 }
 await hold(950);
 if(valid(serial))reveal();
}
function timeReached(card) {
 if(card.together)return countMatch();
 const serial=run.serial;
 const chime=["story","match"].includes(current().game.id)?0:playSound("timeUp");
 hold(chime).then(()=>{if(valid(serial))reveal();});
}
async function endRally() {
 const serial=transition("answer");
 await say("Game, set and match!");
 if(valid(serial))askScore();
}
function challengeAnswer(result="") {
 return result||currentCard().a||"Time’s up!";
}
function reveal(result="") {
 if(isPitchGame())return advanceChallenge();
 run.branch=result;
 const answer=challengeAnswer(result);
 if(scoresQuestion())return askScore(answer);
 return finishTogether(answer);
}
async function finishTogether(answer) {
 const serial=transition("answer");
 if(!await narrate(serial,answer))return;
 if(valid(serial)&&run.auto)timerFor(3,advanceChallenge);
}
function scorePlayer(index) {
 if(run.phase==="score"){if(!isPlayerTurn()&&!isMatch())award([index]);return;}
 if(!canScoreEarly())return;
 run.scoreReveal=challengeAnswer();
 transition("score");
 award([index],run.scoreReveal);
}
function scoreMissedPoint(index) {
 const missed=run.missedPoint;
 if(!missed||!run.names[index]||(missed.player!==undefined&&missed.player!==index))return;
 const recipients=missed.tennis?run.names.map((_,i)=>i).filter(i=>i!==index):[index];
 recipients.forEach(i=>run.scores[i]++);
 if(recipients.length)run.awards.push({round:missed.round,card:missed.card,indices:recipients});
 run.missedPoint=null;
 const message=missed.tennis?`One point each to everyone except ${run.names[index]}.`: `Well done, ${run.names[index]}. One point to ${run.names[index]}.`;
 announce(message);
 if(run.phase==="final")say(message);
 else run.scoreNotice=message;
 paint();
}
function advanceChallenge() {
 const roundDone=run.ci+1>=current().cards.length;
 if(roundDone&&isPitchGame()&&run.phase==="prompt"){askScore();return;}
 const check=spotWaitSeconds()===0;
 if(roundDone){run.checkSpotAfterRecap=check;afterRound();}
 else if(check)checkSpot(continueShow);
 else continueShow();
}
function continueShow() {
 run.ci++;
 prompt(isPitchGame()?"":hostLine(run.ci===current().cards.length-1?"last":"bridge"));
}
async function watchSpotter() {
 selectGameMusic();
 if(!spotTripRemaining()){finish();return;}
 const serial=transition("spotWatch");
 if(!await narrate(serial,run.spotRules?'':HOST_PAUSE_HELP,run.spotRules?"":current().game.intro,spotAnnouncement()))return;
 run.spotRules=true;
 const trip=spotTripRemaining();
 const next=spotWaitSeconds();
 timerFor(Math.max(1,Math.min(trip,next)),()=>{
  if(!spotTripRemaining()||trip<=next)finish();
  else checkSpot(watchSpotter);
 });
}
async function checkSpot(resumeGame) {
 if(!run.spotEnabled){resumeGame();return;}
 run.spotCheckAt=Date.now();
 run.spotResume=resumeGame;run.panel=null;run.voiceStatus="";
 const serial=transition("spot");
 const voice=voiceScoringEnabled();
 const question=`Quick spotter check. Has anyone spotted ${activeSpot()}?`+(voice?" Say their name, or say not yet.":"");
 if(!await narrate(serial,spotAnnouncement(),question))return;
 if(voice)listenForSpotter(serial,true);
 if(run.auto||run.spotOnly)timerFor(run.spotOnly?Math.max(1,Math.min(13,spotTripRemaining())):13,continueAfterSpot);
}
async function listenForSpotter(serial,retry=false) {
 if(!Recognition||!valid(serial)||run.phase!=="spot")return;
 stopRecognition();
 await hold(playSound("beep"));
 if(!valid(serial))return;
 voiceMessage("Listening for a name or “not yet”…");
 startListening(async (transcript,alternatives)=>{
  if(!valid(serial))return;
  if(playCommand(transcript)==='pause'){pause();return;}
  if(['skipSpot','skip'].includes(playCommand(transcript))){skipSpot();return;}
  const words=cleanName(transcript);
  if(/^(no|nope|not yet|nothing yet|no one|nobody|still looking|skip)$/.test(words)){continueAfterSpot();return;}
  const match=spokenScore(words.replace(/ (?:spotted|saw|found) it$/,""),run.names,true,alternatives);
  if(match?.length===1){awardSpot(match[0]);return;}
  if(retry){
   voiceMessage("Waiting for the spotter’s name.");
   await say("Who spotted it? Say the player’s name.");
   if(valid(serial))listenForSpotter(serial);
  } else voiceMessage("Tap the spotter’s name or choose Still looking.");
 },reason=>{
  if(!valid(serial))return;
  if(reason!=="silence")run.voiceBlocked=true;
  voiceMessage((reason==='silence'?'':ScenicSpeech.errorMessage(reason)+' ')+"Tap the spotter’s name or choose Still looking.");
 });
}
function continueAfterSpot() {
 if(!run||!["spot","spotResult"].includes(run.phase))return;
 const resume=run.spotResume;run.spotResume=null;
 resume?.();
}
function advanceSpotTarget() {
 run.spotIndex++;
 if(run.spotIndex>=run.spots.length){
  run.spots=shuffledSpotTargets(run.spots.at(-1),run.skippedSpots);
  run.spotIndex=0;
 }
}
function skipSpot() {
 if(!run?.spotEnabled||run.paused||['final','spotResult'].includes(run.phase))return;
 (run.skippedSpots??=new Set()).add(activeSpot());
 run.panel=null;run.spotCheckAt=Date.now();
 if(!spotTargets.some(target=>!run.skippedSpots.has(target))){
  run.spotEnabled=false;run.spotNotice='';
  announce('All spotter targets skipped. Spotter is off for the rest of this journey.');
  if(run.spotOnly){finish();return;}
  if(run.phase==='spot'){transition('spotResult');continueAfterSpot();}else paint();
  return;
 }
 advanceSpotTarget();
 run.spotNotice=`New spotter challenge. Look out for ${activeSpot()}.`;
 announce(`Target skipped. Look out for ${activeSpot()}.`);
 if(run.phase==='spot'){
  run.spotResult='Target skipped';
  const serial=transition('spotResult');
  say(spotAnnouncement()).then(()=>{if(valid(serial)&&(run.auto||run.spotOnly))timerFor(3,continueAfterSpot);});
 }else if(run.spotOnly)watchSpotter();
 else paint();
}
function awardSpot(index) {
 if(!run?.spotEnabled||!run.names[index]||run.phase==="final"||run.phase==="spotResult")return;
 if(run.phase!=="spot"&&run.panel!=="spot")return;
 run.scores[index]+=spotPoints;
 advanceSpotTarget();
 run.panel=null;run.spotCheckAt=Date.now();
 run.spotResult=`${spotPoints} points to ${run.names[index]}!`;
 run.spotNotice=`Well spotted, ${run.names[index]}. Five points to ${run.names[index]}. New spotter challenge. Look out for ${activeSpot()}.`;
 announce(run.spotNotice);
 if(run.phase!=="spot"){
  if(run.spotOnly)watchSpotter();
  else paint();
  return;
 }
 const serial=transition("spotResult");
 say(spotAnnouncement()).then(()=>{if(valid(serial)&&(run.auto||run.spotOnly))timerFor(3,continueAfterSpot);});
}
function voiceScoringEnabled() {
 return Boolean(Recognition&&requestVoice&&audioEnabled&&!run.voiceBlocked);
}
function offerTapScoring(message) {
 voiceMessage(message);
 if(run.auto&&!run.deadline&&(!isMatch()||run.matchPicks.size===0))timerFor(isMatch()?26:21,()=>{
  if(!isMatch())run.missedPoint={round:run.ri,card:run.ci,question:playerPrompt(currentCard().q),tennis:current().game.id==="tennis",player:isPlayerTurn()?turnPlayer():undefined};
  award([]);
 });
}
function scoreQuestion() {
 const game=current().game;
 if(game.id==="tennis")return "Whose turn was it when I called it?";
 if(isThrees())return `Did ${run.names[turnPlayer()]} get all three?`;
 if(isTrivia())return `Did ${run.names[turnPlayer()]} get it right?`;
 if(game.id==="memory")return "Who remembered the longest list?";
 if(isMatch())return "Who matched an answer?";
 if(game.id==="closest")return "Whose guess was closest?";
 if(game.id==="defend")return "Who made the most convincing argument?";
 if(game.kind==="Listen"||["shout","clues"].includes(game.id))return "Who got it first?";
 return "Who gets the point?";
}
async function askScore(answer="") {
 if(answer&&!isThrees()&&!isMatch()&&answer!==scoreQuestion())run.scoreReveal=answer;
 run.voiceStatus="";run.scoreReading=true;
 const serial=transition("score");
 const ask=scoreQuestion(), listening=voiceScoringEnabled();
 const directions=isPlayerTurn()?"Say yes or no after the beep.":isMatch()?"One person, say all the names that matched, or say nobody." :current().game.id==="tennis"?"Say whose turn it was after the beep.":"Say the winner’s name after the beep, or say nobody.";
 if(!await narrate(serial,run.scoreReveal,ask,listening?directions:""))return;
 run.scoreReading=false;paint();
 offerTapScoring(listening?"Waiting for your answer…":isPlayerTurn()?"Tap Yes or No.":isMatch()?"Select everyone who matched.":"Tap a name or skip this point.");
 if(listening)requestRecognition(true);
}
function toggleMatchPick(index) {
 if(run.phase!=="score"||run.scoreReading||!isMatch()||!run.names[index])return;
 clearInterval(timer);timer=null;run.deadline=0;stopRecognition();
 if(run.matchPicks.has(index))run.matchPicks.delete(index);
 else run.matchPicks.add(index);
 run.voiceStatus=run.matchPicks.size===1?"Select at least two players who matched.":"";
 paint();
}
function award(indices,answerLead="") {
 if(!run||run.phase!=="score"||run.scoreReading||(isPitchGame()&&indices.length>1)||isMatch()&&indices.length===1)return;
 if(isThrees())run.scoreReveal="You could have had "+currentCard().a;
 run.matchPicks.clear();
 const loser=current().game.id==="tennis"?indices[0]:undefined;
 if(loser!==undefined) indices=run.names.map((_,i)=>i).filter(i=>i!==loser);
 indices.forEach(i=>run.scores[i]++);
 if(indices.length)run.awards.push({round:run.ri,card:run.ci,indices});
 const winners=indices.map(i=>run.names[i]);
 const winner=winners[0];
 run.lastResult=loser!==undefined?`${run.names[loser]} got caught holding serve${indices.length?"! Point to everyone else.":"!"}`:winners.length>1?`A point each for ${winners.join(" and ")}!`:winner?`One point to ${winner}!`:"No point for that one.";
 run.lastResultSpeech=loser!==undefined?`${run.names[loser]} got caught holding serve.${indices.length?` One point each to ${winners.join(" and ")}.`:""}`:winners.length>1?`Well done, ${winners.join(" and ")}. One point each.`:winner?`Well done, ${winner}. One point to ${winner}.`:hostLine("noPoint");
 const serial=transition("roundEnd");
 announce(run.lastResult);
 const reaction=indices.length&&run.awards.length%3===0?hostLine("success"):"";
 narrate(serial,answerLead,run.lastResultSpeech,isThrees()?run.scoreReveal:"",reaction).then(done=>{if(done&&run.auto)timerFor(isPlayerTurn()?2:4,advanceChallenge);});
}
function canUndoPoint() {
 const last=run.awards.at(-1);
 return last?.round===run.ri&&last.card===run.ci;
}
function undoPoint() {
 if(!canUndoPoint())return;
 const last=run.awards.at(-1);
 last.indices.forEach(i=>run.scores[i]--);run.awards.pop();
 if(isThrees())run.scoreReveal="";
 askScore();
}
function afterRound() {
 if(current().game.forFun){continueAfterRecap();return;}
 if(run.recappedRound===run.ri){continueAfterRecap();return;}
 const points=run.names.map(()=>0);
 for(const result of run.awards){
  if(result.round===run.ri)result.indices.forEach(i=>points[i]++);
 }
 const high=Math.max(...points);
 const winners=run.names.filter((_,i)=>high>0&&points[i]===high);
 const game=current().game.name;
 const title=winners.length===1?`${winners[0]} wins the game!`:winners.length?`Game tied on ${high}.`:"That’s the game!";
 const result=winners.length===1?`${winners[0]} wins it with ${high} ${high===1?"point":"points"}.`:winners.length?`${winners.join(" and ")} tied on ${high} ${high===1?"point":"points"}.`:"";
 const totals=scoreList().map(({name,points})=>`${name}, ${points} ${points===1?"point":"points"}`).join(". ");
 run.recappedRound=run.ri;
 run.recap={game,title,speech:`That’s ${game} complete. ${result} Here’s the overall scoreboard. ${totals}.`};
 announceRecap();
}
async function announceRecap() {
 const serial=transition("recap");
 if(await narrate(serial,spotAnnouncement(),run.recap.speech)&&run.auto)timerFor(3,continueAfterRecap);
}
function continueAfterRecap() {
 if(run.checkSpotAfterRecap){
  run.checkSpotAfterRecap=false;
  checkSpot(continueAfterRecap);
  return;
 }
 if(run.ri+1>=run.rounds.length){finish();return;}
 nextRound();
}
const checkpoints=HOST_SCRIPT.checkpoints.map(text=>({title:"A little scenic detour",text}));
function nextRound() {
 if(run.ri+1>=run.rounds.length){finish();return;}
 const next=run.ri+1;
 const checkpoint=next===Math.ceil(run.rounds.length/2);
 if(run.mode==="random"&&run.minutes>=30&&checkpoint&&!run.chapterDone.has(next)){
  run.chapterDone.add(next);run.chapter=shuffle(checkpoints)[0];
  const serial=transition("chapter");
  say(run.chapter.text).then(()=>{if(valid(serial)&&run.auto)timerFor(3,nextRound);});
  return;
 }
 run.panel=null;run.ri++;run.ci=0;launchRound();
}
function finalResults() {
 const board=scoreList().sort((a,b)=>a.points-b.points);
 const groups=new Map();
 for(const player of board){
  if(!groups.has(player.points))groups.set(player.points,[]);
  groups.get(player.points).push(player);
 }
 const lines=[hostLine("finish")];
 for(const [points,group] of groups){
  const rank=board.filter(player=>player.points>points).length+1;
  const names=group.map(player=>player.name).join(" and ");
  const score=`${points} ${points===1?"point":"points"}`;
  if(rank===1&&group.length>1)lines.push(`Joint first, ${names}, with ${score} each. One crown, several heads. We’ll work on that.`);
  else if(rank===1)lines.push(`And in first place, ${names}, with ${score}! Take a bow. A seated one will do.`);
  else lines.push(`${group.length>1?"Tied for":"In"} ${["","first","second","third","fourth","fifth","sixth","seventh","eighth"][rank]} place, ${names}, with ${score}${group.length>1?" each":""}.`);
 }
 lines.push(hostLine("goodbye"));
 return lines;
}
async function finish(exitAfterResults=false) {
 run.panel=null;run.finalReading=true;run.exitAfterResults=exitAfterResults===true;
 run.finalLines=finalResults();
 const serial=transition("final");
 await hold(playSound("theme"));
 if(!await narrate(serial,...run.finalLines))return;
 run.finalReading=false;paint();
 if(run.exitAfterResults)goHome();
}
function stopRecognition() {
 clearTimeout(recognitionTimer);recognitionTimer=null;
 recognitionListening=false;updateListeningIndicator();
 if(!recognition)return;
 const active=recognition;recognition=null;active.onend=null;active.onerror=null;active.onresult=null;active.onstart=null;
 try{active.abort();}catch{}
}
function voiceMessage(text) {
 if(!run)return;
 run.voiceStatus=text;
 if($("voiceStatus"))$("voiceStatus").textContent=text;
 announce(text);
}
function updateListeningIndicator(){const el=$("playMicStatus");if(el)el.textContent=run?.paused?'Paused · tap play when you’re ready.':recognitionListening?'Listening · you can say pause.':'';}
function spokenScore(transcript,names,singleWinner,alternatives=[]) {return ScenicSpeech.match(transcript,names,singleWinner,alternatives,namePronunciations);}
function startListening(onResult,onFailure) {
 stopRecognition();
 let active;
 try{active=new Recognition();}catch{onFailure("unavailable");return;}
 recognition=active;active.lang="en-GB";active.interimResults=false;active.maxAlternatives=5;
 try{if('phrases' in active&&window.SpeechRecognitionPhrase)active.phrases=[...(run?.names||players),'pause','repeat','next question','skip spotter','skip this target'].map(name=>new SpeechRecognitionPhrase(name,8));}catch{}
 const finish=(callback,value,alternatives=[])=>{
  if(recognition!==active)return;
  stopRecognition();callback(value,alternatives);
 };
 active.onstart=()=>{if(recognition!==active)return;recognitionListening=true;micPermissionReady=true;updateListeningIndicator();clearTimeout(recognitionTimer);recognitionTimer=setTimeout(()=>finish(onFailure,'silence'),8500);};
 active.onresult=event=>{const result=event.results[event.resultIndex],alternatives=Array.from(result||[]).map(item=>item.transcript).filter(Boolean);finish(onResult,alternatives[0]||'',alternatives.slice(1));};
 active.onerror=event=>{lastSpeechError=event.error;finish(onFailure,({'not-allowed':'denied','service-not-allowed':'service','network':'network','audio-capture':'capture','no-speech':'silence','aborted':'silence'})[event.error]||'unavailable');};
 active.onend=()=>finish(onFailure,"silence");
 recognitionTimer=setTimeout(()=>finish(onFailure,"unavailable"),15000);
 try{active.start();}catch{finish(onFailure,"unavailable");}
}
function turnVerdict(transcript) {
 const words=cleanName(transcript);
 if(/^(yes|yeah|yep|yup|yes they did|yes she did|yes he did|they did|she did|he did|got all three|correct|they got it right|she got it right|he got it right)$/.test(words))return [turnPlayer()];
 if(/^(no|nope|not quite|no they didn t|no she didn t|no he didn t|they didn t|she didn t|he didn t|incorrect|wrong)$/.test(words))return [];
 return null;
}
async function requestRecognition(retry=false) {
 if(!run||run.phase!=="score"||run.scoreReading)return;
 if(!voiceScoringEnabled())return;
 const playerTurn=isPlayerTurn(), match=isMatch(), serial=run.serial;
 stopRecognition();
 if(audioEnabled){unlockAudio();await hold(playSound("beep"));}
 if(!valid(serial)||recognition)return;
 voiceMessage(playerTurn?"Listening for yes or no…":match?"Listening for all the matching names…":"Listening for a player’s name…");
 const failed=async reason=>{
  if(!valid(serial))return;
  if(retry&&["silence","unclear"].includes(reason)&&(!run.deadline||run.deadline-Date.now()>5000)){
   await say(playerTurn?"I didn’t catch that. Say yes or no.":match?"One person, say everyone who matched, or say nobody.":"I didn’t catch that. Say a name or say skip.");
   if(valid(serial)&&!recognition)requestRecognition();
   return;
  }
  if(!['silence','unclear'].includes(reason))run.voiceBlocked=true;
  const message=playerTurn?"Tap Yes or No to score this turn.":match?"Select everyone who matched, or choose No matches.":"Tap the winner’s name or skip.";
  offerTapScoring((['silence','unclear'].includes(reason)?'':ScenicSpeech.errorMessage(reason)+' ')+message);
 };
 startListening((transcript,alternatives)=>{
  if(!valid(serial))return;
  const command=playCommand(transcript);
  if(command==='pause'){pause();return;}
  if(command==='skipSpot'){skipSpot();if(valid(serial))requestRecognition();return;}
  if(command==="repeat"){askScore();return;}
  if(["skip","next","round"].includes(command)){award([]);return;}
  const names=match?transcript.replace(/,\s*(?:and\s+)?/gi," and "):transcript;
  const result=playerTurn?turnVerdict(transcript):spokenScore(names,run.names,current().game.id==="tennis"||isPitchGame(),alternatives);
  if(result===null||match&&result.length===1)failed("unclear");
  else {run.voiceBlocked=false;award(result);}
 },failed);
}
function playCommand(transcript) {
 const text=cleanName(transcript).replace(/^(?:hey )?(?:host|scenic route) /,"").replace(/ please$/,"");
 if(/^(pause|pause game|pause the game|have a breather|take a break)$/.test(text))return 'pause';
 if(/^(?:skip (?:the |this |that )?(?:spotter|target)|next (?:spotter|target)|change (?:the |this )?(?:spotter|target))$/.test(text))return 'skipSpot';
 if(/^(again|repeat|repeat that|repeat question|repeat the question|say it again|play it again|play that again|replay)$/.test(text))return "repeat";
 if(/^(next|next question|next challenge)$/.test(text))return "next";
 if(/^(skip|skip it|skip this|skip question|skip this question|skip the question)$/.test(text))return "skip";
 if(/^(skip round|skip this round|skip the round|next round|next game)$/.test(text))return "round";
 return null;
}
function listenForPlayCommand(serial) {
 if(!valid(serial)||!["prompt","answer","spotWatch"].includes(run.phase)||!voiceScoringEnabled()||recognition||run.deadline-Date.now()<650)return;
 const continueListening=()=>setTimeout(()=>listenForPlayCommand(serial),220);
 startListening((transcript,alternatives)=>{
  if(!valid(serial)||!run.deadline)return;
  const winner=canScoreEarly()&&/^(point|points|give a point) to /.test(cleanName(transcript))?spokenScore(transcript,run.names,true,alternatives):null;
  if(winner?.length===1){scorePlayer(winner[0]);return;}
  const command=playCommand(transcript);
  if(command==='pause')pause();
  else if(command==='skipSpot'||run.phase==='spotWatch'&&['skip','next'].includes(command)){skipSpot();continueListening();}
  else if(run.phase==='spotWatch'){if(command==='repeat')replayHost();else continueListening();}
  else if(command==="repeat")replayHost();
  else if(command==="round"||((command==="skip"||command==="next")&&current().game.id==="tennis"))nextRound();
  else if(command==="skip"||command==="next")advanceChallenge();
  else continueListening();
 },reason=>{
  if(!valid(serial))return;
  if(reason!=="silence"){run.voiceBlocked=true;voiceMessage(ScenicSpeech.errorMessage(reason));updateListeningIndicator();}
  else continueListening();
 });
}
async function checkMicrophoneAccess(){
 stopRecognition();cancelAudio();let stream;
 if(!window.isSecureContext){$("micHint").textContent=ScenicSpeech.errorMessage('insecure');return;}
 if(!navigator.mediaDevices?.getUserMedia){$("micHint").textContent='This browser cannot request microphone access. Open the game directly in Safari.';return;}
 $("micHint").textContent='Allow microphone access when Safari asks.';
 try{stream=await navigator.mediaDevices.getUserMedia({audio:true});micPermissionReady=true;$("micHint").textContent='Microphone access allowed. Press Test a name to check voice recognition.';}
 catch(error){$("micHint").textContent=ScenicSpeech.errorMessage(error.name==='NotAllowedError'?'denied':'capture');}
 finally{stream?.getTracks().forEach(track=>track.stop());}
}
function testMicrophone() {
 if(!Recognition){$("micHint").textContent=ScenicSpeech.errorMessage('unsupported');return;}
 cancelAudio();
 const target=$("nameToTest").value;pendingPronunciation=null;$("learnName").hidden=true;
 $("micHint").textContent=`Say ${target||'a player’s name'} after allowing speech recognition.`;
 startListening((transcript,alternatives)=>{
  const result=spokenScore(transcript,players,true,alternatives);
  if(result?.length&&(!target||players[result[0]]===target)){$("micHint").textContent=`Heard “${transcript}” as ${players[result[0]]}. Voice recognition is ready.`;requestVoice=true;$("autoVoice").checked=true;savePrefs();return;}
  $("micHint").textContent=`The microphone heard “${transcript}”. ${target?'If you said '+target+', you can save this pronunciation.':'Choose the name you were testing.'}`;
  if(target&&transcript.trim()){pendingPronunciation={target,transcript:ScenicSpeech.normal(transcript)};$("learnName").textContent='Use this pronunciation for '+target;$("learnName").hidden=false;}
 },reason=>{
  $("micHint").textContent=ScenicSpeech.errorMessage(reason)+(lastSpeechError?' ('+lastSpeechError+')':'');
 });
}
function pause() {
 if(run.paused){
  run.paused=false;paint();
  if(run.deadline&&run.remaining>0){
   timerFor(run.remaining,run.timerCallback);
   if(run.phase==="score"&&voiceScoringEnabled())requestRecognition(true);
   if(run.phase==="spot"&&voiceScoringEnabled())listenForSpotter(run.serial);
   return;
  }
  if(run.phase==='prepare')prepareNameAudio();
  else if(run.phase==="intro")launchRound(run.ri===0);
  else if(run.phase==="prompt"){
   if(isMatch()&&run.matchCount)countMatch();
   else if(run.clues){run.clues--;giveClue();}
   else prompt();
  } else if(run.phase==="answer"){
   if(current().game.id==="tennis")endRally();
   else reveal(run.branch);
  } else if(run.phase==="score")askScore();
  else if(run.phase==="break")afterRound();
  else if(run.phase==="recap")announceRecap();
  else if(run.phase==="spotWatch")watchSpotter();
  else if(run.phase==="spot")checkSpot(run.spotResume);
  else if(run.phase==="spotResult"){
   if(run.auto||run.spotOnly)timerFor(3,continueAfterSpot);
  } else if(run.phase==="roundEnd"||run.phase==="chapter"){
   const serial=run.serial;
   replayHost().then(()=>{if(valid(serial)&&run.auto)timerFor(4,run.phase==="chapter"?nextRound:advanceChallenge);});
  }
 } else {
  run.paused=true;run.serial=++phaseSerial;
  if(run.deadline)run.remaining=Math.max(1,Math.ceil((run.deadline-Date.now())/1000));
  clearInterval(timer);timer=null;stopRecognition();cancelAudio();paint();
 }
}
function goHome() {
 if(run){clearInterval(timer);stopRecognition();try{speech?.resume();}catch{}cancelAudio();run=null;}
 document.body.classList.remove("playing");$("stage").hidden=true;$("setup").hidden=false;window.scrollTo(0,0);showPlan();
}
async function replayHost() {
 if(!run)return;
 const phase=run.phase, c=currentCard();
 if(phase==='prepare'){await prepareNameAudio();return;}
 if(phase==="intro"){launchRound(run.ri===0);return;}
 if(phase==="score"){await askScore();return;}
 if(phase==="spotWatch"){await say("Look out for "+activeSpot()+".");return;}
 if(phase==="spot"){await checkSpot(run.spotResume);return;}
 if(phase==="recap"){await announceRecap();return;}
 const timed=phase==="prompt"||phase==="answer";
 const seconds=timed&&run.deadline?Math.max(2,Math.ceil((run.deadline-Date.now())/1000)):null;
 const next=run.timerCallback;
 if(timed){
  clearInterval(timer);timer=null;run.deadline=0;stopRecognition();cancelAudio();
  const serial=run.serial=++phaseSerial;
  if(phase==="prompt"){
   run.promptReading=true;run.voiceStatus="";run.matchCount="";paint();
   const question=run.clues?c.clues[run.clues-1]:playerPrompt(c.q);
   if(!await narrate(serial,spotAnnouncement(),question))return;
   if(c.sound){playPromptClips(serial);return;}
   if(!await promptReady(serial))return;
   if(seconds&&next){timerFor(seconds,next);return;}
   if(current().game.id==="tennis"){timerFor(16+Math.floor(Math.random()*16),endRally);return;}
   timerFor(challengeSeconds(),()=>c.clues&&run.clues<c.clues.length?giveClue():timeReached(c));
  } else reveal(run.branch);
  return;
 }
 // Spoken recaps and breaks own their timers; leave the original transition in charge.
 const lines={spotResult:run.spotResult?"New target. Spot "+activeSpot()+".":"",chapter:run.chapter?.text,break:"Time for a breather.",roundEnd:run.lastResultSpeech};
 if(lines[phase])await say(lines[phase]);
 else if(phase==="final")await narrate(run.serial,...run.finalLines);
}
const jump = id => {const el=$(id);el.scrollIntoView({block:"start"});el.focus({preventScroll:true});};
$("home").addEventListener("click",goHome);
$("navPlan").addEventListener("click",()=>{goHome();jump("planner");});
$("navGames").addEventListener("click",()=>{goHome();mode="playlist";showPlan();jump("gamePanel");});
$("audio").addEventListener("click",()=>{
 audioEnabled=!audioEnabled;
 if(audioEnabled){
  failedVoice="";updateHostStatus(false);unlockHost();
  if(run&&!run.paused)replayHost();
 } else {
  cancelAudio();stopRecognition();
  if(run?.phase==="prompt"&&!run.deadline&&!run.paused)replayHost();
  if(run?.phase==="score"&&!run.paused&&!run.scoreReading)offerTapScoring(isPlayerTurn()?"Tap Yes or No.":"Tap a name or skip this point.");
 }
 $("audioLabel").textContent=audioEnabled?"Audio on":"Audio off";
 $("audio").setAttribute("aria-pressed",audioEnabled);savePrefs();
});
$("hostVoice").addEventListener("change",()=>{hostVoice=$("hostVoice").value;failedVoice="";updateHostStatus(false);savePrefs();});
const hostNames={fwBvoY941Q2wcOnBTlbP:"Amelia",'7CScCch223calySR0pXy':"Ralph",'0lp4RIz96WD1RUtvEu3Q':"Grandfather Joe"};
$("recordedHost").innerHTML=Object.values(hostPacks).sort((a,b)=>a.voice.id===window.SCENIC_HOST_AUDIO.defaultVoiceId?-1:b.voice.id===window.SCENIC_HOST_AUDIO.defaultVoiceId?1:a.voice.name.localeCompare(b.voice.name)).map(pack=>`<option value="${escapeHtml(pack.voice.id)}">${escapeHtml(hostNames[pack.voice.id]||pack.voice.name)}</option>`).join("")||'<option value="">Device voice</option>';
$("recordedHost").value=recordedHost;
$("recordedHost").disabled=Boolean(testingHost);
$("hostChoiceHint").textContent=testingHost?`${hostNames[testingHost]||"Your selected host"} is our test host while we settle the games, scripts and soundtrack.`:"Amelia, Ralph or Grandfather Joe. Hear your choice with Meet the host.";
$("recordedHost").addEventListener("change",()=>{cancelAudio();recordedHost=$("recordedHost").value;applyRecordedHost(recordedHost);failedVoice="";updateHostStatus(false);updateVoiceChoices();savePrefs();});
$("musicLevel").value=String(Math.round(musicLevel*100));
$("musicLevel").addEventListener("input",event=>{musicLevel=Number(event.target.value)/100;ScenicSoundtrack.setLevel(musicLevel);savePrefs();});
speech?.addEventListener?.("voiceschanged",updateVoiceChoices);
updateVoiceChoices();
$("voicePreview").addEventListener("click",()=>{cancelAudio();unlockHost();failedVoice="";updateHostStatus(false);say(hostLine("preview"),{force:true});});
$("journeyMinutes").addEventListener("input",updateTripSummary);
$("modes").addEventListener("click",e=>{
 const button=e.target.closest("[data-mode]");if(!button)return;
 mode=button.dataset.mode;
 if(mode==="single")selected=selected.slice(0,1);
 if(mode==="random"){selected=[];longerGames.clear();}
 showPlan();
});
$("games").addEventListener("click",e=>{
 const button=e.target.closest("[data-game]");if(!button)return;
 const id=button.dataset.game;
 if(mode==="random")mode="playlist";
 if(mode==="single")selected=[id];
 else if(selected.includes(id)){
  if(!DECK.get(id).parallel&&!longerGames.has(id))longerGames.add(id);
  else{selected=selected.filter(g=>g!==id);longerGames.delete(id);}
 }else{selected.push(id);longerGames.delete(id);}
 showPlan();
 $("games").querySelector(`[data-game="${id}"]`)?.focus({preventScroll:true});
});
$("playerForm").addEventListener("submit",e=>{
 e.preventDefault();
 const name=$("playerName").value.trim();
 if(!cleanName(name)){$("playerError").textContent="Enter a name with a letter or number.";return;}
 if(players.some((p,i)=>i!==editingPlayerIndex&&cleanName(p)===cleanName(name))){$("playerError").textContent="That player is already in the car.";return;}
 if(editingPlayerIndex===null&&players.length>=8){$("playerError").textContent="The car seats eight players.";return;}
 const value=$("playerAge").value;
 const age=parseAge(value);
 if(value&&age===undefined){$("playerError").textContent="Enter a whole-number age from 0 to 120.";return;}
 if(editingPlayerIndex===null)players.push(name);
 else {playerAges.delete(cleanName(players[editingPlayerIndex]));players[editingPlayerIndex]=name;}
 if(age!==undefined)playerAges.set(cleanName(name),age);else playerAges.delete(cleanName(name));
 showPlayers();closePlayerEditor();
});
$("addPlayer").addEventListener('click',()=>openPlayerEditor());
$("cancelPlayer").addEventListener('click',closePlayerEditor);
$("playerForm").addEventListener('keydown',event=>{if(event.key==='Escape'){event.preventDefault();closePlayerEditor();}});
$("removePlayer").addEventListener('click',()=>{
 if(editingPlayerIndex===null)return;
 const [name]=players.splice(editingPlayerIndex,1);if(name!==undefined)playerAges.delete(cleanName(name));
 showPlayers();closePlayerEditor();
});
$("players").addEventListener("click",e=>{
 if(e.target.closest("[data-add-seat]")){openPlayerEditor();return;}
 const button=e.target.closest('[data-edit-player]');if(button)openPlayerEditor(Number(button.dataset.editPlayer));
});
$("autoVoice").checked=Boolean(Recognition&&requestVoice);
$("autoVoice").disabled=!Recognition;
$("testMic").disabled=!Recognition;
$("micHint").textContent=Recognition?"Check microphone access, then test a player’s name before setting off.":ScenicSpeech.errorMessage('unsupported');
$("allowMic").addEventListener('click',checkMicrophoneAccess);
$("testMic").addEventListener("click",testMicrophone);
$("learnName").addEventListener('click',()=>{
 if(!pendingPronunciation)return;const {target,transcript}=pendingPronunciation;
 if(playCommand(transcript)||/^(yes|no|skip|nobody|everyone|all of us)$/.test(transcript)){$("micHint").textContent='That is a game command. Please try the name again.';return;}
 if(ScenicSpeech.matchOne(transcript,players.filter(n=>n!==target),false,namePronunciations)!==null){$("micHint").textContent='That pronunciation already matches another player. Try a distinct nickname.';return;}
 const key=ScenicSpeech.normal(target);namePronunciations[key]=[...new Set([...(namePronunciations[key]||[]),transcript])].slice(-6);localStorage.setItem('scenic-name-pronunciations',JSON.stringify(namePronunciations));$("learnName").hidden=true;$("micHint").textContent='Pronunciation saved for '+target+'. Test it again to check.';
});
$("testMusic").addEventListener('click',()=>{cancelAudio();unlockHost();if(!musicLevel){musicLevel=.35;$("musicLevel").value='35';ScenicSoundtrack.setLevel(musicLevel);savePrefs();}$("musicHint").textContent='Listen for three short beeps, then a longer, higher beep.';ScenicSoundtrack.countdown(audioContext,Date.now()+6000,()=>!run,message=>{$("musicHint").textContent=message;});});
$("autoplay").checked=true;
$("autoVoice").addEventListener("change",()=>{requestVoice=$("autoVoice").checked;savePrefs();if(!requestVoice)stopRecognition();$("micHint").textContent=requestVoice?"Test voice scoring before you set off.":"Manual scoring selected.";});
$("start").addEventListener("click",startShow);
const finishDialog=$("finishDialog");
function requestFinish() {
 if(finishDialog.open)return;
 run.resumeOnCancel=!run.paused;
 if(run.resumeOnCancel)pause();
 finishDialog.showModal();
}
function cancelFinish() {
 finishDialog.close();
 if(run?.resumeOnCancel)pause();
 if(run)$("stage").querySelector('[data-action="end"]')?.focus({preventScroll:true});
}
$("keepPlaying").addEventListener("click",cancelFinish);
finishDialog.addEventListener("cancel",event=>{event.preventDefault();cancelFinish();});
$("finishAndExit").addEventListener("click",()=>{
 finishDialog.close();
 if(run)finish(true);
});
$("stage").addEventListener("click",e=>{
 const a=e.target.closest("[data-action]")?.dataset.action;if(!a||!run)return;
 if(a==="pause"){run.panel=null;if(run.paused&&audioEnabled)unlockHost();pause();return;}
 const panel={scores:"scores",toggleSpot:"spot",tools:"tools",closePanel:null};
 if(Object.hasOwn(panel,a)){
  run.panel=run.panel===panel[a]?null:panel[a];paint();
  if(run.panel)$("stage").querySelector("[data-action=closePanel]")?.focus({preventScroll:true});
  return;
 }
 if(a==="toggleAudio"){run.panel=null;$("audio").click();paint();return;}
 if(a==='retryVoice'){run.panel=null;run.voiceBlocked=false;requestVoice=true;$("autoVoice").checked=true;savePrefs();if(run.phase==='score')askScore();else if(run.phase==='spot')checkSpot(run.spotResume);else listenForPlayCommand(run.serial);paint();return;}
 if(a==="retryAudio"){
  failedVoice="";updateHostStatus(false);unlockHost();
  if(!run.paused)replayHost();
  return;
 }
 if(!run.paused&&run.panel&&["repeat","skipRound"].includes(a)){run.panel=null;paint();}
 if(a==="end"){requestFinish();return;}
 if(run.paused)return;
 if(/^point[0-7]$/.test(a)){scorePlayer(Number(a.slice(5)));return;}
 if(/^missed[0-7]$/.test(a)){scoreMissedPoint(Number(a.slice(6)));return;}
 if(/^found[0-7]$/.test(a)){awardSpot(Number(a.slice(5)));return;}
 if(/^matchPick[0-7]$/.test(a)){toggleMatchPick(Number(a.slice(9)));return;}
 const actions={
  begin:prompt, repeat:replayHost, reveal:()=>current().game.id==="tennis"?endRally():reveal(), advance:advanceChallenge,
  turnYes:()=>{if(isPlayerTurn())award([turnPlayer()]);},turnNo:()=>{if(isPlayerTurn())award([]);},
  matchDone:()=>{if(run.matchPicks.size>=2)award([...run.matchPicks]);},skipPoint:()=>award([]),
  continueRecap:continueAfterRecap,spotNo:continueAfterSpot,spotContinue:continueAfterSpot,skipSpot,
  clue:giveClue,
  nextRound,chapterNext:nextRound,skipRound:nextRound,undo:undoPoint,restart:startShow,home:goHome
 };
 actions[a]?.();
});
$("audioLabel").textContent=audioEnabled?"Audio on":"Audio off";
$("audio").setAttribute("aria-pressed",audioEnabled);
showPlayers();
$("clipCredits").innerHTML=Object.values(RECORDINGS).map(clip=>{
 const license=clip.license==="pd"?'<span>Public domain</span>':clip.license==="cc0"?'<a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0</a>':`<a href="https://creativecommons.org/licenses/by-sa/${clip.license}/">CC BY-SA ${clip.license}</a>`;
 return `<li><a href="${clip.source}">${escapeHtml(clip.title)}</a> · ${escapeHtml(clip.author)} · ${license} · Played as a short excerpt.</li>`;
}).join("");
if("serviceWorker" in navigator&&location.protocol!=="file:")navigator.serviceWorker.register("./sw.js").catch(()=>{});
