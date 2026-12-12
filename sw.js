/* AnesthHub service worker.
   - File situs: ambil dari internet dulu (agar pembaruan di GitHub langsung terasa), simpan salinannya,
     dan pakai salinan itu hanya saat offline.
   - Pustaka dari CDN dan font: pakai salinan bila ada (jarang berubah).
   - Data Supabase (login, materi, chat, lokasi) TIDAK pernah disimpan di sini. */
const VERSI='anesthhub-20261212a';
const INTI=[
 './',
 'index.html',
 'manifest.webmanifest',
 'icons/ikon-192.png',
 'icons/ikon-512.png',
 'icons/apple-touch-icon.png',
 'css/app.css',
 'css/redesain.css',
 'css/gelap.css',
 'js/config.js',
 'js/db.js',
 'js/sumber.js',
 'js/materi.js',
 'js/latihan.js',
 'js/materi2.js',
 'js/materi-kuliah.js',
 'js/alat3d.js',
 'js/misi.js',
 'js/konten2.js',
 'js/konten.js',
 'js/kesehatan.js',
 'js/sehat.js',
 'js/lokasi.js',
 'js/ujian.js',
 'js/ceklis-data.js',
 'js/ceklis-gambar.js',
 'js/osce-kampus.js',
 'js/osce-bahan.js',
 'js/ceklis.js',
 'js/aktivitas.js',
 'js/kehadiran.js',
 'js/app.js',
 'js/pribadi.js',
 'js/sim.js',
 'js/online.js',
 'js/admin.js',
 'js/banksoal-data.js',
 'js/banksoal.js',
 'js/dash.js',
 'js/gamemhs.js',
 'js/stiker.js',
 'js/sosial.js',
 'js/ui.js',
 'js/boot.js'
];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSI).then(c=>Promise.all(INTI.map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>null)))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSI).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
const CDN=/^https:\/\/(cdn\.jsdelivr\.net|unpkg\.com|cdnjs\.cloudflare\.com|fonts\.googleapis\.com|fonts\.gstatic\.com)\//;
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.origin===location.origin){e.respondWith((r.mode==='navigate'?fetch(r):fetch(r.url,{cache:'no-cache',credentials:'same-origin'})).then(res=>{if(res&&res.ok&&res.type==='basic'){const k=res.clone();caches.open(VERSI).then(c=>c.put(r,k))}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==='navigate'?caches.match('index.html'):Response.error()))));return}
 if(CDN.test(r.url)){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque')){const k=res.clone();caches.open(VERSI).then(c=>c.put(r,k))}return res})))}
});
