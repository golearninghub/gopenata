/* Status online / offline. Butuh fitur-online.sql di Supabase; bila belum dijalankan, modul diam.
   Tandai elemen dengan data-uid="<id>" (titik hijau di avatar) atau data-hstat="<id>" (teks status). */
window.HADIR=(function(){
const BATAS=150*1000,DENYUT=60*1000;
let siap=true,data={},tm=null,ch=null,mulaiOk=false,tampilSaya=true;
const ada=()=>siap&&window.DB&&DB.user&&DB.sb;
const on=r=>!!r&&r.online&&Date.now()-new Date(r.terakhir).getTime()<BATAS;
function teks(id){const r=data[id];if(!r)return '';if(on(r))return 'Online';const m=Math.round((Date.now()-new Date(r.terakhir).getTime())/60000);
 if(m<1)return 'Baru saja aktif';if(m<60)return `Aktif ${m} menit lalu`;const j=Math.round(m/60);if(j<24)return `Aktif ${j} jam lalu`;const h=Math.round(j/24);return h===1?'Aktif kemarin':`Aktif ${h} hari lalu`}
function hias(akar){const r=akar||document;
 r.querySelectorAll('[data-uid]').forEach(el=>{const id=el.dataset.uid,o=on(data[id]);el.classList.toggle('hon',o);el.classList.toggle('hoff',!!data[id]&&!o);el.title=teks(id)||''});
 r.querySelectorAll('[data-hstat]').forEach(el=>{const id=el.dataset.hstat,t=teks(id);el.textContent=t;el.classList.toggle('honline',on(data[id]));el.hidden=!t})}
async function denyut(online){if(!ada())return;try{const {error}=await DB.sb.rpc('hadir',{p_online:online!==false});if(error&&(/hadir|function|schema cache/i.test(error.message||'')||error.code==='PGRST202'))siap=false}catch(e){}}
async function muat(ids){if(!ada())return;try{let q=DB.sb.from('kehadiran').select('user_id,online,terakhir,tampil');if(ids)q=q.in('user_id',ids);const {data:rs,error}=await q;if(error){if(/kehadiran|relation|schema/i.test(error.message||''))siap=false;return}
 (rs||[]).forEach(r=>data[r.user_id]=r);if(ids)ids.forEach(id=>{if(!(rs||[]).some(r=>r.user_id===id))delete data[id]});const me=data[DB.user.id];if(me)tampilSaya=me.tampil!==false;hias()}catch(e){}}
function dengar(){if(ch||!ada())return;try{ch=DB.channel('hadir-'+DB.user.id).on('postgres_changes',{event:'*',schema:'public',table:'kehadiran'},p=>{const r=p.new&&p.new.user_id?p.new:null;if(r){if(r.user_id!==DB.user.id&&r.tampil===false&&!DB.isAdmin)delete data[r.user_id];else data[r.user_id]=r;hias()}}).subscribe()}catch(e){}}
function jalan(){clearInterval(tm);tm=setInterval(()=>{if(!document.hidden)denyut(true);hias()},DENYUT)}
function mulai(){if(mulaiOk||!window.DB||!DB.user)return;mulaiOk=true;denyut(true);jalan();dengar();muat();
 document.addEventListener('visibilitychange',()=>{if(document.hidden)denyut(false);else{denyut(true);muat()}});
 window.addEventListener('pagehide',()=>denyut(false))}
async function aturTampil(v){if(!ada())return false;try{const {error}=await DB.sb.rpc('atur_tampil_online',{p_tampil:!!v});if(error)throw error;tampilSaya=!!v;if(data[DB.user.id])data[DB.user.id].tampil=!!v;return true}catch(e){return false}}
function sakelar(){if(!siap)return '';return `<label class="hsw"><input type="checkbox" id="hTampil"${tampilSaya?' checked':''}><span><b>Tampilkan status online saya ke teman</b><span class="small">Bila dimatikan, teman melihat Anda offline. Admin tetap dapat melihat status online untuk pemantauan.</span></span></label>`}
function pasangSakelar(akar){const c=(akar||document).querySelector('#hTampil');if(c)c.onchange=async()=>{c.disabled=true;const ok=await aturTampil(c.checked);if(!ok)c.checked=!c.checked;c.disabled=false}}
return {mulai,muat,hias,teks,online:id=>on(data[id]),get siap(){return siap},sakelar,pasangSakelar,get data(){return data}};
})();
