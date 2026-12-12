/* Checklist praktik kampus: pelajari, hafalan, urutkan, kuis, dan penilaian (observer atau diri sendiri) dengan cetak. */
window.AH_CEKLIS=function(){
const {$,esc}=AH;const root=$('#ckRoot');if(!root||!window.CEKLIS)return;
const C=CEKLIS,cari=id=>C.find(c=>c.id===id);
const acak=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const f1=n=>(Math.round(n*10)/10).toLocaleString('id-ID');
const semua=c=>c.fase.flatMap(f=>f.it.map(i=>Object.assign({fk:f.k,fn:f.n},i)));
const riw=()=>DB.get('ceklis_riwayat',[]);
let S={v:'menu'};const ke=(v,x)=>{S=Object.assign({v},x||{});tampil();window.scrollTo({top:Math.max(0,root.getBoundingClientRect().top+scrollY-90),behavior:'smooth'})};
const kepala=(c,judul)=>`<div class="ckhead"><button class="ghost sm" data-menu>← Semua checklist</button><div><span class="eyebrow">${esc(judul)}</span><h2>${esc(c.n)}</h2></div></div>`;
const GB=window.GAMBAR_CK,ilu=i=>GB?GB.svg(i):'',thumb=i=>GB?`<span class="ckth" aria-hidden="true">${GB.svg(i)}</span>`:'';
const SAMPUL={'pre-induksi':['ttv','nadi'],'periksa-pre':['mallampati',2],statics:['laringoskop'],mesin:['flush']};
const MODE=[['peraga','Peragakan'],['tebak','Tebak gambar'],['pelajari','Pelajari'],['hafal','Hafalan'],['urut','Urutkan'],['kuis','Kuis'],['nilai','Penilaian']];
const modeBar=(c,aktif)=>`<div class="chips ckmode">${MODE.map(([m,n])=>`<button data-mode="${m}" data-c="${c.id}" aria-pressed="${m===aktif}">${n}</button>`).join('')}<button class="ckosce" data-osce="${c.id}">Simulasi OSCE →</button></div>`;

function tampil(){({menu,peraga,tebak,pelajari,hafal,urut,kuis,nilai,hasil})[S.v]();
 root.querySelectorAll('[data-menu]').forEach(b=>b.onclick=()=>ke('menu'));
 root.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>ke(b.dataset.mode,{c:b.dataset.c}));pasangOsce()}
function pasangOsce(){root.querySelectorAll('[data-osce]').forEach(b=>b.onclick=()=>pilihOsce(b.dataset.osce))}
function pilihOsce(id){const c=cari(id),o=(window.OSCE_KAMPUS||[]).find(x=>x.ck===id);if(!o||!AH.osceBuka){location.hash='#osce';return}
 root.innerHTML=kepala(c,'Simulasi OSCE')+modeBar(c,'')+`<div class="g2"><div class="card pad"><h3>Ujian virtual</h3><p class="muted">Latihan sendiri: baca soal kasus 1 menit, bel masuk, pilih langkah berikutnya satu per satu dalam ${o.w} menit, lalu jawab pertanyaan penguji. Nilai memakai bobot kampus.</p><div class="btns"><button id="ckOv">Mulai ujian virtual</button></div></div><div class="card pad"><h3>Dinilai penguji</h3><p class="muted">Berlatih berpasangan: teman menjadi penguji dengan timer ${o.w} menit, bel, checklist berbobot, ${o.kr.length} kesalahan kritis, penilaian global, naskah pasien, dan pertanyaan penguji.</p><div class="btns"><button id="ckOc">Buka lembar penguji</button></div></div></div><p class="small">Soal kasus diacak dari ${o.kasus.length} variasi setiap kali mulai.</p>`;
 tampilEv();pasangOsce();$('#ckOv').onclick=()=>AH.osceBuka(id,'virtual');$('#ckOc').onclick=()=>AH.osceBuka(id,'nilai')}

/* ---------- MENU ---------- */
function menu(){const r=riw();
 root.innerHTML=`<div class="kwarn"><div>Disusun dari <b>format penilaian praktik Prodi Keperawatan Anestesiologi SV UNS</b>. Nilai tiap butir 0, 1, atau 2; nilai akhir = jumlah (bobot × nilai) ÷ 2. Mulai dari <b>Peragakan</b>: setiap langkah ditampilkan dengan gambar. Lalu uji diri dengan <b>Tebak gambar</b>, dan gunakan <b>Penilaian</b> saat berlatih berpasangan: satu memperagakan, satu menjadi observer.</div></div>
 <div class="ckgrid">${C.map(c=>{const n=semua(c).length,best=r.filter(x=>x.id===c.id).reduce((a,x)=>Math.max(a,x.nilai),-1);const sp=SAMPUL[c.id];return `<div class="card pad ckcard"><button class="ckcover" data-mode="peraga" data-c="${c.id}" aria-label="Peragakan ${esc(c.n)}">${GB&&sp?GB.G[sp[0]](sp[1]):''}</button><h3>${esc(c.n)}</h3><p class="small">${esc(c.sub)} · ${n} butir</p><p class="muted">${esc(c.ringkas)}</p>${best>=0?`<p class="small">Nilai terbaik: <b class="${best>=75?'kc0':best>=60?'kc1':'kc2'}">${f1(best)}</b></p>`:''}<div class="btns">${MODE.map(([m,nm])=>`<button class="${m==='peraga'?'':'ghost '}sm" data-mode="${m}" data-c="${c.id}">${nm}</button>`).join('')}<button class="ghost sm ckosce" data-osce="${c.id}">Simulasi OSCE →</button></div></div>`}).join('')}</div>
 <div class="card pad" style="margin-top:18px"><h3>Riwayat penilaian</h3>${r.length?`<div class="scroll"><table><thead><tr><th>Tanggal</th><th>Checklist</th><th>Mahasiswa</th><th>Observer</th><th>Nilai</th></tr></thead><tbody>${r.slice(0,20).map(x=>`<tr><td>${new Date(x.w).toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric'})}</td><td>${esc((cari(x.id)||{}).n||x.id)}</td><td>${esc(x.nama||'-')}</td><td>${esc(x.obs||'-')}</td><td class="n"><b>${f1(x.nilai)}</b></td></tr>`).join('')}</tbody></table></div>`:'<p class="muted">Belum ada. Nilai tersimpan setelah penilaian disimpan.</p>'}</div>`}

/* ---------- PERAGAKAN (bergambar) ---------- */
function peraga(){const c=cari(S.c),L=semua(c),N=L.length;if(S.k==null)S.k=0;const k=Math.max(0,Math.min(N-1,S.k)),i=L[k],f=GB?GB.fungsi(i):'',fase=c.fase.find(x=>x.k===i.fk);
 const noFase=fase.it.indexOf(fase.it.find(x=>x.t===i.t&&x.g===i.g))+1;
 root.innerHTML=kepala(c,'Peragakan langkah')+modeBar(c,'peraga')+
 `<div class="chips ckfasechip">${c.fase.map(x=>{const a=L.findIndex(y=>y.fk===x.k);return `<button data-lompat="${a}" aria-pressed="${x.k===i.fk}">${x.k}. ${esc(x.n)}</button>`}).join('')}</div>
 <div class="card ckperaga"><div class="ckilu">${ilu(i)}</div><div class="ckinfo">
 <p class="small ckpos">Langkah ${k+1} dari ${N} · Fase ${i.fk}, butir ${noFase}${i.g?' · '+esc(i.g):''}</p>
 <div class="prog"><i style="width:${Math.round((k+1)/N*100)}%"></i></div>
 <h3 class="ckstep">${esc(i.t)}</h3>
 <p class="small">Bobot <b class="ckb${i.b>=4?' berat':''}">${i.b}</b>${i.b>=4?' · butir penting, jangan terlewat':''}</p>
 ${f?`<div class="note ckfungsi"><b>Yang perlu dijelaskan:</b> ${esc(f)}</div>`:''}
 <div class="btns cknav"><button class="ghost" id="ckPrev" ${k===0?'disabled':''}>← Sebelumnya</button><button id="ckNextS">${k<N-1?'Berikutnya →':'Selesai, tebak gambar'}</button></div>
 <p class="small muted cktip">Tip: ucapkan langkah ini dengan suara keras sambil memperagakan. Di laptop bisa pakai tombol panah kiri/kanan.</p>
 </div></div>
 <div class="ckstrip" role="list">${L.map((x,j)=>`<button role="listitem" class="${j===k?'on':''}${j<k?' lewat':''}" data-lompat="${j}" title="${esc(x.t)}" aria-label="Langkah ${j+1}">${j+1}</button>`).join('')}</div>`;
 const pindah=j=>{S.k=j;peraga();tampilEv();const st=root.querySelector('.ckstrip .on');if(st&&st.scrollIntoView)st.scrollIntoView({block:'nearest',inline:'center'})};
 root.querySelectorAll('[data-lompat]').forEach(b=>b.onclick=()=>pindah(+b.dataset.lompat));
 $('#ckPrev').onclick=()=>pindah(k-1);
 $('#ckNextS').onclick=()=>{if(k<N-1)pindah(k+1);else{if(AH.markStudy)AH.markStudy();ke('tebak',{c:c.id})}};
 if(k===N-1&&AH.markStudy)AH.markStudy()}
document.addEventListener('keydown',e=>{if(S.v!=='peraga'||/INPUT|TEXTAREA|SELECT/.test((e.target||{}).tagName||''))return;const sec=root.closest('section');if(sec&&sec.hidden)return;
 if(e.key==='ArrowRight'){const b=$('#ckNextS');if(b&&S.k<semua(cari(S.c)).length-1)b.click()}else if(e.key==='ArrowLeft'){const b=$('#ckPrev');if(b&&!b.disabled)b.click()}});

/* ---------- TEBAK DARI GAMBAR ---------- */
function soalTebak(c){const L=semua(c),kunci=i=>{const g=GB.pilih(i);return g.k+'|'+(g.p??'')};
 return acak(L).slice(0,10).map(i=>{const kk=kunci(i),lain=acak(L.filter(x=>kunci(x)!==kk&&x.t!==i.t));const pil=[],dipakai=new Set();for(const x of lain){const q=kunci(x);if(!dipakai.has(q)){dipakai.add(q);pil.push(x)}if(pil.length===2)break}
  const o=acak([i,...pil]);return {i,o,a:o.indexOf(i)}})}
function tebak(){const c=cari(S.c);if(!GB){root.innerHTML=kepala(c,'Tebak gambar')+'<p class="muted">Gambar belum termuat.</p>';return}
 if(!S.t){S.t=soalTebak(c);S.i=0;S.b=0;S.j=null}
 if(S.i>=S.t.length){const pr=Math.round(S.b/S.t.length*100);
  root.innerHTML=kepala(c,'Tebak gambar')+modeBar(c,'tebak')+`<div class="card pad"><h3>Selesai</h3><div class="res ${pr>=80?'kc0':pr>=60?'kc1':'kc2'}">${S.b}/${S.t.length}</div><p class="muted">${pr>=80?'Bagus, gambaran langkahnya sudah melekat.':'Ulangi mode Peragakan untuk langkah yang tertukar, lalu coba lagi.'}</p><div class="btns"><button id="ckLagi">Main lagi</button><button class="ghost" data-mode="peraga" data-c="${c.id}">Peragakan lagi</button></div></div>`;
  $('#ckLagi').onclick=()=>{S.t=null;tebak();tampilEv()};if(AH.markStudy)AH.markStudy();return}
 const q=S.t[S.i];
 root.innerHTML=kepala(c,'Tebak gambar')+modeBar(c,'tebak')+`<div class="card ckperaga"><div class="ckilu">${ilu(q.i)}</div><div class="ckinfo"><p class="small">Gambar ${S.i+1} dari ${S.t.length} · benar ${S.b}</p><div class="prog"><i style="width:${Math.round(S.i/S.t.length*100)}%"></i></div><h3 class="ckstep" style="font-size:1.05rem">Langkah apa yang digambarkan?</h3>
 <div class="bsopt">${q.o.map((o,k)=>`<button class="opt ${S.j!=null?(k===q.a?'ok':k===S.j?'no':''):''}" data-k="${k}" ${S.j!=null?'disabled':''}><span class="hl">${'ABC'[k]}</span><span>${esc(o.t)}</span></button>`).join('')}</div>
 ${S.j!=null?`<p class="small"><b>${S.j===q.a?'Benar.':'Belum tepat.'}</b> Langkah ini ada di fase ${q.i.fk} (${esc(q.i.fn)})${q.i.g?', kelompok '+esc(q.i.g):''}, bobot ${q.i.b}.</p><div class="btns"><button id="ckNext">${S.i<S.t.length-1?'Gambar berikutnya':'Lihat hasil'}</button></div>`:''}</div></div>`;
 root.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{S.j=+b.dataset.k;if(S.j===q.a)S.b++;if(AH.tambahSoal)AH.tambahSoal(1);tebak();tampilEv()});
 const n=$('#ckNext');if(n)n.onclick=()=>{S.i++;S.j=null;tebak();tampilEv()}}

/* ---------- PELAJARI ---------- */
function pelajari(){const c=cari(S.c);
 root.innerHTML=kepala(c,'Pelajari')+modeBar(c,'pelajari')+(c.catatan?`<div class="note">${esc(c.catatan)}</div>`:'')+
 `<div class="ckpoin">${c.poin.map(([j,t])=>`<div class="card pad"><b>${esc(j)}</b><p>${esc(t)}</p></div>`).join('')}</div>`+
 c.fase.map(f=>{let g0=null;const tot=f.it.reduce((a,i)=>a+i.b,0);return `<div class="card pad ckfase"><div class="ckfh"><h3><span class="ckk">${f.k}</span>${esc(f.n)}</h3><span class="small">${f.it.length} butir · bobot ${tot}</span></div><ol class="cklist">${f.it.map(i=>{const g=i.g&&i.g!==g0?`</ol><h4>${esc(i.g)}</h4><ol class="cklist">`:'';g0=i.g;return g+`<li>${thumb(i)}<span>${esc(i.t)}</span><b class="ckb${i.b>=4?' berat':''}">${i.b}</b></li>`}).join('')}</ol></div>`}).join('')+
 `<p class="src">Sumber: ${esc(SUMBER.ceklisUNS.t)}.</p>`}

/* ---------- HAFALAN ---------- */
function kelompok(c){const out=[];c.fase.forEach(f=>{const gs={};f.it.forEach(i=>{const k=f.k+'|'+(i.g||f.n);(gs[k]=gs[k]||{k,f:f.k,j:i.g||f.n,it:[]}).it.push(i)});out.push(...Object.values(gs))});return out}
function hafal(){const c=cari(S.c),gs=kelompok(c),st=DB.get('ceklis_hafal',{}),m=st[c.id]||{},ok=gs.filter(g=>m[g.k]==='ingat').length;S.buka=S.buka||{};
 root.innerHTML=kepala(c,'Hafalan')+modeBar(c,'hafal')+`<div class="card pad"><p class="muted" style="margin:0 0 8px">Sebutkan semua langkah tiap kelompok tanpa melihat, lalu ketuk <b>Tampilkan</b> dan nilai ingatan Anda sendiri.</p><div class="prog"><i style="width:${Math.round(ok/gs.length*100)}%"></i></div><p class="small">${ok} dari ${gs.length} kelompok sudah diingat</p></div>`+
 gs.map((g,ix)=>`<div class="card pad ckhf ${m[g.k]||''}"><div class="ckfh"><h3><span class="ckk">${g.f}</span>${esc(g.j)}</h3><span class="small">${g.it.length} langkah</span></div>${S.buka[ix]?`<ol class="cklist">${g.it.map(i=>`<li>${thumb(i)}<span>${esc(i.t)}</span><b class="ckb">${i.b}</b></li>`).join('')}</ol><div class="btns"><button class="sm" data-h="${ix}" data-l="ingat">Ingat semua</button><button class="sm ghost" data-h="${ix}" data-l="sebagian">Sebagian</button><button class="sm ghost" data-h="${ix}" data-l="belum">Belum ingat</button></div>`:`<div class="btns"><button class="sm ghost" data-t="${ix}">Tampilkan ${g.it.length} langkah</button>${m[g.k]?`<span class="tag ${m[g.k]==='ingat'?'kt0':m[g.k]==='sebagian'?'kt1':'kt3'}">${m[g.k]==='ingat'?'Sudah ingat':m[g.k]==='sebagian'?'Sebagian':'Belum ingat'}</span>`:''}</div>`}</div>`).join('');
 root.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{S.buka[b.dataset.t]=1;hafal();tampilEv()});
 root.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>{const g=gs[+b.dataset.h],s2=DB.get('ceklis_hafal',{});s2[c.id]=Object.assign({},s2[c.id],{[g.k]:b.dataset.l});DB.set('ceklis_hafal',s2);delete S.buka[b.dataset.h];hafal();tampilEv()})}
const tampilEv=()=>{root.querySelectorAll('[data-menu]').forEach(b=>b.onclick=()=>ke('menu'));root.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>ke(b.dataset.mode,{c:b.dataset.c}));pasangOsce()};

/* ---------- URUTKAN ---------- */
function deret(c){const d=[{j:'Urutan fase penilaian',x:c.fase.map(f=>f.n)}];
 const gC=[...new Set(c.fase.find(f=>f.k==='C').it.map(i=>i.g).filter(Boolean))];if(gC.length>=3)d.push({j:'Urutan kelompok pada fase kerja',x:gC});
 const KHUSUS={'Leak test manual':1,'Leak test otomatis':1,'AMPLE':1,'LEMON':1,'6B':1};
 kelompok(c).forEach(g=>{if(KHUSUS[g.j]||/^MOANS|^RODS/.test(g.j))d.push({j:'Urutan langkah: '+g.j,x:g.it.map(i=>i.t)})});
 if(c.id==='statics')d.push({j:'Urutan huruf STATICS',x:['Scope','Tube','Airway','Tape','Introducer','Connector','Suction']});
 return d}
function urut(){const c=cari(S.c),D=deret(c);if(S.di==null)S.di=0;const d=D[S.di];if(!S.pool){S.pool=acak(d.x.map((t,i)=>({t,i})));while(D.length&&S.pool.every((p,k)=>p.i===k)&&d.x.length>1)S.pool=acak(S.pool);S.pil=[]}
 const sel=S.pil.length===d.x.length,benar=sel&&S.pil.every((p,k)=>p.i===k);
 root.innerHTML=kepala(c,'Urutkan')+modeBar(c,'urut')+`<div class="chips">${D.map((x,i)=>`<button data-di="${i}" aria-pressed="${i===S.di}">${esc(x.j.replace('Urutan langkah: ','').replace('Urutan ',''))}</button>`).join('')}</div>
 <div class="card pad"><h3>${esc(d.j)}</h3><p class="muted">Ketuk pilihan sesuai urutan yang benar.</p>
 <ol class="ckurut">${S.pil.map((p,k)=>`<li class="${sel?(p.i===k?'ok':'no'):''}">${esc(p.t)}${sel&&p.i!==k?`<span class="small"> (seharusnya no. ${p.i+1})</span>`:''}</li>`).join('')}</ol>
 ${sel?`<div class="note ${benar?'':'kbadn'}"><b>${benar?'Urutan benar.':'Masih ada yang tertukar.'}</b></div>${benar?'':`<ol class="cklist">${d.x.map(t=>`<li><span>${esc(t)}</span></li>`).join('')}</ol>`}<div class="btns"><button id="ckUlang">Ulangi</button>${S.di<D.length-1?'<button class="ghost" id="ckLanjut">Berikutnya</button>':''}</div>`
 :`<div class="ckpool">${S.pool.filter(p=>!S.pil.includes(p)).map(p=>`<button class="ghost" data-p="${p.i}">${esc(p.t)}</button>`).join('')}</div>${S.pil.length?'<div class="btns"><button class="ghost sm" id="ckUndo">Batalkan pilihan terakhir</button></div>':''}`}</div>`;
 root.querySelectorAll('[data-di]').forEach(b=>b.onclick=()=>{S.di=+b.dataset.di;S.pool=null;urut();tampilEv()});
 root.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{S.pil.push(S.pool.find(p=>p.i===+b.dataset.p));urut();tampilEv()});
 const u=$('#ckUndo');if(u)u.onclick=()=>{S.pil.pop();urut();tampilEv()};
 const ul=$('#ckUlang');if(ul)ul.onclick=()=>{S.pool=null;urut();tampilEv()};
 const l=$('#ckLanjut');if(l)l.onclick=()=>{S.di++;S.pool=null;urut();tampilEv()}}

/* ---------- KUIS ---------- */
function kuis(){const c=cari(S.c);if(!S.q){S.q=acak(CEKLIS_KUIS.filter(q=>q[0]===c.id||q[0]==='*')).slice(0,10).map(q=>{const o=acak(q[2].map((t,i)=>({t,i})));return {q:q[1],o:o.map(x=>x.t),a:o.findIndex(x=>x.i===q[3]),e:q[4]}});S.i=0;S.b=0;S.j=null}
 if(S.i>=S.q.length){root.innerHTML=kepala(c,'Kuis')+modeBar(c,'kuis')+`<div class="card pad"><h3>Selesai</h3><div class="res">${S.b}/${S.q.length}</div><div class="btns"><button id="ckLagi">Kuis lagi</button></div></div>`;$('#ckLagi').onclick=()=>{S.q=null;kuis();tampilEv()};if(AH.tambahSoal)AH.tambahSoal(0);return}
 const q=S.q[S.i];
 root.innerHTML=kepala(c,'Kuis')+modeBar(c,'kuis')+`<div class="card pad"><p class="small">Soal ${S.i+1} dari ${S.q.length} · benar ${S.b}</p><h3 style="line-height:1.4">${esc(q.q)}</h3><div class="bsopt">${q.o.map((o,k)=>`<button class="opt ${S.j!=null?(k===q.a?'ok':k===S.j?'no':''):''}" data-k="${k}" ${S.j!=null?'disabled':''}><span class="hl">${'ABCD'[k]}</span><span>${esc(o)}</span></button>`).join('')}</div>${S.j!=null?`<p class="small"><b>${S.j===q.a?'Benar.':'Belum tepat.'}</b> ${esc(q.e)}</p><div class="btns"><button id="ckNext">${S.i<S.q.length-1?'Soal berikutnya':'Lihat hasil'}</button></div>`:''}</div>`;
 root.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{S.j=+b.dataset.k;if(S.j===q.a)S.b++;if(AH.tambahSoal)AH.tambahSoal(1);kuis();tampilEv()});
 const n=$('#ckNext');if(n)n.onclick=()=>{S.i++;S.j=null;kuis();tampilEv()}}

/* ---------- PENILAIAN ---------- */
function hitung(c,sc){let t=0;const per={};c.fase.forEach(f=>{per[f.k]=0;f.it.forEach((i,k)=>{const v=sc[f.k+k];if(v!=null){t+=i.b*v;per[f.k]+=i.b*v}})});return {t,per,nilai:t/2}}
function nilai(){const c=cari(S.c),P=DB.profile||{};if(!S.sc){S.sc={};S.id={nama:P.nama||'',nim:'',obs:'',tgl:new Date().toLocaleDateString('sv-SE'),fb:''}}
 const n=semua(c).length;
 root.innerHTML=kepala(c,'Penilaian')+modeBar(c,'nilai')+`<div class="card pad"><div class="row"><div><label for="ckNama">Nama mahasiswa</label><input id="ckNama" value="${esc(S.id.nama)}"></div><div><label for="ckNim">NIM</label><input id="ckNim" value="${esc(S.id.nim)}"></div></div><div class="row"><div><label for="ckObs">Observer</label><input id="ckObs" value="${esc(S.id.obs)}" placeholder="Nama teman penilai, atau kosongkan bila menilai diri sendiri"></div><div><label for="ckTgl">Tanggal</label><input id="ckTgl" type="date" value="${esc(S.id.tgl)}"></div></div><p class="small" style="margin:8px 0 0">2 = dilakukan dengan sempurna · 1 = dilakukan tetapi kurang sempurna · 0 = tidak dilakukan</p></div>`+
 c.fase.map(f=>{let g0=null;return `<div class="card pad ckfase"><div class="ckfh"><h3><span class="ckk">${f.k}</span>${esc(f.n)}</h3><span class="small" data-sub="${f.k}"></span></div>${f.it.map((i,k)=>{const key=f.k+k,v=S.sc[key],g=i.g&&i.g!==g0?`<h4>${esc(i.g)}</h4>`:'';g0=i.g;return g+`<div class="ckrow${v==null?'':' isi'}"><span class="ckt">${esc(i.t)}</span><span class="ckbw">B ${i.b}</span><div class="ckseg" role="group" aria-label="Nilai">${[0,1,2].map(x=>`<button class="${v===x?'on':''}" data-s="${key}" data-v="${x}" aria-pressed="${v===x}">${x}</button>`).join('')}</div><span class="ckbn" data-bn="${key}">${v==null?'–':i.b*v}</span></div>`}).join('')}</div>`}).join('')+
 `<div class="card pad"><label for="ckFb">Feedback observer</label><textarea id="ckFb" rows="3" placeholder="Hal yang sudah baik dan yang perlu diperbaiki">${esc(S.id.fb)}</textarea></div>
 <div class="ckbar"><div><span class="small">Terisi <b id="ckIsi">0</b>/${n}</span><span class="small">Total B×N <b id="ckTot">0</b></span></div><div class="ckn"><span class="small">Nilai</span><b id="ckNil">0</b></div><div class="ckbtn"><button class="ghost sm" id="ckReset">Kosongkan</button><button class="sm" id="ckSimpan">Simpan nilai</button></div></div>`;
 const upd=()=>{const h=hitung(c,S.sc);$('#ckIsi').textContent=Object.keys(S.sc).length;$('#ckTot').textContent=f1(h.t);$('#ckNil').textContent=f1(h.nilai);
  c.fase.forEach(f=>{const el=root.querySelector(`[data-sub="${f.k}"]`),mx=f.it.reduce((a,i)=>a+i.b*2,0);if(el)el.textContent=`${f1(h.per[f.k])} / ${mx}`})};
 root.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{const key=b.dataset.s,v=+b.dataset.v,f=c.fase.find(x=>x.k===key[0]),i=f.it[+key.slice(1)];S.sc[key]=v;
  b.parentElement.querySelectorAll('button').forEach(x=>{const on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)});b.closest('.ckrow').classList.add('isi');root.querySelector(`[data-bn="${key}"]`).textContent=i.b*v;upd()});
 ['Nama','Nim','Obs','Tgl','Fb'].forEach(k=>{const el=$('#ck'+k);el.oninput=()=>{S.id[k.toLowerCase()]=el.value}});
 $('#ckReset').onclick=e=>{const b=e.currentTarget;if(!b.dataset.y){b.dataset.y=1;b.textContent='Yakin kosongkan?';return}S.sc={};nilai();tampilEv()};
 $('#ckSimpan').onclick=async e=>{const kos=n-Object.keys(S.sc).length,b=e.currentTarget;if(kos&&!b.dataset.y){b.dataset.y=1;b.textContent=`${kos} butir kosong (dihitung 0). Simpan?`;return}
  const h=hitung(c,S.sc),rec={w:new Date().toISOString(),id:c.id,nama:S.id.nama,nim:S.id.nim,obs:S.id.obs,tgl:S.id.tgl,nilai:h.nilai,per:h.per,sc:S.sc,fb:S.id.fb};
  DB.set('ceklis_riwayat',[rec].concat(riw()).slice(0,60));
  if(AH.dashReset)AH.dashReset();DB.insert('simulasi',{jenis:'osce',ref:'Checklist kampus: '+c.n,jawaban:{nama:rec.nama,nim:rec.nim,observer:rec.obs,tanggal:rec.tgl,skor:S.sc,feedback:rec.fb},skor:Math.round(h.nilai)}).catch(()=>{});
  if(AH.markStudy)AH.markStudy();ke('hasil',{c:c.id,rec})};
 upd()}

function hasil(){const c=cari(S.c),r=S.rec,lemah=c.fase.flatMap(f=>f.it.map((i,k)=>({i,v:r.sc[f.k+k]}))).filter(x=>x.v!==2);
 root.innerHTML=kepala(c,'Hasil penilaian')+`<div class="card pad ujres"><div><span class="klv">${esc(r.nama||'Mahasiswa')}${r.obs?' · observer '+esc(r.obs):''}</span><div class="res ${r.nilai>=75?'kc0':r.nilai>=60?'kc1':'kc2'}">${f1(r.nilai)}</div><p class="muted">Nilai dari 100 · ${new Date(r.tgl+'T00:00:00').toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'})}</p></div><div class="kkv">${c.fase.map(f=>`<div><span>${f.k}. ${esc(f.n)}</span><b>${f1(r.per[f.k])} / ${f.it.reduce((a,i)=>a+i.b*2,0)}</b></div>`).join('')}</div></div>
 ${lemah.length?`<div class="card pad" style="margin-top:14px"><h3>Perlu dilatih lagi (${lemah.length} butir)</h3><ul class="klist">${lemah.map(x=>`<li>${esc(x.i.t)} <span class="tag ${x.v===1?'kt1':'kt3'}">${x.v==null?'tidak dinilai':'nilai '+x.v}</span></li>`).join('')}</ul></div>`:'<div class="note">Semua butir dilakukan dengan sempurna.</div>'}
 ${r.fb?`<div class="card pad" style="margin-top:14px"><h3>Feedback observer</h3><p>${esc(r.fb)}</p></div>`:''}
 <div class="btns"><button id="ckCetak">Cetak lembar penilaian</button><button class="ghost" id="ckBaru">Penilaian baru</button><button class="ghost" data-menu>Semua checklist</button></div>`;
 $('#ckCetak').onclick=()=>cetak(c,r);$('#ckBaru').onclick=()=>ke('nilai',{c:c.id})}

/* ---------- CETAK ---------- */
function cetak(c,r){let el=$('#ckPrint');if(!el){el=document.createElement('div');el.id='ckPrint';document.body.appendChild(el)}
 const h=hitung(c,r.sc);
 el.innerHTML=`<p class="pk">Program Studi Sarjana Terapan Keperawatan Anestesiologi · Lembar latihan AnesthHub</p><h1>Format penilaian: ${esc(c.n)}</h1>
 <table class="pid"><tr><td>Nama: ${esc(r.nama||'')}</td><td>Tanggal: ${esc(r.tgl||'')}</td></tr><tr><td>NIM: ${esc(r.nim||'')}</td><td>Observer: ${esc(r.obs||'')}</td></tr></table>
 <table class="ptab"><thead><tr><th>No.</th><th>Aspek yang dinilai</th><th>Bobot (B)</th><th>Nilai (N)</th><th>B×N</th></tr></thead><tbody>${c.fase.map(f=>{let g0=null,no=0;return `<tr class="pf"><td>${f.k}</td><td colspan="4">${esc(f.n)}</td></tr>`+f.it.map((i,k)=>{const v=r.sc[f.k+k],g=i.g&&i.g!==g0?`<tr class="pg"><td></td><td colspan="4">${esc(i.g)}</td></tr>`:'';g0=i.g;no++;return g+`<tr><td>${no}</td><td>${esc(i.t)}</td><td>${i.b}</td><td>${v==null?'':v}</td><td>${v==null?'':i.b*v}</td></tr>`}).join('')}).join('')}
 <tr class="pf"><td></td><td>TOTAL</td><td>100</td><td></td><td>${f1(h.t)}</td></tr><tr class="pf"><td></td><td>NILAI (Total B×N ÷ 2)</td><td></td><td></td><td>${f1(h.nilai)}</td></tr></tbody></table>
 <p class="pk">Skor 0–2 (2: dilakukan dengan sempurna, 1: dilakukan tetapi kurang sempurna, 0: tidak dilakukan).</p>
 ${r.fb?`<p><b>Feedback observer:</b> ${esc(r.fb)}</p>`:''}<div class="pttd"><div>Observer<br><br><br>(${esc(r.obs||'....................')})</div></div>`;
 document.body.classList.add('cetak-ck');const off=()=>{document.body.classList.remove('cetak-ck');window.removeEventListener('afterprint',off)};window.addEventListener('afterprint',off);setTimeout(()=>window.print(),50)}

AH.pages.ceklis=()=>{if(S.v!=='nilai')tampil()};
tampil();
};
