(function(){
  var el=document.getElementById('kalkulator'); if(!el) return;
  var harga=JSON.parse(el.getAttribute('data-harga')), wa=el.getAttribute('data-wa');
  var f=function(n){return 'Rp'+Math.round(n).toLocaleString('id-ID')};
  var $=function(id){return document.getElementById(id)};
  function hitung(){
    var p=parseFloat(($('k-panjang').value||'').replace(',','.')), l=parseFloat(($('k-lebar').value||'').replace(',','.'));
    var luasManual=parseFloat(($('k-luas').value||'').replace(',','.'));
    var luas=luasManual>0?luasManual:(p>0&&l>0?p*l:0);
    var h=harga.filter(function(x){return x.id===$('k-jenis').value})[0];
    var out=$('k-hasil');
    if(!luas||!h){out.hidden=true;return}
    var total=luas*h.harga_m2;
    $('k-total').textContent=f(total);
    $('k-rinci').textContent=luas.toLocaleString('id-ID',{maximumFractionDigits:2})+' m² × '+f(h.harga_m2)+'/m² ('+h.nama+')';
    var kota=$('k-lokasi').value.trim();
    var pesan='Halo, saya sudah hitung di kalkulator website Anda.\nLuas: '+luas.toLocaleString('id-ID',{maximumFractionDigits:2})+' m²\nJenis: '+h.nama+'\nEstimasi: '+f(total)+(kota?'\nLokasi: '+kota:'')+'\nMohon info jadwal survei.';
    $('k-wa').href='https://wa.me/'+wa+'?text='+encodeURIComponent(pesan);
    out.hidden=false;
  }
  el.addEventListener('input',hitung); el.addEventListener('change',hitung);
})();
