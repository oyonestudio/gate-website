const h=document.getElementById('header'),t=document.getElementById('navToggle'),top_=document.getElementById('toTop');
t.addEventListener('click',()=>{const o=h.classList.toggle('nav-open');t.setAttribute('aria-expanded',String(o))});
document.querySelectorAll('.nav a').forEach(a=>a.addEventListener('click',()=>{h.classList.remove('nav-open');t.setAttribute('aria-expanded','false')}));
addEventListener('scroll',()=>top_.classList.toggle('visible',scrollY>480));
top_.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));
const box=document.getElementById('lightbox'),big=document.getElementById('lightboxImg');
document.querySelectorAll('.strip-shot').forEach(b=>b.addEventListener('click',()=>{const i=b.querySelector('img');big.src=i.src;big.alt=i.alt;box.showModal()}));
box.addEventListener('click',e=>{if(e.target!==big)box.close()});
