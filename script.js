const m=document.querySelector('.menu'),n=document.querySelector('nav');
if(m&&n)m.addEventListener('click',()=>{const o=n.classList.toggle('open');m.setAttribute('aria-expanded',o)});
if(n)n.addEventListener('click',e=>{if(e.target.tagName==='A')n.classList.remove('open')});
const jenis=document.getElementById('c-jenis'),luas=document.getElementById('c-luas'),
hasil=document.getElementById('c-hasil'),rumus=document.getElementById('c-rumus'),
label=document.getElementById('c-label'),wa=document.getElementById('c-wa');
const rp=v=>'Rp'+Math.round(v).toLocaleString('id-ID');
function hitung(){
  let L=Math.max(0,Number(luas.value)||0),tarif,nama;
  if(jenis.value==='desain'){tarif=L<100?100000:85000;nama='desain'}
  else if(jenis.value==='1'){tarif=3800000;nama='bangun 1 lantai (mulai)'}
  else{tarif=5500000;nama='bangun 2 lantai (mulai)'}
  const total=L*tarif;
  label.textContent='Estimasi awal '+nama;
  hasil.textContent=L?rp(total):'—';
  rumus.textContent=L?L+' m² × '+rp(tarif)+'/m² — bukan penawaran final':'';
  wa.href='https://wa.me/6281210347751?text='+encodeURIComponent(
   'Halo Jago Tukang, saya mencoba kalkulator website.\nKebutuhan: '+nama+'\nLuas bangunan: '+L+' m²\nEstimasi awal: '+rp(total)+'\nLokasi: ');
}
if(jenis&&luas&&hasil&&rumus&&label&&wa){jenis.addEventListener('change',hitung);luas.addEventListener('input',hitung);hitung();}

document.querySelectorAll('.copy-btn').forEach(b=>b.addEventListener('click',async()=>{
  const awal=b.textContent;
  try{await navigator.clipboard.writeText(b.dataset.copy);b.textContent='Nomor tersalin';}
  catch(e){b.textContent='Salin manual: '+b.dataset.copy;}
  setTimeout(()=>b.textContent=awal,2500);
}));
