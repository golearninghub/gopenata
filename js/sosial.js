/* Teman & chat: pertemanan lewat ID 6 digit, chat pribadi, dan notifikasi langsung (Supabase Realtime). */
window.AH_SOSIAL=function(){
const {$,esc}=AH;const sb=DB.sb,me=DB.user.id;
const root=$('#temanRoot');
let teman=[],prof={},unread={},last={},open=null,msgs=[],ch=null,audio=null;
const ini=n=>(n||'?').trim().split(/\s+/).slice(0,2).map(x=>x[0]).join('').toUpperCase();
const jam=t=>new Date(t).toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'});
const tgl=t=>{const d=new Date(t),n=new Date();return d.toDateString()===n.toDateString()?jam(t):d.toLocaleDateString('id-ID',{day:'numeric',month:'short'})};
const avatar=(id,cls='')=>{const p=prof[id]||{};const h=[...(p.kode||id)].reduce((a,c)=>a+c.charCodeAt(0),0)%5;return `<span class="cav h${h} ${cls}">${esc(ini(p.nama))}</span>`};
const kodeSaya=()=>(DB.profile&&DB.profile.kode)||'······';

/* ---------- data ---------- */
async function muat(){
 const {data:t}=await sb.from('teman').select('*').or(`peminta.eq.${me},penerima.eq.${me}`);teman=t||[];
 const ids=[...new Set(teman.flatMap(x=>[x.peminta,x.penerima]).filter(x=>x!==me))];
 if(ids.length){const {data:p}=await sb.from('profiles').select('id,nama,kampus,kode').in('id',ids);(p||[]).forEach(x=>prof[x.id]=x)}
 const {data:u}=await sb.from('pesan').select('dari').eq('ke',me).eq('dibaca',false);unread={};(u||[]).forEach(r=>unread[r.dari]=(unread[r.dari]||0)+1);
 const {data:l}=await sb.from('pesan').select('*').or(`dari.eq.${me},ke.eq.${me}`).order('created_at',{ascending:false}).limit(300);last={};(l||[]).forEach(m=>{const o=m.dari===me?m.ke:m.dari;if(!last[o])last[o]=m});
 badge()}
const relasi=id=>teman.find(x=>x.peminta===id||x.penerima===id);
const daftarTeman=()=>teman.filter(x=>x.status==='diterima').map(x=>x.peminta===me?x.penerima:x.peminta).sort((a,b)=>((last[b]||{}).created_at||'').localeCompare((last[a]||{}).created_at||''));
function badge(){const n=Object.values(unread).reduce((a,b)=>a+b,0)+teman.filter(x=>x.status==='menunggu'&&x.penerima===me).length;const a=document.querySelector('#nav a[href="#teman"]');if(a){let s=a.querySelector('.nbadge');if(!s){s=document.createElement('span');s.className='nbadge';a.appendChild(s)}s.textContent=n>99?'99+':n;s.hidden=!n;if(n)s.classList.remove('bump'),void s.offsetWidth,s.classList.add('bump')}document.title=(n?`(${n}) `:'')+'AnesthHub · Ruang Belajar Penata Anestesi'}

/* ---------- tampilan ---------- */
function render(){
 const masuk=teman.filter(x=>x.status==='menunggu'&&x.penerima===me),keluar=teman.filter(x=>x.status==='menunggu'&&x.peminta===me),fr=daftarTeman();
 root.innerHTML=`<div class="chatapp${open?' buka':''}">
 <aside class="clist card">
  <div class="myid clay"><span class="small">ID saya</span><b>${esc(kodeSaya())}</b><button class="ghost sm" id="cpId">Salin</button></div>
  <form id="addF" class="addf"><input id="addId" inputmode="numeric" maxlength="6" placeholder="ID teman (6 digit)" autocomplete="off"><button>Tambah</button></form><div id="addMsg"></div>
  ${masuk.length?`<div class="sub">Permintaan masuk</div>${masuk.map(r=>`<div class="req">${avatar(r.peminta)}<div><b>${esc((prof[r.peminta]||{}).nama||'Pengguna')}</b><span class="small">ID ${esc((prof[r.peminta]||{}).kode||'')}</span></div><button class="sm" data-ok="${r.id}">Terima</button><button class="ghost sm" data-no="${r.id}">Tolak</button></div>`).join('')}`:''}
  ${keluar.length?`<div class="sub">Menunggu diterima</div>${keluar.map(r=>`<div class="req">${avatar(r.penerima)}<div><b>${esc((prof[r.penerima]||{}).nama||'Pengguna')}</b><span class="small">ID ${esc((prof[r.penerima]||{}).kode||'')}</span></div><button class="ghost sm" data-no="${r.id}">Batal</button></div>`).join('')}`:''}
  <div class="sub">Teman (${fr.length})</div>
  <div class="flist">${flistHtml(fr)}</div>
  ${'Notification' in window&&Notification.permission==='default'?'<button class="ghost sm" id="notifOn" style="margin-top:10px">Aktifkan notifikasi browser</button>':''}
 </aside>
 <section class="cpane card">${open?pane():`<div class="cempty"><div class="clay bigicon"><svg viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/></svg></div><h3>Pilih teman untuk mulai chat</h3><p class="muted">Pesan baru muncul langsung beserta notifikasi.</p></div>`}</section></div>`;
 bind()}
function flistHtml(fr){return fr.map(id=>{const l=last[id];return `<button class="fr${open===id?' on':''}" data-f="${id}">${avatar(id)}<span class="fi"><b>${esc((prof[id]||{}).nama||'Pengguna')}</b><span>${l?esc((l.dari===me?'Anda: ':'')+l.isi):esc((prof[id]||{}).kampus||'Belum ada pesan')}</span></span><span class="fm">${l?`<small>${tgl(l.created_at)}</small>`:''}${unread[id]?`<em>${unread[id]}</em>`:''}</span></button>`}).join('')||'<p class="muted">Belum ada teman. Bagikan ID Anda atau masukkan ID teman.</p>'}
function pane(){const p=prof[open]||{};return `<header class="chead"><button class="ghost sm back" id="cBack" aria-label="Kembali">←</button>${avatar(open)}<div><b>${esc(p.nama||'Pengguna')}</b><span class="small">${esc([p.kampus,'ID '+(p.kode||'')].filter(Boolean).join(' · '))}</span></div><button class="ghost sm" id="cHapus">Hapus teman</button></header>
 <div class="cmsgs" id="cMsgs">${msgs.map(bubble).join('')||'<p class="muted" style="text-align:center;margin-top:30px">Belum ada pesan. Sapa temanmu!</p>'}</div>
 <form class="cinput" id="cF"><textarea id="cTxt" rows="1" maxlength="2000" placeholder="Tulis pesan…"></textarea><button aria-label="Kirim">Kirim</button></form>`}
const bubble=m=>`<div class="cb ${m.dari===me?'me':'them'}${m._new?' pop':''}"><p>${esc(m.isi)}</p><small>${jam(m.created_at)}${m.dari===me?(m.dibaca?' · dibaca':''):''}</small></div>`;
function bind(){
 const cp=$('#cpId');if(cp)cp.onclick=async()=>{try{await navigator.clipboard.writeText(kodeSaya());cp.textContent='Tersalin'}catch(e){cp.textContent=kodeSaya()}setTimeout(()=>{if(cp.isConnected)cp.textContent='Salin'},1500)};
 $('#addF').onsubmit=async e=>{e.preventDefault();const k=$('#addId').value.replace(/\D/g,'');const say=(t,ok)=>$('#addMsg').innerHTML=`<div class="${ok?'okmsg':'err'}">${esc(t)}</div>`;
  if(k.length!==6)return say('ID terdiri atas 6 angka.');if(k===kodeSaya())return say('Itu ID Anda sendiri.');
  const {data:p}=await sb.from('profiles').select('id,nama,kampus,kode').eq('kode',k).maybeSingle();if(!p)return say('ID tidak ditemukan. Periksa kembali.');prof[p.id]=p;
  const r=relasi(p.id);if(r){if(r.status==='diterima')return say(`${p.nama} sudah menjadi teman Anda.`);if(r.penerima===me){await terima(r.id);return say(`Anda sekarang berteman dengan ${p.nama}.`,true)}return say('Permintaan sudah dikirim, tunggu diterima.')}
  const {error}=await sb.from('teman').insert({penerima:p.id});if(error)return say(DB.pesanError?DB.pesanError(error):error.message);await muat();render();say(`Permintaan pertemanan dikirim ke ${p.nama}.`,true)};
 root.querySelectorAll('[data-ok]').forEach(b=>b.onclick=()=>terima(b.dataset.ok));
 root.querySelectorAll('[data-no]').forEach(b=>b.onclick=async()=>{await sb.from('teman').delete().eq('id',b.dataset.no);await muat();render()});
 root.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>buka(b.dataset.f));
 const nb=$('#notifOn');if(nb)nb.onclick=async()=>{try{await Notification.requestPermission()}catch(e){}render()};
 if(open){$('#cBack').onclick=()=>{open=null;render()};
  $('#cHapus').onclick=async e=>{const b=e.currentTarget;if(!b.dataset.c){b.dataset.c=1;b.textContent='Yakin hapus?';return}const r=relasi(open);if(r)await sb.from('teman').delete().eq('id',r.id);open=null;await muat();render()};
  const ta=$('#cTxt');ta.addEventListener('input',()=>{ta.style.height='auto';ta.style.height=Math.min(140,ta.scrollHeight)+'px'});
  ta.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();$('#cF').dispatchEvent(new Event('submit',{cancelable:true,bubbles:true}))}});
  $('#cF').onsubmit=async e=>{e.preventDefault();const isi=ta.value.trim();if(!isi)return;ta.value='';ta.style.height='auto';
   const {data,error}=await sb.from('pesan').insert({ke:open,isi}).select().single();if(error){toast({judul:'Pesan gagal terkirim',isi:error.message,err:true});ta.value=isi;return}
   data._new=true;msgs.push(data);last[open]=data;tampilPesan();refreshList()};
  scrollBawah()}}
function tampilPesan(){const c=$('#cMsgs');if(!c)return;c.innerHTML=msgs.map(bubble).join('');msgs.forEach(m=>delete m._new);scrollBawah()}
function scrollBawah(){const c=$('#cMsgs');if(c)c.scrollTop=c.scrollHeight}
function refreshList(){const fl=root.querySelector('.flist');if(!fl)return;fl.innerHTML=flistHtml(daftarTeman());fl.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>buka(b.dataset.f))}
async function terima(id){await sb.from('teman').update({status:'diterima'}).eq('id',id);await muat();render()}
async function buka(id){open=id;msgs=[];render();
 const {data}=await sb.from('pesan').select('*').or(`and(dari.eq.${me},ke.eq.${id}),and(dari.eq.${id},ke.eq.${me})`).order('created_at',{ascending:true}).limit(300);msgs=data||[];
 if(unread[id]){await sb.from('pesan').update({dibaca:true}).eq('dari',id).eq('ke',me).eq('dibaca',false);delete unread[id];badge()}
 if(open===id){tampilPesan();const f=root.querySelector(`[data-f="${id}"] em`);if(f)f.remove()}}

/* ---------- notifikasi ---------- */
let tbox=document.getElementById('toasts');if(!tbox){tbox=document.createElement('div');tbox.id='toasts';tbox.setAttribute('aria-live','polite');document.body.appendChild(tbox)}
function ding(){try{audio=audio||new (window.AudioContext||window.webkitAudioContext)();const t=audio.currentTime;[880,1320].forEach((f,i)=>{const o=audio.createOscillator(),g=audio.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(.0001,t+i*.12);g.gain.exponentialRampToValueAtTime(.18,t+i*.12+.02);g.gain.exponentialRampToValueAtTime(.0001,t+i*.12+.3);o.connect(g);g.connect(audio.destination);o.start(t+i*.12);o.stop(t+i*.12+.32)})}catch(e){}}
function toast({dari,judul,isi,err,aksi}){const el=document.createElement('div');el.className='toast clay'+(err?' err':'');el.innerHTML=`${dari?avatar(dari):'<span class="cav h1">✓</span>'}<div><b>${esc(judul)}</b><p>${esc(isi||'')}</p></div><button class="tx" aria-label="Tutup">×</button>`;
 tbox.appendChild(el);requestAnimationFrame(()=>el.classList.add('in'));const tutup=()=>{el.classList.remove('in');el.classList.add('out');setTimeout(()=>el.remove(),350)};
 el.querySelector('.tx').onclick=e=>{e.stopPropagation();tutup()};if(aksi)el.onclick=()=>{aksi();tutup()};setTimeout(tutup,6000);
 while(tbox.children.length>4)tbox.firstChild.remove()}
AH.toast=toast;
function browserNotif(judul,isi){try{if(document.hidden&&'Notification' in window&&Notification.permission==='granted'){const n=new Notification(judul,{body:isi,tag:'anesthhub-chat'});n.onclick=()=>{window.focus();n.close()}}}catch(e){}}
async function profilDari(id){if(!prof[id]){const {data}=await sb.from('profiles').select('id,nama,kampus,kode').eq('id',id).maybeSingle();if(data)prof[id]=data}return prof[id]||{nama:'Teman'}}
function langganan(){if(ch)return;ch=sb.channel('notif-'+me)
 .on('postgres_changes',{event:'INSERT',schema:'public',table:'pesan',filter:`ke=eq.${me}`},async ({new:m})=>{if(!m)return;last[m.dari]=m;const p=await profilDari(m.dari);
   const dilihat=location.hash==='#teman'&&open===m.dari&&!document.hidden;
   if(dilihat){m._new=true;msgs.push(m);tampilPesan();sb.from('pesan').update({dibaca:true}).eq('id',m.id).then(()=>{})}
   else{unread[m.dari]=(unread[m.dari]||0)+1;badge();ding();toast({dari:m.dari,judul:p.nama||'Pesan baru',isi:m.isi,aksi:()=>{location.hash='#teman';setTimeout(()=>buka(m.dari),60)}});browserNotif('Pesan dari '+(p.nama||'teman'),m.isi)}
   if(location.hash==='#teman'&&!dilihat){if(open)refreshList();else render()}})
 .on('postgres_changes',{event:'INSERT',schema:'public',table:'teman',filter:`penerima=eq.${me}`},async ({new:r})=>{if(!r)return;const p=await profilDari(r.peminta);await muat();ding();toast({dari:r.peminta,judul:'Permintaan pertemanan',isi:`${p.nama||'Seseorang'} ingin berteman dengan Anda.`,aksi:()=>{location.hash='#teman'}});browserNotif('Permintaan pertemanan',(p.nama||'Seseorang')+' ingin berteman');if(location.hash==='#teman')render()})
 .on('postgres_changes',{event:'UPDATE',schema:'public',table:'teman',filter:`peminta=eq.${me}`},async ({new:r})=>{if(!r||r.status!=='diterima')return;const p=await profilDari(r.penerima);await muat();toast({dari:r.penerima,judul:'Permintaan diterima',isi:`Anda sekarang berteman dengan ${p.nama||'teman'}.`,aksi:()=>{location.hash='#teman';setTimeout(()=>buka(r.penerima),60)}});if(location.hash==='#teman')render()})
 .on('postgres_changes',{event:'UPDATE',schema:'public',table:'pesan',filter:`dari=eq.${me}`},({new:m})=>{if(!m)return;const x=msgs.find(y=>y.id===m.id);if(x&&!x.dibaca&&m.dibaca){x.dibaca=true;tampilPesan()}})
 .subscribe()}

AH.pages.teman=async()=>{root.innerHTML='<div class="card pad"><p class="muted">Memuat teman…</p></div>';try{await muat()}catch(e){root.innerHTML=`<div class="card pad"><p class="err">${esc(e.message)}</p><p class="small">Pastikan supabase-setup.sql terbaru sudah dijalankan di Supabase.</p></div>`;return}render();if(open)buka(open)};
AH.kodeSaya=kodeSaya;
muat().catch(()=>{});langganan();
};
