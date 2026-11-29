/* Dashboard analitik beranda: kartu KPI dengan sparkline, grafik area mulus, donat, dan batang. Semua SVG, tanpa pustaka. */
window.AH_DASH=function(){
const {$,esc,TODAY,addDays}=AH;
const NS='http://www.w3.org/2000/svg';
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fmtTgl=d=>new Date(d+'T00:00:00').toLocaleDateString('id-ID',{day:'numeric',month:'short'});
let cache={t:0,diary:[],sim:[]};
async function data(){if(Date.now()-cache.t<45000)return cache;try{const [diary,sim]=await Promise.all([DB.list('diary',{order:'tanggal',limit:400}).catch(()=>[]),DB.list('simulasi',{limit:300}).catch(()=>[])]);cache={t:Date.now(),diary,sim}}catch(e){}return cache}
AH.dashReset=()=>{cache.t=0};

/* jalur mulus (Catmull-Rom → Bézier) */
function smooth(pts){if(pts.length<2)return '';let d=`M${pts[0][0]},${pts[0][1]}`;for(let i=0;i<pts.length-1;i++){const p0=pts[i-1]||pts[i],p1=pts[i],p2=pts[i+1],p3=pts[i+2]||p2;const t=.18;const c1x=p1[0]+(p2[0]-p0[0])*t,c1y=p1[1]+(p2[1]-p0[1])*t,c2x=p2[0]-(p3[0]-p1[0])*t,c2y=p2[1]-(p3[1]-p1[1])*t;d+=` C${c1x.toFixed(1)},${Math.min(c1y,Math.max(p1[1],p2[1])).toFixed(1)} ${c2x.toFixed(1)},${Math.min(c2y,Math.max(p1[1],p2[1])).toFixed(1)} ${p2[0]},${p2[1]}`}return d}
let gid=0;
function spark(vals,color){const w=120,h=36,mx=Math.max(1,...vals),mn=Math.min(0,...vals);const pts=vals.map((v,i)=>[+(i/(vals.length-1||1)*w).toFixed(1),+(h-3-(v-mn)/(mx-mn||1)*(h-8)).toFixed(1)]);const id='sp'+(gid++);const line=smooth(pts);
 return `<svg class="spark" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${color}" stop-opacity=".32"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></linearGradient></defs><path d="${line} L${w},${h} L0,${h}Z" fill="url(#${id})"/><path class="draw" d="${line}" fill="none" stroke="${color}" stroke-width="2.2" stroke-linecap="round"/></svg>`}

let lastArea=null,rzT=0;addEventListener('resize',()=>{clearTimeout(rzT);rzT=setTimeout(()=>{if(lastArea&&lastArea[0].isConnected)areaChart(...lastArea,true)},180)});
function areaChart(el,labels,series,quiet){lastArea=[el,labels,series]; // series: [{name,vals,color}]
 const W=Math.max(320,Math.round(el.clientWidth||720)),H=W<520?220:290,P={l:38,r:14,t:16,b:30};const iw=W-P.l-P.r,ih=H-P.t-P.b;
 const mxRaw=Math.max(10,...series.flatMap(s=>s.vals));const step=Math.pow(10,Math.floor(Math.log10(mxRaw)));const mx=Math.ceil(mxRaw/step/ (mxRaw/step>5?2:1))*step*(mxRaw/step>5?2:1);
 const x=i=>P.l+(labels.length<2?iw/2:i/(labels.length-1)*iw),y=v=>P.t+ih-v/mx*ih;
 let g='';for(let k=0;k<=4;k++){const v=mx/4*k,yy=y(v);g+=`<line x1="${P.l}" x2="${W-P.r}" y1="${yy}" y2="${yy}" class="gl"/><text x="${P.l-8}" y="${yy+4}" class="ax" text-anchor="end">${Math.round(v)}</text>`}
 const every=W<520?4:2;labels.forEach((l,i)=>{if(labels.length<=8||(labels.length-1-i)%every===0)g+=`<text x="${x(i)}" y="${H-8}" class="ax" text-anchor="middle">${esc(l)}</text>`});
 const paths=series.map((s,si)=>{const pts=s.vals.map((v,i)=>[+x(i).toFixed(1),+y(v).toFixed(1)]);const d=smooth(pts);const id='ar'+(gid++);
  return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s.color}" stop-opacity="${si?.12:.28}"/><stop offset="1" stop-color="${s.color}" stop-opacity="0"/></linearGradient></defs><path class="fadein" d="${d} L${x(s.vals.length-1)},${P.t+ih} L${x(0)},${P.t+ih}Z" fill="url(#${id})"/><path class="draw" d="${d}" fill="none" stroke="${s.color}" stroke-width="${si?2:3}" ${si?'stroke-dasharray="5 5"':''} stroke-linecap="round"/>`}).join('');
 el.innerHTML=`<div class="chartbox"><svg viewBox="0 0 ${W} ${H}" class="area" role="img" aria-label="${esc(series[0].name)}">${g}${paths}<line class="hv" x1="0" x2="0" y1="${P.t}" y2="${P.t+ih}" opacity="0"/>${series.map((s,i)=>`<circle class="hd" data-s="${i}" r="5.5" fill="#fff" stroke="${s.color}" stroke-width="3" opacity="0"/>`).join('')}<rect x="${P.l}" y="${P.t}" width="${iw}" height="${ih}" fill="transparent" class="hz"/></svg><div class="tip" hidden></div></div>`;
 const svg=el.querySelector('svg'),tip=el.querySelector('.tip'),hv=svg.querySelector('.hv'),dots=[...svg.querySelectorAll('.hd')];
 const move=ev=>{const r=svg.getBoundingClientRect();const px=(ev.clientX-r.left)/r.width*W;let i=Math.round((px-P.l)/iw*(labels.length-1));i=Math.max(0,Math.min(labels.length-1,i));
  hv.setAttribute('x1',x(i));hv.setAttribute('x2',x(i));hv.setAttribute('opacity',1);dots.forEach((d,k)=>{d.setAttribute('cx',x(i));d.setAttribute('cy',y(series[k].vals[i]));d.setAttribute('opacity',1)});
  tip.hidden=false;tip.innerHTML=`<b>${esc(labels[i])}</b>`+series.map(s=>`<span><i style="background:${s.color}"></i>${esc(s.name)}: <b>${s.vals[i]}</b></span>`).join('');
  const tx=x(i)/W*r.width;tip.style.left=Math.min(r.width-tip.offsetWidth-4,Math.max(4,tx-tip.offsetWidth/2))+'px';tip.style.top=Math.max(0,y(Math.max(...series.map(s=>s.vals[i])))/H*r.height-tip.offsetHeight-14)+'px'};
 svg.querySelector('.hz').addEventListener('pointermove',move);svg.querySelector('.hz').addEventListener('pointerdown',move);
 svg.addEventListener('pointerleave',()=>{tip.hidden=true;hv.setAttribute('opacity',0);dots.forEach(d=>d.setAttribute('opacity',0))});
 if(!quiet)animate(el)}

function donut(el,segs,center,sub){const R=62,C=2*Math.PI*R,tot=segs.reduce((a,s)=>a+s.v,0)||1;let off=0;
 const arcs=segs.map(s=>{const len=s.v/tot*C;const a=`<circle r="${R}" cx="80" cy="80" fill="none" stroke="${s.color}" stroke-width="18" stroke-linecap="${segs.length===1?'round':'butt'}" stroke-dasharray="${len} ${C-len}" stroke-dashoffset="${-off}" class="seg" style="--len:${len};--c:${C}"/>`;off+=len;return a}).join('');
 el.innerHTML=`<div class="donut"><svg viewBox="0 0 160 160" role="img" aria-label="${esc(sub)}"><circle r="${R}" cx="80" cy="80" fill="none" stroke="rgba(22,33,26,.07)" stroke-width="18"/><g transform="rotate(-90 80 80)">${arcs}</g></svg><div class="dc"><b>${esc(center)}</b><span>${esc(sub)}</span></div></div><div class="legend">${segs.map(s=>`<span><i style="background:${s.color}"></i>${esc(s.n)} <b>${s.v}</b></span>`).join('')}</div>`;animate(el)}

function ring(pct,color,label,val){const R=30,C=2*Math.PI*R,len=Math.max(0,Math.min(100,pct))/100*C;return `<div class="ringi"><svg viewBox="0 0 80 80"><circle r="${R}" cx="40" cy="40" fill="none" stroke="rgba(22,33,26,.07)" stroke-width="8"/><circle r="${R}" cx="40" cy="40" fill="none" stroke="${color}" stroke-width="8" stroke-linecap="round" stroke-dasharray="${len} ${C}" stroke-opacity="${len<1?0:1}" transform="rotate(-90 40 40)" class="seg" style="--len:${len};--c:${C}"/></svg><div><b>${val}</b><span>${esc(label)}</span></div></div>`}

function vbars(el,items){const mx=Math.max(100,...items.map(i=>i.v));el.innerHTML=`<div class="vbars">${items.map((it,k)=>`<div class="vb" title="${esc(it.n)}: ${it.v}${it.u||''}"><div class="col"><i style="height:${it.v/mx*100}%;animation-delay:${k*.07}s;background:${it.c||'#1f9d55'}"></i></div><b>${it.v}${it.u||''}</b><span>${esc(it.n)}</span></div>`).join('')}</div>`}

function animate(el){if(reduce)return;el.querySelectorAll('path.draw').forEach(p=>{const L=p.getTotalLength?p.getTotalLength():600;p.style.strokeDasharray=p.getAttribute('stroke-dasharray')||'';if(!p.getAttribute('stroke-dasharray')){p.style.strokeDasharray=L;p.style.strokeDashoffset=L;p.getBoundingClientRect();p.style.transition='stroke-dashoffset 1.3s cubic-bezier(.22,.8,.26,1)';requestAnimationFrame(()=>p.style.strokeDashoffset=0)}})}

async function render(){const root=$('#dash');if(!root)return;
 const d=await data();
 // waktu belajar
 const by={};d.diary.forEach(r=>by[r.tanggal]=(by[r.tanggal]||0)+(r.menit_belajar||0));
 const L14=[];for(let i=13;i>=0;i--)L14.push(addDays(TODAY,-i));
 const mins=L14.map(t=>by[t]||0);const w1=mins.slice(7).reduce((a,b)=>a+b,0),w0=mins.slice(0,7).reduce((a,b)=>a+b,0);
 const daysSet=new Set(AH.days());const act=L14.map(t=>daysSet.has(t)?1:0);
 // kuis
 const qs=AH.quizStat();const qb=Object.values(qs).reduce((a,s)=>a+s.b,0),qn=Object.values(qs).reduce((a,s)=>a+s.n,0);const qpct=qn?Math.round(qb/qn*100):0;
 const qTop=Object.entries(qs).filter(([,s])=>s.n>=1).map(([t,s])=>({n:t,v:Math.round(s.b/s.n*100),u:'%',k:s.n})).sort((a,b)=>b.k-a.k).slice(0,6);
 // materi
 const dm=AH.doneMap();const tot=TOPIK.length,dn=TOPIK.filter(t=>dm[t.id]).length;
 const fase=Object.keys(FASE).map(f=>{const ts=TOPIK.filter(t=>t.f===f);return {f,n:FASE[f],t:ts.length,d:ts.filter(t=>dm[t.id]).length}}).filter(x=>x.t);
 // simulasi
 const sim=d.sim.slice().sort((a,b)=>a.created_at<b.created_at?-1:1);const jn={osce:'OSCE',responsi:'Responsi',askan:'Askan',logsim:'Logbook'};
 const sAvg=Object.keys(jn).map(k=>{const r=sim.filter(s=>s.jenis===k);return {n:jn[k],v:r.length?Math.round(r.reduce((a,s)=>a+(s.skor||0),0)/r.length):0,c:r.length}});
 const simAll=sim.length?Math.round(sim.reduce((a,s)=>a+(s.skor||0),0)/sim.length):0;const simLast=sim.slice(-10).map(s=>s.skor||0);
 const mb=Object.values(AH.misiBest());
 const delta=w0?Math.round((w1-w0)/w0*100):(w1?100:0);
 const kpi=[
  {k:'Waktu belajar 7 hari',v:w1,u:' menit',s:mins.slice(7),c:'#1f9d55',d:w0||w1?`<em class="${delta>=0?'up':'down'}">${delta>=0?'▲':'▼'} ${Math.abs(delta)}%</em> dibanding minggu lalu`:'Isi diary untuk mencatat'},
  {k:'Topik dipelajari',v:dn,u:' / '+tot,s:fase.map(f=>f.d),c:'#2f8f83',d:`${tot?Math.round(dn/tot*100):0}% dari seluruh materi`},
  {k:'Ketepatan kuis',v:qpct,u:'%',s:qTop.length>1?qTop.map(x=>x.v):[0,qpct],c:'#6fae8a',d:qn?`${qb} benar dari ${qn} soal`:'Belum ada kuis'},
  {k:'Rata-rata simulasi',v:simAll,u:'%',s:simLast.length>1?simLast:[0,simAll],c:'#0f5434',d:sim.length?`${sim.length} sesi OSCE, responsi, askan, logbook`:'Belum ada simulasi'}];
 root.innerHTML=`<div class="dhead"><div><p class="eyebrow">Analitik belajar</p><h2>Ringkasan performa Anda</h2></div><div class="seg2" role="tablist"><span class="pill">${fmtTgl(L14[0])} – ${fmtTgl(TODAY)}</span></div></div>
 <div class="kpis">${kpi.map(x=>`<div class="card kpi"><div class="kt"><span>${x.k}</span><span class="dotc" style="background:${x.c}"></span></div><div class="kv2"><b>${x.v}</b><small>${esc(x.u)}</small></div>${spark(x.s,x.c)}<p>${x.d}</p></div>`).join('')}</div>
 <div class="dgrid">
  <div class="card pad dbig"><div class="ch"><div><h3>Aktivitas belajar</h3><p class="small">Menit belajar per hari dari diary, 14 hari terakhir</p></div><a class="btn ghost sm" href="#diary">Isi diary</a></div><div id="chArea"></div></div>
  <div class="card pad"><div class="ch"><div><h3>Progres materi</h3><p class="small">Topik yang sudah ditandai selesai</p></div></div><div id="chDonut"></div></div>
  <div class="card pad"><div class="ch"><div><h3>Skor simulasi</h3><p class="small">Rata-rata per jenis</p></div><a class="btn ghost sm" href="#osce">Latihan</a></div><div id="chSim"></div></div>
  <div class="card pad"><div class="ch"><div><h3>Target harian</h3><p class="small">Capaian minggu ini</p></div></div><div class="rings">
   ${ring(Math.min(100,w1/420*100),'#1f9d55','menit dari 420',w1)}
   ${ring(act.slice(7).reduce((a,b)=>a+b,0)/7*100,'#2f8f83','hari aktif dari 7',act.slice(7).reduce((a,b)=>a+b,0))}
   ${ring(mb.length/Math.max(1,MISI_DATA.length)*100,'#6fae8a','misi dari '+MISI_DATA.length,mb.length)}
   ${ring(AH.streak()/7*100,'#a6c94a','hari streak',AH.streak())}</div></div>
  <div class="card pad"><div class="ch"><div><h3>Ketepatan per topik kuis</h3><p class="small">Topik yang paling sering dikerjakan</p></div><a class="btn ghost sm" href="#latihan">Kuis</a></div><div id="chQuiz"></div></div>
 </div>`;
 areaChart($('#chArea'),L14.map(fmtTgl),[{name:'Menit belajar',vals:mins,color:'#1f9d55'},{name:'Rata-rata 7 hari',vals:mins.map((_,i)=>{const a=mins.slice(Math.max(0,i-6),i+1);return Math.round(a.reduce((x,y)=>x+y,0)/a.length)}),color:'#2f8f83'}]);
 const pal=['#1f9d55','#6fae8a','#a6c94a','#2f8f83','#5d8f6e','#a6c94a','#0f5434'];
 const segs=fase.map((f,i)=>({n:f.n,v:f.d,color:pal[i%pal.length]})).filter(x=>x.v);
 donut($('#chDonut'),segs.length?segs:[{n:'Belum ada',v:0,color:'#d6efdc'}],`${tot?Math.round(dn/tot*100):0}%`,`${dn} dari ${tot} topik`);
 $('#chDonut .legend').innerHTML=fase.map((f,i)=>`<span><i style="background:${pal[i%pal.length]}"></i>${esc(f.n)} <b>${f.d}/${f.t}</b></span>`).join('');
 vbars($('#chSim'),sAvg.map(s=>({n:s.n,v:s.v,u:'%'})));
 const cq=$('#chQuiz');cq.innerHTML=qTop.length?qTop.map(q=>`<div class="bar"><span>${esc(q.n)}</span><span class="tr"><i style="width:${q.v}%"></i></span><b>${q.v}%</b></div>`).join(''):'<p class="muted">Belum ada data. Kerjakan kuis di menu Flashcard & kuis atau Game kuis.</p>';
}
AH.pages.beranda=render;AH.renderDash=render;
};
