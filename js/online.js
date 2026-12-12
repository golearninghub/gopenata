/* Main bareng (Supabase Realtime) dan papan peringkat. */
window.AH_ONLINE=function(){
const {$,esc,shuffle,src}=AH;
const root=$('#onlineRoot');
const MODE={osceg:['OSCE bergiliran (2–8 orang)','Bergantian jadi peserta, penguji, dan juri. Peserta memperagakan stasiun, penguji menilai dengan checklist, juri ikut menilai untuk bonus. Skor dikumpulkan tiap putaran.'],kuisosce:['Kuis OSCE bareng (2–8 orang)','Semua pemain menjawab 10 soal OSCE yang sama: AMPLE, LEMON, mesin, STATICS, syringe pump. Benar dan cepat, skor makin tinggi.'],duel:['Duel kuis','10 soal yang sama untuk semua pemain. Benar dan cepat, skor makin tinggi.'],misi:['Balapan misi','Semua pemain mengerjakan misi kamar operasi yang sama. Progres lawan tampil di layar.'],osce:['OSCE berpasangan (2 orang)','Satu orang menjadi penguji dengan daftar tilik, yang lain menjadi peserta.'],resp:['Responsi berpasangan','Penguji memilih pertanyaan dan menilai jawaban peserta secara langsung.']};
let R=null; // {code,ch,host,mode,peers,role,...}
const me=()=>({id:DB.user.id,nama:(DB.profile&&DB.profile.nama)||'Pengguna'});
const kode=()=>Array.from({length:5},()=>'ABCDEFGHJKMNPQRSTUVWXYZ23456789'[Math.floor(Math.random()*31)]).join('');
const send=(event,payload)=>{if(R&&R.ch)R.ch.send({type:'broadcast',event,payload})};
const nm=id=>(R.peers[id]||{}).nama||'Pemain';
function leave(){if(R&&R.ch){try{R.ch.untrack();DB.sb.removeChannel(R.ch)}catch(e){}}if(AH.misi)AH.misi.setRace(null);AH.onMisiProgress=AH.onMisiFinish=null;R=null;lobby()}

function lobby(){root.innerHTML=`<p class="lead">Buat ruang lalu bagikan kodenya ke teman. Teman yang sudah login bergabung dengan memasukkan kode yang sama. Bisa dimainkan 2, 4, sampai 8 orang dari HP masing-masing.</p>
<div class="g2"><div class="card pad"><h3>Buat ruang</h3><label>Mode permainan</label>${Object.entries(MODE).map(([k,[n,d]],i)=>`<label class="chk"><input type="radio" name="olMode" value="${k}"${i?'':' checked'}> <span><b>${n}</b><br><span class="small">${d}</span></span></label>`).join('')}<div class="btns"><button id="olBuat">Buat ruang</button></div></div>
<div class="card pad"><h3>Gabung ruang</h3><label for="olKode">Kode ruang</label><input id="olKode" maxlength="5" placeholder="misalnya K7P2Q" style="text-transform:uppercase;font-size:22px;letter-spacing:.2em"><div class="btns"><button id="olGabung">Gabung</button></div><p class="small" id="olMsg"></p><p class="small">Kedua perangkat harus terhubung ke internet. Bila teman tidak muncul dalam beberapa detik, minta ia memuat ulang halaman lalu bergabung lagi.</p></div></div>`;
 $('#olBuat').onclick=()=>join(kode(),true,root.querySelector('[name=olMode]:checked').value);
 $('#olGabung').onclick=()=>{const c=$('#olKode').value.trim().toUpperCase();if(c.length!==5){$('#olMsg').textContent='Kode terdiri atas 5 karakter.';return}join(c,false)}}

function join(code,host,mode){
 R={code,host,mode:mode||null,peers:{},role:null,st:{}};
 const ch=DB.channel('ah-room-'+code,{config:{presence:{key:DB.user.id},broadcast:{self:false,ack:false}}});R.ch=ch;
 ch.on('presence',{event:'sync'},()=>{const s=ch.presenceState();R.peers={};Object.keys(s).forEach(k=>{R.peers[k]=s[k][0]});if(R.host&&R.mode)send('cfg',{mode:R.mode});render()});
 ch.on('broadcast',{event:'cfg'},({payload})=>{if(!R.host){R.mode=payload.mode;render()}});
 ch.on('broadcast',{event:'*'},()=>{});
 ['duel','dAns','misiGo','mProg','mFin','oSet','oTime','oScore','oEnd','rQ','rA','rG','role','kembali','gStart','gRound','gTime','gScore','gJuri','gEnd','gFinal'].forEach(ev=>ch.on('broadcast',{event:ev},({payload})=>handle(ev,payload)));
 ch.subscribe(async st=>{if(st==='SUBSCRIBED'){await ch.track(Object.assign(me(),{host}));render()}else if(st==='CHANNEL_ERROR'||st==='TIMED_OUT'){root.innerHTML=`<div class="card pad"><p class="err">Tidak dapat terhubung ke ruang. Periksa koneksi lalu coba lagi.</p><div class="btns"><button id="olBack">Kembali</button></div></div>`;$('#olBack').onclick=leave}});
 root.innerHTML='<div class="card pad"><p class="muted">Menghubungkan…</p></div>'}

function peersHtml(extra){return `<div class="peers">${Object.values(R.peers).map(p=>`<span class="tag">${esc(p.nama)}${p.host?' (pembuat)':''}${extra?extra(p):''}</span>`).join('')}</div>`}
function head(){return `<div class="hud"><span>Ruang <b class="code">${R.code}</b> · ${esc(MODE[R.mode]?MODE[R.mode][0]:'Menunggu pembuat ruang')}</span><button class="ghost" id="olLeave">Keluar ruang</button></div>`}
function bindHead(){const b=$('#olLeave');if(b)b.onclick=leave}
function render(){if(!R)return;if(R.phase){if(R.phase==='grup')return gRender();if(R.phase==='duel')return dRender();if(R.phase==='misi')return mRender();if(R.phase==='osce')return oRender();if(R.phase==='resp')return rRender()}
 const n=Object.keys(R.peers).length;
 root.innerHTML=head()+`<div class="card pad"><h3>Pemain di ruang (${n})</h3>${peersHtml()}<p class="muted" style="margin-top:12px">${R.host?'Bagikan kode <b class="code">'+R.code+'</b> ke teman. Mulai bila semua sudah masuk.':'Menunggu pembuat ruang memulai permainan…'}</p><div id="olSetup"></div></div>`;bindHead();
 if(!R.host)return;const box=$('#olSetup');
 if(R.mode==='duel'||R.mode==='kuisosce')box.innerHTML=`<div class="btns"><button id="go">Mulai ${R.mode==='duel'?'duel':'kuis OSCE'}</button></div>`;
 if(R.mode==='osceg'){const S=ST();box.innerHTML=`<label for="gSt">Stasiun</label><select id="gSt"><option value="acakK">Acak: stasiun kampus dan syringe pump</option><option value="acak">Acak: semua stasiun</option>${S.map((o,i)=>`<option value="${i}">${esc(o.n)}</option>`).join('')}</select><label for="gPut">Jumlah putaran</label><select id="gPut"><option value="1">Setiap pemain 1 kali jadi peserta (${Math.max(n,1)} putaran)</option><option value="2">Setiap pemain 2 kali jadi peserta (${Math.max(n,1)*2} putaran)</option></select><div class="btns"><button id="go">Mulai OSCE bergiliran</button></div><p class="small">Peran dibagi otomatis dan bergiliran: 1 peserta, 1 penguji, sisanya juri. ${n>8?'<b>Lebih dari 8 pemain: disarankan dibagi menjadi dua ruang.</b>':'Cocok untuk 2–8 orang.'}</p>`}
 if(R.mode==='misi')box.innerHTML=`<label for="olMisi">Misi</label><select id="olMisi">${MISI_DATA.map(m=>`<option value="${m.id}">${esc(m.n)}</option>`).join('')}</select><div class="btns"><button id="go">Mulai balapan</button></div>`;
 if(R.mode==='osce'||R.mode==='resp')box.innerHTML=`<label>Peran Anda</label><div class="chips"><button data-r="penguji" aria-pressed="${R.role!=='peserta'}">Penguji</button><button data-r="peserta" aria-pressed="${R.role==='peserta'}">Peserta</button></div>${R.mode==='osce'?`<label for="olSt">Stasiun</label><select id="olSt">${OSCE.map((o,i)=>`<option value="${i}">${esc(o.n)}</option>`).join('')}</select>`:''}<div class="btns"><button id="go">Mulai</button></div><p class="small">Mode ini dirancang untuk dua orang. Pemain lain akan mendapat peran sebaliknya.</p>`;
 box.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{R.role=b.dataset.r;box.querySelectorAll('[data-r]').forEach(x=>x.setAttribute('aria-pressed',x===b))});
 const g=$('#go');if(!g)return;g.onclick=()=>{if(n<2&&!confirmSolo())return;
  if(R.mode==='duel'){const qs=shuffle(KUIS.map((q,i)=>i)).slice(0,10);send('duel',{qs});handle('duel',{qs})}
  if(R.mode==='kuisosce'){const B=window.OSCE_KUIS||KUIS;const qs=shuffle(B.map((q,i)=>i)).slice(0,10);send('duel',{qs,bank:'osce'});handle('duel',{qs,bank:'osce'})}
  if(R.mode==='osceg'){const ids=shuffle(Object.keys(R.peers));const p={order:ids,rounds:ids.length*(+$('#gPut').value||1),pilih:$('#gSt').value};send('gStart',p);handle('gStart',p);gNext(0)}
  if(R.mode==='misi'){const id=$('#olMisi').value;send('misiGo',{id});handle('misiGo',{id})}
  if(R.mode==='osce'){R.role=R.role||'penguji';const i=+$('#olSt').value;send('role',{host:R.role});send('oSet',{i});handle('oSet',{i})}
  if(R.mode==='resp'){R.role=R.role||'penguji';send('role',{host:R.role});R.phase='resp';R.st={i:null,ans:'',nilai:[]};render()}}}
function confirmSolo(){const g=$('#go');if(g.dataset.c)return true;g.dataset.c='1';g.textContent='Belum ada teman. Tekan lagi untuk mulai sendiri';return false}

function handle(ev,p){if(!R)return;
 if(ev==='role'){R.role=p.host==='penguji'?'peserta':'penguji';return}
 if(ev==='kembali'){R.phase=null;R.st={};R.g=null;clearInterval(gTick);if(AH.misi)AH.misi.setRace(null);location.hash='#online';render();return}
 /* OSCE bergiliran */
 if(ev==='gStart'){R.phase='grup';R.g={order:p.order,rounds:p.rounds,pilih:p.pilih,skor:{},r:-1,hist:[]};p.order.forEach(id=>R.g.skor[id]=0);gRender();return}
 if(ev==='gRound'){const g=R.g;if(!g)return;g.r=p.r;g.st=p.st;g.k=p.k;g.sc={};g.kr={};g.t0=null;g.end=null;g.juri={};g.myJ={};g.jSent=false;g.grs=null;if(gPeran()==='peserta'&&AH.bel)AH.bel(1);gRender();return}
 if(ev==='gTime'){if(R.g){R.g.t0=p.t0;if(AH.bel)AH.bel(2);gRender()}return}
 if(ev==='gScore'){if(R.g){R.g.sc=p.sc;R.g.kr=p.kr;if(gPeran()!=='penguji')gHasilLive()}return}
 if(ev==='gJuri'){if(R.g){R.g.juri[p.id]=p.sc;if(gPeran()==='penguji')gRender()}return}
 if(ev==='gEnd'){const g=R.g;if(!g)return;g.end=p;Object.entries(p.poin).forEach(([id,v])=>g.skor[id]=(g.skor[id]||0)+v);g.hist.push({r:g.r,st:g.st,peserta:p.peserta,pct:p.pct});if(p.peserta===DB.user.id){const o=ST()[g.st];DB.insert('simulasi',{jenis:'osce',ref:(o?o.n:'OSCE')+' (OSCE bareng)',jawaban:{sc:p.sc,kritis:p.kritis,global:p.grs,cat:p.cat},skor:p.pct}).catch(()=>{})}if(AH.bel)AH.bel(3);gRender();return}
 if(ev==='gFinal'){if(R.g){R.g.final=true;DB.skor('duel','osce-bareng',R.g.skor[DB.user.id]||0,{ruang:R.code});gRender()}return}
 /* duel */
 if(ev==='duel'){R.phase='duel';R.st={bank:p.bank||null,qs:p.qs,i:0,sc:{},done:{},ans:null,t0:Date.now(),my:0};dRender();return}
 if(ev==='dAns'){R.st.sc[p.id]=p.sc;if(p.done)R.st.done[p.id]=true;dBoard();return}
 /* misi */
 if(ev==='misiGo'){R.phase='misi';R.st={id:p.id,prog:{},fin:{}};startRace();return}
 if(ev==='mProg'){R.st.prog[p.id]=p;raceHud();return}
 if(ev==='mFin'){R.st.fin[p.id]=p;raceHud();if(location.hash==='#online')mRender();return}
 /* osce */
 if(ev==='oSet'){R.phase='osce';R.st={i:p.i,sc:{},kr:{},t0:null,end:null};oRender();return}
 if(ev==='oTime'){R.st.t0=p.t0;oRender();return}
 if(ev==='oScore'){R.st.sc=p.sc;R.st.kr=p.kr;if(R.role==='peserta')oRender();return}
 if(ev==='oEnd'){R.st.end=p;if(R.role==='peserta')DB.insert('simulasi',{jenis:'osce',ref:OSCE[R.st.i].n+' (berpasangan)',jawaban:p,skor:p.pct}).catch(()=>{});oRender();return}
 /* responsi */
 if(ev==='rQ'){R.phase='resp';R.st=R.st&&R.st.nilai?R.st:{nilai:[]};R.st.i=p.i;R.st.ans='';R.st.g=null;rRender();if(R.role==='peserta')AH.bel&&AH.bel(1);return}
 if(ev==='rA'){R.st.ans=p.t;rRender();return}
 if(ev==='rG'){R.st.g=p;R.st.nilai.push(p.p);rRender();return}
}

/* ---------- OSCE BERGILIRAN (2–8 orang) ---------- */
const ST=()=>(AH.osceST?AH.osceST():OSCE);
let gTick=null;
const GRS=['Tidak lulus','Borderline','Lulus','Sangat baik'];
function gPeran(id){const g=R.g;id=id||DB.user.id;if(!g||g.r<0)return null;const n=g.order.length,i=g.order.indexOf(id);if(i<0)return 'penonton';const ps=g.r%n,pj=(g.r+1)%n;return i===ps?'peserta':(n>1&&i===pj)?'penguji':'juri'}
const pesertaId=()=>R.g.order[R.g.r%R.g.order.length];
const pengujiId=()=>R.g.order.length>1?R.g.order[(R.g.r+1)%R.g.order.length]:R.g.order[0];
function gNext(r){const g=R.g,S=ST();let idx;if(g.pilih==='acak')idx=Math.floor(Math.random()*S.length);else if(g.pilih==='acakK'){const c=S.map((o,i)=>o.kampus||o.sp?i:-1).filter(i=>i>=0);idx=c.length?c[Math.floor(Math.random()*c.length)]:Math.floor(Math.random()*S.length)}else idx=+g.pilih;
 const o=S[idx],k=o&&o.kasus?Math.floor(Math.random()*o.kasus.length):0;const p={r,st:idx,k};send('gRound',p);handle('gRound',p)}
const gKasus=()=>{const o=ST()[R.g.st];if(!o)return {sk:''};const k=o.kasus&&o.kasus[R.g.k]!=null?o.kasus[R.g.k]:o.sk;return typeof k==='string'?{sk:k}:k};
const gMaks=o=>o.b?o.b.reduce((a,x)=>a+x*2,0):o.it.length*2;
const gPoin=(o,sc)=>o.it.reduce((a,x,j)=>a+(sc[j]||0)*(o.b?o.b[j]:1),0);
const mm2=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');
function gPapan(){const g=R.g;const rows=g.order.map(id=>[id,g.skor[id]||0]).sort((a,b)=>b[1]-a[1]);return `<div class="card pad gpapan"><h3>Papan skor</h3>${rows.map(([id,v],k)=>`<div class="gbaris${id===DB.user.id?' saya':''}"><span>${k+1}. ${esc(nm(id))}${R.peers[id]?'':' <span class="small">(keluar)</span>'}</span>${g.r>=0&&!g.final?`<span class="tag">${{peserta:'Peserta',penguji:'Penguji',juri:'Juri'}[gPeran(id)]||''}</span>`:''}<b>${v}</b></div>`).join('')}<p class="small" style="margin-top:8px">Peserta: nilai stasiun (0–100). Juri: bonus sampai 50 bila nilainya mirip penguji. Penguji: +20.</p></div>`}
function gChecklist(o,sc,ro){let last='';return o.it.map((x,j)=>{const h=(o.hdr&&o.hdr[j]||[]).map((t,z)=>`<div class="${z===0&&/^[A-E]\. /.test(t)?'osh1':'osh2'}">${esc(t)}</div>`).join('');return h+`<div class="oi"><span>${j+1}. ${esc(x)}${o.b?` <span class="ckbw">B ${o.b[j]}</span>`:''}</span><span class="seg">${[0,1,2].map(v=>`<button class="s${v}" data-r="${j}" data-v="${v}" aria-pressed="${sc[j]===v}"${ro?' disabled':''}>${v}</button>`).join('')}</span></div>`}).join('')}
function gHasilLive(){const el=$('#gLive');if(!el)return;const g=R.g,o=ST()[g.st];const pct=Math.round(gPoin(o,g.sc)/gMaks(o)*100);el.textContent=`Nilai sementara dari penguji: ${pct}% · ${Object.keys(g.sc).length}/${o.it.length} butir dinilai`}
function gRender(){clearInterval(gTick);const g=R.g;if(!g)return;
 if(g.final){const rows=g.order.map(id=>[id,g.skor[id]||0]).sort((a,b)=>b[1]-a[1]);root.innerHTML=head()+`<div class="card pad"><h2>Hasil akhir OSCE bareng</h2><div class="gpodium">${rows.slice(0,3).map(([id,v],k)=>`<div class="gp${k+1}"><span>${['🥇','🥈','🥉'][k]}</span><b>${esc(nm(id))}</b><span>${v} poin</span></div>`).join('')}</div><table><thead><tr><th>Putaran</th><th>Peserta</th><th>Stasiun</th><th>Nilai</th></tr></thead><tbody>${g.hist.map(h=>`<tr><td>${h.r+1}</td><td>${esc(nm(h.peserta))}</td><td>${esc((ST()[h.st]||{}).n||'')}</td><td class="n">${h.pct}%</td></tr>`).join('')}</tbody></table>${R.host?'<div class="btns"><button id="gKembali">Kembali ke ruang</button></div>':''}</div>`+gPapan();bindHead();const b=$('#gKembali');if(b)b.onclick=()=>{send('kembali',{});handle('kembali',{})};return}
 if(g.r<0){root.innerHTML=head()+`<div class="card pad"><p class="muted">Menyiapkan putaran pertama…</p></div>`;bindHead();return}
 const o=ST()[g.st];if(!o){root.innerHTML=head()+'<div class="card pad"><p class="err">Stasiun tidak ditemukan. Muat ulang halaman.</p></div>';bindHead();return}
 const K=gKasus(),peran=gPeran(),W=o.w*60,left=()=>g.t0?Math.max(0,W-Math.floor((Date.now()-g.t0)/1000)):W;
 const atas=`<div class="hud"><span>Putaran ${g.r+1} dari ${g.rounds} · Anda: <b>${{peserta:'PESERTA',penguji:'PENGUJI',juri:'JURI',penonton:'PENONTON'}[peran]}</b></span><span class="bigtimer${left()<=60?' low':''}" id="gT">${mm2(left())}</span></div><p class="gperan"><b>${esc(nm(pesertaId()))}</b> menjadi peserta · <b>${esc(nm(pengujiId()))}</b> menjadi penguji${g.order.length>2?' · lainnya juri':''}</p><h3 style="margin:6px 0 10px">${esc(o.n)}</h3>`;
 const soal=`<div class="sub" style="margin-top:0">Soal untuk peserta</div><div class="casebox">${esc(K.sk)}</div>`;
 let kiri='',kanan=gPapan();
 if(g.end){const e=g.end,saya=e.poin[DB.user.id];kiri=`<div class="card pad"><h3>Hasil putaran ${g.r+1}</h3><p class="res" style="color:${e.kritis?'var(--alarm)':e.pct>=80?'var(--ok)':e.pct>=65?'var(--yel)':'var(--alarm)'}">${e.pct}%</p><p class="muted">${esc(nm(e.peserta))}${e.kritis?' · ada kesalahan kritis':''}${e.grs!=null?' · penilaian global: '+GRS[e.grs]:''}</p>${saya!=null?`<p><b>Anda mendapat +${saya} poin.</b></p>`:''}${e.cat?`<div class="ingat"><b>Catatan penguji:</b> ${esc(e.cat)}</div>`:''}${K.kunci?`<div class="ingat"><b>Kunci kasus:</b> ${esc(K.kunci)}</div>`:''}<details><summary class="small">Butir yang belum sempurna</summary><ul>${o.it.map((x,j)=>[x,e.sc[j]||0]).filter(z=>z[1]<2).map(([x,v])=>`<li>${esc(x)} — <b>${v}</b></li>`).join('')||'<li>Tidak ada.</li>'}</ul></details>${R.host?`<div class="btns">${g.r+1<g.rounds?'<button id="gLanjut">Putaran berikutnya</button>':''}<button class="${g.r+1<g.rounds?'ghost':''}" id="gSelesai">${g.r+1<g.rounds?'Akhiri permainan':'Lihat hasil akhir'}</button></div>`:'<p class="muted">Menunggu pembuat ruang melanjutkan…</p>'}</div>`}
 else if(peran==='peserta'){kiri=`<div class="card pad">${soal.replace('class="casebox"','class="casebox" style="font-size:18px"')}<p class="muted" style="margin-top:12px">${g.t0?'Waktu berjalan. Peragakan langkah-langkahnya dan ucapkan dengan jelas kepada penguji (langsung atau lewat video call).':'Baca soal. Penguji akan memulai timer.'}</p><p class="small" id="gLive"></p>${o.ck&&AH.osceSkrip?'':''}</div>`}
 else if(peran==='penguji'){const pct=Math.round(gPoin(o,g.sc)/gMaks(o)*100),kr=o.kr.some((x,j)=>g.kr[j]),nj=Object.keys(g.juri).length,totJ=Math.max(0,g.order.length-2);
  kiri=`<div class="card pad">${soal}<div class="btns"><button id="gStartT">${g.t0?'Ulang timer':'Mulai timer & bunyikan bel'}</button></div><div class="sub">Checklist penguji (${Object.keys(g.sc).length}/${o.it.length})</div>${gChecklist(o,g.sc)}</div>`;
  kanan=`<div class="card pad gside"><h3>Nilai: ${kr?'0% (kesalahan kritis)':pct+'%'}</h3><div class="sub">Kesalahan kritis</div>${o.kr.map((x,j)=>`<label class="chk"><input type="checkbox" data-k="${j}"${g.kr[j]?' checked':''}> ${esc(x)}</label>`).join('')}<div class="sub">Penilaian global</div><div class="chips">${GRS.map((x,z)=>`<button data-g="${z}" aria-pressed="${g.grs===z}">${x}</button>`).join('')}</div>${AH.osceDataPenguji?AH.osceDataPenguji(K):''}${(K.pp||o.pp||[]).length?`<div class="sub">Naskah pasien (bacakan)</div>${(K.pp||o.pp).map(x=>`<div class="bubble pas" style="margin:6px 0">${esc(x)}</div>`).join('')}`:''}${(o.viva||[]).length?`<div class="sub">Pertanyaan penguji</div>${o.viva.map(([q,a])=>`<details><summary>${esc(q)}</summary><p class="muted">${esc(a)}</p></details>`).join('')}`:''}<label for="gCat">Catatan untuk peserta</label><textarea id="gCat">${esc(g.cat||'')}</textarea>${totJ?`<p class="small">Juri sudah mengirim nilai: ${nj}/${totJ}</p>`:''}<div class="btns"><button id="gKirim">Selesai & kirim nilai</button></div></div>`+gPapan()}
 else {kiri=`<div class="card pad">${soal}<p class="small" id="gLive"></p><div class="sub">Nilai sebagai juri ${g.jSent?'(terkirim)':''}</div><p class="small">Nilai peserta seperti penguji. Makin mirip dengan nilai penguji, makin besar bonus Anda.</p>${gChecklist(o,g.myJ,g.jSent)}<div class="btns"><button id="gKirimJ"${g.jSent?' disabled':''}>${g.jSent?'Nilai juri terkirim':'Kirim nilai juri'}</button></div></div>`}
 root.innerHTML=head()+atas+`<div class="g2 osck">${kiri}<div>${kanan}</div></div>`;bindHead();gHasilLive();
 if(peran==='penguji'&&!g.end){
  $('#gStartT').onclick=()=>{const p={t0:Date.now()};send('gTime',p);handle('gTime',p)};
  const kirimSkor=()=>send('gScore',{sc:g.sc,kr:g.kr});
  root.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{const y=scrollY;g.sc[+b.dataset.r]=+b.dataset.v;kirimSkor();g.cat=($('#gCat')||{}).value;gRender();scrollTo(0,y)});
  root.querySelectorAll('[data-k]').forEach(c=>c.onchange=()=>{g.kr[+c.dataset.k]=c.checked;kirimSkor();g.cat=($('#gCat')||{}).value;gRender()});
  root.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{const y=scrollY;g.grs=+b.dataset.g;g.cat=($('#gCat')||{}).value;gRender();scrollTo(0,y)});
  $('#gKirim').onclick=e=>{const b=e.currentTarget,kos=o.it.length-Object.keys(g.sc).length;if(kos&&!b.dataset.y){b.dataset.y=1;b.textContent=kos+' butir belum dinilai (dihitung 0). Kirim?';return}
   const kr=o.kr.some((x,j)=>g.kr[j]),pct=kr?0:Math.round(gPoin(o,g.sc)/gMaks(o)*100),ps=pesertaId(),poin={};poin[ps]=pct;poin[DB.user.id]=(poin[DB.user.id]||0)+20;
   const pAsli=gPoin(o,g.sc)/gMaks(o)*100;Object.entries(g.juri).forEach(([id,sc])=>{const pj=gPoin(o,sc)/gMaks(o)*100;const bonus=Math.max(0,Math.round(50-Math.abs(pj-pAsli)));if(id!==ps)poin[id]=(poin[id]||0)+bonus});
   const p={pct,kritis:kr,grs:g.grs,cat:$('#gCat').value,sc:g.sc,peserta:ps,poin};send('gEnd',p);handle('gEnd',p)}}
 if(peran==='juri'&&!g.end&&!g.jSent){root.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{const y=scrollY;g.myJ[+b.dataset.r]=+b.dataset.v;gRender();scrollTo(0,y)});
  $('#gKirimJ').onclick=()=>{g.jSent=true;send('gJuri',{id:DB.user.id,sc:g.myJ});gRender()}}
 const l=$('#gLanjut');if(l)l.onclick=()=>gNext(g.r+1);
 const f=$('#gSelesai');if(f)f.onclick=()=>{send('gFinal',{});handle('gFinal',{})};
 if(g.t0&&!g.end)gTick=setInterval(()=>{const t=$('#gT');if(!t||!R||R.phase!=='grup'){clearInterval(gTick);return}const x=left();t.textContent=mm2(x);t.classList.toggle('low',x<=60);if(x===60&&AH.bel)AH.bel(1);if(!x){clearInterval(gTick);if(AH.bel)AH.bel(3)}},1000)}

/* ---------- DUEL KUIS ---------- */
let dTimer=null;
function dBoard(){const b=$('#dBoard');if(!b)return;const rows=Object.keys(R.peers).map(id=>[id,id===DB.user.id?R.st.my:(R.st.sc[id]||0)]).sort((a,b)=>b[1]-a[1]);b.innerHTML=rows.map(([id,s],k)=>`<div class="bar"><span>${k+1}. ${esc(nm(id))}${R.st.done[id]||(id===DB.user.id&&R.st.i>=10)?' ✓':''}</span><span class="tr"><i style="width:${Math.min(100,s/15)}%"></i></span><b>${s}</b></div>`).join('')}
function dRender(){clearInterval(dTimer);const st=R.st;
 if(st.i>=st.qs.length){root.innerHTML=head()+`<div class="g2"><div class="card pad"><h2>Selesai</h2><p class="res">${st.my} poin</p><p class="muted">Menunggu pemain lain…</p>${R.host?'<div class="btns"><button id="dBack">Kembali ke ruang</button></div>':''}</div><div class="card pad"><h3>Papan skor</h3><div id="dBoard"></div></div></div>`;bindHead();dBoard();const b=$('#dBack');if(b)b.onclick=()=>{send('kembali',{});handle('kembali',{})};return}
 const q=(st.bank==='osce'&&window.OSCE_KUIS?OSCE_KUIS:KUIS)[st.qs[st.i]];let left=15;st.t0=Date.now();
 root.innerHTML=head()+`<div class="g2"><div class="card pad"><div class="hud"><span>Soal ${st.i+1}/10 · ${esc(q.t)}</span><span class="bigtimer" id="dT">15</span></div><p class="q">${esc(q.q)}</p>${q.o.map((o,j)=>`<button class="opt" data-j="${j}">${esc(o)}</button>`).join('')}<div id="dFb"></div></div><div class="card pad"><h3>Papan skor</h3><div id="dBoard"></div></div></div>`;bindHead();dBoard();
 const answer=j=>{clearInterval(dTimer);root.querySelectorAll('.opt').forEach((b,k)=>{b.disabled=true;if(k===q.a)b.classList.add('ok');else if(k===j)b.classList.add('no')});const ok=j===q.a;const pts=ok?100+Math.max(0,Math.round((15000-(Date.now()-st.t0))/150)):0;st.my+=pts;st.i++;send('dAns',{id:DB.user.id,sc:st.my,done:st.i>=10});dBoard();
  $('#dFb').innerHTML=`<p class="${ok?'fieldfb ok':'fieldfb no'}">${ok?'Benar! +'+pts:'Belum tepat.'}</p><p class="small">${esc(q.e)}</p>`;if(st.i>=10)DB.skor('duel','online',st.my,{ruang:R.code,bank:st.bank||'umum'});setTimeout(()=>{if(R&&R.phase==='duel')dRender()},1800)};
 root.querySelectorAll('.opt').forEach(b=>b.onclick=()=>answer(+b.dataset.j));
 dTimer=setInterval(()=>{left--;const t=$('#dT');if(t){t.textContent=left;t.classList.toggle('low',left<=5)}if(left<=0)answer(-1)},1000)}

/* ---------- BALAPAN MISI ---------- */
function raceHud(){if(!AH.misi||!R||R.phase!=='misi')return;const all=Object.keys(R.peers);AH.misi.setRace(`<b>Balapan · ruang ${R.code}</b>`+all.map(id=>{const p=id===DB.user.id?R.st.mine:R.st.prog[id],f=R.st.fin[id];return `<div>${esc(nm(id))}: ${f?'selesai '+f.pct+'%':p?'langkah '+(p.i+1)+'/'+p.n:'bersiap'}</div>`}).join(''))}
function startRace(){location.hash='#misi';setTimeout(()=>{AH.mountMisi();if(!AH.misi){mRender();return}
 AH.onMisiProgress=(i,n,s)=>{R.st.mine={i,n,s};send('mProg',{id:DB.user.id,i,n,s});raceHud()};
 AH.onMisiFinish=(id,pct,skor,dur)=>{const f={id:DB.user.id,pct,skor,dur};R.st.fin[DB.user.id]=f;send('mFin',f);raceHud();DB.skor('misi','balapan',pct,{id,ruang:R.code,dur})};
 AH.misi.startById(R.st.id);raceHud()},150)}
function mRender(){const m=MISI_DATA.find(x=>x.id===R.st.id)||{n:''};const fin=Object.values(R.st.fin).sort((a,b)=>b.pct-a.pct||a.dur-b.dur);
 root.innerHTML=head()+`<div class="card pad"><h3>Balapan: ${esc(m.n)}</h3>${fin.length?`<table><thead><tr><th>Peringkat</th><th>Pemain</th><th>Skor</th><th>Waktu</th></tr></thead><tbody>${fin.map((f,k)=>`<tr><td>${k+1}</td><td>${esc(nm(f.id))}</td><td class="n">${f.pct}%</td><td class="n">${Math.round((f.dur||0)/1000)} detik</td></tr>`).join('')}</tbody></table>`:'<p class="muted">Belum ada yang selesai.</p>'}<div class="btns"><a class="btn" href="#misi">Kembali ke misi</a>${R.host?'<button class="ghost" id="mBack">Kembali ke ruang</button>':''}</div></div>`;bindHead();const b=$('#mBack');if(b)b.onclick=()=>{send('kembali',{});handle('kembali',{})}}

/* ---------- OSCE BERPASANGAN ---------- */
let oTick=null;
function oRender(){clearInterval(oTick);const st=R.st,o=OSCE[st.i];const W=o.w*60;const left=()=>st.t0?Math.max(0,W-Math.floor((Date.now()-st.t0)/1000)):W;const mm=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');
 const tot=o.it.reduce((a,x,j)=>a+(st.sc[j]||0),0),pct=Math.round(tot/(o.it.length*2)*100),kr=o.kr.some((x,j)=>st.kr[j]);
 const timer=`<span class="bigtimer" id="poT">${mm(left())}</span>`;
 if(R.role==='penguji'){root.innerHTML=head()+`<div class="hud"><span>Anda: <b>penguji</b> · ${esc(o.n)}</span>${timer}</div><div class="g2"><div class="card pad"><div class="casebox">${esc(o.sk)}</div><div class="btns"><button id="poStart">${st.t0?'Ulang timer':'Mulai timer & bunyikan bel'}</button></div><div class="sub">Daftar tilik</div>${o.it.map((x,j)=>`<div class="oi"><span>${j+1}. ${esc(x)}</span><span class="seg">${[0,1,2].map(v=>`<button class="s${v}" data-r="${j}" data-v="${v}" aria-pressed="${st.sc[j]===v}">${v}</button>`).join('')}</span></div>`).join('')}</div>
  <div class="card pad"><h3>Nilai sementara: ${pct}%</h3><div class="sub">Kesalahan kritis</div>${o.kr.map((x,j)=>`<label class="chk"><input type="checkbox" data-k="${j}"${st.kr[j]?' checked':''}> ${esc(x)}</label>`).join('')}${(o.pp||[]).length?`<div class="sub">Naskah pasien simulasi (bacakan)</div>${o.pp.map(x=>`<div class="bubble pas" style="margin:6px 0">${esc(x)}</div>`).join('')}`:''}${(o.viva||[]).length?`<div class="sub">Pertanyaan penguji</div>${o.viva.map(([q,a])=>`<details><summary>${esc(q)}</summary><p class="muted">${esc(a)}</p></details>`).join('')}`:''}<label for="poCat">Catatan untuk peserta</label><textarea id="poCat">${esc((st.end||{}).cat||'')}</textarea><div class="btns"><button id="poEnd">Kirim nilai akhir</button>${R.host?'<button class="ghost" id="poBack">Kembali ke ruang</button>':''}</div>${st.end?'<p class="fieldfb ok">Nilai sudah dikirim ke peserta.</p>':''}</div></div>`;
  $('#poStart').onclick=()=>{st.t0=Date.now();send('oTime',{t0:st.t0});AH.bel&&AH.bel(2);oRender()};
  root.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{st.sc[+b.dataset.r]=+b.dataset.v;send('oScore',{sc:st.sc,kr:st.kr});oRender()});
  root.querySelectorAll('[data-k]').forEach(c=>c.onchange=()=>{st.kr[+c.dataset.k]=c.checked;send('oScore',{sc:st.sc,kr:st.kr});oRender()});
  $('#poEnd').onclick=()=>{const p={pct:kr?0:pct,kritis:kr,cat:$('#poCat').value,sc:st.sc};st.end=p;send('oEnd',p);oRender()};
 }else{root.innerHTML=head()+`<div class="hud"><span>Anda: <b>peserta</b> · ${esc(o.n)}</span>${timer}</div><div class="card pad"><div class="sub" style="margin-top:0">Instruksi peserta</div><div class="casebox" style="font-size:18px">${esc(o.sk)}</div><p class="muted" style="margin-top:12px">${st.t0?'Ujian berjalan. Lakukan tindakan di depan penguji.':'Menunggu penguji memulai timer…'}</p>${st.end?`<h3>Hasil dari penguji</h3><p class="res" style="color:${st.end.pct>=80?'var(--ok)':st.end.pct>=65?'var(--yel)':'var(--alarm)'}">${st.end.pct}%</p>${st.end.kritis?'<p class="fieldfb no">Ada kesalahan kritis.</p>':''}${st.end.cat?`<div class="ingat"><b>Catatan penguji:</b> ${esc(st.end.cat)}</div>`:''}<div class="sub">Rincian daftar tilik</div><ol>${o.it.map((x,j)=>`<li>${esc(x)} — <b>${st.end.sc[j]||0}</b></li>`).join('')}</ol>${src(o.s)}`:''}${R.host?'<div class="btns"><button class="ghost" id="poBack">Kembali ke ruang</button></div>':''}</div>`}
 bindHead();const b=$('#poBack');if(b)b.onclick=()=>{send('kembali',{});handle('kembali',{})};
 if(st.t0&&!st.end)oTick=setInterval(()=>{const t=$('#poT');if(!t||!R||R.phase!=='osce'){clearInterval(oTick);return}const l=left();t.textContent=mm(l);t.classList.toggle('low',l<=60);if(!l){clearInterval(oTick);AH.bel&&AH.bel(3)}},1000)}

/* ---------- RESPONSI BERPASANGAN ---------- */
function rRender(){const st=R.st,q=st.i!=null?RESPONSI[st.i]:null;
 if(R.role==='penguji'){const k=q?AH.kunciResponsi(q):[];const avg=st.nilai.length?Math.round(st.nilai.reduce((a,x)=>a+x,0)/st.nilai.length):null;
  root.innerHTML=head()+`<div class="hud"><span>Anda: <b>penguji</b>${avg!=null?' · rata-rata '+avg+'% dari '+st.nilai.length+' soal':''}</span></div><div class="g2"><div class="card pad"><h3>Pilih pertanyaan</h3><input id="prCari" placeholder="Cari pertanyaan…"><div id="prList" style="max-height:420px;overflow:auto;margin-top:8px"></div><div class="btns"><button class="ghost" id="prAcak">Pertanyaan acak</button>${R.host?'<button class="ghost" id="prBack">Kembali ke ruang</button>':''}</div></div>
  <div class="card pad">${q?`<div class="examiner"><div class="avatar">PJ</div><div class="bubble">${esc(q.q)}</div></div><div class="sub">Jawaban peserta</div><div class="casebox">${esc(st.ans||'Menunggu jawaban…')}</div><div class="sub">Kata kunci</div><div class="kw">${k.map(x=>`<span class="${st.ans&&AH.cocok(st.ans,x)?'hit':'miss'}">${esc(x)}</span>`).join('')}</div><div class="ingat"><b>Jawaban model:</b> ${esc(q.a)}</div><label for="prN">Nilai (0–100)</label><input type="number" id="prN" min="0" max="100" value="${st.ans?Math.round(k.filter(x=>AH.cocok(st.ans,x)).length/Math.max(1,k.length)*100):0}"><label for="prC">Komentar</label><input id="prC"><div class="btns"><button id="prKirim">Kirim nilai</button></div>${st.g?'<p class="fieldfb ok">Nilai terkirim.</p>':''}`:'<p class="muted">Pilih pertanyaan di sebelah kiri. Pertanyaan akan langsung tampil di layar peserta.</p>'}</div></div>`;
  const list=f=>{$('#prList').innerHTML=RESPONSI.map((r,i)=>[r,i]).filter(([r])=>!f||(r.q+r.t).toLowerCase().includes(f)).slice(0,60).map(([r,i])=>`<button class="opt" data-q="${i}"><span class="small">${esc(r.t)}</span><br>${esc(r.q)}</button>`).join('');$('#prList').querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{send('rQ',{i:+b.dataset.q});handle('rQ',{i:+b.dataset.q})})};list('');
  $('#prCari').oninput=e=>list(e.target.value.toLowerCase());$('#prAcak').onclick=()=>{const i=Math.floor(Math.random()*RESPONSI.length);send('rQ',{i});handle('rQ',{i})};
  const kb=$('#prKirim');if(kb)kb.onclick=()=>{const p={p:Math.max(0,Math.min(100,+$('#prN').value||0)),c:$('#prC').value};send('rG',p);st.g=p;st.nilai.push(p.p);rRender()};
 }else{root.innerHTML=head()+`<div class="hud"><span>Anda: <b>peserta</b>${st.nilai.length?' · rata-rata '+Math.round(st.nilai.reduce((a,x)=>a+x,0)/st.nilai.length)+'%':''}</span></div><div class="card pad">${q?`<div class="examiner"><div class="avatar">PJ</div><div class="bubble" style="font-size:19px">${esc(q.q)}</div></div><label for="ppA" style="margin-top:14px">Jawaban Anda</label><textarea id="ppA" style="min-height:150px"${st.g?' disabled':''}>${esc(st.ans||'')}</textarea><div class="btns"><button id="ppK"${st.g?' disabled':''}>Kirim jawaban</button></div>${st.g?`<p class="res">${st.g.p}%</p>${st.g.c?`<div class="ingat"><b>Komentar penguji:</b> ${esc(st.g.c)}</div>`:''}<div class="ingat"><b>Jawaban model:</b> ${esc(q.a)}</div><p class="muted">Tunggu pertanyaan berikutnya dari penguji.</p>`:''}`:'<p class="muted">Menunggu penguji memilih pertanyaan…</p>'}</div>`;
  const k=$('#ppK');if(k)k.onclick=()=>{st.ans=$('#ppA').value;send('rA',{t:st.ans});k.textContent='Terkirim';k.disabled=true}}
 bindHead();const b=$('#prBack');if(b)b.onclick=()=>{send('kembali',{});handle('kembali',{})}}

AH.pages.online=()=>{if(!R)lobby();else render()};

/* ---------- PERINGKAT ---------- */
const GAMES=[['tryout','Tryout UKOM (%)'],['uts','Latihan UTS (nilai)'],['uas','Latihan UAS (nilai)'],['kilat','Kuis kilat'],['tebak','Tebak alat'],['misi','Misi kamar operasi'],['duel','Duel kuis online'],['mhs-kuis','Kuis kuliah (mahasiswa)'],['mhs-hitung','Hitung cepat (mahasiswa)'],['mhs-cocok','Cocokkan istilah (mahasiswa)']];
AH.pages.peringkat=async()=>{const r=$('#rankRoot');r.innerHTML=`<p class="lead">Skor terbaik setiap pengguna. Hanya nama yang ditampilkan.</p><div class="g2">${GAMES.map(([k,n])=>`<div class="card pad"><h3>${n}</h3><div id="rk_${k}"><p class="muted">Memuat…</p></div></div>`).join('')}</div>`;
 for(const [k] of GAMES){try{const rows=await DB.peringkat(k);$('#rk_'+k).innerHTML=rows.length?`<ol class="rank">${rows.map(x=>`<li class="${x.saya?'me':''}"><span>${esc(x.nama)}</span><b>${x.skor}${k==='misi'||k==='tryout'?'%':''}</b></li>`).join('')}</ol>`:'<p class="muted">Belum ada skor.</p>'}catch(e){$('#rk_'+k).innerHTML=`<p class="err">${esc(e.message)}</p>`}}};
};
