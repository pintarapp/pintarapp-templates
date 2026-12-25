(function(){
  var modal=document.getElementById('orderModal');
  var lastTrigger=null;
  function openModal(btn){
    lastTrigger=btn;
    document.getElementById('sumItem').textContent=btn.getAttribute('data-item')||'';
    document.getElementById('sumPrice').textContent=btn.getAttribute('data-price')||'';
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
    var item=document.getElementById('sumItem').textContent;
    var price=document.getElementById('sumPrice').textContent;
    var teks='Halo, saya '+nama+'. Saya mau pesan '+item+' seharga '+price+'.\nNomor WhatsApp: '+wa+'\nEmail pengiriman berkas: '+email;
    window.open('https://wa.me/6280000000000?text='+encodeURIComponent(teks),'_blank');
  });
  document.querySelectorAll('.faq-item').forEach(function(item){
    var q=item.querySelector('.faq-q');
    q.addEventListener('click',function(){
      var wasOpen=item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(function(i){
        i.classList.remove('open');
        i.querySelector('.faq-q').setAttribute('aria-expanded','false');
      });
      if(!wasOpen){item.classList.add('open');q.setAttribute('aria-expanded','true');}
    });
  });
})();
