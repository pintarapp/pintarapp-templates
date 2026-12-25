(function(){
if(window.__kjPop)return;window.__kjPop=1;
var HARGA={Melati:2450000,Senja:1950000,Rimba:2750000,Aksara:1750000};
var RASIO={50:1600000/2400000,100:1,200:3800000/2400000,300:4800000/2400000};
var SUB={Melati:'Putih gading, pita satin tipis, bunga kering kecil',Senja:'Amplop cokelat muda dengan tinta tembaga',Rimba:'Hijau daun pekat, aksen garis emas tipis',Aksara:'Tipografi besar, tanpa ornamen berlebihan'};
var bd=document.getElementById('kjPopBd'),panel=bd.querySelector('.kj-pop');
var cur={nama:'',paket:false};
function rp(n){return 'Rp'+Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g,'.');}
function estimasi(){if(cur.paket)return 85000;var q=+document.getElementById('kjQty').value;
 return Math.round(HARGA[cur.nama]*RASIO[q]/5000)*5000;}
function refresh(){var t=estimasi();document.getElementById('kjPopTotal').textContent=rp(t);
 document.getElementById('kjPopPer').textContent='sekitar '+rp(t/+document.getElementById('kjQty').value)+' per lembar, termasuk amplop dan segel';}
function place(){bd.style.height=Math.max(document.documentElement.scrollHeight,document.body.scrollHeight)+'px';
 var top,vh=window.innerHeight;
 try{if(window.parent!==window&&window.frameElement){var r=window.frameElement.getBoundingClientRect();
  vh=window.parent.innerHeight;top=Math.max(0,-r.top)+vh/2;}
 else top=window.scrollY+vh/2;}catch(e){top=window.scrollY+vh/2;}
 panel.style.maxHeight=(vh-28)+'px';panel.style.top=top+'px';}
function lock(on){try{document.body.style.overflow=on?'hidden':'';
 if(window.parent!==window)window.parent.document.body.style.overflow=on?'hidden':'';}catch(e){}}
function open(nama,paket){cur={nama:nama,paket:paket};
 document.getElementById('kjPopTitle').textContent='Pesan '+nama;
 document.getElementById('kjPopSub').textContent=SUB[nama];
 document.getElementById('kjPopSumLabel').textContent=paket?'Harga paket':'Estimasi total';
 document.getElementById('kjQtyWrap').style.display=paket?'none':'block';
 document.getElementById('kjErr').style.display='none';
 refresh();bd.classList.add('open');bd.setAttribute('aria-hidden','false');place();lock(true);
 setTimeout(function(){document.getElementById('kjNama').focus({preventScroll:true});},60);}
function close(){bd.classList.remove('open');bd.setAttribute('aria-hidden','true');lock(false);}
document.getElementById('kjPopX').addEventListener('click',close);
bd.addEventListener('click',function(e){if(e.target===bd)close();});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&bd.classList.contains('open'))close();});
window.addEventListener('resize',function(){if(bd.classList.contains('open'))place();});
document.getElementById('kjQty').addEventListener('change',refresh);
document.addEventListener('click',function(e){var a=e.target.closest?e.target.closest('a'):null;if(!a)return;
 var txt=(a.textContent||'').trim();
 var m=txt.match(/^Pesan (Melati|Senja|Rimba|Aksara)$/);
 if(m){e.preventDefault();open(m[1],false);return;}
 if(/^Pesan paket contoh$/i.test(txt)||/^Minta contoh$/i.test(txt)){e.preventDefault();open('Paket contoh',true);}});
document.getElementById('kjPopForm').addEventListener('submit',function(e){e.preventDefault();
 var nama=document.getElementById('kjNama').value.trim();
 var wa=document.getElementById('kjWa').value.trim();
 var err=document.getElementById('kjErr');
 if(!nama||wa.replace(/\D/g,'').length<9){err.textContent='Isi nama dan nomor WhatsApp yang valid dulu ya.';
  err.style.display='block';document.getElementById(!nama?'kjNama':'kjWa').focus();return;}
 var tgl=document.getElementById('kjTgl').value,cat=document.getElementById('kjCat').value.trim();
 var lines=['Halo Kertas Janji, saya mau pesan.','',
  'Pesanan: Undangan desain '+cur.nama];
 if(!cur.paket)lines.push('Jumlah: '+document.getElementById('kjQty').value+' lembar');
 lines.push((cur.paket?'Harga: ':'Estimasi total: ')+rp(estimasi()),'Nama: '+nama,'WhatsApp: '+wa);
 if(tgl){var d=new Date(tgl+'T00:00:00');
  lines.push('Tanggal acara: '+d.toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'}));}
 if(cat)lines.push('Catatan: '+cat);
 window.open('https://wa.me/6280000000000?text='+encodeURIComponent(lines.join('\n')),'_blank');});
})();
