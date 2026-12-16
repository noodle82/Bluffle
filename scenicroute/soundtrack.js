"use strict";
// Bundled elevator music. Every track shares the same four-beep ending.
window.ScenicSoundtrack=(()=>{
 const tracks=[
  {id:'lobby',label:'Lobby jazz · Lobby Time',url:'./audio/music/elevator-lobby-v4.mp3'},
  {id:'bossa',label:'Bossa lounge · Bossa Antigua',url:'./audio/music/elevator-bossa-v4.mp3'},
  {id:'classic',label:'Classic elevator · Local Forecast',url:'./audio/music/elevator-classic-v4.mp3'}
 ];
 let context,active=[],job,musicLevel=.25,serial=0,lastMusicDeadline=0,musicPlayer,signalPlayer,musicPlaying=false,primed=false,lastError='',trackIndex=0,lastGameTrack=-1;
 const currentUrl=()=>tracks[trackIndex].url;
 function players(){if(!musicPlayer){musicPlayer=new Audio(currentUrl());musicPlayer.preload='auto';signalPlayer=new Audio('./audio/ui/listen.wav');signalPlayer.preload='auto';}return musicPlayer;}
 function setTrack(id){stop();trackIndex=Math.max(0,tracks.findIndex(track=>track.id===id));if(musicPlayer){musicPlayer.src=currentUrl();musicPlayer.load();}}
 function nextTrack(){const choices=tracks.map((_,index)=>index).filter(index=>index!==lastGameTrack);trackIndex=choices[Math.floor(Math.random()*choices.length)];lastGameTrack=trackIndex;stop();if(musicPlayer){musicPlayer.src=currentUrl();musicPlayer.load();}return tracks[trackIndex].id;}
 function preload(){players();return Promise.resolve({duration:30});}
 function arm(){
  players();if(primed||musicPlaying)return;
  // Use the same media-element path as Joe, including on an iPhone in silent mode.
  for(const player of [musicPlayer,signalPlayer]){player.muted=true;try{player.play().then(()=>{primed=true;if(player!==musicPlayer||!musicPlaying){player.pause();try{player.currentTime=0;}catch{}}player.muted=false;}).catch(()=>{player.muted=false;});}catch{player.muted=false;}}
 }
 function signal(){players();signalPlayer.muted=false;signalPlayer.volume=.65;try{signalPlayer.currentTime=0;signalPlayer.play().catch(()=>{});}catch{}return 240;}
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
 function stop(){serial++;clearTimeout(job);job=null;musicPlaying=false;musicPlayer?.pause();signalPlayer?.pause();for(const item of active){try{item.oscillator.stop();item.overtone.stop();}catch{}}active=[];}
 function ending(ctx){if(Math.abs(Date.now()-lastMusicDeadline)<350)return 150;context=ctx;if(!context)return 0;note(context.currentTime+.015,554.365,.38,.035);return 430;}
 function theme(ctx){context=ctx;const now=context.currentTime+.02;[0,2,3,5].forEach((n,i)=>note(now+i*.16,phrase[n],.42,.045));return 950;}
 function countdown(ctx,deadline,isValid,onIssue=()=>{}){
  stop();context=ctx;
  const current=serial,player=players();lastError='';
  job=setTimeout(()=>{
   if(current!==serial||!isValid()||!musicLevel)return;
   const remaining=(deadline-Date.now())/1000;
   if(remaining<=.08)return;
   const failed=()=>{if(current!==serial)return;lastError='Music could not start. Tap Test music in setup to enable playback.';onIssue(lastError);};
   const align=()=>{if(current!==serial||!isValid())return;const end=Math.min(30,Number.isFinite(player.duration)?player.duration:30),target=Math.max(0,end-(deadline-Date.now())/1000);if(Math.abs(player.currentTime-target)>.15)try{player.currentTime=target;}catch{}};
   const begin=()=>{
    if(current!==serial||!isValid())return;
    align();player.muted=false;player.volume=musicLevel;musicPlaying=true;
    player.onplaying=()=>{if(current===serial){align();lastMusicDeadline=deadline;lastError='';}};
    player.onerror=failed;
    player.play().catch(failed);
   };
   if(player.readyState>=1)begin();else{player.addEventListener('loadedmetadata',begin,{once:true});player.load();}
  },Math.max(0,deadline-Date.now()-30000));
 }
 function setLevel(value){const next=Number(value);musicLevel=Number.isFinite(next)?Math.max(0,Math.min(1,next)):.25;if(musicPlayer)musicPlayer.volume=musicLevel;if(!musicLevel)stop();}
 return {stop,ending,theme,countdown,setLevel,setTrack,nextTrack,tracks,preload,arm,signal,get url(){return currentUrl();},status:()=>({level:musicLevel,track:tracks[trackIndex].id,error:lastError,playing:musicPlaying&&!musicPlayer?.paused})};
})();
