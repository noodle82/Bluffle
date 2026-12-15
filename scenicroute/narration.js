"use strict";
window.ScenicNarration=(()=>{
 let player,cancelPending,token=0;
 const normal=text=>String(text).normalize('NFKC').toLocaleLowerCase('en-GB').replace(/[’‘]/g,"'").replace(/[^\p{L}\p{N}']+/gu,' ').trim();
 const assets=()=>window.SCENIC_HOST_AUDIO?.assets||{};
 function arm(){
  if(player)return;
  player=new Audio('./silence.wav');player.preload='auto';player.play().catch(()=>{});
 }
 function cancel(){token++;cancelPending?.();player?.pause();}
 function play(url){
  arm();
  return new Promise(resolve=>{
   let done=false,startup=setTimeout(()=>finish(false),5000),guard;
   const finish=ok=>{if(done)return;done=true;clearTimeout(startup);clearTimeout(guard);player.removeEventListener('ended',ended);player.removeEventListener('error',failed);player.removeEventListener('playing',started);if(cancelPending===canceled)cancelPending=null;player.pause();resolve(ok);};
   const ended=()=>finish(true),failed=()=>finish(false),canceled=()=>finish(false);
   const started=()=>{clearTimeout(startup);guard=setTimeout(failed,90000);};
   cancelPending=canceled;player.addEventListener('ended',ended,{once:true});player.addEventListener('error',failed,{once:true});player.addEventListener('playing',started,{once:true});
   player.src=url;player.play().catch(failed);
  });
 }
 function parts(text){
  const words=normal(text).split(' ').filter(Boolean),catalogue=assets(),result=[];
  if(!words.length)return result;
  const exact=catalogue[words.join(' ')];if(exact)return [{text,url:exact}];
  // Longest recorded phrase first. Unrecorded names stay in a single device-voice fragment.
  const lengths=[...new Set(Object.keys(catalogue).map(key=>key.split(' ').length))].sort((a,b)=>b-a);
  let pending=[];
  const flush=()=>{if(pending.length){result.push({text:pending.join(' ')});pending=[];}};
  for(let i=0;i<words.length;){
   const length=lengths.find(n=>i+n<=words.length&&catalogue[words.slice(i,i+n).join(' ')]);
   if(length){flush();const key=words.slice(i,i+length).join(' ');result.push({text:key,url:catalogue[key]});i+=length;}
   else pending.push(words[i++]);
  }
  flush();return result;
 }
 async function speak(text,fallback){
  const current=++token;
  cancelPending?.();
  // With no generated pack, preserve the browser voice's natural sentence delivery.
  if(!Object.keys(assets()).length)return fallback(text);
  const segments=parts(text);
  if(!segments.some(part=>part.url))return fallback(text);
  for(const part of segments){
   if(current!==token)return false;
   if(part.url&&await play(part.url))continue;
   if(current!==token)return false;
   if(!await fallback(part.text))return false;
  }
  return current===token;
 }
 return {arm,cancel,speak,parts,normal,ready:()=>Object.keys(assets()).length>0};
})();
