/* Teman & chat: pertemanan lewat ID 6 digit, chat pribadi, dan notifikasi langsung (Supabase Realtime). */
window.AH_SOSIAL=function(){
const {$,esc}=AH;const sb=DB.sb,me=DB.user.id;
const root=$('#temanRoot');
let teman=[],prof={},unread={},last={},open=null,msgs=[],ch=null,audio=null;
const ini=n=>(n||'?').trim().split(/\s+/).slice(0,2).map(x=>x[0]).join('').toUpperCase();
const jam=t=>new Date(t).toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'});
const tgl=t=>{const d=new Date(t),n=new Date();return d.toDateString()===n.toDateString()?jam(t):d.toLocaleDateString('id-ID',{day:'numeric',month:'short'})};
const pratinjau=isi=>STIKER.parse(isi)?'Mengirim stiker':isi;
const avatar=(id,cls='')=>{const p=prof[id]||{};const h=[...(p.kode||id)].reduce((a,c)=>a+c.charCodeAt(0),0)%5;return `<span class="cav h${h} ${cls}" data-uid="${id}">${esc(ini(p.nama))}</span>`};
const kodeSaya=()=>(DB.profile&&DB.profile.kode)||'';
let skemaOk=true,alasan='';
async function pastikanKode(){if(kodeSaya()){skemaOk=true;return true}const {data,error}=await sb.from('profiles').select('kode').eq('id',me).maybeSingle();if(error){skemaOk=false;alasan=/kode/i.test(error.message||'')?'Kolom ID belum terbaca oleh server Supabase (cache skema). Jalankan perintah: notify pgrst, \'reload schema\'; di SQL Editor, tunggu 1 menit, lalu muat ulang.':'Server menjawab: '+(error.message||error.code||'galat tidak dikenal');return false}if(data&&data.kode){if(DB.profile)DB.profile.kode=data.kode;else DB.profile={kode:data.kode};skemaOk=true;return true}skemaOk=false;alasan=data?'Akun ini belum punya ID. Jalankan perbaikan-chat.sql sekali lagi.':'Profil untuk akun '+(DB.user.email||'ini')+' tidak ditemukan di database yang dipakai situs. Pastikan js/config.js mengarah ke proyek Supabase tempat SQL dijalankan.';return false}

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
function badge(){const n=Object.values(unread).reduce((a,b)=>a+b,0)+teman.filter(x=>x.status==='menunggu'&&x.penerima===me).length;const a=document.querySelector('#nav a[href="#teman"]');if(a){let s=a.querySelector('.nbadge');if(!s){s=document.createElement('span');s.className='nbadge';a.appendChild(s)}s.textContent=n>99?'99+':n;s.hidden=!n;if(n)s.classList.remove('bump'),void s.offsetWidth,s.classList.add('bump')}document.querySelectorAll('[data-gbadge=teman]').forEach(el=>{el.textContent=n>99?'99+':n;el.hidden=!n});document.title=(n?`(${n}) `:'')+'AnesthHub · Ruang Belajar Penata Anestesi'}

/* ---------- tampilan ---------- */
function render(){
 const masuk=teman.filter(x=>x.status==='menunggu'&&x.penerima===me),keluar=teman.filter(x=>x.status==='menunggu'&&x.peminta===me),fr=daftarTeman();
 root.innerHTML=`<div class="chatapp${open?' buka':''}">
 <aside class="clist card">
  ${kodeSaya()?`<div class="myid clay"><span class="small">ID saya · bagikan ke teman</span><b>${esc(kodeSaya())}</b><button class="ghost sm" id="cpId">Salin</button></div>`:`<div class="err fatal"><b>ID 6 digit belum tersedia.</b><br>${esc(alasan||'Database belum diperbarui. Jalankan perbaikan-chat.sql di Supabase (SQL Editor → Run).')}<div class="btns"><button class="sm" id="cobaLagi">Coba lagi</button></div><p class="small" style="margin:6px 0 0">Akun: ${esc(DB.user.email||'')} · Proyek: ${esc((window.AH_CONFIG||{}).url||'').replace('https://','').replace('.supabase.co','')}</p></div>`}
  ${window.HADIR?HADIR.sakelar():''}<form id="addF" class="addf"><input id="addId" inputmode="numeric" maxlength="6" placeholder="ID teman (6 digit)" autocomplete="off"><button>Tambah</button></form><div id="addMsg"></div>
  ${masuk.length?`<div class="sub">Permintaan masuk</div>${masuk.map(r=>`<div class="req">${avatar(r.peminta)}<div><b>${esc((prof[r.peminta]||{}).nama||'Pengguna')}</b><span class="small">ID ${esc((prof[r.peminta]||{}).kode||'')}</span></div><button class="sm" data-ok="${r.id}">Terima</button><button class="ghost sm" data-no="${r.id}">Tolak</button></div>`).join('')}`:''}
  ${keluar.length?`<div class="sub">Menunggu diterima</div>${keluar.map(r=>`<div class="req">${avatar(r.penerima)}<div><b>${esc((prof[r.penerima]||{}).nama||'Pengguna')}</b><span class="small">ID ${esc((prof[r.penerima]||{}).kode||'')}</span></div><button class="ghost sm" data-no="${r.id}">Batal</button></div>`).join('')}`:''}
  <div class="sub">Teman (${fr.length})</div>
  <div class="flist">${flistHtml(fr)}</div>
  ${'Notification' in window&&Notification.permission==='default'?'<button class="ghost sm" id="notifOn" style="margin-top:10px">Aktifkan notifikasi browser</button>':''}
 </aside>
 <section class="cpane card">${open?pane():`<div class="cempty"><div class="clay bigicon"><svg viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/></svg></div><h3>Pilih teman untuk mulai chat</h3><p class="muted">Pesan baru muncul langsung beserta notifikasi.</p></div>`}</section></div>`;
 bind();if(window.HADIR){HADIR.pasangSakelar(root);if(fr.length)HADIR.muat(fr);else HADIR.hias(root)}}
function flistHtml(fr){return fr.map(id=>{const l=last[id];return `<button class="fr${open===id?' on':''}" data-f="${id}">${avatar(id)}<span class="fi"><b>${esc((prof[id]||{}).nama||'Pengguna')} <span class="hst" data-hstat="${id}" hidden></span></b><span>${l?esc((l.dari===me?'Anda: ':'')+pratinjau(l.isi)):esc((prof[id]||{}).kampus||'Belum ada pesan')}</span></span><span class="fm">${l?`<small>${tgl(l.created_at)}</small>`:''}${unread[id]?`<em>${unread[id]}</em>`:''}</span></button>`}).join('')||'<p class="muted">Belum ada teman. Bagikan ID Anda atau masukkan ID teman.</p>'}
function pane(){const p=prof[open]||{};return `<header class="chead"><button class="ghost sm back" id="cBack" aria-label="Kembali">←</button>${avatar(open)}<div><b>${esc(p.nama||'Pengguna')}</b><span class="small"><span class="hst" data-hstat="${open}" hidden></span>${esc([p.kampus,'ID '+(p.kode||'')].filter(Boolean).join(' · '))}</span></div><button class="ghost sm" id="cHapus">Hapus teman</button></header>
 <div class="cmsgs" id="cMsgs">${msgs.map(bubble).join('')||'<p class="muted" style="text-align:center;margin-top:30px">Belum ada pesan. Sapa temanmu!</p>'}</div>
 <div class="picker clay" id="pk" hidden></div>
 <form class="cinput" id="cF"><button type="button" class="ghost ic" id="bEmo" aria-label="Emoji" title="Emoji"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0"/><path d="M9 9.5h.01M15 9.5h.01"/></svg></button><button type="button" class="ghost ic" id="bStk" aria-label="Stiker" title="Stiker"><svg viewBox="0 0 24 24"><path d="M14 3H6a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h8l7-7V6a3 3 0 0 0-3-3"/><path d="M14 21v-4a3 3 0 0 1 3-3h4"/><path d="M8.5 13a3.5 3.5 0 0 0 5 0"/><path d="M9 9h.01M13 9h.01"/></svg></button><textarea id="cTxt" rows="1" maxlength="2000" placeholder="Tulis pesan…"></textarea><button aria-label="Kirim" class="send">Kirim</button></form>`}
const bubble=m=>{const st=STIKER.parse(m.isi);if(st)return `<div class="cb stkb ${m.dari===me?'me':'them'}${m._new?' pop':''}">${STIKER.svg(st)}<small>${jam(m.created_at)}${m.dari===me&&m.dibaca?' · dibaca':''}</small></div>`;return `<div class="cb ${m.dari===me?'me':'them'}${m._new?' pop':''}${/^\p{Extended_Pictographic}{1,3}$/u.test(m.isi.replace(/\s|\u200d|\ufe0f/g,''))?' emo':''}"><p>${esc(m.isi)}</p><small>${jam(m.created_at)}${m.dari===me?(m.dibaca?' · dibaca':''):''}</small></div>`};
function bind(){
 const cl=$('#cobaLagi');if(cl)cl.onclick=()=>AH.pages.teman();
 const cp=$('#cpId');if(cp)cp.onclick=async()=>{try{await navigator.clipboard.writeText(kodeSaya());cp.textContent='Tersalin'}catch(e){cp.textContent=kodeSaya()}setTimeout(()=>{if(cp.isConnected)cp.textContent='Salin'},1500)};
 $('#addF').onsubmit=async e=>{e.preventDefault();const k=$('#addId').value.replace(/\D/g,'');const say=(t,ok)=>$('#addMsg').innerHTML=`<div class="${ok?'okmsg':'err'}">${esc(t)}</div>`;
  if(!skemaOk)return say('Fitur teman belum aktif: jalankan supabase-setup.sql terbaru di Supabase.');if(k.length!==6)return say('ID terdiri atas 6 angka.');if(k===kodeSaya())return say('Itu ID Anda sendiri.');
  const {data:p}=await sb.from('profiles').select('id,nama,kampus,kode').eq('kode',k).maybeSingle();if(!p)return say('ID tidak ditemukan. Periksa kembali.');prof[p.id]=p;
  const r=relasi(p.id);if(r){if(r.status==='diterima')return say(`${p.nama} sudah menjadi teman Anda.`);if(r.penerima===me){await terima(r.id);return say(`Anda sekarang berteman dengan ${p.nama}.`,true)}return say('Permintaan sudah dikirim, tunggu diterima.')}
  const {error}=await sb.from('teman').insert({penerima:p.id});if(error)return say(DB.pesanError?DB.pesanError(error):error.message);await muat();render();say(`Permintaan pertemanan dikirim ke ${p.nama}.`,true)};
 root.querySelectorAll('[data-ok]').forEach(b=>b.onclick=()=>terima(b.dataset.ok));
 root.querySelectorAll('[data-no]').forEach(b=>b.onclick=async()=>{await sb.from('teman').delete().eq('id',b.dataset.no);await muat();render()});
 root.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>buka(b.dataset.f));
 const nb=$('#notifOn');if(nb)nb.onclick=async()=>{try{await Notification.requestPermission()}catch(e){}render()};
 if(open){$('#cBack').onclick=()=>{open=null;pkTab=null;render()};
  $('#cHapus').onclick=async e=>{const b=e.currentTarget;if(!b.dataset.c){b.dataset.c=1;b.textContent='Yakin hapus?';return}const r=relasi(open);if(r)await sb.from('teman').delete().eq('id',r.id);open=null;await muat();render()};
  const ta=$('#cTxt');ta.addEventListener('input',()=>{ta.style.height='auto';ta.style.height=Math.min(140,ta.scrollHeight)+'px'});
  ta.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();$('#cF').dispatchEvent(new Event('submit',{cancelable:true,bubbles:true}))}});
  $('#cF').onsubmit=async e=>{e.preventDefault();const isi=ta.value.trim();if(!isi)return;ta.value='';ta.style.height='auto';if(!await kirim(isi))ta.value=isi};
  $('#bEmo').onclick=()=>picker('emoji');$('#bStk').onclick=()=>picker('stiker');
  scrollBawah()}}
async function kirim(isi){const to=open;const {data,error}=await sb.from('pesan').insert({ke:to,isi}).select().single();if(error){toast({judul:'Pesan gagal terkirim',isi:error.message,err:true});return false}
 data._new=true;if(open===to){msgs.push(data);tampilPesan()}last[to]=data;refreshList();return true}
/* ---------- emoji & stiker ---------- */
let pkTab=null,pkKat='Kesehatan',buat={c:'suntik',bg:'#e3f2e8',m:'senyum',t:'Semangat!'};
const stikerku=()=>DB.get('stikerku',[]);
function picker(tab){const p=$('#pk');if(!p)return;if(pkTab===tab&&!p.hidden){p.hidden=true;pkTab=null;return}pkTab=tab;p.hidden=false;drawPicker()}
function drawPicker(){const p=$('#pk');if(!p)return;const tabs=`<div class="pktabs">${[['emoji','Emoji'],['stiker','Stiker'],['buat','Buat stiker']].map(([k,n])=>`<button type="button" data-pt="${k}" aria-pressed="${pkTab===k}">${n}</button>`).join('')}<button type="button" class="pkx" aria-label="Tutup">×</button></div>`;
 let body='';
 if(pkTab==='emoji')body=`<div class="pkkat">${Object.keys(STIKER.EMOJI).map(k=>`<button type="button" data-pk="${k}" aria-pressed="${pkKat===k}">${k==='Kesehatan'?'Kesehatan & anestesi':k}</button>`).join('')}</div><div class="emogrid">${STIKER.EMOJI[pkKat].map(e=>`<button type="button" data-e="${e}">${e}</button>`).join('')}</div>`;
 if(pkTab==='stiker'){const mine=stikerku();body=`${mine.length?`<div class="sub">Stiker buatan saya</div><div class="stkgrid">${mine.map((x,i)=>`<button type="button" data-my="${i}" title="${esc(x.t)}">${STIKER.svg(x)}</button>`).join('')}</div>`:''}<div class="sub">Kesehatan & anestesi</div><div class="stkgrid">${STIKER.BAWAAN.map(b=>`<button type="button" data-s="${b[0]}" title="${esc(b[2])}">${STIKER.svg({c:b[1],t:b[2],bg:b[3],m:b[4]})}</button>`).join('')}</div>`}
 if(pkTab==='buat')body=`<div class="buat"><div class="bprev">${STIKER.svg(buat)}</div><div><label>Karakter</label><div class="chars">${Object.entries(STIKER.CH).map(([k,v])=>`<button type="button" data-c="${k}" aria-pressed="${buat.c===k}" title="${esc(v.n)}">${STIKER.svg({c:k,bg:'#ffffff',m:buat.m,t:''})}</button>`).join('')}</div>
  <label>Ekspresi</label><div class="chipsm">${[['senyum','Senyum'],['kedip','Kedip'],['kaget','Kaget'],['tidur','Tidur']].map(([k,n])=>`<button type="button" data-m="${k}" aria-pressed="${buat.m===k}">${n}</button>`).join('')}</div>
  <label>Warna</label><div class="sw">${STIKER.BG.map(c=>`<button type="button" data-bg="${c}" aria-pressed="${buat.bg===c}" style="background:${c}" aria-label="Warna ${c}"></button>`).join('')}</div>
  <label for="bT">Tulisan (maks. 26 huruf)</label><input id="bT" maxlength="26" value="${esc(buat.t)}">
  <div class="btns"><button type="button" id="bSimpan" class="ghost">Simpan ke stiker saya</button><button type="button" id="bKirim">Kirim</button></div></div></div>`;
 p.innerHTML=tabs+`<div class="pkbody">${body}</div>`;
 p.querySelectorAll('[data-pt]').forEach(b=>b.onclick=()=>{pkTab=b.dataset.pt;drawPicker()});p.querySelector('.pkx').onclick=()=>{p.hidden=true;pkTab=null};
 p.querySelectorAll('[data-pk]').forEach(b=>b.onclick=()=>{pkKat=b.dataset.pk;drawPicker()});
 p.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>{const ta=$('#cTxt');const a=ta.selectionStart??ta.value.length,z=ta.selectionEnd??ta.value.length;ta.value=ta.value.slice(0,a)+b.dataset.e+ta.value.slice(z);ta.focus();const pos=a+b.dataset.e.length;try{ta.setSelectionRange(pos,pos)}catch(e){}});
 p.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{kirim('[[stk:'+b.dataset.s+']]');p.hidden=true;pkTab=null});
 p.querySelectorAll('[data-my]').forEach(b=>b.onclick=()=>{const x=stikerku()[+b.dataset.my];if(x){kirim(STIKER.kode(x));p.hidden=true;pkTab=null}});
 const upd=()=>{const pv=p.querySelector('.bprev');if(pv)pv.innerHTML=STIKER.svg(buat)};
 p.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{buat.c=b.dataset.c;p.querySelectorAll('[data-c]').forEach(x=>x.setAttribute('aria-pressed',x===b));upd()});
 p.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{buat.m=b.dataset.m;drawPicker()});
 p.querySelectorAll('[data-bg]').forEach(b=>b.onclick=()=>{buat.bg=b.dataset.bg;p.querySelectorAll('[data-bg]').forEach(x=>x.setAttribute('aria-pressed',x===b));upd()});
 const bt=p.querySelector('#bT');if(bt)bt.oninput=()=>{buat.t=bt.value.replace(/[\]\|\n]/g,'');upd()};
 const bs=p.querySelector('#bSimpan');if(bs)bs.onclick=()=>{const l=stikerku().slice(0,23);l.unshift({...buat});DB.set('stikerku',l);bs.textContent='Tersimpan ✓';setTimeout(()=>{if(bs.isConnected)bs.textContent='Simpan ke stiker saya'},1400)};
 const bk=p.querySelector('#bKirim');if(bk)bk.onclick=()=>{kirim(STIKER.kode(buat));p.hidden=true;pkTab=null}}
function tampilPesan(){const c=$('#cMsgs');if(!c)return;c.innerHTML=msgs.map(bubble).join('');msgs.forEach(m=>delete m._new);scrollBawah()}
function scrollBawah(){const c=$('#cMsgs');if(c)c.scrollTop=c.scrollHeight}
function refreshList(){const fl=root.querySelector('.flist');if(!fl)return;fl.innerHTML=flistHtml(daftarTeman());if(window.HADIR)HADIR.hias(fl);fl.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>buka(b.dataset.f))}
async function terima(id){await sb.from('teman').update({status:'diterima'}).eq('id',id);await muat();render()}
async function buka(id){open=id;msgs=[];pkTab=null;render();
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
   if(dilihat){m._new=true;msgs.push(m);tampilPesan();refreshList();sb.from('pesan').update({dibaca:true}).eq('id',m.id).then(()=>{})}
   else{unread[m.dari]=(unread[m.dari]||0)+1;badge();ding();toast({dari:m.dari,judul:p.nama||'Pesan baru',isi:pratinjau(m.isi),aksi:()=>{location.hash='#teman';setTimeout(()=>buka(m.dari),60)}});browserNotif('Pesan dari '+(p.nama||'teman'),pratinjau(m.isi))}
   if(location.hash==='#teman'&&!dilihat){if(open)refreshList();else render()}})
 .on('postgres_changes',{event:'INSERT',schema:'public',table:'teman',filter:`penerima=eq.${me}`},async ({new:r})=>{if(!r)return;const p=await profilDari(r.peminta);await muat();ding();toast({dari:r.peminta,judul:'Permintaan pertemanan',isi:`${p.nama||'Seseorang'} ingin berteman dengan Anda.`,aksi:()=>{location.hash='#teman'}});browserNotif('Permintaan pertemanan',(p.nama||'Seseorang')+' ingin berteman');if(location.hash==='#teman')render()})
 .on('postgres_changes',{event:'UPDATE',schema:'public',table:'teman',filter:`peminta=eq.${me}`},async ({new:r})=>{if(!r||r.status!=='diterima')return;const p=await profilDari(r.penerima);await muat();toast({dari:r.penerima,judul:'Permintaan diterima',isi:`Anda sekarang berteman dengan ${p.nama||'teman'}.`,aksi:()=>{location.hash='#teman';setTimeout(()=>buka(r.penerima),60)}});if(location.hash==='#teman')render()})
 .on('postgres_changes',{event:'UPDATE',schema:'public',table:'pesan',filter:`dari=eq.${me}`},({new:m})=>{if(!m)return;const x=msgs.find(y=>y.id===m.id);if(x&&!x.dibaca&&m.dibaca){x.dibaca=true;tampilPesan()}})
 .subscribe()}

AH.pages.teman=async()=>{root.innerHTML='<div class="card pad"><p class="muted">Memuat teman…</p></div>';try{await pastikanKode();await muat()}catch(e){root.innerHTML=`<div class="card pad"><p class="err">${esc(e.message)}</p><p class="small">Pastikan supabase-setup.sql terbaru sudah dijalankan di Supabase.</p></div>`;return}render();if(open)buka(open)};
AH.kodeSaya=kodeSaya;
muat().catch(()=>{});langganan();
};
