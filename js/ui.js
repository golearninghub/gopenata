/* Interaksi halus: animasi hitung naik (count-up) untuk angka, efek riak pada tombol. */
(function(){
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
// Angka yang dianimasikan: statistik beranda, hasil skor, nilai rekap, batang progres, papan skor, panel admin.
const SEL='.kv2 b,.dc b,.ringi b,.vb b,.vt b,.res:not(.osres),.kv b,.bar b,.stat b,.mbig,.rank b,td.n,#mkProg .small,.fase .small,.who span';
const SKIP=el=>el.closest('.bigtimer,input,textarea,.misiwrap .mvit,#oT,#rT,#dT,#poT,#ckT');
const NUM=/-?\d[\d.]*(?:,\d+)?/;
function parse(s){ // format Indonesia: 1.234,5
 const m=s.match(NUM);if(!m)return null;let raw=m[0];
 const dec=raw.includes(',')?raw.split(',')[1].length:0;
 const v=parseFloat(raw.replace(/\.(?=\d{3}(\D|$))/g,'').replace(',','.'));
 if(!isFinite(v))return null;return {v,dec,pre:s.slice(0,m.index),post:s.slice(m.index+raw.length),thousand:/\d\.\d{3}/.test(raw)};
}
function fmt(n,p){const s=n.toLocaleString('id-ID',{minimumFractionDigits:p.dec,maximumFractionDigits:p.dec,useGrouping:p.thousand||Math.abs(p.v)>=10000});return p.pre+s+p.post}
const busy=new WeakMap();
function run(el){
 if(reduce||SKIP(el))return;
 const txt=el.textContent.trim();if(el.dataset.cu===txt)return;
 if(el.children.length)return; // hanya teks polos
 const p=parse(txt);if(!p||p.v===0){el.dataset.cu=txt;return}
 const prev=busy.get(el);if(prev)cancelAnimationFrame(prev);
 const from=parseFloat(el.dataset.cuv||'0');const to=p.v;if(from===to){el.dataset.cu=txt;return}
 const dur=Math.min(1400,500+Math.abs(to-from)*6),t0=performance.now();
 el.dataset.cu=txt;el.dataset.cuv=String(to);
 const step=t=>{if(el.textContent!==el.dataset.cu){busy.delete(el);return} // teks diganti dari luar: hentikan animasi lama
  const k=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-k,3);const cur=from+(to-from)*e;
  const out=k<1?fmt(p.dec?cur:Math.round(cur),p):txt;el.dataset.cu=out;el.textContent=out;
  if(k<1)busy.set(el,requestAnimationFrame(step));else{busy.delete(el);el.dataset.cu=txt}};
 busy.set(el,requestAnimationFrame(step));
}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);run(e.target)}}),{threshold:.2});
function scan(root){(root.matches&&root.matches(SEL)?[root]:[]).concat([...(root.querySelectorAll?root.querySelectorAll(SEL):[])]).forEach(el=>{if(el.dataset.cu!==el.textContent.trim())io.observe(el)})}
const mo=new MutationObserver(ms=>{const set=new Set();ms.forEach(m=>{let n=m.type==='characterData'?m.target.parentElement:m.target;if(n&&n.nodeType===1)set.add(n);m.addedNodes.forEach(a=>{if(a.nodeType===1)set.add(a)})});set.forEach(scan)});
addEventListener('DOMContentLoaded',()=>{scan(document.body);mo.observe(document.body,{childList:true,subtree:true,characterData:true})});
// tampilkan ulang animasi saat berpindah halaman
addEventListener('hashchange',()=>setTimeout(()=>{document.querySelectorAll(SEL).forEach(el=>{if(el.offsetParent&&!SKIP(el)){el.dataset.cuv='0';delete el.dataset.cu;io.observe(el)}})},30));
// bilah progres saat berpindah halaman
addEventListener('hashchange',()=>{const p=document.getElementById('pbar');if(!p)return;p.classList.remove('run');void p.offsetWidth;p.classList.add('run')});
// efek riak tombol
document.addEventListener('pointerdown',e=>{if(reduce)return;const b=e.target.closest('button,.btn');if(!b||b.disabled||b.closest('.misiwrap'))return;const r=b.getBoundingClientRect(),d=Math.max(r.width,r.height);const s=document.createElement('span');s.className='ripple';s.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;b.appendChild(s);setTimeout(()=>s.remove(),600)});
window.AH_UI={countUp:run};
})();
