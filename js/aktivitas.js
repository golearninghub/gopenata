/* Aktivitas harian, streak api (pribadi dan bersama teman), serta pesan dari admin.
   Butuh fitur-admin-streak.sql di Supabase. Bila belum dijalankan, fitur ini diam saja. */
window.AKT=(function(){
const TZ='Asia/Jakarta';
const hariIni=()=>new Date().toLocaleDateString('sv-SE',{timeZone:TZ});
const geser=(d,n)=>{const x=new Date(d+'T00:00:00Z');x.setUTCDate(x.getUTCDate()+n);return x.toISOString().slice(0,10)};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let siap=true,antre={soal:0,jenis:'aktif'},tm=null,terakhirTandai=0,temanCache=null,notifCh=null;
const ada=()=>siap&&window.DB&&DB.user&&DB.sb;
async function kirim(){tm=null;if(!ada())return;const s=antre.soal,j=antre.jenis;antre={soal:0,jenis:'aktif'};
 try{const {error}=await DB.sb.rpc('catat_aktivitas',{p_soal:s,p_jenis:j});if(error){if(/catat_aktivitas|function|schema cache|404/i.test(error.message||'')||error.code==='PGRST202')siap=false}else temanCache=null}catch(e){}}
const jadwal=(ms)=>{if(!tm)tm=setTimeout(kirim,ms||3000)};
function soal(n,jenis){antre.soal+=Math.max(0,n|0);antre.jenis=jenis||'soal';jadwal()}
function tandai(jenis){const t=Date.now();if(t-terakhirTandai<4*60*1000&&!antre.soal)return;terakhirTandai=t;if(jenis&&!antre.soal)antre.jenis=jenis;jadwal()}

/* ---------- streak ---------- */
function hitungStreak(set){const t=hariIni();let d=set.has(t)?t:geser(t,-1),n=0;while(set.has(d)){n++;d=geser(d,-1)}return n}
function streakBersama(a,b){const t=hariIni();let d=a.has(t)&&b.has(t)?t:geser(t,-1),n=0;while(a.has(d)&&b.has(d)){n++;d=geser(d,-1)}return n}
async function dataTeman(){if(temanCache&&Date.now()-temanCache.t<60000)return temanCache;const me=DB.user.id,dari=geser(hariIni(),-60);
 const {data:tm,error:e1}=await DB.sb.from('teman').select('peminta,penerima,status').eq('status','diterima');if(e1)throw e1;
 const ids=[...new Set((tm||[]).map(r=>r.peminta===me?r.penerima:r.peminta))];
 const {data:ak,error:e2}=await DB.sb.from('aktivitas').select('user_id,tgl,soal').gte('tgl',dari).in('user_id',ids.concat([me]));if(e2)throw e2;
 const per={};(ak||[]).forEach(r=>{(per[r.user_id]=per[r.user_id]||new Map()).set(r.tgl,r.soal)});
 const nama=ids.length&&DB.nama?await DB.nama(ids):{};
 temanCache={t:Date.now(),ids,per,nama};return temanCache}

function titik(set){const t=hariIni(),H=['Min','Sen','Sel','Rab','Kam','Jum','Sab'];return `<div class="apidots">${Array.from({length:7},(_,i)=>{const d=geser(t,i-6),dn=new Date(d+'T00:00:00Z').getUTCDay();return `<span class="${set.has(d)?'on':''}${d===t?' kini':''}" title="${d}"><i></i>${H[dn]}</span>`}).join('')}</div>`}
const api=(n,kecil)=>`<svg class="apiico${n?'':' padam'}${kecil?' kecil':''}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5c1.2 4.4 6 6 6 11.4A6 6 0 0 1 6 13.9c0-2.4 1.2-3.7 2.4-4.8 0 2.2 1.2 3.4 2.3 3.4 0-4.4-1.1-6.6 1.3-10z"/><path class="dalam" d="M12 21a3 3 0 0 0 3-3c0-2.4-2-3.1-2.6-5.2-.9 1.6-3.4 2.4-3.4 5.2a3 3 0 0 0 3 3z"/></svg>`;

async function render(){const el=document.getElementById('apiCard');if(!el||!window.AH||!DB.user)return;
 const lokal=new Set((AH.days&&AH.days())||[]);let srv=null;
 const me=DB.user.id;let td=null;
 if(siap){try{td=await dataTeman();srv=td.per[me]}catch(e){if(/aktivitas|teman|relation|schema/i.test(e.message||''))siap=false}}
 const set=new Set([...lokal,...(srv?srv.keys():[])]);const n=hitungStreak(set),kini=set.has(hariIni());
 const soalKini=(srv&&srv.get(hariIni()))||0;
 const chip=document.getElementById('streakChip');if(chip){const sv=chip.querySelector('svg');chip.innerHTML=(sv?sv.outerHTML:'')+(n?'Streak '+n+' hari':'Mulai streak hari ini')}const vh=document.getElementById('vHR');if(vh)vh.textContent=n;
 const teman=td?td.ids.map(id=>{const s=new Set(td.per[id]?td.per[id].keys():[]);return {id,nama:td.nama[id]||'Teman',n:streakBersama(set,s),kini:s.has(hariIni())}}).sort((a,b)=>b.n-a.n||b.kini-a.kini):[];
 el.innerHTML=`<div class="apikiri"><div class="apibesar">${api(n)}<div><b>${n}</b><span>hari streak</span></div></div>
  <p class="apistatus">${kini?`Api menyala hari ini${soalKini?` · ${soalKini} soal`:''}. Pertahankan besok!`:n?`Belum aktif hari ini. Kerjakan 1 soal atau buka materi agar api ${n} hari tidak padam.`:'Mulai streak: kerjakan 1 soal, latihan OSCE, atau buka materi hari ini.'}</p>${titik(set)}
  ${kini?'':'<div class="btns"><a class="btn sm" href="#banksoal">Kerjakan soal sekarang</a></div>'}</div>
  <div class="apikanan"><h3>Streak bareng teman</h3>${!siap?`<p class="small muted">${DB.isAdmin?'Aktifkan dengan menjalankan fitur-admin-streak.sql di Supabase.':'Segera hadir.'}</p>`:!teman.length?`<p class="small muted">Tambahkan teman agar api kalian menyala bersama: setiap hari kalian berdua aktif, streak bersama bertambah.</p><div class="btns"><a class="btn ghost sm" href="#teman">Cari teman</a></div>`:
  `<ul class="apiteman">${teman.slice(0,5).map(t=>`<li><span class="ava" data-uid="${t.id}">${esc((t.nama||'?').trim().charAt(0).toUpperCase())}</span><span class="nm"><b>${esc(t.nama)}</b><span class="small">${t.kini&&kini?'Kalian berdua sudah aktif hari ini':t.kini?'Dia sudah aktif, giliran Anda':kini?'Menunggu dia aktif hari ini':'Kalian berdua belum aktif hari ini'}</span></span><span class="apin">${api(t.n,1)}<b>${t.n}</b></span>${!t.kini?`<button class="ghost sm" data-colek="${t.id}">Colek</button>`:''}</li>`).join('')}</ul><p class="small muted">Streak bersama bertambah setiap hari kalian berdua aktif.</p>`}</div>`;
 if(window.HADIR&&teman.length)HADIR.muat(teman.map(t=>t.id));
 el.querySelectorAll('[data-colek]').forEach(b=>b.onclick=async()=>{b.disabled=true;try{await DB.insert('pesan',{ke:b.dataset.colek,isi:'🔥 Ayo jaga streak kita! Kerjakan 1 soal atau latihan OSCE hari ini di AnesthHub.'});b.textContent='Terkirim'}catch(e){b.textContent='Gagal';b.disabled=false}})}

/* ---------- pesan dari admin ---------- */
async function notif(){const el=document.getElementById('notifBox');if(!el||!ada())return;
 try{const me=DB.user.id;const {data:ns,error}=await DB.sb.from('notifikasi').select('id,judul,isi,tautan,created_at,ke').or(`ke.is.null,ke.eq.${me}`).order('created_at',{ascending:false}).limit(15);if(error)throw error;
  const {data:bc}=await DB.sb.from('notifikasi_baca').select('notif_id');const sudah=new Set((bc||[]).map(r=>r.notif_id));
  const belum=(ns||[]).filter(n=>!sudah.has(n.id));
  if(!belum.length){el.hidden=true;el.innerHTML='';return}el.hidden=false;
  el.innerHTML=`<div class="bch"><h3>Pesan dari admin <span class="nbadge">${belum.length}</span></h3><button class="ghost sm" id="nbSemua">Tandai semua dibaca</button></div>${belum.slice(0,5).map(n=>`<div class="nitem"><div><b>${esc(n.judul)}</b>${n.isi?`<p>${esc(n.isi)}</p>`:''}<span class="small">${new Date(n.created_at).toLocaleString('id-ID',{dateStyle:'medium',timeStyle:'short'})}${n.ke?' · pesan pribadi':''}</span></div><div class="btns">${n.tautan?`<a class="btn sm" href="${esc(n.tautan)}" data-baca="${n.id}">Kerjakan</a>`:''}<button class="ghost sm" data-baca="${n.id}">Sudah dibaca</button></div></div>`).join('')}`;
  const baca=async ids=>{try{await DB.sb.from('notifikasi_baca').upsert(ids.map(id=>({user_id:me,notif_id:id})))}catch(e){}notif()};
  el.querySelectorAll('[data-baca]').forEach(b=>b.addEventListener('click',()=>baca([b.dataset.baca])));
  document.getElementById('nbSemua').onclick=()=>baca(belum.map(n=>n.id))}catch(e){el.hidden=true}}
function toast(n){const t=document.createElement('div');t.className='ntoast';t.setAttribute('role','status');t.innerHTML=`<b>Pesan dari admin</b><span>${esc(n.judul)}</span>`;t.onclick=()=>{location.hash='#beranda';t.remove()};document.body.appendChild(t);setTimeout(()=>t.classList.add('on'),20);setTimeout(()=>{t.classList.remove('on');setTimeout(()=>t.remove(),400)},7000);if(AH&&AH.bel)AH.bel(1)}
function dengar(){if(notifCh||!ada())return;try{notifCh=DB.channel('notif-'+DB.user.id).on('postgres_changes',{event:'INSERT',schema:'public',table:'notifikasi'},p=>{const n=p.new||{};if(n.ke&&n.ke!==DB.user.id)return;toast(n);notif()}).subscribe()}catch(e){}}

function mulai(){if(!window.DB||!DB.user)return;tandai('buka');render();notif();dengar();if(window.HADIR)HADIR.mulai()}
return {soal,tandai,render,notif,mulai,hariIni,geser,hitungStreak,get siap(){return siap}};
})();
