/* Game dibagi dua: Game umum (game lama) dan Game mahasiswa (berbasis Materi mahasiswa). */
window.AH_GAMEMHS=function(){
const {$,esc,shuffle,markStudy}=AH;
const root=$('#gMhs');let tab='umum',mode=null,tmr=null;
const stop=()=>{if(tmr){clearInterval(tmr);tmr=null}};
$('#gTabs').addEventListener('click',e=>{const b=e.target.closest('[data-gt]');if(!b)return;tab=b.dataset.gt;[...$('#gTabs').children].forEach(x=>x.setAttribute('aria-pressed',x===b));$('#gUmum').hidden=tab!=='umum';root.hidden=tab!=='mhs';stop();if(tab==='mhs'){mode=null;menu()}});
const MK_SRC=s=>(s||[]).some(k=>/^kulTM[1-5]$/.test(k))?'Instrumentasi Anestesi':(s||[]).some(k=>/^kulTM(9|1\d)$/.test(k))?'Farmakologi Dasar':null;
const topikMhs=()=>TOPIK.filter(t=>t.f==='kuliah');
const mks=()=>[...new Set(topikMhs().map(t=>t.mk||'Lainnya'))];

function menu(){stop();const n=bank('Semua').length;
 root.innerHTML=`<p class="lead">Game dari bahan kuliah di halaman Materi mahasiswa. Skor masuk ke papan peringkat.</p><div class="games gm">
 <button data-m="kuis"><b>Kuis kuliah</b><span>${n} soal dari materi kampus, 20 detik per soal, kombo poin.</span></button>
 <button data-m="hitung"><b>Hitung cepat</b><span>60 detik menghitung rate syringe pump, tetesan infus, volume obat, dan ukuran ETT.</span></button>
 <button data-m="cocok"><b>Cocokkan istilah</b><span>Pasangkan pertanyaan dengan jawabannya secepat mungkin.</span></button></div><div class="card pad" id="gmBox"><p class="muted">Pilih salah satu game di atas.</p></div>`;
 root.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{root.querySelectorAll('[data-m]').forEach(x=>x.setAttribute('aria-pressed',x===b));mode=b.dataset.m;({kuis:kuisMenu,hitung:hitungStart,cocok:cocokStart})[mode]()})}
const box=()=>$('#gmBox');

/* ---------- KUIS KULIAH ---------- */
function bank(mk){const out=[];
 KUIS.filter(q=>q.t==='Materi mahasiswa').forEach(q=>{const m=MK_SRC(q.s);if(mk==='Semua'||m===mk)out.push({q:q.q,o:q.o,a:q.a,e:q.e})});
 const tp=topikMhs().filter(t=>mk==='Semua'||(t.mk||'Lainnya')===mk);
 tp.forEach(t=>{if(!t.i)return;const lain=shuffle(topikMhs().filter(x=>x.id!==t.id&&x.i)).slice(0,3).map(x=>x.i);if(lain.length<3)return;const o=shuffle([t.i,...lain]);out.push({q:`Poin "wajib ingat" untuk topik ${t.j} adalah…`,o,a:o.indexOf(t.i),e:t.i})});
 if(mk==='Semua'){const K=window.KARTU_MHS||[];K.forEach(([q,a])=>{const lain=shuffle(K.filter(x=>x[1]!==a)).slice(0,3).map(x=>x[1]);const o=shuffle([a,...lain]);out.push({q,o,a:o.indexOf(a),e:a})})}
 return out}
function kuisMenu(){stop();box().innerHTML=`<h2>Kuis kuliah</h2><p class="muted">Pilih mata kuliah. Setiap putaran berisi 10 soal acak.</p><div class="chips">${['Semua',...mks()].map(m=>`<button data-k="${esc(m)}">${esc(m)} · ${bank(m).length} soal</button>`).join('')}</div>`;box().querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>kuisMain(b.dataset.k))}
function kuisMain(mk){const qs=shuffle(bank(mk)).slice(0,10);if(!qs.length){box().innerHTML='<p class="muted">Belum ada soal untuk mata kuliah ini.</p>';return}const G={qs,i:0,sc:0,combo:0,ok:0,mk};
 const show=()=>{stop();if(G.i>=G.qs.length)return selesai();const q=G.qs[G.i];let left=20;
  box().innerHTML=`<div class="hud"><span>Soal ${G.i+1}/${G.qs.length} · ${esc(G.mk)}</span><span>Skor <b>${G.sc}</b>${G.combo>1?` · kombo ×${G.combo}`:''}</span></div><div class="tbar"><i id="gmT" style="width:100%"></i></div><p class="q gq">${esc(q.q)}</p>${q.o.map((o,j)=>`<button class="opt" data-j="${j}">${esc(o)}</button>`).join('')}<div id="gmFb"></div>`;
  const jawab=j=>{stop();const ok=j===q.a;box().querySelectorAll('.opt').forEach((b,k)=>{b.disabled=true;if(k===q.a)b.classList.add('ok');else if(k===j)b.classList.add('no')});
   if(ok){G.combo++;G.ok++;G.sc+=100+left*5+(G.combo-1)*20}else G.combo=0;
   $('#gmFb').innerHTML=`<p class="fieldfb ${ok?'ok':'no'}">${ok?'Benar!':'Belum tepat.'}</p><p class="small">${esc(q.e||'')}</p><div class="btns"><button id="gmNext">${G.i+1<G.qs.length?'Soal berikutnya':'Lihat hasil'}</button></div>`;$('#gmNext').onclick=()=>{G.i++;show()}};
  box().querySelectorAll('.opt').forEach(b=>b.onclick=()=>jawab(+b.dataset.j));
  tmr=setInterval(()=>{if(!$('#gmT')){stop();return}left--;const t=$('#gmT');if(t)t.style.width=(left/20*100)+'%';if(left<=0)jawab(-1)},1000)};
 const selesai=()=>{DB.skor('mhs-kuis','solo',G.sc,{mk:G.mk,benar:G.ok});markStudy();box().innerHTML=`<h2>Hasil kuis kuliah</h2><p class="res">${G.sc}</p><p class="muted">${G.ok} dari ${G.qs.length} benar · ${esc(G.mk)}</p><div class="btns"><button id="gmUlang">Main lagi</button><button class="ghost" id="gmMenu">Pilih mata kuliah</button><a class="btn ghost" href="#peringkat">Papan peringkat</a></div>`;$('#gmUlang').onclick=()=>kuisMain(G.mk);$('#gmMenu').onclick=kuisMenu};
 show()}

/* ---------- HITUNG CEPAT ---------- */
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[Math.floor(Math.random()*a.length)];
const f1=x=>(Math.round(x*100)/100).toLocaleString('id-ID');
const GEN=[
 ()=>{const o=pick([['Dopamin',200,50,[2,3,5,8]],['Dobutamin',250,50,[2,3,5]],['Norepinefrin',4,50,[0.05,0.1]]]);const bb=R(45,80),dosis=pick(o[3]);const kons=o[1]*1000/o[2];const ans=dosis*bb*60/kons;return {q:`${o[0]} ${o[1]} mg dalam ${o[2]} mL. Pasien ${bb} kg, dosis ${f1(dosis)} mcg/kg/menit. Rate syringe pump?`,ans,u:'mL/jam',tol:.06,e:`Konsentrasi ${f1(kons)} mcg/mL → ${f1(dosis)} × ${bb} × 60 ÷ ${f1(kons)} = ${f1(ans)} mL/jam`}},
 ()=>{const v=pick([500,1000]),j=pick([4,6,8,10,12]),fk=pick([20,60]);const ans=v*fk/(j*60);return {q:`Cairan ${v} mL habis dalam ${j} jam dengan set ${fk===20?'makro (20 tetes/mL)':'mikro (60 tetes/mL)'}. Berapa tetes per menit?`,ans,u:'tetes/menit',tol:.6,e:`${v} × ${fk} ÷ (${j} × 60) = ${f1(ans)} tetes/menit`}},
 ()=>{const t=R(10,40),fk=pick([20,60]);const ans=t*60/fk;return {q:`Infus ${t} tetes/menit dengan set ${fk} tetes/mL. Berapa mL/jam di infuse pump?`,ans,u:'mL/jam',tol:.06,e:`${t} × 60 ÷ ${fk} = ${f1(ans)} mL/jam`}},
 ()=>{const o=R(2,4),bb=R(8,25);const ans=o*bb;return {q:`Anak ${bb} kg mendapat order ${o} mL/kgBB/jam. Berapa mL/jam?`,ans,u:'mL/jam',tol:.01,e:`${o} × ${bb} = ${ans} mL/jam`}},
 ()=>{const o=pick([['Propofol',2,10,'mg/kgBB'],['Midazolam',0.05,1,'mg/kgBB'],['Parasetamol',15,10,'mg/kgBB'],['Ketamin',1,10,'mg/kgBB']]);const bb=R(40,80);const mg=o[1]*bb,ans=mg/o[2];return {q:`${o[0]} ${f1(o[1])} ${o[3]}, BB ${bb} kg. Sediaan ${o[2]} mg/mL. Berapa mL yang diambil?`,ans,u:'mL',tol:.06,e:`${f1(o[1])} × ${bb} = ${f1(mg)} mg; ${f1(mg)} ÷ ${o[2]} = ${f1(ans)} mL`}},
 ()=>{const d=pick([0.5,1,1.5]);const ans=d/0.25;return {q:`Atropin ${f1(d)} mg IV dari sediaan 0,25 mg/mL. Berapa mL?`,ans,u:'mL',tol:.01,e:`${f1(d)} ÷ 0,25 = ${f1(ans)} mL`}},
 ()=>{const u=R(2,10);const ans=4+u/4;return {q:`Anak ${u} tahun. Perkiraan diameter internal ETT tanpa cuff (rumus 4 + umur/4)?`,ans,u:'mm',tol:.13,e:`4 + ${u}/4 = ${f1(ans)} mm`}},
 ()=>{const u=R(2,10);const ans=12+u/2;return {q:`Anak ${u} tahun. Perkiraan kedalaman ETT di bibir (12 + umur/2)?`,ans,u:'cm',tol:.26,e:`12 + ${u}/2 = ${f1(ans)} cm`}}];
function hitungStart(){stop();const H={sc:0,ok:0,n:0,combo:0,left:60,cur:null};
 const next=()=>{H.cur=pick(GEN)();box().querySelector('#hq').textContent=H.cur.q;box().querySelector('#hu').textContent=H.cur.u;const i=box().querySelector('#ha');i.value='';i.focus()};
 box().innerHTML=`<div class="hud"><span>Hitung cepat</span><span class="bigtimer" id="hT" style="font-size:40px">60</span><span>Skor <b id="hS">0</b></span></div><div class="tbar"><i id="hBar" style="width:100%"></i></div><p class="q gq" id="hq"></p><form id="hF" class="hrow"><input id="ha" inputmode="decimal" autocomplete="off" placeholder="Jawaban"><span id="hu" class="unit"></span><button>Jawab</button></form><div id="hFb" class="small" style="min-height:44px;margin-top:8px"></div><p class="small">Pakai koma atau titik untuk desimal. Toleransi pembulatan kecil diterima.</p>`;
 $('#hF').onsubmit=e=>{e.preventDefault();const raw=$('#ha').value.trim().replace(',','.');if(!raw)return;const v=parseFloat(raw);H.n++;const ok=isFinite(v)&&Math.abs(v-H.cur.ans)<=Math.max(H.cur.tol,Math.abs(H.cur.ans)*.02);
  if(ok){H.ok++;H.combo++;H.sc+=10+(H.combo-1)*2}else H.combo=0;$('#hS').textContent=H.sc;
  const fb=$('#hFb');fb.className='small '+(ok?'benar':'salah');fb.textContent=(ok?'Benar! ':'Belum tepat. Soal tadi: ')+H.cur.e;if(!ok){$('#hF').classList.add('shake');setTimeout(()=>$('#hF').classList.remove('shake'),400)}next()};
 next();const myT=tmr=setInterval(()=>{const hT=$('#hT'),hB=$('#hBar');if(!hT){clearInterval(myT);return}H.left--;hT.textContent=H.left;hT.classList.toggle('low',H.left<=10);if(hB)hB.style.width=(H.left/60*100)+'%';if(H.left<=0){stop();DB.skor('mhs-hitung','solo',H.sc,{benar:H.ok,n:H.n});markStudy();
  box().innerHTML=`<h2>Waktu habis</h2><p class="res">${H.sc}</p><p class="muted">${H.ok} benar dari ${H.n} jawaban</p><div class="btns"><button id="hAgain">Main lagi</button><a class="btn ghost" href="#peringkat">Papan peringkat</a></div>`;$('#hAgain').onclick=hitungStart}},1000)}

/* ---------- COCOKKAN ISTILAH ---------- */
function cocokStart(){stop();const K=window.KARTU_MHS||[];if(K.length<4){box().innerHTML='<p class="muted">Kartu belum cukup.</p>';return}
 const P=shuffle(K).slice(0,6).map((p,i)=>({i,q:p[0],a:p[1]}));const A=shuffle(P.slice());const C={sel:null,done:new Set(),wrong:0,t0:Date.now()};
 box().innerHTML=`<div class="hud"><span>Cocokkan istilah · pilih pertanyaan lalu jawabannya</span><span>Waktu <b id="cT">0</b> detik · salah <b id="cW">0</b></span></div><div class="match"><div>${P.map(p=>`<button class="mt" data-q="${p.i}">${esc(p.q)}</button>`).join('')}</div><div>${A.map(p=>`<button class="mt" data-a="${p.i}">${esc(p.a)}</button>`).join('')}</div></div><div id="cRes"></div>`;
 tmr=setInterval(()=>{const t=$('#cT');if(t)t.textContent=Math.floor((Date.now()-C.t0)/1000)},500);
 box().querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{if(C.done.has(+b.dataset.q))return;C.sel=+b.dataset.q;box().querySelectorAll('[data-q]').forEach(x=>x.classList.toggle('sel',x===b))});
 box().querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{if(C.sel===null||C.done.has(+b.dataset.a))return;if(+b.dataset.a===C.sel){C.done.add(C.sel);b.classList.add('ok');const q=box().querySelector(`[data-q="${C.sel}"]`);q.classList.remove('sel');q.classList.add('ok');C.sel=null;
   if(C.done.size===P.length){stop();const s=Math.floor((Date.now()-C.t0)/1000);const sc=Math.max(50,600-s*5-C.wrong*30);DB.skor('mhs-cocok','solo',sc,{detik:s,salah:C.wrong});markStudy();$('#cRes').innerHTML=`<h2 style="margin-top:16px">Semua cocok!</h2><p class="res">${sc}</p><p class="muted">${s} detik · ${C.wrong} kali salah</p><div class="btns"><button id="cAgain">Main lagi</button><a class="btn ghost" href="#peringkat">Papan peringkat</a></div>`;$('#cAgain').onclick=cocokStart}}
  else{C.wrong++;$('#cW').textContent=C.wrong;b.classList.add('shake','no');setTimeout(()=>b.classList.remove('shake','no'),450)}})}

addEventListener('hashchange',()=>{if(location.hash!=='#game')stop()});
AH.gameTab=t=>{const b=$(`#gTabs [data-gt="${t}"]`);if(b)b.click()};
};
