(function(){
  var topics=['Katalog produk','Stok & varian','Keranjang','Checkout','Pembayaran','Pengiriman','Voucher','Panel admin','SEO','Keamanan','Pengujian','Rilis'];
  var spark='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0l2.4 9.6L24 12l-9.6 2.4L12 24l-2.4-9.6L0 12l9.6-2.4z"/></svg>';
  var group='<span>'+topics.map(function(t){return t+' '+spark;}).join('')+'</span>';
  document.getElementById('tickerTrack').innerHTML=group+group;
  document.getElementById('year').textContent=new Date().getFullYear();

  var modal=document.getElementById('orderModal');
  var firstField=document.getElementById('buyerName');
  function openOrder(){
    modal.classList.add('open');
    modal.setAttribute('aria-hidden','false');
    document.body.style.overflow='hidden';
    setTimeout(function(){firstField.focus();},60);
  }
  function closeOrder(){
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden','true');
    document.body.style.overflow='';
  }
  document.querySelectorAll('[data-open-order]').forEach(function(btn){btn.addEventListener('click',openOrder);});
  document.getElementById('closeOrder').addEventListener('click',closeOrder);
  modal.addEventListener('click',function(e){if(e.target===modal)closeOrder();});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&modal.classList.contains('open'))closeOrder();});

  document.getElementById('orderForm').addEventListener('submit',function(e){
    e.preventDefault();
    var name=document.getElementById('buyerName').value.trim();
    var wa=document.getElementById('buyerWa').value.trim();
    var email=document.getElementById('buyerEmail').value.trim();
    var msg=[
      'Halo, saya mau beli Peta Toko (PDF + Markdown).',
      '',
      'Nama: '+name,
      'WhatsApp: '+wa,
      'Email pengiriman: '+email,
      'Total: Rp149.000',
      '',
      'Mohon info pembayaran dan pengiriman berkasnya.'
    ].join('\n');
    window.open('https://wa.me/6280000000000?text='+encodeURIComponent(msg),'_blank','noopener');
  });
})();
