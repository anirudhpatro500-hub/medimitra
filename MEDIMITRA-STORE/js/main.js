// MEDIMITRA Store — frontend-only demo, localStorage persistence, no backend.
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function toast(m){let t=$('.toast');if(!t){t=document.createElement('div');t.className='toast';document.body.appendChild(t)}t.textContent=m;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),3400)}
function seed(){return {
 profile:{name:'MedCare Pharmacy',owner:'Demo Store Owner',phone:'+91 98765 43210',email:'owner@medcare.example',address:'123 Health Street, Saheed Nagar, Bhubaneswar 751007',desc:'A trusted neighbourhood pharmacy serving Bhubaneswar with care.',hours:'Mon–Sat 8 AM–10 PM · Sun 9 AM–2 PM'},
 branches:[{id:1,name:'Saheed Nagar (Main)',city:'Bhubaneswar',phone:'9876543210'},{id:2,name:'Patia Branch',city:'Bhubaneswar',phone:'8765432109'}],
 medicines:[
  {id:1,name:'Paracetamol 500mg',brand:'Crocin',generic:'Paracetamol',cat:'Pain & Fever',mfr:'GSK (sample)',strength:'500mg',form:'Tablet',pack:'15 tablets',rx:'OTC',qty:120,min:30,expiry:'2027-06'},
  {id:2,name:'Dolo 650',brand:'Dolo',generic:'Paracetamol',cat:'Pain & Fever',mfr:'Micro Labs (sample)',strength:'650mg',form:'Tablet',pack:'15 tablets',rx:'OTC',qty:18,min:30,expiry:'2026-11'},
  {id:3,name:'Cetirizine 10mg',brand:'Cetzine',generic:'Cetirizine',cat:'Allergy',mfr:'Sample',strength:'10mg',form:'Tablet',pack:'10 tablets',rx:'OTC',qty:64,min:20,expiry:'2027-02'},
  {id:4,name:'Azithromycin 500mg',brand:'Azee',generic:'Azithromycin',cat:'Antibiotic',mfr:'Sample',strength:'500mg',form:'Tablet',pack:'3 tablets',rx:'Prescription',qty:0,min:15,expiry:'2026-09'},
  {id:5,name:'Metformin 500mg',brand:'Glycomet',generic:'Metformin',cat:'Diabetes Care',mfr:'Sample',strength:'500mg',form:'Tablet',pack:'20 tablets',rx:'Prescription',qty:85,min:25,expiry:'2027-08'},
  {id:6,name:'ORS Sachet',brand:'Electral',generic:'ORS',cat:'Digestive Care',mfr:'Sample',strength:'21.5g',form:'Sachet',pack:'1 sachet',rx:'OTC',qty:200,min:50,expiry:'2027-12'},
  {id:7,name:'Insulin Glargine',brand:'Lantus',generic:'Insulin',cat:'Diabetes Care',mfr:'Sample',strength:'100IU/ml',form:'Injection',pack:'3ml',rx:'Prescription',qty:9,min:10,expiry:'2026-08'}],
 history:[{date:'2026-12-22',med:'Paracetamol 500mg',change:'+50',note:'Supplier delivery (demo)'},{date:'2026-12-21',med:'Dolo 650',change:'-12',note:'Counter sales (demo)'}],
 enquiries:[
  {id:'ENQ-1001',med:'Dolo 650',date:'2026-12-23',msg:'Is Dolo 650 available today evening?',status:'New'},
  {id:'ENQ-1002',med:'Insulin Glargine',date:'2026-12-22',msg:'Do you have insulin in stock? I have a prescription.',status:'Viewed'},
  {id:'ENQ-1003',med:'ORS Sachet',date:'2026-12-21',msg:'Need 10 ORS sachets for home.',status:'Resolved'}],
 staff:[{id:1,name:'Demo Owner',mobile:'9999999999',role:'Owner',branch:'Saheed Nagar (Main)',status:'Active'},
        {id:2,name:'Priya Sahoo (sample)',mobile:'9876501234',role:'Manager',branch:'Patia Branch',status:'Active'},
        {id:3,name:'Amit Das (sample)',mobile:'8765401234',role:'Staff',branch:'Saheed Nagar (Main)',status:'Active'}],
 notifications:[
  {id:1,text:'🔔 New enquiry ENQ-1001 for Dolo 650',read:false},{id:2,text:'⚠️ Low stock: Dolo 650 (18 left)',read:false},
  {id:3,text:'⏰ Expiry reminder: Insulin Glargine expires 2026-08',read:false},{id:4,text:'✅ Profile updated (demo)',read:true}]
}}
function DB(){try{const d=JSON.parse(localStorage.getItem('mm_store'));if(d&&d.medicines)return d}catch{} const s=seed();localStorage.setItem('mm_store',JSON.stringify(s));return s}
function save(d){localStorage.setItem('mm_store',JSON.stringify(d))}
function resetDemo(){if(confirm('Reset all demo data to sample defaults?')){localStorage.removeItem('mm_store');toast('Demo data reset');setTimeout(()=>location.reload(),600)}}
function stockBadge(m){if(m.qty===0)return '<span class="badge red">Out of stock</span>';if(m.qty<=m.min)return '<span class="badge amber">Low stock</span>';return '<span class="badge">In stock</span>'}
function exportCSV(name,rows){const csv=rows.map(r=>r.map(x=>`"${String(x).replace(/"/g,'""')}"`).join(',')).join('\n');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download=name;a.click();toast('CSV downloaded (demo data)')}
document.addEventListener('DOMContentLoaded',()=>{
 const ham=$('#hamburger');if(ham)ham.onclick=()=>$('.sidebar')?.classList.toggle('open');
 const d=DB();
 // dashboard KPIs
 const kpi=$('#kpis');if(kpi){const low=d.medicines.filter(m=>m.qty<=m.min).length;
  kpi.innerHTML=[['👁️ Profile views (sample)','1,248'],['📞 Contact clicks','386'],['💊 Medicine records',d.medicines.length],['✉️ Enquiries',d.enquiries.length],['⚠️ Low-stock items',low],['🏪 Branches',d.branches.length]]
  .map(x=>`<div class="card"><p class="muted" style="margin:0">${x[0]}</p><div class="kpi">${x[1]}</div></div>`).join('')}
 const recent=$('#recentEnq');if(recent)recent.innerHTML=d.enquiries.map(e=>`<p><b>${e.id}</b> · ${esc(e.med)} <span class="badge ${e.status==='New'?'amber':''}">${e.status}</span><br><span class="muted small">${esc(e.msg)}</span></p>`).join('');
 const alerts=$('#stockAlerts');if(alerts)alerts.innerHTML=d.medicines.filter(m=>m.qty<=m.min).map(m=>`<p>⚠️ <b>${esc(m.name)}</b> — ${m.qty} left (min ${m.min}) ${stockBadge(m)}</p>`).join('')||'<p>No alerts 🎉</p>';
 renderMeds();renderInventory();renderHistory();renderEnquiries();renderStaff();renderBranches();renderNotifs();
 const prof=$('#profileForm');if(prof){Object.entries(d.profile).forEach(([k,v])=>{const el=prof.querySelector(`[name=${k}]`);if(el)el.value=v});
  prof.onsubmit=e=>{e.preventDefault();Object.keys(d.profile).forEach(k=>{const el=prof.querySelector(`[name=${k}]`);if(el)d.profile[k]=el.value});save(d);toast('Profile saved — public listing preview updated (demo)');renderPreview()};renderPreview()}
 $$('form[data-demo]').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();if(!f.checkValidity()){f.reportValidity();return}
   const out=f.querySelector('.form-out');if(out)out.innerHTML=`<div class="alert alert-green">${esc(f.dataset.demo)}</div>`;toast(f.dataset.demo)}));
});
function renderPreview(){const el=$('#listingPreview');if(!el)return;const p=DB().profile;
 el.innerHTML=`<div class="card pharm"><div class="thumb">✚</div><div><h3>${esc(p.name)} <span class="badge amber">SAMPLE</span></h3><p class="muted">📍 ${esc(p.address)}<br>📞 ${esc(p.phone)} · 🕐 ${esc(p.hours)}</p><p>${esc(p.desc)}</p><a class="btn btn-primary btn-sm" href="tel:${p.phone.replace(/[^+\d]/g,'')}">📞 Call Pharmacy</a></div></div>`}
function renderMeds(){const el=$('#medTable');if(!el)return;const d=DB();const q=($('#medSearch')?.value||'').toLowerCase();const cat=$('#medCatFilter')?.value||'All';
 let list=d.medicines.filter(m=>(cat==='All'||m.cat===cat)&&(!q||(m.name+m.brand+m.generic).toLowerCase().includes(q)));
 el.innerHTML=list.length?list.map(m=>`<tr><td><b>${esc(m.name)}</b><br><span class="small muted">${esc(m.brand)} · ${esc(m.generic)}</span></td><td>${esc(m.cat)}</td><td>${esc(m.strength)} ${esc(m.form)}</td><td>${esc(m.rx)}</td><td>${m.qty} ${stockBadge(m)}</td>
 <td><button class="btn btn-sm" onclick="editMed(${m.id})">Edit</button> <button class="btn btn-sm btn-red" onclick="delMed(${m.id})">Delete</button></td></tr>`).join('')
 :'<tr><td colspan="6">No medicines match. Add one →</td></tr>'}
function editMed(id){const d=DB();const m=d.medicines.find(x=>x.id===id);const name=prompt('Medicine name',m.name);if(!name)return;m.name=name;
 const qty=prompt('Quantity',m.qty);if(qty!==null&&+qty>=0)m.qty=+qty;save(d);renderMeds();toast('Medicine updated (demo)')}
function delMed(id){if(!confirm('Delete this medicine (demo)?'))return;const d=DB();d.medicines=d.medicines.filter(m=>m.id!==id);save(d);renderMeds();toast('Deleted')}
function addMedForm(f){const d=DB();const g=n=>f.querySelector(`[name=${n}]`).value.trim();
 d.medicines.push({id:Date.now(),name:g('name'),brand:g('brand'),generic:g('generic'),cat:g('cat'),mfr:g('mfr'),strength:g('strength'),form:g('form'),pack:g('pack'),rx:g('rx'),qty:+g('qty')||0,min:+g('min')||10,expiry:g('expiry')});
 save(d);toast('Medicine added (demo)');setTimeout(()=>location.href='medicines.html',700);return false}
function renderInventory(){const el=$('#invTable');if(!el)return;const d=DB();
 el.innerHTML=d.medicines.map(m=>`<tr><td><b>${esc(m.name)}</b><br><span class="small muted">Expiry ${esc(m.expiry)}</span></td><td>${m.qty}</td><td>${m.min}</td><td>${stockBadge(m)}</td>
 <td><button class="btn btn-sm" onclick="adjustStock(${m.id},10)">+10</button> <button class="btn btn-sm" onclick="adjustStock(${m.id},-1)">−1</button>
 <button class="btn btn-sm" onclick="setStock(${m.id})">Set Qty</button> <button class="btn btn-sm btn-red" onclick="adjustStock(${m.id},-${m.qty})">Out of Stock</button></td></tr>`).join('')}
function logHistory(d,med,change,note){d.history.unshift({date:new Date().toISOString().slice(0,10),med,change:(change>0?'+':'')+change,note})}
function adjustStock(id,delta){const d=DB();const m=d.medicines.find(x=>x.id===id);const next=m.qty+delta;
 if(next<0){toast('Quantity cannot go below zero');return}m.qty=next;logHistory(d,m.name,delta,'Demo stock update');save(d);renderInventory();toast(m.name+': now '+m.qty)}
function setStock(id){const d=DB();const m=d.medicines.find(x=>x.id===id);const v=prompt('New quantity for '+m.name,m.qty);if(v===null)return;
 const n=+v;if(isNaN(n)||n<0){toast('Enter a valid quantity ≥ 0');return}logHistory(d,m.name,n-m.qty,'Manual set (demo)');m.qty=n;save(d);renderInventory()}
function renderHistory(){const el=$('#historyTable');if(!el)return;el.innerHTML=DB().history.map(h=>`<tr><td>${h.date}</td><td>${esc(h.med)}</td><td><b>${esc(h.change)}</b></td><td>${esc(h.note)}</td></tr>`).join('')}
function renderEnquiries(){const el=$('#enqTable');if(!el)return;el.innerHTML=DB().enquiries.map(e=>`<tr><td><b>${e.id}</b></td><td>${esc(e.med)}</td><td>${e.date}</td><td>${esc(e.msg)}</td>
 <td><span class="badge ${e.status==='New'?'amber':e.status==='Resolved'?'':'grey'}">${e.status}</span></td>
 <td><a class="btn btn-sm" href="enquiry-details.html?id=${e.id}">View</a> <button class="btn btn-sm" onclick="enqStatus('${e.id}','Resolved')">Resolve</button></td></tr>`).join('')}
function enqStatus(id,s){const d=DB();d.enquiries.find(e=>e.id===id).status=s;save(d);renderEnquiries();toast(id+' → '+s+' (demo, not sent to customer)')}
function renderStaff(){const el=$('#staffTable');if(!el)return;el.innerHTML=DB().staff.map(s=>`<tr><td><b>${esc(s.name)}</b></td><td>${esc(s.mobile)}</td><td>${esc(s.role)}</td><td>${esc(s.branch)}</td><td>${esc(s.status)}</td>
 <td><button class="btn btn-sm" onclick="toggleStaff(${s.id})">${s.status==='Active'?'Deactivate':'Activate'}</button> <button class="btn btn-sm btn-red" onclick="delStaff(${s.id})">Delete</button></td></tr>`).join('')}
function toggleStaff(id){const d=DB();const s=d.staff.find(x=>x.id===id);s.status=s.status==='Active'?'Inactive':'Active';save(d);renderStaff()}
function delStaff(id){if(!confirm('Delete staff member (demo)?'))return;const d=DB();d.staff=d.staff.filter(s=>s.id!==id);save(d);renderStaff()}
function addStaff(){const name=prompt('Staff name');if(!name)return;const mobile=prompt('Mobile (10 digits)','9876543210');const role=prompt('Role: Owner / Manager / Staff','Staff');
 const d=DB();d.staff.push({id:Date.now(),name,mobile,role:role||'Staff',branch:d.branches[0].name,status:'Active'});save(d);renderStaff();toast('Staff added (demo — no real access security)')}
function renderBranches(){const el=$('#branchList');if(!el)return;el.innerHTML=DB().branches.map(b=>`<div class="card"><h3>🏪 ${esc(b.name)}</h3><p class="muted">${esc(b.city)} · 📞 ${esc(b.phone)}</p>
 <div class="actions"><button class="btn btn-sm btn-primary" onclick="toast('Selected branch: ${esc(b.name)} (demo)')">Select Branch</button>
 <button class="btn btn-sm" onclick="editBranch(${b.id})">Edit</button><button class="btn btn-sm btn-red" onclick="delBranch(${b.id})">Delete</button></div></div>`).join('')}
function addBranch(){const name=prompt('Branch name');if(!name)return;const d=DB();d.branches.push({id:Date.now(),name,city:prompt('City','Bhubaneswar')||'',phone:prompt('Phone','9876543210')||''});save(d);renderBranches();toast('Branch added (demo)')}
function editBranch(id){const d=DB();const b=d.branches.find(x=>x.id===id);const n=prompt('Branch name',b.name);if(n)b.name=n;save(d);renderBranches()}
function delBranch(id){if(!confirm('Delete branch (demo)?'))return;const d=DB();d.branches=d.branches.filter(b=>b.id!==id);save(d);renderBranches()}
function renderNotifs(){const el=$('#notifList');if(!el)return;const d=DB();
 el.innerHTML=d.notifications.length?d.notifications.map(n=>`<div class="card" style="${n.read?'opacity:.65':''}"><p>${esc(n.text)} ${n.read?'<span class="badge grey">Read</span>':'<span class="badge amber">New</span>'}</p>
 <div class="actions"><button class="btn btn-sm" onclick="readNotif(${n.id})">Mark read</button><button class="btn btn-sm btn-red" onclick="delNotif(${n.id})">Delete</button></div></div>`).join(''):'<div class="card">No notifications.</div>'}
function readNotif(id){const d=DB();d.notifications.find(n=>n.id===id).read=true;save(d);renderNotifs()}
function delNotif(id){const d=DB();d.notifications=d.notifications.filter(n=>n.id!==id);save(d);renderNotifs()}
function markAllRead(){const d=DB();d.notifications.forEach(n=>n.read=true);save(d);renderNotifs();toast('All marked read')}
function storeLogout(){localStorage.removeItem('mm_store_user');toast('Logged out (demo)');setTimeout(()=>location.href='login.html',600)}
