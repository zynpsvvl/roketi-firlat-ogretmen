/* Roketi Fırlat: öğretmenlere açık kopya.
   Bu dosyada değiştirilecek bir şey yok. Oyun, öğretmenin paylaştığı linkteki "?s=" bilgisini okur,
   sonuçları o öğretmenin kendi Öğretmen Masası'na gönderir. Bilgi yoksa oyun tek başına çalışır. */
(function(){
  /* Öğretmen Masası henüz yayında değil: oyun yalnızca oyun olarak çalışır, hiçbir yere sonuç göndermez.
     Masa yayınlanınca MASA_ACIK true yapılır. */
  const MASA_ACIK=false;
  let s=''; const p=new URLSearchParams(location.search).get('s')||'';
  const m=p.match(/AKfy[\w-]{20,}/);
  if(MASA_ACIK) try{ if(m){ s=m[0]; localStorage.setItem('rfo_adres',s); } else if(p==='yok') localStorage.removeItem('rfo_adres'); else s=localStorage.getItem('rfo_adres')||''; }catch(e){ s=m?m[0]:''; }
  if(!MASA_ACIK)s='';
  window.AYAR={ MASA:MASA_ACIK, SHEET_URL:s?'https://script.google.com/macros/s/'+s+'/exec':'', KURULUM:'https://zynpsvvl.github.io/ogretmen-masasi/', EK:'rfo_'+(s?s.slice(-8)+'_':''), SINIF_LISTESI:[], TEK_SURE:60 };
})();
