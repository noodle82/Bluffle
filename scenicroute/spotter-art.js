"use strict";
// Original small illustrations. Target text and recorded host phrases stay unchanged.
window.ScenicSpotterArt=(()=>{
 const wheel=(x,y,r=7)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#302056"/><circle cx="${x}" cy="${y}" r="${r*.38}" fill="#fff"/>`;
 const car=(colour='#f06fa8',extra='')=>`<path d="m20 42 9-17h29l14 17 10 4v17H10V49z" fill="${colour}" stroke="#302056" stroke-width="3" stroke-linejoin="round"/><path d="m32 29-7 13h39L54 29z" fill="#d5f5ff"/><path d="M44 29v13" stroke="#302056" stroke-width="2"/><path d="M13 50h9m48 0h9" stroke="#fff3b3" stroke-width="5"/>${wheel(26,63)}${wheel(65,63)}${extra}`;
 const van=(colour='#ffdb62',extra='')=>`<path d="M10 25h48v14h12l12 14v13H10z" fill="${colour}" stroke="#302056" stroke-width="3" stroke-linejoin="round"/><path d="M62 43h7l8 11H62z" fill="#d5f5ff"/>${wheel(26,66)}${wheel(67,66)}${extra}`;
 const house=(colour='#fff0d4',door='#8b54be')=>`<path d="M20 38h50v38H20z" fill="${colour}" stroke="#302056" stroke-width="3"/><path d="m12 39 33-25 33 25z" fill="#e88b78" stroke="#302056" stroke-width="3" stroke-linejoin="round"/><path d="M38 50h16v26H38z" fill="${door}"/><circle cx="50" cy="64" r="1.5" fill="#ffe77b"/><path d="M26 48h8v12h-8m24-12h12v12H50" fill="#bce9ff"/>`;
 const bike=(x=22,y=50,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="#302056" stroke-width="3" stroke-linejoin="round"><circle cx="0" cy="12" r="10"/><circle cx="36" cy="12" r="10"/><path d="m0 12 12-19 10 19H0m22 0 9-25h7M10-8h10m10-5 6 25"/></g>`;
 const dog=`<path d="M35 35q-13-10-13 7l7 15h29l8-17q0-13-12-4" fill="#b87545" stroke="#302056" stroke-width="2"/><ellipse cx="44" cy="47" rx="15" ry="17" fill="#dba568"/><circle cx="38" cy="44" r="2" fill="#302056"/><circle cx="50" cy="44" r="2" fill="#302056"/><path d="m40 51 4 4 4-4z" fill="#302056"/><path d="M41 58q4 9 7 0" fill="#f28caa"/>`;
 const deer=`<path d="m32 57 5-14 16-3 5-14 10 3-7 14-6 7 1 14m-17-9-1 10m11-14-2 14M61 28l-1-12m1 5 8-7m-8 4-7-6" fill="none" stroke="#704c36" stroke-width="4" stroke-linecap="round"/>`;
 const sign=(inside)=>`<path d="M45 43v36" stroke="#6a7788" stroke-width="6"/><path d="m45 11 31 51H14z" fill="#fff" stroke="#e96b64" stroke-width="5" stroke-linejoin="round"/>${inside}`;
 const plate=(text)=>`<rect x="10" y="27" width="70" height="37" rx="6" fill="#ffe878" stroke="#302056" stroke-width="3"/><text x="45" y="52" text-anchor="middle" font-family="Arial,sans-serif" font-size="21" font-weight="bold" fill="#302056">${text}</text>`;
 const shop=(inside)=>`<path d="M13 32h64v45H13z" fill="#fff2d5" stroke="#302056" stroke-width="3"/><path d="M9 33h72L73 17H17z" fill="#e57ba6" stroke="#302056" stroke-width="3"/><path d="M22 46h16v31H22m27-31h19v17H49" fill="#c6eefe"/>${inside}`;
 const scenes={
  'a pink car':car(),
  'a van with an animal painted on it':van('#a8d9f2',`<g transform="translate(10 12) scale(.55)">${dog}</g>`),
  'a bright yellow van':van(),
  'a road sign with a deer on it':sign(`<g transform="translate(11 12) scale(.7)">${deer}</g>`),
  'a car with a bicycle on the back':car('#8bcdb4')+bike(63,39,.48),
  'a house with a purple front door':house(),
  'an ice cream van':van('#e8a6cb','<path d="m30 43 6 12 6-12z" fill="#bf8958"/><path d="M29 42q-2-6 4-7 3-9 8-1 7 2 3 8z" fill="#fff3d4"/>'),
  'a red postbox':'<path d="M29 20h32v51H29zM23 71h44v8H23z" fill="#e55460" stroke="#302056" stroke-width="3"/><path d="M27 20q18-18 36 0z" fill="#e55460" stroke="#302056" stroke-width="3"/><path d="M35 32h20" stroke="#302056" stroke-width="5"/><rect x="36" y="45" width="18" height="15" fill="#fff4dd"/>',
  'a number plate with three of the same letter':plate('AAA'),
  'a lorry cab with no trailer':van('#ed9f6a','<path d="M10 25h42v43H10z" fill="#e3f6ea"/>'),
  'a dog looking out of a car window':car('#73b5ed')+`<g transform="translate(17 12) scale(.55)">${dog}</g>`,
  'a roundabout with a sculpture':'<ellipse cx="45" cy="64" rx="36" ry="15" fill="#8197ac"/><ellipse cx="45" cy="62" rx="25" ry="8" fill="#9cd3b2"/><path d="M37 58h16v7H37z" fill="#d2dbe3"/><path d="m37 52 20-28-24 11 16 23" fill="none" stroke="#dba562" stroke-width="6" stroke-linejoin="round"/>',
  'a tractor pulling a trailer':`<path d="M6 42h27v19H6zM13 27h20v19H13z" fill="#85bd7c" stroke="#302056" stroke-width="3"/><path d="M17 31h12v12H17z" fill="#d5f5ff"/><path d="M36 57h7m0-18h39v23H43z" fill="#e7bd69" stroke="#302056" stroke-width="3"/>${wheel(16,61,11)}${wheel(34,65,6)}${wheel(55,65)}${wheel(74,65)}`,
  'a car with a black-and-white chequered roof':car('#f5cb70','<path d="M30 24h27l6 8H26z" fill="#fff"/><path d="M33 24h7v4h-7m14-4h7v4h-7m-7 0h7v4h-7m14-4h6v4h-6m-28-4h7v4h-7" fill="#302056"/>'),
  'a bridge with an arch':'<path d="M8 70V36h74v34H64a19 25 0 0 0-38 0z" fill="#cdb5a4" stroke="#302056" stroke-width="3"/><path d="M6 30h78m-78 8h78" stroke="#302056" stroke-width="4"/><path d="M11 78q12-7 24 0t24 0 24 0" fill="none" stroke="#6eb5dd" stroke-width="4"/>',
  'a parked car with both windscreen wipers raised':car('#a6a3dc','<path d="m35 37-7-24m24 24 8-24" stroke="#302056" stroke-width="3"/>'),
  'a petrol station with a car wash':'<path d="M10 31h70v43H10z" fill="#a9d6ee" stroke="#302056" stroke-width="3"/><path d="M20 74V43h43v31" fill="#302056"/><path d="M23 42v21m9-21v18m24-18v21" stroke="#7bd4cb" stroke-width="4"/><path d="M68 48h8v20h-8z" fill="#ffc66b"/><path d="M6 23h78v12H6z" fill="#b799dc"/>',
  'a coach with a place name on the side':van('#d9b7ef','<rect x="15" y="30" width="38" height="13" fill="#c7f0ff"/><path d="M17 52h32m-32 6h24" stroke="#302056" stroke-width="3"/>'),
  'a flag with an animal on it':`<path d="M20 12v67" stroke="#302056" stroke-width="4"/><path d="M23 16q20-7 47 0v36q-26-7-47 0z" fill="#ffe184"/><g transform="translate(25 4) scale(.6)">${dog}</g>`,
  'a sign with a duck on it':sign('<ellipse cx="44" cy="45" rx="13" ry="7" fill="#edc75f"/><circle cx="51" cy="36" r="6" fill="#65ac88"/><path d="M56 36h7" stroke="#e39851" stroke-width="4"/>'),
  'a car with a roof tent':car('#c5acdf','<path d="m25 23 19-19 20 19z" fill="#e8aa5f" stroke="#302056" stroke-width="2"/><path d="m37 23 7-14 7 14" fill="#302056"/>'),
  'a convertible with its roof down':car('#eb9b69','<path d="M25 22h31l14 18H25z" fill="#e3f6ea"/><path d="m23 42 5-13 7 13m24-1 6-10" stroke="#302056" stroke-width="3"/>'),
  'a green motorbike':`${bike(23,57,1)}<path d="m28 55 11-10h15l9 12H38z" fill="#5eb88b" stroke="#302056" stroke-width="3"/><path d="M35 44h14m11 0 6-12h8" stroke="#302056" stroke-width="4"/>`,
  'a shop sign with your first name on it':shop('<rect x="21" y="21" width="48" height="17" rx="3" fill="#fff"/><path d="M29 30h32" stroke="#a06bc3" stroke-width="4"/>'),
  'a blue house':house('#82bce7','#edb96f'),
  'a bus with a two-digit route number':van('#df7b8e','<rect x="14" y="29" width="40" height="22" rx="2" fill="#302056"/><text x="34" y="45" text-anchor="middle" font-family="Arial,sans-serif" font-size="16" font-weight="bold" fill="#ffe878">42</text>'),
  'a number plate with three letters in alphabetical order':plate('ABC'),
  'a giant pair of glasses on a shop sign':shop('<g fill="none" stroke="#302056" stroke-width="3"><circle cx="32" cy="28" r="8"/><circle cx="57" cy="28" r="8"/><path d="M40 27h9"/></g>'),
  'a car with a flower sticker':car('#95c9e6','<g fill="#f8add2"><circle cx="43" cy="51" r="4"/><circle cx="50" cy="53" r="4"/><circle cx="48" cy="60" r="4"/><circle cx="40" cy="58" r="4"/></g><circle cx="45" cy="55" r="3" fill="#ffe178"/>'),
  'a vehicle carrying a canoe':car('#cfb0e3','<path d="M12 17q31 18 64 0l-7 12H19z" fill="#e98a63" stroke="#302056" stroke-width="2"/>'),
  'a road sign with a place name ending in Z':'<path d="M25 42v37m39-37v37" stroke="#74889a" stroke-width="5"/><path d="M10 20h60l12 17-12 17H10z" fill="#69a48b" stroke="#302056" stroke-width="3"/><text x="44" y="43" text-anchor="middle" font-family="Arial,sans-serif" font-size="20" font-weight="bold" fill="#fff">…Z</text>'
 };
 const simple={
  'a pink car':scenes['a pink car'],'an orange car':car('#f5a15b'),'a yellow car':car('#ffda61'),'a green car':car('#77bd8d'),'a purple car':car('#ad88d2'),
  'a double-decker bus':`<rect x="11" y="16" width="67" height="53" rx="7" fill="#e87884" stroke="#302056" stroke-width="3"/><path d="M18 24h53v15H18zM18 45h53v13H18z" fill="#c9edfa"/><path d="M35 24v15m18-15v15M35 45v13m18-13v13" stroke="#302056" stroke-width="2"/>${wheel(26,69)}${wheel(64,69)}`,
  'a road sign with an animal on it':scenes['a road sign with a deer on it'],
  'a bright yellow van':scenes['a bright yellow van'],
  'a tractor':`<path d="M12 41h51v21H12zM27 18h29v29H27z" fill="#7cbd84" stroke="#302056" stroke-width="3"/><path d="M32 23h19v19H32z" fill="#c9edfa"/><path d="M67 28v18" stroke="#302056" stroke-width="4"/>${wheel(31,63,15)}${wheel(67,68,10)}`,
  'a red postbox':scenes['a red postbox'],'an ice cream van':scenes['an ice cream van'],
  'a dog looking out of a car window':scenes['a dog looking out of a car window'],'a car with a bicycle on the back':scenes['a car with a bicycle on the back'],
  'a blue house':scenes['a blue house'],
  'a caravan':`<path d="M12 25q28-15 51 0l5 40H12z" fill="#fff2d0" stroke="#302056" stroke-width="3"/><rect x="21" y="34" width="22" height="15" rx="3" fill="#bce5f6" stroke="#302056" stroke-width="2"/><path d="M51 36h9v29h-9m17-2h13" fill="#bfb0da" stroke="#302056" stroke-width="3"/>${wheel(36,66,9)}`,
  'a motorbike':scenes['a green motorbike'],
  'a wind turbine':'<path d="M45 35v43m0-43 2-29m-2 29L17 48m28-13 25 18" stroke="#6e8699" stroke-width="6" stroke-linecap="round"/><circle cx="45" cy="35" r="5" fill="#fff" stroke="#302056" stroke-width="2"/>',
  'a horse in a field':'<path d="M8 75q35-16 75 0" fill="#98cc98"/><path d="M21 49h35l4-19 13-8 6 16-13 8-7 13H22z" fill="#b68560" stroke="#302056" stroke-width="3"/><path d="M25 55v20m27-20v20m-31-27-9 12" stroke="#6a4c3c" stroke-width="5"/>',
  'sheep in a field':'<path d="M8 75q35-16 75 0" fill="#98cc98"/><path d="M27 53v20m25-20v20" stroke="#302056" stroke-width="5"/><path d="M22 33q-10-9-12 5-9 9 1 17 3 14 16 7 13 8 20-1 17 0 16-13 3-18-13-18-9-15-19-4z" fill="#fff" stroke="#8fa99b" stroke-width="3"/><ellipse cx="65" cy="42" rx="11" ry="15" fill="#6b6577"/><circle cx="68" cy="37" r="2" fill="#fff"/>',
  'an emergency vehicle':van('#fff1b9','<path d="M18 43h31v13H18z" fill="#84b999"/><rect x="28" y="18" width="16" height="7" rx="3" fill="#7aabed"/><path d="M34 45v9m-4-5h8" stroke="#fff" stroke-width="3"/>'),
  'a car wash':scenes['a petrol station with a car wash'],'a convertible':scenes['a convertible with its roof down'],
  'a vehicle carrying a canoe':scenes['a vehicle carrying a canoe'],
  'a red van':van('#e87884'),'a blue van':van('#78aee2'),
  'a lorry':van('#78aee2','<rect x="7" y="21" width="51" height="40" rx="3" fill="#beaadf" stroke="#302056" stroke-width="3"/><path d="M15 30h34m-34 8h34m-34 8h34" stroke="#e6dbf4" stroke-width="3"/>'),
  'a bus stop':'<path d="M48 20v58m-9 0h18" stroke="#302056" stroke-width="4"/><rect x="23" y="12" width="47" height="39" rx="5" fill="#fff4db" stroke="#302056" stroke-width="3"/><rect x="34" y="21" width="25" height="20" rx="4" fill="#e87884"/><path d="M38 25h17v8H38z" fill="#d5f5ff"/><circle cx="39" cy="40" r="3" fill="#302056"/><circle cx="54" cy="40" r="3" fill="#302056"/>',
  'a zebra crossing':'<rect x="9" y="12" width="72" height="67" rx="4" fill="#677489"/><path d="M20 22h50v7H20zm0 13h50v7H20zm0 13h50v7H20zm0 13h50v7H20z" fill="#fff"/><path d="M13 16v57m64-57v57" stroke="#f7df85" stroke-width="2"/>',
  'a playground':'<path d="M7 76h76" stroke="#82b78f" stroke-width="6" stroke-linecap="round"/><path d="m12 73 9-51h23l9 51M21 22l-7-8h34l-4 8" fill="none" stroke="#8e6bbb" stroke-width="4"/><path d="M27 25v30m12-30v30m-12-15h12m-12 14h12" stroke="#302056" stroke-width="2"/><path d="M39 28q-1 19 15 33l18 9" fill="none" stroke="#efae65" stroke-width="8" stroke-linecap="round"/><path d="M60 36h20m-17 0v20m13-20v20m-15 2h17" stroke="#302056" stroke-width="3"/>',
  'a church tower':'<path d="M17 77V35h25v42zM42 77V52h31v25z" fill="#d5b7a1" stroke="#302056" stroke-width="3"/><path d="m12 35 17-20 18 20m-6 17 17-14 20 14" fill="#8b6cab" stroke="#302056" stroke-width="3"/><path d="M29 7v14m-6-9h12" stroke="#302056" stroke-width="3"/><path d="M24 77V60q6-10 12 0v17m-12-35h11v10H24m28 4h10v10H52" fill="#d2edf4" stroke="#302056" stroke-width="2"/>',
  'a pond':'<path d="M8 65q5-24 36-24t38 24q-5 17-37 15T8 65" fill="#83cce0" stroke="#5a9fb8" stroke-width="3"/><path d="M16 53V28m-5 2v10m9-15v12m51 20V31m-5 4v12m10-16v10" stroke="#7caa71" stroke-width="3" stroke-linecap="round"/><ellipse cx="40" cy="64" rx="12" ry="5" fill="#78b889"/><path d="m41 58 5 7-9-2" fill="#83cce0"/><path d="M56 54h12m-37 19h15" stroke="#c4eef4" stroke-width="3" stroke-linecap="round"/>',
  'a dog being walked':`<circle cx="23" cy="24" r="8" fill="#edc59a" stroke="#302056" stroke-width="2"/><path d="M23 34v25m0-16 15 5m-15-6-11 9m11 8-10 18m10-18 9 18m6-29 19 14" fill="none" stroke="#654c9b" stroke-width="4" stroke-linecap="round"/><g transform="translate(37 41) scale(.58)">${dog}</g><path d="M56 74v7m17-9v8" stroke="#704c36" stroke-width="3"/>`,
  'a bicycle':bike(24,48),
  'a train':`<path d="M8 73h74m-65-6-6 14m28-14-3 14m29-14 6 14" stroke="#637785" stroke-width="3"/><rect x="12" y="24" width="66" height="40" rx="7" fill="#f0b96b" stroke="#302056" stroke-width="3"/><path d="M19 31h19v16H19zm26 0h11v16H45zm17 0h10v16H62z" fill="#c9edf8" stroke="#302056" stroke-width="2"/><path d="M15 53h59" stroke="#e77c88" stroke-width="5"/><path d="M20 18h46m-34 0 7-8h12l7 8" fill="none" stroke="#302056" stroke-width="3"/>${wheel(27,65,7)}${wheel(62,65,7)}`
 };
 function render(target,className=''){
  const scenes=simple;
  const scene=scenes[target];if(!scene)return '';
  return `<svg class="spot-object ${className}" viewBox="0 0 90 90" aria-hidden="true" focusable="false"><rect x="1" y="1" width="88" height="88" rx="23" fill="#e3f6ea"/>${scene}</svg>`;
 }
 return {render,targets:()=>Object.keys(simple)};
})();
