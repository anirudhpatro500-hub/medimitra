// Central API layer — FastAPI + MongoDB integration point.
// Set window.MEDIMITRA_API_BASE = 'https://your-api.example.com' in production (HTTPS only).
window.MEDIMITRA_API_BASE = window.MEDIMITRA_API_BASE || ''; // empty = demo mode
async function apiFetch(path,opts={}){ if(!window.MEDIMITRA_API_BASE) throw new Error('Demo mode: backend not connected');
  const ctrl=new AbortController(); const t=setTimeout(()=>ctrl.abort(),8000);
  try{const r=await fetch(window.MEDIMITRA_API_BASE+path,{...opts,signal:ctrl.signal,headers:{'Content-Type':'application/json'}});
  if(!r.ok) throw new Error('API '+r.status); return await r.json()} finally{clearTimeout(t)} }
// Future endpoints:
// POST /api/auth/register | POST /api/auth/request-otp | POST /api/auth/verify-otp
// GET /api/medicines | GET /api/medicines/search?q=
// GET /api/pharmacies | GET /api/pharmacies/nearby?lat=&lng= | GET /api/pharmacies/{id}
// GET /api/pharmacies/{id}/medicines | GET /api/availability/search
// GET|PUT /api/customer/profile | GET|POST /api/customer/favorites
