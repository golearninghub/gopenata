/* Stasiun OSCE dari checklist praktik kampus (format penilaian Prodi Keperawatan Anestesiologi SV UNS).
   Dipakai oleh Simulasi OSCE (sim.js) dan tombol "Simulasi OSCE" di Praktik checklist. */
window.OSCE_KAMPUS=(function(){
if(!window.CEKLIS)return [];
const INFO={
'pre-induksi':{w:12,
 kasus:[
  'Tn. B, 52 tahun, BB 70 kg, ASA II (hipertensi terkontrol), dijadwalkan laparotomi eksplorasi dengan anestesi umum intubasi. Pasien sudah berada di kamar operasi. Lakukan pre induction safety check sebelum induksi: identitas dan prosedur, tanda vital, kesiapan alat jalan napas dan mesin, obat, akses IV, dan verifikasi akhir.',
  'Ny. S, 34 tahun, BB 58 kg, ASA I, akan menjalani tiroidektomi dengan anestesi umum intubasi. Pasien sudah di meja operasi dengan infus terpasang di tangan kiri. Lakukan pre induction safety check sebelum dokter spesialis anestesi melakukan induksi.',
  'Nn. D, 22 tahun, BB 50 kg, ASA I, akan menjalani apendektomi dengan anestesi umum. Pasien puasa sejak pukul 24.00. Lakukan pre induction safety check lengkap dan laporkan kesiapan kepada penguji.'],
 pp:['"Sus, saya deg-degan. Nanti sakit nggak?"','"Gelang saya dipasang di tangan kanan tadi."','"Saya sudah puasa dari jam dua belas malam."'],
 viva:[
  ['Apa saja yang diperiksa pada pre induction safety?','Identitas, jenis prosedur, persetujuan tindakan, dan site marking; tanda vital dan EKG; kesiapan STATICS dan mesin (gas, vaporizer, kebocoran sirkuit); obat induksi, analgetik, pelumpuh otot, obat emergensi, dan spuit berlabel; serta kepatenan akses IV dan kecukupan cairan.'],
  ['Mengapa spuit obat harus diberi label?','Untuk mencegah kesalahan pemberian obat. Label memuat nama obat dan konsentrasinya, sesuai kebijakan institusi.'],
  ['Apa yang Anda lakukan bila menemukan disritmia di monitor sebelum induksi?','Jangan lanjutkan, segera laporkan kepada dokter spesialis anestesi, nilai kondisi pasien dan hemodinamik, lalu siapkan penanganan sesuai instruksi.'],
  ['Sebutkan obat emergensi yang harus siap sebelum induksi.','Minimal adrenalin dan atropin, serta vasopresor seperti efedrin; lengkapi sesuai protokol institusi.']],
 kr:['Tidak memverifikasi identitas pasien','Tidak memeriksa kebocoran sirkuit atau mesin sebelum induksi','Tidak memastikan suction berfungsi','Tidak memastikan jalur IV paten'],
 tip:'Ucapkan setiap pengecekan dengan suara jelas sambil menunjuk alatnya. Penguji hanya menilai yang terlihat dan terdengar.'},
'periksa-pre':{w:15,
 kasus:[
  {sk:'Tn. Budi, 58 tahun, BB 98 kg, TB 165 cm, akan menjalani kolesistektomi laparoskopi elektif besok pagi dengan anestesi umum. Lakukan pemeriksaan pre anestesi lengkap (AMPLE, LEMON, MOANS, RODS, 6B), tentukan status fisik ASA, lalu laporkan kesimpulan kepada penguji.',
   pp:['"Saya alergi amoksisilin, dulu gatal-gatal dan bibir bengkak. Kalau ditempel plester kulit saya merah dan gatal."','"Saya minum amlodipin 10 mg tiap pagi dan metformin tiga kali sehari. Gula saya sering di atas 250."','"Tahun 2019 saya operasi usus buntu dibius total. Setelah bangun saya mual muntah hebat seharian."','"Kata istri saya, saya mendengkur keras kalau tidur."','"Makan terakhir nasi padang jam sepuluh malam. Minum air putih jam lima pagi."'],
   data:[['A (alergi)','Amoksisilin: gatal dan bibir bengkak. Plester: kulit merah dan gatal. Makanan dan lateks tidak ada.'],['M (obat)','Amlodipin 10 mg pagi, metformin 3×500 mg. Ibuprofen kadang untuk nyeri lutut, terakhir 1 minggu lalu. Tidak ada pengencer darah.'],['P (riwayat)','Hipertensi 8 tahun, DM tipe 2 5 tahun tidak terkontrol (GDS sering > 250). Apendektomi 2019 dengan anestesi umum, PONV berat. Keluarga tidak ada masalah bius. Merokok ½ bungkus/hari.'],['L (makan terakhir)','Makan nasi padang pukul 22.00, air putih pukul 05.00.'],['E (kejadian)','Nyeri perut kanan atas setelah makan berlemak sejak 3 bulan, batu empedu.'],['TTV','TD 150/90 mmHg, N 88×/menit, RR 20×/menit, S 36,7 °C, SpO₂ 96%, GDS 268 mg/dL, IMT 36.'],['LEMON (bacakan)','L: leher pendek dan besar, janggut tebal. E: buka mulut 3 jari, hyoid–mentum 2 jari, tiroid–hyoid 2 jari. M: Mallampati III. O: tidak ada stridor atau massa. N: ekstensi leher sedikit terbatas.'],['MOANS','Positif: janggut, obesitas, usia > 55, mendengkur. Gigi lengkap.'],['RODS','O positif (obesitas); R, D, S negatif.'],['6B','B1 vesikuler, RR 20. B2 akral hangat, CRT < 2 detik. B3 GCS 15. B4 BAK spontan. B5 nyeri tekan kuadran kanan atas. B6 kekuatan 5/5.']],
   kunci:'ASA III (hipertensi dan DM tidak terkontrol, obesitas, perokok). Prediksi intubasi sulit dan sulit ventilasi sungkup. Risiko PONV tinggi (riwayat PONV). Alergi amoksisilin dan plester harus dilaporkan. Laporkan ke dokter anestesi dan siapkan alat jalan napas sulit.'},
  {sk:'Nn. Sari, 22 tahun, BB 52 kg, TB 158 cm, didiagnosis apendisitis akut dan akan menjalani apendektomi cito sore ini pukul 17.00 dengan anestesi umum. Lakukan pemeriksaan pre anestesi lengkap, tentukan status fisik ASA, lalu laporkan kesimpulan kepada penguji.',
   pp:['"Saya tidak punya alergi obat atau makanan, Sus."','"Tadi pagi jam tujuh saya minum parasetamol satu tablet."','"Waktu kecil saya punya asma, tapi sudah tidak kambuh sejak SMP."','"Saya makan bakso jam dua belas siang, lalu muntah dua kali jam dua."','"Saya pakai behel, Sus. Apa harus dilepas?"'],
   data:[['A (alergi)','Tidak ada alergi obat, makanan, plester, atau lateks.'],['M (obat)','Tidak ada obat rutin. Parasetamol 500 mg pukul 07.00.'],['P (riwayat)','Asma masa kecil, tidak kambuh sejak SMP, tanpa inhaler. Belum pernah operasi atau dibius. Tidak merokok. Haid terakhir 2 minggu lalu, tidak hamil.'],['L (makan terakhir)','Bakso pukul 12.00, muntah 2 kali pukul 14.00, teh manis pukul 15.00. Puasa tidak memadai: lambung penuh.'],['E (kejadian)','Nyeri ulu hati sejak kemarin malam, pindah ke perut kanan bawah, demam.'],['TTV','TD 110/70 mmHg, N 104×/menit, RR 22×/menit, S 38,2 °C, SpO₂ 98%.'],['LEMON (bacakan)','L: memakai behel (kawat gigi), tidak ada trauma. E: 3-3-2 terpenuhi. M: Mallampati I. O: tidak ada obstruksi. N: gerak leher bebas.'],['MOANS / RODS','Negatif.'],['6B','B1 vesikuler, RR 22. B2 akral hangat, takikardia. B3 GCS 15. B4 BAK sedikit. B5 nyeri tekan McBurney, mual. B6 kekuatan 5/5.']],
   kunci:'ASA I E (ASA II E dapat diterima bila riwayat asma dianggap penyakit ringan; sepakati dengan penguji). Lambung penuh, risiko aspirasi tinggi; laporkan agar disiapkan teknik induksi cepat (RSI) dan suction. Laporkan pemakaian behel. Tidak ada prediksi intubasi sulit.'},
  'Nn. K, 20 tahun, tidak ada riwayat penyakit, akan menjalani odontektomi gigi molar tiga dengan anestesi umum. Lakukan pemeriksaan pre anestesi lengkap dan tentukan status fisik ASA.'
],
 pp:['"Saya alergi plester, Sus. Kulit saya jadi merah dan gatal."','"Obat darah tinggi saya minum tadi pagi dengan sedikit air."','"Kata suami saya, saya mendengkur keras kalau tidur."','"Terakhir makan jam sepuluh malam, minum air putih jam lima pagi."'],
 viva:[
  ['Apa kepanjangan LEMON?','Look externally, Evaluate 3-3-2, Mallampati, Obstruction, Neck mobility. Dipakai untuk memprediksi kesulitan laringoskopi dan intubasi.'],
  ['Apa kepanjangan MOANS dan apa gunanya?','Mask seal, Obesity or obstruction, Age lebih dari 55 tahun, No teeth, Stiff lungs or snores. Dipakai untuk memprediksi kesulitan ventilasi dengan sungkup.'],
  ['Apa kepanjangan RODS?','Restricted mouth opening, Obstruction, Disrupted or distorted airway, Stiff lungs or spine. Dipakai untuk memprediksi kesulitan alat supraglotis seperti LMA.'],
  ['Bagaimana aturan puasa praoperasi untuk pasien dewasa?','Menurut pedoman ASA: cairan jernih sampai 2 jam, makanan ringan 6 jam, dan makanan berlemak atau daging 8 jam sebelum tindakan. Ikuti kebijakan institusi.'],
  ['Pasien dengan hipertensi terkontrol termasuk ASA berapa?','ASA II, yaitu pasien dengan penyakit sistemik ringan yang terkontrol.'],
  ['Apa arti Mallampati kelas III?','Hanya palatum molle dan pangkal uvula yang terlihat; menandakan kemungkinan intubasi sulit.']],
 kr:['Tidak menanyakan riwayat alergi','Tidak menilai jalan napas (LEMON)','Tidak menanyakan status puasa','Tidak menentukan status fisik ASA'],
 tip:'Ucapkan singkatan lalu isinya, misalnya "M, Mallampati: Bapak tolong buka mulut dan julurkan lidah tanpa bersuara". Penguji menilai urutan dan komunikasi.'},
statics:{w:12,
 kasus:[
  'Pasien laki-laki 65 kg akan menjalani anestesi umum dengan intubasi endotrakeal. Siapkan alat STATICS dan jelaskan fungsi setiap alat kepada penguji.',
  'An. F, 6 tahun, BB 20 kg, akan menjalani tonsilektomi dengan anestesi umum intubasi. Siapkan alat STATICS ukuran anak dan jelaskan fungsi setiap alat kepada penguji.',
  'Pasien perempuan 50 kg akan menjalani mastektomi dengan anestesi umum intubasi. Siapkan alat STATICS dan jelaskan fungsi setiap alat kepada penguji.'],
 pp:[],
 viva:[
  ['Apa kepanjangan STATICS?','Scope, Tube, Airway, Tape, Introducer, Connector, Suction.'],
  ['Berapa ukuran ETT untuk dewasa?','Umumnya perempuan 7,0–7,5 mm dan laki-laki 7,5–8,0 mm (diameter dalam). Siapkan juga satu ukuran di bawah dan di atasnya.'],
  ['Bagaimana rumus ukuran ETT anak?','Usia/4 + 4 untuk ETT tanpa cuff, atau usia/4 + 3,5 untuk ETT dengan cuff. Anak 6 tahun: sekitar 5,5 tanpa cuff atau 5,0 dengan cuff.'],
  ['Bagaimana cara menguji cuff ETT?','Kembangkan cuff dengan spuit, periksa tidak bocor dan mengembang simetris, lalu kempiskan kembali sepenuhnya sebelum dipakai.'],
  ['Mengapa ujung stilet tidak boleh melewati ujung ETT?','Untuk mencegah trauma atau perforasi jalan napas saat intubasi.']],
 kr:['Lampu laringoskop tidak diperiksa','Cuff ETT tidak diuji','Suction tidak disiapkan atau tidak diuji','Ujung stilet melewati ujung ETT'],
 tip:'Sebutkan huruf STATICS sambil menunjuk dan mengangkat alatnya, lalu jelaskan fungsinya dalam satu kalimat.'},
mesin:{w:12,
 kasus:[
  'Pagi hari sebelum operasi pertama, lakukan pengecekan mesin anestesi termasuk leak test manual dan otomatis, lalu siapkan ventilator untuk pasien laki-laki dengan BB ideal 68 kg.',
  'Sirkuit napas baru saja diganti setelah operasi sebelumnya. Lakukan pengecekan ulang mesin anestesi dan siapkan ventilator untuk pasien perempuan dengan BB ideal 52 kg.',
  'Anda bertugas di kamar operasi cito malam hari. Lakukan pengecekan mesin anestesi secara lengkap dan siapkan ventilator untuk pasien dewasa dengan BB ideal 60 kg.'],
 pp:[],
 viva:[
  ['Berapa volume tidal untuk BB ideal 68 kg?','6–8 mL/kg BB ideal, yaitu sekitar 410–545 mL.'],
  ['Bagaimana cara leak test manual?','Ventilator mode manual, APL ditutup, Y-piece ditutup, berikan O₂ flush sampai 25–30 cmH₂O dan tahan 10 detik. Tekanan stabil berarti tidak bocor.'],
  ['Apa tanda soda lime sudah habis?','Warnanya berubah (sering menjadi ungu), granula mengeras, dan CO₂ inspirasi pada kapnografi meningkat.'],
  ['Apa fungsi sistem scavenging?','Membuang sisa gas anestesi dari sirkuit ke luar ruangan untuk melindungi petugas.'],
  ['Sebutkan setting awal ventilator untuk dewasa.','VT 6–8 mL/kg BB ideal, RR 10–14 kali/menit, I:E 1:2, PEEP sekitar 5 cmH₂O, FiO₂ sesuai kebutuhan, dan batas tekanan sesuai protokol. Sesuaikan dengan instruksi dokter.']],
 kr:['Tidak melakukan leak test','Vaporizer tidak dalam posisi OFF atau tidak terkunci','Tidak memeriksa sumber O₂','Menyalakan ventilator tanpa uji sebelum dipakai'],
 tip:'Lakukan leak test sambil menyebutkan angka manometer dengan suara jelas, misalnya "tekanan 30, tahan sepuluh detik, stabil".'}
};
return window.CEKLIS.filter(c=>INFO[c.id]).map(c=>{const x=INFO[c.id],it=[],b=[],hdr=[],ilu=[];
 c.fase.forEach(f=>{let g0=null;f.it.forEach((i,k)=>{const h=[];if(k===0)h.push(f.k+'. '+f.n);if(i.g&&i.g!==g0)h.push(i.g);g0=i.g;it.push(i.t);b.push(i.b);hdr.push(h);ilu.push(i)})});
 return {n:'Kampus: '+c.n,ck:c.id,kampus:true,w:x.w,kasus:x.kasus,sk:typeof x.kasus[0]==='string'?x.kasus[0]:x.kasus[0].sk,it,b,hdr,ilu,kr:x.kr,tip:x.tip,pp:x.pp,viva:x.viva,s:['ceklisUNS']}});
})();
