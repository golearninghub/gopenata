/* Latihan UTS & UAS: paket ujian bergaya kampus dengan 5 bentuk soal (pilihan ganda, benar–salah,
   menjodohkan, isian hitungan, esai/kasus). Soal selalu berganti karena:
   1) diambil acak dari bank soal, kuis, flashcard, dan responsi;
   2) dibentuk otomatis dari tabel, kendala–solusi, dan kasus di setiap materi (materi baru dari admin ikut masuk);
   3) soal hitungan memakai angka acak setiap kali dibuat.
   "Paket hari ini" sama untuk semua pengguna pada hari itu; "Paket baru" selalu berbeda. */
window.AH_UJIAN=function(){
const {$,esc}=AH;const root=$('#ujRoot');if(!root)return;

/* ---------- angka acak yang bisa diulang (seed) ---------- */
const mulberry=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const hashS=s=>{let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
let rnd=Math.random;
const R=(a,b)=>a+Math.floor(rnd()*(b-a+1)),pick=a=>a[Math.floor(rnd()*a.length)];
const acak=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const f=(x,d=1)=>(Math.round(x*10**d)/10**d).toLocaleString('id-ID',{maximumFractionDigits:d});
const num=v=>{const n=parseFloat(String(v).replace(/\s/g,'').replace(/\.(?=\d{3}\b)/g,'').replace(',','.'));return isFinite(n)?n:null};
const hariIni=()=>new Date().toLocaleDateString('sv-SE');

/* ---------- peta pertemuan (TM) → mata kuliah, dibaca dari materi ---------- */
const MK_UMUM='Kepenataan anestesi (umum)',MK_GAB='Gabungan materi kuliah';
const tmOf=s=>{let r=null;(s||[]).forEach(k=>{const m=/^kulTM(\d+)$/.exec(k);if(m)r=+m[1]});return r};
const topikKul=()=>TOPIK.filter(t=>t.f==='kuliah'||t.mk);
const daftarMK=()=>[...new Set(topikKul().map(t=>t.mk||'Lainnya'))];
const JENIS={UTS:{n:'UTS',pg:20,bs:10,jd:1,is:5,es:2,menit:90},UAS:{n:'UAS',pg:30,bs:10,jd:2,is:5,es:3,menit:120},MINI:{n:'Kuis singkat',pg:10,bs:5,jd:1,is:2,es:1,menit:30}};

function cakupan(jenis,mk){let T,cat='';
 if(mk===MK_UMUM){const g=TOPIK.filter(t=>t.f!=='kuliah'&&!t.mk),h=Math.ceil(g.length/2);T=jenis==='UTS'?g.slice(0,h):jenis==='UAS'?g.slice(h):g;if(jenis!=='MINI')cat=jenis==='UTS'?'Paruh pertama materi kepenataan.':'Paruh kedua materi kepenataan.'}
 else{const pool=mk===MK_GAB?topikKul():topikKul().filter(t=>(t.mk||'Lainnya')===mk);
  T=jenis==='UTS'?pool.filter(t=>(tmOf(t.s)||1)<=7):jenis==='UAS'?pool.filter(t=>(tmOf(t.s)||1)>=8):pool;
  if(!T.length){T=pool;cat=jenis==='UTS'?'Belum ada materi pertemuan 1–7 untuk mata kuliah ini, jadi soal diambil dari seluruh materinya.':'Belum ada materi pertemuan 8 ke atas untuk mata kuliah ini, jadi soal diambil dari seluruh materinya (UAS kumulatif).'}
  else if(jenis!=='MINI')cat=jenis==='UTS'?'Materi pertemuan 1–7.':'Materi pertemuan 8 ke atas.'}
 return {T,cat}}

/* ---------- generator soal hitungan (isian) ---------- */
const ISI=[
 {mk:'Instrumentasi Anestesi',g:()=>{const o=pick([['Dopamin',200,50,[2,3,5]],['Dobutamin',250,50,[2,5]],['Norepinefrin',4,50,[0.05,0.1]]]),bb=R(40,85),d=pick(o[3]),kons=o[1]*1000/o[2],ans=d*bb*60/kons;return {q:`${o[0]} ${o[1]} mg diencerkan menjadi ${o[2]} mL. Pasien ${bb} kg mendapat ${f(d,2)} mcg/kg/menit. Berapa rate syringe pump?`,ans,unit:'mL/jam',d:2,e:`Konsentrasi ${f(kons,0)} mcg/mL. Rate = ${f(d,2)} × ${bb} × 60 ÷ ${f(kons,0)} = ${f(ans,2)} mL/jam.`,src:['kulTM1']}}},
 {mk:'Instrumentasi Anestesi',g:()=>{const v=pick([500,1000]),j=pick([4,5,6,8,10,12]),fk=pick([20,60]),ans=v*fk/(j*60);return {q:`Cairan ${v} mL harus habis dalam ${j} jam dengan set ${fk===20?'makro (20 tetes/mL)':'mikro (60 tetes/mL)'}. Berapa tetes per menit?`,ans,unit:'tetes/menit',d:0,tol:1,e:`${v} × ${fk} ÷ (${j} × 60) = ${f(ans,1)} ≈ ${Math.round(ans)} tetes/menit.`,src:['kulTM2']}}},
 {mk:'Instrumentasi Anestesi',g:()=>{const v=pick([250,500,1000]),j=pick([2,4,5,8,10]),ans=v/j;return {q:`Infus pump diprogram untuk memberikan ${v} mL dalam ${j} jam. Berapa rate yang diatur?`,ans,unit:'mL/jam',d:1,e:`${v} ÷ ${j} = ${f(ans,1)} mL/jam.`,src:['kulTM2']}}},
 {mk:'Instrumentasi Anestesi',g:()=>{const v=pick([500,1000]),t=pick([20,25,30,40]),ans=v*20/t/60;return {q:`Cairan ${v} mL diberikan ${t} tetes/menit dengan set makro (20 tetes/mL). Berapa jam cairan habis?`,ans,unit:'jam',d:1,e:`${v} × 20 ÷ ${t} = ${f(v*20/t,0)} menit = ${f(ans,1)} jam.`,src:['kulTM2']}}},
 {mk:'Instrumentasi Anestesi',g:()=>{const s=R(90,170),d=R(50,100),ans=(s+2*d)/3;return {q:`Tekanan darah ${s}/${d} mmHg. Berapa MAP?`,ans,unit:'mmHg',d:0,tol:1,e:`(${s} + 2 × ${d}) ÷ 3 = ${f(ans,1)} mmHg.`,src:['kulTM3']}}},
 {mk:'Instrumentasi Anestesi',g:()=>{const bb=R(8,30),ans=2*bb;return {q:`Anak ${bb} kg mengalami VF. Berapa energi defibrilasi kejut pertama (2 J/kg)?`,ans,unit:'J',d:0,e:`2 × ${bb} = ${ans} J. Kejut berikutnya 4 J/kg.`,src:['kulTM4','ahaPeds']}}},
 {mk:'Instrumentasi Anestesi',g:()=>{const u=R(2,10),ans=4+u/4;return {q:`Anak ${u} tahun. Perkiraan diameter internal ETT tanpa cuff (4 + umur/4)?`,ans,unit:'mm',d:2,e:`4 + ${u}/4 = ${f(ans,2)} mm.`,src:['kulTM5']}}},
 {mk:'Instrumentasi Anestesi',g:()=>{const u=R(2,12),ans=12+u/2;return {q:`Anak ${u} tahun. Perkiraan kedalaman ETT oral di bibir (12 + umur/2)?`,ans,unit:'cm',d:1,e:`12 + ${u}/2 = ${f(ans,1)} cm.`,src:['kulTM5']}}},
 {mk:'Farmakologi Dasar',g:()=>{const o=pick([['Propofol',2,10],['Ketamin',1,10],['Midazolam',0.05,1],['Parasetamol',15,10],['Rokuronium',0.6,10],['Fentanil',0.002,0.05]]),bb=R(10,80),mg=o[1]*bb,ans=mg/o[2];return {q:`${o[0]} ${f(o[1],3)} mg/kg untuk pasien ${bb} kg. Sediaan ${f(o[2],2)} mg/mL. Berapa mL yang diambil?`,ans,unit:'mL',d:2,e:`${f(o[1],3)} × ${bb} = ${f(mg,2)} mg; ${f(mg,2)} ÷ ${f(o[2],2)} = ${f(ans,2)} mL.`,src:['kulTM14']}}},
 {mk:'Farmakologi Dasar',g:()=>{const p=pick([0.5,1,2]),v=pick([2,3,5,10]),ans=p*10*v;return {q:`Lidokain ${f(p,1)}% sebanyak ${v} mL mengandung berapa mg lidokain?`,ans,unit:'mg',d:0,e:`${f(p,1)}% = ${f(p*10,0)} mg/mL; ${f(p*10,0)} × ${v} = ${ans} mg.`,src:['lidokain']}}},
 {mk:'Farmakologi Dasar',g:()=>{const bb=R(40,90),ans=Math.min(bb*4.5,300);return {q:`Pasien ${bb} kg. Dosis maksimal lidokain tanpa epinefrin (4,5 mg/kg, maksimal 300 mg)?`,ans,unit:'mg',d:0,e:`4,5 × ${bb} = ${f(bb*4.5,1)} mg${bb*4.5>300?', dibatasi 300 mg':''}.`,src:['laDose']}}},
 {mk:'Farmakologi Dasar',g:()=>{const o=pick([['Efedrin',50,1],['Fentanil',0.1,2],['Petidin',50,2]]),v=pick([5,10,20]),ans=o[1]*o[2]/v;return {q:`${o[0]} ${o[2]} ampul (@ ${f(o[1],2)} mg/mL, 1 mL per ampul) diencerkan menjadi ${v} mL. Berapa konsentrasinya?`,ans,unit:'mg/mL',d:3,e:`${f(o[1]*o[2],2)} mg ÷ ${v} mL = ${f(ans,3)} mg/mL.`,src:['kulTM14']}}},
 {mk:'Farmakologi Dasar',g:()=>{const bb=R(10,60),mg=Math.min(0.01*bb,0.5),ans=mg/1;return {q:`Anafilaksis pada pasien ${bb} kg. Adrenalin IM 0,01 mg/kg (maksimal 0,5 mg) dari sediaan 1:1.000. Berapa mL?`,ans,unit:'mL',d:2,e:`1:1.000 = 1 mg/mL. Dosis ${f(mg,2)} mg = ${f(ans,2)} mL.`,src:['rcukAnaf']}}},
 {mk:'Farmakologi Dasar',g:()=>{const d=pick([0.25,0.5,1]),ans=d/0.25;return {q:`Atropin ${f(d,2)} mg IV dari sediaan 0,25 mg/mL. Berapa mL?`,ans,unit:'mL',d:1,e:`${f(d,2)} ÷ 0,25 = ${f(ans,1)} mL.`,src:['kulTM14']}}},
 {mk:'*',g:()=>{const bb=R(8,90),ans=bb<=10?bb*4:bb<=20?40+(bb-10)*2:60+(bb-20);return {q:`Pasien ${bb} kg. Kebutuhan cairan rumatan per jam (aturan 4-2-1)?`,ans,unit:'mL/jam',d:0,e:`10 kg pertama × 4, 10 kg kedua × 2, sisanya × 1 = ${ans} mL/jam.`,src:['holliday']}}}
];

/* ---------- pembentuk soal dari materi ---------- */
const bersih=s=>String(s||'').replace(/\s+/g,' ').trim();
const kecil=s=>{s=bersih(s);return s?s[0].toLowerCase()+s.slice(1):s};
function pasanganTabel(t){const tb=t.tb;if(!tb||!tb.h||!tb.r||tb.r.length<4)return [];if(tb.h.some(h=>/soal|perhitungan|jawaban/i.test(h)))return [];
 const out=[],H=tb.h.map((h,i)=>bersih(h)||(i===0?'Aspek':'Kolom '+(i+1)));
 for(let k=0;k<H.length;k++)for(let v=0;v<H.length;v++){if(k===v)continue;const ks=tb.r.map(r=>bersih(r[k])),vs=tb.r.map(r=>bersih(r[v]));
  if(new Set(ks).size!==ks.length||ks.some(x=>!x||x.length>60))continue;const uv=[...new Set(vs.filter(Boolean))];if(uv.length<4||vs.some(x=>x.length>110))continue;
  out.push({t,k:H[k],v:H[v],rows:tb.r.map(r=>[bersih(r[k]),bersih(r[v])]),uv})}
 return out}
function pgTabel(P){const [x,y]=pick(P.rows);const salah=acak(P.uv.filter(u=>u!==y)).slice(0,3);if(salah.length<3)return null;const o=acak([y,...salah]);
 return {tipe:'pg',q:`Materi ${P.t.j}: ${kecil(P.v)} untuk ${kecil(P.k)} “${x}” adalah…`,o,a:o.indexOf(y),e:`${P.k} “${x}”: ${kecil(P.v)} ${y}.`,src:P.t.s||[],tp:P.t.j}}
function bsTabel(P){const [x,y]=pick(P.rows),benar=rnd()<.5,z=benar?y:pick(P.uv.filter(u=>u!==y));if(!z)return null;
 return {tipe:'bs',q:`${P.k} “${x}” — ${kecil(P.v)}: ${z}.`,benar,e:benar?'Pernyataan sesuai tabel materi.':`Yang benar: ${kecil(P.v)} ${y}.`,src:P.t.s||[],tp:P.t.j}}
function jdTabel(P){const r=acak(P.rows).filter((x,i,a)=>a.findIndex(z=>z[1]===x[1])===i).slice(0,5);if(r.length<4)return null;const kanan=acak(r.map(x=>x[1]));
 return {tipe:'jd',q:`Pasangkan ${kecil(P.k)} dengan ${kecil(P.v)} yang tepat (materi ${P.t.j}).`,kiri:r.map(x=>x[0]),kanan,kunci:r.map(x=>kanan.indexOf(x[1])),src:P.t.s||[],tp:P.t.j}}
function jdKartu(K){const r=acak(K).filter(x=>bersih(x[1]).length<=90).slice(0,5);if(r.length<4)return null;const kanan=acak(r.map(x=>bersih(x[1])));
 return {tipe:'jd',q:'Pasangkan pertanyaan dengan jawaban yang tepat.',kiri:r.map(x=>bersih(x[0])),kanan,kunci:r.map(x=>kanan.indexOf(bersih(x[1]))),src:[],tp:'Flashcard'}}
function bsKartu(K){const i=Math.floor(rnd()*K.length),benar=rnd()<.5;let a=K[i][1];if(!benar){const lain=K.filter((x,j)=>j!==i&&x[1]!==K[i][1]);if(!lain.length)return null;a=pick(lain)[1]}
 return {tipe:'bs',q:`${bersih(K[i][0])} Jawaban: ${bersih(a)}`,benar,e:benar?'Jawaban sesuai.':`Jawaban yang benar: ${bersih(K[i][1])}`,src:[],tp:'Flashcard'}}
function bsBank(q){const benar=rnd()<.5,i=benar?q.a:pick(q.o.map((_,j)=>j).filter(j=>j!==q.a));return {tipe:'bs',q:`${bersih(q.q)} Jawaban: ${bersih(q.o[i])}`,benar,e:benar?'Jawaban sesuai. '+(q.e||''):`Jawaban yang benar: ${q.o[q.a]}. ${q.e||''}`,src:q.s||[],tp:q.t}}
function pgKendala(item,semua){const [k,sol]=item.ks,lain=acak(semua.filter(x=>x.ks[1]!==sol).map(x=>x.ks[1])).slice(0,3);if(lain.length<3)return null;const o=acak([sol,...lain]);
 return {tipe:'pg',q:`Kendala di lapangan: ${bersih(k)} Tindakan yang paling tepat adalah…`,o,a:o.indexOf(sol),e:sol,src:item.t.s||[],tp:item.t.j}}

/* ---------- menyusun satu paket ujian ---------- */
function susun(jenis,mk,seed){rnd=mulberry(seed);const J=JENIS[jenis],{T,cat}=cakupan(jenis,mk),ids=new Set(T.map(t=>t.id));
 const tms=new Set(T.map(t=>tmOf(t.s)).filter(Boolean));
 const B=(AH.bankTetap?AH.bankTetap():[]);
 const bankScope=mk===MK_UMUM?B.filter(q=>q.t!=='Materi kuliah'&&!tmOf(q.s)):B.filter(q=>{const tm=tmOf(q.s);return tm&&tms.has(tm)});
 const P=T.flatMap(pasanganTabel),KS=T.flatMap(t=>(t.ks||[]).map(ks=>({t,ks}))),
  K=mk===MK_UMUM?(window.KARTU||[]).filter(k=>Array.isArray(k)):(window.KARTU_MHS||[]),
  RS=(window.RESPONSI||[]).filter(r=>mk===MK_UMUM?r.t!=='Materi mahasiswa':(tmOf(r.s)&&tms.has(tmOf(r.s)))),
  KAS=T.filter(t=>t.kasus&&t.kasus.q).map(t=>({q:t.kasus.q,a:t.kasus.a,s:t.s,tp:t.j}));
 const isiPool=ISI.filter(x=>x.mk==='*'||mk===MK_UMUM||mk===MK_GAB||x.mk===mk);
 const ambil=(n,gens)=>{const out=[],seen=new Set();let guard=0;while(out.length<n&&guard++<n*40){const g=pick(gens.filter(Boolean));const q=g&&g();if(!q)continue;const key=q.q+(q.kiri||[]).join();if(seen.has(key))continue;seen.add(key);out.push(q)}return out};
 // A. Pilihan ganda: utamakan bank soal, lalu soal bentukan tabel dan kendala
 const pgBank=acak(bankScope).slice(0,Math.ceil(J.pg*.6)).map(q=>{const o=acak(q.o.map((x,i)=>i));return {tipe:'pg',q:q.q,o:o.map(i=>q.o[i]),a:o.indexOf(q.a),e:q.e,src:q.s||[],tp:q.t}});
 const genPG=[P.length?()=>pgTabel(pick(P)):null,KS.length>=4?()=>pgKendala(pick(KS),KS):null,bankScope.length>pgBank.length?()=>{const q=pick(bankScope);const o=acak(q.o.map((x,i)=>i));return {tipe:'pg',q:q.q,o:o.map(i=>q.o[i]),a:o.indexOf(q.a),e:q.e,src:q.s||[],tp:q.t}}:null];
 const pola=x=>x.toLowerCase().replace(/[\d.,]+/g,'#').replace(/\s+/g,' ').slice(0,70);const seenPG=new Set();const pg=pgBank.concat(ambil(J.pg*2,genPG)).filter(q=>{const k=pola(q.q);if(seenPG.has(k))return false;seenPG.add(k);return true}).slice(0,J.pg);
 // B. Benar–salah
 const bs=ambil(J.bs,[P.length?()=>bsTabel(pick(P)):null,K.length>=4?()=>bsKartu(K):null,bankScope.length?()=>bsBank(pick(bankScope)):null]);
 // C. Menjodohkan
 const jd=ambil(J.jd,[P.length?()=>jdTabel(pick(P)):null,K.length>=4?()=>jdKartu(K):null]);
 // D. Isian hitungan (angka acak)
 const is=ambil(J.is,isiPool.map(x=>()=>Object.assign({tipe:'is',tp:'Hitungan'},x.g())));
 // E. Esai / kasus
 const esPool=[...RS.map(r=>({q:r.q,a:r.a,kw:r.kw,s:r.s,tp:r.t})),...KAS,...KS.map(x=>({q:`Jelaskan tindakan Anda pada kendala berikut: ${bersih(x.ks[0])}`,a:x.ks[1],s:x.t.s,tp:x.t.j}))];
 const es=acak(esPool).slice(0,J.es).map(x=>({tipe:'es',q:x.q,a:x.a,kw:(AH.kunciResponsi?AH.kunciResponsi({a:x.a,kw:x.kw}):[]).filter(w=>!UMUM.has(w)),src:x.s||[],tp:x.tp}));
 rnd=Math.random;
 const bag=[['A','Pilihan ganda',pg],['B','Benar atau salah',bs],['C','Menjodohkan',jd],['D','Isian hitungan',is],['E','Esai dan kasus',es]].filter(b=>b[2].length);
 return {bag,cat,T,stat:{bank:bankScope.length,tabel:P.length,ks:KS.length,isi:isiPool.length,es:esPool.length}}}

const UMUM=new Set('lain-lain selama penyebabnya kemudian segera pasien tindakan dengan terlebih dahulu pastikan sesuai kembali bahwa apabila diberikan menjadi'.split(' '));
/* ---------- penilaian ---------- */
const BOBOT={pg:1,bs:1,jd:1,is:2,es:4};
function nilaiSoal(q,j){if(q.tipe==='pg')return [j===q.a?1:0,1];if(q.tipe==='bs')return [j===q.benar?1:0,1];
 if(q.tipe==='jd'){const n=q.kiri.length,b=q.kiri.filter((_,i)=>j&&j[i]===q.kunci[i]).length;return [b,n]}
 if(q.tipe==='is'){const v=num(j);if(v===null)return [0,2];const tol=q.tol!=null?q.tol:Math.max(Math.abs(q.ans)*0.03,q.d>=2?0.02:q.d===1?0.1:0.5);return [Math.abs(v-q.ans)<=tol?2:0,2]}
 if(q.tipe==='es'){const t=String(j||'').trim();if(!t||!q.kw.length)return [0,4];const hit=q.kw.filter(k=>AH.cocok(t,k)).length;return [Math.round(hit/q.kw.length*4*10)/10,4]}
 return [0,1]}

/* ---------- tampilan ---------- */
let S=null,tmr=null,pilihan={jenis:'UTS',mk:null,paket:'hari'};
const stop=()=>{if(tmr){clearInterval(tmr);tmr=null}};
const riw=()=>DB.get('ujian_riwayat',[]);
const fmtW=s=>`${String(Math.floor(s/3600)).padStart(2,'0')}:${String(Math.floor(s%3600/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`;
const src=ks=>{const k=[...new Set(ks||[])].filter(x=>SUMBER[x]);return k.length?`<p class="src">Sumber: ${k.map(x=>`<a href="${esc(SUMBER[x].u)}" target="_blank" rel="noopener">${esc(SUMBER[x].t)}</a>`).join('; ')}</p>`:''};

function menu(){stop();S=null;const MKs=[...daftarMK(),MK_GAB,MK_UMUM];if(!pilihan.mk||!MKs.includes(pilihan.mk))pilihan.mk=MKs[0];
 const {T,cat}=cakupan(pilihan.jenis,pilihan.mk),J=JENIS[pilihan.jenis],rw=riw();
 const contoh=susun(pilihan.jenis,pilihan.mk,hashS(hariIni()+pilihan.jenis+pilihan.mk));const jml=contoh.bag.reduce((a,b)=>a+b[2].length,0);
 root.innerHTML=`<div class="g2"><div class="card pad"><h3>Atur ujian</h3>
 <label>Jenis ujian</label><div class="chips" id="ujJ">${Object.entries(JENIS).map(([k,v])=>`<button data-j="${k}" aria-pressed="${k===pilihan.jenis}">${v.n}</button>`).join('')}</div>
 <label for="ujMK">Mata kuliah</label><select id="ujMK">${MKs.map(m=>`<option ${m===pilihan.mk?'selected':''}>${esc(m)}</option>`).join('')}</select>
 <label>Paket soal</label><div class="ujpaket"><label class="chk"><input type="radio" name="ujP" value="hari" ${pilihan.paket==='hari'?'checked':''}> <span><b>Paket hari ini</b><small>Sama untuk semua pengguna hari ini, cocok untuk bandingkan nilai dengan teman. Berganti setiap hari.</small></span></label><label class="chk"><input type="radio" name="ujP" value="baru" ${pilihan.paket==='baru'?'checked':''}> <span><b>Paket baru</b><small>Soal dan angka selalu berbeda setiap kali dimulai.</small></span></label></div>
 <div class="kkv"><div><span>Durasi</span><b>${J.menit} menit</b></div><div><span>Jumlah soal</span><b>${jml} soal</b></div>${contoh.bag.map(b=>`<div><span>${b[0]}. ${b[1]}</span><b>${b[2].length}${b[0]==='C'?' set':''}</b></div>`).join('')}</div>
 <div class="btns"><button id="ujMulai">Mulai ${esc(J.n)}</button></div></div>
 <div class="card pad"><h3>Cakupan materi</h3>${cat?`<p class="small">${esc(cat)}</p>`:''}<ul class="klist">${T.map(t=>`<li>${esc(t.j)}${tmOf(t.s)?` <span class="small">(TM${tmOf(t.s)})</span>`:''}</li>`).join('')||'<li>Belum ada materi.</li>'}</ul>
 <p class="small">Sumber soal untuk pilihan ini: ${contoh.stat.bank} soal bank, ${contoh.stat.tabel} pola tabel, ${contoh.stat.ks} kendala lapangan, ${contoh.stat.es} soal esai, dan ${contoh.stat.isi} rumus hitungan dengan angka acak. Materi, kuis, dan responsi baru yang ditambahkan admin otomatis ikut menjadi soal.</p></div></div>
 <div class="card pad" style="margin-top:18px"><h3>Riwayat nilai</h3>${rw.length?`<div class="ujriw">${rw.slice(0,12).map(x=>`<div><b class="${x.nilai>=70?'kc0':x.nilai>=55?'kc1':'kc2'}">${x.nilai}</b><span>${esc(x.jenis)} · ${esc(x.mk)}</span><span class="small">${new Date(x.w).toLocaleDateString('id-ID',{day:'numeric',month:'short'})}</span></div>`).join('')}</div>`:'<p class="muted">Belum ada. Nilai tersimpan setelah ujian dikumpulkan.</p>'}</div>`;
 $('#ujJ').onclick=e=>{const b=e.target.closest('[data-j]');if(!b)return;pilihan.jenis=b.dataset.j;menu()};
 $('#ujMK').onchange=e=>{pilihan.mk=e.target.value;menu()};
 root.querySelectorAll('[name=ujP]').forEach(r=>r.onchange=()=>{pilihan.paket=r.value});
 $('#ujMulai').onclick=()=>mulai()}

function mulai(seedTetap){const seed=seedTetap||(pilihan.paket==='hari'?hashS(hariIni()+pilihan.jenis+pilihan.mk):(Date.now()^Math.floor(Math.random()*1e9))>>>0);
 const p=susun(pilihan.jenis,pilihan.mk,seed);if(!p.bag.length){root.innerHTML='<div class="card pad"><p>Belum cukup materi untuk membuat ujian ini.</p></div>';return}
 S={jenis:pilihan.jenis,mk:pilihan.mk,seed,paket:pilihan.paket,bag:p.bag,jw:p.bag.map(b=>b[2].map(()=>undefined)),b:0,t0:Date.now(),durasi:JENIS[pilihan.jenis].menit*60,selesai:false};
 stop();tmr=setInterval(()=>{const el=$('#ujTimer');if(!S||S.selesai){stop();return}const sisa=S.durasi-Math.floor((Date.now()-S.t0)/1000);if(sisa<=0){kumpulkan(true);return}if(el){el.textContent=fmtW(sisa);el.classList.toggle('low',sisa<300)}},1000);
 tampil();window.scrollTo({top:Math.max(0,root.getBoundingClientRect().top+scrollY-90),behavior:'smooth'})}
const terjawab=(b)=>S.jw[b].filter((j,i)=>{const q=S.bag[b][2][i];return q.tipe==='jd'?j&&j.some(x=>x!=null):j!==undefined&&j!==''}).length;
function tampil(){const [kd,nm,qs]=S.bag[S.b],sisa=S.durasi-Math.floor((Date.now()-S.t0)/1000);
 root.innerHTML=`<div class="ujhead card"><div><b>${esc(JENIS[S.jenis].n)} · ${esc(S.mk)}</b><span class="small">${S.paket==='hari'?'Paket hari ini':'Paket baru'}</span></div><div class="bigtimer" id="ujTimer">${fmtW(Math.max(0,sisa))}</div></div>
 <div class="chips ujtabs">${S.bag.map((b,i)=>`<button data-b="${i}" aria-pressed="${i===S.b}">${b[0]}. ${b[1]} <span class="small">${terjawab(i)}/${b[2].length}</span></button>`).join('')}</div>
 <div class="ujsoal">${qs.map((q,i)=>kartu(q,i,S.jw[S.b][i],false)).join('')}</div>
 <div class="btns"><button class="ghost" id="ujPrev" ${S.b===0?'disabled':''}>Bagian sebelumnya</button>${S.b<S.bag.length-1?'<button id="ujNext">Bagian berikutnya</button>':''}<button class="${S.b<S.bag.length-1?'ghost':''}" id="ujKumpul">Kumpulkan</button></div><p class="small" id="ujKonf"></p>`;
 root.querySelector('.ujtabs').onclick=e=>{const b=e.target.closest('[data-b]');if(!b)return;S.b=+b.dataset.b;tampil();atas()};
 $('#ujPrev').onclick=()=>{S.b--;tampil();atas()};const n=$('#ujNext');if(n)n.onclick=()=>{S.b++;tampil();atas()};
 $('#ujKumpul').onclick=e=>{const kos=S.bag.reduce((a,b,i)=>a+b[2].length-terjawab(i),0),btn=e.currentTarget;if(kos&&!btn.dataset.y){btn.dataset.y=1;btn.textContent='Yakin kumpulkan?';$('#ujKonf').textContent=`Masih ada ${kos} soal belum dijawab. Ketuk sekali lagi untuk mengumpulkan.`;return}kumpulkan(false)};
 pasangInput()}
const atas=()=>window.scrollTo({top:Math.max(0,root.getBoundingClientRect().top+scrollY-90),behavior:'smooth'});
const HUR='ABCDE';
function kartu(q,i,j,review){const no=`<span class="ujno">${i+1}</span>`;let isi='';
 if(q.tipe==='pg')isi=`<div class="bsopt">${q.o.map((o,k)=>`<button class="opt ${review?(k===q.a?'ok':j===k?'no':''):(j===k?'sel':'')}" data-k="${k}" ${review?'disabled':''}><span class="hl">${HUR[k]}</span><span>${esc(o)}</span></button>`).join('')}</div>`;
 else if(q.tipe==='bs')isi=`<div class="ujbs">${[[true,'Benar'],[false,'Salah']].map(([v,n])=>`<button class="opt ${review?(v===q.benar?'ok':j===v?'no':''):(j===v?'sel':'')}" data-v="${v}" ${review?'disabled':''}>${n}</button>`).join('')}</div>`;
 else if(q.tipe==='jd')isi=`<ol class="ujkanan" type="A">${q.kanan.map(r=>`<li>${esc(r)}</li>`).join('')}</ol><div class="ujjd">${q.kiri.map((k,a)=>`<div><span>${esc(k)}</span><select data-a="${a}" ${review?'disabled':''}><option value="">Pilih…</option>${q.kanan.map((r,b)=>`<option value="${b}" ${j&&j[a]===b?'selected':''}>${HUR[b]}. ${esc(r.length>34?r.slice(0,32)+'…':r)}</option>`).join('')}</select>${review?`<span class="small ${j&&j[a]===q.kunci[a]?'benar':'salah'}">${j&&j[a]===q.kunci[a]?'Benar':'Kunci: '+HUR[q.kunci[a]]+'. '+esc(q.kanan[q.kunci[a]])}</span>`:''}</div>`).join('')}</div>`;
 else if(q.tipe==='is')isi=`<div class="ujis"><input inputmode="decimal" data-is value="${j==null?'':esc(j)}" placeholder="Jawaban" ${review?'disabled':''}><span>${esc(q.unit)}</span></div>${review?`<p class="${nilaiSoal(q,j)[0]?'benar':'salah'}">Kunci: ${f(q.ans,q.d)} ${esc(q.unit)}</p>`:''}`;
 else if(q.tipe==='es')isi=`<textarea data-es rows="5" placeholder="Tulis jawaban Anda…" ${review?'disabled':''}>${esc(j||'')}</textarea>${review?`<div class="ujkw">${q.kw.map(k=>`<span class="${j&&AH.cocok(j,k)?'hit':''}">${esc(k)}</span>`).join('')}</div><p><b>Jawaban model:</b> ${esc(q.a)}</p>`:'<p class="small">Dinilai dari kata kunci penting dalam jawaban.</p>'}`;
 const [sk,mx]=review?nilaiSoal(q,j):[0,0];
 return `<div class="card pad ujq" data-i="${i}"><div class="ujqh">${no}<p>${esc(q.q)}</p>${review?`<span class="tag ${sk>=mx?'kt0':sk>0?'kt1':'kt3'}">${f(sk,1)}/${mx}</span>`:''}</div>${isi}${review&&q.e?`<p class="small"><b>Pembahasan:</b> ${esc(q.e)}</p>`:''}${review?src(q.src):''}</div>`}
function pasangInput(){const qs=S.bag[S.b][2],jw=S.jw[S.b];const upd=()=>{const t=root.querySelector(`.ujtabs [data-b="${S.b}"] .small`);if(t)t.textContent=terjawab(S.b)+'/'+qs.length};
 root.querySelectorAll('.ujq').forEach(el=>{const i=+el.dataset.i,q=qs[i];
  el.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{jw[i]=+b.dataset.k;el.querySelectorAll('[data-k]').forEach(x=>x.classList.toggle('sel',x===b));upd()});
  el.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{jw[i]=b.dataset.v==='true';el.querySelectorAll('[data-v]').forEach(x=>x.classList.toggle('sel',x===b));upd()});
  el.querySelectorAll('select[data-a]').forEach(s=>s.onchange=()=>{const a=jw[i]?jw[i].slice():q.kiri.map(()=>null);a[+s.dataset.a]=s.value===''?null:+s.value;jw[i]=a;upd()});
  const is=el.querySelector('[data-is]');if(is)is.oninput=()=>{jw[i]=is.value;upd()};
  const es=el.querySelector('[data-es]');if(es)es.oninput=()=>{jw[i]=es.value;upd()}})}

function kumpulkan(habis){stop();if(!S||S.selesai)return;S.selesai=true;let dapat=0,maks=0;const per=[],perT={};
 S.bag.forEach(([kd,nm,qs],b)=>{let d=0,m=0;qs.forEach((q,i)=>{const [s,mx]=nilaiSoal(q,S.jw[b][i]),w=BOBOT[q.tipe]/(q.tipe==='jd'?1:q.tipe==='is'?2:q.tipe==='es'?4:1);d+=s*w;m+=mx*w;const t=q.tp||'Lainnya',x=perT[t]=perT[t]||{d:0,m:0};x.d+=s*w;x.m+=mx*w});per.push([kd,nm,d,m]);dapat+=d;maks+=m});
 const nilai=maks?Math.round(dapat/maks*100):0,detik=Math.round((Date.now()-S.t0)/1000);if(AH.tambahSoal)AH.tambahSoal(S.bag.reduce((a,b,i)=>a+terjawab(i),0));
 const rw=[{w:new Date().toISOString(),jenis:JENIS[S.jenis].n,mk:S.mk,nilai,paket:S.paket}].concat(riw()).slice(0,50);DB.set('ujian_riwayat',rw);
 if(S.jenis!=='MINI'&&DB.skor)DB.skor(S.jenis.toLowerCase(),S.mk,nilai,{detik,paket:S.paket});if(AH.markStudy)AH.markStudy();
 const lemah=Object.entries(perT).filter(([,x])=>x.m>0).map(([t,x])=>[t,Math.round(x.d/x.m*100)]).sort((a,b)=>a[1]-b[1]);
 root.innerHTML=`<div class="card pad ujres"><div><span class="klv">${habis?'Waktu habis':'Hasil'} · ${esc(JENIS[S.jenis].n)} · ${esc(S.mk)}</span><div class="res ${nilai>=70?'kc0':nilai>=55?'kc1':'kc2'}">${nilai}</div><p class="muted">Nilai dari 100 · waktu ${fmtW(detik)}</p></div>
 <div class="kkv">${per.map(([k,n,d,m])=>`<div><span>${k}. ${n}</span><b>${f(d,1)} / ${f(m,1)}</b></div>`).join('')}</div></div>
 ${lemah.length?`<div class="card pad" style="margin-top:14px"><h3>Per topik</h3><div class="ujtopik">${lemah.map(([t,p])=>`<div><span>${esc(t)}</span><div class="prog"><i style="width:${p}%"></i></div><b>${p}%</b></div>`).join('')}</div><p class="small">Ulangi materi pada topik dengan persentase terendah.</p></div>`:''}
 <div class="btns"><button id="ujUlang">Ulangi paket yang sama</button><button class="ghost" id="ujBaru">Paket baru</button><button class="ghost" id="ujMenu">Kembali</button></div>
 <h2 style="margin-top:24px">Pembahasan</h2>${S.bag.map(([kd,nm,qs],b)=>`<h3>${kd}. ${nm}</h3>${qs.map((q,i)=>kartu(q,i,S.jw[b][i],true)).join('')}`).join('')}`;
 const seed=S.seed;$('#ujUlang').onclick=()=>mulai(seed);$('#ujBaru').onclick=()=>{pilihan.paket='baru';mulai()};$('#ujMenu').onclick=menu;atas()}

AH.pages.ujian=()=>{if(!S||S.selesai)menu()};
menu();
};
