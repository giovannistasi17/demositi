(() => {
'use strict';
const key='staysalentocollection_demo_consent_v3', banner=document.querySelector('#cookie-banner'), dialog=document.querySelector('#privacy-dialog'), maps=[...document.querySelectorAll('[data-map-src]')], toggle=document.querySelector('#allow-maps');
if(!banner||!dialog)return;
function read(){try{const x=JSON.parse(localStorage.getItem(key));if(x&&x.version===3&&typeof x.maps==='boolean'&&Date.now()<x.expires)return x}catch{}return null}
let consent=read();
function refresh(){banner.hidden=!!consent;toggle.checked=consent?.maps===true;maps.forEach(el=>{let frame=el.querySelector('iframe');const placeholder=el.querySelector('.map-placeholder');if(consent?.maps===true){if(!frame){frame=document.createElement('iframe');frame.title='Google Maps — '+el.dataset.mapName;frame.loading='lazy';frame.referrerPolicy='no-referrer';frame.allowFullscreen=true;frame.src=el.dataset.mapSrc;el.append(frame)}placeholder.hidden=true}else{frame?.remove();placeholder.hidden=false}})}
function save(allowed){const date=new Date(),expiry=new Date(date);expiry.setMonth(expiry.getMonth()+6);consent={version:3,maps:allowed,at:date.toISOString(),expires:expiry.getTime()};try{localStorage.setItem(key,JSON.stringify(consent))}catch{}if(dialog.open)dialog.close();refresh()}
function open(){toggle.checked=consent?.maps===true;if(!dialog.open)dialog.showModal()}
document.querySelectorAll('[data-privacy-open],[data-map-consent]').forEach(x=>x.addEventListener('click',open));document.querySelectorAll('[data-cookie-reject]').forEach(x=>x.addEventListener('click',()=>save(false)));document.querySelectorAll('[data-cookie-accept]').forEach(x=>x.addEventListener('click',()=>save(true)));document.querySelectorAll('[data-cookie-save]').forEach(x=>x.addEventListener('click',()=>save(toggle.checked)));window.addEventListener('storage',e=>{if(e.key===key){consent=read();refresh()}});refresh();
})();
