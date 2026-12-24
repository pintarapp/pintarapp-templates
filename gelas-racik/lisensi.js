/* PintarApp Jasa - Lisensi. Isi SITE_ID dari admin setelah aktivasi WA. */
window.PJ_LISENSI=window.PJ_LISENSI||{siteId:'PJ-XXXXXX',endpoint:'https://script.google.com/macros/s/AKfycbx3Cqk9qSGRJfr3XDb3FDHwYCoNIGoMD_LIJBxW3JfTpyD-rubq1KsVa1ilfQxFBSj7uA/exec'};
(function(){var C=window.PJ_LISENSI,T='https://jasa.pintarapp.com/';
function badge(){if(document.getElementById('pj-badge'))return;var a=document.createElement('a');a.id='pj-badge';a.href=T;a.target='_blank';a.rel='noopener';a.textContent='Dibuat dengan PintarApp Jasa';a.style.cssText='position:fixed;left:12px;bottom:12px;z-index:2147483000;background:#241b4d;color:#fff;font:600 12px system-ui;padding:8px 12px;border-radius:999px;text-decoration:none;box-shadow:0 4px 16px rgba(0,0,0,.25)';document.body.appendChild(a)}
function popup(){try{var k='pj-popup-'+C.siteId;if(localStorage.getItem(k)===new Date().toISOString().slice(0,10))return;localStorage.setItem(k,new Date().toISOString().slice(0,10))}catch(e){}
var d=document.createElement('div');d.id='pj-popup';d.innerHTML='<b>Website ini dibuat dengan PintarApp Jasa</b><br><a href="'+T+'" target="_blank" rel="noopener">Lihat template & harga</a> <button type="button">Tutup</button>';
d.style.cssText='position:fixed;right:12px;bottom:56px;z-index:2147483000;background:#fff;color:#241b4d;font:14px system-ui;padding:14px;border-radius:14px;box-shadow:0 8px 30px rgba(0,0,0,.25);max-width:300px';
d.querySelector('button').onclick=function(){d.remove()};setTimeout(function(){document.body.appendChild(d)},8000);setTimeout(function(){d.remove()},30000)}
function kunci(){var secs=document.querySelectorAll('section,[data-premium]');secs.forEach(function(s,idx){var h=s.querySelector('h1,h2,h3');var t=(idx>=secs.length-3)||(s.getAttribute('data-premium')!==null)||(h&&/testimoni|tanya jawab|faq|harga paket|dashboard admin|jadwal ppdb/i.test(h.textContent));if(!t||s.dataset.pjLock)return;s.dataset.pjLock=1;s.style.position='relative';
var o=document.createElement('div');o.className='pj-lock';o.innerHTML='<b>Fitur Premium</b><br>Aktifkan Trial/Premium via admin PintarApp Jasa.';o.style.cssText='position:absolute;inset:0;z-index:5;display:grid;place-items:center;text-align:center;background:rgba(255,255,255,.82);backdrop-filter:blur(3px);font:600 15px system-ui;color:#241b4d;padding:20px';s.appendChild(o)})}
function terapkan(s){window.PJ_STATUS=s;document.documentElement.dataset.pjStatus=s;
if(s==='gratis'||s==='tidak_dikenal'){badge();kunci()}
else if(s==='trial'){badge()}
else if(s==='aktif'||s==='tenggang'||s==='premium'){}
else{badge();popup();if(s==='domain_tidak_cocok')kunci()}}
var ov=new URLSearchParams(location.search).get('lisensi');
if(ov){terapkan(ov);return}
if(!C.siteId||C.siteId==='PJ-XXXXXX'){terapkan('gratis');return}
fetch(C.endpoint+'?action=status&site='+encodeURIComponent(C.siteId)+'&host='+encodeURIComponent(location.hostname))
.then(function(r){return r.json()}).then(function(j){terapkan(j.status||'gratis')}).catch(function(){terapkan('trial')});
})();
