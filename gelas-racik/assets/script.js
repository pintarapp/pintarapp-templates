(function(){
  var modal=document.getElementById('orderModal');
  var lastTrigger=null;
  function openModal(btn){
    lastTrigger=btn;
    document.getElementById('summaryItem').textContent=btn.getAttribute('data-item')||'Kelas 30 Resep Minuman Gelas Racik (contoh)';
    document.getElementById('summaryPrice').textContent=btn.getAttribute('data-price')||'Rp149.000';
    modal.classList.add('open');
    document.body.style.overflow='hidden';
    setTimeout(function(){document.getElementById('fNama').focus({preventScroll:true});},60);
  }
  function closeModal(){
    modal.classList.remove('open');
    document.body.style.overflow='';
    if(lastTrigger)lastTrigger.focus({preventScroll:true});
  }
  document.querySelectorAll('[data-order]').forEach(function(b){
    b.addEventListener('click',function(){openModal(b);});
  });
  document.getElementById('modalClose').addEventListener('click',closeModal);
  modal.addEventListener('click',function(e){if(e.target===modal)closeModal();});
  document.addEventListener('keydown',function(e){
    if(e.key==='Escape'&&modal.classList.contains('open'))closeModal();
  });
  document.getElementById('orderForm').addEventListener('submit',function(e){
    e.preventDefault();
    var nama=document.getElementById('fNama').value.trim();
    var wa=document.getElementById('fWa').value.trim();
    var email=document.getElementById('fEmail').value.trim();
    var item=document.getElementById('summaryItem').textContent;
    var price=document.getElementById('summaryPrice').textContent;
    var teks='Halo, saya '+nama+' mau pesan '+item+' seharga '+price+'. Nomor WA saya '+wa+', email akses '+email+'.';
    window.open('https://wa.me/6280000000000?text='+encodeURIComponent(teks),'_blank');
  });
})();
