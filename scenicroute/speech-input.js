"use strict";
globalThis.ScenicSpeech=(()=>{
 const normal=value=>String(value||'').normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
 function phonetic(value){const s=normal(value).replace(/\s/g,'').replace(/ph/g,'f').replace(/ck|qu/g,'k');if(!s)return '';const groups={b:1,f:1,p:1,v:1,c:2,g:2,j:2,k:2,q:2,s:2,x:2,z:2,d:3,t:3,l:4,m:5,n:5,r:6};let result='',previous='';for(const char of s){const code=groups[char]||'0';if(code!=='0'&&code!==previous)result+=code;previous=code;}return result||s;}
 function distance(a,b){const row=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){let previous=row[0];row[0]=i;for(let j=1;j<=b.length;j++){const old=row[j];row[j]=Math.min(row[j]+1,row[j-1]+1,previous+(a[i-1]===b[j-1]?0:1));previous=old;}}return row[b.length];}
 function choice(text){return normal(text).replace(/^(?:(?:i think|i reckon|it was|it is|the winner is|the winner was|winner is|point to|points to|point for|give a point to|give points to) )+/,'').replace(/ (?:won|got it|got the point)(?: please)?$| please$/,'');}
 function matchOne(text,names,allowNear=true,aliases={}){
  const value=choice(text),tokens=names.map(normal),exact=tokens.map((name,index)=>({index,name})).filter(i=>i.name===value);if(exact.length)return exact.length===1?exact[0].index:null;
  const alternatives=tokens.map((name,index)=>({index,match:Array.isArray(aliases[name])&&aliases[name].includes(value)})).filter(i=>i.match);if(alternatives.length===1)return alternatives[0].index;if(alternatives.length>1)return null;
  if(!allowNear)return null;
  const similar=tokens.map((name,index)=>({index,name})).filter(i=>value.replace(/\s/g,'').length>=3&&phonetic(value)===phonetic(i.name));
  if(similar.length===1)return similar[0].index;if(similar.length>1)return null;
  if(value.length<4||value.includes(' '))return null;
  const near=tokens.map((name,index)=>({index,name})).filter(i=>i.name.length>=4&&!i.name.includes(' ')&&distance(value,i.name)===1);
  return near.length===1?near[0].index:null;
 }
 function match(transcript,names,singleWinner=false,alternatives=[],aliases={}){
  const spoken=normal(transcript);
  if(/^(skip( (this|the) (round|point))?|no points?|nobody|no one)$/.test(spoken))return [];
  if(!singleWinner&&/^(point each|everyone|all of us)$/.test(spoken))return names.map((_,i)=>i);
  const parse=(value,near)=>{const name=matchOne(value,names,near,aliases);if(name!==null)return [name];if(!singleWinner&&choice(value).includes(' and ')){const indices=choice(value).split(' and ').map(n=>matchOne(n,names,near,aliases));if(indices.every(i=>i!==null))return [...new Set(indices)];}return null;};
  const exact=parse(transcript,false);if(exact)return exact;
  const found=alternatives.map(value=>parse(value,false)).filter(Boolean),unique=new Map(found.map(value=>[value.join(','),value]));
  if(unique.size===1)return [...unique.values()][0];if(unique.size>1)return null;
  return parse(transcript,true);
 }
 function errorMessage(reason){
  if(reason==='service'&&/iPhone|iPad|iPod/.test(globalThis.navigator?.userAgent||''))return 'Microphone access and Siri speech recognition are separate. Check that Siri is enabled in iPhone Settings, then test the name again.';
  return ({denied:'Microphone access was denied. Allow microphone access for this site, then try again.',service:'This browser has blocked its speech recognition service. Check its voice permissions, or open the game directly in a supported browser.',network:'The speech service could not connect. Check your internet connection and try again.',capture:'No microphone audio is available. Check the selected microphone and close other apps using it.',insecure:'Microphone access needs HTTPS or localhost. Open the hosted game using its secure address.',unsupported:'This browser does not provide voice recognition. Open the game directly in Safari or Chrome.',silence:'No speech was heard. Try again after the listening cue.',unavailable:'Voice recognition could not start. Test microphone access and name recognition separately.'})[reason]||'Voice recognition could not complete. Please try again.';
 }
 return {normal,match,matchOne,phonetic,errorMessage};
})();
