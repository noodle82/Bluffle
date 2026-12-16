"use strict";
(()=>{
 const $=id=>document.getElementById(id),esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 let bank,dirty=false,saving=false,change=0,page=0,timeout,conflict=false,storageMode='server';const size=20;
 const browserKey='scenic-question-review:'+location.origin+location.pathname;
 const ages={little:'5 and under',junior:'6–8',tween:'9–11',teen:'12–20',adult:'21+'};
 function message(text,error=false){$('saveStatus').textContent=text;$('saveStatus').dataset.error=error;}
 function changed(){dirty=true;change++;message('Changes waiting to save…');clearTimeout(timeout);timeout=setTimeout(save,800);counts();}
 function counts(){if(!bank)return;const n=status=>bank.items.filter(i=>i.status===status).length;$('counts').textContent=`${bank.items.length} entries · ${n('keep')} keep · ${n('review')} need review · ${n('remove')} removed`;}
 async function save(){
  if(!bank||!dirty||saving||conflict)return;saving=true;const sent=change;
  try{
   if(storageMode==='browser'){
    const previous=JSON.parse(localStorage.getItem(browserKey)||'null');
    if(previous&&previous.revision!==bank.revision){conflict=true;throw Error('Another tab saved a newer review. Export this tab before reloading.');}
    bank.revision=Date.now();localStorage.setItem(browserKey,JSON.stringify(bank));dirty=false;
    message('Saved in this browser. Export JSON to share your review.');return;
   }
   message('Saving…');const response=await fetch('/studio-api/questions',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(bank)}),result=await response.json();
   if(!response.ok){if(response.status===409)conflict=true;throw Error(result.error||'Review could not save.');}
   bank.revision=result.revision;dirty=change!==sent;message(dirty?'Saving your latest changes…':'Saved on this computer.');
  }catch(error){message(error.message+' Export JSON to keep a copy.',true);}
  finally{saving=false;if(dirty&&!conflict&&change!==sent)timeout=setTimeout(save,100);}
 }
 function filtered(){
  const query=$('search').value.trim().toLocaleLowerCase('en-GB');
  return bank.items.filter(item=>(!$('game').value||item.game===$('game').value)&&(!$('age').value||item.age===$('age').value)&&(!$('difficulty').value||item.difficulty===$('difficulty').value)&&(!$('origin').value||item.origin===$('origin').value)&&($('status').value==='all'||$('status').value==='active'&&item.status!=='remove'||item.status===$('status').value)&&(!query||[item.q,item.a,item.hint,item.notes,item.group,...item.clues].join(' ').toLocaleLowerCase('en-GB').includes(query)));
 }
 function field(label,key,value,wide=false){return `<label${wide?' class="wide"':''}>${label}<textarea data-field="${key}" rows="2">${esc(value)}</textarea></label>`;}
 function render(){
  if(!bank)return;counts();const items=filtered();page=Math.max(0,Math.min(page,Math.ceil(items.length/size)-1));
  $('shown').textContent=`${items.length} matching ${items.length===1?'entry':'entries'}.`;
  $('questions').innerHTML=items.slice(page*size,(page+1)*size).map(item=>{
   const spot=item.game==='spotter',clip=RECORDINGS[item.sound];
   return `<article class="question" data-id="${esc(item.id)}" data-status="${item.status}"><div class="question-top"><div><h2>${esc(item.group)}${item.age?' · '+esc(ages[item.age]||item.age):''}</h2><span class="tag">${esc(item.origin)}</span>${item.sound?`<span class="tag">${esc(clip?.label||clip?.title||item.sound)}</span>`:''}</div><div class="review-buttons" role="group" aria-label="Review decision"><button data-status="keep" aria-pressed="${item.status==='keep'}">Keep</button><button data-status="review" aria-pressed="${item.status==='review'}">Revisit</button><button data-status="remove" aria-pressed="${item.status==='remove'}">Remove</button></div></div>
   ${clip?`<audio controls preload="none" src="${esc(clip.url)}" aria-label="Preview ${esc(clip.label||item.sound)}"></audio>`:item.origin==='Requested recording'?'<p class="notice">Recording needed. This stays a proposal.</p>':''}
   <div class="fields">${field(spot?'Target':'Question or prompt','q',item.q,true)}${!spot?field('Answer / suggested answer','a',item.a,true):''}
   ${field('Optional hint','hint',item.hint)}<label>Difficulty<select data-field="difficulty">${['friendly','tricky','mystery'].map(v=>`<option value="${v}"${v===item.difficulty?' selected':''}>${v==='friendly'?'Friendly':v==='tricky'?'Tricky':'Mystery · needs a clue'}</option>`).join('')}</select></label></div>
   <details${item.clues.length?' open':''}><summary>Clues, timing and review notes</summary><div class="fields">${field('Clues · one per line','clues',item.clues.join('\n'),true)}<label>Thinking time · seconds<input type="number" min="1" max="180" data-field="seconds" value="${item.seconds}"></label><label>Sound recording<select data-field="sound"><option value="">No sound recording</option>${Object.entries(RECORDINGS).map(([id,sound])=>`<option value="${esc(id)}"${id===item.sound?' selected':''}>${esc(sound.label||sound.title||id)}</option>`).join('')}</select></label>${field('Your notes','notes',item.notes,true)}</div></details><div class="card-footer"><span class="small">${item.status==='keep'?'Keep':'Needs review'}${item.status==='remove'?' · removed':''}</span><span class="id">${item.id}</span></div></article>`;
  }).join('')||'<p class="empty">No questions match these filters.</p>';
  $('previous').disabled=page===0;$('next').disabled=(page+1)*size>=items.length;$('pageNumber').textContent=`${items.length?page+1:0} / ${Math.ceil(items.length/size)}`;
 }
 $('questions').addEventListener('input',event=>{
  const field=event.target.dataset.field,card=event.target.closest('[data-id]');if(!field||!card)return;
  const item=bank.items.find(i=>i.id===card.dataset.id);if(!item)return;
  item[field]=field==='seconds'?Number(event.target.value):field==='clues'?event.target.value.split('\n').filter(line=>line.trim()):event.target.value;
  if(item.status==='keep'){item.status='review';card.dataset.status='review';card.querySelectorAll('[data-status]').forEach(button=>button.setAttribute('aria-pressed',button.dataset.status==='review'));}
  changed();if(field==='sound'){const focus=card.dataset.id;render();document.querySelector(`[data-id="${focus}"] [data-field=sound]`)?.focus();}
 });
 $('questions').addEventListener('click',event=>{const button=event.target.closest('button[data-status]'),card=button?.closest('[data-id]');if(!card)return;bank.items.find(i=>i.id===card.dataset.id).status=button.dataset.status;changed();render();});
 document.addEventListener('play',event=>{if(event.target.tagName==='AUDIO')document.querySelectorAll('audio').forEach(a=>{if(a!==event.target)a.pause();});},true);
 for(const id of ['search','game','status','difficulty','age','origin'])$(id).addEventListener(id==='search'?'input':'change',()=>{page=0;render();});
 $('previous').onclick=()=>{page--;render();$('shown').scrollIntoView({block:'start'});};$('next').onclick=()=>{page++;render();$('shown').scrollIntoView({block:'start'});};$('save').onclick=save;
 function download(filename,text,type){const url=URL.createObjectURL(new Blob([text],{type})),a=document.createElement('a');a.href=url;a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
 $('export').onclick=()=>{if(bank)download('Scenic-Route-Question-Review.json',JSON.stringify(bank,null,2),'application/json');};
 $('csv').onclick=()=>{
  if(!bank)return;const columns=['id','group','age','status','difficulty','q','a','hint','clues','seconds','sound','notes','origin'];
  const cell=value=>{let text=Array.isArray(value)?value.join('\n'):String(value??'');if(/^[=+@-]/.test(text))text="'"+text;return '"'+text.replace(/"/g,'""')+'"';};
  download('Scenic-Route-Question-Review.csv','\uFEFF'+[columns.map(cell).join(','),...bank.items.map(item=>columns.map(key=>cell(item[key])).join(','))].join('\r\n'),'text/csv;charset=utf-8');
 };
 $('import').onchange=async event=>{try{const file=event.target.files[0];if(!file)return;if(file.size>1500000)throw Error('Review file is too large.');const data=JSON.parse(await file.text());if(data.version!==1||!Array.isArray(data.items)||!data.items.every(i=>typeof i.id==='string'&&typeof i.q==='string'&&Array.isArray(i.clues)&&['keep','review','remove'].includes(i.status)))throw Error('Choose a Scenic Route review JSON file.');bank.items=data.items;changed();page=0;render();}catch(error){message(error.message,true);}finally{event.target.value='';}};
 $('add').onclick=()=>{
  if(!bank)return;const game=$('game').value||'noise',reference=bank.items.find(i=>i.game===game);
  const item={id:crypto.randomUUID().replaceAll('-',''),game,group:reference?.group||'Guess That Noise',q:'',a:'',clues:[],hint:'',seconds:12,sound:'',status:'review',difficulty:'friendly',notes:'',origin:'Added by you',age:game==='trivia'?$('age').value||'tween':''};bank.items.unshift(item);
  $('status').value='review';$('search').value='';$('origin').value='';$('difficulty').value='';page=0;changed();render();document.querySelector(`[data-id="${item.id}"] textarea`)?.focus();
 };
 window.addEventListener('beforeunload',event=>{if(dirty){event.preventDefault();event.returnValue='';}});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)save();});
 async function load(){
  if(['localhost','127.0.0.1'].includes(location.hostname)){
   try{const response=await fetch('/studio-api/questions');if(!response.ok)throw Error('No local review server');bank=await response.json();}catch{storageMode='browser';}
  }else storageMode='browser';
  if(storageMode==='browser'){
   const response=await fetch('./question-bank.json');if(!response.ok)throw Error('Cannot load the question catalogue.');
   const seed=await response.json(),saved=JSON.parse(localStorage.getItem(browserKey)||'null');
   bank=saved?.version===1&&Array.isArray(saved.items)?saved:seed;
   if(saved){const known=new Set(bank.items.map(i=>i.id));bank.items.push(...seed.items.filter(i=>!known.has(i.id)));}
  }
  const groups=new Map(bank.items.map(i=>[i.game,i.group]));
  $('game').innerHTML='<option value="">All games</option>'+[...groups].map(([id,label])=>'<option value="'+esc(id)+'">'+esc(label)+'</option>').join('');
  $('origin').innerHTML='<option value="">Everything</option>'+[...new Set(bank.items.map(i=>i.origin))].map(origin=>'<option>'+esc(origin)+'</option>').join('');
  const filters=new URLSearchParams(location.search);
  for(const id of ['game','origin','status','age','difficulty']){const value=filters.get(id);if(value!==null&&Array.from($(id).options).some(option=>option.value===value))$(id).value=value;}
  render();message(storageMode==='browser'?'Loaded. Reviews save in this browser; export JSON to share them.':'Loaded. Changes will save on this computer.');
 }
 load().catch(error=>message(error.message,true));
})();
