'use strict';
(()=>{
 const range=document.getElementById('journey-time'),value=document.getElementById('journey-value'),mix=document.getElementById('journey-mix');
 const journeys=[
  [['noise','Guess the Sound'],['animal','Guess the Animal'],['trivia','Trivia'],['spotter','Spotter Challenge']],
  [['noise','Guess the Sound'],['trivia','Trivia'],['story','Pass the Story'],['spotter','Spotter Challenge']],
  [['wrong','Wrong Answers Only'],['defend','Defend the Ridiculous'],['story','Pass the Story'],['spotter','Spotter Challenge']]
 ];
 range.addEventListener('input',()=>{const minutes=Number(range.value),label=minutes>=60?Math.floor(minutes/60)+' hr'+(minutes%60?' '+minutes%60+' min':'')+(minutes===120?'s':''):minutes+' minutes';value.textContent=label;range.setAttribute('aria-valuetext',label);mix.replaceChildren(...journeys[minutes<=30?0:minutes<=60?1:2].map(([art,title])=>{const item=document.createElement('div');item.className='mix-item';const image=document.createElement('img');image.src='./art/'+art+'.webp';image.alt='';image.width=53;image.height=53;item.append(image,document.createTextNode(title));return item;}));});
 const audio=document.getElementById('host-sample'),button=document.getElementById('hear-host'),status=document.getElementById('audio-status');
 function paint(playing){button.setAttribute('aria-pressed',String(playing));button.replaceChildren();const icon=document.createElement('span');icon.setAttribute('aria-hidden','true');icon.textContent=playing?'Ⅱ':'▶';button.append(icon,document.createTextNode(playing?' Pause your host':' Hear your host'));}
 button.addEventListener('click',async()=>{if(!audio.paused){audio.pause();paint(false);status.textContent='Sample paused.';return;}status.textContent='Loading your host…';try{await audio.play();paint(true);status.textContent='Joe, your host, says hello.';}catch{paint(false);status.textContent='Couldn’t play the sample. Please try again.';}});
 audio.addEventListener('ended',()=>{paint(false);status.textContent='Joe’s ready for the journey. Have you packed the snacks?';});audio.addEventListener('error',()=>{paint(false);status.textContent='Couldn’t load the sample. Please try again.';});
 document.getElementById('hear-host-again').addEventListener('click',()=>{button.focus({preventScroll:true});if(audio.paused)button.click();});
})();
