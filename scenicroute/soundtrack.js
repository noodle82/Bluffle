"use strict";
// Bundled original thinking theme. Short rounds keep the same closing cadence.
window.ScenicSoundtrack=(()=>{
 let context,active=[],job,musicLevel=.7,musicSource,musicGain,serial=0,lastMusicDeadline=0;
 const url='./audio/music/thinking-theme.mp3',buffers=new WeakMap();
 function preload(ctx){
  if(!ctx?.decodeAudioData)return Promise.resolve(null);
  if(!buffers.has(ctx))buffers.set(ctx,fetch(url).then(response=>{if(!response.ok)throw Error('Music unavailable');return response.arrayBuffer();}).then(bytes=>ctx.decodeAudioData(bytes)).catch(()=>{buffers.delete(ctx);return null;}));
  return buffers.get(ctx);
 }
 const phrase=[293.665,369.994,440,329.628,369.994,293.665,246.942,293.665];
 function note(at,frequency,duration,level=.035){
  if(!context||musicLevel===0)return;
  const oscillator=context.createOscillator(),gain=context.createGain(),overtone=context.createOscillator(),colour=context.createGain();
  oscillator.type='sine';oscillator.frequency.value=frequency;
  overtone.type='sine';overtone.frequency.value=frequency*2;
  gain.gain.setValueAtTime(.0001,at);gain.gain.exponentialRampToValueAtTime(level*musicLevel,at+.018);gain.gain.exponentialRampToValueAtTime(.0001,at+duration);
  colour.gain.value=.16;oscillator.connect(gain);overtone.connect(colour).connect(gain);gain.connect(context.destination);
  oscillator.start(at);overtone.start(at);oscillator.stop(at+duration+.02);overtone.stop(at+duration+.02);
  const source={oscillator,overtone,gain,colour};active.push(source);
  oscillator.onended=()=>{active=active.filter(item=>item!==source);oscillator.disconnect();overtone.disconnect();gain.disconnect();colour.disconnect();};
 }
 function stop(){serial++;clearTimeout(job);job=null;try{musicSource?.stop();}catch{}musicSource=null;musicGain?.disconnect();musicGain=null;for(const item of active){try{item.oscillator.stop();item.overtone.stop();}catch{}}active=[];}
 function ending(ctx){if(Math.abs(Date.now()-lastMusicDeadline)<350)return 150;context=ctx;const now=context.currentTime+.015;note(now,293.665,.45,.055);note(now,369.994,.45,.025);note(now,440,.45,.02);return 500;}
 function theme(ctx){context=ctx;const now=context.currentTime+.02;[0,2,3,5].forEach((n,i)=>note(now+i*.16,phrase[n],.42,.045));return 950;}
 function countdown(ctx,deadline,isValid){
  stop();context=ctx;
  const current=serial;
  // Decode during the host's introduction, then align the recording's end to zero.
  // For 10/15-second questions we enter later in the same tune, without speeding it up.
  const ready=preload(ctx);
  job=setTimeout(async()=>{
   const buffer=await ready;
   if(!buffer||current!==serial||!isValid()||!musicLevel)return;
   const remaining=(deadline-Date.now())/1000;
   if(remaining<=.08)return;
   const end=Math.min(30,buffer.duration),duration=Math.min(end,remaining),offset=end-duration;
   const source=ctx.createBufferSource(),gain=ctx.createGain(),now=ctx.currentTime;
   source.buffer=buffer;gain.gain.setValueAtTime(0,now);gain.gain.linearRampToValueAtTime(musicLevel,now+.08);
   source.connect(gain).connect(ctx.destination);musicSource=source;musicGain=gain;lastMusicDeadline=deadline;
   source.onended=()=>{source.disconnect();gain.disconnect();if(musicSource===source){musicSource=null;musicGain=null;}};
   source.start(now,offset,duration);
  },Math.max(0,deadline-Date.now()-30000));
 }
 function setLevel(value){const next=Number(value);musicLevel=Number.isFinite(next)?Math.max(0,Math.min(1,next)):.7;if(!musicLevel)stop();else if(musicGain&&context)musicGain.gain.setTargetAtTime(musicLevel,context.currentTime,.04);}
 return {stop,ending,theme,countdown,setLevel,preload,url};
})();
