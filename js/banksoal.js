/* Bank soal & tryout: latihan per topik, tryout bergaya UKOM, ulang soal salah, dan soal hitungan acak. */
window.AH_BANKSOAL=function(){
const {$,esc,src,shuffle,markStudy}=AH;
const root=$('#bsRoot');if(!root)return;
const HURUF='ABCDE';
const hash=s=>{let h=0;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return (h>>>0).toString(36)};
const PETA={Praanestesi:'Praanestesi',Farmakologi:'Farmakologi',Inhalasi:'Farmakologi','Anestetik lokal':'Farmakologi',Sedasi:'Farmakologi',Airway:'Jalan napas',Regional:'Regional',Cairan:'Cairan & darah',Hipotermia:'Cairan & darah',Pascaanestesi:'Pascaanestesi',Monitoring:'Mesin & monitoring',Mesin:'Mesin & monitoring',EKG:'Mesin & monitoring',Fisiologi:'Mesin & monitoring',Krisis:'Kegawatan','Kebakaran OK':'Profesi & keselamatan',Keselamatan:'Profesi & keselamatan',Profesi:'Profesi & keselamatan',Posisi:'Profesi & keselamatan',Sterilisasi:'Profesi & keselamatan',Obstetri:'Kasus khusus',Pediatri:'Kasus khusus',ICU:'Kasus khusus',Laparoskopi:'Kasus khusus',Urologi:'Kasus khusus',Ortopedi:'Kasus khusus','THT & mata':'Kasus khusus','Materi mahasiswa':'Materi kuliah'};
const HITUNG='Hitungan klinis';
function bankTetap(){const out=[],seen=new Set();
 (window.BANK_SOAL||[]).forEach(r=>{const id='b'+hash(r[1]);if(seen.has(id))return;seen.add(id);out.push({id,t:r[0],q:r[1],o:r[2],a:r[3],e:r[4],s:r[5]||[]})});
 (window.KUIS||[]).forEach(k=>{if(!k||!k.q||!Array.isArray(k.o))return;const id='k'+hash(k.q);if(seen.has(id))return;seen.add(id);out.push({id,t:PETA[k.t]||k.t||'Lainnya',q:k.q,o:k.o,a:k.a,e:k.e||'',s:k.s||[]})});
 return out}
/* ---------- soal hitungan yang selalu berbeda ---------- */
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[Math.floor(Math.random()*a.length)];
const f=(x,d=1)=>(Math.round(x*Math.pow(10,d))/Math.pow(10,d)).toLocaleString('id-ID');
function opsiAngka(ans,fmt,alt){const set=new Map();set.set(fmt(ans),1);(alt||[]).forEach(v=>{if(isFinite(v)&&v>0&&!set.has(fmt(v)))set.set(fmt(v),0)});let k=1;while(set.size<5){const v=ans*(1+pick([-1,1])*k*0.17);if(v>0&&!set.has(fmt(v)))set.set(fmt(v),0);k++}const o=shuffle([...set.keys()].slice(0,5));return {o,a:o.indexOf(fmt(ans))}}
const GEN=[
 ()=>{const bb=R(8,90);const ans=bb<=10?bb*4:bb<=20?40+(bb-10)*2:60+(bb-20);const x=opsiAngka(ans,v=>f(v,0)+' mL/jam',[bb*4,bb*2,bb+40,ans+20]);return {q:`Pasien ${bb} kg. Berapa kebutuhan cairan rumatan per jam menurut aturan 4-2-1?`,...x,e:`10 kg pertama × 4, 10 kg kedua × 2, sisanya × 1 → ${f(ans,0)} mL/jam.`,s:['holliday']}},
 ()=>{const v=pick([500,1000]),j=pick([4,6,8,10,12]),fk=pick([20,60]);const ans=v*fk/(j*60);const x=opsiAngka(ans,n=>'± '+f(n,0)+' tetes/menit',[v*fk/j,v/(j*60)*60*(fk===20?60:20)/fk,ans*2]);return {q:`Cairan ${v} mL harus habis dalam ${j} jam dengan set ${fk===20?'makro (20 tetes/mL)':'mikro (60 tetes/mL)'}. Kecepatan tetesan adalah…`,...x,e:`${v} × ${fk} ÷ (${j} × 60) = ${f(ans,1)} tetes/menit.`,s:['kulTM2']}},
 ()=>{const o=pick([['Dopamin',200,50,[3,5]],['Dobutamin',250,50,[2,5]],['Norepinefrin',4,50,[0.05,0.1]]]);const bb=R(45,80),d=pick(o[3]);const kons=o[1]*1000/o[2];const ans=d*bb*60/kons;const x=opsiAngka(ans,n=>f(n,2)+' mL/jam',[d*bb/kons,d*bb*60/(o[1]/o[2]),ans*10]);return {q:`${o[0]} ${o[1]} mg diencerkan menjadi ${o[2]} mL. Pasien ${bb} kg mendapat ${f(d,2)} mcg/kg/menit. Rate syringe pump adalah…`,...x,e:`Konsentrasi ${f(kons,0)} mcg/mL; rate = ${f(d,2)} × ${bb} × 60 ÷ ${f(kons,0)} = ${f(ans,2)} mL/jam.`,s:['kulTM1']}},
 ()=>{const o=pick([['Propofol',2,10],['Ketamin',1,10],['Midazolam',0.05,1],['Parasetamol',15,10],['Rokuronium',0.6,10]]);const bb=R(40,85);const mg=o[1]*bb,ans=mg/o[2];const x=opsiAngka(ans,n=>f(n,1)+' mL',[mg,ans*10,ans/2]);return {q:`${o[0]} ${f(o[1],2)} mg/kgBB untuk pasien ${bb} kg. Sediaan ${o[2]} mg/mL. Volume yang diambil adalah…`,...x,e:`${f(o[1],2)} × ${bb} = ${f(mg,1)} mg; ${f(mg,1)} ÷ ${o[2]} = ${f(ans,1)} mL.`,s:['kulTM14']}},
 ()=>{const u=R(2,10);const ans=4+u/4;const x=opsiAngka(ans,n=>f(n,2)+' mm',[3.5+u/4,(u+16)/4+1,ans+1,ans-1]);return {q:`Anak ${u} tahun. Perkiraan diameter internal ETT tanpa cuff (4 + umur/4) adalah…`,...x,e:`4 + ${u}/4 = ${f(ans,2)} mm.`,s:['kulTM5']}},
 ()=>{const s=R(90,170),d=R(50,100);const ans=(s+2*d)/3;const x=opsiAngka(ans,n=>f(n,0)+' mmHg',[(s+d)/2,s-d,ans+10]);return {q:`Tekanan darah ${s}/${d} mmHg. Tekanan arteri rata-rata (MAP) adalah…`,...x,e:`MAP ≈ (${s} + 2 × ${d}) / 3 = ${f(ans,0)} mmHg.`,s:['morgan']}},
 ()=>{const bb=R(50,85),sex=pick(['laki-laki','perempuan']),k=sex==='laki-laki'?70:65;const h0=pick([40,42,45]),ht=30;const ebv=bb*k,ans=ebv*(h0-ht)/h0;const x=opsiAngka(ans,n=>f(n,0)+' mL',[ebv*(h0-ht)/ht,ebv*0.1,ebv*0.3]);return {q:`Pasien ${sex} ${bb} kg (EBV ${k} mL/kg), Ht awal ${h0}%, Ht minimal yang diterima ${ht}%. Perkiraan perdarahan maksimal yang diperbolehkan (MABL) adalah…`,...x,e:`EBV = ${bb} × ${k} = ${f(ebv,0)} mL; MABL = EBV × (${h0} − ${ht}) / ${h0} = ${f(ans,0)} mL.`,s:['morgan']}},
 ()=>{const d=pick([0.5,1,1.5]);const ans=d/0.25;const x=opsiAngka(ans,n=>f(n,1)+' mL',[d*0.25,d,ans/2]);return {q:`Atropin ${f(d,1)} mg IV dari sediaan 0,25 mg/mL. Volume yang diambil adalah…`,...x,e:`${f(d,1)} ÷ 0,25 = ${f(ans,1)} mL.`,s:['kulTM14']}},
 ()=>{const bb=R(45,90);const ans=Math.min(bb*4.5,300);const x=opsiAngka(ans,n=>f(n,0)+' mg',[bb*7,bb*2.5,bb*3]);return {q:`Pasien ${bb} kg. Dosis maksimal lidokain TANPA epinefrin (4,5 mg/kg, maksimal 300 mg) adalah…`,...x,e:`4,5 × ${bb} = ${f(bb*4.5,0)} mg${bb*4.5>300?', dibatasi 300 mg':''}.`,s:['laDose']}}];
function soalHitung(){const g=pick(GEN)();return {id:'h'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),t:HITUNG,q:g.q,o:g.o,a:g.a,e:g.e,s:g.s,gen:true}}

/* ---------- penyimpanan progres (per pengguna, lewat DB.get/set) ---------- */
const stat=()=>DB.get('bs_stat',{}),salah=()=>DB.get('bs_salah',[]),riwayat=()=>DB.get('bs_riwayat',[]);
function catat(q,ok){if(AH.tambahSoal)AH.tambahSoal(1);const s=Object.assign({},stat());const x=s[q.t]||{b:0,n:0};x.n++;if(ok)x.b++;s[q.t]=x;DB.set('bs_stat',s);
 if(!q.gen){let w=salah().slice();if(ok)w=w.filter(i=>i!==q.id);else if(!w.includes(q.id))w.unshift(q.id);DB.set('bs_salah',w.slice(0,300))}}
const acakOpsi=q=>{const ord=shuffle(q.o.map((_,i)=>i));return Object.assign({},q,{ord})};

/* ---------- menu ---------- */
let S=null,tmr=null,lastKey='';
function keAtas(key){if(key===lastKey)return;lastKey=key;const y=root.getBoundingClientRect().top;if(y<0||y>innerHeight*0.5)window.scrollTo({top:Math.max(0,scrollY+y-90),behavior:'smooth'})}const stop=()=>{if(tmr){clearInterval(tmr);tmr=null}};
addEventListener('hashchange',()=>{if(location.hash!=='#banksoal')stop()});
function menu(){stop();S=null;lastKey='';const B=bankTetap();const topik=[...new Set(B.map(q=>q.t))].sort();const st=stat();const tot=Object.values(st).reduce((a,x)=>a+x.n,0),ben=Object.values(st).reduce((a,x)=>a+x.b,0);const rw=riwayat();
 root.innerHTML=`<div class="bsstat">
  <div class="card kpi"><div class="kt"><span>Soal tersedia</span></div><div class="kv2"><b>${B.length}</b><small>+ hitungan tanpa batas</small></div></div>
  <div class="card kpi"><div class="kt"><span>Soal dikerjakan</span></div><div class="kv2"><b>${tot}</b><small>soal</small></div></div>
  <div class="card kpi"><div class="kt"><span>Ketepatan</span></div><div class="kv2"><b>${tot?Math.round(ben/tot*100):0}</b><small>%</small></div></div>
  <div class="card kpi"><div class="kt"><span>Soal salah untuk diulang</span></div><div class="kv2"><b>${salah().length}</b><small>soal</small></div></div></div>
 <div class="bsmode">
  <div class="card pad"><h3>Latihan per topik</h3><p class="muted">Soal dan pilihan diacak. Pembahasan muncul setelah menjawab.</p>
   <label>Topik</label><div class="chips" id="bsTp"><button data-t="*" aria-pressed="true">Semua topik</button>${topik.map(t=>`<button data-t="${esc(t)}" aria-pressed="false">${esc(t)} · ${B.filter(q=>q.t===t).length}</button>`).join('')}</div>
   <div class="row"><div><label for="bsN">Jumlah soal</label><select id="bsN"><option>10</option><option selected>20</option><option>30</option><option>50</option><option value="999">Semua</option></select></div><div><label for="bsH">Soal hitungan acak</label><select id="bsH"><option value="0">Tidak</option><option value="0.15" selected>Sedikit (±15%)</option><option value="0.35">Banyak (±35%)</option></select></div></div>
   <div class="btns"><button id="bsGo">Mulai latihan</button></div></div>
  <div class="card pad"><h3>Tryout UKOM</h3><p class="muted">Simulasi ujian: waktu 1 menit per soal, jawaban dan pembahasan baru terlihat setelah dikumpulkan. Ada penanda ragu-ragu dan navigasi nomor soal.</p>
   <label for="bsTN">Jumlah soal</label><select id="bsTN"><option value="25">25 soal · 25 menit</option><option value="50" selected>50 soal · 50 menit</option><option value="100">100 soal · 100 menit</option><option value="180">180 soal · 180 menit (setara UKOM)</option></select>
   <p class="small">Soal diambil acak dari semua topik secara seimbang, ditambah beberapa soal hitungan.</p><div class="btns"><button id="bsTO">Mulai tryout</button></div></div>
  <div class="card pad"><h3>Ulangi soal yang salah</h3><p class="muted">Soal yang pernah salah otomatis tersimpan dan hilang dari daftar setelah dijawab benar.</p><div class="btns"><button id="bsSalah" ${salah().length?'':'disabled'}>Ulangi ${salah().length} soal</button></div>
   <h3 style="margin-top:18px">Hitungan klinis acak</h3><p class="muted">Cairan 4-2-1, tetesan infus, rate syringe pump, volume obat, MAP, MABL, ETT anak, dan dosis maksimal lidokain. Angkanya selalu berbeda.</p><div class="btns"><button id="bsHit" class="ghost">10 soal hitungan</button></div></div>
 </div>
 <div class="g2" style="margin-top:14px"><div class="card pad"><h3>Ketepatan per topik</h3>${Object.keys(st).length?Object.entries(st).sort((a,b)=>b[1].n-a[1].n).map(([t,x])=>`<div class="bar"><span>${esc(t)}</span><span class="tr"><i style="width:${Math.round(x.b/x.n*100)}%;${x.b/x.n<0.6?'background:var(--alarm)':''}"></i></span><b>${Math.round(x.b/x.n*100)}%</b></div>`).join('')+'<p class="small">Merah berarti di bawah 60%: prioritaskan topik ini.</p>':'<p class="muted">Belum ada data. Mulai latihan untuk melihat topik yang perlu diperkuat.</p>'}</div>
 <div class="card pad"><h3>Riwayat tryout</h3>${rw.length?`<div class="scroll"><table><thead><tr><th>Tanggal</th><th>Soal</th><th>Nilai</th><th>Waktu</th></tr></thead><tbody>${rw.map(r=>`<tr><td>${new Date(r.t).toLocaleString('id-ID',{dateStyle:'medium',timeStyle:'short'})}</td><td>${r.n}</td><td class="n">${r.p}%</td><td>${Math.round(r.d/60)} menit</td></tr>`).join('')}</tbody></table></div>`:'<p class="muted">Belum ada tryout.</p>'}</div></div>`;
 const tp=root.querySelector('#bsTp');tp.onclick=e=>{const b=e.target.closest('[data-t]');if(!b)return;if(b.dataset.t==='*'){tp.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b))}else{tp.querySelector('[data-t="*"]').setAttribute('aria-pressed','false');b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')==='true'?'false':'true');if(!tp.querySelector('[aria-pressed=true]'))tp.querySelector('[data-t="*"]').setAttribute('aria-pressed','true')}};
 $('#bsGo').onclick=()=>{const pilih=[...tp.querySelectorAll('[aria-pressed=true]')].map(b=>b.dataset.t);const pool=B.filter(q=>pilih.includes('*')||pilih.includes(q.t));const n=+$('#bsN').value,ph=+$('#bsH').value;let qs=shuffle(pool).slice(0,n);const nh=Math.round(Math.min(n,qs.length||n)*ph);for(let i=0;i<nh;i++)qs.splice(Math.floor(Math.random()*(qs.length+1)),0,soalHitung());if(!qs.length)return;latihan(qs.slice(0,Math.max(n===999?qs.length:n,1)),'Latihan')};
 $('#bsTO').onclick=()=>tryout(+$('#bsTN').value);
 $('#bsSalah').onclick=()=>{const ids=new Set(salah());const qs=shuffle(B.filter(q=>ids.has(q.id)));if(qs.length)latihan(qs,'Ulang soal salah')};
 $('#bsHit').onclick=()=>latihan(Array.from({length:10},soalHitung),'Hitungan klinis')}

/* ---------- mode latihan (umpan balik langsung) ---------- */
function latihan(qs,judul){stop();S={mode:'latihan',judul,qs:qs.map(acakOpsi),i:0,ok:0,jawab:[]};tampilLatihan()}
function tampilLatihan(){const q=S.qs[S.i];if(!q)return hasilLatihan();const sudah=S.jawab[S.i];setTimeout(()=>keAtas('L'+S.i+S.judul),0);
 root.innerHTML=`<div class="card pad bsq"><div class="hud"><span>${esc(S.judul)} · soal ${S.i+1} dari ${S.qs.length}</span><span class="tag">${esc(q.t)}</span><span>Benar <b>${S.ok}</b></span></div><div class="tbar"><i style="width:${S.i/S.qs.length*100}%"></i></div>
 <p class="gq">${esc(q.q)}</p><div class="bsopt">${q.ord.map((oi,k)=>`<button class="opt" data-o="${oi}"><span class="hl">${HURUF[k]}</span>${esc(q.o[oi])}</button>`).join('')}</div><div id="bsFb"></div>
 <div class="btns"><button class="ghost" id="bsKeluar">Selesai</button></div><p class="small kbd">Tips: tekan A–E untuk menjawab dan Enter untuk lanjut.</p></div>`;
 root.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>jawabLatihan(+b.dataset.o));$('#bsKeluar').onclick=()=>hasilLatihan();if(sudah!==undefined)jawabLatihan(sudah,true)}
function jawabLatihan(o,ulang){const q=S.qs[S.i];if(S.jawab[S.i]!==undefined&&!ulang)return;const ok=o===q.a;if(!ulang){S.jawab[S.i]=o;if(ok)S.ok++;catat(q,ok);markStudy()}
 root.querySelectorAll('[data-o]').forEach(b=>{const v=+b.dataset.o;b.disabled=true;if(v===q.a)b.classList.add('ok');else if(v===o)b.classList.add('no')});
 $('#bsFb').innerHTML=`<div class="${ok?'okmsg':'err'}"><b>${ok?'Benar.':'Belum tepat.'}</b> Jawaban: ${esc(q.o[q.a])}</div><div class="ingat"><b>Pembahasan:</b> ${esc(q.e)}</div>${src(q.s)}<div class="btns"><button id="bsNext">${S.i+1<S.qs.length?'Soal berikutnya':'Lihat hasil'}</button></div>`;
 $('#bsNext').onclick=()=>{S.i++;tampilLatihan()};$('#bsNext').focus({preventScroll:true})}
function hasilLatihan(){const n=S.jawab.filter(x=>x!==undefined).length;const p=n?Math.round(S.ok/n*100):0;const per={};S.qs.forEach((q,i)=>{if(S.jawab[i]===undefined)return;const x=per[q.t]=per[q.t]||{b:0,n:0};x.n++;if(S.jawab[i]===q.a)x.b++});
 root.innerHTML=`<div class="card pad"><p class="eyebrow">${esc(S.judul)}</p><h2>Hasil latihan</h2><p class="res">${p}%</p><p class="muted">${S.ok} benar dari ${n} soal yang dijawab.</p>${Object.entries(per).map(([t,x])=>`<div class="bar"><span>${esc(t)}</span><span class="tr"><i style="width:${x.b/x.n*100}%"></i></span><b>${x.b}/${x.n}</b></div>`).join('')}<div class="btns"><button id="bsMenu">Kembali ke menu</button>${salah().length?`<button class="ghost" id="bsUlang">Ulangi soal salah (${salah().length})</button>`:''}</div></div>`;
 $('#bsMenu').onclick=menu;const u=$('#bsUlang');if(u)u.onclick=()=>{const ids=new Set(salah());latihan(shuffle(bankTetap().filter(q=>ids.has(q.id))),'Ulang soal salah')}}

/* ---------- mode tryout ---------- */
function tryout(n){stop();const B=bankTetap();const topik=[...new Set(B.map(q=>q.t))];const per={};topik.forEach(t=>per[t]=shuffle(B.filter(q=>q.t===t)));
 const nh=Math.round(n*0.1);let qs=[];let k=0;while(qs.length<n-nh&&qs.length<B.length){const t=topik[k%topik.length];if(per[t].length)qs.push(per[t].pop());k++;if(k>n*topik.length*2)break}
 while(qs.length<n)qs.push(soalHitung());qs=shuffle(qs).map(acakOpsi);
 S={mode:'tryout',qs,i:0,jawab:new Array(qs.length),ragu:new Set(),t0:Date.now(),durasi:n*60,selesai:false};tampilTryout();
 tmr=setInterval(()=>{const sisa=S.durasi-Math.floor((Date.now()-S.t0)/1000);const el=$('#bsT');if(el){el.textContent=fmtW(Math.max(0,sisa));el.classList.toggle('low',sisa<=300)}if(sisa<=0){stop();kumpulkan(true)}},1000)}
const fmtW=s=>`${String(Math.floor(s/3600)).padStart(2,'0')}:${String(Math.floor(s%3600/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`;
function tampilTryout(){setTimeout(()=>keAtas('T'+S.i+S.t0),0);const q=S.qs[S.i],j=S.jawab[S.i],terjawab=S.jawab.filter(x=>x!==undefined).length;const sisa=S.durasi-Math.floor((Date.now()-S.t0)/1000);
 root.innerHTML=`<div class="tolay"><div class="card pad bsq"><div class="hud"><span>Tryout · soal ${S.i+1} dari ${S.qs.length}</span><span class="bigtimer" id="bsT" style="font-size:30px">${fmtW(Math.max(0,sisa))}</span></div>
 <p class="gq">${esc(q.q)}</p><div class="bsopt">${q.ord.map((oi,k)=>`<button class="opt${j===oi?' pilih':''}" data-o="${oi}"><span class="hl">${HURUF[k]}</span>${esc(q.o[oi])}</button>`).join('')}</div>
 <div class="btns"><button class="ghost" id="tPrev" ${S.i?'':'disabled'}>← Sebelumnya</button><button class="ghost${S.ragu.has(S.i)?' ragu':''}" id="tRagu">${S.ragu.has(S.i)?'Batal ragu-ragu':'Tandai ragu-ragu'}</button><button id="tNext">${S.i+1<S.qs.length?'Berikutnya →':'Selesai & kumpulkan'}</button></div><p class="small kbd">Tekan A–E untuk memilih, ← → untuk berpindah soal.</p></div>
 <aside class="card pad tonav"><div class="small"><b>${terjawab}</b> dari ${S.qs.length} terjawab · <span class="lg"><i class="d"></i>terjawab <i class="r"></i>ragu</span></div><div class="nomor">${S.qs.map((_,i)=>`<button class="${S.jawab[i]!==undefined?'d':''}${S.ragu.has(i)?' r':''}${i===S.i?' on':''}" data-n="${i}">${i+1}</button>`).join('')}</div><div class="btns"><button id="tKumpul">Kumpulkan</button></div><p class="small" id="tMsg"></p></aside></div>`;
 root.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{S.jawab[S.i]=+b.dataset.o;tampilTryout()});
 root.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{S.i=+b.dataset.n;tampilTryout()});
 $('#tPrev').onclick=()=>{if(S.i){S.i--;tampilTryout()}};$('#tNext').onclick=()=>{if(S.i+1<S.qs.length){S.i++;tampilTryout()}else konfirmasi()};
 $('#tRagu').onclick=()=>{S.ragu.has(S.i)?S.ragu.delete(S.i):S.ragu.add(S.i);tampilTryout()};$('#tKumpul').onclick=konfirmasi}
function konfirmasi(){const kosong=S.jawab.filter(x=>x===undefined).length+(S.jawab.length-S.qs.length>0?0:S.qs.length-S.jawab.length);const k=S.qs.filter((_,i)=>S.jawab[i]===undefined).length;const b=$('#tKumpul');
 if(b.dataset.c){kumpulkan(false);return}b.dataset.c=1;b.textContent='Ya, kumpulkan sekarang';$('#tMsg').textContent=k?`${k} soal belum dijawab${S.ragu.size?` dan ${S.ragu.size} ditandai ragu-ragu`:''}. Tekan lagi untuk mengumpulkan.`:'Tekan lagi untuk mengumpulkan.'}
function kumpulkan(habis){stop();if(S.selesai)return;S.selesai=true;let ok=0;const per={};S.qs.forEach((q,i)=>{const benar=S.jawab[i]===q.a;if(benar)ok++;const x=per[q.t]=per[q.t]||{b:0,n:0};x.n++;if(benar)x.b++;if(S.jawab[i]!==undefined)catat(q,benar);else if(!q.gen){const w=salah().slice();if(!w.includes(q.id)){w.unshift(q.id);DB.set('bs_salah',w.slice(0,300))}}});
 const p=Math.round(ok/S.qs.length*100),d=Math.round((Date.now()-S.t0)/1000);const rw=riwayat().slice(0,19);rw.unshift({t:Date.now(),n:S.qs.length,p,d});DB.set('bs_riwayat',rw);DB.skor('tryout','solo',p,{n:S.qs.length,benar:ok,detik:d});markStudy();
 const lulus=p>=70;S.hasil={ok,p,per,habis,d};
 root.innerHTML=`<div class="card pad"><p class="eyebrow">Tryout UKOM${habis?' · waktu habis':''}</p><h2>Hasil tryout</h2><div class="tores"><div class="donut sm">${cincin(p)}<div class="dc"><b>${p}%</b><span>${ok}/${S.qs.length} benar</span></div></div><div><p class="${lulus?'okmsg':'err'}"><b>${lulus?'Bagus, pertahankan!':'Perlu latihan lagi.'}</b> ${lulus?'Lanjutkan ke topik yang masih di bawah 70%.':'Fokus pada topik dengan ketepatan terendah di bawah ini.'}</p><p class="small">Waktu pengerjaan ${Math.floor(d/60)} menit ${d%60} detik. Batas lulus UKOM resmi ditentukan panitia dengan metode tersendiri; angka 70% di sini hanya patokan latihan.</p></div></div>
 <div class="sub">Ketepatan per topik</div>${Object.entries(per).sort((a,b)=>a[1].b/a[1].n-b[1].b/b[1].n).map(([t,x])=>`<div class="bar"><span>${esc(t)}</span><span class="tr"><i style="width:${x.b/x.n*100}%;${x.b/x.n<0.6?'background:var(--alarm)':''}"></i></span><b>${x.b}/${x.n}</b></div>`).join('')}
 <div class="btns"><button id="tRev">Lihat pembahasan semua soal</button><button class="ghost" id="tRevS">Hanya yang salah</button><button class="ghost" id="tMenu">Kembali ke menu</button></div><div id="tReview"></div></div>`;
 const rev=hanya=>{$('#tReview').innerHTML=S.qs.map((q,i)=>({q,i})).filter(({q,i})=>!hanya||S.jawab[i]!==q.a).map(({q,i})=>{const j=S.jawab[i];return `<details class="card t rv"><summary><div><b>${i+1}. ${esc(q.q)}</b><div class="small">${esc(q.t)}</div></div><span class="tag ${j===q.a?'done':''}">${j===undefined?'Kosong':j===q.a?'Benar':'Salah'}</span></summary><div class="bd">${q.ord.map((oi,k)=>`<p class="rvo ${oi===q.a?'benar':oi===j?'salah':''}">${HURUF[k]}. ${esc(q.o[oi])}${oi===q.a?' ✓':oi===j?' ✗':''}</p>`).join('')}<div class="ingat"><b>Pembahasan:</b> ${esc(q.e)}</div>${src(q.s)}</div></details>`}).join('')||'<p class="muted">Semua benar. Hebat!</p>'};
 $('#tRev').onclick=()=>rev(false);$('#tRevS').onclick=()=>rev(true);$('#tMenu').onclick=menu}
function cincin(p){const R=62,C=2*Math.PI*R,l=p/100*C;return `<svg viewBox="0 0 160 160"><circle r="${R}" cx="80" cy="80" fill="none" stroke="rgba(22,33,26,.07)" stroke-width="16"/><circle r="${R}" cx="80" cy="80" fill="none" stroke="${p>=70?'#16a35a':p>=50?'#b7791f':'#d4453a'}" stroke-width="16" stroke-linecap="round" stroke-dasharray="${l} ${C}" transform="rotate(-90 80 80)" class="seg" style="--c:${C}"/></svg>`}

/* ---------- pintasan papan ketik ---------- */
document.addEventListener('keydown',e=>{if(location.hash!=='#banksoal'||!S||S.selesai&&S.mode==='tryout')return;if(/INPUT|TEXTAREA|SELECT/.test((document.activeElement||{}).tagName||''))return;
 const k=e.key.toUpperCase();const idx=HURUF.indexOf(k);
 if(idx>=0&&k.length===1){const b=root.querySelectorAll('.bsopt .opt')[idx];if(b&&!b.disabled){b.click();e.preventDefault()}}
 else if(e.key==='Enter'&&S.mode==='latihan'){const n=$('#bsNext');if(n){n.click();e.preventDefault()}}
 else if(S.mode==='tryout'&&e.key==='ArrowRight'){const n=$('#tNext');if(n&&S.i+1<S.qs.length)n.click()}
 else if(S.mode==='tryout'&&e.key==='ArrowLeft'){const n=$('#tPrev');if(n&&!n.disabled)n.click()}});

AH.bankTetap=bankTetap;
AH.pages.banksoal=()=>{if(!S||S.selesai||S.mode==='latihan'&&S.i>=S.qs.length)menu()};
};
