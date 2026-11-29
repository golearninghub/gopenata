/* Cek kesehatan: pemeriksa gejala berbasis aturan (tanpa AI) dan kalkulator kesehatan.
   Hasil berupa tingkat urgensi dan kemungkinan penyebab umum, BUKAN diagnosis.
   Setiap aturan merujuk ke sumber di bawah (kunci kes*). Diperiksa November 2026. */
Object.assign(window.SUMBER=window.SUMBER||{},{
 kes119:{g:'Cek kesehatan',t:'Kemenkes RI: Kejadian gawat darurat medik, laporkan ke 119 (bebas biaya, dari ponsel atau telepon rumah)',u:'https://www.kemkes.go.id/id/kejadian-gawat-darurat-medik-laporkan-ke-119'},
 kesJiwa:{g:'Cek kesehatan',t:'Kemenkes RI: Healing119, dukungan kesehatan jiwa gratis melalui 119 ekstensi 8',u:'https://kemkes.go.id/id/wamenkes-dante-ajak-masyarakat-kenali-gejala-gangguan-jiwa'},
 kesObes:{g:'Cek kesehatan',t:'KMK No. HK.01.07/MENKES/509/2025 tentang PNPK Tata Laksana Obesitas Dewasa (klasifikasi IMT Asia-Pasifik)',u:'https://www.kemkes.go.id/id/pnpk-tata-laksana-obesitas-dewasa'},
 kesWHObmi:{g:'Cek kesehatan',t:'WHO: Obesity and overweight, fact sheet (klasifikasi IMT global)',u:'https://www.who.int/news-room/fact-sheets/detail/obesity-and-overweight'},
 kesHT:{g:'Cek kesehatan',t:'Kemenkes RI: Hipertensi didiagnosis bila TDS ≥140 dan/atau TDD ≥90 mmHg pada lebih dari satu kali kunjungan',u:'https://kemkes.go.id/id/hipertensi-penyebab-utama-penyakit-jantung-gagal-ginjal-dan-stroke'},
 kesPERHI:{g:'Cek kesehatan',t:'PERHI: Konsensus Penatalaksanaan Hipertensi 2021 (update Konsensus 2019)',u:'https://pkmbaruilir.balikpapan.go.id/files/20240902162459917181_6__konsensus-hipertensi-2021.pdf'},
 kesAHA25:{g:'Cek kesehatan',t:'2025 AHA/ACC Guideline for the Prevention, Detection, Evaluation and Management of High Blood Pressure in Adults. Hypertension 2025;82(10):e212–e316',u:'https://www.ahajournals.org/doi/10.1161/HYP.0000000000000249'},
 kesKrisis:{g:'Cek kesehatan',t:'American Heart Association: When to call for help about high blood pressure (krisis hipertensi >180/120)',u:'https://www.heart.org/en/health-topics/high-blood-pressure/understanding-blood-pressure-readings/hypertensive-crisis-when-you-should-call-911-for-high-blood-pressure'},
 kesADA:{g:'Cek kesehatan',t:'ADA: Diagnosis and Classification of Diabetes, Standards of Care in Diabetes—2026. Diabetes Care 2026;49(Suppl 1):S27–S49',u:'https://pmc.ncbi.nlm.nih.gov/articles/PMC12690183'},
 kesNEWS2:{g:'Cek kesehatan',t:'Royal College of Physicians: National Early Warning Score (NEWS) 2',u:'https://www.rcp.ac.uk/resources/national-early-warning-score-news-2/'},
 kesDBD:{g:'Cek kesehatan',t:'CDC: Clinical Care of Dengue, tanda bahaya (warning signs)',u:'https://www.cdc.gov/dengue/hcp/clinical-care/'},
 kesDBDwho:{g:'Cek kesehatan',t:'CDC: Guidelines for Classifying Dengue (klasifikasi WHO 2009)',u:'https://www.cdc.gov/dengue/hcp/clinical-signs/guidelines.html'},
 kesNICE:{g:'Cek kesehatan',t:'NICE NG143: Fever in under 5s, assessment and initial management',u:'https://www.nice.org.uk/guidance/ng143/chapter/Recommendations'},
 kesDehid:{g:'Cek kesehatan',t:'MSF Clinical Guidelines: Dehydration (klasifikasi diadaptasi dari WHO, The Treatment of Diarrhoea, 2005)',u:'https://medicalguidelines.msf.org/en/viewport/CG/english/dehydration-62194197.html'},
 kesStroke:{g:'Cek kesehatan',t:'Tanda stroke BE FAST (AHA/American Stroke Association)',u:'https://www.scripps.org/news_items/6067-stroke-symptoms-know-the-be-fast-warning-signs'},
 kesJantung:{g:'Cek kesehatan',t:'American Heart Association: Warning Signs of a Heart Attack',u:'https://www.heart.org/en/health-topics/heart-attack/warning-signs-of-a-heart-attack'},
 kesTBC:{g:'Cek kesehatan',t:'Kemenkes RI: Apa itu TOSS TBC dan kenali gejala TBC',u:'https://kemkes.go.id/id/apa-itu-toss-tbc-dan-kenali-gejala-tbc'},
 kesPerut:{g:'Cek kesehatan',t:'NHS: Stomach ache, kapan ke IGD',u:'https://www.nhs.uk/conditions/stomach-ache/'},
 kesKepala:{g:'Cek kesehatan',t:'NHS: Headaches, kapan ke IGD',u:'https://www.nhs.uk/conditions/headaches/'},
 kesAnaf:{g:'Cek kesehatan',t:'NHS: Anaphylaxis',u:'https://www.nhs.uk/conditions/anaphylaxis/'},
 kesISK:{g:'Cek kesehatan',t:'NHS: Urinary tract infections (UTIs)',u:'https://www.nhs.uk/conditions/urinary-tract-infections-utis/'}
});

window.KES=(function(){
const LV=[
 {n:'Rawat mandiri di rumah',s:'Keluhan kemungkinan bisa dirawat di rumah. Pantau terus dan periksa bila tidak membaik dalam beberapa hari atau muncul tanda bahaya.'},
 {n:'Periksa ke puskesmas atau dokter',s:'Buat jadwal periksa dalam 1–3 hari, atau lebih cepat bila keluhan memburuk.'},
 {n:'Periksa ke dokter hari ini',s:'Datangi puskesmas, klinik, atau dokter dalam 24 jam. Bila tempat itu tutup, ke IGD.'},
 {n:'Darurat: ke IGD sekarang',s:'Hubungi 119 atau segera ke IGD terdekat. Jangan menyetir sendiri; minta orang lain mengantar.'}
];
/* Tanda bahaya umum: satu saja tercentang berarti darurat. */
const DARURAT=[
 {id:'sadar',t:'Pingsan, tidak sadar, atau sangat sulit dibangunkan',s:'Baringkan miring bila bernapas, longgarkan pakaian, dan jangan beri makan atau minum.'},
 {id:'napas',t:'Sesak napas berat: sulit bicara satu kalimat, bibir atau ujung jari kebiruan',s:'Duduk tegak. Gunakan inhaler atau oksigen bila memang sudah diresepkan.'},
 {id:'dada',t:'Rasa tertekan, diremas, atau nyeri di tengah dada lebih dari beberapa menit, atau hilang lalu kembali',s:'Hentikan aktivitas dan duduk. Jangan menyetir sendiri.',src:'kesJantung'},
 {id:'stroke',t:'Mendadak: keseimbangan hilang, penglihatan kabur atau ganda, wajah mencong, lengan atau tungkai lemah sebelah, atau bicara pelo',s:'Catat jam pertama gejala muncul karena menentukan pengobatan. Jangan beri makan atau minum.',src:'kesStroke'},
 {id:'kejang',t:'Kejang',s:'Jauhkan benda berbahaya, jangan memasukkan apa pun ke mulut, dan miringkan tubuh setelah kejang berhenti.'},
 {id:'darah',t:'Perdarahan hebat yang tidak berhenti, muntah darah, atau BAB hitam pekat',s:'Tekan kuat luka yang berdarah dengan kain bersih.',src:'kesPerut'},
 {id:'alergi',t:'Bibir, lidah, atau tenggorokan tiba-tiba bengkak, atau sesak setelah makanan, obat, atau sengatan',s:'Gunakan auto-injector adrenalin bila punya. Berbaring dengan kaki diangkat; duduk bila sulit bernapas.',src:'kesAnaf'},
 {id:'kepala',t:'Sakit kepala mendadak yang sangat hebat, seperti yang terburuk seumur hidup',s:'Jangan minum obat dan menunggu; segera periksa.',src:'kesKepala'},
 {id:'cedera',t:'Cedera berat: kecelakaan, jatuh dari ketinggian, luka bakar luas, atau benturan kepala lalu muntah atau mengantuk',s:'Jangan memindahkan korban dengan dugaan cedera leher atau punggung kecuali ada bahaya.'},
 {id:'jiwa',t:'Pikiran ingin mengakhiri hidup atau menyakiti diri sendiri',s:'Anda tidak harus menghadapinya sendirian. Hubungi Healing119 di 119 ekstensi 8 (gratis, 24 jam) atau chat lewat healing119.id. Bila merasa dalam bahaya sekarang, ke IGD terdekat dan minta orang yang dipercaya menemani.',src:'kesJiwa'}
];
/* q: tipe 'cek' (lv bila dicentang), 'pilih' (o:[label,lv,alasan,kode]), 'angka' (fn mengembalikan [lv,alasan]). */
const K=[
{id:'demam',n:'Demam',base:0,hamil:2,
 q:[{id:'suhu',tipe:'angka',t:'Suhu tertinggi yang terukur (°C)',ph:'kosongkan bila belum diukur',fn:(v,c)=>v<=35?[3,'Suhu 35 °C atau kurang (terlalu rendah) adalah tanda bahaya.']:c.bulan<3&&v>=38?[3,'Bayi di bawah 3 bulan dengan suhu 38 °C atau lebih termasuk kelompok berisiko tinggi.']:c.bulan<6&&v>=39?[2,'Bayi 3–6 bulan dengan suhu 39 °C atau lebih termasuk risiko menengah.']:v>=40?[2,'Suhu 40 °C atau lebih.']:[0]},
  {id:'lama',tipe:'pilih',t:'Sudah berapa hari demam?',o:[['Kurang dari 3 hari',0],['3–7 hari',2,'Demam 3 hari atau lebih perlu diperiksa, termasuk cek darah bila dicurigai demam berdarah.'],['Lebih dari 7 hari',2,'Demam lebih dari 7 hari perlu dicari penyebabnya, misalnya tifoid atau infeksi lain.']]},
  {t:'Nyeri perut hebat, atau perut nyeri saat ditekan',lv:3,w:'Tanda bahaya demam berdarah.'},
  {t:'Muntah terus-menerus (misalnya 3 kali atau lebih dalam 1 jam)',lv:3,w:'Tanda bahaya demam berdarah.'},
  {t:'Mimisan, gusi berdarah, BAB hitam, atau haid jauh lebih banyak dari biasanya',lv:3,w:'Perdarahan mukosa adalah tanda bahaya demam berdarah.'},
  {t:'Sangat lemas, gelisah, atau tampak bingung',lv:3,w:'Lemas atau gelisah adalah tanda bahaya.'},
  {t:'Tangan dan kaki dingin, atau hampir tidak buang air kecil',lv:3,w:'Bisa menjadi tanda syok.'},
  {t:'Leher kaku, silau terhadap cahaya, atau sakit kepala hebat',lv:3,w:'Perlu menyingkirkan meningitis.'},
  {t:'Bintik merah keunguan yang tidak memudar saat ditekan gelas',lv:3,w:'Ruam yang tidak memudar disertai demam adalah tanda bahaya.'},
  {t:'Sesak napas atau napas cepat',lv:2,w:'Demam dengan sesak perlu diperiksa, misalnya pneumonia.'},
  {t:'Tidak mau minum atau tidak mau menyusu (anak)',lv:2,w:'Asupan cairan anak berkurang.'},
  {t:'Baru dari daerah endemis malaria dalam sebulan terakhir',lv:2,w:'Perlu tes malaria hari ini.'}],
 kem:['Infeksi virus seperti flu atau common cold (paling sering).','Demam berdarah dengue, terutama bila demam tinggi mendadak, nyeri kepala hebat, nyeri belakang mata, nyeri otot dan sendi, atau ruam.','Tifoid, terutama bila demam lebih dari seminggu dengan gangguan pencernaan.','Infeksi saluran kemih bila ada nyeri berkemih atau nyeri pinggang.','Influenza atau COVID-19 bila disertai batuk dan nyeri tenggorokan.','Malaria bila baru dari daerah endemis.'],
 rawat:['Minum cukup: air putih, oralit, sup, atau jus.','Istirahat dan pakai pakaian tipis.','Parasetamol dapat menurunkan demam; ikuti dosis pada label.','Bila dicurigai demam berdarah, hindari ibuprofen dan aspirin karena meningkatkan risiko perdarahan.','Ukur dan catat suhu setiap beberapa jam.','Waspadai saat demam mulai turun (sekitar hari ke-3 sampai ke-7): tanda bahaya demam berdarah justru sering muncul di fase ini.'],
 src:['kesDBD','kesDBDwho','kesNICE']},
{id:'batuk',n:'Batuk, pilek, sakit tenggorokan',base:0,hamil:1,
 q:[{id:'lama',tipe:'pilih',t:'Sudah berapa lama batuk?',o:[['Tidak batuk atau kurang dari 2 minggu',0],['2 minggu atau lebih',1,'Batuk 2 minggu atau lebih perlu diperiksa ke puskesmas untuk skrining TBC.']]},
  {t:'Keringat malam tanpa aktivitas, berat badan turun tanpa diet, atau nafsu makan hilang',lv:1,w:'Termasuk gejala TBC menurut Kemenkes.'},
  {t:'Tinggal serumah dengan penderita TBC',lv:1,w:'Kontak serumah dianjurkan diperiksa.'},
  {t:'Batuk berdarah',lv:2,w:'Batuk darah perlu diperiksa hari ini.'},
  {t:'Demam tinggi disertai napas cepat atau nyeri dada saat menarik napas',lv:2,w:'Perlu menyingkirkan pneumonia.'},
  {t:'Sulit menelan ludah sampai ngiler, atau mulut sulit dibuka',lv:3,w:'Bisa menandakan sumbatan atau abses di tenggorokan.'}],
 kem:['Common cold atau infeksi saluran napas atas karena virus (paling sering).','Influenza atau COVID-19.','Faringitis (radang tenggorokan).','Rinitis alergi bila sering bersin, hidung gatal, dan dipicu debu.','TBC bila batuk 2 minggu atau lebih, keringat malam, dan berat badan turun.','Pneumonia bila disertai demam tinggi dan sesak.'],
 rawat:['Istirahat dan minum air hangat yang cukup.','Madu dapat meredakan batuk pada dewasa dan anak di atas 1 tahun. Jangan beri madu pada bayi di bawah 1 tahun.','Berkumur dengan air garam hangat untuk sakit tenggorokan.','Pakai masker, tutup mulut saat batuk, dan cuci tangan agar tidak menular.','Pilek karena virus tidak membutuhkan antibiotik; gunakan antibiotik hanya sesuai resep.'],
 src:['kesTBC']},
{id:'sesak',n:'Sesak napas',base:2,hamil:2,
 q:[{id:'spo2',tipe:'angka',t:'SpO₂ saat istirahat (%), bila punya oksimeter',ph:'opsional',fn:v=>v<=91?[3,'SpO₂ 91% atau kurang (skor 3 pada NEWS2).']:v<=93?[2,'SpO₂ 92–93% lebih rendah dari normal.']:[0]},
  {id:'rr',tipe:'angka',t:'Frekuensi napas per menit, bila bisa dihitung',ph:'opsional',fn:v=>v>=25||v<=8?[3,'Frekuensi napas 25 kali per menit atau lebih, atau 8 atau kurang (skor 3 pada NEWS2).']:v>=21?[2,'Frekuensi napas 21–24 kali per menit.']:[0]},
  {t:'Sesak saat istirahat, atau makin berat dengan cepat',lv:3,w:'Sesak yang memburuk cepat perlu ditangani segera.'},
  {t:'Muncul mendadak dengan nyeri dada tajam, terutama setelah lama tidak bergerak, operasi, atau tungkai bengkak sebelah',lv:3,w:'Perlu menyingkirkan emboli paru.'},
  {t:'Penderita asma: inhaler pelega tidak membantu',lv:3,w:'Serangan asma yang tidak membaik.'},
  {t:'Sesak bertambah saat berbaring atau terbangun malam karena sesak, disertai kaki bengkak',lv:2,w:'Perlu menyingkirkan gagal jantung.'}],
 kem:['Serangan asma atau PPOK kambuh.','Pneumonia atau infeksi paru lain.','Reaksi alergi berat (anafilaksis).','Gagal jantung bila sesak saat berbaring dan kaki bengkak.','Emboli paru bila mendadak dengan nyeri dada.','Anemia.','Serangan panik; penyebab fisik tetap perlu disingkirkan dahulu.'],
 rawat:['Duduk tegak dan longgarkan pakaian.','Gunakan inhaler atau obat sesuai rencana dari dokter bila punya.','Jauhi asap rokok, debu, dan pemicu alergi.'],
 src:['kesNEWS2','kesAnaf']},
{id:'dada',n:'Nyeri dada',base:2,hamil:2,
 q:[{t:'Rasa tertekan, diremas, atau penuh di tengah dada lebih dari beberapa menit, atau hilang lalu kembali',lv:3,w:'Gejala khas serangan jantung.'},
  {t:'Nyeri menjalar ke lengan, punggung, leher, rahang, atau perut atas',lv:3,w:'Gejala serangan jantung.'},
  {t:'Disertai sesak, keringat dingin, mual, atau kepala terasa ringan',lv:3,w:'Gejala penyerta serangan jantung.'},
  {t:'Disertai jantung berdebar sangat cepat atau tidak teratur',lv:3,w:'Gejala penyerta serangan jantung.'},
  {t:'Nyeri mendadak sangat hebat seperti robek, tembus ke punggung',lv:3,w:'Perlu menyingkirkan diseksi aorta.'}],
 kem:['Sindrom koroner akut (serangan jantung).','Refluks asam lambung (GERD) atau maag: rasa terbakar di ulu hati setelah makan atau saat berbaring.','Nyeri otot atau tulang rawan dada: nyeri bertambah saat ditekan atau bergerak.','Radang selaput paru atau pneumonia: nyeri tajam saat menarik napas, sering disertai demam dan batuk.','Emboli paru.','Serangan panik.'],
 rawat:['Hentikan aktivitas dan duduk beristirahat.','Jangan menyetir sendiri ke fasilitas kesehatan.','Jangan menyimpulkan nyeri dada sebagai maag sebelum jantung diperiksa (EKG).','Perempuan, lansia, dan penderita diabetes bisa mengalami serangan jantung dengan gejala tidak khas, misalnya hanya sesak, mual, atau lelah.'],
 src:['kesJantung']},
{id:'kepala',n:'Sakit kepala',base:0,hamil:1,
 q:[{t:'Muncul mendadak dan sangat hebat',lv:3,w:'Sakit kepala mendadak sangat hebat adalah tanda bahaya.'},
  {t:'Disertai demam tinggi, leher kaku, silau, atau ruam',lv:3,w:'Perlu menyingkirkan meningitis.'},
  {t:'Disertai bicara pelo, wajah mencong, lengan atau tungkai lemah, atau gangguan penglihatan mendadak',lv:3,w:'Tanda stroke (BE FAST).'},
  {t:'Disertai bingung, sangat mengantuk, pingsan, atau kejang',lv:3,w:'Gangguan kesadaran adalah tanda bahaya.'},
  {t:'Mata merah disertai nyeri mata hebat',lv:3,w:'Perlu pemeriksaan mata segera.'},
  {t:'Sedang hamil (paruh kedua) dengan pandangan kabur atau wajah dan tangan bengkak',lv:3,w:'Perlu menyingkirkan preeklamsia.'},
  {t:'Muncul dalam 5 hari setelah benturan kepala',lv:2,w:'Sakit kepala setelah cedera kepala perlu diperiksa.'},
  {t:'Nyeri rahang saat mengunyah, kulit kepala nyeri, atau penglihatan kabur atau ganda',lv:2,w:'Perlu diperiksa hari ini.'},
  {t:'Tekanan darah 180/120 mmHg atau lebih',lv:2,w:'Tekanan darah sangat tinggi.'},
  {t:'Makin sering atau makin berat dari minggu ke minggu',lv:1,w:'Pola sakit kepala berubah.'},
  {t:'Minum obat sakit kepala lebih dari 10 hari per bulan',lv:1,w:'Obat yang terlalu sering dapat memicu sakit kepala.'}],
 kem:['Sakit kepala tipe tegang (paling sering): seperti diikat, di kedua sisi.','Migrain: berdenyut, sering satu sisi, disertai mual, silau, atau tidak tahan bising.','Kurang tidur, kurang minum, telat makan, atau stres.','Flu, sinusitis, atau demam.','Sakit kepala akibat terlalu sering minum obat pereda nyeri.','Tekanan darah sangat tinggi.'],
 rawat:['Istirahat di ruangan tenang dan redup.','Minum air cukup dan makan teratur.','Pereda nyeri yang dijual bebas boleh dipakai sesuai label, tetapi batasi sekitar 10 hari per bulan.','Kompres hangat atau dingin di kepala atau leher.','Catat pemicu di buku harian sakit kepala.'],
 src:['kesKepala','kesStroke']},
{id:'diare',n:'Diare atau muntah',base:0,hamil:1,
 q:[{id:'ku',tipe:'pilih',t:'Keadaan umum',o:[['Baik, sadar penuh',0,'','A'],['Gelisah atau rewel',0,'','B'],['Lemas sekali, sulit dibangunkan, atau tidak sadar',0,'','C']]},
  {id:'mata',tipe:'pilih',t:'Mata',o:[['Normal',0,'','A'],['Cekung',0,'','B'],['Sangat cekung dan kering',0,'','C']]},
  {id:'haus',tipe:'pilih',t:'Rasa haus dan minum',o:[['Minum biasa, tidak haus',0,'','A'],['Haus, minum dengan lahap',0,'','B'],['Malas minum atau tidak bisa minum',0,'','C']]},
  {id:'kulit',tipe:'pilih',t:'Cubit kulit perut lalu lepaskan (kurang andal pada lansia)',o:[['Kembali cepat',0,'','A'],['Kembali lambat',0,'','B'],['Kembali sangat lambat, lebih dari 2 detik',0,'','C']]},
  {t:'Muntah darah, atau muntahan seperti ampas kopi atau berwarna hijau',lv:3,w:'Tanda bahaya.'},
  {t:'Penderita diabetes yang terus muntah',lv:3,w:'Muntah pada penderita diabetes perlu ditangani segera.'},
  {t:'Muntah terus sehingga tidak ada cairan yang bisa masuk',lv:2,w:'Risiko dehidrasi tinggi.'},
  {t:'Ada darah di tinja',lv:2,w:'Diare berdarah (disentri) perlu diperiksa dan diobati.'},
  {t:'Diare lebih dari 14 hari',lv:1,w:'Diare persisten perlu dicari penyebabnya.'}],
 hitung:(jaw)=>{const k=['ku','mata','haus','kulit'].map(x=>jaw[x]).filter(Boolean),c=k.filter(x=>x==='C').length,b=k.filter(x=>x!=='A').length;return c>=2?[3,'Dehidrasi berat menurut klasifikasi WHO (2 tanda atau lebih di kolom berat).']:b>=2?[2,'Ada dehidrasi menurut klasifikasi WHO (2 tanda atau lebih).']:[0]},
 kem:['Gastroenteritis karena virus (paling sering).','Keracunan makanan.','Infeksi bakteri atau disentri bila tinja berdarah.','Kolera bila diare cair sangat banyak.','Efek samping obat, misalnya antibiotik.','Intoleransi makanan.'],
 rawat:['Minum oralit sedikit-sedikit tetapi sering, terutama setiap kali BAB cair atau muntah.','Tetap makan dalam porsi kecil; bayi tetap diberi ASI.','Anak dengan diare: berikan oralit dan zinc sesuai anjuran tenaga kesehatan.','Cuci tangan dengan sabun dan jaga kebersihan makanan serta air minum.','Hindari obat antidiare tanpa saran tenaga kesehatan, terutama pada anak atau bila tinja berdarah.'],
 src:['kesDehid','kesPerut']},
{id:'perut',n:'Nyeri perut',base:0,hamil:2,
 q:[{t:'Nyeri muncul mendadak dan sangat hebat',lv:3,w:'Nyeri perut mendadak dan hebat adalah tanda bahaya.'},
  {t:'Perut sakit sekali saat disentuh, atau terasa keras',lv:3,w:'Bisa menandakan peradangan rongga perut.'},
  {t:'Muntah darah, muntahan seperti ampas kopi, atau BAB hitam lengket',lv:3,w:'Tanda perdarahan saluran cerna.'},
  {t:'Tidak bisa BAB maupun buang angin, perut kembung, dan muntah',lv:3,w:'Perlu menyingkirkan sumbatan usus.'},
  {t:'Tidak bisa buang air kecil',lv:3,w:'Perlu ditangani segera.'},
  {t:'Telat haid atau mungkin hamil, disertai nyeri perut bawah atau flek',lv:3,w:'Perlu menyingkirkan kehamilan ektopik.'},
  {t:'Nyeri pindah ke perut kanan bawah dan makin berat',lv:2,w:'Perlu menyingkirkan radang usus buntu.'},
  {t:'Disertai demam',lv:2,w:'Nyeri perut dengan demam perlu diperiksa.'},
  {t:'Kulit atau bagian putih mata menguning',lv:2,w:'Bisa berkaitan dengan hati atau saluran empedu.'},
  {t:'Nyeri hilang-timbul dari pinggang menjalar ke selangkangan',lv:2,w:'Perlu menyingkirkan batu saluran kemih.'},
  {t:'Nyeri atau kembung yang tidak hilang atau terus kambuh',lv:1,w:'Keluhan berulang perlu diperiksa.'},
  {t:'Berat badan turun tanpa sebab atau sulit menelan makanan',lv:1,w:'Perlu diperiksa.'}],
 kem:['Maag (dispepsia) atau gastritis: perih atau penuh di ulu hati.','Gastroenteritis bila disertai diare dan muntah.','Sembelit atau perut kembung karena gas.','Nyeri haid.','Radang usus buntu: nyeri di sekitar pusar lalu pindah ke kanan bawah.','Batu empedu, batu ginjal, atau infeksi saluran kemih.','Kehamilan ektopik pada perempuan yang telat haid.'],
 rawat:['Makan porsi kecil; hindari makanan pedas, berlemak, kopi, dan alkohol.','Kompres hangat di perut dapat membantu nyeri haid atau kram.','Minum cukup bila ada diare atau muntah.','Hindari pereda nyeri golongan NSAID seperti ibuprofen bila ada maag, kecuali disarankan tenaga kesehatan.'],
 src:['kesPerut']},
{id:'pusing',n:'Pusing atau lemas',base:0,hamil:1,
 q:[{t:'Pingsan, terutama saat beraktivitas atau disertai nyeri dada atau berdebar',lv:3,w:'Pingsan dengan keluhan jantung perlu ditangani segera.'},
  {t:'Pusing berputar disertai sakit kepala hebat, sulit berjalan, atau bicara pelo',lv:3,w:'Perlu menyingkirkan stroke.'},
  {t:'Penderita diabetes dengan gula darah di bawah 54 mg/dL, atau tampak bingung',lv:3,w:'Hipoglikemia berat.'},
  {t:'Jantung berdebar sangat cepat atau tidak teratur saat istirahat',lv:2,w:'Irama jantung perlu diperiksa.'},
  {t:'BAB hitam atau tampak sangat pucat',lv:2,w:'Perlu menyingkirkan perdarahan atau anemia berat.'},
  {t:'Muntah terus atau tidak bisa minum',lv:2,w:'Risiko dehidrasi.'},
  {t:'Lemas lebih dari 2 minggu tanpa sebab jelas, atau haid sangat banyak',lv:1,w:'Perlu cek darah, misalnya anemia.'}],
 kem:['Kurang minum (dehidrasi) atau telat makan.','Tekanan darah turun saat berdiri tiba-tiba (hipotensi ortostatik).','Anemia: pucat, cepat lelah, berdebar.','Gula darah rendah, terutama pada pengguna obat diabetes.','Vertigo posisi (BPPV): pusing berputar singkat saat menoleh atau berbaring.','Kurang tidur, stres, atau cemas.','Efek samping obat.'],
 rawat:['Segera duduk atau berbaring saat pusing agar tidak jatuh, lalu bangun perlahan.','Minum air dan makan camilan bila belum makan.','Pengguna obat diabetes: cek gula darah bila bisa. Bila di bawah 70 mg/dL, minum atau makan 15 g gula sederhana lalu cek ulang 15 menit kemudian.'],
 src:['kesADA','kesStroke']},
{id:'kulit',n:'Ruam atau gatal',base:0,hamil:1,
 q:[{t:'Bibir, lidah, atau tenggorokan bengkak, suara serak, atau sesak',lv:3,w:'Tanda anafilaksis.'},
  {t:'Bintik merah keunguan yang tidak memudar saat ditekan gelas, disertai demam',lv:3,w:'Tanda bahaya infeksi berat.'},
  {t:'Kulit melepuh luas atau mengelupas, terutama setelah obat baru, atau ada luka di mulut dan mata',lv:3,w:'Perlu menyingkirkan reaksi obat berat.'},
  {t:'Kulit merah, panas, bengkak, dan nyeri yang meluas',lv:2,w:'Perlu menyingkirkan selulitis.'},
  {t:'Ruam disertai demam tinggi',lv:2,w:'Perlu diperiksa hari ini.'},
  {t:'Ruam muncul setelah mulai obat baru',lv:2,w:'Bisa alergi obat; jangan lanjutkan tanpa saran tenaga kesehatan.'},
  {t:'Gatal hebat terutama malam hari, dan orang serumah juga gatal',lv:1,w:'Perlu menyingkirkan skabies.'},
  {t:'Ruam tidak membaik setelah 1–2 minggu',lv:1,w:'Perlu diperiksa.'}],
 kem:['Biduran (urtikaria) karena alergi makanan, obat, atau tidak diketahui.','Dermatitis kontak karena sabun, deterjen, kosmetik, atau logam.','Infeksi jamur kulit di area lembap.','Skabies: gatal malam hari dan menular di satu rumah atau asrama.','Cacar air atau campak bila disertai demam.','Gigitan serangga.','Alergi obat.'],
 rawat:['Hindari pemicu yang dicurigai dan jangan menggaruk.','Kompres dingin dan pakai pelembap tanpa pewangi.','Antihistamin yang dijual bebas dapat meredakan gatal; ikuti dosis pada label.','Jaga kulit tetap kering, terutama di lipatan kulit.'],
 src:['kesAnaf','kesKepala']},
{id:'kemih',n:'Nyeri saat buang air kecil',base:1,hamil:2,
 q:[{t:'Bingung, sangat mengantuk, atau sulit bicara',lv:3,w:'Bisa menandakan infeksi berat (sepsis).'},
  {t:'Tidak bisa buang air kecil sama sekali, perut bawah penuh dan nyeri',lv:3,w:'Retensi urine perlu ditangani segera.'},
  {t:'Demam, menggigil, atau suhu sangat rendah',lv:2,w:'Bisa menandakan infeksi ginjal.'},
  {t:'Nyeri pinggang atau punggung di bawah tulang rusuk',lv:2,w:'Bisa menandakan infeksi ginjal.'},
  {t:'Ada darah dalam urine',lv:2,w:'Perlu diperiksa hari ini.'},
  {t:'Memakai kateter, atau sering kambuh (2 kali dalam 6 bulan)',lv:2,w:'Perlu penanganan dokter.'},
  {t:'Keputihan tidak biasa atau berisiko infeksi menular seksual',lv:1,w:'Perlu pemeriksaan.'}],
 kem:['Sistitis (infeksi kandung kemih): anyang-anyangan, nyeri saat berkemih, urine keruh.','Infeksi ginjal bila disertai demam dan nyeri pinggang.','Batu saluran kemih.','Infeksi menular seksual.','Kurang minum: urine pekat dan berbau.'],
 rawat:['Minum air cukup sampai urine berwarna kuning jernih.','Jangan menahan buang air kecil.','Basuh dari depan ke belakang setelah buang air.','Parasetamol dapat meredakan nyeri.','Antibiotik hanya sesuai resep dan dihabiskan sesuai anjuran.'],
 src:['kesISK']},
{id:'jiwa',n:'Cemas, sedih, atau sulit tidur',base:0,hamil:1,
 q:[{t:'Pikiran ingin mengakhiri hidup atau menyakiti diri sendiri',lv:3,w:'Anda layak mendapat dukungan sekarang juga.',jiwa:1},
  {t:'Mendengar atau melihat hal yang tidak dialami orang lain, atau merasa sangat curiga',lv:2,w:'Perlu pemeriksaan kesehatan jiwa.'},
  {t:'Sedih, hampa, atau kehilangan minat hampir setiap hari selama 2 minggu atau lebih',lv:1,w:'Perlu konsultasi dengan tenaga kesehatan.'},
  {t:'Cemas berlebihan yang sulit dikendalikan',lv:1,w:'Perlu konsultasi dengan tenaga kesehatan.'},
  {t:'Sulit tidur, sulit konsentrasi, atau tidak bisa menjalani kegiatan sehari-hari',lv:1,w:'Keluhan mengganggu fungsi sehari-hari.'}],
 kem:['Stres karena beban kuliah, kerja, atau masalah pribadi.','Gangguan cemas.','Depresi.','Gangguan tidur.','Masalah fisik yang juga perlu diperiksa, misalnya gangguan tiroid atau anemia.'],
 rawat:['Ceritakan kepada orang yang Anda percaya.','Jaga tidur, makan, dan aktivitas fisik ringan setiap hari.','Batasi kafein, alkohol, dan begadang.','Konsultasi ke puskesmas; banyak puskesmas memiliki layanan kesehatan jiwa.','Healing119 (119 ekstensi 8) memberi dukungan psikologis gratis 24 jam.'],
 src:['kesJiwa']}
];
const KRONIS=[['dm','Diabetes'],['jantung','Penyakit jantung'],['ginjal','Penyakit ginjal'],['paru','Asma atau penyakit paru kronis'],['imun','Daya tahan tubuh lemah (kemoterapi, HIV, obat steroid jangka panjang)']];
return {LV,DARURAT,K,KRONIS};
})();

window.AH_KESEHATAN=function(){
const {$,esc,src}=AH;const root=$('#kesRoot');if(!root)return;
const {LV,DARURAT,K,KRONIS}=KES;
let tab='gejala',st=null;
const riw=()=>DB.get('kes_riwayat',[]);
const simpan=(j,r,lv)=>{const a=[{w:new Date().toISOString(),j,r,lv}].concat(riw()).slice(0,60);DB.set('kes_riwayat',a)};
const sumber=ks=>{const k=[...new Set(ks)].filter(x=>SUMBER[x]);return k.length?`<p class="src">Sumber: ${k.map(x=>`<a href="${esc(SUMBER[x].u)}" target="_blank" rel="noopener">${esc(SUMBER[x].t)}</a>`).join('; ')}</p>`:''};
const fx=(n,d=1)=>n.toFixed(d).replace('.',',');
const num=v=>{const n=parseFloat(String(v).replace(',','.'));return isFinite(n)?n:null};
const salin=t=>{const ok=()=>flash('Ringkasan disalin.');if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(t).then(ok,()=>alt());else alt();function alt(){const x=document.createElement('textarea');x.value=t;document.body.appendChild(x);x.select();try{document.execCommand('copy');ok()}catch(e){}x.remove()}};
function flash(m){const el=root.querySelector('.kflash');if(el){el.textContent=m;el.hidden=false;clearTimeout(el._t);el._t=setTimeout(()=>el.hidden=true,2600)}}

function shell(){
 root.innerHTML=`<div class="kwarn"><div><b>Bukan pengganti dokter.</b> Hasil di halaman ini adalah panduan awal berdasarkan pedoman resmi, bukan diagnosis. Bila ragu, periksakan diri.</div><div class="kcall"><a class="btn sm" href="tel:119">Darurat 119</a><a class="btn sm ghost" href="tel:119">Kesehatan jiwa: 119 ekst. 8</a></div></div>
 <div class="chips" id="kesTabs"><button data-kt="gejala" aria-pressed="${tab==='gejala'}">Cek gejala</button><button data-kt="kalk" aria-pressed="${tab==='kalk'}">Kalkulator kesehatan</button><button data-kt="riw" aria-pressed="${tab==='riw'}">Riwayat saya</button></div>
 <p class="kflash" hidden></p><div id="kesBody"></div>`;
 $('#kesTabs').onclick=e=>{const b=e.target.closest('[data-kt]');if(!b)return;tab=b.dataset.kt;[...$('#kesTabs').children].forEach(x=>x.setAttribute('aria-pressed',x===b));tampil()};
 tampil()}
function tampil(){if(tab==='gejala')gejala();else if(tab==='kalk')kalk();else riwayat()}
const body=()=>$('#kesBody');

/* ---------- CEK GEJALA ---------- */
function gejala(){if(!st)st={step:1,dar:[],prof:{u:'',sat:'tahun',jk:'',hamil:false,kr:[]},pilih:[],jaw:{}};
 if(st.step===1)langkah1();else if(st.step===2)langkah2();else if(st.step===3)langkah3();else hasil()}
const prog=n=>`<div class="ksteps">${['Tanda bahaya','Tentang Anda','Keluhan','Pertanyaan lanjutan','Hasil'].map((s,i)=>`<span class="${i+1<n?'done':i+1===n?'on':''}">${i+1}. ${s}</span>`).join('')}</div>`;

function langkah1(){body().innerHTML=prog(1)+`<div class="card pad"><h3>Apakah saat ini ada salah satu kondisi berikut?</h3><p class="muted">Centang bila ada. Bila tidak ada, lanjutkan.</p><div class="kq">${DARURAT.map(d=>`<label class="chk"><input type="checkbox" value="${d.id}" ${st.dar.includes(d.id)?'checked':''}> ${esc(d.t)}</label>`).join('')}</div>
 <div class="btns"><button id="k1">Lanjut</button></div></div>`;
 $('#k1').onclick=()=>{st.dar=[...body().querySelectorAll('input:checked')].map(x=>x.value);if(st.dar.length){st.step=5;st.darurat=true;hasil()}else{st.darurat=false;st.step=2;langkah2()}}}

function langkah2(){const p=st.prof;body().innerHTML=prog(2)+`<div class="card pad"><h3>Tentang orang yang diperiksa</h3><p class="muted">Usia dan kondisi tertentu mengubah tingkat urgensi.</p>
 <div class="row"><div><label for="kU">Usia</label><input id="kU" type="number" min="0" inputmode="decimal" value="${esc(p.u)}" placeholder="contoh: 21"></div><div><label for="kSat">Satuan</label><select id="kSat"><option value="tahun" ${p.sat==='tahun'?'selected':''}>tahun</option><option value="bulan" ${p.sat==='bulan'?'selected':''}>bulan</option></select></div><div><label for="kJK">Jenis kelamin</label><select id="kJK"><option value="">Pilih</option><option value="P" ${p.jk==='P'?'selected':''}>Perempuan</option><option value="L" ${p.jk==='L'?'selected':''}>Laki-laki</option></select></div></div>
 <label class="chk" id="kHamilW" ${p.jk==='P'?'':'hidden'}><input type="checkbox" id="kHamil" ${p.hamil?'checked':''}> Sedang hamil</label>
 <label style="margin-top:16px">Penyakit yang sudah ada</label><div class="kq">${KRONIS.map(([k,n])=>`<label class="chk"><input type="checkbox" value="${k}" ${p.kr.includes(k)?'checked':''}> ${esc(n)}</label>`).join('')}</div>
 <p class="fieldfb no" id="k2e"></p><div class="btns"><button class="ghost" id="k2b">Kembali</button><button id="k2">Lanjut</button></div></div>`;
 $('#kJK').onchange=e=>{$('#kHamilW').hidden=e.target.value!=='P'};
 $('#k2b').onclick=()=>{st.step=1;langkah1()};
 $('#k2').onclick=()=>{const u=num($('#kU').value);if(u===null||u<0||u>120){$('#k2e').textContent='Isi usia terlebih dahulu.';return}
  Object.assign(p,{u:$('#kU').value,sat:$('#kSat').value,jk:$('#kJK').value,hamil:$('#kJK').value==='P'&&$('#kHamil').checked,kr:[...body().querySelectorAll('.kq input:checked')].map(x=>x.value)});st.step=3;langkah3()}}

function langkah3(){body().innerHTML=prog(3)+`<div class="card pad"><h3>Apa keluhan utamanya?</h3><p class="muted">Boleh pilih lebih dari satu.</p><div class="kpick">${K.map(k=>`<button data-k="${k.id}" aria-pressed="${st.pilih.includes(k.id)}">${esc(k.n)}</button>`).join('')}</div>
 <p class="fieldfb no" id="k3e"></p><div class="btns"><button class="ghost" id="k3b">Kembali</button><button id="k3">Lanjut</button></div></div><div id="kLanjut"></div>`;
 body().querySelector('.kpick').onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;const on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);st.pilih=on?st.pilih.concat(b.dataset.k):st.pilih.filter(x=>x!==b.dataset.k)};
 $('#k3b').onclick=()=>{st.step=2;langkah2()};
 $('#k3').onclick=()=>{if(!st.pilih.length){$('#k3e').textContent='Pilih minimal satu keluhan.';return}st.step=4;langkah4()}}

function langkah4(){const ks=K.filter(k=>st.pilih.includes(k.id));
 body().innerHTML=prog(4)+ks.map(k=>`<div class="card pad kblok" data-kid="${k.id}"><h3>${esc(k.n)}</h3>${k.id==='diare'?'<p class="muted">Empat pertanyaan pertama memakai penilaian dehidrasi WHO.</p>':''}${k.q.map((q,i)=>{const nm=k.id+'_'+i,v=(st.jaw[k.id]||{})[q.id||i];
  if(q.tipe==='pilih')return `<label>${esc(q.t)}</label><div class="kopt">${q.o.map((o,j)=>`<label class="chk"><input type="radio" name="${nm}" value="${j}" ${v==j?'checked':''}> ${esc(o[0])}</label>`).join('')}</div>`;
  if(q.tipe==='angka')return `<label for="${nm}">${esc(q.t)}</label><input id="${nm}" name="${nm}" type="number" step="0.1" inputmode="decimal" placeholder="${esc(q.ph||'')}" value="${v==null?'':esc(v)}" style="max-width:220px">`;
  return `<label class="chk"><input type="checkbox" name="${nm}" ${v?'checked':''}> ${esc(q.t)}</label>`}).join('')}</div>`).join('')+`<div class="btns"><button class="ghost" id="k4b">Kembali</button><button id="k4">Lihat hasil</button></div>`;
 const baca=()=>{ks.forEach(k=>{const j={};k.q.forEach((q,i)=>{const nm=k.id+'_'+i;if(q.tipe==='pilih'){const r=body().querySelector(`input[name="${nm}"]:checked`);if(r)j[q.id||i]=+r.value}else if(q.tipe==='angka'){const n=num($('#'+nm).value);if(n!==null)j[q.id||i]=n}else if(body().querySelector(`input[name="${nm}"]`).checked)j[i]=true});st.jaw[k.id]=j})};
 $('#k4b').onclick=()=>{baca();st.step=3;langkah3()};
 $('#k4').onclick=()=>{baca();st.step=5;hasil()}}

function nilai(){const p=st.prof,u=num(p.u)||0,bulan=p.sat==='bulan'?u:u*12,c={bulan,tahun:bulan/12};
 const risiko=[];if(c.tahun<5)risiko.push('anak di bawah 5 tahun');if(c.tahun>=65)risiko.push('usia 65 tahun atau lebih');if(p.hamil)risiko.push('sedang hamil');p.kr.forEach(k=>risiko.push(KRONIS.find(x=>x[0]===k)[1].split(' (')[0].toLowerCase()));
 const per=K.filter(k=>st.pilih.includes(k.id)).map(k=>{const j=st.jaw[k.id]||{},al=[];let lv=k.base,jiwa=false;
  const naik=(l,w)=>{if(l>lv)lv=l;if(w&&l>0)al.push(w)};
  if(k.base>0)al.push(k.id==='dada'?'Nyeri dada selalu perlu diperiksa hari ini untuk menyingkirkan masalah jantung.':k.id==='sesak'?'Sesak napas perlu diperiksa hari ini.':'Keluhan ini biasanya membutuhkan pemeriksaan dan mungkin obat dari tenaga kesehatan.');
  k.q.forEach((q,i)=>{const v=j[q.id||i];if(v==null||v===false)return;
   if(q.tipe==='pilih'){const o=q.o[v];if(o&&o[1])naik(o[1],o[2])}
   else if(q.tipe==='angka'){const r=q.fn(v,c);naik(r[0],r[1])}
   else{naik(q.lv,q.w);if(q.jiwa)jiwa=true}});
  if(k.hitung){const kode={};k.q.forEach((q,i)=>{if(q.tipe==='pilih'&&j[q.id]!=null)kode[q.id]=q.o[j[q.id]][3]});const r=k.hitung(kode);naik(r[0],r[1])}
  if(k.id==='demam'&&c.bulan<3&&lv<2)naik(2,'Bayi di bawah 3 bulan yang demam sebaiknya diperiksa tenaga kesehatan hari ini.');
  if(p.hamil&&k.hamil&&lv<k.hamil)naik(k.hamil,'Sedang hamil, sehingga keluhan ini perlu diperiksa lebih awal.');
  if(risiko.length&&lv<1)naik(1,'Termasuk kelompok berisiko lebih tinggi ('+risiko.join(', ')+'), sehingga sebaiknya diperiksa lebih awal.');
  const bahaya=k.q.filter((q,i)=>q.lv===3&&!j[i]).map(q=>q.t);
  return {k,lv,al:[...new Set(al)],bahaya,jiwa}});
 return {per,lv:Math.max(0,...per.map(x=>x.lv)),risiko,c}}

function hasil(){
 if(st.darurat){const ds=DARURAT.filter(d=>st.dar.includes(d.id)),jiwaSaja=ds.length===1&&ds[0].id==='jiwa';
  body().innerHTML=prog(5)+`<div class="card pad kres kl3"><span class="klv">${jiwaSaja?'Butuh dukungan sekarang':LV[3].n}</span><h2>${jiwaSaja?'Hubungi Healing119: 119 ekstensi 8':'Hubungi 119 atau segera ke IGD'}</h2><p>${jiwaSaja?'Layanan ini gratis dan tersedia 24 jam, juga lewat chat di healing119.id. Bila Anda merasa dalam bahaya sekarang, segera ke IGD terdekat dan minta orang yang dipercaya menemani.':esc(LV[3].s)}</p><div class="btns"><a class="btn" href="tel:119">Telepon 119</a></div></div>
  <div class="card pad"><h3>Yang bisa dilakukan sambil menunggu bantuan</h3><ul class="klist">${ds.map(d=>`<li><b>${esc(d.t)}.</b> ${esc(d.s)}</li>`).join('')}</ul>${sumber(['kes119'].concat(ds.map(d=>d.src).filter(Boolean)))}</div>
  <div class="btns"><button class="ghost" id="kUlang">Mulai dari awal</button><button class="ghost" id="kSimpan">Simpan ke riwayat</button></div>`;
  $('#kUlang').onclick=()=>{st=null;gejala()};$('#kSimpan').onclick=()=>{simpan('gejala','Tanda bahaya: '+ds.map(d=>d.t).join('; '),3);flash('Tersimpan di Riwayat saya.')};return}
 const R=nilai(),L=LV[R.lv],adaJiwa=R.per.some(x=>x.jiwa);
 const ring=`Ringkasan cek gejala AnesthHub (${new Date().toLocaleString('id-ID')})\nUsia: ${st.prof.u} ${st.prof.sat}${st.prof.jk?', '+(st.prof.jk==='P'?'perempuan':'laki-laki'):''}${st.prof.hamil?', hamil':''}\n${R.risiko.length?'Faktor risiko: '+R.risiko.join(', ')+'\n':''}`+R.per.map(x=>{const j=st.jaw[x.k.id]||{};const isi=x.k.q.map((q,i)=>{const v=j[q.id||i];if(v==null||v===false)return null;return q.tipe==='pilih'?q.t+': '+q.o[v][0]:q.tipe==='angka'?q.t+': '+v:q.t}).filter(Boolean);return `- ${x.k.n}${isi.length?': '+isi.join('; '):''}`}).join('\n')+`\nTingkat urgensi: ${L.n}\n(Panduan awal, bukan diagnosis.)`;
 body().innerHTML=prog(5)+`<div class="card pad kres kl${R.lv}"><span class="klv">Tingkat urgensi</span><h2>${esc(L.n)}</h2><p>${esc(L.s)}</p>${R.lv===3?'<div class="btns"><a class="btn" href="tel:119">Telepon 119</a></div>':''}</div>
 ${adaJiwa?`<div class="card pad kres kl3"><h3>Anda tidak harus menghadapinya sendirian</h3><p>Hubungi Healing119 di <b>119 ekstensi 8</b> (gratis, 24 jam) atau chat di healing119.id. Bila merasa dalam bahaya sekarang, ke IGD terdekat dan minta orang yang dipercaya menemani.</p>${sumber(['kesJiwa'])}</div>`:''}
 ${R.per.map(x=>`<details class="card pad kdet" ${R.per.length===1||x.lv===R.lv?'open':''}><summary><b>${esc(x.k.n)}</b><span class="tag kt${x.lv}">${esc(LV[x.lv].n)}</span></summary>
  ${x.al.length?`<h4>Mengapa</h4><ul class="klist">${x.al.map(a=>`<li>${esc(a)}</li>`).join('')}</ul>`:''}
  <h4>Kemungkinan penyebab yang sering (bukan diagnosis)</h4><ul class="klist">${x.k.kem.map(a=>`<li>${esc(a)}</li>`).join('')}</ul>
  <h4>Yang bisa dilakukan sekarang</h4><ul class="klist">${x.k.rawat.map(a=>`<li>${esc(a)}</li>`).join('')}</ul>
  ${x.bahaya.length?`<h4>Segera ke IGD bila muncul</h4><ul class="klist kbad">${x.bahaya.map(a=>`<li>${esc(a)}</li>`).join('')}</ul>`:''}
  ${sumber(x.k.src)}</details>`).join('')}
 <p class="small">Hasil ini disusun dari aturan tetap berdasarkan pedoman, bukan diagnosis. Pemeriksa gejala tidak bisa menggantikan pemeriksaan fisik dan penunjang oleh tenaga kesehatan.</p>
 <div class="btns"><button id="kSimpan">Simpan ke riwayat</button><button class="ghost" id="kSalin">Salin ringkasan untuk dokter</button><button class="ghost" id="kEdit">Ubah jawaban</button><button class="ghost" id="kUlang">Mulai dari awal</button></div>`;
 $('#kSimpan').onclick=()=>{simpan('gejala',R.per.map(x=>x.k.n).join(', ')+' → '+L.n,R.lv);flash('Tersimpan di Riwayat saya.')};
 $('#kSalin').onclick=()=>salin(ring);
 $('#kEdit').onclick=()=>{st.step=4;langkah4()};
 $('#kUlang').onclick=()=>{st=null;gejala()}}

/* ---------- KALKULATOR ---------- */
function kalk(){body().innerHTML=`<div class="g2">
 <div class="card pad"><h3>IMT &amp; lingkar perut</h3><p class="muted">Untuk dewasa 18 tahun ke atas.</p><div class="row"><div><label for="kBB">Berat (kg)</label><input id="kBB" type="number" inputmode="decimal" value="60"></div><div><label for="kTB">Tinggi (cm)</label><input id="kTB" type="number" inputmode="decimal" value="160"></div></div><div class="row"><div><label for="kLP">Lingkar perut (cm, opsional)</label><input id="kLP" type="number" inputmode="decimal"></div><div><label for="kJK2">Jenis kelamin</label><select id="kJK2"><option value="P">Perempuan</option><option value="L">Laki-laki</option></select></div></div><div class="res" id="kImtR" style="margin-top:14px"></div><div id="kImtK"></div>${sumber(['kesObes','kesWHObmi'])}<div class="btns"><button class="sm ghost" data-sv="imt">Simpan</button></div></div>
 <div class="card pad"><h3>Tekanan darah</h3><p class="muted">Duduk tenang 5 menit, lengan setinggi jantung, ukur 2 kali dengan jeda 1 menit.</p><div class="row"><div><label for="kSis">Sistolik (mmHg)</label><input id="kSis" type="number" inputmode="numeric" value="120"></div><div><label for="kDia">Diastolik (mmHg)</label><input id="kDia" type="number" inputmode="numeric" value="80"></div></div><label class="chk"><input type="checkbox" id="kGej"> Ada nyeri dada, sesak, nyeri punggung, kebas, lemah, gangguan penglihatan, atau sulit bicara</label><div class="res" id="kTdR" style="margin-top:14px"></div><div id="kTdK"></div>${sumber(['kesHT','kesPERHI','kesAHA25','kesKrisis'])}<div class="btns"><button class="sm ghost" data-sv="td">Simpan</button></div></div>
 <div class="card pad"><h3>Gula darah</h3><div class="row"><div><label for="kGJ">Jenis pemeriksaan</label><select id="kGJ"><option value="puasa">Gula darah puasa (≥8 jam)</option><option value="ttgo">2 jam setelah TTGO 75 g</option><option value="sewaktu">Gula darah sewaktu</option><option value="a1c">HbA1c (%)</option></select></div><div><label for="kGV">Hasil</label><input id="kGV" type="number" step="0.1" inputmode="decimal" value="95"></div><div><label for="kGS">Satuan</label><select id="kGS"><option value="mg">mg/dL</option><option value="mmol">mmol/L</option></select></div></div><label class="chk"><input type="checkbox" id="kGK"> Ada gejala klasik: sering haus, sering kencing, berat badan turun</label><div class="res" id="kGR" style="margin-top:14px"></div><div id="kGKt"></div>${sumber(['kesADA'])}<div class="btns"><button class="sm ghost" data-sv="gula">Simpan</button></div></div>
 <div class="card pad"><h3>Skor tanda vital NEWS2</h3><p class="muted">Untuk dewasa 16 tahun ke atas yang tidak hamil. Juga berguna untuk latihan klinik.</p><div class="row"><div><label for="nRR">Napas (x/menit)</label><input id="nRR" type="number" inputmode="numeric" value="16"></div><div><label for="nSp">SpO₂ (%)</label><input id="nSp" type="number" inputmode="numeric" value="98"></div><div><label for="nO2">Oksigen tambahan</label><select id="nO2"><option value="0">Tidak (udara ruangan)</option><option value="1">Ya</option></select></div></div><div class="row"><div><label for="nTD">Sistolik (mmHg)</label><input id="nTD" type="number" inputmode="numeric" value="120"></div><div><label for="nHR">Nadi (x/menit)</label><input id="nHR" type="number" inputmode="numeric" value="80"></div><div><label for="nT">Suhu (°C)</label><input id="nT" type="number" step="0.1" inputmode="decimal" value="36.8"></div></div><label for="nK">Kesadaran</label><select id="nK"><option value="0">Sadar penuh (Alert)</option><option value="3">Bingung baru, hanya respons suara, nyeri, atau tidak respons (CVPU)</option></select><div class="res" id="nR" style="margin-top:14px"></div><div id="nKt"></div>${sumber(['kesNEWS2'])}<div class="btns"><button class="sm ghost" data-sv="news2">Simpan</button></div></div>
 </div>`;
 const H={};
 const imt=()=>{const bb=num($('#kBB').value),tb=num($('#kTB').value)/100,lp=num($('#kLP').value),jk=$('#kJK2').value;if(!bb||!tb){$('#kImtR').textContent='–';$('#kImtK').innerHTML='';return}
  const v=bb/(tb*tb),a=v<18.5?['Berat badan kurang',2]:v<23?['Normal',0]:v<25?['Berat badan lebih, risiko meningkat',1]:v<30?['Obesitas I',2]:['Obesitas II',2],w=v<18.5?'Kurang':v<25?'Normal':v<30?'Kelebihan berat badan':'Obesitas',sen=lp?(jk==='L'?lp>90:lp>80):null;
  $('#kImtR').textContent=fx(v);
  $('#kImtK').innerHTML=`<div class="kkv"><div><span>Pedoman Indonesia (Asia-Pasifik)</span><b class="kc${a[1]}">${a[0]}</b></div><div><span>WHO global</span><b>${w}</b></div><div><span>Rentang normal untuk tinggi ini</span><b>${fx(18.5*tb*tb)}–${fx(22.9*tb*tb)} kg</b></div>${sen===null?'':`<div><span>Lingkar perut</span><b class="kc${sen?2:0}">${sen?'Obesitas sentral':'Tidak obesitas sentral'}</b></div>`}</div><p class="small">Batas obesitas sentral: lingkar perut lebih dari 90 cm (laki-laki) atau lebih dari 80 cm (perempuan). IMT tidak membedakan otot dan lemak, dan tidak berlaku untuk ibu hamil dan anak.</p>`;
  H.imt=[`IMT ${fx(v)} (${a[0]})${sen===null?'':', lingkar perut '+lp+' cm'}`,a[1]>1?1:0]};
 const td=()=>{const s=num($('#kSis').value),d=num($('#kDia').value),g=$('#kGej').checked;if(!s||!d){$('#kTdR').textContent='–';$('#kTdK').innerHTML='';return}
  const pr=s>=140&&d<90?['Hipertensi sistolik terisolasi',2]:s>=160||d>=100?['Hipertensi derajat 2',2]:s>=140||d>=90?['Hipertensi derajat 1',2]:s>=130||d>=85?['Normal tinggi',1]:s>=120||d>=80?['Normal',0]:['Optimal',0];
  const ah=s>=140||d>=90?'Hipertensi tahap 2':s>=130||d>=80?'Hipertensi tahap 1':s>=120?'Meningkat (elevated)':'Normal';
  const krisis=s>180||d>120,rendah=s<90||d<60;
  $('#kTdR').textContent=s+'/'+d;
  $('#kTdK').innerHTML=`<div class="kkv"><div><span>PERHI 2021 (dipakai di Indonesia)</span><b class="kc${pr[1]}">${pr[0]}</b></div><div><span>AHA/ACC 2025</span><b>${ah}</b></div></div>${krisis?`<div class="note kbadn"><b>${g?'Darurat hipertensi: hubungi 119 atau ke IGD sekarang.':'Tekanan darah sangat tinggi (lebih dari 180/120).'}</b> ${g?'Jangan menunggu apakah tekanan darah turun sendiri.':'Tunggu 1 menit lalu ukur ulang. Bila tetap setinggi itu, segera hubungi dokter hari ini; bila muncul gejala di atas, ke IGD.'}</div>`:''}${rendah?`<div class="note">Tekanan darah rendah. Bila disertai pusing, pingsan, atau lemas, periksakan diri.</div>`:''}<p class="small">Diagnosis hipertensi ditegakkan bila sistolik ≥140 dan/atau diastolik ≥90 mmHg pada pengukuran berulang di lebih dari satu kali kunjungan, bukan dari satu kali ukur.</p>`;
  H.td=[`TD ${s}/${d} mmHg (${pr[0]})`,krisis?(g?3:2):pr[1]>1?1:0]};
 const gula=()=>{const j=$('#kGJ').value,raw=num($('#kGV').value),mm=$('#kGS').value==='mmol',k=$('#kGK').checked;$('#kGS').disabled=j==='a1c';if(raw===null){$('#kGR').textContent='–';$('#kGKt').innerHTML='';return}
  let v=raw,lab,c=0,cat='';
  if(j==='a1c'){lab=fx(raw)+'%';[cat,c]=raw>=6.5?['Rentang diabetes',2]:raw>=5.7?['Prediabetes',1]:['Normal',0]}
  else{v=mm?raw*18:raw;lab=Math.round(v)+' mg/dL';
   if(v<54)[cat,c]=['Hipoglikemia berat (level 2)',3];else if(v<70)[cat,c]=['Hipoglikemia (level 1)',2];
   else if(j==='puasa')[cat,c]=v>=126?['Rentang diabetes',2]:v>=100?['Prediabetes (GDP terganggu)',1]:['Normal',0];
   else if(j==='ttgo')[cat,c]=v>=200?['Rentang diabetes',2]:v>=140?['Prediabetes (TGT)',1]:['Normal',0];
   else [cat,c]=v>=200?(k?['Rentang diabetes (dengan gejala klasik)',2]:['Tinggi, perlu tes konfirmasi',1]):['Tidak menunjukkan diabetes',0]}
  $('#kGR').textContent=lab;
  $('#kGKt').innerHTML=`<div class="kkv"><div><span>Kategori ADA 2026</span><b class="kc${Math.min(c,2)}">${cat}</b></div></div>${v<70&&j!=='a1c'?`<div class="note kbadn"><b>${v<54?'Segera tangani.':'Tangani sekarang.'}</b> Bila sadar dan bisa menelan, minum atau makan 15 g gula sederhana (misalnya teh manis atau permen), cek ulang 15 menit kemudian. Bila bingung, tidak sadar, atau tidak membaik, hubungi 119.</div>`:''}<p class="small">Satu hasil tinggi tanpa gejala jelas belum cukup untuk diagnosis; perlu tes ulang atau tes kedua. Gula darah sangat tinggi yang disertai muntah, napas cepat, sangat haus, atau mengantuk perlu ke IGD.</p>`;
  H.gula=[`Gula ${j==='a1c'?'HbA1c':j} ${lab} (${cat})`,c]};
 const news=()=>{const g=id=>num($('#'+id).value),rr=g('nRR'),sp=g('nSp'),o2=+$('#nO2').value,sb=g('nTD'),hr=g('nHR'),t=g('nT'),kk=+$('#nK').value;if([rr,sp,sb,hr,t].some(x=>x===null)){$('#nR').textContent='–';$('#nKt').innerHTML='';return}
  const p=[['Napas',rr<=8?3:rr<=11?1:rr<=20?0:rr<=24?2:3],['SpO₂',sp<=91?3:sp<=93?2:sp<=95?1:0],['Oksigen',o2?2:0],['Sistolik',sb<=90?3:sb<=100?2:sb<=110?1:sb<=219?0:3],['Nadi',hr<=40?3:hr<=50?1:hr<=90?0:hr<=110?1:hr<=130?2:3],['Kesadaran',kk],['Suhu',t<=35?3:t<=36?1:t<=38?0:t<=39?1:2]];
  const tot=p.reduce((a,x)=>a+x[1],0),tiga=p.some(x=>x[1]===3);
  const r=tot>=7?['Risiko tinggi',3,'Respons darurat: tim gawat darurat atau kritis segera, pemantauan kontinu.']:tot>=5?['Risiko sedang',2,'Respons segera oleh klinisi yang kompeten menilai pasien akut, pemantauan minimal tiap jam.']:tiga?['Risiko rendah–sedang',2,'Ada skor 3 pada satu parameter: perawat segera melapor ke dokter, pemantauan minimal tiap jam.']:tot>=1?['Risiko rendah',1,'Perawat menilai pasien; pemantauan minimal tiap 4–6 jam.']:['Risiko rendah',0,'Lanjutkan pemantauan rutin minimal tiap 12 jam.'];
  $('#nR').textContent=tot;
  $('#nKt').innerHTML=`<div class="kkv"><div><span>Kategori</span><b class="kc${Math.min(r[1],2)}">${r[0]}</b></div></div><p style="margin:8px 0">${r[2]}</p><div class="kpar">${p.map(x=>`<span class="${x[1]===3?'s3':x[1]?'s1':''}">${x[0]} <b>${x[1]}</b></span>`).join('')}</div><p class="small">Di luar rumah sakit: skor 5 atau lebih, atau satu parameter bernilai 3, berarti perlu segera dinilai tenaga kesehatan. Skala SpO₂ 2 (untuk pasien gagal napas hiperkapnia) hanya ditetapkan dokter dan tidak dipakai di sini.</p>`;
  H.news2=[`NEWS2 ${tot} (${r[0]})`,r[1]]};
 [['#kBB,#kTB,#kLP,#kJK2',imt],['#kSis,#kDia,#kGej',td],['#kGJ,#kGV,#kGS,#kGK',gula],['#nRR,#nSp,#nO2,#nTD,#nHR,#nT,#nK',news]].forEach(([s,f])=>{body().querySelectorAll(s).forEach(el=>{el.addEventListener('input',f);el.addEventListener('change',f)});f()});
 body().querySelectorAll('[data-sv]').forEach(b=>b.onclick=()=>{const h=H[b.dataset.sv];if(!h)return;simpan(b.dataset.sv,h[0],h[1]);flash('Tersimpan di Riwayat saya.')})}

/* ---------- RIWAYAT ---------- */
function riwayat(){const a=riw(),JN={gejala:'Cek gejala',imt:'IMT',td:'Tekanan darah',gula:'Gula darah',news2:'NEWS2'};
 const tren=a.filter(x=>x.j==='td').slice(0,8).reverse();
 body().innerHTML=`<div class="card pad"><h3>Riwayat cek kesehatan</h3><p class="muted">Hanya Anda yang bisa melihat riwayat ini.</p>${a.length?`<div class="kriw">${a.map(x=>`<div><span class="small">${esc(new Date(x.w).toLocaleString('id-ID',{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'}))}</span><b>${esc(JN[x.j]||x.j)}</b><span>${esc(x.r)}</span><span class="tag kt${x.lv}">${esc(x.j==='gejala'?LV[x.lv].n:['Normal','Perhatikan','Periksa','Darurat'][x.lv])}</span></div>`).join('')}</div>
 ${tren.length>1?`<h4 style="margin-top:18px">Tren tekanan darah</h4><div class="ktren">${tren.map(x=>{const m=/(\d+)\/(\d+)/.exec(x.r)||[0,0,0];return `<div title="${esc(x.r)}"><i style="height:${Math.min(100,Math.max(8,(m[1]-80)))}%"></i><span>${m[1]}/${m[2]}</span></div>`}).join('')}</div>`:''}
 <div class="btns"><button class="ghost sm" id="kHapus">Hapus semua riwayat</button></div>`:'<p class="muted">Belum ada data. Simpan hasil dari Cek gejala atau Kalkulator kesehatan.</p>'}</div>`;
 const h=$('#kHapus');if(h)h.onclick=()=>{if(h.dataset.y){DB.set('kes_riwayat',[]);riwayat()}else{h.dataset.y=1;h.textContent='Ketuk sekali lagi untuk menghapus'}}}

AH.pages.kesehatan=()=>{if(!root.querySelector('#kesTabs'))shell();else if(tab!=='gejala')tampil()};
shell();
};
