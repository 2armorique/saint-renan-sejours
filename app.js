const $=s=>document.querySelector(s);
const pad=n=>String(n).padStart(2,'0'),iso=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const MOIS=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
const fr=s=>{const[a,b,c]=s.split('-');return `${c}/${b}/${a}`};
const photos=l=>Array.from({length:l.nbPhotos},(_,i)=>`img/${l.id}/${pad(i+1)}.jpg`);
function common(){$('#brand').textContent=SITE.nom;$('#brand2').textContent=SITE.nom;$('#an').textContent=new Date().getFullYear();document.title=document.title.replace('Locations',SITE.nom)}
function nextFree(id){const b=new Set(AVAIL[id]||[]);let d=new Date();for(let i=0;i<400;i++,d.setDate(d.getDate()+1)){if(!b.has(iso(d)))return iso(d)}return null}
function setupForm(fixed){const fl=$('#f-log');if(fl){fl.innerHTML=LOGEMENTS.map(l=>`<option value="${l.id}">${l.nom}</option>`).join('');const fn=$('#f-nb');const fill=()=>{const l=LOGEMENTS.find(x=>x.id===fl.value);fn.innerHTML=Array.from({length:l.voyageurs},(_,i)=>`<option>${i+1}</option>`).join('')};fl.onchange=fill;if(fixed){fl.value=fixed;fl.previousElementSibling.style.display='none';fl.style.display='none'}fill();
const t=iso(new Date());$('#f-arr').min=t;$('#f-dep').min=t;$('#f-arr').onchange=()=>{const v=$('#f-arr').value;if(!v){$('#f-dep').min=t;return}const n=new Date(v+'T12:00:00');n.setDate(n.getDate()+1);const m=iso(n);$('#f-dep').min=m;if(!$('#f-dep').value||$('#f-dep').value<m)$('#f-dep').value=m};
const ep=window.SITE&&(SITE.accessKey?'https://api.web3forms.com/submit':SITE.formEndpoint);const st=$('#f-state'),go=$('#f-go');
if(ep){st.textContent='';st.className='msg';go.disabled=false}else{st.className='msg err';st.textContent='L\'envoi du formulaire n\'est pas encore activé : aucune demande ne peut être transmise pour le moment.'}
$('#contact-form').onsubmit=async e=>{e.preventDefault();if(!ep)return;const f=e.target;if(!f.arrivee.value||!f.depart.value||f.depart.value<=f.arrivee.value||!f.email.value){st.className='msg err';st.textContent='Merci de vérifier les dates (départ après arrivée) et votre e-mail.';return}
go.disabled=true;st.className='msg';st.textContent='Envoi en cours…';
try{const r=await fetch(ep,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(Object.assign({access_key:SITE.accessKey||undefined,subject:'Demande de séjour - '+(f.logement.selectedOptions[0]||{}).text+' - du '+f.arrivee.value+' au '+f.depart.value,from_name:SITE.nom},Object.fromEntries(new FormData(f)),(()=>{const l=LOGEMENTS.find(x=>x.id===f.logement.value);const n=Math.round((new Date(f.depart.value)-new Date(f.arrivee.value))/864e5);return{nuits:String(n),lien_reservation_airbnb:l.airbnb+'?check_in='+f.arrivee.value+'&check_out='+f.depart.value+'&adults='+f.voyageurs.value,message:'Demande de séjour. Prix à consulter sur Airbnb via le lien de réservation.'}})()))});const j=await r.json().catch(()=>({}));window.__envoi=j;if(r.ok&&j.success!==false){st.textContent='Votre demande a bien été envoyée.';f.reset();if(fixed)fl.value=fixed;fill();setTimeout(()=>{go.disabled=false},4000)}else throw (j&&j.message)||r.status}catch(_){st.className='msg err';st.textContent='L\'envoi a échoué. Votre demande n\'a pas été transmise ; merci de réessayer plus tard.'+(typeof _==='string'||typeof _==='number'?' (Détail : '+_+')':'');go.disabled=false}}}
}
function initHome(){common();$('#maj').textContent='Disponibilités synchronisées automatiquement avec Airbnb et Booking, dernière synchronisation le '+AVAIL_UPDATED+'.';
setupForm(); $('#infos-l').innerHTML=INFOS.map(t=>`<li>${t}</li>`).join('');
$('#grid').innerHTML=LOGEMENTS.map(l=>{const nf=nextFree(l.id),today=iso(new Date());
const tag=nf===today?'<span class="tag">Libre aujourd\'hui</span>':`<span class="tag busy">Prochaine date libre : ${nf?fr(nf):'—'}</span>`;
return `<a class="card" href="logement.html?id=${l.id}"><img src="${photos(l)[0]}" alt="${l.nom}" loading="lazy"><div class="b"><h3>${l.nom}</h3><span class="meta">${l.court} · ${l.chambres} chambre${l.chambres>1?'s':''}${l.surface?' · '+l.surface+' m²':''}</span><span class="meta"><b>${l.prix}</b></span>${l.note?`<span class="meta">★ ${l.note} · ${l.avis} avis</span>`:'<span class="meta">Nouveau</span>'}${tag}</div></a>`}).join('')}
function initLogement(){common();const id=new URLSearchParams(location.search).get('id'),l=LOGEMENTS.find(x=>x.id===id)||LOGEMENTS[0];
document.title=l.nom+' · '+SITE.nom;$('#titre').textContent=l.nom;
$('#sous').textContent=`${l.court} · ${l.chambres} chambre${l.chambres>1?'s':''} · ${l.lits}${l.surface?' · '+l.surface+' m²':''} · ${SITE.ville}`+(l.note?` · ★ ${l.note} (${l.avis} avis)`:'');
$('#sous').insertAdjacentHTML('afterend',`<p class=\"meta\" style=\"margin:.4rem 0\"><b>${l.prix}</b> · ${TARIF_NOTE}</p>`);const ph=photos(l);$('#gal').innerHTML=ph.slice(0,5).map((p,i)=>`<img src="${p}" alt="${l.nom}, photo ${i+1}" data-i="${i}">`).join('');
const lb=$('#lb');document.querySelectorAll('#gal img').forEach(im=>im.onclick=()=>{lb.querySelector('img').src=im.src;lb.classList.add('on')});lb.onclick=()=>lb.classList.remove('on');
$('#desc').innerHTML=`<p>${l.resume}</p>`+l.description.map(p=>`<p>${p}</p>`).join('');
$('#eq').innerHTML=l.equipements.map(e=>`<li>${e}</li>`).join('');
$('#go').href=l.airbnb;setupForm(l.id);
$('#maj').textContent='Disponibilités synchronisées automatiquement avec Airbnb et Booking, dernière synchronisation le '+AVAIL_UPDATED+'.';
const busy=new Set(AVAIL[l.id]||[]),today=iso(new Date());let view=new Date();view.setDate(1);let a=null,b=null;
const lastOk=()=>{const d=new Date();d.setMonth(d.getMonth()+14);return d};
function nightsBusy(x,y){let d=new Date(x);const e=new Date(y);for(;d<e;d.setDate(d.getDate()+1))if(busy.has(iso(d)))return true;return false}
function draw(){$('#mois').textContent=MOIS[view.getMonth()]+' '+view.getFullYear();const first=(view.getDay()+6)%7,n=new Date(view.getFullYear(),view.getMonth()+1,0).getDate();
let h=['L','M','M','J','V','S','D'].map(x=>`<div class="dow">${x}</div>`).join('')+'<div></div>'.repeat(first);
for(let i=1;i<=n;i++){const s=`${view.getFullYear()}-${pad(view.getMonth()+1)}-${pad(i)}`;let c='d';
if(s<today)c+=' past';else if(busy.has(s)&&!(a&&!b&&false))c+=' busy';
if(s===a||s===b)c+=' sel';else if(a&&b&&s>a&&s<b)c+=' rng';
h+=`<button class="${c}" data-s="${s}">${i}</button>`}
$('#cal').innerHTML=h;$('#prev').disabled=view<=new Date(new Date().getFullYear(),new Date().getMonth(),1);
$('#cal').querySelectorAll('.d').forEach(el=>el.onclick=()=>pick(el.dataset.s))}
function pick(s){const m=$('#sel');m.className='msg';
 if(s<today)return;
 if(!a||(a&&b)){ if(busy.has(s)){return} a=s;b=null;m.textContent='Arrivée le '+fr(a)+'. Choisissez la date de départ.'}
 else{ if(s<=a){ if(busy.has(s))return; a=s;m.textContent='Arrivée le '+fr(a)+'. Choisissez la date de départ.'}
  else if(nightsBusy(a,s)){m.className='msg err';m.textContent='Certaines nuits de cette période sont déjà prises. Choisissez d\'autres dates.';a=null;b=null}
  else{b=s;if($('#f-arr')){$('#f-arr').value=a;$('#f-dep').value=b}const n=Math.round((new Date(b)-new Date(a))/864e5);m.textContent=`Du ${fr(a)} au ${fr(b)} : ${n} nuit${n>1?'s':''}, disponible.`}}
 draw()}
$('#prev').onclick=()=>{view.setMonth(view.getMonth()-1);draw()};$('#next').onclick=()=>{if(view<lastOk()){view.setMonth(view.getMonth()+1);draw()}};
draw()}

function partager(){const u='https://2armorique.github.io/saint-renan-sejours/',m=document.getElementById('share-msg');if(navigator.share){navigator.share({title:SITE.nom,url:u}).catch(()=>{})}else if(navigator.clipboard){navigator.clipboard.writeText(u).then(()=>{m.textContent='Lien copié'}).catch(()=>{m.textContent=u})}else{m.textContent=u}setTimeout(()=>{if(m.textContent==='Lien copié')m.textContent=''},3000)}
