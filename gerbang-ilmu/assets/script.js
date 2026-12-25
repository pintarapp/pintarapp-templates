/* ===== Konfigurasi template Gerbang Ilmu =====
   PPDB_ENDPOINT: URL Web App Apps Script backend sekolah (lihat folder sekolah-backend).
   Kosong = mode demo lokal: data tersimpan di perangkat ini, nomor dibuat otomatis.
   WA_PANITIA: nomor WhatsApp panitia PPDB sekolah, format 62xxxxxxxxxxx. */
var PPDB_ENDPOINT = "";
var WA_PANITIA = "6281234567890";
var TAHUN_PPDB = "2027";

function $(s){return document.querySelector(s)}
function $$(s){return Array.prototype.slice.call(document.querySelectorAll(s))}
function normWa(w){w=String(w||"").replace(/\D/g,"");if(w.indexOf("62")===0)w="0"+w.slice(2);return w}
function waLink(text){return "https://wa.me/"+WA_PANITIA+"?text="+encodeURIComponent(text)}
$("#waFloat").href = waLink("Halo panitia PPDB, saya ingin bertanya tentang pendaftaran siswa baru.");

/* tab program */
$$(".tab").forEach(function(t){t.addEventListener("click",function(){
  $$(".tab").forEach(function(x){x.classList.remove("on")});t.classList.add("on");
  $$(".tab-panel").forEach(function(p){p.classList.toggle("on",p.getAttribute("data-panel")===t.getAttribute("data-tab"))});
})});

/* filter berita */
$$(".fbtn").forEach(function(b){b.addEventListener("click",function(){
  $$(".fbtn").forEach(function(x){x.classList.remove("on")});b.classList.add("on");
  var f=b.getAttribute("data-filter"),n=0;
  $$("#newsGrid .news-card").forEach(function(c){
    var show=f==="semua"||c.getAttribute("data-cat")===f;
    c.style.display=show?"":"none";if(show)n++;
  });
  $("#newsEmpty").style.display=n?"none":"block";
})});

/* faq */
$$(".faq-q").forEach(function(q){q.addEventListener("click",function(){
  q.parentElement.classList.toggle("on");
})});

/* modal */
var modal=$("#ppdbModal");
function openModal(tab){
  modal.classList.add("open");document.body.style.overflow="hidden";
  $$(".mtab").forEach(function(t){t.classList.toggle("on",t.getAttribute("data-mtab")===tab)});
  $$(".mpanel").forEach(function(p){p.classList.toggle("on",p.getAttribute("data-mpanel")===tab)});
}
function closeModal(){modal.classList.remove("open");document.body.style.overflow=""}
$$("[data-open-ppdb]").forEach(function(b){b.addEventListener("click",function(e){e.preventDefault();openModal("daftar")})});
$$("[data-open-cek]").forEach(function(b){b.addEventListener("click",function(e){e.preventDefault();openModal("cek")})});
$("#modalClose").addEventListener("click",closeModal);
$("#successClose").addEventListener("click",closeModal);
modal.addEventListener("click",function(e){if(e.target===modal)closeModal()});
document.addEventListener("keydown",function(e){if(e.key==="Escape")closeModal()});
$$(".mtab").forEach(function(t){t.addEventListener("click",function(){openModal(t.getAttribute("data-mtab"))})});

/* penyimpanan demo lokal */
var LS_KEY="gerbang-ilmu-ppdb-demo";
function loadDemo(){try{return JSON.parse(localStorage.getItem(LS_KEY)||"[]")}catch(e){return[]}}
function saveDemo(rows){try{localStorage.setItem(LS_KEY,JSON.stringify(rows))}catch(e){}}
var CONTOH=[{nomor:"PPDB-"+TAHUN_PPDB+"-0142",nama:"Nadia Putri",asal:"SDN 01 Contoh",wa:"081234567890",jalur:"Prestasi",program:"Bilingual",status:"Diterima"}];

function showResult(el,ok,html){el.className="cek-result "+(ok?"ok":"err");el.innerHTML=html}
function statusText(r){
  return "<b>"+r.nama+"</b> · "+r.nomor+"<br>Jalur "+r.jalur+" · Program "+r.program+
    "<br>Status: <b>"+r.status+"</b>"+
    (r.status==="Diterima"?"<br>Selamat! Silakan daftar ulang sesuai jadwal panitia.":
     r.status==="Verifikasi"?"<br>Berkas sedang diperiksa panitia. Pantau WhatsApp orang tua.":
     "<br>Pendaftaran tercatat, menunggu verifikasi berkas panitia.");
}

/* kirim pendaftaran */
$("#ppdbForm").addEventListener("submit",function(e){
  e.preventDefault();
  var nama=$("#fNama").value.trim(),asal=$("#fAsal").value.trim(),wa=normWa($("#fWa").value),
      jalur=$("#fJalur").value,program=$("#fProgram").value,err=$("#formError");
  if(nama.length<3)return showResult(err,false,"Nama calon siswa belum lengkap.");
  if(asal.length<3)return showResult(err,false,"Asal sekolah belum diisi.");
  if(!/^08\d{8,12}$/.test(wa))return showResult(err,false,"Nomor WhatsApp orang tua tidak valid. Gunakan format 08xxxxxxxxxx.");
  err.className="cek-result";
  var data={nama:nama,asal:asal,wa:wa,jalur:jalur,program:program};
  function selesai(nomor){
    $("#ppdbForm").style.display="none";
    $("#successNomor").textContent=nomor;
    $("#successDetail").textContent=nama+" · Jalur "+jalur+" · Program "+program+". Status awal: Baru masuk.";
    $("#successWa").href=waLink("Halo panitia PPDB, saya baru mendaftar online.\nNomor: "+nomor+"\nNama calon: "+nama+"\nJalur: "+jalur+"\nProgram: "+program);
    $("#ppdbSuccess").classList.add("on");
  }
  if(PPDB_ENDPOINT){
    fetch(PPDB_ENDPOINT,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},
      body:JSON.stringify({action:"daftar",data:data})})
      .then(function(r){return r.json()})
      .then(function(j){if(j&&j.ok)selesai(j.nomor);else showResult(err,false,(j&&j.pesan)||"Pendaftaran gagal, coba lagi atau hubungi panitia via WhatsApp.")})
      .catch(function(){showResult(err,false,"Tidak bisa menghubungi server PPDB. Periksa koneksi, atau daftar lewat WhatsApp panitia.")});
  }else{
    var rows=loadDemo();
    var nomor="PPDB-"+TAHUN_PPDB+"-"+String(143+rows.length).padStart(4,"0");
    data.nomor=nomor;data.status="Baru masuk";rows.push(data);saveDemo(rows);
    selesai(nomor);
  }
});

/* cek status */
function cekStatus(nomor,wa,el){
  nomor=String(nomor||"").trim().toUpperCase();wa=normWa(wa);
  if(!nomor||!wa)return showResult(el,false,"Isi nomor pendaftaran dan WhatsApp orang tua dulu.");
  if(PPDB_ENDPOINT){
    fetch(PPDB_ENDPOINT+"?action=cek_status&nomor="+encodeURIComponent(nomor)+"&wa="+encodeURIComponent(wa))
      .then(function(r){return r.json()})
      .then(function(j){if(j&&j.ok)showResult(el,true,statusText(j.data));else showResult(el,false,(j&&j.pesan)||"Data tidak ditemukan. Periksa nomor dan WhatsApp-nya.")})
      .catch(function(){showResult(el,false,"Tidak bisa menghubungi server PPDB. Coba lagi sebentar.")});
    return;
  }
  var rows=CONTOH.concat(loadDemo());
  for(var i=0;i<rows.length;i++){
    if(rows[i].nomor===nomor&&normWa(rows[i].wa)===wa)return showResult(el,true,statusText(rows[i]));
  }
  showResult(el,false,"Data tidak ditemukan. Periksa nomor pendaftaran dan WhatsApp orang tua yang dipakai saat mendaftar.");
}
$("#cekBtn")?.addEventListener("click",function(){cekStatus($("#cekNomor").value,$("#cekWa").value,$("#cekResult"))});
$("#mCekBtn")?.addEventListener("click",function(){cekStatus($("#mCekNomor").value,$("#mCekWa").value,$("#mCekResult"))});
