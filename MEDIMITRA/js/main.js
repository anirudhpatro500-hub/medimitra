// MEDIMITRA customer demo — vanilla JS, no backend. Demo data only.
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function toast(m){let t=$('.toast');if(!t){t=document.createElement('div');t.className='toast';document.body.appendChild(t)}t.textContent=m;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),3400)}
const I18N={
 en:{home:'Home',med:'Find Medicines',near:'Nearby Pharmacies',emg:'Emergency Help',how:'How It Works',login:'Login / My Account',search:'Search',emgBtn:'🚨 Find Emergency Pharmacy',hero:'Healthcare help, just one click away.'},
 hi:{home:'होम',med:'दवाई खोजें',near:'पास की फार्मेसी',emg:'आपातकालीन मदद',how:'कैसे काम करता है',login:'लॉगिन / मेरा खाता',search:'खोजें',emgBtn:'🚨 आपातकालीन फार्मेसी खोजें',hero:'स्वास्थ्य सहायता, बस एक क्लिक दूर।'},
 mr:{home:'होम',med:'औषध शोधा',near:'जवळची फार्मसी',emg:'आणीबाणी मदत',how:'कसे काम करते',login:'लॉगिन / माझे खाते',search:'शोधा',emgBtn:'🚨 आणीबाणी फार्मसी शोधा',hero:'आरोग्य मदत, फक्त एका क्लिकवर.'},
 or:{home:'ହୋମ୍',med:'ଔଷଧ ଖୋଜନ୍ତୁ',near:'ନିକଟସ୍ଥ ଫାର୍ମେସୀ',emg:'ଜରୁରୀ ସାହାଯ୍ୟ',how:'କିପରି କାମ କରେ',login:'ଲଗଇନ୍ / ମୋ ଆକାଉଣ୍ଟ',search:'ଖୋଜନ୍ତୁ',emgBtn:'🚨 ଜରୁରୀ ଫାର୍ମେସୀ ଖୋଜନ୍ତୁ',hero:'ସ୍ୱାସ୍ଥ୍ୟ ସାହାଯ୍ୟ, କେବଳ ଗୋଟିଏ କ୍ଲିକ୍ ଦୂରରେ।'}};
function applyLang(l){localStorage.setItem('mm_lang',l);$$('[data-i18n]').forEach(e=>{const k=e.dataset.i18n;if(I18N[l]&&I18N[l][k])e.textContent=I18N[l][k]});$$('.langSel').forEach(s=>s.value=l)}
function favs(){try{return JSON.parse(localStorage.getItem('mm_favs')||'[]')}catch{return[]}}
function toggleFav(id){let f=favs();f=f.includes(id)?f.filter(x=>x!==id):[...f,id];localStorage.setItem('mm_favs',JSON.stringify(f));toast(f.includes(id)?'Saved to favourites (demo)':'Removed from favourites');renderPharmacies();renderFavs()}
function pharmCard(p,base){const f=favs().includes(p.id);return `<article class="card pharm"><div class="thumb" aria-hidden="true">✚</div><div style="flex:1">
 <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap"><h3>${esc(p.name)}</h3><span class="badge amber">SAMPLE DATA</span></div>
 <p class="muted" style="margin:4px 0">📍 ${esc(p.address)}<br>🧭 ${esc(p.distance)} &nbsp;·&nbsp; 🕐 ${esc(p.hours)}<br>📞 ${esc(p.phone)}</p>
 <p><span class="badge ${p.stock.startsWith('Available')?'':'amber'}">${esc(p.stock)}</span> <span class="small muted">${esc(p.updated)} — please call to confirm before travelling.</span></p>
 <div class="actions"><a class="btn btn-primary btn-sm" href="tel:${p.phone.replace(/[^+\d]/g,'')}">📞 Call Pharmacy</a>
 <a class="btn btn-outline btn-sm" href="${base}pharmacy-details.html?id=${p.id}">View Details</a>
 <a class="btn btn-outline btn-sm" target="_blank" rel="noopener" href="https://www.google.com/maps/search/${encodeURIComponent(p.name+' '+p.address)}">Directions</a>
 <button class="btn btn-sm" onclick="toggleFav(${p.id})">${f?'♥ Saved':'♡ Save'}</button></div></div></article>`}
function renderPharmacies(list){const el=$('#pharmacyList');if(!el)return;const base=el.dataset.base||'pages/';
 const data=list||window.DEMO_PHARMACIES||[];
 el.innerHTML=data.length?data.map(p=>pharmCard(p,base)).join(''):`<div class="card"><h3>We couldn't find a matching pharmacy.</h3><p class="muted">Try another area, city or PIN code — e.g. Bhubaneswar, Patia, 751007.</p></div>`}
function renderFavs(){const el=$('#favList');if(!el)return;const data=(window.DEMO_PHARMACIES||[]).filter(p=>favs().includes(p.id));
 el.innerHTML=data.length?data.map(p=>pharmCard(p,'')).join(''):`<div class="card"><h3>Your saved pharmacies will appear here.</h3><p class="muted">Tap ♡ Save on any pharmacy card.</p><a class="btn btn-primary" href="nearby-pharmacies.html">Find Pharmacies</a></div>`}
function medCard(m){return `<article class="card"><span class="badge">${esc(m.category)}</span> ${m.rx?'<span class="badge red">Prescription may be required</span>':''}
 <h3 style="margin-top:10px">💊 ${esc(m.name)}</h3><p class="muted">Brand: <b>${esc(m.brand)}</b> · Generic: <b>${esc(m.generic)}</b></p><p>${esc(m.desc)}</p>
 <div class="actions"><a class="btn btn-primary btn-sm" href="pharmacy-results.html?q=${encodeURIComponent(m.name)}">Find at Pharmacies</a></div>
 <p class="small muted">Information only — no dosage advice. Confirm with a pharmacist/doctor.</p></article>`}
function fuzzy(q,s){q=q.toLowerCase();s=s.toLowerCase();if(s.includes(q))return true;let i=0;for(const c of s)if(c===q[i])i++;return i>=Math.min(q.length,Math.ceil(q.length*.75))}
function searchMeds(q,cat){q=(q||'').trim();let list=window.DEMO_MEDICINES||[];
 if(cat&&cat!=='All')list=list.filter(m=>m.category===cat);
 if(q)list=list.filter(m=>fuzzy(q,m.name+' '+m.brand+' '+m.generic+' '+m.category));return list}
function renderMeds(){const el=$('#medList');if(!el)return;const q=$('#medQ')?.value||new URLSearchParams(location.search).get('q')||'';
 if($('#medQ')&&q&&!$('#medQ').value)$('#medQ').value=q;
 const cat=$('#medCat')?.value||'All';el.innerHTML='<div class="skeleton"></div>';
 setTimeout(()=>{const list=searchMeds(q,cat);
  el.innerHTML=list.length?list.map(medCard).join(''):`<div class="card"><h3>No matching medicine found.</h3><p class="muted">Check spelling, try the generic name (e.g. Paracetamol), or ask the assistant. We never silently substitute medicines.</p></div>`;
  const c=$('#medCount');if(c)c.textContent=list.length+' result(s) · demo catalogue'},350)}
function saveRecent(q){if(!q)return;let r=JSON.parse(localStorage.getItem('mm_recent')||'[]');r=[q,...r.filter(x=>x!==q)].slice(0,6);localStorage.setItem('mm_recent',JSON.stringify(r));renderRecent()}
function renderRecent(){const el=$('#recent');if(!el)return;const r=JSON.parse(localStorage.getItem('mm_recent')||'[]');
 el.innerHTML=r.length?'<b>Recent:</b> '+r.map(x=>`<button class="chip" onclick="document.querySelector('#medQ').value='${esc(x)}';renderMeds()">${esc(x)}</button>`).join(' ')+` <button class="chip" onclick="localStorage.removeItem('mm_recent');renderRecent();toast('Search history cleared')">Clear history</button>`:''}
function useLocation(){const out=$('#locStatus');if(!navigator.geolocation){if(out)out.innerHTML='<div class="alert alert-amber">Location is not supported in this browser. Enter your area or PIN code instead.</div>';return}
 if(out)out.innerHTML='<div class="alert alert-green">Requesting location permission… (only used to sort nearby pharmacies)</div>';
 navigator.geolocation.getCurrentPosition(p=>{if(out)out.innerHTML=`<div class="alert alert-green">✅ Location received (demo sorting). Showing sample pharmacies near you — call to confirm stock.</div>`;renderPharmacies();toast('Location received')},
 ()=>{if(out)out.innerHTML='<div class="alert alert-amber">Location access is unavailable. Enter your area or PIN code instead — no login needed.</div>'},{timeout:8000})}
function filterPharmacies(){const q=($('#areaQ')?.value||'').toLowerCase().trim();const dist=$('#distSel')?.value;
 let list=window.DEMO_PHARMACIES||[];if(q)list=list.filter(p=>fuzzy(q,p.name+' '+p.address));
 if(dist)list=list.filter(p=>parseFloat(p.distance)<=parseFloat(dist));renderPharmacies(list);
 const c=$('#pharmCount');if(c)c.textContent=list.length+' sample pharmacies found'}
let recog=null;
function voiceSearch(targetId){const SR=window.SpeechRecognition||window.webkitSpeechRecognition;const btn=event?.currentTarget;
 if(!SR){toast('Voice search is not supported in this browser — please type instead.');return}
 recog=new SR();recog.lang=localStorage.getItem('mm_lang')==='hi'?'hi-IN':'en-IN';recog.interimResults=false;
 if(btn){btn.classList.add('listening');btn.textContent='🎙 Listening… speak now'}
 recog.onresult=e=>{const t=e.results[0][0].transcript;const el=document.getElementById(targetId);if(el){el.value=t;el.dispatchEvent(new Event('input'))}toast('Heard: '+t)};
 recog.onend=()=>{if(btn){btn.classList.remove('listening');btn.textContent='🎙 Voice'}};
 recog.onerror=()=>{toast('Microphone unavailable — please type instead.');if(btn)btn.classList.remove('listening')};
 recog.start()}
function assistantReply(q){q=q.toLowerCase();
 if(/emergency|urgent|112/.test(q))return 'For a life-threatening emergency call <b>112</b> immediately. For an urgent pharmacy, open <a href="emergency.html">Emergency Pharmacy Finder</a> — no login needed.';
 if(/pharmacy|near|दुकान|पास/.test(q))return 'Tap <a href="nearby-pharmacies.html">Nearby Pharmacies</a>, allow location or type your area/PIN, then call the pharmacy to confirm stock before travelling.';
 if(/medicine|dawai|दवाई|tablet|paracetamol|dolo|crocin/.test(q))return 'You can search by brand or generic name in <a href="medicine-search.html">Medicine Search</a>. I cannot diagnose or recommend a medicine/dosage — a pharmacist or doctor must confirm.';
 if(/contact|call|phone/.test(q))return 'Every pharmacy card has a green <b>Call Pharmacy</b> button. Please confirm availability and price directly with them.';
 if(/how|work|kaise/.test(q))return 'MEDIMITRA works in 3 steps: 1) Search medicine/area 2) See nearby sample listings 3) Call the pharmacy directly.';
 if(/don.t know|unknown|name nahi|पता नहीं/.test(q))return 'No problem. Search by any known brand, generic name or category, or take the strip/photo to a pharmacist. I will not guess a medicine from symptoms.';
 return 'I can help you find a pharmacy, search a medicine name, or explain how MEDIMITRA works. For medical advice, please consult a qualified healthcare professional.'}
function sendAssistant(text){const box=$('#chatBox');if(!box)return;const q=(text||$('#chatInput').value).trim();if(!q)return;
 box.innerHTML+=`<div class="msg me">${esc(q)}</div>`;$('#chatInput').value='';
 setTimeout(()=>{box.innerHTML+=`<div class="msg">${assistantReply(q)}<div class="small muted" style="margin-top:6px">Demo assistant — predefined safe responses, no real AI backend connected.</div></div>`;box.scrollTop=box.scrollHeight},400);box.scrollTop=box.scrollHeight}
document.addEventListener('DOMContentLoaded',()=>{
 applyLang(localStorage.getItem('mm_lang')||'en');
 if(localStorage.getItem('mm_easy')==='1')document.body.classList.add('easy');
 $$('.langSel').forEach(s=>s.onchange=()=>{applyLang(s.value);toast('Language changed')});
 const ham=$('#hamburger');if(ham)ham.onclick=()=>$('#navlinks').classList.toggle('open');
 renderPharmacies();renderMeds();renderFavs();renderRecent();
 const medQ=$('#medQ');if(medQ){medQ.addEventListener('input',()=>{renderMeds()});medQ.addEventListener('change',()=>saveRecent(medQ.value))}
 const cat=$('#medCat');if(cat){cat.innerHTML='<option>All</option>'+(window.DEMO_CATEGORIES||[]).map(c=>`<option>${esc(c)}</option>`).join('');cat.onchange=renderMeds}
 const det=$('#pharmacyDetail');if(det){const id=+new URLSearchParams(location.search).get('id')||1;const p=(window.DEMO_PHARMACIES||[]).find(x=>x.id===id)||window.DEMO_PHARMACIES[0];
  det.innerHTML=`<div class="card">${pharmCard(p,'')}<h3 style="margin-top:18px">Services (sample)</h3><p>✔ Medicine enquiry by phone &nbsp; ✔ Prescription medicines with valid prescription &nbsp; ✔ Health devices</p>
  <h3>Opening hours</h3><p>${esc(p.hours)}<br><span class="muted small">Hours may change — call to confirm. Licence/verification: Not available in demo (never claim verified without verification).</span></p>
  <div class="actions"><button class="btn btn-outline" onclick="toast('Report recorded in demo only — not sent to a real support team.')">⚠ Report incorrect information</button></div></div>`}
 $$('form[data-demo]').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();
   if(!f.checkValidity()){f.reportValidity();return}
   const msg=f.dataset.demo;const out=f.querySelector('.form-out');if(out)out.innerHTML=`<div class="alert alert-green">${esc(msg)}</div>`;toast(msg)}));
 // OTP demo
 const otpBtn=$('#requestOtp');if(otpBtn)otpBtn.onclick=()=>{const m=$('#mobile').value.trim();
   if(!/^[6-9]\d{9}$/.test(m)){toast('Enter a valid 10-digit Indian mobile number');return}
   $('#otpBox').style.display='block';toast('DEMO OTP is 123456 (no real SMS sent)');let s=30;const t=$('#resendTimer');
   const iv=setInterval(()=>{s--;if(t)t.textContent=s>0?`Resend OTP in ${s}s`:'You can resend OTP';if(s<=0)clearInterval(iv)},1000)};
 const verify=$('#verifyOtp');if(verify)verify.onclick=()=>{if($('#otp').value.trim()==='123456'){localStorage.setItem('mm_user',JSON.stringify({name:$('#fullName')?.value||'Demo Customer',mobile:$('#mobile').value}));toast('Demo login successful');setTimeout(()=>location.href='profile.html',700)}else toast('Incorrect demo OTP — use 123456')};
 const prof=$('#profileBox');if(prof){const u=JSON.parse(localStorage.getItem('mm_user')||'{"name":"Rahul Sharma (Demo)","mobile":"9876543210"}');
   prof.innerHTML=`<p><b>Name:</b> ${esc(u.name)}<br><b>Mobile:</b> +91 ${esc(u.mobile)}<br><b>Saved location:</b> Bhubaneswar (demo)</p>`}
});
function toggleEasy(){document.body.classList.toggle('easy');localStorage.setItem('mm_easy',document.body.classList.contains('easy')?'1':'0');toast(document.body.classList.contains('easy')?'Easy Mode ON — bigger text & buttons':'Easy Mode OFF')}
function textSize(d){let s=parseInt(getComputedStyle(document.documentElement).getPropertyValue('--fs'))||16;s=Math.min(24,Math.max(14,s+d));document.documentElement.style.setProperty('--fs',s+'px');toast('Text size '+s+'px')}
function logout(){localStorage.removeItem('mm_user');toast('Logged out (demo)');setTimeout(()=>location.href='login.html',600)}
