/* Tapak Kicks - interaksi template: menu mobile, popup order WhatsApp, dll. */
document.getElementById('burger').onclick=function(){document.getElementById('mmenu').classList.toggle('open')};
var ico='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 14.4 7.2 16.9l.9-5.4L4.2 7.7l5.4-.8z"/></svg>';
var F=[
['Betul semua sepatunya asli?','Betul. Tiap pasang melewati pemeriksaan keaslian dan dilengkapi garansi uang kembali bila terbukti palsu.'],
['Pengirimannya berapa lama?','Order masuk sebelum 15.00 kami kirim hari yang sama. Perkiraan 1–2 hari Jabodetabek, 2–5 hari kota lain.'],
['Bisa bayar pakai apa saja?','Transfer bank, e-wallet, QRIS, kartu, dan COD untuk wilayah tertentu.'],
['Kalau ukurannya kekecilan?','Tukar ukuran gratis dalam 7 hari, syaratnya belum dipakai keluar dan dus serta tag masih utuh.'],
['Model incaran stoknya habis, bisa?','Bisa ikut pre-order untuk model tertentu. Chat admin untuk cek peluang dan estimasi tiba.'],
['Perlu siapin apa sebelum order?','Cukup tahu ukuran sepatu yang biasa kamu pakai, admin bantu cocokkan ke tabel tiap merek.']];
document.getElementById('faq').innerHTML=F.map(function(f){return '<details><summary>'+f[0]+'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></summary><div class="ans">'+f[1]+'</div></details>'}).join('');
