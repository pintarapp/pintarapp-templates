(function(){
  "use strict";

  /* grafik kontribusi: pola tetap agar tampilan stabil */
  var grid=document.getElementById('contribGrid');
  if(grid){
    var seed=42;
    function rnd(){seed=(seed*1103515245+12345)%2147483648;return seed/2147483648;}
    var html='';
    for(var i=0;i<26*7;i++){
      var r=rnd(),cls='';
      if(r>0.86)cls='l4';else if(r>0.68)cls='l3';else if(r>0.48)cls='l2';else if(r>0.30)cls='l1';
      html+='<i'+(cls?' class="'+cls+'"':'')+'></i>';
    }
    grid.innerHTML=html;
  }

  /* popup pesanan */
  var modal=document.getElementById('orderModal');
  var firstField=document.getElementById('fNama');
  var summaryItem=document.getElementById('summaryItem');
  var summaryPrice=document.getElementById('summaryPrice');
  var lastTrigger=null;

  function openModal(btn){
    lastTrigger=btn;
    if(btn){
      summaryItem.textContent=btn.getAttribute('data-item')||'Paket (contoh)';
      summaryPrice.textContent=btn.getAttribute('data-price')||'';
    }
    modal.classList.add('open');
    document.body.style.overflow='hidden';
    setTimeout(function(){firstField.focus({preventScroll:true});},60);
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
    var teks='Halo, saya '+nama+'.\n'+
      'Saya mau pesan: '+summaryItem.textContent+' ('+summaryPrice.textContent+').\n'+
      'Nomor WhatsApp saya: '+wa+'\n'+
      'Email untuk tautan akses: '+email;
    window.open('https://wa.me/6280000000000?text='+encodeURIComponent(teks),'_blank');
    closeModal();
  });
})();
