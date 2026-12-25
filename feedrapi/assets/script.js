(function(){
  var wallData=[
    ['Promo','t-butter','-30%'],['Produk','t-mint','Rp25rb'],['Ulasan','t-lilac','5,0'],
    ['Info','t-sky','08–21'],['Promo','t-plum','Beli 2'],['Produk','t-cream','Baru'],
    ['Produk','t-sky','Rp18rb'],['Promo','t-mint','Gratis'],['Info','t-butter','Buka'],
    ['Ulasan','t-cream','Mantap'],['Produk','t-lilac','Rp32rb'],['Promo','t-plum','-50%']
  ];
  var wg=document.getElementById('wallGrid');
  wallData.forEach(function(d){
    var el=document.createElement('div');
    el.className='tile '+d[1];
    el.innerHTML='<span class="tag">'+d[0]+'</span><span class="shape"></span><span class="bars"><i></i><i></i></span><span class="price">'+d[2]+'</span>';
    wg.appendChild(el);
  });

  var before=[['#d9d9d9','foto'],['#b8b8b8',''],['#e6e0d4','promo'],['#c9c9c9',''],['#aeb6bd','menu'],['#ddd3c8',''],['#c2c2c2','baru'],['#d4d4d4',''],['#bdbdbd','info']];
  var bg=document.getElementById('beforeGrid');
  before.forEach(function(d,i){
    var el=document.createElement('div');
    el.className='mini';
    el.style.background=d[0];el.style.color='#777';
    el.style.transform='rotate('+((i%3)-1)*2.5+'deg)';
    el.textContent=d[1];
    bg.appendChild(el);
  });

  var after=[['var(--butter)','Promo'],['var(--mint)','Produk'],['var(--sky)','Info'],
             ['var(--lilac)','Ulasan'],['var(--butter)','Produk'],['var(--mint)','Promo'],
             ['var(--sky)','Produk'],['var(--lilac)','Info'],['var(--butter)','Ulasan']];
  var ag=document.getElementById('afterGrid');
  after.forEach(function(d){
    var el=document.createElement('div');
    el.className='mini';
    el.style.background=d[0];el.style.color='var(--plum)';
    el.textContent=d[1];
    ag.appendChild(el);
  });

  var star='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.4L12 17.4l-5.8 3-1.1-6.4L.4 9.4l6.5-.9z"/></svg>';
  document.querySelectorAll('.quote .stars').forEach(function(s){s.innerHTML=star+star+star+star+star;});

  var modal=document.getElementById('orderModal');
  var firstField=document.getElementById('fNama');
  function openModal(){modal.classList.add('open');document.body.style.overflow='hidden';setTimeout(function(){firstField.focus({preventScroll:true});},60);}
  function closeModal(){modal.classList.remove('open');document.body.style.overflow='';}
  document.querySelectorAll('[data-order]').forEach(function(b){b.addEventListener('click',openModal);});
  document.getElementById('modalClose').addEventListener('click',closeModal);
  modal.addEventListener('click',function(e){if(e.target===modal)closeModal();});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&modal.classList.contains('open'))closeModal();});
  document.getElementById('orderForm').addEventListener('submit',function(e){
    e.preventDefault();
    var nama=document.getElementById('fNama').value.trim();
    var wa=document.getElementById('fWa').value.trim();
    var email=document.getElementById('fEmail').value.trim();
    var teks='Halo, saya mau pesan paket FeedRapi (120 template postingan + 48 story) Rp79.000.\nNama: '+nama+'\nWhatsApp: '+wa+'\nEmail pengiriman: '+email;
    window.open('https://wa.me/6280000000000?text='+encodeURIComponent(teks),'_blank');
    closeModal();
  });
})();
