/* Format penilaian praktik Prodi Sarjana Terapan Keperawatan Anestesiologi, Sekolah Vokasi UNS.
   Disalin dari berkas checklist kampus (xlsx). Struktur: fase A–E → butir {t: teks, b: bobot, g: kelompok}.
   Nilai tiap butir 0/1/2; nilai akhir = Σ(bobot × nilai) ÷ 2 (maksimal 100). */
window.SUMBER=window.SUMBER||{};
SUMBER.ceklisUNS={g:'Materi mahasiswa',t:'Format penilaian praktik, Prodi Sarjana Terapan Keperawatan Anestesiologi, Sekolah Vokasi Universitas Sebelas Maret',u:'https://vokasi.uns.ac.id'};
(function(){
const A=[['Mengecek catatan dalam rekam medis',2],['Mengecek urutan prosedur',2],['Menyiapkan peralatan',2]];
const B=[['Mencuci tangan',2],['Memberikan salam dan memperkenalkan diri',2],['Memastikan identitas: cek gelang pasien (nama, TTL, alamat, usia)',2],['Menjelaskan tujuan dan prosedur tindakan',2],['Menanyakan kesediaan pasien',2],['Menjaga privasi pasien',2]];
const E=[['Ketenangan',2],['Ketelitian',2],['Menjaga keamanan pasien dan tenaga kesehatan',2]];
const it=(arr,g)=>arr.map(([t,b])=>({t,b,g:g||''}));
window.CEKLIS=[
{id:'pre-induksi',n:'Pre induction safety',sub:'Tahapan pre anestesi',ikon:'tilik',
 ringkas:'Memastikan pasien, alat, mesin, obat, dan akses vena siap sebelum induksi, lalu verifikasi akhir.',
 catatan:'Pada berkas asli, butir 9 "Menjaga privasi pasien" tidak berbobot dan butir 10 mengulang "Menanyakan kesediaan pasien" dengan bobot 2. Di sini bobot tersebut dipasang pada "Menjaga privasi pasien" agar tiap butir muncul sekali; total tetap 100. Ikuti arahan dosen bila berbeda.',
 fase:[
  {k:'A',n:'Pra interaksi',it:it(A)},
  {k:'B',n:'Fase orientasi',it:it(B)},
  {k:'C',n:'Fase kerja',it:[
   ...it([['Suhu',2],['Denyut nadi',2],['Frekuensi pernapasan',2],['Tekanan darah',2]],'Memeriksa tanda-tanda vital'),
   ...it([['Membaca dan menafsirkan irama EKG pada monitor',7],['Mengidentifikasi disritmia atau kelainan hemodinamik',7]],'Evaluasi hemodinamik dan EKG'),
   ...it([['Scope (laringoskop)',2],['Tube (ETT atau LMA)',2],['Airway (OPA/NPA)',2],['Tape (plester)',2],['Introducer (stilet)',2],['Connector',2],['Suction',2]],'Safety check 1: STATICS'),
   ...it([['Kebocoran sirkuit anestesi',2],['Ketersediaan gas O₂, N₂O, dan udara (air)',2],['Fungsi vaporizer',2]],'Safety check 2: mesin anestesi dan oksigen'),
   ...it([['Kesiapan obat induksi',2],['Ketersediaan analgetik',2],['Ketersediaan obat pelumpuh otot',2],['Ketersediaan obat emergensi (adrenalin, atropin, dll.)',2],['Ketersediaan spuit berlabel',2]],'Safety check 3: obat anestesi dan resusitasi'),
   ...it([['Kepatenan jalur IV atau infus',2],['Kelancaran tetesan',2],['Ukuran kanula vena',2],['Kecukupan cairan praoperasi',2]],'Safety check 4: akses vena dan infus'),
   ...it([['Identitas pasien',2],['Jenis prosedur operasi',2],['Area operasi (site marking)',2],['Kelengkapan dokumen persetujuan (informed consent)',2]],'Verifikasi akhir pre anestesi (pre-induction verification)')]},
  {k:'D',n:'Fase terminasi',it:it([['Menginformasikan kepada pasien bahwa pemeriksaan telah selesai dan memberi edukasi pre anestesi',2],['Merapikan alat',2],['Mencuci tangan',2],['Melakukan dokumentasi',2]])},
  {k:'E',n:'Penampilan selama tindakan',it:it(E)}],
 poin:[['Urutan safety check','1 STATICS → 2 mesin anestesi dan oksigen → 3 obat anestesi dan resusitasi → 4 akses vena dan infus → verifikasi akhir (identitas, prosedur, site marking, informed consent).'],
  ['Bobot terbesar','Membaca irama EKG dan mengenali disritmia atau kelainan hemodinamik masing-masing berbobot 7. Latih membaca irama di monitor.'],
  ['Spuit berlabel','Semua obat yang disiapkan harus berlabel nama dan konsentrasi.']]},
{id:'periksa-pre',n:'Pemeriksaan pasien pre anestesi',sub:'AMPLE, LEMON, MOANS, RODS, 6B, ASA',ikon:'jantung',
 ringkas:'Pengkajian pre anestesi: anamnesis AMPLE, penilaian jalan napas, pemeriksaan 6B, lalu status fisik ASA.',
 catatan:'Pada berkas asli, butir 9 "Menjaga privasi pasien" tidak berbobot dan butir 10 mengulang "Menanyakan kesediaan pasien". Di sini bobotnya dipasang pada "Menjaga privasi pasien"; total tetap 100. Ikuti arahan dosen bila berbeda.',
 fase:[
  {k:'A',n:'Pra interaksi',it:it(A)},
  {k:'B',n:'Fase orientasi',it:it(B)},
  {k:'C',n:'Fase kerja',it:[
   ...it([['Allergies: riwayat alergi obat, makanan, plester, atau lateks serta reaksi yang timbul',3],['Medication: obat yang rutin dikonsumsi (terutama antikoagulan, antihipertensi, antidiabetes, NSAID)',3],['Past medical history: riwayat penyakit, operasi atau anestesi sebelumnya, dan komplikasi anestesi',3],['Last meal: waktu makan dan minum terakhir (status puasa sesuai petunjuk anestesi)',3],['Event leading: kejadian atau alasan utama pasien menjalani pembedahan atau anestesi',3]],'AMPLE'),
   ...it([['Look externally: trauma wajah, mikrognatia, lidah besar, leher pendek, atau ciri lain yang menyulitkan intubasi',3],['Evaluate 3-3-2: bukaan mulut 3 jari, jarak hyoid–mentum 3 jari, jarak thyroid notch–hyoid 2 jari',3],['Mallampati: pasien membuka mulut dan menjulurkan lidah tanpa bersuara, tentukan kelas I–IV',3],['Obstruction: stridor, tumor, hematoma, abses, atau spasme',3],['Neck mobility: fleksi dan ekstensi leher (menunduk dan menengadah)',3]],'LEMON'),
   ...it([['Mask seal (janggut atau kumis)',2],['Obesity or obstruction (obesitas atau sumbatan)',2],['Age (usia lebih dari 55 tahun)',2],['No teeth (ompong)',2],['Stiff or snores (paru kaku atau mendengkur)',2]],'MOANS: penyulit ventilasi bag-valve-mask'),
   ...it([['Restricted mouth opening (bukaan mulut terbatas)',2],['Obstruction (sumbatan)',2],['Disrupted or distorted airway (jalan napas rusak atau berubah bentuk)',2],['Stiff lungs or spine (paru atau tulang belakang kaku)',2]],'RODS: penyulit supraglottic airway (LMA)'),
   ...it([['Breath: pola napas, frekuensi, suara napas (vesikuler, ronki, mengi), kepatenan jalan napas',3],['Blood: suhu dan warna akral, perfusi, bunyi jantung (S1/S2, murmur, gallop), CRT',3],['Brain: tingkat kesadaran (GCS), motorik dan sensorik, refleks pupil, tanda peningkatan TIK',3],['Bladder: eliminasi dan produksi urine, warna, kateter, retensi urine',3],['Bowel: inspeksi abdomen, bising usus, mual atau muntah, kembung, distensi, kebiasaan BAB',3],['Bone and integumen: kekuatan otot, mobilitas sendi, integritas kulit, fraktur, deformitas, edema',3]],'6B'),
   {t:'Menentukan dan mendokumentasikan klasifikasi status fisik ASA (I–VI, tambahan E) berdasarkan temuan pengkajian',b:4,g:'Status fisik ASA'}]},
  {k:'D',n:'Fase terminasi',it:it([['Menginformasikan kepada pasien bahwa pemeriksaan telah selesai',2],['Mencuci tangan',2],['Melakukan dokumentasi',2]])},
  {k:'E',n:'Penampilan selama tindakan',it:it(E)}],
 poin:[['AMPLE','Allergies, Medication, Past medical history, Last meal, Event leading.'],
  ['LEMON (prediksi intubasi sulit)','Look externally, Evaluate 3-3-2, Mallampati, Obstruction, Neck mobility.'],
  ['MOANS (prediksi ventilasi sungkup sulit)','Mask seal, Obesity/obstruction, Age >55, No teeth, Stiff/snores.'],
  ['RODS (prediksi LMA sulit)','Restricted mouth opening, Obstruction, Disrupted/distorted airway, Stiff lungs or spine.'],
  ['Mallampati','Kelas I: palatum mole, fauces, uvula, dan pilar terlihat. II: palatum mole, fauces, uvula. III: palatum mole dan pangkal uvula. IV: palatum mole tidak terlihat.'],
  ['Status fisik ASA','I sehat; II penyakit sistemik ringan; III penyakit sistemik berat; IV penyakit sistemik berat yang mengancam nyawa; V moribund, tidak diharapkan bertahan tanpa operasi; VI mati batang otak untuk donor organ. Tambahkan E untuk operasi darurat.']]},
{id:'statics',n:'Alat STATICS',sub:'Persiapan alat jalan napas',ikon:'misi',
 ringkas:'Menyiapkan dan menjelaskan fungsi setiap alat STATICS sebelum anestesi.',
 fase:[
  {k:'A',n:'Pra interaksi',it:it([['Melihat program terapi pasien',1],['Mengecek urutan prosedur',1],['Menyiapkan peralatan',2]])},
  {k:'B',n:'Fase orientasi',it:it([['Memperkenalkan diri',2],['Menjelaskan tujuan persiapan alat STATICS',2]])},
  {k:'C',n:'Fase kerja',it:[
   ...it([['Menyiapkan stetoskop sesuai ukuran (dewasa/anak)',2],['Menjelaskan fungsi stetoskop',2],['Menyiapkan handle laringoskop (cek ketersediaan baterai)',2],['Menyiapkan blade sesuai ukuran (dewasa/anak)',2],['Mengecek lampu pada blade',2],['Menjelaskan fungsi laringoskop',2]],'S: Scope (stetoskop, laringoskop)'),
   ...it([['Menyiapkan 3 ukuran ETT sesuai kebutuhan pasien (dewasa/anak)',2],['Mengecek kebocoran balon (cuff) ETT',2],['Menjelaskan fungsi ETT',2]],'T: Tube (ETT)'),
   ...it([['OPA: mengukur ukuran dari sudut bibir sampai angulus mandibula',2],['Menjelaskan fungsi OPA',2],['NPA: mengukur ukuran dari pangkal cuping hidung sampai cuping telinga',2],['Menjelaskan fungsi NPA',2],['Menyiapkan BVM sesuai ukuran (dewasa/anak)',2],['Memilih ukuran face mask dan memasangnya pada inflating bag',2],['Menjelaskan fungsi BVM',2],['Menyiapkan sumber oksigen (tabung atau sentral), mengecek humidifier dan tekanan oksigen',2],['Menyiapkan selang oksigen',2],['Menjelaskan fungsi oksigen',2],['Menyiapkan oksimeter sesuai ukuran (dewasa/anak)',2],['Menyambungkan kabel sensor oksimeter ke bedside monitor',2],['Menjelaskan fungsi oksimeter',2]],'A: Airway (OPA, NPA, BVM, oksigen, SpO₂)'),
   ...it([['Menyiapkan tape (plester)',2],['Menjelaskan fungsi tape',2]],'T: Tape (plester)'),
   ...it([['Memilih ukuran stilet (mandrin)',2],['Memasukkan stilet ke dalam ETT',2],['Menjelaskan fungsi stilet',2],['Menyiapkan Magill forceps',2],['Menjelaskan fungsi Magill forceps',2]],'I: Introducer (stilet, Magill forceps)'),
   ...it([['Menyiapkan connector (penghubung ETT–BVM)',2],['Menyiapkan circuit',2],['Menjelaskan fungsi circuit dan connector',2]],'C: Connector'),
   ...it([['Menyiapkan mesin suction',2],['Memilih ukuran kateter suction sesuai pasien (dewasa/anak)',2],['Menjelaskan fungsi suction',2],['Menyiapkan spuit dan menjelaskan fungsinya',2],['Menyiapkan Xylocaine jelly dan menjelaskan fungsinya',2],['Menyiapkan sarung tangan dan menjelaskan fungsinya',2],['Menyiapkan obat anestesi',2],['Menyiapkan obat emergensi',2]],'S: Suction, spuit, sarung tangan, Xylocaine jelly')]},
  {k:'D',n:'Fase terminasi',it:it([['Mengevaluasi kelengkapan alat',2],['Setelah tindakan selesai, membereskan alat dan mencuci tangan',2],['Melakukan dokumentasi',2]])},
  {k:'E',n:'Penampilan selama tindakan',it:it(E)}],
 poin:[['Arti STATICS','Scope, Tube, Airway, Tape, Introducer, Connector, Suction.'],
  ['Ukur OPA','Dari sudut bibir sampai angulus mandibula.'],
  ['Ukur NPA','Dari pangkal cuping hidung sampai cuping telinga.'],
  ['Tube','Siapkan 3 ukuran ETT dan cek kebocoran cuff.'],
  ['Pola butir','Hampir setiap alat dinilai dua kali: menyiapkan, lalu menjelaskan fungsinya. Latih kalimat fungsi tiap alat.']]},
{id:'mesin',n:'Pemakaian mesin anestesi',sub:'Pengecekan mesin, leak test, ventilator',ikon:'kubus',
 ringkas:'Memeriksa sumber gas, flowmeter, vaporizer, sirkuit, leak test manual dan otomatis, soda lime, scavenging, dan ventilator.',
 fase:[
  {k:'A',n:'Pra interaksi',it:it([['Pengecekan rencana tindakan operasi dan teknik anestesi',2],['Pengecekan sistem listrik dan stabilizer (stavol) berfungsi',2]])},
  {k:'B',n:'Fase orientasi',it:it([['Mengidentifikasi tipe dan komponen mesin anestesi (jenis workstation, letak vaporizer, flowmeter, ventilator)',2],['Memastikan mesin hidup atau daya terhubung, serta memeriksa ketersediaan listrik cadangan',2],['Mengenali letak dan kondisi alat pendukung: suction, BVM, breathing circuit, soda lime',2],['Memastikan area kerja aman (tidak ada kebocoran, alat terpasang stabil, area bersih)',2]])},
  {k:'C',n:'Fase kerja',it:[
   {t:'Sumber gas O₂, N₂O, udara: tekanan tabung dalam batas normal, sambungan hose ke gas sentral diperiksa, valve tabung dibuka-tutup untuk memastikan tidak bocor',b:4,g:'Pengecekan mesin anestesi'},
   {t:'Flowmeter: nyalakan O₂, udara, dan N₂O; bola indikator bergerak sesuai aliran (tidak macet)',b:4,g:'Pengecekan mesin anestesi'},
   {t:'Vaporizer: terkunci, level cairan anestetik cukup, posisi OFF, tidak bocor, terpasang pada saluran yang benar',b:4,g:'Pengecekan mesin anestesi'},
   {t:'Pasang dan periksa breathing circuit (corrugated tube, Y-connector, reservoir bag)',b:3,g:'Breathing circuit'},
   ...it([['Tutup rapat Y-piece dengan tangan atau penutup khusus',4],['Pindahkan ventilator ke mode manual dan tutup APL',4],['Berikan O₂ flush, amati pressure gauge hingga 25–30 cmH₂O, tahan 10 detik',4],['Amati reservoir bag: tekanan stabil berarti tidak bocor, tekanan turun berarti ada kebocoran',4]],'Leak test manual'),
   ...it([['Tutup rapat Y-piece dengan tangan atau penutup khusus',4],['Pindahkan ventilator ke mode automatic dan tutup APL',4],['Berikan O₂ flush, amati pressure gauge hingga 25–30 cmH₂O, tahan 10 detik',4],['Amati bellow: tekanan stabil berarti tidak bocor, tekanan turun berarti ada kebocoran',4]],'Leak test otomatis'),
   ...it([['Periksa kondisi soda lime (warna, kelembapan, kekerasan granula)',4],['Cek sistem scavenging: berfungsi, tidak terlalu ketat (risiko tekanan berlebih) dan tidak terlalu longgar (risiko pencemaran ruangan)',4]],'Soda lime dan scavenging'),
   ...it([['Pre-use check: nama, umur, BB, jenis kelamin',2],['Periksa sambungan sirkuit: selang inspirasi, selang ekspirasi, Y-piece, water trap (bila ada), filter HEPA atau HME, reservoir bag (mode manual)',4],['Pasang kabel monitor: NIBP, EKG 3 lead, saturasi oksigen (SpO₂), nadi, suhu',2],['Bellows terpasang benar, tidak kusut atau robek, dan bergerak bebas di dalam tabung',2],['Nyalakan mode ventilator (VCV atau PCV)',4],['Setting parameter: VT 6–8 mL/kg BB ideal, RR dewasa 10–14 kali/menit, I:E 1:2, PEEP awal 3–5 cmH₂O, FiO₂ awal 0,5–1,0, batas tekanan atau alarm tekanan tinggi',5],['Cek kesamaan setelan VT dengan kembang bellow: naik saat ekspirasi, turun saat inspirasi, bergerak stabil dan ritmis',2],['Uji sebelum dipakai: tutup Y-piece, nyalakan ventilator, amati volume sesuai setting dan tekanan puncak; bila tidak sesuai, periksa kembali sirkuit',2]],'Ventilator')]},
  {k:'D',n:'Fase terminasi',it:it([['Mengevaluasi respons pasien',2],['Melakukan dokumentasi',2]])},
  {k:'E',n:'Penampilan selama tindakan',it:it(E)}],
 poin:[['Leak test','Tutup Y-piece → pilih mode (manual: tutup APL) → O₂ flush sampai 25–30 cmH₂O → tahan 10 detik → amati reservoir bag (manual) atau bellow (otomatis). Tekanan turun berarti bocor.'],
  ['Setting awal ventilator','VT 6–8 mL/kg BB ideal, RR 10–14 kali/menit (dewasa), I:E 1:2, PEEP 3–5 cmH₂O, FiO₂ 0,5–1,0.'],
  ['Vaporizer','Terkunci, cairan cukup, posisi OFF, tidak bocor.'],
  ['Bobot terbesar','Leak test manual dan otomatis masing-masing 16 poin (4 langkah × 4). Hafalkan urutannya.']]}
];
/* Soal kuis singkat dari isi format penilaian */
window.CEKLIS_KUIS=[
 ['periksa-pre','Huruf "L" pada AMPLE adalah…',['Last meal','Look externally','Lung sound','Level of consciousness'],0,'AMPLE: Allergies, Medication, Past medical history, Last meal, Event leading.'],
 ['periksa-pre','Pada LEMON, aturan 3-3-2 berarti…',['Bukaan mulut 3 jari, hyoid–mentum 3 jari, thyroid notch–hyoid 2 jari','Bukaan mulut 2 jari, hyoid–mentum 3 jari, leher 3 jari','3 kali percobaan, 3 menit, 2 orang','Mallampati 3, ASA 3, puasa 2 jam'],0,'Evaluate 3-3-2 sesuai format penilaian.'],
 ['periksa-pre','MOANS dipakai untuk memprediksi kesulitan…',['Ventilasi bag-valve-mask','Intubasi','Pemasangan LMA','Anestesi spinal'],0,'MOANS: penyulit ventilasi BVM. LEMON untuk intubasi, RODS untuk LMA.'],
 ['periksa-pre','RODS dipakai untuk memprediksi kesulitan…',['Supraglottic airway (LMA)','Ventilasi sungkup','Krikotirotomi','Ekstubasi'],0,'RODS: Restricted mouth opening, Obstruction, Disrupted airway, Stiff lungs or spine.'],
 ['periksa-pre','Kriteria usia pada MOANS adalah…',['Lebih dari 55 tahun','Lebih dari 40 tahun','Lebih dari 65 tahun','Kurang dari 1 tahun'],0,'Age >55 tahun.'],
 ['periksa-pre','Mallampati kelas IV berarti…',['Palatum mole tidak terlihat','Uvula dan pilar terlihat seluruhnya','Hanya pangkal uvula terlihat','Fauces dan uvula terlihat'],0,'Kelas IV: hanya palatum durum yang terlihat.'],
 ['periksa-pre','Pasien diabetes terkontrol tanpa komplikasi termasuk status fisik ASA…',['II','I','III','IV'],0,'ASA II: penyakit sistemik ringan.'],
 ['periksa-pre','Huruf "E" ditambahkan pada status ASA untuk…',['Operasi darurat','Pasien lanjut usia','Pasien elektif','Pasien dengan EKG abnormal'],0,'E = emergency.'],
 ['periksa-pre','Pemeriksaan GCS, refleks pupil, dan tanda peningkatan TIK termasuk komponen 6B…',['Brain','Breath','Blood','Bone'],0,'Brain (persarafan).'],
 ['periksa-pre','Bobot butir menentukan status fisik ASA pada format pemeriksaan pre anestesi adalah…',['4','2','3','7'],0,'Butir ASA berbobot 4.'],
 ['statics','Kepanjangan STATICS yang benar adalah…',['Scope, Tube, Airway, Tape, Introducer, Connector, Suction','Scope, Tube, Airway, Tension, Intubation, Cuff, Suction','Stetoskop, Tube, Anestesi, Tape, Infus, Circuit, Spuit','Scope, Tracheostomy, Airway, Tube, Introducer, Cuff, Suction'],0,'Scope, Tube, Airway, Tape, Introducer, Connector, Suction.'],
 ['statics','Cara mengukur OPA yang tepat adalah…',['Dari sudut bibir sampai angulus mandibula','Dari cuping hidung sampai cuping telinga','Dari gigi seri sampai dagu','Dari bibir sampai tragus'],0,'OPA: sudut bibir → angulus mandibula.'],
 ['statics','Cara mengukur NPA yang tepat adalah…',['Dari pangkal cuping hidung sampai cuping telinga','Dari sudut bibir sampai angulus mandibula','Dari ujung hidung sampai dagu','Dari lubang hidung sampai sudut mata'],0,'NPA: pangkal cuping hidung → cuping telinga.'],
 ['statics','Berapa ukuran ETT yang disiapkan menurut format STATICS?',['3 ukuran','1 ukuran','2 ukuran','4 ukuran'],0,'Menyiapkan 3 ukuran ETT sesuai kebutuhan pasien.'],
 ['statics','Magill forceps termasuk komponen STATICS…',['Introducer','Connector','Scope','Suction'],0,'I: Introducer (stilet, Magill forceps).'],
 ['statics','Yang dicek pada ETT sebelum dipakai adalah…',['Kebocoran balon (cuff)','Warna ETT','Panjang stilet','Tekanan suction'],0,'Mengecek kebocoran balon/cuff ETT.'],
 ['mesin','Saat leak test, O₂ flush diberikan sampai tekanan…',['25–30 cmH₂O','10–15 cmH₂O','40–50 cmH₂O','5 cmH₂O'],0,'Amati pressure gauge hingga 25–30 cmH₂O.'],
 ['mesin','Tekanan pada leak test ditahan selama…',['10 detik','3 detik','30 detik','1 menit'],0,'Tahan tekanan selama 10 detik.'],
 ['mesin','Pada leak test manual, yang diamati adalah…',['Reservoir bag','Bellow','Vaporizer','Flowmeter'],0,'Manual: reservoir bag. Otomatis: bellow.'],
 ['mesin','Pada leak test otomatis, yang diamati adalah…',['Bellow','Reservoir bag','Soda lime','APL'],0,'Otomatis: bellow.'],
 ['mesin','Tekanan turun saat leak test berarti…',['Ada kebocoran','Sirkuit normal','Soda lime habis','Vaporizer kosong'],0,'Tekanan stabil = tidak bocor; turun = bocor.'],
 ['mesin','Setting awal tidal volume menurut format adalah…',['6–8 mL/kg BB ideal','10–12 mL/kg BB aktual','4 mL/kg BB','15 mL/kg BB ideal'],0,'VT 6–8 mL/kg berat badan ideal.'],
 ['mesin','Rasio I:E awal yang normal adalah…',['1:2','2:1','1:1','1:4'],0,'I:E normal 1:2.'],
 ['mesin','PEEP awal pada setting ventilator adalah…',['3–5 cmH₂O','0 cmH₂O','10–12 cmH₂O','15 cmH₂O'],0,'PEEP awal 3–5 cmH₂O.'],
 ['mesin','Posisi vaporizer saat pengecekan awal harus…',['OFF dan terkunci','Terbuka penuh','Pada 2 vol%','Dilepas dari mesin'],0,'Vaporizer terkunci, cairan cukup, posisi OFF.'],
 ['mesin','Scavenging yang terlalu longgar berisiko…',['Pencemaran ruangan oleh gas anestesi','Tekanan sirkuit berlebih','Soda lime cepat habis','Vaporizer bocor'],0,'Terlalu ketat: tekanan berlebih; terlalu longgar: pencemaran ruangan.'],
 ['pre-induksi','Urutan safety check pre induksi yang benar adalah…',['STATICS → mesin dan oksigen → obat → akses vena → verifikasi akhir','Obat → STATICS → akses vena → mesin → verifikasi','Verifikasi → STATICS → obat → mesin → akses vena','Akses vena → obat → mesin → STATICS → verifikasi'],0,'Safety check 1 sampai 4, lalu verifikasi akhir.'],
 ['pre-induksi','Butir dengan bobot terbesar pada format pre induction safety adalah…',['Membaca irama EKG dan mengidentifikasi disritmia','Mencuci tangan','Memeriksa suhu','Ketersediaan analgetik'],0,'Masing-masing berbobot 7.'],
 ['pre-induksi','Yang dikonfirmasi pada verifikasi akhir pre anestesi adalah…',['Identitas, jenis prosedur, site marking, informed consent','Suhu, nadi, napas, tekanan darah','Scope, tube, airway, tape','Obat induksi dan pelumpuh otot'],0,'Pre-induction verification: identitas, prosedur, area operasi, dokumen persetujuan.'],
 ['*','Nilai akhir pada semua format dihitung dengan…',['Jumlah (bobot × nilai) dibagi 2','Jumlah nilai dibagi jumlah butir','Jumlah bobot dikali 2','Nilai tertinggi dikali bobot'],0,'Σ(B×N) ÷ 2, maksimal 100.'],
 ['*','Nilai 1 pada butir checklist berarti…',['Dilakukan tetapi kurang sempurna','Tidak dilakukan','Dilakukan dengan sempurna','Dilakukan oleh observer'],0,'2 sempurna, 1 kurang sempurna, 0 tidak dilakukan.']
];
})();
