/* Hidup sehat: berat & tinggi ideal, kebutuhan energi dan program diet/bulking, menu harian,
   cek piring dari foto (isi piring dipilih pengguna, nilai gizi dihitung dari Daftar Bahan Makanan Penukar),
   dan catatan makan. Tanpa AI: foto tidak dianalisis otomatis. */
Object.assign(window.SUMBER=window.SUMBER||{},{
 sehatBBI:{g:'Hidup sehat',t:'Rumus berat badan ideal Kemenkes (Broca modifikasi): laki-laki (TB−100)−10%, perempuan (TB−100)−15%',u:'https://health.detik.com/berita-detikhealth/d-7481184/tabel-berat-badan-ideal-dari-kemenkes'},
 sehatTH:{g:'Hidup sehat',t:'MSD Manual: Height Potential, target tinggi anak dari tinggi orang tua (±8,5 cm)',u:'https://www.msdmanuals.com/medical-calculators/HeightPotential.htm'},
 sehatMSJ:{g:'Hidup sehat',t:'Mifflin MD dkk. A new predictive equation for resting energy expenditure in healthy individuals. Am J Clin Nutr 1990;51:241–247',u:'https://pubmed.ncbi.nlm.nih.gov/2305711/'},
 sehatNHLBI:{g:'Hidup sehat',t:'NHLBI: Clinical Guidelines on the Identification, Evaluation, and Treatment of Overweight and Obesity in Adults (defisit 500–1.000 kkal/hari)',u:'https://www.ncbi.nlm.nih.gov/books/NBK2003/'},
 sehatISSN:{g:'Hidup sehat',t:'ISSN Position Stand: protein and exercise (1,4–2,0 g/kg/hari). J Int Soc Sports Nutr 2017;14:20',u:'https://pubmed.ncbi.nlm.nih.gov/28642676/'},
 sehatDBMP:{g:'Hidup sehat',t:'Kemenkes: Pedoman Umum Gizi Seimbang, Daftar Bahan Makanan Penukar',u:'https://id.wikisource.org/wiki/Pedoman_Umum_Gizi_Seimbang/Bab_2/Pesan_1/Golongan_I'},
 sehatPiring:{g:'Hidup sehat',t:'Kemenkes RI: Isi Piringku, porsi sekali makan',u:'https://kemkes.go.id/id/kemenkes-pecahkan-rekor-dunia-isi-piringku'}
});

window.SEHAT=(function(){
/* Nilai 1 satuan penukar: [kkal, protein g, karbohidrat g, lemak g] */
const P={KH:[175,4,40,0],HR:[50,7,0,2],HS:[75,7,0,5],HT:[150,7,0,13],NB:[75,5,7,3],SB:[25,1,5,0],SA:[0,0,0,0],BU:[50,0,12,0],GU:[50,0,12,0],SS:[75,7,10,0],SR:[125,7,10,6],SU:[150,7,10,10],MY:[45,0,0,5]};
/* [id, nama, porsi, penukar, kelompok, tanda]  tanda: g=digoreng, m=minuman/tambahan gula, p=perkiraan olahan, o=olahan pabrik */
const M=[
 ['nasi','Nasi putih','1 centong (100 g)',{KH:1},'pokok'],
 ['nasim','Nasi merah','1 centong (100 g)',{KH:1},'pokok'],
 ['nasig','Nasi goreng','1 piring',{KH:2.5,HS:.5,MY:3},'pokok','gp'],
 ['mie','Mi instan','1 bungkus',{KH:2,MY:2},'pokok','op'],
 ['roti','Roti tawar','3 iris (70 g)',{KH:1},'pokok'],
 ['kentang','Kentang rebus','2 buah sedang (210 g)',{KH:1},'pokok'],
 ['ubi','Ubi atau singkong rebus','1 potong (125 g)',{KH:1},'pokok'],
 ['oat','Oatmeal','5½ sdm (45 g)',{KH:1},'pokok'],
 ['bubur','Bubur ayam','1 mangkuk',{KH:1,HR:1,MY:1},'pokok','p'],
 ['ayam','Ayam tanpa kulit (bakar, rebus, pepes)','1 potong sedang (40 g)',{HR:1},'lauk'],
 ['ayamg','Ayam goreng dengan kulit','1 potong sedang',{HT:1,MY:1},'lauk','g'],
 ['ikan','Ikan (bakar, kukus, pepes)','1 potong sedang (40 g)',{HR:1},'lauk'],
 ['ikang','Ikan goreng','1 potong sedang',{HR:1,MY:1},'lauk','g'],
 ['udang','Udang','5 ekor sedang',{HR:1},'lauk'],
 ['telur','Telur rebus','1 butir',{HS:1},'lauk'],
 ['telurg','Telur dadar atau ceplok','1 butir',{HS:1,MY:1},'lauk','g'],
 ['daging','Daging sapi (semur, rendang)','1 potong sedang (35 g)',{HS:1,MY:1},'lauk','p'],
 ['bakso','Bakso kuah','1 mangkuk (±6 butir)',{HS:1,KH:.5},'lauk','p'],
 ['sosis','Sosis atau nugget goreng','2 buah',{HT:1,KH:.5},'lauk','go'],
 ['tempe','Tempe bacem atau kukus','2 potong sedang (50 g)',{NB:1},'nabati'],
 ['tempeg','Tempe goreng','2 potong sedang',{NB:1,MY:1},'nabati','g'],
 ['tahu','Tahu kukus atau rebus','1 biji besar (100 g)',{NB:1},'nabati'],
 ['tahug','Tahu goreng','1 biji besar',{NB:1,MY:1},'nabati','g'],
 ['sayur','Sayur bening atau sop','1 mangkuk (100 g)',{SB:1},'sayur'],
 ['tumis','Tumis sayur (kangkung, buncis, wortel)','1 mangkuk',{SB:1,MY:1},'sayur'],
 ['lodeh','Sayur bersantan (lodeh, opor)','1 mangkuk',{SB:1,MY:2},'sayur','p'],
 ['lalap','Lalapan atau salad sayur segar','1 mangkuk',{SA:1},'sayur'],
 ['gado','Gado-gado atau pecel (tanpa lontong)','1 piring',{SB:2,NB:1,MY:2},'sayur','p'],
 ['pisang','Pisang','1 buah sedang',{BU:1},'buah'],
 ['pepaya','Pepaya','1 potong besar (110 g)',{BU:1},'buah'],
 ['apel','Apel','1 buah kecil',{BU:1},'buah'],
 ['jeruk','Jeruk','2 buah',{BU:1},'buah'],
 ['semangka','Semangka','1 potong besar',{BU:1},'buah'],
 ['susu','Susu full cream','1 gelas (200 ml)',{SU:1},'minum'],
 ['skim','Susu skim atau rendah lemak','1 gelas (200 ml)',{SS:1},'minum'],
 ['air','Air putih','1 gelas',{},'minum'],
 ['teh','Teh manis','1 gelas (2 sdm gula)',{GU:2},'minum','m'],
 ['kopi','Es kopi susu gula aren','1 gelas (±250 ml)',{SR:1,GU:3},'minum','mp'],
 ['boba','Minuman boba atau milk tea','1 gelas',{SR:1,GU:4,KH:.5},'minum','mp'],
 ['soda','Minuman bersoda manis','1 kaleng (330 ml)',{GU:3},'minum','mo'],
 ['gorengan','Gorengan (bakwan, pisang goreng, tahu isi)','1 buah',{KH:.5,MY:1.5},'camilan','gp'],
 ['keripik','Keripik','1 bungkus kecil (30 g)',{KH:.5,MY:2},'camilan','go']
];
const KEL={pokok:'Makanan pokok',lauk:'Lauk hewani',nabati:'Lauk nabati',sayur:'Sayur',buah:'Buah',minum:'Minuman',camilan:'Camilan'};
const gizi=(pen,n=1)=>{const g=[0,0,0,0];for(const k in pen)P[k].forEach((v,i)=>g[i]+=v*pen[k]*n);return g};
return {P,M,KEL,gizi};
})();

window.AH_SEHAT=function(){
const {$,esc}=AH;const root=$('#sehatRoot');if(!root)return;
const {M,KEL,gizi}=SEHAT;
const fx=(n,d=1)=>(+n).toFixed(d).replace('.',',').replace(/,0$/,'');
const num=v=>{const n=parseFloat(String(v).replace(',','.'));return isFinite(n)?n:null};
const sumber=ks=>`<p class="src">Sumber: ${ks.filter(k=>SUMBER[k]).map(k=>`<a href="${esc(SUMBER[k].u)}" target="_blank" rel="noopener">${esc(SUMBER[k].t)}</a>`).join('; ')}</p>`;
const prof=()=>DB.get('sehat_profil',{jk:'P',usia:21,bb:55,tb:158,akt:'1.375',tujuan:'tetap'});
const target=()=>DB.get('sehat_target',null);
let tab='ideal',piring={},foto=null,waktu='siang',menuSeed=0;
const flash=m=>{const el=root.querySelector('.kflash');if(el){el.textContent=m;el.hidden=false;clearTimeout(el._t);el._t=setTimeout(()=>el.hidden=true,2600)}};

function shell(){root.innerHTML=`<div class="chips" id="shTabs">${[['ideal','Berat & tinggi ideal'],['program','Kebutuhan & program'],['menu','Menu harian'],['piring','Cek piring (foto)'],['log','Catatan makan']].map(([k,n])=>`<button data-st="${k}" aria-pressed="${k===tab}">${n}</button>`).join('')}</div><p class="kflash" hidden></p><div id="shBody"></div>`;
 $('#shTabs').onclick=e=>{const b=e.target.closest('[data-st]');if(!b)return;tab=b.dataset.st;[...$('#shTabs').children].forEach(x=>x.setAttribute('aria-pressed',x===b));tampil()};tampil()}
const body=()=>$('#shBody');
function tampil(){({ideal,program,menu,piring:cekPiring,log})[tab]()}

/* ---------- BERAT & TINGGI IDEAL ---------- */
function ideal(){const p=prof();body().innerHTML=`<div class="g2">
 <div class="card pad"><h3>Berat badan ideal</h3><div class="row"><div><label for="iJK">Jenis kelamin</label><select id="iJK"><option value="P" ${p.jk==='P'?'selected':''}>Perempuan</option><option value="L" ${p.jk==='L'?'selected':''}>Laki-laki</option></select></div><div><label for="iTB">Tinggi (cm)</label><input id="iTB" type="number" inputmode="decimal" value="${p.tb}"></div><div><label for="iBB">Berat sekarang (kg)</label><input id="iBB" type="number" inputmode="decimal" value="${p.bb}"></div></div>
 <div class="res" id="iRes" style="margin-top:14px"></div><div id="iKet"></div>${sumber(['sehatBBI','kesObes'])}</div>
 <div class="card pad"><h3>Perkiraan tinggi dewasa anak</h3><p class="muted">Tinggi badan orang dewasa tidak bisa diubah lagi setelah lempeng pertumbuhan menutup. Kalkulator ini memperkirakan tinggi dewasa anak atau remaja dari tinggi kedua orang tua.</p>
 <div class="row"><div><label for="tAyah">Tinggi ayah (cm)</label><input id="tAyah" type="number" inputmode="decimal" value="168"></div><div><label for="tIbu">Tinggi ibu (cm)</label><input id="tIbu" type="number" inputmode="decimal" value="155"></div><div><label for="tJK">Anak</label><select id="tJK"><option value="L">Laki-laki</option><option value="P">Perempuan</option></select></div></div>
 <div class="res" id="tRes" style="margin-top:14px"></div><p class="small" id="tKet"></p>
 <ul class="klist small"><li>Tidur cukup, gizi seimbang dengan protein hewani, dan aktivitas fisik mendukung anak mencapai potensi tingginya.</li><li>Bila anak tumbuh jauh lebih lambat dari teman sebaya atau di bawah rentang perkiraan, periksakan ke dokter anak.</li></ul>${sumber(['sehatTH'])}</div></div>`;
 const hit=()=>{const jk=$('#iJK').value,tb=num($('#iTB').value),bb=num($('#iBB').value);if(!tb||tb<100){$('#iRes').textContent='–';$('#iKet').innerHTML='';return}
  const bbi=(tb-100)*(jk==='L'?.9:.85),m=tb/100,lo=18.5*m*m,hi=22.9*m*m;
  $('#iRes').textContent=fx(bbi)+' kg';
  let st='';if(bb){const imt=bb/(m*m),d=bb<lo?bb-lo:bb>hi?bb-hi:0;st=`<div><span>IMT sekarang</span><b>${fx(imt)}</b></div><div><span>Status</span><b class="kc${d<0?2:d>0?(imt>=25?2:1):0}">${d<0?'Kurang '+fx(-d)+' kg dari rentang normal':d>0?'Lebih '+fx(d)+' kg dari rentang normal':'Dalam rentang normal'}</b></div>`;
   DB.set('sehat_profil',Object.assign(prof(),{jk,tb,bb}))}
  $('#iKet').innerHTML=`<div class="kkv"><div><span>Rumus Kemenkes (Broca modifikasi)</span><b>${fx(bbi)} kg</b></div><div><span>Rentang sehat (IMT 18,5–22,9)</span><b>${fx(lo)}–${fx(hi)} kg</b></div>${st}</div><p class="small">Rumus Broca hanya perkiraan sederhana. Rentang IMT lebih tepat dipakai sebagai target karena memperhitungkan variasi bentuk tubuh.</p>`};
 const th=()=>{const a=num($('#tAyah').value),i=num($('#tIbu').value),l=$('#tJK').value==='L';if(!a||!i){$('#tRes').textContent='–';return}const t=l?(a+i+13)/2:(a+i-13)/2;$('#tRes').textContent=fx(t)+' cm';$('#tKet').textContent=`Kemungkinan rentang tinggi dewasa: ${fx(t-8.5)}–${fx(t+8.5)} cm. Rumus ini (Tanner) hanya memperkirakan; tinggi akhir juga dipengaruhi gizi, kesehatan, dan tidur.`};
 body().querySelectorAll('#iJK,#iTB,#iBB').forEach(e=>e.addEventListener('input',hit));body().querySelectorAll('#tAyah,#tIbu,#tJK').forEach(e=>e.addEventListener('input',th));$('#iJK').onchange=hit;$('#tJK').onchange=th;hit();th()}

/* ---------- KEBUTUHAN & PROGRAM ---------- */
const TUJUAN=[['turun1','Turun berat badan ringan',-250],['turun2','Turun berat badan sedang',-500],['turun3','Turun berat badan berat (cepat)',-750],['tetap','Pertahankan berat badan',0],['naik1','Bulking ringan',250],['naik2','Bulking sedang',500]];
const AKT=[['1.2','Jarang bergerak (duduk sepanjang hari)'],['1.375','Ringan: olahraga 1–3 hari per minggu'],['1.55','Sedang: olahraga 3–5 hari per minggu'],['1.725','Berat: olahraga 6–7 hari per minggu'],['1.9','Sangat berat: latihan berat dan kerja fisik']];
function hitungTarget(p){const bmr=10*p.bb+6.25*p.tb-5*p.usia+(p.jk==='L'?5:-161),tdee=bmr*(+p.akt),m=p.tb/100,imt=p.bb/(m*m);
 const tj=TUJUAN.find(t=>t[0]===p.tujuan)||TUJUAN[3];let d=tj[2],cat=[];
 if(p.tujuan==='turun3'&&imt>=25)d=-1000;
 const lantai=p.jk==='L'?1500:1200;let k=tdee+d;
 if(d<0&&k<lantai){k=lantai;cat.push(`Target dinaikkan ke batas aman minimal ${lantai} kkal per hari.`)}
 const bbP=imt>=25?22.9*m*m:p.bb,prot=Math.round(bbP*(d>0?1.8:(+p.akt>=1.55?(d<0?1.6:1.4):(d<0?1.2:1.0))));
 return {bmr,tdee,k:Math.round(k/10)*10,d:Math.round(k-tdee),imt,prot,cat,lantai}}
function program(){const p=prof();body().innerHTML=`<div class="g2"><div class="card pad"><h3>Data diri</h3>
 <div class="row"><div><label for="pJK">Jenis kelamin</label><select id="pJK"><option value="P" ${p.jk==='P'?'selected':''}>Perempuan</option><option value="L" ${p.jk==='L'?'selected':''}>Laki-laki</option></select></div><div><label for="pU">Usia (tahun)</label><input id="pU" type="number" inputmode="numeric" value="${p.usia}"></div></div>
 <div class="row"><div><label for="pBB">Berat (kg)</label><input id="pBB" type="number" inputmode="decimal" value="${p.bb}"></div><div><label for="pTB">Tinggi (cm)</label><input id="pTB" type="number" inputmode="decimal" value="${p.tb}"></div></div>
 <label for="pAkt">Aktivitas</label><select id="pAkt">${AKT.map(([v,n])=>`<option value="${v}" ${v===String(p.akt)?'selected':''}>${n}</option>`).join('')}</select>
 <label>Tujuan</label><div class="shtj">${TUJUAN.map(([v,n,d])=>`<label class="chk"><input type="radio" name="pTj" value="${v}" ${v===p.tujuan?'checked':''}> <span>${n}<small>${d<0?'defisit '+(v==='turun3'?'750–1.000':-d)+' kkal/hari':d>0?'surplus '+d+' kkal/hari':'kalori seimbang'}</small></span></label>`).join('')}</div>
 <label class="chk"><input type="checkbox" id="pHamil" ${p.hamil?'checked':''}> Sedang hamil atau menyusui</label></div>
 <div class="card pad"><h3>Target harian</h3><div id="pOut"></div>${sumber(['sehatMSJ','sehatNHLBI','sehatISSN'])}</div></div>`;
 const hit=()=>{const q={jk:$('#pJK').value,usia:num($('#pU').value),bb:num($('#pBB').value),tb:num($('#pTB').value),akt:$('#pAkt').value,tujuan:(body().querySelector('[name=pTj]:checked')||{}).value||'tetap',hamil:$('#pHamil').checked};
  if(!q.usia||!q.bb||!q.tb){$('#pOut').innerHTML='<p class="muted">Lengkapi data diri.</p>';return}
  const blok=[];const m=q.tb/100,imt=q.bb/(m*m);
  if(q.usia<18)blok.push('Program diet dan bulking di sini dirancang untuk dewasa. Untuk usia di bawah 18 tahun, kebutuhan gizi mengikuti masa pertumbuhan; konsultasikan dengan ahli gizi atau dokter.');
  if(q.hamil&&q.tujuan!=='tetap')blok.push('Saat hamil atau menyusui, jangan menjalankan defisit atau surplus kalori sendiri. Kebutuhan energi justru bertambah; konsultasikan dengan bidan, dokter, atau ahli gizi.');
  if(imt<18.5&&q.tujuan.startsWith('turun'))blok.push('IMT Anda sudah di bawah normal (kurang dari 18,5), sehingga program menurunkan berat badan tidak disarankan. Pilih Pertahankan atau Bulking, dan konsultasikan bila berat terus turun.');
  if(blok.length){$('#pOut').innerHTML=blok.map(b=>`<div class="note kbadn">${esc(b)}</div>`).join('');DB.set('sehat_profil',Object.assign(prof(),q));return}
  const r=hitungTarget(q),kg=r.d*7/7700;
  DB.set('sehat_profil',Object.assign(prof(),q));DB.set('sehat_target',{k:r.k,prot:r.prot,tujuan:q.tujuan,bb:q.bb,t:Date.now()});
  $('#pOut').innerHTML=`<div class="res">${r.k.toLocaleString('id-ID')} kkal</div><div class="kkv"><div><span>Energi basal (Mifflin–St Jeor)</span><b>${Math.round(r.bmr).toLocaleString('id-ID')} kkal</b></div><div><span>Kebutuhan untuk mempertahankan berat</span><b>${Math.round(r.tdee).toLocaleString('id-ID')} kkal</b></div><div><span>${r.d<0?'Defisit':'Surplus'} per hari</span><b>${Math.abs(r.d).toLocaleString('id-ID')} kkal</b></div><div><span>Perkiraan perubahan berat</span><b>${r.d?(r.d<0?'turun':'naik')+' ±'+fx(Math.abs(kg),2)+' kg/minggu':'tetap'}</b></div><div><span>Protein</span><b>${r.prot} g/hari</b></div></div>
  ${r.cat.map(c=>`<div class="note">${esc(c)}</div>`).join('')}
  ${q.tujuan==='turun3'?`<div class="note">Program berat sebaiknya dijalankan dengan pendampingan tenaga kesehatan, terutama bila ada penyakit kronis. Turun lebih dari 1 kg per minggu tidak disarankan.</div>`:''}
  <ul class="klist small"><li>${q.tujuan.startsWith('turun')?'Target turun yang aman sekitar 0,5–1 kg per minggu. Perkiraan memakai 7.700 kkal per kg; laju biasanya melambat seiring waktu.':q.tujuan.startsWith('naik')?'Bulking bertahap membantu yang bertambah lebih banyak otot daripada lemak, apalagi bila disertai latihan beban 3–4 kali per minggu.':'Pantau berat badan seminggu sekali pada waktu yang sama.'}</li><li>Protein dibagi rata ke 3–4 kali makan, sekitar 20–40 g sekali makan.</li><li>Evaluasi berat setiap 2 minggu, lalu sesuaikan target.</li></ul>
  <div class="btns"><button id="pMenu">Lihat menu harian</button></div>`;
  $('#pMenu').onclick=()=>{tab='menu';[...$('#shTabs').children].forEach(x=>x.setAttribute('aria-pressed',x.dataset.st==='menu'));tampil()}};
 body().querySelectorAll('input,select').forEach(e=>{e.addEventListener('input',hit);e.addEventListener('change',hit)});hit()}

/* ---------- MENU HARIAN ---------- */
const CONTOH={KH:[['Nasi putih',100,'g'],['Nasi merah',100,'g'],['Kentang rebus',210,'g'],['Roti gandum',70,'g'],['Ubi rebus',135,'g']],KHpagi:[['Oatmeal',45,'g'],['Roti gandum',70,'g'],['Nasi putih',100,'g']],
 HR:['ayam tanpa kulit 1 potong sedang (40 g)','ikan 1 potong sedang (40 g)','udang 5 ekor sedang','ikan kembung 1/3 ekor sedang'],HS:['telur 1 butir','daging sapi 1 potong sedang (35 g)','telur 1 butir'],
 NB:['tempe 2 potong sedang (50 g)','tahu 1 biji besar (100 g)','tempe 2 potong sedang (50 g)'],SB:['sayur bening bayam 1 mangkuk','sop sayur 1 mangkuk','tumis buncis wortel 1 mangkuk','capcay 1 mangkuk','sayur asem 1 mangkuk'],
 BU:['pisang 1 buah sedang','pepaya 1 potong besar','jeruk 2 buah','apel 1 buah kecil','semangka 1 potong besar','melon 1 potong besar']};
function rencana(T,tj,prot){const diet=tj.startsWith('turun'),bulk=tj.startsWith('naik');
 const kecil=T<1600,n={SB:3,BU:kecil?2:3,NB:kecil?2:3,HR:diet?3:1,HS:diet?0:2,SU:bulk?1:0,SS:0,MY:Math.max(3,Math.min(8,Math.round(T/400)))};
 const pTot=()=>gizi(n)[1];
 const ulang=()=>{const tetap=gizi(n)[0]-(n.KH||0)*175;n.KH=Math.max(2,Math.round((T-tetap)/175*2)/2)};ulang();
 for(let i=0;i<6&&pTot()<prot*0.95;i++){n.HR+=1;ulang();if(n.KH<3){n.HR-=1;ulang();break}}
 return n}
function menu(){const t=target();if(!t){body().innerHTML=`<div class="card pad"><h3>Atur target dulu</h3><p class="muted">Menu disusun dari target kalori dan protein Anda.</p><div class="btns"><button id="mKe">Isi Kebutuhan & program</button></div></div>`;$('#mKe').onclick=()=>{tab='program';shell()};return}
 const n=rencana(t.k,t.tujuan,t.prot),g=gizi(n),r=(a)=>a[(menuSeed+a.length*7)%a.length],pick=(a,i)=>a[(menuSeed+i)%a.length];
 const kh=[Math.max(1,Math.round(n.KH*.25*2)/2),0,0,n.KH>=4?.5:0];kh[1]=Math.round((n.KH-kh[0]-kh[3])*.55*2)/2;kh[2]=Math.max(0,n.KH-kh[0]-kh[1]-kh[3]);
 const lauk=k=>{const out=[[],[],[]],urut=[1,2,0];let i=0;for(let x=0;x<n.HS;x++)out[urut[i++%3]].push(pick(CONTOH.HS,x));for(let x=0;x<n.HR;x++)out[urut[i++%3]].push(pick(CONTOH.HR,x+k+menuSeed));return out};
 const L=lauk(1),my=[Math.floor(n.MY/3),Math.ceil(n.MY/3),n.MY-Math.floor(n.MY/3)-Math.ceil(n.MY/3)];
 const porsi=(c,x)=>{if(!x)return null;const [nm,g0,s]=c;return `${nm} ${Math.round(g0*x)} ${s}${nm.startsWith('Nasi')?` (${fx(x)} centong)`:''}`};
 const masak=t.tujuan.startsWith('turun')?'rebus, kukus, bakar, atau pepes':'tumis atau panggang dengan sedikit minyak';
 const W=[['Sarapan',[porsi(pick(CONTOH.KHpagi,0),kh[0]),...L[0],n.NB>=3?pick(CONTOH.NB,0):null,pick(CONTOH.SB,0)],my[0]],
  ['Selingan pagi',[n.BU>=3?pick(CONTOH.BU,1):null,n.SU?'susu 1 gelas (200 ml)':null],0],
  ['Makan siang',[porsi(pick(CONTOH.KH,menuSeed),kh[1]),...L[1],pick(CONTOH.NB,1),pick(CONTOH.SB,1),pick(CONTOH.BU,2)],my[1]],
  ['Selingan sore',[kh[3]?porsi(['Ubi rebus',135,'g'],kh[3]):null,pick(CONTOH.BU,3)],0],
  ['Makan malam',[porsi(pick(CONTOH.KH,menuSeed+2),kh[2]),...L[2],pick(CONTOH.NB,2),pick(CONTOH.SB,2)],my[2]]];
 body().innerHTML=`<div class="card pad"><div class="lokmaphead"><div><h3 style="margin:0">Menu untuk ${t.k.toLocaleString('id-ID')} kkal</h3><p class="small" style="margin:4px 0 0">${esc((TUJUAN.find(x=>x[0]===t.tujuan)||[])[1]||'')} · hasil susunan: ±${Math.round(g[0]).toLocaleString('id-ID')} kkal, protein ±${Math.round(g[1])} g (target ${t.prot} g)</p></div><button class="ghost sm" id="mAcak">Acak menu lain</button></div>
 <div class="shmenu">${W.map(([w,it,mm])=>`<div><h4>${w}</h4><ul>${it.filter(Boolean).map(x=>`<li>${esc(x[0].toUpperCase()+x.slice(1))}</li>`).join('')}${mm?`<li class="small">Minyak untuk memasak ±${mm} sdt</li>`:''}</ul></div>`).join('')}</div>
 <div class="kkv"><div><span>Makanan pokok</span><b>${fx(n.KH)} penukar</b></div><div><span>Lauk hewani</span><b>${n.HR+n.HS} penukar</b></div><div><span>Lauk nabati</span><b>${n.NB} penukar</b></div><div><span>Sayur</span><b>${n.SB} mangkuk</b></div><div><span>Buah</span><b>${n.BU} porsi</b></div>${n.SU?'<div><span>Susu</span><b>1 gelas</b></div>':''}<div><span>Minyak</span><b>${n.MY} sdt</b></div></div>
 <ul class="klist small"><li>Cara masak yang disarankan: ${masak}.</li><li>Ikuti Isi Piringku: setengah piring sayur dan buah, setengah lagi makanan pokok dan lauk.</li><li>Batasi gula 4 sdm, garam 1 sdt, dan minyak 5 sdm per hari. Minum air putih yang cukup.</li><li>Lauk boleh ditukar dalam golongan yang sama, misalnya ayam dengan ikan, atau tempe dengan tahu.</li></ul>${sumber(['sehatDBMP','sehatPiring'])}</div>`;
 $('#mAcak').onclick=()=>{menuSeed++;menu()}}

/* ---------- CEK PIRING (FOTO) ---------- */
function nilaiPiring(items,w){const t=target(),pen={};let goreng=0,manis=0,olahan=0;
 items.forEach(([id,q])=>{const m=M.find(x=>x[0]===id);if(!m)return;for(const k in m[3])pen[k]=(pen[k]||0)+m[3][k]*q;const f=m[5]||'';if(f.includes('g'))goreng+=q;if(f.includes('m'))manis+=q;if(f.includes('o'))olahan+=q});
 const g=gizi(pen),frac={sarapan:.25,siang:.3,malam:.25,camilan:.1}[w],T=t?t.k*frac:null,Pt=t?t.prot*(w==='camilan'?.1:.3):null;
 const ada=k=>M.some(m=>items.find(i=>i[0]===m[0])&&m[4]===k),sayur=ada('sayur'),lauk=ada('lauk')||ada('nabati'),pokok=ada('pokok'),buah=ada('buah');
 const sehat=[];const kurang=[];
 if(w!=='camilan'){sayur?sehat.push('Ada sayur.'):kurang.push('Belum ada sayur; Isi Piringku menganjurkan sepertiga piring sayur.');lauk?sehat.push('Ada lauk sumber protein.'):kurang.push('Belum ada lauk sumber protein.')}
 if(pen.MY>2)kurang.push(`Minyak cukup banyak (±${fx(pen.MY)} sdt); pilih yang direbus, dikukus, atau dibakar.`);else if(goreng===0)sehat.push('Tidak ada makanan yang digoreng.');
 if(manis)kurang.push(`Ada minuman atau makanan bergula tambahan (±${fx((pen.GU||0)*13,0)} g gula, batas harian 4 sdm ≈ 50 g).`);
 if(olahan)kurang.push('Ada makanan olahan pabrik; batasi karena tinggi garam dan lemak.');
 if(buah)sehat.push('Ada buah.');
 const sk=(c,p)=>{const v=c.filter(Boolean).length,n=c.length;return v>=n-0?['Cocok',0]:v>=n-1?['Cukup, bisa diperbaiki',1]:['Kurang cocok',2]};
 const diet=T?sk([g[0]<=T*1.1,g[1]>=Pt*.8,w==='camilan'||sayur,(pen.MY||0)<=2,!manis]):null,bulk=T?sk([g[0]>=T*.9,g[1]>=Pt,w==='camilan'||pokok,w==='camilan'||sayur,(pen.MY||0)<=3&&manis<=1]):null;
 const umum=(w==='camilan'||(sayur&&lauk))&&(pen.MY||0)<=2&&!manis&&!olahan?['Sehat dan seimbang',0]:kurang.length<=2?['Cukup sehat',1]:['Kurang sehat',2];
 return {g,pen,T,Pt,diet,bulk,umum,sehat,kurang,sayur,lauk,pokok}}
function cekPiring(){const t=target();
 body().innerHTML=`<div class="g2"><div class="card pad"><h3>1. Foto makanan</h3><p class="muted">Foto disimpan sebagai gambar kecil di catatan Anda saja. Penilaian tidak dibaca dari foto; pilih isi piring di langkah 2.</p>
 <label class="shfoto" for="fFoto">${foto?`<img src="${foto}" alt="Foto makanan">`:'<span>Ketuk untuk memotret atau memilih foto</span>'}</label><input id="fFoto" type="file" accept="image/*" capture="environment" hidden>
 ${foto?'<div class="btns"><button class="ghost sm" id="fHapus">Hapus foto</button></div>':''}
 <label for="fW">Waktu makan</label><select id="fW">${[['sarapan','Sarapan'],['siang','Makan siang'],['malam','Makan malam'],['camilan','Camilan']].map(([v,n])=>`<option value="${v}" ${v===waktu?'selected':''}>${n}</option>`).join('')}</select>
 ${t?`<p class="small">Target Anda: ${t.k.toLocaleString('id-ID')} kkal per hari, protein ${t.prot} g.</p>`:`<p class="small">Belum ada target. <a href="#sehat" id="fKe">Atur di Kebutuhan & program</a> agar penilaian diet dan bulking lebih tepat.</p>`}</div>
 <div class="card pad"><h3>2. Apa saja isi piringnya?</h3><input id="fCari" type="search" placeholder="Cari makanan…" style="margin-bottom:8px"><div class="shpil" id="fList"></div></div></div>
 <div id="fHasil"></div>`;
 const daftar=()=>{const q=($('#fCari').value||'').toLowerCase();let h='';for(const k in KEL){const it=M.filter(m=>m[4]===k&&(!q||m[1].toLowerCase().includes(q)));if(!it.length)continue;h+=`<h4>${KEL[k]}</h4>`+it.map(m=>{const n=piring[m[0]]||0,gz=gizi(m[3]);return `<div class="shit ${n?'on':''}"><div><b>${esc(m[1])}</b><span class="small">${esc(m[2])} · ${Math.round(gz[0])} kkal${(m[5]||'').includes('p')?' (perkiraan)':''}</span></div><div class="shq"><button class="sm ghost" data-m="${m[0]}" aria-label="Kurangi">−</button><span>${fx(n)}</span><button class="sm ghost" data-p="${m[0]}" aria-label="Tambah">+</button></div></div>`}).join('')}$('#fList').innerHTML=h||'<p class="muted">Tidak ditemukan.</p>'};
 const hasil=()=>{const items=Object.entries(piring).filter(([,q])=>q>0);if(!items.length){$('#fHasil').innerHTML='';return}
  const r=nilaiPiring(items,waktu);const kartu=(j,v)=>v?`<div class="shv kt${v[1]}"><span>${j}</span><b>${v[0]}</b></div>`:'';
  $('#fHasil').innerHTML=`<div class="card pad" style="margin-top:18px"><h3>3. Hasil penilaian</h3><div class="shvs">${kartu('Kesehatan piring',r.umum)}${kartu('Untuk program diet',r.diet)}${kartu('Untuk bulking',r.bulk)}</div>
  <div class="kkv"><div><span>Energi</span><b>${Math.round(r.g[0])} kkal${r.T?` (target sekali makan ±${Math.round(r.T)})`:''}</b></div><div><span>Protein</span><b>${Math.round(r.g[1])} g${r.Pt?` (target ±${Math.round(r.Pt)})`:''}</b></div><div><span>Karbohidrat</span><b>${Math.round(r.g[2])} g</b></div><div><span>Lemak</span><b>${Math.round(r.g[3])} g</b></div></div>
  ${r.sehat.length?`<h4>Sudah baik</h4><ul class="klist">${r.sehat.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}${r.kurang.length?`<h4>Bisa diperbaiki</h4><ul class="klist">${r.kurang.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}
  ${r.T?`<p class="small">${r.g[0]>r.T*1.1?'Untuk diet, porsi ini melebihi target sekali makan; kurangi makanan pokok atau minyak.':r.g[0]<r.T*.9?'Untuk bulking, porsi ini masih di bawah target; tambah makanan pokok dan lauk.':'Energi sesuai target sekali makan.'}</p>`:''}
  <p class="small">Nilai gizi dihitung dari Daftar Bahan Makanan Penukar; makanan olahan bertanda perkiraan. Hasil sebenarnya bisa berbeda tergantung resep dan porsi.</p>${sumber(['sehatDBMP','sehatPiring'])}
  <div class="btns"><button id="fSimpan">Simpan ke catatan makan</button><button class="ghost" id="fReset">Kosongkan piring</button></div></div>`;
  $('#fSimpan').onclick=()=>{const log=[{w:new Date().toISOString(),wk:waktu,it:items,k:Math.round(r.g[0]),p:Math.round(r.g[1]),f:foto,v:r.umum[0]}].concat(DB.get('makan_log',[])).slice(0,60).map((x,i)=>i<20?x:Object.assign({},x,{f:null}));DB.set('makan_log',log);piring={};foto=null;flash('Tersimpan di Catatan makan.');cekPiring()};
  $('#fReset').onclick=()=>{piring={};daftar();hasil()}};
 $('#fList').onclick=e=>{const b=e.target.closest('[data-p],[data-m]');if(!b)return;const id=b.dataset.p||b.dataset.m;piring[id]=Math.max(0,(piring[id]||0)+(b.dataset.p?(piring[id]?.5:1):-.5));if(!piring[id])delete piring[id];daftar();hasil()};
 $('#fCari').oninput=daftar;$('#fW').onchange=e=>{waktu=e.target.value;hasil()};
 const ke=$('#fKe');if(ke)ke.onclick=e=>{e.preventDefault();tab='program';shell()};
 $('#fFoto').onchange=e=>{const f=e.target.files&&e.target.files[0];if(!f)return;const img=new Image(),u=URL.createObjectURL(f);img.onload=()=>{const s=Math.min(1,320/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=Math.round(img.width*s);c.height=Math.round(img.height*s);c.getContext('2d').drawImage(img,0,0,c.width,c.height);foto=c.toDataURL('image/jpeg',.7);URL.revokeObjectURL(u);cekPiring()};img.onerror=()=>flash('Foto tidak bisa dibaca.');img.src=u};
 const fh=$('#fHapus');if(fh)fh.onclick=()=>{foto=null;cekPiring()};
 daftar();hasil()}

/* ---------- CATATAN MAKAN ---------- */
function log(){const a=DB.get('makan_log',[]),t=target(),hariIni=new Date().toDateString(),hari=a.filter(x=>new Date(x.w).toDateString()===hariIni),k=hari.reduce((s,x)=>s+x.k,0),p=hari.reduce((s,x)=>s+x.p,0);
 const W={sarapan:'Sarapan',siang:'Makan siang',malam:'Makan malam',camilan:'Camilan'};
 body().innerHTML=`<div class="card pad"><h3>Hari ini</h3><div class="shbar"><div><span>Energi</span><b>${k.toLocaleString('id-ID')}${t?' / '+t.k.toLocaleString('id-ID'):''} kkal</b>${t?`<div class="prog"><i style="width:${Math.min(100,k/t.k*100)}%"></i></div>`:''}</div><div><span>Protein</span><b>${p}${t?' / '+t.prot:''} g</b>${t?`<div class="prog"><i style="width:${Math.min(100,p/t.prot*100)}%"></i></div>`:''}</div></div>
 ${a.length?`<div class="shlog">${a.map((x,i)=>`<div>${x.f?`<img src="${x.f}" alt="">`:'<span class="shnoimg"></span>'}<div><b>${W[x.wk]||''}</b> <span class="small">${new Date(x.w).toLocaleString('id-ID',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}</span><div class="small">${esc(x.it.map(([id,q])=>{const m=M.find(y=>y[0]===id);return m?fx(q)+'× '+m[1]:''}).filter(Boolean).join(', '))}</div><div class="small">${x.k} kkal · protein ${x.p} g · ${esc(x.v||'')}</div></div><button class="sm ghost" data-d="${i}" aria-label="Hapus">Hapus</button></div>`).join('')}</div>`:'<p class="muted">Belum ada catatan. Gunakan Cek piring lalu simpan.</p>'}</div>`;
 body().querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{const a2=DB.get('makan_log',[]).slice();a2.splice(+b.dataset.d,1);DB.set('makan_log',a2);log()})}

AH.pages.sehat=()=>{if(!root.querySelector('#shTabs'))shell()};
shell();
};
