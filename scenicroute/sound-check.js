"use strict";
(()=>{
 const names={bell:'Bicycle bell',train:'Train horn',knock:'Door knock',phone:'Telephone',tick:'Ticking clock',trumpet:'Trumpet',flute:'Flute',drums:'Drums',owl:'Owl',frog:'Frog',dog:'Dog',cat:'Cat',cow:'Cow',sheep:'Sheep',horse:'Horse'};
 const revised=new Set(['bell','train','knock','phone','owl','dog','cat','cow','sheep','horse']);
 const clips=document.getElementById('clips');
 for(const [id,clip] of Object.entries(RECORDINGS)){
  const card=document.createElement('div');card.className='clip';
  card.dataset.group=clip.group||(['owl','frog','dog','cat','cow','sheep','horse'].includes(id)?'animal':['trumpet','flute','drums'].includes(id)?'instrument':'everyday');
  card.dataset.difficulty=clip.difficulty||'friendly';
  const title=document.createElement('h3');title.textContent=clip.label||names[id]||id;
  const tag=document.createElement('span');tag.className='tag';tag.textContent=clip.candidate?`${clip.difficulty.toUpperCase()} · NEW CANDIDATE`:revised.has(id)?'REPLACEMENT RECORDING':'CURRENT GAME';
  const audio=document.createElement('audio');audio.controls=true;audio.preload='none';audio.src=clip.url;audio.setAttribute('aria-label',title.textContent);
  audio.addEventListener('play',()=>{stopTimer();stopOthers(audio);});card.append(title,tag,audio);
  if(clip.candidate&&clip.hint){const hint=document.createElement('p');hint.className='credit';hint.textContent='Suggested clue: '+clip.hint;card.append(hint);}
  clips.append(card);
 }
 function filterSounds(){let count=0;for(const card of clips.children){card.hidden=!!((document.getElementById('soundGroup').value&&card.dataset.group!==document.getElementById('soundGroup').value)||(document.getElementById('soundDifficulty').value&&card.dataset.difficulty!==document.getElementById('soundDifficulty').value));if(!card.hidden)count++;else card.querySelector('audio')?.pause();}document.getElementById('soundCount').textContent=count+' sounds';}
 document.getElementById('soundGroup').addEventListener('change',filterSounds);document.getElementById('soundDifficulty').addEventListener('change',filterSounds);filterSounds();
 for(const target of ScenicSpotterArt.targets()){
  const card=document.createElement('div');card.className='object';card.innerHTML=ScenicSpotterArt.render(target);
  const label=document.createElement('span');label.textContent=target;card.append(label);document.getElementById('objects').append(card);
 }
 const clock=document.getElementById('clock'),progress=document.getElementById('progress'),status=document.getElementById('themeStatus');
 let context,interval,serial=0;
 const themeTrack=document.getElementById('themeTrack'),fullTheme=document.getElementById('fullTheme');
 themeTrack.innerHTML=ScenicSoundtrack.tracks.map(track=>`<option value="${track.id}">${track.label}</option>`).join('');
 ScenicSoundtrack.setTrack(themeTrack.value);fullTheme.volume=.35;
 themeTrack.addEventListener('change',()=>{stopTimer();stopOthers();ScenicSoundtrack.setTrack(themeTrack.value);fullTheme.src=ScenicSoundtrack.url;status.textContent='Press a timer button to hear this track with the finishing cue.';});
 function stopOthers(except){document.querySelectorAll('audio').forEach(audio=>{if(audio!==except)audio.pause();});}
 function stopTimer(){serial++;clearInterval(interval);ScenicSoundtrack.stop();document.querySelectorAll('[data-seconds]').forEach(b=>b.setAttribute('aria-pressed','false'));clock.textContent='Ready';progress.value=0;}
 document.getElementById('fullTheme').addEventListener('play',event=>{stopTimer();stopOthers(event.target);});
 document.getElementById('stopTheme').addEventListener('click',()=>{stopTimer();stopOthers();status.textContent='Stopped.';});
 document.querySelectorAll('[data-seconds]').forEach(button=>button.addEventListener('click',async()=>{
  stopTimer();stopOthers();const current=serial;
  ScenicSoundtrack.arm();
  const buffer=await ScenicSoundtrack.preload();
  if(current!==serial)return;if(!buffer){status.textContent='The tune could not load. Refresh and try again.';return;}
  const seconds=Number(button.dataset.seconds),deadline=Date.now()+seconds*1000;progress.max=seconds;
  button.setAttribute('aria-pressed','true');ScenicSoundtrack.setLevel(.35);ScenicSoundtrack.countdown(context,deadline,()=>current===serial);
  status.textContent='Listen for the shared ending.';
  const update=()=>{const left=Math.max(0,(deadline-Date.now())/1000);clock.textContent=Math.ceil(left)+'s';progress.value=left;if(!left){clearInterval(interval);status.textContent='Time’s up.';button.setAttribute('aria-pressed','false');}};
  interval=setInterval(update,50);update();
 }));
})();
