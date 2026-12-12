/* Alur awal: cek sesi → layar masuk atau muat data → jalankan aplikasi. */
(function(){
const $=s=>document.querySelector(s);
/* Pasang service worker (hanya di https, misalnya GitHub Pages) agar situs bisa dipasang seperti aplikasi dan dibuka saat offline. */
if('serviceWorker' in navigator&&location.protocol==='https:')window.addEventListener('load',()=>{navigator.serviceWorker.register('sw.js').catch(()=>{})});
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const msg=(id,t,ok)=>{$(id).innerHTML=t?`<div class="${ok?'okmsg':'err'}">${esc(t)}</div>`:''};
let started=false,recovery=/type=recovery/.test(location.hash);
function show(which){$('#boot').hidden=which!=='boot';$('#auth').hidden=which!=='auth';$('#app').hidden=which!=='app'}
function tabAuth(t){document.querySelectorAll('#auth [data-t]').forEach(b=>b.setAttribute('aria-selected',b.dataset.t===t));['masuk','daftar','lupa'].forEach(k=>$('#f'+k[0].toUpperCase()+k.slice(1)).hidden=k!==t);$('#fBaru').hidden=true}
document.querySelectorAll('#auth [data-t]').forEach(b=>b.onclick=()=>tabAuth(b.dataset.t));
function busy(form,on){const b=form.querySelector('button[type=submit],button:not([type])');if(b){b.disabled=on;if(on){b.dataset.t=b.textContent;b.textContent='Mohon tunggu…'}else if(b.dataset.t)b.textContent=b.dataset.t}}

function cekUsername(inp,fb,saya){const el=$(inp),f=$(fb);if(!el||!f)return;let t=null;el.addEventListener('input',()=>{const v=el.value.trim().toLowerCase();if(el.value!==el.value.toLowerCase())el.value=el.value.toLowerCase().replace(/\s/g,'');clearTimeout(t);f.className='fieldfb';
 if(!v){f.textContent=saya()?'Kosongkan untuk menghapus username.':'Opsional, tetapi memudahkan masuk tanpa mengetik email.';return}
 if(!POLA_U2.test(v)){f.textContent='3–20 karakter: huruf kecil, angka, titik, atau garis bawah.';f.className='fieldfb no';return}
 if(saya()&&v===saya()){f.textContent='Ini username Anda sekarang.';f.className='fieldfb ok';return}
 f.textContent='Memeriksa…';t=setTimeout(async()=>{const ok=await DB.usernameTersedia(v);if(el.value.trim().toLowerCase()!==v)return;f.textContent=ok===null?'Format benar.':ok?'Username tersedia.':'Username sudah dipakai.';f.className='fieldfb '+(ok===false?'no':'ok')},450)})}
const POLA_U2=/^[a-z0-9_.]{3,20}$/;window.AH_cekUsername=cekUsername;
$('#fMasuk').addEventListener('submit',async e=>{e.preventDefault();busy(e.target,true);msg('#mMsg','');try{await DB.masuk($('#mEmail').value.trim(),$('#mPass').value);await mulai()}catch(er){msg('#mMsg',er.message)}busy(e.target,false)});
const POLA_U=/^[a-z0-9_.]{3,20}$/;
cekUsername('#dUser','#dUserFb',()=>null);
$('#fDaftar').addEventListener('submit',async e=>{e.preventDefault();const pass=$('#dPass').value;if(pass.length<6){msg('#dMsg','Kata sandi minimal 6 karakter.');return}
 const un=$('#dUser').value.trim().toLowerCase();if(un&&!POLA_U.test(un)){msg('#dMsg','Username harus 3–20 karakter: huruf kecil, angka, titik, atau garis bawah.');return}
 if(un&&await DB.usernameTersedia(un)===false){msg('#dMsg','Username sudah dipakai. Pilih username lain.');return}
 busy(e.target,true);msg('#dMsg','');
 try{const r=await DB.daftar($('#dEmail').value.trim(),pass,{nama:$('#dNama').value.trim(),kampus:$('#dKampus').value.trim(),semester:parseInt($('#dSem').value)||null,username:un||undefined});
  const email=$('#dEmail').value.trim();if(!r.perluKonfirmasi){try{await DB.keluar()}catch(x){}}
  e.target.reset();$('#dUserFb').textContent='3–20 karakter: huruf kecil, angka, titik, atau garis bawah.';$('#dUserFb').className='fieldfb';tabAuth('masuk');$('#mEmail').value=un||email;$('#mPass').value='';$('#mPass').focus();msg('#mMsg','Akun berhasil dibuat. Silakan masuk dengan '+(un?'username atau email':'email')+' dan kata sandi tadi.',true)}catch(er){msg('#dMsg',er.message)}busy(e.target,false)});
$('#fLupa').addEventListener('submit',async e=>{e.preventDefault();busy(e.target,true);try{await DB.lupa($('#lEmail').value.trim());msg('#lMsg','Tautan sudah dikirim. Periksa kotak masuk atau folder spam.',true)}catch(er){msg('#lMsg',er.message)}busy(e.target,false)});
$('#fBaru').addEventListener('submit',async e=>{e.preventDefault();busy(e.target,true);try{await DB.gantiSandi($('#nPass').value);recovery=false;history.replaceState(null,'',location.pathname);msg('#nMsg','Kata sandi tersimpan.',true);setTimeout(mulai,700)}catch(er){msg('#nMsg',er.message)}busy(e.target,false)});
function formBaru(){show('auth');['fMasuk','fDaftar','fLupa'].forEach(f=>$('#'+f).hidden=true);$('#fBaru').hidden=false}

async function mulai(){if(started)return;if(recovery){formBaru();return}started=true;show('boot');$('#boot').textContent='Menyiapkan data belajar Anda…';
 try{const [, rows0]=await Promise.all([DB.muatProgres(),DB.konten().catch(()=>[])]);let rows=rows0;
  if(!rows.length&&DB.isAdmin){$('#boot').textContent='Menyiapkan konten bawaan untuk pertama kali…';try{await DB.simpanKontenBanyak(KONTEN.BAWAAN);rows=await DB.konten()}catch(e){console.warn(e)}}
  KONTEN.terapkan(rows)}catch(e){console.warn(e)}
 show('app');
 try{AH_START()}catch(e){console.error(e);$('#app').insertAdjacentHTML('afterbegin',`<div class="err" style="margin:12px">Terjadi kesalahan saat memuat: ${esc(e.message)}</div>`)}
 [window.AH_PRIBADI,window.AH_SIM,window.AH_ONLINE,window.AH_ADMIN,window.AH_DASH,window.AH_GAMEMHS,window.AH_SOSIAL,window.AH_BANKSOAL,window.AH_KESEHATAN,window.AH_SEHAT,window.AH_LOKASI,window.AH_UJIAN,window.AH_CEKLIS].forEach(f=>{try{f&&f()}catch(e){console.error(e)}});
 AH.go()}

function galat(html){show('auth');const c=document.querySelector('.auth-card');const d=document.createElement('div');d.className='err fatal';d.innerHTML=html;c.insertBefore(d,c.firstChild)}
const BERKAS={AH_START:'js/app.js',KONTEN:'js/konten.js',TOPIK:'js/materi.js',KUIS:'js/latihan.js',SUMBER:'js/sumber.js',MISI_DATA:'js/misi.js',AH_PRIBADI:'js/pribadi.js',AH_SIM:'js/sim.js',AH_ONLINE:'js/online.js',AH_ADMIN:'js/admin.js',AH_DASH:'js/dash.js',AH_GAMEMHS:'js/gamemhs.js',AH_SOSIAL:'js/sosial.js',STIKER:'js/stiker.js',AH_BANKSOAL:'js/banksoal.js',BANK_SOAL:'js/banksoal-data.js',AH_UI:'js/ui.js',ASKAN:'js/konten2.js',MK_MAP:'js/materi-kuliah.js',AH_KESEHATAN:'js/kesehatan.js',KES:'js/kesehatan.js',AH_SEHAT:'js/sehat.js',SEHAT:'js/sehat.js',AH_LOKASI:'js/lokasi.js',AH_UJIAN:'js/ujian.js',AH_CEKLIS:'js/ceklis.js',CEKLIS:'js/ceklis-data.js',GAMBAR_CK:'js/ceklis-gambar.js',OSCE_KAMPUS:'js/osce-kampus.js',AKT:'js/aktivitas.js',HADIR:'js/kehadiran.js',OSCE_SKRIP:'js/osce-bahan.js'};
async function init(){
 const hilang=Object.keys(BERKAS).filter(k=>!window[k]).map(k=>BERKAS[k]);
 if(!window.AH_CONFIG){galat('<b>Berkas <code>js/config.js</code> tidak ditemukan.</b><br>Unggah <code>js/config.js</code> (berisi alamat dan kunci Supabase) ke folder <code>js</code> di GitHub, lalu muat ulang.');return}
 if(/GANTI/.test(AH_CONFIG.url+AH_CONFIG.key)){galat('<b>Situs belum dihubungkan ke Supabase.</b><br>Isi <code>url</code> dan <code>key</code> di <code>js/config.js</code>.');return}
 if(!window.supabase){galat('<b>Pustaka akun (Supabase) gagal dimuat.</b><br>Jaringan atau pemblokir iklan mungkin memblokir CDN. Coba matikan pemblokir iklan/VPN, ganti jaringan (Wi-Fi ↔ data seluler), lalu muat ulang.');return}
 if(!window.DB||!DB.ok){galat('<b>Tidak dapat menyiapkan layanan akun.</b><br>Periksa <code>url</code> dan <code>key</code> di <code>js/config.js</code>, lalu muat ulang.');return}
 if(hilang.length){const core=hilang.filter(f=>/app|konten\.js|materi\.js|latihan|sumber/.test(f));if(core.length){galat('<b>Ada berkas situs yang belum terunggah:</b><br><code>'+hilang.join('</code>, <code>')+'</code><br>Unggah ulang seluruh isi folder <code>untuk-github</code> ke GitHub (folder <code>js</code> harus ikut).');return}console.warn('Berkas belum ada:',hilang)}
 DB.onAuth((ev,u)=>{if(ev==='PASSWORD_RECOVERY'){recovery=true;formBaru()}else if(ev==='SIGNED_OUT'&&started){location.reload()}});
 let u=null;try{u=await DB.init()}catch(e){}
 if(u)mulai();else{show('auth');tabAuth('masuk')}}
init();
})();
