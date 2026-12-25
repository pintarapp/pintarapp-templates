/* dashboard-saja-1.0.0 \u2014 konfigurasi sama persis dengan blok sebelumnya. */
var CFG=window.DASHBOARD_CONFIG||{};
var PARAMS=new URLSearchParams(location.search);
var API=(CFG.apiBaseUrl||'').replace(/\/$/,'');
var DEMO=!API;
var NICHE_OK=['umum','toko','sekolah','kelas'];
function nicheAktif(){var n=PARAMS.get('niche')||'';try{n=n||localStorage.getItem('dashboard-saja-niche')||''}catch(e){}n=n||CFG.niche||'umum';return NICHE_OK.indexOf(n)>=0?n:'umum'}
var NICHE_TEMA={umum:'feed-rapi',toko:'tapak-kicks',sekolah:'gerbang-ilmu',kelas:'baris-kode'};
var NICHE_NAMA={umum:'Usaha Umum',toko:'Toko',sekolah:'Sekolah / PPDB',kelas:'Kelas / Kursus'};
var LABEL_NICHE={
 umum:{posting:'Posting',produk:'Produk / Katalog',galeri:'Galeri',masuk:'Data Masuk'},
 toko:{posting:'Info & Promo',produk:'Produk / Katalog',galeri:'Galeri Produk',masuk:'Pesanan & Pesan'},
 sekolah:{posting:'Berita & Pengumuman',produk:'Fasilitas / Info',galeri:'Galeri Sekolah',masuk:'PPDB & Pesan Masuk'},
 kelas:{posting:'Artikel & Info Kelas',produk:'Kelas / Paket',galeri:'Galeri Kegiatan',masuk:'Pendaftaran & Pesan'}};
var FIELDS=['nama_usaha','tagline','whatsapp','email','alamat','jam_buka','harga_mulai','deskripsi','foto_url','logo_url','warna_aksen','instagram','tiktok','youtube','maps_url','judul_seo','deskripsi_seo'];
var LABEL_SETTING={nama_usaha:'Nama usaha',tagline:'Tagline',whatsapp:'WhatsApp usaha',email:'Email',alamat:'Alamat',jam_buka:'Jam buka',harga_mulai:'Harga mulai',deskripsi:'Deskripsi usaha',foto_url:'URL foto utama (https)',logo_url:'URL logo (https)',warna_aksen:'Warna aksen',instagram:'Link Instagram (https)',tiktok:'Link TikTok (https)',youtube:'Link YouTube (https)',maps_url:'Link Google Maps (https)',judul_seo:'Judul SEO (tab browser/Google)',deskripsi_seo:'Deskripsi SEO (hasil Google)'};
var IKON={
 ringkasan:'M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z',
 posting:'M5 4h14v16H5zM9 8h6M9 12h6M9 16h4',
 produk:'M4 7h16l-1.5 12h-13zM8 7a4 4 0 0 1 8 0',
 galeri:'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M9 9h.01',
 masuk:'M4 5h16v11H8l-4 4z',
 pengaturan:'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19 12a7 7 0 0 0-.1-1.2l2-1.6-2-3.4-2.4 1a7 7 0 0 0-2-1.2L14 3h-4l-.5 2.6a7 7 0 0 0-2 1.2l-2.4-1-2 3.4 2 1.6A7 7 0 0 0 5 12c0 .4 0 .8.1 1.2l-2 1.6 2 3.4 2.4-1a7 7 0 0 0 2 1.2L10 21h4l.5-2.6a7 7 0 0 0 2-1.2l2.4 1 2-3.4-2-1.6c.1-.4.1-.8.1-1.2z',
 kalender:'M5 5h14v15H5zM5 10h14M9 3v4M15 3v4',
 konten:'M5 4h14v16H5zM9 8h6M9 12h6',
 lainnya:'M5 12h.01M12 12h.01M19 12h.01'};
var GRUP=[
 {nama:'UTAMA',modul:['ringkasan']},
 {nama:'KONTEN WEBSITE',modul:['posting','produk','galeri']},
 {nama:'OPERASIONAL',modul:['masuk']},
 {nama:'SISTEM',modul:['pengaturan']}];
var MODUL=[
 {id:'ringkasan',label:'Ringkasan'},
 {id:'posting',jenis:'posting',label:'Posting'},
 {id:'produk',jenis:'produk',label:'Produk / Katalog'},
 {id:'galeri',jenis:'galeri',label:'Galeri'},
 {id:'masuk',label:'Data Masuk'},
 {id:'pengaturan',label:'Pengaturan Website'}];
var TEMA_NAMA={'kertas-janji':'Kertas Janji','tapak-kicks':'Tapak Kicks','peta-toko':'Peta Toko','feed-rapi':'FeedRapi','baris-kode':'Baris Kode','gelas-racik':'Gelas Racik','hari-tertata':'Hari Tertata','gerbang-ilmu':'Gerbang Ilmu'};
var LABEL_PER_TEMA={
 'kertas-janji':{posting:'Inspirasi & Info',produk:'Paket Undangan',galeri:'Galeri Desain',masuk:'Pesanan Undangan & Pesan'},
 'tapak-kicks':{posting:'Info & Promo',produk:'Katalog Sepatu',masuk:'Pesanan & Pesan'},
 'peta-toko':{posting:'Info Toko',produk:'Menu / Produk',masuk:'Pesanan & Pesan'},
 'feed-rapi':{posting:'Konten',produk:'Paket Konten',galeri:'Portofolio',masuk:'Brief & Pesan'},
 'baris-kode':{posting:'Artikel & Info Kelas',produk:'Kelas / Kursus',masuk:'Pendaftaran Kelas & Pesan'},
 'gelas-racik':{posting:'Info Kelas',produk:'Kelas / Menu',masuk:'Pendaftaran Kelas & Pesan'},
 'hari-tertata':{posting:'Tips & Info',produk:'Paket Planner',masuk:'Pendaftaran & Pesan'},
 'gerbang-ilmu':{posting:'Berita & Pengumuman',produk:'Fasilitas / Info',galeri:'Galeri Sekolah',masuk:'PPDB & Pesan Masuk'}};
var PRESET=[
 {id:'template',nama:'Sesuai Template',dots:['#8a4f24','#1756c9','#0e5c40']},
 {id:'cream',nama:'Cream Hangat',dots:['#f3e3c8','#8a4f24','#3b2a1a']},
 {id:'hijau-gelap',nama:'Hijau Gelap',dots:['#d9efe2','#0e5c40','#0a2e20']},
 {id:'biru-muda',nama:'Biru Muda',dots:['#dceaff','#1756c9','#14305e']},
 {id:'ungu-lembut',nama:'Ungu Lembut',dots:['#e9e0ff','#5b3df0','#2c1c5c']},
 {id:'merah-muda',nama:'Merah Muda',dots:['#ffe0e8','#b4234d','#4d1426']},
 {id:'gelap-elegan',nama:'Gelap Elegan',dots:['#322a4a','#f5b84c','#0b0912']},
 {id:'putih-bersih',nama:'Putih Bersih',dots:['#ececea','#171717','#ffffff']}];
var idToken='',profil=null,koleksi=[],masuk=[],halamanAktif='ringkasan',filterMasuk='',kataCari='',konfirmasiCallback=null;
function $(id){return document.getElementById(id)}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function rupiah(n){return n===''||n==null?'':'Rp'+Number(n).toLocaleString('id-ID')}
function pesan(t,ok){var e=$('pesan');e.textContent=t;e.className=ok?'ok':'err'}
function slug(s){return String(s||'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')}
function normalSlug(s){var x=slug(s);if(x==='feedrapi')x='feed-rapi';return TEMA_NAMA[x]?x:NICHE_TEMA[nicheAktif()]}
function temaDariTemplate(t){var s=slug(t);if(s==='feedrapi')s='feed-rapi';return TEMA_NAMA[s]?s:'pintarapp'}
function temaAktif(){if(PARAMS.get('tema'))return normalSlug(PARAMS.get('tema'));if(CFG.themeDefault&&TEMA_NAMA[CFG.themeDefault])return CFG.themeDefault;return NICHE_TEMA[nicheAktif()]}
function ikon(nama,kelas){return '<svg class="ic '+(kelas||'')+'" viewBox="0 0 24 24" aria-hidden="true"><path d="'+(IKON[nama]||IKON.ringkasan)+'"/></svg>'}
function labelModul(m){
 var peta=LABEL_NICHE[nicheAktif()]||{};
 return peta[m.id]||m.label;
}
function modulById(id){return MODUL.filter(function(x){return x.id===id})[0]||MODUL[0]}
/* ---------- tema: default template + preset demo tersimpan per slug ---------- */
function kunciTema(){return 'dashboard-saja-tema'}
function presetTersimpan(){
 try{var v=localStorage.getItem(kunciTema());return PRESET.some(function(p){return p.id===v})?v:'template'}catch(e){return 'template'}
}
function terapkanTema(){
 document.documentElement.setAttribute('data-theme',temaAktif());
 var p=presetTersimpan();
 if(p==='template')document.documentElement.removeAttribute('data-preset');
 else document.documentElement.setAttribute('data-preset',p);
 renderTemaPop();
}
function pilihPreset(id){
 try{
  if(id==='template')localStorage.removeItem(kunciTema());
  else localStorage.setItem(kunciTema(),id);
 }catch(e){}
 terapkanTema();
 var nama=(PRESET.filter(function(p){return p.id===id})[0]||{}).nama||id;
 pesan('Tema diganti ke '+nama+'. Pilihan tersimpan di browser ini.',true);
}
function renderTemaPop(){
 var pop=$('temaPop');if(!pop)return;
 var aktif=presetTersimpan();
 pop.innerHTML='<h3>Warna tema dashboard</h3><p>Default mengikuti tema awal. Klik untuk mengganti, pilihan tersimpan di browser ini.</p>'+
 '<div class="tema-grid">'+PRESET.map(function(p){
  return '<button type="button" class="tema-opsi'+(aktif===p.id?' aktif':'')+'" data-preset="'+p.id+'" role="menuitemradio" aria-checked="'+(aktif===p.id)+'">'+
  '<span class="dots">'+p.dots.map(function(d){return '<i style="background:'+d+'"></i>'}).join('')+'</span>'+esc(p.nama)+
  (aktif===p.id?'<span class="cek">\u2713</span>':'')+'</button>'}).join('')+'</div>';
 pop.innerHTML+='<h3 style="margin-top:14px">Jenis usaha (label menu)</h3><div class="tema-grid">'+NICHE_OK.map(function(n){
  return '<button type="button" class="tema-opsi'+(nicheAktif()===n?' aktif':'')+'" data-niche="'+n+'">'+esc(NICHE_NAMA[n])+(nicheAktif()===n?'<span class="cek">\u2713</span>':'')+'</button>'}).join('')+'</div>';
 Array.prototype.forEach.call(pop.querySelectorAll('[data-preset]'),function(b){
  b.addEventListener('click',function(){pilihPreset(b.getAttribute('data-preset'))})});
 Array.prototype.forEach.call(pop.querySelectorAll('[data-niche]'),function(b){
  b.addEventListener('click',function(){try{localStorage.setItem('dashboard-saja-niche',b.getAttribute('data-niche'))}catch(e){}
   DEMO_DB=DEMO?demoData():DEMO_DB;terapkanTema();if(profil){profil=DEMO?DEMO_DB.profil:profil;muatUlang()}pesan('Label menu diganti ke '+NICHE_NAMA[b.getAttribute('data-niche')]+'.',true)})});
}
/* ---------- panggilan data ---------- */
/* Titik sambung backend: isi apiBaseUrl di config.js.
   Endpoint yang diharapkan (JSON): GET /profil, GET /konten, POST /konten,
   PUT /konten/:id, DELETE /konten/:id, GET /data-masuk,
   PATCH /data-masuk/:id {status}, PUT /pengaturan {konten},
   POST /auth/login {email,password} -> {token}, POST /upload (multipart file) -> {url}.
   Respons boleh {ok:true,data:...} atau data langsung. */
function apiFetch(path,opts){
 opts=opts||{};var h={'Content-Type':'application/json'};
 try{var t=localStorage.getItem('dashboard-saja-token');if(t)h.Authorization='Bearer '+t}catch(e){}
 return fetch(API+path,{method:opts.method||'GET',headers:h,body:opts.body?JSON.stringify(opts.body):undefined})
 .then(function(r){return r.json().catch(function(){return{}}).then(function(j){
  if(!r.ok||j.ok===false)throw new Error(j.error||j.message||('API menolak ('+r.status+')'));
  return j.data!==undefined?j.data:j})});
}
function panggil(action,tambahan){
 var b=tambahan||{};
 if(DEMO)return demoPanggil(action,b);
 if(action==='klien_saya')return apiFetch('/profil');
 if(action==='klien_koleksi_list')return apiFetch('/konten');
 if(action==='klien_masuk_list')return apiFetch('/data-masuk');
 if(action==='klien_simpan_konten')return apiFetch('/pengaturan',{method:'PUT',body:{konten:b.konten}});
 if(action==='klien_koleksi_tambah')return apiFetch('/konten',{method:'POST',body:b.data});
 if(action==='klien_koleksi_ubah')return apiFetch('/konten/'+encodeURIComponent(b.data.id),{method:'PUT',body:b.data});
 if(action==='klien_koleksi_hapus')return apiFetch('/konten/'+encodeURIComponent(b.id),{method:'DELETE'});
 if(action==='klien_masuk_ubah_status')return apiFetch('/data-masuk/'+encodeURIComponent(b.id),{method:'PATCH',body:{status:b.status}});
 if(action==='klien_minta_perpanjang')return Promise.resolve({link_wa:'https://wa.me/6285388722827'});
 return Promise.reject(new Error('action tidak dikenal: '+action));
}
/* ---------- data demo lokal berlabel, tanpa login ---------- */
var DEMO_CFG={
 'kertas-janji':{usaha:'Studio Janji (contoh)',klien:'Kak Sinta (contoh)',tagline:'Undangan digital elegan',harga:79000,
  posting:['Promo undangan digital bulan ini','Tips memilih tema undangan'],produk:['Paket Undangan Lengkap','Paket Undangan Basic'],
  galeri:['Desain Floral Sage','Desain Pearl White'],
  masukJenis:'pesanan',masukNama:['Calon Pengantin Contoh','Calon Pengantin Contoh 2'],masukPesan:'Mau pesan paket lengkap untuk acara bulan depan.'},
 'tapak-kicks':{usaha:'Tapak Kicks (contoh)',klien:'Mas Dimas (contoh)',tagline:'Sneakers original, siap kirim',harga:99000,
  posting:['Restock seri lari favorit','Cara merawat sneakers putih'],produk:['Runner Putih (contoh)','Court Classic (contoh)'],
  galeri:['Koleksi terbaru','Detail jahitan'],
  masukJenis:'pesanan',masukNama:['Pembeli Contoh','Pembeli Contoh 2'],masukPesan:'Pesan ukuran 42, masih ada?'},
 'peta-toko':{usaha:'Warung Peta Rasa (contoh)',klien:'Bu Lestari (contoh)',tagline:'Masakan rumahan dekat Anda',harga:79000,
  posting:['Menu spesial hari ini','Promo paket keluarga'],produk:['Paket Keluarga (contoh)','Nasi Campur (contoh)'],
  galeri:['Suasana warung','Menu andalan'],
  masukJenis:'pesanan',masukNama:['Pelanggan Contoh','Pelanggan Contoh 2'],masukPesan:'Pesan paket keluarga untuk jam 12.'},
 'feed-rapi':{usaha:'FeedRapi Studio (contoh)',klien:'Kak Nadia (contoh)',tagline:'Konten rapi, brand naik kelas',harga:99000,
  posting:['Behind the scene produksi konten','Tips feed konsisten'],produk:['Paket Konten Sebulan','Paket Desain Feed'],
  galeri:['Portofolio kafe','Portofolio klinik'],
  masukJenis:'kontak',masukNama:['Calon Klien Contoh','Calon Klien Contoh 2'],masukPesan:'Mau tanya paket konten untuk kafe saya.'},
 'baris-kode':{usaha:'Baris Kode Academy (contoh)',klien:'Kak Rizky (contoh)',tagline:'Belajar coding dari nol',harga:99000,
  posting:['Kelas web dasar dibuka','Jadwal mentoring minggu ini'],produk:['Kelas Web Dasar','Kelas JavaScript Lanjutan'],
  galeri:['Suasana kelas','Hasil karya siswa'],
  masukJenis:'pendaftaran',masukNama:['Calon Siswa Contoh','Calon Siswa Contoh 2'],masukPesan:'Mau daftar kelas web dasar gelombang ini.'},
 'gelas-racik':{usaha:'Gelas Racik (contoh)',klien:'Mas Arka (contoh)',tagline:'Kelas kopi dan kafe rumahan',harga:99000,
  posting:['Kelas latte art dibuka','Jadwal cupping minggu ini'],produk:['Kelas Barista Dasar','Kelas Seduh Manual'],
  galeri:['Praktik latte art','Bar kopi kami'],
  masukJenis:'pendaftaran',masukNama:['Calon Peserta Contoh','Calon Peserta Contoh 2'],masukPesan:'Mau daftar kelas barista dasar.'},
 'hari-tertata':{usaha:'Hari Tertata (contoh)',klien:'Kak Maya (contoh)',tagline:'Planner untuk hari yang rapi',harga:59000,
  posting:['Tips mengatur jadwal mingguan','Template planner baru'],produk:['Paket Planner Digital','Paket Planner + Habit Tracker'],
  galeri:['Contoh halaman planner','Setup meja kerja'],
  masukJenis:'pendaftaran',masukNama:['Calon Peserta Contoh','Calon Peserta Contoh 2'],masukPesan:'Mau ikut kelas produktivitas bulan ini.'},
 'gerbang-ilmu':{usaha:'SMP Cahaya Nusantara (contoh)',klien:'Bu Ratna (contoh)',tagline:'Sekolah unggul, karakter kuat',harga:99000,
  posting:['PPDB Gelombang 1 Dibuka','Jadwal ujian semester'],produk:['Laboratorium Komputer','Perpustakaan'],
  galeri:['Upacara bendera','Kegiatan ekstrakurikuler'],
  masukJenis:'ppdb',masukNama:['Calon Siswa Contoh','Calon Siswa Contoh 2'],masukPesan:'Mau daftar gelombang 1.'}};
function tanggalGeser(n){var d=new Date();d.setDate(d.getDate()-n);return d.toISOString().slice(0,10)}
function demoData(){
 var tema=NICHE_TEMA[nicheAktif()];
 var cfg=DEMO_CFG[tema];
 var nama=NICHE_NAMA[nicheAktif()];
 function item(id,jenis,judul,isi,harga,kategori,status,geser){
  return {id:id,jenis:jenis,judul:judul,isi:isi,harga:harga,foto_url:'',kategori:kategori,status:status,tanggal:tanggalGeser(geser),extra:{}}}
 return {profil:{site_id:CFG.siteId||'PJ-CONTOH',nama_klien:cfg.klien,nama_usaha:CFG.businessName||cfg.usaha,
  email:'demo@contoh.id',template:nama,jenis:'Dashboard Saja',harga:149000,domain:[location.hostname||'contoh.domainanda.com'],batas_domain:3,
  status:'aktif',tanggal_mulai:tanggalGeser(0),berakhir:tanggalGeser(-730),sisa_hari:730,
  konten:{nama_usaha:cfg.usaha,tagline:cfg.tagline,whatsapp:'081234567890',alamat:'Jl. Contoh No. 1',jam_buka:'Senin-Sabtu 08.00-17.00',deskripsi:'Data contoh untuk demo panel.',warna_aksen:'#1756c9'}},
 koleksi:[
  item('PST-DEMO1','posting',cfg.posting[0]+' (contoh)','Isi pengumuman contoh yang tampil di website.', '', 'Pengumuman','terbit',0),
  item('PST-DEMO2','posting',cfg.posting[1]+' (contoh)','Artikel contoh kedua, masih draf.','','Info','draf',2),
  item('PRD-DEMO1','produk',cfg.produk[0],'Keterangan contoh, harga dan foto bisa diganti dari panel.',cfg.harga,'Unggulan','terbit',1),
  item('PRD-DEMO2','produk',cfg.produk[1],'Pilihan contoh kedua untuk pengunjung website.',Math.round(cfg.harga*0.7),'Umum','terbit',3),
  item('GAL-DEMO1','galeri',cfg.galeri[0],'','', 'Kegiatan','terbit',1),
  item('GAL-DEMO2','galeri',cfg.galeri[1],'','', 'Kegiatan','terbit',4)],
 masuk:[
  {id:'DM-2026-001',jenis:cfg.masukJenis,nama:cfg.masukNama[0],whatsapp:'081234567890',pesan:cfg.masukPesan,status:'baru',tanggal:tanggalGeser(0),extra:{sumber:'Formulir website'}},
  {id:'DM-2026-002',jenis:cfg.masukJenis,nama:cfg.masukNama[1],whatsapp:'081234567891',pesan:cfg.masukPesan,status:'diproses',tanggal:tanggalGeser(1),extra:{sumber:'Formulir website'}},
  {id:'DM-2026-003',jenis:'kontak',nama:'Pengunjung Contoh',whatsapp:'081234567892',pesan:'Tanya info jam buka.',status:'diterima',tanggal:tanggalGeser(2),extra:{}},
  {id:'DM-2026-004',jenis:'kontak',nama:'Pengunjung Contoh 2',whatsapp:'081234567893',pesan:'Terima kasih, sudah dibantu.',status:'selesai',tanggal:tanggalGeser(4),extra:{}}]};
}
var DEMO_DB=DEMO?demoData():null;
function demoPanggil(action,b){
 return new Promise(function(res,rej){setTimeout(function(){
  try{
   if(action==='klien_saya')res(JSON.parse(JSON.stringify(DEMO_DB.profil)));
   else if(action==='klien_koleksi_list')res(JSON.parse(JSON.stringify(DEMO_DB.koleksi)));
   else if(action==='klien_masuk_list')res(JSON.parse(JSON.stringify(DEMO_DB.masuk)));
   else if(action==='klien_simpan_konten'){DEMO_DB.profil.konten=b.konten;res(JSON.parse(JSON.stringify(DEMO_DB.profil)))}
   else if(action==='klien_koleksi_tambah'){var d=Object.assign({},b.data,{id:'DEMO-'+Math.random().toString(36).slice(2,8).toUpperCase()});DEMO_DB.koleksi.unshift(d);res(d)}
   else if(action==='klien_koleksi_ubah'){DEMO_DB.koleksi=DEMO_DB.koleksi.map(function(x){return x.id===b.data.id?b.data:x});res(b.data)}
   else if(action==='klien_koleksi_hapus'){DEMO_DB.koleksi=DEMO_DB.koleksi.filter(function(x){return x.id!==b.id});res({terhapus:b.id})}
   else if(action==='klien_masuk_ubah_status'){var m=DEMO_DB.masuk.filter(function(x){return x.id===b.id})[0];m.status=b.status;res(m)}
   else if(action==='klien_minta_perpanjang')res({link_wa:'https://wa.me/6285388722827'});
   else rej(new Error('action demo tidak dikenal'));
  }catch(e){rej(e)}
 },40)});
}
/* ---------- render ---------- */
function hitungModul(id){var m=modulById(id);return m.jenis?koleksi.filter(function(k){return k.jenis===m.jenis}).length:(id==='masuk'?masuk.filter(function(x){return x.status==='baru'}).length:0)}
function menuHtml(){
 return GRUP.map(function(g){
  return '<p class="side-grup">'+g.nama+'</p>'+g.modul.map(function(id){
   var m=modulById(id),n=hitungModul(id);
   return '<a href="#" data-hal="'+m.id+'" class="'+(halamanAktif===m.id?'aktif':'')+'">'+ikon(m.id)+esc(labelModul(m))+(n?'<span class="n">'+n+'</span>':'')+'</a>'}).join('')
 }).join('');
}
function pasangMenu(wadah){
 Array.prototype.forEach.call(wadah.querySelectorAll('[data-hal]'),function(a){
  a.addEventListener('click',function(e){e.preventDefault();halamanAktif=a.getAttribute('data-hal');kataCari='';tutupSheet();render();window.scrollTo(0,0)})});
}
function renderMenu(){
 $('menu').innerHTML=menuHtml();pasangMenu($('menu'));
 var bawah=[['ringkasan','Ringkasan'],['posting',labelModul(modulById('posting')).split(' ')[0]],['produk',labelModul(modulById('produk')).split(' ')[0]],['masuk','Masuk']];
 $('bottomNav').innerHTML=bawah.map(function(x){
  return '<a href="#" data-hal="'+x[0]+'" class="'+(halamanAktif===x[0]?'aktif':'')+'">'+ikon(x[0])+'<span>'+esc(x[1])+'</span></a>'}).join('')+
  '<button type="button" id="tombolLainnya">'+ikon('lainnya')+'<span>Lainnya</span></button>';
 pasangMenu($('bottomNav'));
 $('tombolLainnya').addEventListener('click',bukaSheet);
}
function bukaSheet(){
 $('sheetRoot').innerHTML='<div class="sheet-latar" id="sheetLatar"><div class="sheet"><h3>Semua menu</h3><nav class="side">'+menuHtml()+'</nav></div></div>';
 pasangMenu($('sheetRoot'));
 $('sheetLatar').addEventListener('click',function(e){if(e.target===this)tutupSheet()});
}
function tutupSheet(){$('sheetRoot').innerHTML=''}
function renderStats(){
 var baru=masuk.filter(function(m){return m.status==='baru'}).length;
 var terbit=koleksi.filter(function(k){return k.status==='terbit'}).length;
 var draf=koleksi.length-terbit;
 $('kartuStats').innerHTML=
  stat('Status website','<span class="pill '+esc(profil.status)+'">'+esc(profil.status)+'</span>','Versi Gratis \u00b7 dashboard dasar','ringkasan')+
  stat('Konten terbit',terbit,draf+' draf \u00b7 '+koleksi.length+' total','konten')+
  stat(labelModul(modulById('masuk'))+' baru',baru,masuk.length+' total data masuk','masuk');
 function stat(s,a,b,ic){return '<div class="stat"><div class="atas"><small>'+esc(s)+'</small><span class="ikon">'+ikon(ic,'sm')+'</span></div><div class="angka">'+a+'</div><div class="bawah">'+b+'</div></div>'}
}
function itemHtml(k){
 var m=MODUL.filter(function(x){return x.jenis===k.jenis})[0];
 return '<div class="item">'+(k.foto_url?'<img src="'+esc(k.foto_url)+'" alt="">':'<span class="thumb">'+ikon(m?m.id:'galeri')+'</span>')+
 '<div class="isi"><h3>'+esc(k.judul)+' <span class="pill '+esc(k.status)+'">'+esc(k.status)+'</span></h3>'+
 '<p>'+esc(k.isi||'')+'</p><p>'+[k.kategori,rupiah(k.harga),k.tanggal].filter(Boolean).map(esc).join(' \u00b7 ')+'</p></div>'+
 '<div class="aksi"><button class="btn abu kecil" data-ubah="'+esc(k.id)+'" type="button">Edit</button>'+
 '<button class="btn abu kecil" data-toggle="'+esc(k.id)+'" type="button">'+(k.status==='terbit'?'Jadikan draf':'Terbitkan')+'</button>'+
 '<button class="btn merah kecil" data-hapus="'+esc(k.id)+'" type="button">Hapus</button></div></div>';
}
function renderKoleksi(m){
 var items=koleksi.filter(function(k){return k.jenis===m.jenis});
 $('halaman').innerHTML='<section><div class="kepala"><div><h2>'+esc(labelModul(m))+'</h2>'+
 '<p class="ket">Yang berstatus terbit siap ditampilkan website kamu lewat API. Total '+items.length+' item.</p></div>'+
 '<input class="cari" id="cari" placeholder="Cari di '+esc(labelModul(m))+'\u2026" aria-label="Cari"><button class="btn" id="tambah" type="button">+ Tambah</button></div>'+
 '<div class="daftar" id="daftar">'+(items.length?items.map(itemHtml).join(''):'<div class="kosong">Belum ada. Klik Tambah untuk membuat yang pertama.</div>')+'</div></section>';
 $('tambah').addEventListener('click',function(){bukaDialog(m.jenis,null)});
 $('cari').addEventListener('input',function(){
  var q=this.value.toLowerCase();
  var hasil=items.filter(function(k){return (k.judul+' '+k.isi+' '+k.kategori).toLowerCase().indexOf(q)>=0});
  $('daftar').innerHTML=hasil.length?hasil.map(itemHtml).join(''):'<div class="kosong">Tidak ditemukan.</div>';
  pasangAksiItem(m);
 });
 pasangAksiItem(m);
}
function pasangAksiItem(m){
 function cari(id){return koleksi.filter(function(k){return k.id===id})[0]}
 Array.prototype.forEach.call(document.querySelectorAll('[data-ubah]'),function(b){
  b.addEventListener('click',function(){var k=cari(b.getAttribute('data-ubah'));bukaDialog(k.jenis,k)})});
 Array.prototype.forEach.call(document.querySelectorAll('[data-toggle]'),function(b){
  b.addEventListener('click',function(){var k=Object.assign({},cari(b.getAttribute('data-toggle')));
   k.status=k.status==='terbit'?'draf':'terbit';simpanItem(k,true)})});
 Array.prototype.forEach.call(document.querySelectorAll('[data-hapus]'),function(b){
  b.addEventListener('click',function(){var k=cari(b.getAttribute('data-hapus'));
   mintaKonfirmasi('\u201c'+k.judul+'\u201d akan dihapus permanen.',function(){
    panggil('klien_koleksi_hapus',{jenis:k.jenis,id:k.id}).then(muatUlang)
    .then(function(){pesan('Terhapus.',true)}).catch(function(e){pesan(e.message,false)})})})});
}
function mintaKonfirmasi(teks,cb){
 $('konfirmasiTeks').textContent=teks;konfirmasiCallback=cb;$('dialogKonfirmasi').showModal();
}
function bukaDialog(jenis,k){
 var m=MODUL.filter(function(x){return x.jenis===jenis})[0];
 $('dialogJudul').textContent=(k?'Edit ':'Tambah ')+(m?labelModul(m):jenis);
 $('f_jenis').value=jenis;$('f_id').value=k?k.id:'';
 $('f_judul').value=k?k.judul:'';$('f_isi').value=k?k.isi:'';
 $('f_harga').value=k&&k.harga!==''?k.harga:'';$('f_kategori').value=k?k.kategori:'';
 $('f_tanggal').value=k?k.tanggal:new Date().toISOString().slice(0,10);
 $('f_status').value=k?k.status:'terbit';$('f_foto').value=k?k.foto_url:'';
 $('dialogItem').showModal();
}
function simpanItem(data,ubah){
 return panggil(ubah?'klien_koleksi_ubah':'klien_koleksi_tambah',{data:data})
 .then(muatUlang).then(function(){pesan('Tersimpan.',true)})
 .catch(function(e){pesan(e.message,false);throw e});
}
function renderMasuk(){
 var items=masuk.filter(function(m){return !filterMasuk||m.jenis===filterMasuk});
 var jenisAda=[];masuk.forEach(function(m){if(jenisAda.indexOf(m.jenis)<0)jenisAda.push(m.jenis)});
 var opsi=[''].concat(jenisAda).map(function(j){
  return '<option value="'+esc(j)+'"'+(filterMasuk===j?' selected':'')+'>'+(j?esc(j.toUpperCase()):'Semua jenis')+'</option>'}).join('');
 $('halaman').innerHTML='<section><div class="kepala"><div><h2>'+esc(labelModul(modulById('masuk')))+'</h2>'+
 '<p class="ket">Data dari formulir website Anda. Ubah statusnya di sini; pengirim bisa cek status pakai nomor + WhatsApp.</p></div>'+
 '<select class="cari" id="filterMasuk" aria-label="Saring jenis">'+opsi+'</select></div><div class="daftar">'+
 (items.length?items.map(function(m){
   var extra=Object.keys(m.extra||{}).map(function(k){return k+': '+m.extra[k]}).join(' \u00b7 ');
   var st=['baru','diproses','diterima','ditolak','selesai'].map(function(s){
     return '<option'+(m.status===s?' selected':'')+'>'+s+'</option>'}).join('');
   return '<div class="item"><span class="thumb">'+ikon('masuk')+'</span><div class="isi"><h3>'+esc(m.nama)+' <span class="pill '+esc(m.status)+'">'+esc(m.status)+'</span></h3>'+
   '<p>'+esc(String(m.jenis).toUpperCase())+' \u00b7 '+esc(m.id)+' \u00b7 '+esc(m.tanggal)+' \u00b7 WA '+esc(m.whatsapp)+'</p>'+
   '<p>'+esc(m.pesan||'')+'</p>'+(extra?'<p>'+esc(extra)+'</p>':'')+'</div>'+
   '<div class="aksi"><select data-status="'+esc(m.id)+'" aria-label="Status">'+st+'</select>'+
   '<a class="btn abu kecil" href="https://wa.me/62'+esc(String(m.whatsapp).replace(/^0/,''))+'" target="_blank" rel="noopener">Chat WA</a></div></div>';
 }).join(''):'<div class="kosong">Belum ada data masuk.</div>')+'</div></section>';
 $('filterMasuk').addEventListener('change',function(){filterMasuk=this.value;render()});
 Array.prototype.forEach.call(document.querySelectorAll('[data-status]'),function(sel){
  sel.addEventListener('change',function(){
   panggil('klien_masuk_ubah_status',{id:sel.getAttribute('data-status'),status:sel.value})
   .then(muatUlang).then(function(){pesan('Status diperbarui.',true)})
   .catch(function(e){pesan(e.message,false)})})});
}
function renderPengaturan(){
 var k=profil.konten||{};
 $('halaman').innerHTML='<section><h2>Pengaturan Website</h2>'+
 '<p class="ket">Identitas, kontak, foto, warna, sosmed, dan SEO. Foto/logo memakai link gambar https yang sudah online.</p>'+
 '<div class="grid">'+FIELDS.filter(function(f){return f!=='deskripsi'&&f!=='warna_aksen'}).map(function(f){
   return '<div><label>'+LABEL_SETTING[f]+'</label><input id="k_'+f+'" value="'+esc(k[f]||(f==='nama_usaha'?profil.nama_usaha:''))+'"></div>'}).join('')+'</div>'+
 '<label>Deskripsi usaha</label><textarea id="k_deskripsi">'+esc(k.deskripsi||'')+'</textarea>'+
 '<label>Warna aksen website</label><div class="warna"><input type="color" id="k_warna_pilih" value="'+(/^#[0-9a-fA-F]{6}$/.test(k.warna_aksen||'')?k.warna_aksen:'#5b3df0')+'">'+
 '<input id="k_warna_aksen" value="'+esc(k.warna_aksen||'')+'" placeholder="#5b3df0"></div>'+
 '<div class="baris"><button class="btn" id="simpanSetting" type="button">Simpan pengaturan</button></div></section>';
 $('k_warna_pilih').addEventListener('input',function(){$('k_warna_aksen').value=this.value});
 $('simpanSetting').addEventListener('click',function(){
  var konten={};FIELDS.forEach(function(f){konten[f]=$('k_'+f).value.trim()});
  var btn=this;btn.disabled=true;
  panggil('klien_simpan_konten',{site_id:profil.site_id,konten:konten})
  .then(function(p){profil=p;render();pesan('Pengaturan tersimpan.',true)})
  .catch(function(e){pesan(e.message,false)}).then(function(){btn.disabled=false});
 });
}
function grafikHtml(){
 var hari=['Min','Sen','Sel','Rab','Kam','Jum','Sab'];
 var kolom=[];
 for(var geser=6;geser>=0;geser--){
  var tgl=tanggalGeser(geser);
  var konten=koleksi.filter(function(k){return k.tanggal===tgl}).length;
  var data=masuk.filter(function(m){return m.tanggal===tgl}).length;
  kolom.push({label:hari[new Date(tgl+'T12:00:00').getDay()],konten:konten,data:data});
 }
 var maks=Math.max(1,Math.max.apply(null,kolom.map(function(k){return k.konten+k.data})));
 return '<div class="grafik" role="img" aria-label="Grafik aktivitas 7 hari terakhir">'+kolom.map(function(k){
   var total=k.konten+k.data;
   return '<div class="kolom"><span class="nilai">'+total+'</span>'+
   '<div class="batang" style="height:'+Math.max(4,total/maks*118)+'px" title="Konten '+k.konten+', data masuk '+k.data+'"></div></div>'}).join('')+'</div>'+
  '<div class="grafik-label">'+kolom.map(function(k){return '<span>'+k.label+'</span>'}).join('')+'</div>'+
  '<div class="legenda"><span><i></i>Aktivitas per hari (konten + data masuk, 7 hari terakhir)</span></div>';
}
function statusHtml(){
 var urutan=['baru','diproses','diterima','selesai','ditolak'];
 var maks=Math.max(1,masuk.length);
 return '<div class="status-baris">'+urutan.map(function(s){
  var n=masuk.filter(function(m){return m.status===s}).length;
  return '<div class="sb"><span class="pill '+s+'">'+s+'</span><span class="rel"><i style="width:'+(n/maks*100)+'%"></i></span><span>'+n+'</span></div>'}).join('')+'</div>';
}
function renderRingkasan(){
 var terbaru=masuk.slice(0,4);
 $('halaman').innerHTML=
 '<section><h2>Selamat datang, '+esc(profil.nama_klien||profil.nama_usaha)+'</h2>'+
 '<p class="ket">Website '+esc(profil.nama_usaha)+' ('+esc(profil.template)+') berstatus '+esc(profil.status)+
 '. Pilih modul untuk mulai mengelola.</p>'+
 '<div class="modul-grid">'+MODUL.filter(function(m){return m.jenis}).map(function(m){
   var n=koleksi.filter(function(k){return k.jenis===m.jenis}).length;
   return '<button data-ke="'+m.id+'" type="button"><span class="ikon">'+ikon(m.id,'sm')+'</span><b>'+esc(labelModul(m))+'</b><small>'+n+' item</small></button>'}).join('')+'</div></section>'+
 '<div class="duo"><section><h2>Aktivitas 7 hari terakhir</h2><p class="ket">Dari tanggal konten dan data masuk Anda.</p>'+grafikHtml()+'</section>'+
 '<section><h2>Status '+esc(labelModul(modulById('masuk')))+'</h2><p class="ket">'+masuk.length+' data masuk tercatat.</p>'+statusHtml()+
 '<div class="baris"><button class="btn abu kecil" data-ke="masuk" type="button">Lihat semua data masuk</button></div></section></div>'+
 '<section><h2>Data masuk terbaru</h2><div class="daftar">'+
 (terbaru.length?terbaru.map(function(m){
   return '<div class="item"><span class="thumb">'+ikon('masuk')+'</span><div class="isi"><h3>'+esc(m.nama)+' <span class="pill '+esc(m.status)+'">'+esc(m.status)+'</span></h3>'+
   '<p>'+esc(String(m.jenis).toUpperCase())+' \u00b7 '+esc(m.id)+' \u00b7 '+esc(m.tanggal)+'</p><p>'+esc(m.pesan||'')+'</p></div></div>'}).join('')
  :'<div class="kosong">Belum ada data masuk.</div>')+'</div></section>';
 Array.prototype.forEach.call(document.querySelectorAll('[data-ke]'),function(b){
  b.addEventListener('click',function(){halamanAktif=b.getAttribute('data-ke');render();window.scrollTo(0,0)})});
}
function renderCari(){
 var q=kataCari.toLowerCase();
 var hasil=koleksi.filter(function(k){return (k.judul+' '+k.isi+' '+k.kategori+' '+k.jenis).toLowerCase().indexOf(q)>=0});
 $('halaman').innerHTML='<section><h2>Hasil cari: \u201c'+esc(kataCari)+'\u201d</h2><p class="ket">'+hasil.length+' item ditemukan di semua modul.</p>'+
 '<div class="daftar">'+(hasil.length?hasil.map(itemHtml).join(''):'<div class="kosong">Tidak ditemukan. Coba kata lain.</div>')+'</div></section>';
 pasangAksiItem(modulById('posting'));
}
function render(){
 if(!profil)return;
 terapkanTema();
 $('tplNama').classList.remove('sembunyi');$('tplNama').innerHTML='Jenis usaha<b>'+esc(profil.template)+'</b>'+esc(profil.nama_usaha);
 $('sideKaki').textContent=DEMO?'Mode contoh \u2014 tanpa database, perubahan hanya di browser ini.':'Terhubung ke API kamu.';
 $('badgeLogin').textContent=DEMO?'Mode contoh (tanpa database)':'Terhubung API';
 var baruN=masuk.filter(function(m){return m.status==='baru'}).length;var lb=$('loncengBadge');lb.textContent=baruN;lb.style.display=baruN?'block':'none';
 $('avatar').textContent=(profil.nama_klien||profil.nama_usaha||'P').trim().charAt(0).toUpperCase();
 var m=modulById(halamanAktif);
 $('crumbJudul').textContent=kataCari?'Pencarian':labelModul(m);
 renderMenu();renderStats();
 if(kataCari)renderCari();
 else if(m.jenis)renderKoleksi(m);
 else if(m.id==='masuk')renderMasuk();
 else if(m.id==='pengaturan')renderPengaturan();
 else renderRingkasan();
}
function muatUlang(){
 return Promise.all([panggil('klien_koleksi_list'),panggil('klien_masuk_list')])
 .then(function(r){koleksi=r[0]||[];masuk=r[1]||[];render()});
}
function tampilProfil(p){
 profil=p;
 $('bagianLogin').classList.add('sembunyi');
 $('isiPanel').classList.remove('sembunyi');
 $('bottomNav').classList.remove('sembunyi');
 $('avatar').classList.remove('sembunyi');
 $('barisKeluar2').classList.remove('sembunyi');
 $('akunMasuk2').textContent='Masuk sebagai '+(p.email||'');
 $('temaWrap').classList.remove('sembunyi');
 return muatUlang();
}
function setelahLogin(resp){
 idToken=resp.credential||'';
 if(!idToken){pesan('Login Google gagal, coba lagi.',false);return}
 try{sessionStorage.setItem('pjl_token',idToken)}catch(e){}
 pesan('Memuat dashboard Anda...',true);
 panggil('klien_saya').then(tampilProfil)
 .then(function(){pesan('Selamat datang, '+(profil.nama_klien||profil.nama_usaha)+'.',true)})
 .catch(function(e){pesan(e.message,false)});
}
function keluar(){
 idToken='';profil=null;koleksi=[];masuk=[];
 try{sessionStorage.removeItem('dashboard-saja-masuk');localStorage.removeItem('dashboard-saja-token')}catch(e){}
 $('isiPanel').classList.add('sembunyi');$('bottomNav').classList.add('sembunyi');
 $('avatar').classList.add('sembunyi');$('temaWrap').classList.add('sembunyi');
 $('bagianLogin').classList.remove('sembunyi');$('tplNama').classList.add('sembunyi');
 terapkanTema();tampilLogin();
 pesan('Anda sudah keluar.',true);
}
function tampilLogin(){
 var w=$('peringatan');w.style.display='block';
 w.textContent=DEMO?'Mode contoh: file dashboard mentah tanpa database/backend. Data di bawah contoh berlabel, perubahan hanya di browser ini. Sambungkan API kamu di config.js untuk data sungguhan.':'Terhubung ke API kamu. Login diverifikasi backend kamu.';
 $('badgeLogin').textContent=DEMO?'Mode contoh (tanpa database)':'Login';
 var kartu=document.querySelector('.login-kartu');
 kartu.innerHTML='<div class="logo"><i><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 20V6a2 2 0 0 1 2-2h4v16H4zM10 20V10h4v10h-4zM14 20V4h4a2 2 0 0 1 2 2v14h-6z" fill="currentColor"/></svg></i><span><b>'+esc(CFG.businessName||'Dashboard')+'</b><small>Dashboard Saja</small></span></div>'+
 '<h2>Masuk ke dashboard</h2><p class="ket">'+(DEMO?'Ini tampilan login contoh. File mentah ini tidak punya database, jadi keamanan login sungguhan tanggung jawab backend kamu. Klik Masuk untuk melihat dashboard contoh.':'Masuk dengan akun dari backend kamu.')+'</p>'+
 '<label>Email</label><input id="loginEmail" type="email" value="'+(DEMO?'admin@contoh.id':'')+'" autocomplete="username">'+
 '<label>Password</label><input id="loginPassword" type="password" value="'+(DEMO?'contoh':'')+'" autocomplete="current-password">'+
 '<div class="baris"><button class="btn" id="tombolMasuk" type="button">Masuk</button></div>';
 $('tombolMasuk').addEventListener('click',function(){
  if(DEMO){try{sessionStorage.setItem('dashboard-saja-masuk','1')}catch(e){}masukDashboard();return}
  apiFetch('/auth/login',{method:'POST',body:{email:$('loginEmail').value.trim(),password:$('loginPassword').value}})
  .then(function(d){if(d&&d.token)try{localStorage.setItem('dashboard-saja-token',d.token)}catch(e){}masukDashboard()})
  .catch(function(e){pesan(e.message,false)});
 });
}
function masukDashboard(){
 panggil('klien_saya').then(tampilProfil).then(function(){pesan('Selamat datang di dashboard.',true)})
 .catch(function(e){pesan(e.message,false)});
}
function initDashboard(){
 terapkanTema();
 document.querySelectorAll('.logo b').forEach(function(e){e.textContent=CFG.businessName||'Dashboard'});
 document.querySelectorAll('.logo small').forEach(function(e){e.textContent='Dashboard Saja Gratis'});
 var sudah=false;try{sudah=!!sessionStorage.getItem('dashboard-saja-masuk')}catch(e){}
 if(CFG.showLogin===false||sudah||PARAMS.get('masuk')==='1')masukDashboard();
 else tampilLogin();
}
$('keluar').addEventListener('click',keluar);
$('keluar2').addEventListener('click',keluar);
$('dialogTutup').addEventListener('click',function(){$('dialogItem').close()});
$('konfirmasiBatal').addEventListener('click',function(){$('dialogKonfirmasi').close()});
$('konfirmasiYa').addEventListener('click',function(){
 $('dialogKonfirmasi').close();
 if(konfirmasiCallback)konfirmasiCallback();konfirmasiCallback=null;
});
$('dialogSimpan').addEventListener('click',function(){
 var data={id:$('f_id').value,jenis:$('f_jenis').value,judul:$('f_judul').value.trim(),
  isi:$('f_isi').value.trim(),harga:$('f_harga').value.trim(),kategori:$('f_kategori').value.trim(),
  tanggal:$('f_tanggal').value,status:$('f_status').value,foto_url:$('f_foto').value.trim()};
 if(!data.judul){pesan('Judul wajib diisi.',false);return}
 simpanItem(data,!!data.id).then(function(){$('dialogItem').close()}).catch(function(){});
});
$('cariGlobal').addEventListener('keydown',function(e){
 if(e.key==='Enter'){kataCari=this.value.trim();if(profil)render()}
});
$('tombolTema').addEventListener('click',function(e){
 e.stopPropagation();
 var pop=$('temaPop'),buka=pop.classList.contains('sembunyi');
 pop.classList.toggle('sembunyi',!buka);
 this.setAttribute('aria-expanded',String(buka));
});
document.addEventListener('click',function(e){
 if(!$('temaWrap').contains(e.target)&&!(e.target.closest&&e.target.closest('.tema-opsi'))){$('temaPop').classList.add('sembunyi');$('tombolTema').setAttribute('aria-expanded','false')}
});
document.addEventListener('keydown',function(e){
 if(e.key==='Escape'){$('temaPop').classList.add('sembunyi');tutupSheet()}
});
$('tombolLonceng').addEventListener('click',function(){if(profil){halamanAktif='masuk';kataCari='';render();window.scrollTo(0,0)}});
function pratinjauForm(){
 var el=$('f_pratinjau');if(!el)return;
 el.innerHTML='<small>Pratinjau</small><h3 style="margin:6px 0">'+esc($('f_judul').value||'Judul item')+'</h3>'+
 ($('f_foto').value?'<img src="'+esc($('f_foto').value)+'" alt="" style="max-width:100%;border-radius:10px">':'')+
 '<p>'+esc($('f_isi').value||'Keterangan item tampil di sini.')+'</p><p>'+[ $('f_kategori').value, rupiah($('f_harga').value), $('f_status').value].filter(Boolean).map(esc).join(' \u00b7 ')+'</p>';
}
['f_judul','f_isi','f_harga','f_kategori','f_status','f_foto'].forEach(function(id){$(id).addEventListener('input',pratinjauForm)});
var _buka=bukaDialog;bukaDialog=function(j,k){_buka(j,k);pratinjauForm()};
$('f_upload').addEventListener('change',function(){
 var f=this.files[0];if(!f)return;
 if(DEMO){pesan('Mode contoh: unggah foto perlu API kamu. Tempel URL foto saja.',false);return}
 var fd=new FormData();fd.append('file',f);var h={};
 try{var t=localStorage.getItem('dashboard-saja-token');if(t)h.Authorization='Bearer '+t}catch(e){}
 fetch(API+'/upload',{method:'POST',headers:h,body:fd}).then(function(r){return r.json()})
 .then(function(j){var url=(j.data&&j.data.url)||j.url;if(!url)throw new Error('Respons upload tidak ada url');$('f_foto').value=url;pratinjauForm();pesan('Foto terunggah.',true)})
 .catch(function(e){pesan(e.message,false)});
});
initDashboard();
