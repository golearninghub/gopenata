/* Lokasi teman (live): berbagi posisi terkini dengan teman pilihan, atas persetujuan pemilik lokasi.
   Database (fitur-lokasi.sql) yang menegakkan aturan: hanya teman yang diizinkan, hanya selama masih
   berteman dan belum kedaluwarsa, dan hanya posisi terakhir (tanpa riwayat perjalanan).
   Live: pengirim mengirim setiap pindah ≥10 m atau tiap 15 detik; penerima menerima lewat Supabase Realtime
   dan penanda di peta bergeser tanpa memuat ulang halaman. */
window.AH_LOKASI=function(){
const {$,esc}=AH;const root=$('#lokRoot');if(!root||!DB.ok||!DB.user)return;
const sb=DB.sb,me=DB.user.id;
let ubah=false,teman=[],prof={},izinKeluar=new Set(),izinMasuk=new Set(),rows=[],mine=null,watch=null,last=null,hb=null,habis=null,
 map=null,lyr=null,mk={},ikuti=null,ch=null,galat='',pos=null,poll=null,tick=null,wl=null,lastEv=0;
const cfg=()=>DB.get('lok_bagi',{aktif:false});
const DUR=[['60','1 jam'],['240','4 jam'],['480','8 jam'],['1440','24 jam'],['0','Sampai saya hentikan']];
const KIRIM_M=10,KIRIM_MS=15000,DETAK_MS=30000,POLL_MS=15000;

/* ---------- penanda di bilah atas saat lokasi sedang dibagikan ---------- */
const tb=document.querySelector('.topbar');
if(tb&&!$('#lokPill'))tb.insertAdjacentHTML('beforeend','<a id="lokPill" class="lokpill" href="#lokasi" hidden><i></i><span>Lokasi live dibagikan</span></a>');
const pill=()=>{const p=$('#lokPill');if(p)p.hidden=watch===null};

/* ---------- jarak & waktu ---------- */
const jarak=(a,b)=>{const R=6371e3,r=x=>x*Math.PI/180,dLa=r(b.lat-a.lat),dLo=r(b.lng-a.lng),h=Math.sin(dLa/2)**2+Math.cos(r(a.lat))*Math.cos(r(b.lat))*Math.sin(dLo/2)**2;return 2*R*Math.asin(Math.sqrt(h))};
const fmtJ=m=>m<1000?Math.round(m)+' m':(m/1000).toFixed(m<10000?1:0).replace('.',',')+' km';
const detik=t=>(Date.now()-new Date(t))/1000;
const lalu=t=>{const s=Math.max(0,detik(t));return s<10?'baru saja':s<60?Math.floor(s)+' detik lalu':s<3600?Math.floor(s/60)+' menit lalu':s<86400?Math.floor(s/3600)+' jam lalu':new Date(t).toLocaleString('id-ID',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})};
const jam=t=>new Date(t).toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'});
const status=t=>{const s=detik(t);return s<90?['live','LIVE']:s<900?['jeda','Jeda']:['lama','Tidak aktif']};

/* ---------- data ---------- */
async function muat(){galat='';
 const {data:t,error:e1}=await sb.from('teman').select('*').or(`peminta.eq.${me},penerima.eq.${me}`).eq('status','diterima');
 if(e1){galat=e1.message;return}
 teman=(t||[]).map(r=>r.peminta===me?r.penerima:r.peminta);
 const baru=teman.filter(id=>!prof[id]);if(baru.length){const {data:p}=await sb.from('profiles').select('id,nama,kampus').in('id',baru);(p||[]).forEach(x=>prof[x.id]=x)}
 const {data:iz,error:e2}=await sb.from('lokasi_izin').select('*');
 if(e2){galat=/lokasi_izin|relation|schema cache/i.test(e2.message)?'TABEL':e2.message;return}
 izinKeluar=new Set((iz||[]).filter(x=>x.pemilik===me).map(x=>x.penonton));izinMasuk=new Set((iz||[]).filter(x=>x.penonton===me).map(x=>x.pemilik));
 const {data:l,error:e3}=await sb.from('lokasi').select('*');
 if(e3){galat=/lokasi|relation|schema cache/i.test(e3.message)?'TABEL':e3.message;return}
 mine=(l||[]).find(x=>x.user_id===me)||null;rows=(l||[]).filter(x=>x.user_id!==me&&teman.includes(x.user_id)&&izinMasuk.has(x.user_id)&&(!x.sampai||new Date(x.sampai)>new Date()))}
const nama=id=>(prof[id]&&prof[id].nama)||'Teman';

/* ---------- berbagi lokasi saya (pengirim) ---------- */
async function kirim(p,paksa){
 const c=cfg(),now=Date.now();pos={lat:p.coords.latitude,lng:p.coords.longitude,akurasi:Math.round(p.coords.accuracy||0)};
 geserSaya();
 if(!paksa&&last&&jarak(last,pos)<KIRIM_M&&now-last.t<KIRIM_MS)return;
 last=Object.assign({t:now},pos);
 const row={user_id:me,lat:pos.lat,lng:pos.lng,akurasi:pos.akurasi,catatan:(c.catatan||'').slice(0,80)||null,updated_at:new Date().toISOString(),sampai:c.sampai||null};
 const {error}=await sb.from('lokasi').upsert(row);if(!error){mine=row;info()}else infoGalat('Lokasi gagal dikirim: '+error.message)}
const ambil=()=>navigator.geolocation.getCurrentPosition(p=>kirim(p,true),()=>{},{enableHighAccuracy:true,maximumAge:5000,timeout:20000});
function mulaiPantau(){if(watch!==null)return;if(!('geolocation' in navigator)){infoGalat('Perangkat atau browser ini tidak mendukung lokasi.');return}
 watch=navigator.geolocation.watchPosition(p=>kirim(p),e=>{infoGalat(e.code===1?'Izin lokasi ditolak. Buka pengaturan situs di browser, izinkan Lokasi untuk situs ini, lalu coba lagi.':e.code===3?'GPS lambat merespons. Pastikan GPS aktif dan coba di tempat terbuka.':'Lokasi belum bisa dibaca. Pastikan GPS aktif.');if(e.code===1)berhenti()},{enableHighAccuracy:true,maximumAge:0,timeout:30000});
 clearInterval(hb);hb=setInterval(ambil,DETAK_MS); // detak: posisi & waktu tetap segar walau tidak bergerak
 aturHabis();kunciLayar();pill()}
function aturHabis(){const c=cfg();clearTimeout(habis);if(c.sampai){const ms=new Date(c.sampai)-Date.now();if(ms<=0){berhenti();return}habis=setTimeout(berhenti,Math.min(ms,2147483000))}}
async function kunciLayar(){if(!cfg().layar||watch===null||!('wakeLock' in navigator)||document.hidden)return;try{if(!wl||wl.released)wl=await navigator.wakeLock.request('screen')}catch(e){}}
function lepasLayar(){try{wl&&wl.release()}catch(e){}wl=null}
document.addEventListener('visibilitychange',()=>{if(document.hidden)return;if(watch!==null){ambil();kunciLayar()}if(location.hash==='#lokasi')segarkan()});
async function mulai(pilih,menit,catatan){
 const sampai=+menit?new Date(Date.now()+menit*60000).toISOString():null;
 DB.set('lok_bagi',Object.assign({},cfg(),{aktif:true,sampai,catatan,teman:pilih}));
 await sb.from('lokasi_izin').delete().eq('pemilik',me);
 if(pilih.length){const {error}=await sb.from('lokasi_izin').insert(pilih.map(id=>({pemilik:me,penonton:id})));if(error){infoGalat('Izin gagal disimpan: '+error.message);return}}
 izinKeluar=new Set(pilih);ubah=false;last=null;if(watch===null)mulaiPantau();else{aturHabis();ambil()}render()}
async function berhenti(){ubah=false;if(watch!==null)navigator.geolocation.clearWatch(watch);watch=null;clearInterval(hb);clearTimeout(habis);last=null;lepasLayar();
 DB.set('lok_bagi',Object.assign({},cfg(),{aktif:false,sampai:null}));
 await sb.from('lokasi').delete().eq('user_id',me);await sb.from('lokasi_izin').delete().eq('pemilik',me);mine=null;izinKeluar=new Set();pill();if(location.hash==='#lokasi')render()}
function infoGalat(m){const el=$('#lokErr');if(el){el.textContent=m;el.hidden=false}}
function info(){const el=$('#lokInfo');if(!el||!mine)return;el.innerHTML=`Terkirim <span data-t="${mine.updated_at}">${lalu(mine.updated_at)}</span>${mine.akurasi?` · akurasi ±${mine.akurasi} m`:''}`}

/* ---------- peta (Leaflet + OpenStreetMap, dimuat saat dibutuhkan) ---------- */
let leafletP=null;
function muatLeaflet(){if(window.L)return Promise.resolve(true);if(leafletP)return leafletP;
 const CDN=['https://unpkg.com/leaflet@1.9.4/dist/','https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/'];
 leafletP=new Promise(res=>{let i=0;const coba=()=>{if(i>=CDN.length){res(false);return}const base=CDN[i++];
  const l=document.createElement('link');l.rel='stylesheet';l.href=base+'leaflet.css';document.head.appendChild(l);
  const s=document.createElement('script');s.src=base+'leaflet.js';const t=setTimeout(()=>{s.onload=s.onerror=null;coba()},8000);
  s.onload=()=>{clearTimeout(t);res(!!window.L)};s.onerror=()=>{clearTimeout(t);coba()};document.head.appendChild(s)};coba()});
 return leafletP}
const ikon=(t,saya)=>L.divIcon({className:'lokmk'+(saya?' me':''),html:`<span>${esc(t.slice(0,1).toUpperCase())}</span>`,iconSize:[34,34],iconAnchor:[17,17]});
const popup=r=>`<b>${esc(nama(r.user_id))}</b><br>${r.catatan?esc(r.catatan)+'<br>':''}<small>${lalu(r.updated_at)}</small>`;
async function peta(){const box=$('#lokMap');if(!box)return;
 const ok=await muatLeaflet();if(!ok){box.innerHTML='<p class="muted" style="padding:16px">Peta tidak dapat dimuat di jaringan ini. Lokasi teman di atas tetap bisa dibuka lewat tombol Google Maps.</p>';box.classList.add('nomap');return}
 if(!map||map.getContainer()!==box){if(map)map.remove();map=L.map(box).setView([-7.56,110.82],12);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© OpenStreetMap'}).addTo(map);lyr=L.layerGroup().addTo(map)}
 lyr.clearLayers();mk={};const pts=[];
 if(pos){mk[me]={m:L.marker([pos.lat,pos.lng],{icon:ikon('Saya',true)}).addTo(lyr).bindPopup('Lokasi saya')};pts.push([pos.lat,pos.lng])}
 rows.forEach(r=>{mk[r.user_id]={m:L.marker([r.lat,r.lng],{icon:ikon(nama(r.user_id))}).addTo(lyr).bindPopup(popup(r)),c:L.circle([r.lat,r.lng],{radius:r.akurasi||0,weight:1,color:'#16a35a',fillOpacity:.08}).addTo(lyr)};pts.push([r.lat,r.lng])});
 setTimeout(()=>map.invalidateSize(),60);
 if(ikuti&&rows.find(r=>r.user_id===ikuti)){const r=rows.find(x=>x.user_id===ikuti);map.setView([r.lat,r.lng],17)}
 else if(pts.length===1)map.setView(pts[0],15);else if(pts.length>1)map.fitBounds(pts,{padding:[40,40],maxZoom:16})}
function geserSaya(){if(!map||!pos)return;if(mk[me])mk[me].m.setLatLng([pos.lat,pos.lng]);else mk[me]={m:L.marker([pos.lat,pos.lng],{icon:ikon('Saya',true)}).addTo(lyr).bindPopup('Lokasi saya')}}
/* Perbarui satu teman tanpa memuat ulang halaman: penanda, lingkar akurasi, dan teks di daftar. */
function geser(r){const i=rows.findIndex(x=>x.user_id===r.user_id);if(i<0)return false;rows[i]=Object.assign({},rows[i],r);r=rows[i];
 const m=mk[r.user_id];if(m){m.m.setLatLng([r.lat,r.lng]);m.m.setPopupContent(popup(r));if(m.c){m.c.setLatLng([r.lat,r.lng]);m.c.setRadius(r.akurasi||0)}}
 if(map&&ikuti===r.user_id)map.panTo([r.lat,r.lng],{animate:true});
 const el=root.querySelector(`[data-uid="${r.user_id}"]`);if(el){const q=s=>el.querySelector(s);
  q('[data-t]').dataset.t=r.updated_at;q('.lokcat').textContent=r.catatan||'';q('.lokcat').hidden=!r.catatan;
  q('.lokjar').textContent=pos?' · '+fmtJ(jarak(pos,r))+' dari Anda':'';q('.lokak').textContent=r.akurasi?' · ±'+r.akurasi+' m':'';
  q('[data-gm]').href=`https://www.google.com/maps?q=${r.lat},${r.lng}`;q('[data-rt]').href=`https://www.google.com/maps/dir/?api=1&destination=${r.lat},${r.lng}`;
  el.classList.remove('lokflash');void el.offsetWidth;el.classList.add('lokflash')}
 detakUI();return true}
function detakUI(){root.querySelectorAll('[data-t]').forEach(s=>{s.textContent=lalu(s.dataset.t)});
 root.querySelectorAll('[data-uid]').forEach(el=>{const t=el.querySelector('[data-t]'),b=el.querySelector('.lokst');if(t&&b){const [c,n]=status(t.dataset.t);b.className='lokst '+c;b.textContent=n}})}
function fokus(uid){const r=rows.find(x=>x.user_id===uid);if(!r)return;if(map){map.setView([r.lat,r.lng],17);mk[uid]&&mk[uid].m.openPopup();$('#lokMap').scrollIntoView({behavior:'smooth',block:'center'})}else window.open(`https://www.google.com/maps?q=${r.lat},${r.lng}`,'_blank','noopener')}

/* ---------- tampilan ---------- */
function render(){
 if(galat==='TABEL'){root.innerHTML=`<div class="card pad"><h3>Fitur lokasi belum aktif di database</h3><p>Admin perlu menjalankan <b>fitur-lokasi.sql</b> sekali di Supabase → SQL Editor → New query → Run, lalu muat ulang halaman ini.</p></div>`;return}
 if(galat){root.innerHTML=`<div class="card pad"><p class="err">${esc(galat)}</p><div class="btns"><button id="lokCoba">Coba lagi</button></div></div>`;$('#lokCoba').onclick=buka;return}
 const c=cfg(),aktif=watch!==null&&!ubah,keluar=[...izinKeluar].filter(id=>teman.includes(id));
 root.innerHTML=`<div class="kwarn lokpriv"><div><b>Privasi Anda yang menentukan.</b> Lokasi hanya terlihat oleh teman yang Anda pilih, hanya posisi terakhir yang disimpan (tanpa riwayat perjalanan), dan bisa dihentikan kapan saja. Admin pun tidak bisa melihatnya.</div></div>
 <div class="g2">
 <div class="card pad"><h3>Lokasi saya</h3>
 ${aktif?`<div class="lokon"><i></i><div><b>Live, sedang dibagikan</b> ke ${keluar.length} teman${c.sampai?' sampai pukul '+jam(c.sampai):' sampai Anda hentikan'}<div class="small" id="lokInfo">Menunggu sinyal GPS…</div></div></div>
  <p class="small" style="margin:10px 0 4px">Terlihat oleh: ${keluar.map(id=>esc(nama(id))).join(', ')||'belum ada teman'}</p>
  ${'wakeLock' in navigator?`<label class="chk"><input type="checkbox" id="lokLayar" ${c.layar?'checked':''}> Jaga layar tetap menyala agar lokasi terus live</label>`:''}
  <p class="small">Lokasi dikirim setiap Anda berpindah sekitar 10 meter dan paling lambat tiap 30 detik. Di HP, browser menghentikan GPS saat layar terkunci atau situs ditutup; begitu dibuka lagi, lokasi langsung diperbarui.</p>
  <label for="lokCat">Status singkat (opsional)</label><div class="row" style="grid-template-columns:minmax(0,1fr) auto"><input id="lokCat" maxlength="80" value="${esc(c.catatan||'')}" placeholder="contoh: di apotek beli vitamin"><button class="ghost" id="lokCatS">Perbarui</button></div>
  <div class="btns"><button class="lokstop" id="lokStop">Hentikan berbagi lokasi</button><button class="ghost" id="lokUbah">Ubah teman atau durasi</button></div>`
 :teman.length?`<p class="muted">Pilih teman yang boleh melihat lokasi Anda.</p><div class="kq lokpick">${teman.map(id=>`<label class="chk"><input type="checkbox" value="${id}" ${(c.teman||[]).includes(id)?'checked':''}> ${esc(nama(id))}${izinMasuk.has(id)?' <span class="tag kt0">membagikan ke Anda</span>':''}</label>`).join('')}</div>
  <div class="row"><div><label for="lokDur">Durasi</label><select id="lokDur">${DUR.map(([v,n])=>`<option value="${v}" ${v==='240'?'selected':''}>${n}</option>`).join('')}</select></div><div><label for="lokCat">Status singkat (opsional)</label><input id="lokCat" maxlength="80" value="${esc(c.catatan||'')}" placeholder="contoh: belanja di pasar"></div></div>
  <p class="fieldfb no" id="lokE"></p><div class="btns"><button id="lokMulai">${watch!==null?'Simpan perubahan':'Mulai bagikan lokasi live'}</button>${watch!==null?'<button class="ghost" id="lokBatal">Batal</button>':''}</div>`
 :`<p class="muted">Anda belum punya teman. Tambahkan teman dengan ID 6 digit terlebih dahulu.</p><div class="btns"><a class="btn" href="#teman">Buka Teman &amp; chat</a></div>`}
 <p class="err" id="lokErr" hidden></p></div>
 <div class="card pad"><h3>Teman yang membagikan ke Anda</h3>${rows.length?`<div class="loklist">${rows.map(r=>{const [sc,sn]=status(r.updated_at);return `<div data-uid="${r.user_id}"><span class="lokav">${esc(nama(r.user_id).slice(0,1).toUpperCase())}</span><div style="min-width:0;flex:1"><b>${esc(nama(r.user_id))}</b> <span class="lokst ${sc}">${sn}</span><div class="lokcat" ${r.catatan?'':'hidden'}>${esc(r.catatan||'')}</div><div class="small"><span data-t="${r.updated_at}">${lalu(r.updated_at)}</span><span class="lokak">${r.akurasi?' · ±'+r.akurasi+' m':''}</span><span class="lokjar">${pos?' · '+fmtJ(jarak(pos,r))+' dari Anda':''}</span>${r.sampai?' · sampai '+jam(r.sampai):''}</div>
  <div class="btns" style="margin-top:8px"><button class="sm" data-f="${r.user_id}">Lihat di peta</button><button class="sm ghost" data-ik="${r.user_id}" aria-pressed="${ikuti===r.user_id}">${ikuti===r.user_id?'Berhenti mengikuti':'Ikuti live'}</button><a class="btn sm ghost" data-gm target="_blank" rel="noopener" href="https://www.google.com/maps?q=${r.lat},${r.lng}">Google Maps</a><a class="btn sm ghost" data-rt target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=${r.lat},${r.lng}">Rute</a></div></div></div>`}).join('')}</div>`
  :`<p class="muted">Belum ada teman yang membagikan lokasinya ke Anda. Lokasi teman muncul di sini setelah ia memilih Anda di fitur ini.</p>`}
  <p class="small" style="margin-top:10px">LIVE berarti posisi diperbarui dalam 90 detik terakhir.</p>
  ${[...izinMasuk].length?`<p class="small" style="margin-top:12px">Ingin berhenti menerima lokasi seseorang? ${[...izinMasuk].map(id=>`<button class="sm ghost" data-x="${id}">Berhenti melihat ${esc(nama(id))}</button>`).join(' ')}</p>`:''}</div>
 </div>
 <div class="card pad" style="margin-top:18px"><div class="lokmaphead"><h3 style="margin:0">Peta live</h3><button class="sm ghost" id="lokSegar">Segarkan</button></div><div id="lokMap" class="lokmap"></div><p class="src">Peta © kontributor OpenStreetMap.</p></div>`;
 const q=s=>root.querySelector(s);
 if(q('#lokMulai'))q('#lokMulai').onclick=()=>{const pilih=[...root.querySelectorAll('.lokpick input:checked')].map(x=>x.value);if(!pilih.length){q('#lokE').textContent='Pilih minimal satu teman.';return}mulai(pilih,q('#lokDur').value,q('#lokCat').value.trim())};
 if(q('#lokBatal'))q('#lokBatal').onclick=()=>{ubah=false;render()};
 if(q('#lokStop'))q('#lokStop').onclick=berhenti;
 if(q('#lokUbah'))q('#lokUbah').onclick=()=>{ubah=true;render()};
 if(q('#lokLayar'))q('#lokLayar').onchange=e=>{DB.set('lok_bagi',Object.assign({},cfg(),{layar:e.target.checked}));if(e.target.checked)kunciLayar();else lepasLayar()};
 if(q('#lokCatS'))q('#lokCatS').onclick=()=>{const c2=Object.assign({},cfg(),{catatan:q('#lokCat').value.trim()});DB.set('lok_bagi',c2);if(mine)sb.from('lokasi').update({catatan:c2.catatan||null,updated_at:new Date().toISOString()}).eq('user_id',me).then(()=>{mine.catatan=c2.catatan});q('#lokCatS').textContent='Tersimpan'};
 root.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>fokus(b.dataset.f));
 root.querySelectorAll('[data-ik]').forEach(b=>b.onclick=()=>{ikuti=ikuti===b.dataset.ik?null:b.dataset.ik;root.querySelectorAll('[data-ik]').forEach(x=>{const on=x.dataset.ik===ikuti;x.setAttribute('aria-pressed',on);x.textContent=on?'Berhenti mengikuti':'Ikuti live'});if(ikuti)fokus(ikuti)});
 root.querySelectorAll('[data-x]').forEach(b=>b.onclick=async()=>{await sb.from('lokasi_izin').delete().eq('pemilik',b.dataset.x).eq('penonton',me);await muat();render()});
 q('#lokSegar').onclick=async()=>{await muat();render()};
 info();peta()}

/* Muat ulang data; bila daftar teman yang tampil sama, cukup geser penanda (tanpa render ulang). */
async function segarkan(){const lama=rows.map(r=>r.user_id).sort().join();await muat();if(galat){render();return}
 if(rows.map(r=>r.user_id).sort().join()===lama&&root.querySelector('.loklist,#lokMap'))rows.slice().forEach(r=>geser(r));else render()}
async function buka(){root.innerHTML='<div class="card pad"><p class="muted">Memuat lokasi…</p></div>';await muat();render();langganan();
 clearInterval(poll);poll=setInterval(()=>{if(location.hash!=='#lokasi'||document.hidden)return;if(Date.now()-lastEv>POLL_MS)segarkan()},POLL_MS); // cadangan bila realtime terputus
 clearInterval(tick);tick=setInterval(()=>{if(location.hash==='#lokasi'&&!document.hidden)detakUI()},1000)}
function langganan(){if(ch||galat)return;let t=null;
 ch=sb.channel('lokasi-'+me).on('postgres_changes',{event:'*',schema:'public',table:'lokasi'},pl=>{lastEv=Date.now();const r=pl&&pl.new;
  if(location.hash!=='#lokasi')return;
  if(r&&r.user_id&&r.user_id!==me&&pl.eventType!=='DELETE'&&geser(r))return; // posisi teman bergeser langsung
  clearTimeout(t);t=setTimeout(segarkan,400)}).subscribe()}

AH.pages.lokasi=buka;
/* Lanjutkan berbagi otomatis setelah halaman dimuat ulang, bila masih dalam durasi yang dipilih pemilik. */
const c0=cfg();if(c0.aktif&&(!c0.sampai||new Date(c0.sampai)>new Date()))mulaiPantau();else if(c0.aktif)berhenti();
};
