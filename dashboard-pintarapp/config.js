/* ============================================================
   KONFIGURASI DASHBOARD SAJA GRATIS — PintarApp Jasa
   Satu-satunya file yang perlu kamu ubah.
   Tanpa diisi, dashboard jalan mode contoh (data contoh
   berlabel, tanpa database). Isi apiBaseUrl untuk menyambungkan
   ke backend/database kamu sendiri.
   ============================================================ */
window.DASHBOARD_CONFIG = {
  businessName: "Usaha Saya",
  // Label menu: "umum" | "toko" | "sekolah" | "kelas"
  niche: "umum",
  // Warna awal: "" mengikuti jenis usaha. Pengguna bisa ganti
  // tema dari ikon palet di dashboard.
  themeDefault: "",
  // Login di file mentah ini hanya tampilan. Keamanan login
  // sungguhan tanggung jawab backend kamu.
  showLogin: true,
  // Alamat API kamu, contoh "https://api.domainanda.com"
  // Kosong = mode contoh tanpa database.
  apiBaseUrl: "",
  version: "1.0.0-gratis"
};

/* ENDPOINT API YANG DIHARAPKAN (semua JSON)
   Header: Authorization: Bearer <token> bila login menghasilkan token.
   Respons boleh { "ok": true, "data": ... } atau data langsung.

   POST /auth/login        {email, password} -> {token}
   GET  /profil            -> {nama_usaha, email, konten:{nama_usaha,
                               tagline, whatsapp, email, alamat, jam_buka,
                               harga_mulai, deskripsi, foto_url, logo_url,
                               warna_aksen, instagram, tiktok, youtube,
                               maps_url, judul_seo, deskripsi_seo}}
   GET  /konten            -> [ {id, jenis, judul, isi, harga, foto_url,
                               kategori, status, tanggal, extra:{}} ]
                               jenis versi Gratis: posting|produk|galeri
                               status: terbit|draf
   POST   /konten          body item (tanpa id) -> item tersimpan
   PUT    /konten/:id      body item lengkap    -> item tersimpan
   DELETE /konten/:id      -> {terhapus: id}
   GET  /data-masuk        -> [ {id, jenis, nama, whatsapp, pesan,
                               status, tanggal, extra:{}} ]
   PATCH  /data-masuk/:id  {status}             -> item tersimpan
   PUT  /pengaturan        {konten:{...}}       -> profil terbaru
   POST /upload            multipart "file"     -> {url:"https://..."}
   ============================================================ */
