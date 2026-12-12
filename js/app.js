window.AH={pages:{},menitMinggu:0};
window.AH_START=function(){
const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const S={get:(k,d)=>DB.get(k,d),set:(k,v)=>DB.set(k,v)};
const iso=d=>{const z=new Date(d.getTime()-d.getTimezoneOffset()*6e4);return z.toISOString().slice(0,10)};
const TODAY=iso(new Date());
const addDays=(s,n)=>{const d=new Date(s+'T00:00:00');d.setDate(d.getDate()+n);return iso(d)};
const fmt=(x,d=1)=>Number.isFinite(x)?x.toLocaleString('id-ID',{maximumFractionDigits:d}):'–';
const num=id=>parseFloat(document.getElementById(id).value);
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const SK=Object.keys(SUMBER);
const srcNo=id=>SK.indexOf(id)+1;
const short=t=>{const x=t.split(/[.:]/)[0];return x.length>64?x.slice(0,62)+'…':x};
const src=ids=>!ids||!ids.length?'':'<p class="src">Sumber: '+ids.filter(i=>SUMBER[i]).map(i=>{const s=SUMBER[i];return s.u?`<a href="${esc(s.u)}" target="_blank" rel="noopener" title="${esc(s.t)}">[${srcNo(i)}] ${esc(short(s.t))}</a>`:`<a href="#sumber" title="${esc(s.t)}">[${srcNo(i)}] ${esc(short(s.t))}</a>`}).join(' ')+'</p>';
const dayIdx=Math.floor(new Date(TODAY+'T00:00:00').getTime()/864e5);


/* ---------- STATE ---------- */
let fcState=S.get('fc',{}),quizStat=S.get('qs',{}),days=S.get('days',[]),respState=S.get('resp',{}),osceState=S.get('osce',{});
let doneMap=S.get('done',{}),misiBest=S.get('misi',{});const prof=()=>Object.assign({},DB.profile||{},{pesan:S.get('pesan','')});
let qToday=S.get('qtoday',{d:TODAY,n:0});if(qToday.d!==TODAY)qToday={d:TODAY,n:0};
const markStudy=(j)=>{if(!days.includes(TODAY)){days.push(TODAY);S.set('days',days)}if(window.AKT)AKT.tandai(typeof j==='string'?j:'belajar')};
const streak=()=>{const set=new Set(days);let d=set.has(TODAY)?TODAY:addDays(TODAY,-1),n=0;while(set.has(d)){n++;d=addDays(d,-1)}return n};
const INT=[0,1,2,4,7,14];
const dueCards=()=>KARTU.map((c,i)=>i).filter(i=>{const s=fcState[i];return !s||s.due<=TODAY});
const countQ=()=>{qToday.n++;S.set('qtoday',qToday);if(window.AKT)AKT.soal(1,'kuis');markStudy();renderHome()};
const donePct=()=>Math.round(TOPIK.filter(t=>doneMap[t.id]).length/TOPIK.length*100);

/* ---------- NAVIGASI ---------- */
const ICON={ujian:'<path d="M4 4h11l5 5v11H4z"/><path d="M15 4v5h5M8 13l2 2 4-4M8 18h8"/>',pin:'<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',apel:'<path d="M12 7c-1.5-1.3-4-1.6-5.6-.2C4.5 8.4 4.6 12 6 15c1.2 2.6 3 5 4.6 5 .8 0 1-.5 1.4-.5s.6.5 1.4.5c1.6 0 3.4-2.4 4.6-5 1.4-3 1.5-6.6-.4-8.2C16 5.4 13.5 5.7 12 7z"/><path d="M12 7c0-2 1-3.5 3-4"/>',jantung:'<path d="M20.8 5.6a5.2 5.2 0 0 0-7.4 0L12 7l-1.4-1.4a5.2 5.2 0 0 0-7.4 7.4L12 21.8l8.8-8.8a5.2 5.2 0 0 0 0-7.4z"/><path d="M3.5 12.5h4l1.5-2.5 2.5 5 2-3.5h7"/>',clip:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 3h6v3H9zM8 11h8M8 15h5"/>',pena:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20a7 7 0 0 1 14 0"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14a5 5 0 0 1 6 5"/>',trofi:'<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3a3 3 0 0 1-3 4M7 5H4a3 3 0 0 0 3 4"/>',diary:'<path d="M5 3h12a2 2 0 0 1 2 2v16H7a2 2 0 0 1-2-2z"/><path d="M9 8h6M9 12h6"/>',pesan:'<path d="M4 4h16v12H8l-4 4z"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',home:'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',buku:'<path d="M4 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4z"/><path d="M20 4h-6a3 3 0 0 0-3 3"/><path d="M20 4v14h-6"/>',tabel:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 4v16"/>',kubus:'<path d="M12 2l9 5v10l-9 5-9-5V7z"/><path d="M12 22V12M3 7l9 5 9-5"/>',misi:'<path d="M3 21h18M5 21V8l7-5 7 5v13"/><path d="M10 21v-5h4v5M12 9v4M10 11h4"/>',game:'<rect x="2" y="6" width="20" height="12" rx="4"/><path d="M6 12h4M8 10v4M15 11h.01M18 13h.01"/>',tilik:'<path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9"/>',bicara:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',kartu:'<rect x="3" y="5" width="14" height="14" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v12"/>',obat:'<path d="M10.5 20.5a4.95 4.95 0 0 1-7-7l10-10a4.95 4.95 0 0 1 7 7z"/><path d="M8.5 8.5l7 7"/>',hitung:'<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 11h2M14 11h2M8 15h2M14 15h2M8 19h2M14 19h2"/>',skor:'<path d="M12 14l4-4"/><path d="M3.3 19a10 10 0 1 1 17.4 0"/>',alarm:'<path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/>',log:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',tutor:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/><path d="M17 3l2-1"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>'};
const svg=k=>`<svg viewBox="0 0 24 24">${ICON[k]||''}</svg>`;
const GRUP=[
 {id:'beranda',n:'Beranda',ic:'home'},
 {id:'belajar',n:'Belajar',ic:'buku',sub:[['Materi',[['materi','Materi umum','buku'],['kuliah','Materi mahasiswa','diary'],['data','Data & nilai normal','tabel'],['krisis','Protokol krisis','alarm']]],['Simulasi',[['misi','Misi kamar operasi','misi'],['responsi','Simulasi responsi','bicara'],['askan','Simulasi askan','clip'],['logsim','Latihan logbook','pena'],['lab','Lab alat 3D','kubus']]],['Alat klinis',[['obat','Obat & dosis','obat'],['hitung','Kalkulator','hitung'],['skor','Skor','skor']]]]},
 {id:'latihan',n:'Latihan',ic:'ujian',sub:[['',[['ujian','Latihan UTS & UAS','ujian'],['ceklis','Praktik checklist bergambar','tilik'],['osce','Simulasi OSCE','clip'],['banksoal','Bank soal & tryout','clip'],['latihan','Flashcard & kuis','kartu'],['game','Game','game'],['online','Main bareng','users'],['peringkat','Peringkat','trofi']]]]},
 {id:'teman',n:'Teman',ic:'pesan',sub:[['',[['teman','Teman & chat','pesan'],['lokasi','Lokasi teman','pin']]]]},
 {id:'saya',n:'Saya',ic:'user',sub:[['Kesehatan',[['kesehatan','Cek kesehatan','jantung'],['sehat','Hidup sehat','apel']]],['Catatan',[['diary','Diary & progres','diary'],['logbook','Logbook saya','log']]],['Akun',[['profil','Profil','user'],['masukan','Masukan','pesan'],['sumber','Sumber','link']].concat(DB.isAdmin?[['admin','Panel admin','gear']]:[])]]}
];
const NAV=GRUP.filter(g=>g.sub).map(g=>[g.n,g.sub.flatMap(x=>x[1])]); // dipakai modul lain (pencarian)
const grupDari=v=>{const g=GRUP.find(g=>g.id===v&&!g.sub)||GRUP.find(g=>(g.sub||[]).some(x=>x[1].some(i=>i[0]===v)));return g?g.id:'beranda'};
const CHEV='<svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';
let grupBuka=new Set();
function renderNav(){const aktif=grupDari((location.hash||'#beranda').slice(1).split('?')[0]);grupBuka.add(aktif);
 $('#nav').innerHTML=GRUP.map(g=>!g.sub?`<a class="ntop" href="#${g.id}">${svg(g.ic)}${esc(g.n)}</a>`:
  `<div class="ngrp${grupBuka.has(g.id)?' buka':''}" data-g="${g.id}"><button type="button" class="nghead" aria-expanded="${grupBuka.has(g.id)}">${svg(g.ic)}<span>${esc(g.n)}</span>${g.id==='teman'?'<span class="nbadge" data-gbadge="teman" hidden></span>':''}${CHEV}</button><div class="ngbody">${g.sub.map(([h,it])=>(h?`<h4>${esc(h)}</h4>`:'')+it.map(([id,n,ic])=>`<a href="#${id}">${svg(ic)}${esc(n)}</a>`).join('')).join('')}</div></div>`).join('');
 $('#tabbar').innerHTML=GRUP.map(g=>g.sub?`<button type="button" data-tg="${g.id}" aria-haspopup="dialog">${svg(g.ic)}<span>${esc(g.n)}</span>${g.id==='teman'?'<i class="nbadge" data-gbadge="teman" hidden></i>':''}</button>`:`<a href="#${g.id}" data-tg="${g.id}">${svg(g.ic)}<span>${esc(g.n)}</span></a>`).join('');
 tandaiNav()}
function tandaiNav(){const v=(location.hash||'#beranda').slice(1).split('?')[0]||'beranda',g=grupDari(v);
 document.querySelectorAll('#nav a').forEach(a=>{if(a.getAttribute('href')==='#'+v)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 document.querySelectorAll('#nav .ngrp').forEach(el=>el.classList.toggle('aktif',el.dataset.g===g));
 if(!grupBuka.has(g)){grupBuka.add(g);const el=document.querySelector(`#nav .ngrp[data-g="${g}"]`);if(el){el.classList.add('buka');el.querySelector('.nghead').setAttribute('aria-expanded','true')}}
 document.querySelectorAll('#tabbar [data-tg]').forEach(b=>{if(b.dataset.tg===g)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')})}
$('#nav').addEventListener('click',e=>{const h=e.target.closest('.nghead');if(!h)return;const el=h.parentElement,on=!el.classList.contains('buka');el.classList.toggle('buka',on);h.setAttribute('aria-expanded',on);if(on)grupBuka.add(el.dataset.g);else grupBuka.delete(el.dataset.g)});
/* lembar menu di HP */
function bukaSheet(gid){const g=GRUP.find(x=>x.id===gid);if(!g||!g.sub)return;const v=(location.hash||'#beranda').slice(1);
 $('#sheetT').textContent=g.n;
 let extra='';if(gid==='saya'){const P=prof();extra=`<div class="sh-who"><span class="av">${esc((P.nama||'P').slice(0,1).toUpperCase())}</span><div><b>${esc(P.nama||'Pengguna')}</b><span class="small">${esc(DB.user&&DB.user.email||'')}</span></div></div>`}
 $('#sheetG').innerHTML=extra+g.sub.map(([h,it])=>(h?`<h4>${esc(h)}</h4>`:'')+`<div class="sh-grid">${it.map(([id,n,ic])=>`<a href="#${id}" class="sh-it"${id===v?' aria-current="page"':''}><span>${svg(ic)}</span>${esc(n)}</a>`).join('')}</div>`).join('')+
  (gid==='saya'?`<div class="sh-aksi"><button class="ghost" data-install hidden>Pasang aplikasi</button><button class="ghost" id="shTema"></button><button class="ghost" id="shKeluar">Keluar</button></div>`:'');
 const sh=$('#sheet');sh.hidden=false;requestAnimationFrame(()=>sh.classList.add('on'));document.body.classList.add('noscroll');
 const t=$('#shTema');if(t){t.textContent=temaGelap()?'Tema terang':'Tema gelap';t.onclick=()=>{gantiTema();t.textContent=temaGelap()?'Tema terang':'Tema gelap'}}
 const k=$('#shKeluar');if(k)k.onclick=()=>$('#btnKeluar').click();
 tampilInstall();const f=$('#sheetG a');if(f)f.focus({preventScroll:true})}
function tutupSheet(){const sh=$('#sheet');if(sh.hidden)return;sh.classList.remove('on');document.body.classList.remove('noscroll');setTimeout(()=>{sh.hidden=true},220)}
$('#tabbar').addEventListener('click',e=>{const b=e.target.closest('button[data-tg]');if(b)bukaSheet(b.dataset.tg)});
$('#sheet').addEventListener('click',e=>{if(e.target.closest('[data-tutup]')||e.target.closest('.sh-it'))tutupSheet()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){tutupSheet();if(!$('#reader').hidden)tutupBaca()}
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();const g=$('#gsearch');g.focus();g.select()}});
renderNav();
const closeSide=()=>{$('#side').classList.remove('open');$('#scrim').classList.remove('open')};
$('#menuBtn').onclick=()=>{$('#side').classList.add('open');$('#scrim').classList.add('open')};$('#scrim').onclick=closeSide;

/* ---------- TEMA, UKURAN TEKS, PASANG APLIKASI ---------- */
const IC_BULAN='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z"/></svg>',
 IC_MATAHARI='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
const temaGelap=()=>document.documentElement.dataset.theme==='dark';
function pasangTema(gelap,simpan){document.documentElement.dataset.theme=gelap?'dark':'light';if(simpan)try{localStorage.setItem('ah_tema',gelap?'dark':'light')}catch(e){}
 $('#btnTema').innerHTML=gelap?IC_MATAHARI:IC_BULAN;$('#btnTema').setAttribute('aria-pressed',gelap);
 document.querySelectorAll('meta[name=theme-color]').forEach(m=>m.setAttribute('content',gelap?'#0b1510':'#eef6f1'))}
function gantiTema(){pasangTema(!temaGelap(),true)}
pasangTema(temaGelap(),false);$('#btnTema').onclick=gantiTema;
try{matchMedia('(prefers-color-scheme: dark)').addEventListener('change',e=>{if((localStorage.getItem('ah_tema')||'auto')==='auto')pasangTema(e.matches,false)})}catch(e){}
const UKURAN=[16,18,20,15];
function gantiUkuran(){let f=16;try{f=+localStorage.getItem('ah_fs')||16}catch(e){}const n=UKURAN[(UKURAN.indexOf(f)+1)%UKURAN.length];document.documentElement.style.setProperty('--rfs',n+'px');try{localStorage.setItem('ah_fs',n)}catch(e){}
 const t=document.querySelector('.aatoast')||document.body.appendChild(Object.assign(document.createElement('div'),{className:'aatoast'}));t.textContent='Ukuran teks bacaan '+n+' px';t.classList.add('on');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('on'),1400)}
$('#btnAa').onclick=gantiUkuran;
let evInstall=null;
const sudahApp=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const iOS=/iphone|ipad|ipod/i.test(navigator.userAgent)&&!window.MSStream;
function tampilInstall(){document.querySelectorAll('[data-install]').forEach(b=>{b.hidden=sudahApp()||!(evInstall||iOS);b.onclick=async()=>{if(evInstall){evInstall.prompt();try{await evInstall.userChoice}catch(e){}evInstall=null;tampilInstall()}else if(iOS)alertInstall()}})}
function alertInstall(){const t=document.querySelector('.aatoast')||document.body.appendChild(Object.assign(document.createElement('div'),{className:'aatoast'}));t.textContent='Di Safari: ketuk tombol Bagikan, lalu pilih "Tambahkan ke Layar Utama".';t.classList.add('on');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('on'),5000)}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();evInstall=e;tampilInstall()});
window.addEventListener('appinstalled',()=>{evInstall=null;tampilInstall()});
$('#side').insertAdjacentHTML('beforeend','<button class="ghost sideinstall" data-install hidden>Pasang aplikasi di HP atau laptop</button>');tampilInstall();

function renderWho(){const p=donePct(),P=prof();$('#who').innerHTML=`<b>${esc(P.nama||'Pengguna')}</b>${esc([P.kampus,P.semester?'Semester '+P.semester:''].filter(Boolean).join(' · ')||'Lengkapi profil')}${DB.isAdmin?'<br><span class="role">Admin</span>':''}<div class="prog"><i style="width:${p}%"></i></div><span>Materi ${p}% selesai</span>`}

/* ---------- BERANDA ---------- */
const TILES=[['materi','buku','Materi lengkap',TOPIK.length+' topik dengan kasus, jebakan ujian, kendala, dan solusi.'],['misi','misi','Misi kamar operasi',MISI_DATA.length+' misi di kamar operasi 3D.'],['osce','tilik','Simulasi OSCE',(OSCE.length+(window.OSCE_KAMPUS||[]).length)+' stasiun, termasuk stasiun kampus, dengan timer, bel, dan penguji.'],['responsi','bicara','Simulasi responsi','Penguji virtual dengan suara.'],['askan','clip','Simulasi askan',ASKAN.length+' kasus asuhan kepenataan.'],['logsim','pena','Latihan logbook',LOGSIM.length+' kasus latihan menulis.'],['lab','kubus','Lab alat 3D',ALAT.length+' alat dengan label bagian.'],['online','users','Main bareng','Duel kuis, balapan misi, OSCE berpasangan.'],['diary','diary','Diary & progres','Catatan harian dan grafik belajar.'],['latihan','kartu','Flashcard & kuis',KARTU.length+' kartu, '+KUIS.length+' soal.'],['obat','obat','Obat & dosis',OBAT.length+' obat dengan kalkulator per kg.'],['krisis','alarm','Protokol krisis',KRISIS.length+' kegawatan kamar operasi.'],['kesehatan','jantung','Cek kesehatan',(window.KES?KES.K.length:0)+' keluhan, tanda bahaya, dan kalkulator IMT, tekanan darah, gula darah.'],['ujian','ujian','Latihan UTS & UAS','Paket ujian 5 bentuk soal yang selalu berganti.'],['sehat','apel','Hidup sehat','Berat ideal, program diet atau bulking, menu, dan cek piring dari foto.']];
$('#tiles').innerHTML=TILES.map(([h,ic,n,d])=>`<a class="card pad tile" href="#${h}"><span class="ic">${svg(ic)}</span><h3 style="margin:4px 0 0">${n}</h3><span class="muted">${esc(d)}</span></a>`).join('');
const hariKe=tgl=>tgl?Math.round((new Date(tgl+'T00:00:00')-new Date(TODAY+'T00:00:00'))/864e5):null;
const hariIni=ts=>{const d=new Date(ts);return d.toLocaleDateString('sv-SE')===TODAY};
const IC_OK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
let akMulai=false,akT=null;
function renderHome(){if(window.AKT){if(!akMulai){akMulai=true;setTimeout(()=>AKT.mulai(),300)}else{clearTimeout(akT);akT=setTimeout(()=>{AKT.render();AKT.notif()},900)}}const hr=new Date().getHours(),P=prof();const sal=hr<11?'Selamat pagi':hr<15?'Selamat siang':hr<18?'Selamat sore':'Selamat malam';
 $('#greet').innerHTML=esc(sal)+(P.nama?', <em>'+esc(P.nama.split(' ')[0])+'</em>':'');$('#greetSub').textContent=[P.kampus,P.semester?'Semester '+P.semester:''].filter(Boolean).join(' · ')||'Calon penata anestesi';$('#annBox').innerHTML=(window.PENGUMUMAN||[]).slice(0,2).map(a=>`<div class="ann"><div><b>${esc(a.judul)}</b><br>${esc(a.isi||'')}</div></div>`).join('');
 $('#today').textContent=new Date().toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
 const own=(P.pesan||'').split('\n').map(x=>x.trim()).filter(Boolean);const pool=own.length?own:PESAN;$('#love').textContent=pool[dayIdx%pool.length];
 const st=streak();$('#streakChip').innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-4-1-6 1-9z"/></svg>${st?'Streak '+st+' hari':'Mulai streak hari ini'}`;$('#streakChip').classList.toggle('nol',!st);
 $('#vHR').textContent=st;$('#vSP').textContent=donePct();$('#vRR').textContent=AH.menitMinggu||0;$('#vQ').textContent=qToday.n;
 // lanjutkan belajar: topik terakhir dibuka bila belum selesai, jika tidak topik berikutnya
 const ter=S.get('terakhir',null),tt=ter&&TOPIK.find(t=>t.id===ter.id&&!doneMap[t.id]),nx=tt||TOPIK.find(t=>!doneMap[t.id]);
 const pool2=nx?TOPIK.filter(t=>isKul(t)===isKul(nx)&&(!isKul(nx)||t.mk===nx.mk)):[],d2=pool2.filter(t=>doneMap[t.id]).length;
 $('#lanjut').innerHTML=nx?`<span class="b-eye">${tt?'Lanjutkan belajar':'Topik berikutnya'}</span><h2>${esc(nx.j)}</h2><span class="b-meta">${esc(isKul(nx)?(nx.mk||'Materi mahasiswa'):FASE[nx.f]||'Materi')} · ${d2} dari ${pool2.length} topik selesai</span><div class="b-prog"><i style="width:${pool2.length?Math.round(d2/pool2.length*100):0}%"></i></div><div class="b-btn"><button data-baca="${nx.id}">Mode baca</button><a class="btn" href="${isKul(nx)?'#kuliah':'#materi'}" data-open="${nx.id}">Buka di daftar materi</a></div>`
  :`<span class="b-eye">Semua topik selesai</span><h2>Pertahankan dengan latihan</h2><span class="b-meta">Coba Latihan UTS &amp; UAS atau tryout untuk menguji ingatan.</span><div class="b-btn"><a class="btn" href="#ujian">Latihan UTS &amp; UAS</a></div>`;
 const b=$('#lanjut [data-open]');if(b)b.onclick=()=>openTopic(b.dataset.open);const bb=$('#lanjut [data-baca]');if(bb)bb.onclick=()=>bukaBaca(bb.dataset.baca);
 // hitung mundur
 const cd=[['UTS',S.get('tgl_uts','')],['UAS',S.get('tgl_uas','')],['UKOM',S.get('ukom','')]].map(([n,t])=>[n,t,hariKe(t)]);
 $('#countdown').innerHTML=cd.some(x=>x[1])?cd.filter(x=>x[1]).map(([n,t,h])=>`<div class="cdi${h!==null&&h<=14&&h>=0?' dekat':''}"><div class="cdn"><b>${h<0?'✓':h}</b><span>${h<0?'lewat':h===0?'hari ini':'hari'}</span></div><div><b>${n}</b><span class="small">${new Date(t+'T00:00:00').toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'})}</span></div></div>`).join('')
  :`<p class="muted" style="margin:4px 0 10px">Isi tanggal UTS, UAS, dan UKOM di Profil agar hitung mundur muncul di sini.</p><a class="btn ghost" href="#profil">Isi tanggal</a>`;
 // target hari ini (otomatis dari aktivitas)
 const uj=(S.get('ujian_riwayat',[])||[]).some(x=>hariIni(x.w)),bs=(S.get('bs_riwayat',[])||[]).some(x=>hariIni(x.t));
 const tg=[[Object.values(doneMap).includes(TODAY),'Pelajari dan tandai 1 materi','#materi'],[qToday.n>=20,`Kerjakan 20 soal (${Math.min(qToday.n,20)}/20)`,'#banksoal'],[uj||bs,'Selesaikan 1 tryout atau latihan UTS/UAS','#ujian']];
 $('#target').innerHTML=tg.map(([ok,n,h])=>`<a href="${h}" class="tgi${ok?' ok':''}"><span class="tgc">${ok?IC_OK:''}</span>${esc(n)}</a>`).join('');$('#targetN').textContent=tg.filter(x=>x[0]).length+' dari 3';
 // akses cepat
 $('#quick').innerHTML=[['ujian','ujian','Latihan UTS/UAS'],['ceklis','tilik','Praktik bergambar'],['banksoal','clip','Bank soal'],['kuliah','diary','Materi mahasiswa'],['kesehatan','jantung','Cek kesehatan']].map(([h,ic,n])=>`<a href="#${h}">${svg(ic)}<span>${n}</span></a>`).join('');
 pesanBeranda();
 $('#faseProg').innerHTML=Object.keys(FASE).map(f=>{const ts=TOPIK.filter(t=>t.f===f),d=ts.filter(t=>doneMap[t.id]).length;return `<div class="card"><b>${FASE[f]}</b><div class="prog"><i style="width:${ts.length?d/ts.length*100:0}%"></i></div><span class="small">${d}/${ts.length} topik</span></div>`}).join('');
 renderWho()}
let pesanT=0;
async function pesanBeranda(){const box=$('#pesanBox');if(!box||!DB.ok||!DB.user)return;if(Date.now()-pesanT<20000&&box.dataset.isi)return;pesanT=Date.now();
 try{const {data,error}=await DB.sb.from('pesan').select('dari,isi,created_at').eq('ke',DB.user.id).eq('dibaca',false).order('created_at',{ascending:false}).limit(20);if(error)throw error;
  const per={};(data||[]).forEach(r=>{(per[r.dari]=per[r.dari]||[]).push(r)});const ids=Object.keys(per).slice(0,3),nm=await DB.nama(ids);
  box.dataset.isi=1;box.innerHTML=ids.length?ids.map(id=>{const r=per[id][0],isi=/^\[\[stk/.test(r.isi)?'Mengirim stiker':r.isi;return `<a class="pmi" href="#teman"><span class="av">${esc((nm[id]||'T').slice(0,1).toUpperCase())}</span><div><b>${esc(nm[id]||'Teman')}</b><span>${esc(isi)}</span></div><span class="pmn">${per[id].length}</span></a>`}).join(''):'<p class="muted" style="margin:4px 0 0">Tidak ada pesan baru.</p>'}
 catch(e){box.innerHTML='<p class="muted" style="margin:4px 0 0">Pesan belum bisa dimuat.</p>'}}
AH.tambahSoal=n=>{qToday.n+=n||1;S.set('qtoday',qToday);if(window.AKT&&n)AKT.soal(n,'soal');markStudy()};
const no3d=el=>{if(!el.querySelector('.no3d'))el.insertAdjacentHTML('beforeend','<div class="no3d">Tampilan 3D tidak dapat dimuat di perangkat atau browser ini. Coba browser Chrome terbaru dengan akselerasi grafis aktif.</div>')};
let heroM=null,labM=null;
if(!$('#heroStage')){}else if(Lab3D.ok){try{heroM=Lab3D.mount($('#heroStage'),'laringoskop',{labels:false})}catch(e){heroM=null;no3d($('#heroStage'))}if(heroM){let hi=0;setInterval(()=>{if(!$('#heroStage').offsetParent)return;hi=(hi+1)%ALAT.length;heroM.set(ALAT[hi].id);$('#heroName').textContent=ALAT[hi].n},7000)}}else no3d($('#heroStage'));

/* ---------- MATERI ---------- */
let fFase='Semua';
$('#faseChips').innerHTML=['Semua',...Object.keys(FASE).filter(f=>f!=='kuliah')].map(f=>`<button data-f="${f}" aria-pressed="${f==='Semua'}">${f==='Semua'?'Semua':FASE[f]}</button>`).join('');
$('#faseChips').addEventListener('click',e=>{const b=e.target.closest('[data-f]');if(!b)return;fFase=b.dataset.f;[...$('#faseChips').children].forEach(x=>x.setAttribute('aria-pressed',x===b));renderTopik()});
TOPIK.forEach(t=>{if(!t.mk&&window.MK_MAP&&MK_MAP[t.id])t.mk=MK_MAP[t.id];if(!t.f&&/^mk-/.test(t.id))t.f='kuliah'});
const isKul=t=>t.f==='kuliah';
function kartuTopik(t){return `<details class="card t" id="t-${t.id}"><summary><div><h3>${esc(t.j)}</h3><div class="muted">${esc(t.r)}</div></div><span class="tag${doneMap[t.id]?' done':''}">${doneMap[t.id]?'Selesai':FASE[t.f]}</span></summary><div class="bd">
 <div class="sub">Poin inti</div><ul>${t.p.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
 ${t.tb?`<div class="sub">Data</div><div class="scroll"><table><thead><tr>${t.tb.h.map(h=>`<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${t.tb.r.map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:''}
 ${t.kasus?`<div class="kasus"><b>Contoh kasus.</b> ${esc(t.kasus.q)}<details><summary>Lihat jawaban</summary><p style="margin:6px 0 0">${esc(t.kasus.a)}</p></details></div>`:''}
 ${(t.cat||[]).length?`<div class="jb" style="border-color:var(--yel)"><b>Catatan pembaruan</b><ul>${t.cat.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`:''}
 ${t.jb?`<div class="jb"><b>Jebakan ujian</b><ul>${t.jb.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`:''}
 <div class="sub">Kendala di lapangan &amp; solusinya</div><div class="ks">${t.ks.map(([k,s])=>`<div><p><b>Kendala</b>${esc(k)}</p><p><b>Solusi</b>${esc(s)}</p></div>`).join('')}</div>
 <div class="ingat"><b>Wajib ingat:</b> ${esc(t.i)}</div>${src(t.s)}
 <div class="btns"><button class="${doneMap[t.id]?'ghost':''}" data-done="${t.id}">${doneMap[t.id]?'Batalkan tanda selesai':'Tandai sudah dipelajari'}</button><button class="ghost" data-baca="${t.id}">Mode baca</button></div></div></details>`}
function renderTopik(){const list=TOPIK.filter(t=>!isKul(t)&&(fFase==='Semua'||t.f===fFase));$('#topik').innerHTML=list.map(kartuTopik).join('')}
let fMk='Semua';
function renderKuliah(){const all=TOPIK.filter(isKul);const mks=[...new Set(all.map(t=>t.mk||'Lainnya'))];
 $('#mkChips').innerHTML=['Semua',...mks].map(m=>`<button data-m="${esc(m)}" aria-pressed="${m===fMk}">${esc(m)}</button>`).join('');
 const d=all.filter(t=>doneMap[t.id]).length;$('#mkProg').innerHTML=`<div class="prog"><i style="width:${all.length?d/all.length*100:0}%"></i></div><span class="small">${d} dari ${all.length} topik selesai</span>`;
 const list=all.filter(t=>fMk==='Semua'||(t.mk||'Lainnya')===fMk);const grp=[...new Set(list.map(t=>t.mk||'Lainnya'))];
 $('#kuliahList').innerHTML=list.length?grp.map(g=>`<h2 style="margin-top:22px">${esc(g)}</h2>`+list.filter(t=>(t.mk||'Lainnya')===g).map(kartuTopik).join('')).join(''):'<p class="muted">Belum ada materi mahasiswa.</p>'}
$('#mkChips').addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(!b)return;fMk=b.dataset.m;renderKuliah()});
const onDone=e=>{const b=e.target.closest('[data-done]');if(!b)return;const id=b.dataset.done;if(doneMap[id])delete doneMap[id];else{doneMap[id]=TODAY;markStudy()}S.set('done',doneMap);const open=document.getElementById('t-'+id).open;renderTopik();renderKuliah();if(open)document.getElementById('t-'+id).open=true;renderHome()};
$('#topik').addEventListener('click',onDone);$('#kuliahList').addEventListener('click',onDone);
/* ---------- MODE BACA ---------- */
let bacaId=null;
function bukaBaca(id){const t=TOPIK.find(x=>x.id===id);if(!t)return;bacaId=id;S.set('terakhir',{id,t:Date.now()});
 const tmp=document.createElement('div');tmp.innerHTML=kartuTopik(t);const bd=tmp.querySelector('.bd');bd.querySelectorAll('.btns').forEach(x=>x.remove());
 $('#rdT').textContent=t.j;$('#rdArt').innerHTML=`<span class="rd-eye">${esc(isKul(t)?(t.mk||'Materi mahasiswa'):FASE[t.f]||'Materi')}</span><h1 id="rdJudul">${esc(t.j)}</h1><p class="rd-lead">${esc(t.r)}</p>`+bd.innerHTML;
 const r=$('#reader');r.hidden=false;r.scrollTop=0;$('#rdProg').style.width='0%';document.body.classList.add('noscroll');
 $('#rdSelesai').textContent=doneMap[id]?'Sudah selesai':'Tandai selesai';$('#rdSelesai').className=doneMap[id]?'ghost':'';
 requestAnimationFrame(()=>r.classList.add('on'));$('#rdTutup').focus({preventScroll:true})}
function tutupBaca(){const r=$('#reader');r.classList.remove('on');document.body.classList.remove('noscroll');setTimeout(()=>{r.hidden=true},200);if(location.hash==='#beranda')renderHome()}
$('#reader').addEventListener('scroll',e=>{const r=e.target,m=r.scrollHeight-r.clientHeight;$('#rdProg').style.width=(m>0?Math.min(100,r.scrollTop/m*100):100)+'%'},{passive:true});
$('#rdTutup').onclick=tutupBaca;$('#rdAa').onclick=gantiUkuran;$('#rdSoal').onclick=()=>tutupBaca();
$('#rdSelesai').onclick=()=>{if(!bacaId)return;if(doneMap[bacaId])delete doneMap[bacaId];else{doneMap[bacaId]=TODAY;markStudy()}S.set('done',doneMap);$('#rdSelesai').textContent=doneMap[bacaId]?'Sudah selesai':'Tandai selesai';$('#rdSelesai').className=doneMap[bacaId]?'ghost':'';renderTopik();renderKuliah()};
const onBaca=e=>{const b=e.target.closest('[data-baca]');if(b){e.preventDefault();bukaBaca(b.dataset.baca)}};
$('#topik').addEventListener('click',onBaca);$('#kuliahList').addEventListener('click',onBaca);
const onToggle=e=>{const d=e.target;if(d.matches&&d.matches('details.t')&&d.open)S.set('terakhir',{id:d.id.replace(/^t-/,''),t:Date.now()})};
$('#topik').addEventListener('toggle',onToggle,true);$('#kuliahList').addEventListener('toggle',onToggle,true);
function openTopic(id){const t=TOPIK.find(x=>x.id===id);if(t&&isKul(t)){fMk='Semua';if(location.hash!=='#kuliah')location.hash='#kuliah';renderKuliah()}else{fFase='Semua';[...$('#faseChips').children].forEach(x=>x.setAttribute('aria-pressed',x.dataset.f==='Semua'));if(location.hash!=='#materi')location.hash='#materi';renderTopik()}setTimeout(()=>{const d=document.getElementById('t-'+id);if(d){d.open=true;d.scrollIntoView({behavior:'smooth'})}},150)}
$('#dataNormal').innerHTML=DATA_NORMAL.map(d=>`<div class="card pad"><h3>${esc(d.n)}</h3><div class="kv">${d.r.map(([k,v])=>`<span>${esc(k)}</span><b>${esc(v)}</b>`).join('')}</div>${src(d.s)}</div>`).join('');

/* ---------- LAB ---------- */
let labId='laringoskop',labQ='tinggi',labL=true,partOn=-1;
function renderLab(){const ks=[...new Set(ALAT.map(a=>a.k))];$('#tools').innerHTML=ks.map(k=>`<h4>${esc(k)}</h4>`+ALAT.filter(a=>a.k===k).map(a=>`<button data-a="${a.id}" aria-pressed="${a.id===labId}">${esc(a.n)}</button>`).join('')).join('');renderInfo()}
function renderInfo(){const a=ALAT.find(x=>x.id===labId);const parts=labM?labM.parts:[];
 $('#alatInfo').innerHTML=`<h2 style="margin-bottom:6px">${esc(a.n)}</h2><div class="g2" style="gap:20px"><div><div class="sub" style="margin-top:0">Fungsi</div><p>${esc(a.f)}</p><div class="sub">Ukuran &amp; cara pakai</div><p>${esc(a.u)}</p><div class="ingat"><b>Tips:</b> ${esc(a.t)}</div>${src(a.s)}${a.foto&&/^https:\/\//.test(a.foto)?`<div class="sub">Foto asli</div><img class="foto-lab" src="${esc(a.foto)}" alt="${esc(a.n)}" loading="lazy">`:''}</div><div><div class="sub" style="margin-top:0">Bagian-bagian</div>${parts.length?`<ol class="parts">${parts.map((p,i)=>`<li data-p="${i}" class="${i===partOn?'on':''}"><span>${i+1}</span><div><b>${esc(p.name)}</b><div class="muted" style="font-size:14px">${esc(p.desc)}</div></div></li>`).join('')}</ol>`:'<p class="muted">Label bagian tampil saat model 3D dimuat.</p>'}</div></div>`}
$('#tools').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;labId=b.dataset.a;partOn=-1;if(labM)labM.set(labId);renderLab();if(innerWidth<860)$('#labStage').scrollIntoView({behavior:'smooth'})});
$('#alatInfo').addEventListener('click',e=>{const li=e.target.closest('[data-p]');if(!li)return;partOn=+li.dataset.p;renderInfo()});
$('#labLbl').onclick=()=>{labL=!labL;$('#labLbl').textContent='Label: '+(labL?'aktif':'mati');if(labM)labM.setLabels(labL)};
$('#labQ').onclick=()=>{labQ={standar:'tinggi',tinggi:'ultra',ultra:'standar'}[labQ];$('#labQ').textContent='Kualitas: '+labQ;if(labM)labM.setQuality(labQ)};
$('#labFull').onclick=()=>{try{if(document.fullscreenElement)document.exitFullscreen();else $('#labStage').requestFullscreen()}catch(e){}};
function mountLab(){if(labM||$('#labStage .no3d'))return;try{if(Lab3D.ok){labM=Lab3D.mount($('#labStage'),labId,{zoom:true,q:labQ,onPart:(i)=>{partOn=i;renderInfo();const li=$('#alatInfo [data-p="'+i+'"]');if(li)li.scrollIntoView({block:'nearest'})}});renderInfo()}else no3d($('#labStage'))}catch(e){labM=null;no3d($('#labStage'))}}

/* ---------- GAME ---------- */
let game='sim',sim=null,tb=null,kl=null,ur=null,tebakM=null,klTimer=null;
const tebakStage=document.createElement('div');tebakStage.className='glass stage';tebakStage.style.minHeight='300px';
$('#gameMenu').addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(!b)return;game=b.dataset.g;[...$('#gameMenu').children].forEach(x=>x.setAttribute('aria-pressed',x===b));if(klTimer){clearInterval(klTimer);klTimer=null}renderGame()});
function renderGame(){({sim:gSim,tebak:gTebak,kilat:gKilat,urut:gUrut})[game]()}
const vClass=(k,v)=>({hr:v<50||v>120,sys:v<90||v>160,spo:v<94,co2:v<30||v>50})[k]?'bad':'';
function gSim(){const box=$('#gameBox');
 if(!sim){box.innerHTML=`<h2>Simulasi kamar operasi</h2><p class="muted">Pilih kasus. Setiap keputusan mengubah tanda vital pasien. Keputusan terbaik bernilai 2 poin.</p><div class="grid">${SIMULASI.map((s,i)=>`<button class="ghost" data-s="${i}" style="flex-direction:column;align-items:flex-start;text-align:left;min-height:96px"><b>${esc(s.n)}</b><span class="muted" style="font-weight:500">${esc(s.d)}</span></button>`).join('')}</div>`;
  box.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{const s=SIMULASI[+b.dataset.s];sim={s,st:0,sc:0,v:{...s.v},fb:null};gSim()});return}
 const s=sim.s,v=sim.v;
 const mon=`<div class="vm"><div><small>HR</small><b class="${vClass('hr',v.hr)}">${Math.round(v.hr)}</b></div><div><small>TD</small><b class="${vClass('sys',v.sys)}">${Math.round(v.sys)}/${Math.round(v.dia)}</b></div><div><small>SpO₂</small><b class="${vClass('spo',v.spo)}">${Math.round(v.spo)}%</b></div><div><small>EtCO₂</small><b class="${vClass('co2',v.co2)}">${Math.round(v.co2)}</b></div></div>`;
 if(sim.st>=s.st.length){const max=s.st.length*2;box.innerHTML=`<div class="hud"><span>${esc(s.n)}</span><span>Skor ${sim.sc}/${max}</span></div>${mon}<h2>${sim.sc===max?'Pasien aman. Keputusanmu tepat semua!':sim.sc>=max/2?'Pasien selamat, masih ada yang bisa diperbaiki.':'Pelajari lagi protokolnya, lalu coba ulang.'}</h2><div class="btns"><button id="simAgain">Coba lagi</button><button class="ghost" id="simMenu">Pilih kasus lain</button><a class="btn ghost" href="#krisis">Buka protokol krisis</a></div>`;
  $('#simAgain').onclick=()=>{sim={s,st:0,sc:0,v:{...s.v},fb:null};gSim()};$('#simMenu').onclick=()=>{sim=null;gSim()};return}
 const q=s.st[sim.st];
 box.innerHTML=`<div class="hud"><span>${esc(s.n)} · langkah ${sim.st+1}/${s.st.length}</span><span>Skor ${sim.sc}</span></div><p class="muted">${esc(s.d)}</p>${mon}<h3 style="font-size:19px">${esc(q.q)}</h3>${q.o.map((o,j)=>`<button class="opt${sim.fb===null?'':o[1]===2?' ok':j===sim.fb?' no':''}" data-j="${j}"${sim.fb===null?'':' disabled'}>${esc(o[0])}</button>`).join('')}${sim.fb===null?'':`<div class="ingat">${esc(q.o[sim.fb][3])}</div><div class="btns"><button id="simNext">Lanjut</button></div>`}`;
 if(sim.fb===null)box.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{const j=+b.dataset.j,o=q.o[j];sim.fb=j;sim.sc+=o[1];const d=o[2];for(const k in d){v[k]=Math.max(0,v[k]+d[k]);if(k==='sys')v.dia=Math.max(30,v.dia+d[k]*.6)}if(v.spo>100)v.spo=100;countQ();gSim()});
 else $('#simNext').onclick=()=>{sim.st++;sim.fb=null;gSim()};
}
function gTebak(){const box=$('#gameBox');
 if(!tb||tb.done){const best=S.get('tebakBest',0);box.innerHTML=`<h2>Tebak alat 3D</h2><p class="muted">10 ronde. Putar model untuk melihat dari berbagai sisi. Skor terbaik: ${best}/10.</p>${tb&&tb.done?`<p class="res">${tb.sc}/10</p>`:''}<div class="btns"><button id="tbStart">${tb?'Main lagi':'Mulai'}</button></div>`;$('#tbStart').onclick=()=>{tb={r:0,sc:0,ans:null,q:shuffle(ALAT).concat(shuffle(ALAT)).slice(0,10)};gTebak()};return}
 const a=tb.q[tb.r];if(!tb.opts||tb.optFor!==tb.r){tb.opts=shuffle([a,...shuffle(ALAT.filter(x=>x.id!==a.id)).slice(0,3)]);tb.optFor=tb.r}
 box.innerHTML=`<div class="hud"><span>Ronde ${tb.r+1}/10</span><span>Benar ${tb.sc}</span></div><div id="tbSlot"></div>${Lab3D.ok?'':`<p class="ingat">Petunjuk: ${esc(a.f)}</p>`}<h3 style="margin-top:12px">Alat apakah ini?</h3>${tb.opts.map(o=>`<button class="opt${tb.ans===null?'':o.id===a.id?' ok':o.id===tb.ans?' no':''}" data-o="${o.id}"${tb.ans===null?'':' disabled'}>${esc(o.n)}</button>`).join('')}${tb.ans===null?'':`<div class="ingat"><b>${esc(a.n)}.</b> ${esc(a.f)}</div><div class="btns"><button id="tbNext">${tb.r<9?'Ronde berikutnya':'Lihat hasil'}</button></div>`}`;
 if(Lab3D.ok){$('#tbSlot').appendChild(tebakStage);try{if(!tebakM)tebakM=Lab3D.mount(tebakStage,a.id,{labels:false});else if(tebakM.id!==a.id)tebakM.set(a.id)}catch(e){}}
 if(tb.ans===null)box.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{tb.ans=b.dataset.o;if(tb.ans===a.id)tb.sc++;countQ();gTebak()});
 else $('#tbNext').onclick=()=>{tb.ans=null;tb.r++;if(tb.r>=10){tb.done=true;DB.skor('tebak','solo',tb.sc);if(tb.sc>S.get('tebakBest',0))S.set('tebakBest',tb.sc)}gTebak()};
}
function gKilat(){const box=$('#gameBox');
 if(!kl||kl.over){const best=S.get('kilatBest',0);box.innerHTML=`<h2>Kuis kilat 60 detik</h2><p class="muted">Jawab sebanyak mungkin. Jawaban benar beruntun menaikkan kombo (maksimal ×5). Salah tiga kali, permainan selesai. Rekor: ${best} poin.</p>${kl&&kl.over?`<p class="res">${kl.sc} poin</p><p class="muted">${kl.ok} benar dari ${kl.n} soal.</p>`:''}<div class="btns"><button id="klStart">${kl?'Main lagi':'Mulai'}</button></div>`;
  $('#klStart').onclick=()=>{kl={t:60,sc:0,lives:3,combo:1,ok:0,n:0,pool:shuffle(KUIS),i:0,ans:null};klTimer=setInterval(()=>{if(!kl||kl.over){clearInterval(klTimer);klTimer=null;return}kl.t--;if(kl.t<=0)endKl();else{const el=$('#klT');if(el)el.textContent=kl.t+' dtk'}},1000);gKilat()};return}
 const q=kl.pool[kl.i%kl.pool.length];
 box.innerHTML=`<div class="hud"><span id="klT">${kl.t} dtk</span><span>Nyawa ${kl.lives}</span><span>Kombo ×${kl.combo}</span><span>${kl.sc} poin</span></div><h3 style="font-size:19px">${esc(q.q)}</h3>${q.o.map((o,j)=>`<button class="opt${kl.ans===null?'':j===q.a?' ok':j===kl.ans?' no':''}" data-j="${j}"${kl.ans===null?'':' disabled'}>${esc(o)}</button>`).join('')}${kl.ans!==null&&kl.ans!==q.a?`<div class="ingat">${esc(q.e)}</div>`:''}`;
 if(kl.ans===null)box.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{kl.ans=+b.dataset.j;kl.n++;const ok=kl.ans===q.a;const st=quizStat[q.t]||{b:0,n:0};st.n++;if(ok)st.b++;quizStat[q.t]=st;S.set('qs',quizStat);countQ();
  if(ok){kl.sc+=10*kl.combo;kl.ok++;kl.combo=Math.min(5,kl.combo+1)}else{kl.lives--;kl.combo=1}
  gKilat();setTimeout(()=>{if(!kl||kl.over)return;if(kl.lives<=0){endKl();return}kl.ans=null;kl.i++;gKilat()},ok?550:1900)});
}
function endKl(){kl.over=true;DB.skor('kilat','solo',kl.sc,{benar:kl.ok,n:kl.n});if(klTimer){clearInterval(klTimer);klTimer=null}if(kl.sc>S.get('kilatBest',0))S.set('kilatBest',kl.sc);if(game==='kilat')gKilat()}
function gUrut(){const box=$('#gameBox');
 if(!ur){box.innerHTML=`<h2>Susun urutan</h2><p class="muted">Ketuk langkah sesuai urutan yang benar.</p><div class="grid">${URUTAN.map((u,i)=>`<button class="ghost" data-u="${i}">${esc(u.n)}</button>`).join('')}</div>`;box.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>{const u=URUTAN[+b.dataset.u];ur={u,got:[],miss:0,mix:shuffle(u.it.map((x,i)=>i)),t0:Date.now()};gUrut()});return}
 const u=ur.u,done=ur.got.length===u.it.length;
 box.innerHTML=`<div class="hud"><span>${esc(u.n)}</span><span>Salah ${ur.miss}</span></div><ol>${ur.got.map(i=>`<li>${esc(u.it[i])}</li>`).join('')}</ol>${done?`<h3>Selesai dalam ${Math.round((Date.now()-ur.t0)/1000)} detik dengan ${ur.miss} kesalahan.</h3>${src(u.s)}<div class="btns"><button id="urAgain">Ulangi</button><button class="ghost" id="urMenu">Pilih urutan lain</button></div>`:`<div class="seq">${ur.mix.filter(i=>!ur.got.includes(i)).map(i=>`<button data-i="${i}">${esc(u.it[i])}</button>`).join('')}</div>`}`;
 if(done){if(!ur.counted){ur.counted=1;countQ()}$('#urAgain').onclick=()=>{ur={u,got:[],miss:0,mix:shuffle(u.it.map((x,i)=>i)),t0:Date.now()};gUrut()};$('#urMenu').onclick=()=>{ur=null;gUrut()};return}
 box.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(i===ur.got.length){ur.got.push(i);gUrut()}else{ur.miss++;b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');box.querySelector('.hud span:last-child').textContent='Salah '+ur.miss}});
}

/* ---------- FLASHCARD & KUIS ---------- */
let fcQueue=[],fcCur=-1,fcFlip=false;
function fcNext(){fcQueue=dueCards();fcFlip=false;fcCur=fcQueue.length?fcQueue[Math.floor(Math.random()*fcQueue.length)]:-1;renderFc()}
function renderFc(){const el=$('#fc');
 if(fcCur<0){el.innerHTML=`<div class="q">Semua kartu hari ini selesai</div><div class="a">Hebat! Kembali besok, atau coba kuis.</div>`;$('#fcBtns').innerHTML=`<button class="ghost" id="fcAll">Ulang semua kartu sekarang</button>`;$('#fcAll').onclick=()=>{KARTU.forEach((c,i)=>{if(fcState[i])fcState[i].due=TODAY});S.set('fc',fcState);fcNext()};renderBoxes();return}
 const c=KARTU[fcCur],st=fcState[fcCur]||{box:0};
 el.innerHTML=`<div class="meta"><span>Kotak ${st.box||'baru'}</span><span>${fcQueue.length} tersisa</span></div><div class="q">${esc(c[0])}</div>${fcFlip?`<div class="a">${esc(c[1])}</div>`:'<div class="a" style="color:var(--mute)">Ketuk untuk melihat jawaban</div>'}`;
 $('#fcBtns').innerHTML=fcFlip?`<button class="ghost" id="fcNo">Belum hafal</button><button id="fcYes">Hafal</button>`:`<button id="fcShow">Lihat jawaban</button>`;
 if(fcFlip){$('#fcNo').onclick=()=>rate(false);$('#fcYes').onclick=()=>rate(true)}else $('#fcShow').onclick=flip;renderBoxes()}
const flip=()=>{if(fcCur<0)return;fcFlip=true;renderFc()};
$('#fc').addEventListener('click',()=>{if(!fcFlip)flip()});
$('#fc').addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();if(!fcFlip)flip()}});
function rate(ok){const st=fcState[fcCur]||{box:0};const box=ok?Math.min((st.box||0)+1,5):1;fcState[fcCur]={box,due:ok?addDays(TODAY,INT[box]):TODAY};S.set('fc',fcState);markStudy();fcNext();renderHome()}
function renderBoxes(){const c=[0,0,0,0,0,0];KARTU.forEach((k,i)=>c[fcState[i]?fcState[i].box:0]++);const mx=Math.max(...c,1);$('#boxes').innerHTML=c.map((n,i)=>`<div class="bar"><span>${i?'Kotak '+i:'Belum dipelajari'}</span><span class="tr"><i style="width:${n/mx*100}%"></i></span><b>${n}</b></div>`).join('')}
let kz=null;
function kuisStart(topic){const pool=shuffle(KUIS.map((q,i)=>i).filter(i=>topic==='Semua'||KUIS[i].t===topic));kz={pool:pool.slice(0,10),i:0,ok:0,ans:null};renderKuis()}
function renderKuis(){const el=$('#kuis');
 if(!kz){const ts=['Semua',...new Set(KUIS.map(q=>q.t))];el.innerHTML=`<h3>Kuis gaya UKOM</h3><p class="muted">Maksimal 10 soal acak dengan pembahasan dan sumber. Pilih topik:</p><div class="chips">${ts.map(t=>`<button data-t="${esc(t)}">${esc(t)}</button>`).join('')}</div>`;el.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>kuisStart(b.dataset.t));return}
 if(kz.i>=kz.pool.length){const r=kz.ok/kz.pool.length;el.innerHTML=`<h3>Selesai</h3><div class="res">${kz.ok}/${kz.pool.length}</div><p class="muted" style="margin-top:8px">${r>=.8?'Luar biasa, pertahankan!':r>=.6?'Bagus. Ulangi topik yang salah di menu Materi.':'Tidak apa-apa. Baca lagi topiknya, lalu coba sekali lagi.'}</p><div class="btns"><button id="kzAgain">Kuis lagi</button></div>`;$('#kzAgain').onclick=()=>{kz=null;renderKuis()};return}
 const q=KUIS[kz.pool[kz.i]];
 el.innerHTML=`<div class="muted">Soal ${kz.i+1} dari ${kz.pool.length} · ${esc(q.t)} · benar ${kz.ok}</div><h3 style="margin-top:8px;font-size:19px;line-height:1.4">${esc(q.q)}</h3>${q.o.map((o,j)=>`<button class="opt${kz.ans===null?'':j===q.a?' ok':j===kz.ans?' no':''}" data-j="${j}"${kz.ans===null?'':' disabled'}>${String.fromCharCode(65+j)}. ${esc(o)}</button>`).join('')}${kz.ans===null?'':`<div class="ingat"><b>${kz.ans===q.a?'Benar.':'Belum tepat.'}</b> ${esc(q.e)}</div>${src(q.s)}<div class="btns"><button id="kzNext">Soal berikutnya</button></div>`}`;
 if(kz.ans===null)el.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{kz.ans=+b.dataset.j;const ok=kz.ans===q.a;if(ok)kz.ok++;const s=quizStat[q.t]||{b:0,n:0};s.n++;if(ok)s.b++;quizStat[q.t]=s;S.set('qs',quizStat);countQ();renderKuis()});
 else $('#kzNext').onclick=()=>{kz.i++;kz.ans=null;renderKuis()}}
function renderStat(){const ts=Object.keys(quizStat);
 $('#stat').innerHTML=ts.length?ts.sort((a,b)=>quizStat[a].b/quizStat[a].n-quizStat[b].b/quizStat[b].n).map(t=>{const s=quizStat[t],p=Math.round(s.b/s.n*100);return `<div class="bar"><span>${esc(t)}</span><span class="tr"><i style="width:${p}%;${p<60?'background:var(--alarm)':''}"></i></span><b>${p}% · ${s.n}</b></div>`}).join('')+'<p class="small" style="margin-top:8px">Topik paling lemah di atas; merah bila di bawah 60%.</p>':'<p class="muted">Belum ada data. Kerjakan kuis atau kuis kilat.</p>';
 const last=[];for(let i=27;i>=0;i--)last.push(addDays(TODAY,-i));const set=new Set(days);
 $('#hari').innerHTML=`<div style="display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px">${last.map(d=>`<div title="${d}" style="aspect-ratio:1;border-radius:8px;background:${set.has(d)?'#1f9d55':'rgba(22,33,26,.07)'}"></div>`).join('')}</div><p class="small" style="margin-top:8px">28 hari terakhir. Streak ${streak()} hari, total ${days.length} hari belajar.</p>`}
$('#mode').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;[...$('#mode').children].forEach(x=>x.setAttribute('aria-pressed',x===b));const m=b.dataset.m;$('#mFc').hidden=m!=='fc';$('#mKuis').hidden=m!=='kuis';$('#mStat').hidden=m!=='stat';if(m==='kuis')renderKuis();if(m==='stat')renderStat()});

/* ---------- OBAT ---------- */
let oGroup='Semua';const groups=['Semua',...new Set(OBAT.map(o=>o.g))];
$('#oChips').innerHTML=groups.map(g=>`<button aria-pressed="${g==='Semua'}" data-g="${esc(g)}">${esc(g)}</button>`).join('');
$('#oChips').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;oGroup=b.dataset.g;[...$('#oChips').children].forEach(x=>x.setAttribute('aria-pressed',x===b));renderObat()});
const ibw=(tb,jk)=>tb?Math.max((jk==='L'?50:45.5)+0.91*(tb-152.4),2):NaN;
const lbw=(bb,tb,jk)=>{if(!tb)return NaN;const bmi=bb/((tb/100)**2);return jk==='L'?9270*bb/(6680+216*bmi):9270*bb/(8780+244*bmi)};
const dec=x=>String(x).replace('.',',');
function renderObat(){const bb=num('oBB'),tb=num('oTB'),jk=$('#oJK').value;const W={TBW:bb,IBW:Math.min(ibw(tb,jk),bb),LBW:Math.min(lbw(bb,tb,jk),bb)};const ok=Number.isFinite(W.IBW);
 $('#oBasis').textContent=ok?`BB aktual ${fmt(bb)} kg · berat ideal (IBW, Devine) ${fmt(W.IBW)} kg · lean body weight (Janmahasatian) ${fmt(W.LBW)} kg. Untuk anak gunakan BB aktual.`:'Isi tinggi badan untuk menghitung IBW dan LBW; sementara semua dosis memakai BB aktual.';
 $('#oTab tbody').innerHTML=OBAT.filter(o=>oGroup==='Semua'||o.g===oGroup).map(o=>{let wb='—',w=1;if(!o.fix){wb=o.b&&ok?o.b:'TBW';w=W[wb];if(!Number.isFinite(w))w=bb}
  let lo=o.fix?o.lo:o.lo*w,hi=o.fix?o.hi:o.hi*w,capped=false;if(o.cap){if(hi>o.cap){hi=o.cap;capped=true}if(lo>o.cap)lo=o.cap}
  const u=o.u,dp=lo<1?2:1;const hasil=Number.isFinite(lo)?(lo===hi?fmt(lo,dp):fmt(lo,dp)+'–'+fmt(hi,dp))+' '+u:'–';
  const vol=u==='ml'?hasil:Number.isFinite(lo)?(lo===hi?fmt(lo/o.c,2):fmt(lo/o.c,2)+'–'+fmt(hi/o.c,2))+' ml':'–';
  const dosis=(o.lo===o.hi?dec(o.lo):dec(o.lo)+'–'+dec(o.hi))+' '+u+(o.fix?' (dosis tetap)':'/kg');
  const bl={TBW:'BB aktual',IBW:'BB ideal',LBW:'Lean BW','—':'—'}[wb];
  return `<tr><td data-l="Obat"><b>${esc(o.n)}</b></td><td data-l="Dosis">${esc(dosis)}</td><td data-l="Basis">${bl}</td><td class="n" data-l="Hasil">${hasil}${capped?' <span class="small">(maks)</span>':''}</td><td class="n" data-l="Volume">${vol}${u!=='ml'?`<div class="small">${fmt(o.c,3)} ${u}/ml</div>`:''}</td><td data-l="Catatan" class="muted">${esc(o.k)}${src(o.s)}</td></tr>`}).join('')}
['oBB','oTB','oJK'].forEach(id=>document.getElementById(id).addEventListener('input',renderObat));

/* ---------- KALKULATOR ---------- */
const kv=(el,arr)=>{document.getElementById(el).innerHTML=arr.map(([k,v])=>`<span>${k}</span><b>${v}</b>`).join('')};
$('#cSrc').outerHTML=src(['holliday','qxmdFluid']).replace('<p class="src">','<p class="src" id="cSrc">');
$('#lSrc').outerHTML=src(['lidokain','laDose']).replace('<p class="src">','<p class="src" id="lSrc">');
$('#bSrc').outerHTML=src(['janma','ardsnet']).replace('<p class="src">','<p class="src" id="bSrc">');
const m421=b=>b<=10?b*4:b<=20?40+(b-10)*2:60+(b-20);
function calc(){
 let bb=num('cBB'),jam=num('cJam');if(bb>0){const m=m421(bb),def=m*(jam||0);$('#cRes').textContent=fmt(m,0)+' ml/jam';kv('cKv',[['Rumatan per hari',fmt(m*24,0)+' ml'],['Defisit puasa',fmt(def,0)+' ml'],['Jam ke-1: ½ defisit + rumatan',fmt(def/2+m,0)+' ml'],['Jam ke-2: ¼ defisit + rumatan',fmt(def/4+m,0)+' ml'],['Jam ke-3: ¼ defisit + rumatan',fmt(def/4+m,0)+' ml']])}else{$('#cRes').textContent='–';kv('cKv',[])}
 bb=num('eBB');const k=num('eKat'),h0=num('eH0'),h1=num('eH1');if(bb>0){const ebv=bb*k,mabl=h0>h1&&h0>0?ebv*(h0-h1)/h0:NaN;$('#eRes').textContent=Number.isFinite(mabl)?fmt(mabl,0)+' ml':'–';kv('eKv',[['Estimasi volume darah (EBV)',fmt(ebv,0)+' ml'],['Perdarahan maksimal diizinkan',Number.isFinite(mabl)?fmt(mabl,0)+' ml':'Hct target harus lebih rendah'],['10% EBV',fmt(ebv*.1,0)+' ml'],['20% EBV',fmt(ebv*.2,0)+' ml']])}
 const ib=num('iBB'),id=num('iDos'),mg=num('iMg'),ml=num('iMl');if(ib>0&&id>=0&&mg>0&&ml>0){const conc=mg*1000/ml,r=id*ib*60/conc;$('#iRes').textContent=fmt(r,1)+' ml/jam';const p=INFUS[$('#iObat').value];kv('iKv',[['Konsentrasi',fmt(conc,1)+' mcg/ml'],['Total per jam',fmt(id*ib*60/1000,2)+' mg/jam'],['Rentang dosis lazim',p.r+' mcg/kg/menit']])}else{$('#iRes').textContent='–';kv('iKv',[])}
 const lb=num('lBB'),lo=$('#lObat').value,adr=$('#lAdr').checked,pct=num('lPct');const LA={lido:[4.5,7,300,500],bupi:[2,3,175,225],ropi:[3,3,200,200]}[lo];
 if(lb>0){const perkg=adr?LA[1]:LA[0],cap=adr?LA[3]:LA[2],mx=Math.min(perkg*lb,cap),mgml=pct*10;$('#lRes').textContent=fmt(mx,0)+' mg';kv('lKv',[['Batas per kg',fmt(perkg,1)+' mg/kg'],['Batas absolut lazim',cap+' mg'],['Konsentrasi '+fmt(pct,3)+'%',fmt(mgml,2)+' mg/ml'],['Volume maksimal',mgml>0?fmt(mx/mgml,1)+' ml':'–']])}
 const u=num('aU');let ab=num('aBB');if(u>=0){const est=u<1?NaN:u<=5?2*u+8:u<=12?3*u+7:NaN;if(!(ab>0))ab=est;let ett,etc,dep;
  if(u<1){ett='3,0–3,5 (neonatus) / 3,5–4,0 (bayi)';etc='3,0–3,5';dep='Konfirmasi dengan auskultasi dan kapnografi'}else{ett=fmt(Math.round((u/4+4)*2)/2,1);etc=fmt(Math.round((u/4+3.5)*2)/2,1);dep=fmt(u/2+12,1)+' cm'}
  const lma=!(ab>0)?'–':ab<5?'1':ab<10?'1,5':ab<20?'2':ab<30?'2,5':ab<50?'3':ab<70?'4':'5';
  $('#aRes').textContent='ETT '+ett;kv('aKv',[['ETT dengan cuff',etc],['Kedalaman oral (di bibir)',dep],['Berat badan dipakai',ab>0?fmt(ab,1)+' kg'+(num('aBB')>0?'':' (estimasi)'):'Isi BB aktual'],['Ukuran LMA',lma],['Rumatan cairan',ab>0?fmt(m421(ab),0)+' ml/jam':'–']])}
 const b1=num('bBB'),t1=num('bTB'),j1=$('#bJK').value;if(b1>0&&t1>0){const bmi=b1/((t1/100)**2),I=ibw(t1,j1),L=lbw(b1,t1,j1),kat=bmi<18.5?'kurus':bmi<25?'normal':bmi<30?'berat berlebih':bmi<40?'obesitas':'obesitas berat';
  $('#bRes').textContent='BMI '+fmt(bmi,1);kv('bKv',[['Kategori (WHO)',kat],['Berat ideal (IBW)',fmt(I,1)+' kg'],['Lean body weight',fmt(L,1)+' kg'],['Volume tidal 6–8 ml/kg IBW',fmt(I*6,0)+'–'+fmt(I*8,0)+' ml']])}
}
$('#iObat').innerHTML=INFUS.map((p,i)=>`<option value="${i}">${esc(p.n)}</option>`).join('');
const setInf=()=>{const p=INFUS[$('#iObat').value];$('#iDos').value=p.d;$('#iMg').value=p.mg;$('#iMl').value=p.ml;calc()};
$('#iObat').addEventListener('change',setInf);
$('#lObat').addEventListener('change',()=>{$('#lPct').value={lido:2,bupi:0.5,ropi:0.5}[$('#lObat').value];calc()});
document.querySelector('[data-v=hitung]').addEventListener('input',calc);

/* ---------- SKOR ---------- */
const SKOR=[
{id:'ald',n:'Skor Aldrete modifikasi',lim:9,lt:'Boleh pindah bila ≥ 9 dan stabil',s:['aldrete'],it:[['Aktivitas',['Tidak menggerakkan ekstremitas','Menggerakkan 2 ekstremitas','Menggerakkan 4 ekstremitas']],['Respirasi',['Apnea','Dispnea atau napas dangkal','Napas dalam dan batuk bebas']],['Sirkulasi (TD dibanding praanestesi)',['Berbeda ≥ 50%','Berbeda 20–49%','Berbeda ≤ 20%']],['Kesadaran',['Tidak berespons','Bangun bila dipanggil','Sadar penuh']],['Saturasi O₂',['< 90% walau dengan O₂','Perlu O₂ agar > 90%','> 92% dengan udara ruang']]]},
{id:'stw',n:'Skor Steward (anak)',lim:5,lt:'Boleh pindah bila ≥ 5',s:['skalaKlasik'],it:[['Kesadaran',['Tidak berespons','Berespons terhadap rangsang','Bangun']],['Jalan napas',['Perlu bantuan','Mempertahankan jalan napas','Batuk atau menangis']],['Gerakan',['Tidak bergerak','Gerak tanpa tujuan','Gerak bertujuan']]]},
{id:'gcs',n:'Glasgow Coma Scale',gcs:1,s:['morgan'],it:[['Mata (E)',['1 Tidak membuka','2 Dengan nyeri','3 Dengan suara','4 Spontan']],['Verbal (V)',['1 Tidak ada','2 Suara tidak jelas','3 Kata tidak sesuai','4 Bingung','5 Orientasi baik']],['Motorik (M)',['1 Tidak ada','2 Ekstensi','3 Fleksi abnormal','4 Menarik dari nyeri','5 Melokalisasi nyeri','6 Mengikuti perintah']]]}];
const CEK=[
{id:'apf',n:'Skor Apfel (risiko PONV dewasa)',s:['apfel','ponvNysora'],it:['Perempuan','Tidak merokok','Riwayat PONV atau mabuk perjalanan','Opioid pascaoperasi'],out:n=>'Perkiraan risiko PONV sekitar '+['10%','20%','40%','60%','80%'][n]},
{id:'stb',n:'STOP-Bang (risiko OSA)',s:['stopbang'],it:['Snoring: mendengkur keras','Tired: sering lelah atau mengantuk siang hari','Observed: henti napas saat tidur terlihat orang lain','Pressure: hipertensi atau sedang diobati','BMI > 35 kg/m²','Age: usia > 50 tahun','Neck: lingkar leher besar (pria ≥ 43 cm, wanita ≥ 41 cm)','Gender: laki-laki'],out:(n,c)=>{const stop=[0,1,2,3].filter(i=>c[i]).length;const hi=n>=5||(stop>=2&&(c[4]||c[6]||c[7]));return hi?'Risiko tinggi OSA':n>=3?'Risiko sedang OSA':'Risiko rendah OSA'}}];
$('#skorBox').innerHTML=SKOR.map(s=>`<div class="glass pad"><h3>${s.n}</h3>${s.it.map(([l,o],j)=>`<label for="${s.id}${j}">${l}</label><select id="${s.id}${j}">${o.map((x,v)=>`<option value="${s.gcs?v+1:v}"${v===o.length-1?' selected':''}>${s.gcs?'':v+' · '}${x}</option>`).join('')}</select>`).join('')}<div class="res" id="${s.id}R" style="margin-top:14px"></div><p class="muted" id="${s.id}T"></p>${src(s.s)}</div>`).join('')+CEK.map(c=>`<div class="glass pad"><h3>${c.n}</h3>${c.it.map((x,j)=>`<label class="chk"><input type="checkbox" id="${c.id}${j}"> ${x}</label>`).join('')}<div class="res" id="${c.id}R" style="margin-top:14px"></div><p class="muted" id="${c.id}T"></p>${src(c.s)}</div>`).join('');
function skor(){SKOR.forEach(s=>{let t=0;s.it.forEach((x,j)=>t+=+document.getElementById(s.id+j).value);const max=s.gcs?15:s.it.length*2;$('#'+s.id+'R').textContent=t+' / '+max;$('#'+s.id+'T').textContent=s.gcs?(t<=8?'GCS ≤ 8: cedera berat, pertimbangkan proteksi jalan napas':t<=12?'Cedera sedang':'Ringan atau normal'):(t>=s.lim?s.lt+': memenuhi syarat.':s.lt+': belum memenuhi syarat.')});
 CEK.forEach(c=>{const ch=c.it.map((x,j)=>document.getElementById(c.id+j).checked);const n=ch.filter(Boolean).length;$('#'+c.id+'R').textContent=n+' / '+c.it.length;$('#'+c.id+'T').textContent=c.out(n,ch)})}
$('#skorBox').addEventListener('input',skor);$('#skorBox').addEventListener('change',skor);
const REF=[['Status fisik ASA',[['I','Pasien sehat normal'],['II','Penyakit sistemik ringan: perokok aktif, hamil, obesitas BMI 30–40, DM atau HT terkontrol'],['III','Penyakit sistemik berat: DM atau HT tidak terkontrol, PPOK, BMI ≥ 40, dialisis rutin'],['IV','Penyakit sistemik berat yang terus mengancam jiwa: infark atau stroke < 3 bulan, sepsis'],['V','Moribund, tidak diharapkan bertahan tanpa operasi'],['VI','Mati batang otak untuk donor organ'],['E','Ditambahkan untuk operasi darurat']],['asaPS']],
['Mallampati (modifikasi Samsoon-Young)',[['I','Palatum mole, fauces, uvula, dan pilar terlihat'],['II','Palatum mole, fauces, dan uvula terlihat'],['III','Palatum mole dan pangkal uvula terlihat'],['IV','Hanya palatum durum terlihat']],['skalaKlasik']],
['Cormack-Lehane',[['1','Seluruh glotis terlihat'],['2','Sebagian glotis terlihat'],['3','Hanya epiglotis terlihat'],['4','Epiglotis tidak terlihat']],['skalaKlasik']],
['Bromage (blok motorik)',[['0','Mampu mengangkat tungkai lurus'],['1','Hanya mampu menekuk lutut dan menggerakkan kaki'],['2','Tidak mampu menekuk lutut, kaki masih bergerak'],['3','Tidak mampu menggerakkan lutut maupun kaki']],['morgan']],
['Skala sedasi Ramsay',[['1','Cemas, gelisah'],['2','Kooperatif, orientasi baik, tenang'],['3','Hanya berespons terhadap perintah'],['4','Tidur, respons cepat terhadap ketukan glabela atau suara keras'],['5','Tidur, respons lambat'],['6','Tidak ada respons']],['skalaKlasik']]];
$('#refBox').innerHTML=REF.map(([n,r,s])=>`<details class="glass t"><summary><h3>${n}</h3><span class="tag">${r.length} tingkat</span></summary><div class="bd scroll"><table><tbody>${r.map(([a,b])=>`<tr><td class="n" style="text-align:left;width:3em">${a}</td><td>${b}</td></tr>`).join('')}</tbody></table>${src(s)}</div></details>`).join('');

/* ---------- KRISIS ---------- */
$('#krisisBox').innerHTML=KRISIS.map(k=>`<details class="glass"><summary>${esc(k.n)}</summary><p class="sign"><b>Tanda:</b> ${esc(k.s)}</p><ol>${k.l.map(x=>`<li>${esc(x)}</li>`).join('')}</ol><div style="padding:0 20px 14px">${src(k.r)}</div></details>`).join('');

/* ---------- SUMBER ---------- */
const gs=[...new Set(SK.map(k=>SUMBER[k].g))];
$('#srcList').innerHTML=gs.map(g=>`<div class="glass pad" style="margin-bottom:14px"><h3>${esc(g)}</h3><ol style="margin:0;padding-left:0;list-style:none">${SK.filter(k=>SUMBER[k].g===g).map(k=>{const s=SUMBER[k];return `<li style="margin:8px 0"><b>[${srcNo(k)}]</b> ${s.u?`<a href="${esc(s.u)}" target="_blank" rel="noopener">${esc(s.t)}</a>`:esc(s.t)}</li>`}).join('')}</ol></div>`).join('');


/* ---------- MISI ---------- */
let misiH=null;
function mountMisi(){if(misiH||$('#misiWrap .no3d'))return;try{if(window.Misi&&Misi.ok){misiH=Misi.mount($('#misiWrap'),{onProgress:(i,n,s)=>{if(AH.onMisiProgress)AH.onMisiProgress(i,n,s)},onFinish:(id,pct,el,skor,dur)=>{misiBest[id]=Math.max(misiBest[id]||0,pct);S.set('misi',misiBest);markStudy();DB.skor('misi','solo',pct,{id,skor,dur});const m=MISI_DATA.find(x=>x.id===id);if(el&&m)el.innerHTML=src(m.s);if(misiH)misiH.setBest(misiBest);if(AH.onMisiFinish)AH.onMisiFinish(id,pct,skor,dur)}});misiH.setBest(misiBest);AH.misi=misiH}else no3d($('#misiWrap'))}catch(e){misiH=null;no3d($('#misiWrap'))}}
/* ---------- PROFIL ---------- */
let pfUserInit=false;function fillProfil(){const P=prof();$('#pfNama').value=P.nama||'';$('#pfUser').value=(DB.profile&&DB.profile.username)||'';$('#pfUserFb').textContent=DB.profile&&DB.profile.username?'Masuk bisa memakai username ini atau email.':'Belum ada username. Buat agar bisa masuk tanpa email.';$('#pfUserFb').className='fieldfb';if(!pfUserInit&&window.AH_cekUsername){pfUserInit=true;AH_cekUsername('#pfUser','#pfUserFb',()=>(DB.profile&&DB.profile.username)||'')}$('#pfKampus').value=P.kampus||'';$('#pfSem').value=P.semester||'';$('#pfPesan').value=P.pesan||'';$('#ukom').value=S.get('ukom','');$('#tglUts').value=S.get('tgl_uts','');$('#tglUas').value=S.get('tgl_uas','');$('#pfEmail').textContent=DB.user?DB.user.email:'';$('#pfKode').textContent=(DB.profile&&DB.profile.kode)||'– (jalankan supabase-setup.sql terbaru)'}
$('#pfForm').addEventListener('submit',async e=>{e.preventDefault();$('#pfMsg').textContent='Menyimpan…';try{const un=$('#pfUser').value.trim().toLowerCase(),lama=(DB.profile&&DB.profile.username)||'';if(un&&!/^[a-z0-9_.]{3,20}$/.test(un))throw new Error('Username harus 3–20 karakter: huruf kecil, angka, titik, atau garis bawah.');await DB.simpanProfil({nama:$('#pfNama').value.trim(),kampus:$('#pfKampus').value.trim(),semester:parseInt($('#pfSem').value)||null});if(un!==lama)await DB.simpanUsername(un);S.set('pesan',$('#pfPesan').value);S.set('ukom',$('#ukom').value);S.set('tgl_uts',$('#tglUts').value);S.set('tgl_uas',$('#tglUas').value);$('#pfMsg').textContent='Profil tersimpan.';renderHome()}catch(er){$('#pfMsg').textContent=er.message}});
$('#pwForm').addEventListener('submit',async e=>{e.preventDefault();$('#pwMsg').textContent='Menyimpan…';try{await DB.gantiSandi($('#pw1').value);$('#pw1').value='';$('#pwMsg').textContent='Kata sandi berhasil diganti.'}catch(er){$('#pwMsg').textContent=er.message}});
$('#btnKeluar').onclick=async()=>{await DB.keluar();location.hash='';location.reload()};
/* ---------- PENCARIAN GLOBAL ---------- */
const IDX=[];
TOPIK.forEach(t=>IDX.push({t:t.j,d:t.r,x:(t.j+' '+t.r+' '+(t.p||[]).join(' ')+' '+(t.i||'')+' '+(t.jb||[]).join(' ')).toLowerCase(),k:isKul(t)?'Materi mahasiswa':'Materi',go:()=>openTopic(t.id)}));
OBAT.forEach(o=>IDX.push({k:'Obat',t:o.n,d:o.k,x:(o.n+' '+o.g+' '+o.k).toLowerCase(),go:()=>{location.hash='#obat'}}));
ALAT.forEach(a=>IDX.push({k:'Alat 3D',t:a.n,d:a.f,x:(a.n+' '+a.f+' '+a.u).toLowerCase(),go:()=>{labId=a.id;location.hash='#lab';setTimeout(()=>{if(labM)labM.set(a.id);renderLab()},60)}}));
KRISIS.forEach(k=>IDX.push({k:'Krisis',t:k.n,d:k.s,x:(k.n+' '+k.s+' '+k.l.join(' ')).toLowerCase(),go:()=>{location.hash='#krisis'}}));
RESPONSI.forEach(r=>IDX.push({k:'Responsi',t:r.q,d:r.a,x:(r.q+' '+r.a).toLowerCase(),go:()=>{location.hash='#responsi'}}));
(window.CEKLIS||[]).forEach(c=>IDX.push({k:'Checklist',t:c.n,d:c.ringkas,x:(c.n+' '+c.sub+' '+c.fase.flatMap(f=>f.it.map(i=>i.t)).join(' ')).toLowerCase(),go:()=>{location.hash='#ceklis'}}));
OSCE.concat(window.OSCE_KAMPUS||[]).forEach((o,i)=>IDX.push({k:'OSCE',t:o.n,d:o.sk,x:(o.n+' '+o.sk+' '+o.it.join(' ')).toLowerCase(),go:()=>{location.hash='#osce'}}));
ASKAN.forEach(a=>IDX.push({k:'Askan',t:a.j,d:a.kasus,x:(a.j+' '+a.kasus).toLowerCase(),go:()=>{location.hash='#askan'}}));MISI_DATA.forEach(m=>IDX.push({k:'Misi',t:m.n,d:m.sub||'',x:(m.n+' '+(m.sub||'')+' '+m.steps.map(s=>s.t).join(' ')).toLowerCase(),go:()=>{location.hash='#misi'}}));
DATA_NORMAL.forEach(d=>IDX.push({k:'Data',t:d.n,d:d.r.map(r=>r[0]).join(', '),x:(d.n+' '+d.r.flat().join(' ')).toLowerCase(),go:()=>{location.hash='#data'}}));
let sHits=[];
$('#gsearch').addEventListener('input',e=>{const q=e.target.value.trim().toLowerCase();const box=$('#sres');if(q.length<2){box.hidden=true;return}
 const words=q.split(/\s+/);sHits=IDX.filter(it=>words.every(w=>it.x.includes(w))).slice(0,14);
 box.innerHTML=sHits.length?sHits.map((h,i)=>`<a href="#" data-h="${i}"><b>${esc(h.t)}</b><small>${esc(h.k)} · ${esc(String(h.d).slice(0,110))}</small></a>`).join(''):'<a href="#" tabindex="-1"><small>Tidak ditemukan. Coba kata lain.</small></a>';box.hidden=false});
$('#sres').addEventListener('click',e=>{const a=e.target.closest('[data-h]');e.preventDefault();if(!a)return;$('#sres').hidden=true;$('#gsearch').value='';sHits[+a.dataset.h].go()});
document.addEventListener('click',e=>{if(!e.target.closest('.search'))$('#sres').hidden=true});
$('#gsearch').addEventListener('keydown',e=>{if(e.key==='Enter'&&sHits[0]){e.preventDefault();$('#sres').hidden=true;$('#gsearch').value='';sHits[0].go()}if(e.key==='Escape')$('#sres').hidden=true});

/* ---------- ROUTER ---------- */
const views=[...document.querySelectorAll('[data-v]')];
function go(){const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;if(document.startViewTransition&&!rm&&go.ready){try{document.startViewTransition(goNow);return}catch(e){}}goNow()}
function goNow(){const h=(location.hash||'#beranda').slice(1).split('?')[0];let v=views.some(x=>x.dataset.v===h)?h:'beranda';if(v==='admin'&&!DB.isAdmin)v='beranda';views.forEach(x=>x.hidden=x.dataset.v!==v);
 tandaiNav();tutupSheet();if(!$('#reader').hidden)tutupBaca();
 closeSide();
 if(v==='beranda')renderHome();
 if(v==='lab')mountLab();
 if(v==='kuliah')renderKuliah();
 if(v==='misi')mountMisi();
 if(v==='latihan'){renderBoxes();renderStat()}
 if(v==='profil')fillProfil();
 if(v!=='game'&&klTimer&&kl&&!kl.over){endKl()}
 if(AH.pages[v])try{AH.pages[v]()}catch(e){console.error(e)}
 window.scrollTo(0,0)}
addEventListener('hashchange',go);
Object.assign(AH,{svg,$,esc,S,src,fmt,shuffle,TODAY,addDays,markStudy,countQ,renderHome,openTopic,mountMisi,go,quizStat:()=>quizStat,doneMap:()=>doneMap,misiBest:()=>misiBest,days:()=>days,streak,donePct,dayIdx,setLab:(id)=>{labId=id;if(labM)labM.set(id);renderLab()}});
setTimeout(()=>{go.ready=true;document.documentElement.classList.add('vt-ready')},800);renderTopik();renderKuliah();renderLab();renderGame();renderObat();setInf();calc();skor();fcNext();renderHome();
};
