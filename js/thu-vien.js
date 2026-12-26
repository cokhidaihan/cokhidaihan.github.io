(()=>{
const box=document.getElementById('albums'),dlg=document.getElementById('viewer'),more=document.getElementById('more');
const $=s=>dlg.querySelector(s);
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const flat=a=>a.hd.flatMap(h=>h.anh.map(src=>({src,h})));
let loc='all',het=false,cur,ds,i;

function ve(){
  const l=CONG_TRINH.filter(a=>loc==='all'||a.nhom===loc);
  box.innerHTML=(het?l:l.slice(0,12)).map(a=>{const f=flat(a);
    return `<button class="album" data-id="${a.id}"><img src="${f[0].src}" alt="${esc(a.ten)}" loading="lazy"><span><b>${esc(a.ten)}</b><small>${f.length} ảnh</small></span></button>`}).join('');
  more.hidden=het||l.length<=12;
  more.textContent=`Xem tất cả ${l.length} mục`;
}
function hien(k){
  i=(k+ds.length)%ds.length;
  const {src,h}=ds[i];
  $('.v-img').src=src;$('.v-img').alt=cur.ten;
  $('.v-ten').textContent=cur.ten;
  $('.v-info').innerHTML=[['Hạng mục',h.muc],['Chủ đầu tư / đối tác',h.doitac],['Khối lượng',h.kl],['Tiến độ',h.tg]]
    .filter(x=>x[1]).map(x=>`<dt>${x[0]}</dt><dd>${esc(x[1])}</dd>`).join('');
  $('.v-dem').textContent=`${i+1} / ${ds.length}`;
  dlg.querySelectorAll('.v-thumbs img').forEach((t,j)=>t.classList.toggle('on',j===i));
}
function mo(id){
  cur=CONG_TRINH.concat(CHE_TAO).find(a=>a.id===id);if(!cur)return;
  ds=flat(cur);
  $('.v-thumbs').innerHTML=ds.map((x,j)=>`<img src="${x.src}" alt="Ảnh ${j+1}" data-j="${j}" loading="lazy">`).join('');
  dlg.showModal();hien(0);
}
window.moAlbum=mo;
box.onclick=e=>{const b=e.target.closest('.album');if(b)mo(b.dataset.id)};
more.onclick=()=>{het=true;ve()};
document.querySelectorAll('#loc button').forEach(b=>b.onclick=()=>{
  document.querySelector('#loc .on').classList.remove('on');b.classList.add('on');loc=b.dataset.f;het=false;ve()});
document.querySelectorAll('[data-ct]').forEach(p=>p.onclick=()=>mo(p.dataset.ct));
$('.v-close').onclick=()=>dlg.close();
$('.v-prev').onclick=()=>hien(i-1);
$('.v-next').onclick=()=>hien(i+1);
$('.v-thumbs').onclick=e=>{if(e.target.dataset.j)hien(+e.target.dataset.j)};
dlg.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')hien(i-1);if(e.key==='ArrowRight')hien(i+1)});
ve();
})();
