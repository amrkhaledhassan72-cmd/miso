const IMG={burger:'photo-1568901346375-23c9450c58cd',pizza:'photo-1513104890138-7c749659a591',steak:'photo-1600891964092-4316c288032e',fries:'photo-1573080496219-bb080dd4f877',pasta:'photo-1621996346565-e3dbc646d9a9',chicken:'photo-1626645738196-c2a7c87a8f58',club:'photo-1528735602780-2552fd46c7af',shake:'photo-1572490122747-3968b75cc699',dessert:'photo-1551024601-bec78aea704b',interior:'photo-1517248135467-4c7edcad34c4'};
const EMO={burger:'🍔',pizza:'🍕',steak:'🥩',fries:'🍟',pasta:'🍝',chicken:'🍗',club:'🥪',shake:'🥤',dessert:'🍰',interior:'🍽️'};
const url=(k,w)=>`https://images.unsplash.com/${IMG[k]}?auto=format&fit=crop&w=${w||600}&q=70`;
const fb=k=>'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect fill="#2a1a12" width="400" height="300"/><text x="200" y="170" font-size="90" text-anchor="middle">${EMO[k]||'🍽️'}</text></svg>`);
function setImg(el,k,w){el.loading='lazy';el.onerror=()=>{el.onerror=null;el.src=fb(k)};el.src=url(k,w)}
document.querySelectorAll('img[data-k]').forEach(i=>setImg(i,i.dataset.k,i.dataset.w));
document.querySelectorAll('.parallax').forEach(p=>p.style.backgroundImage=`url(${url(p.dataset.bg,1600)})`);
const nav=document.getElementById('nav'),bar=document.getElementById('progress'),topBtn=document.getElementById('top');
addEventListener('scroll',()=>{const s=scrollY,h=document.body.scrollHeight-innerHeight;bar.style.width=s/h*100+'%';nav.classList.toggle('scrolled',s>50);topBtn.classList.toggle('show',s>600)});
topBtn.onclick=()=>scrollTo({top:0,behavior:'smooth'});
const links=document.getElementById('links');document.getElementById('burger').onclick=()=>links.classList.toggle('open');links.onclick=e=>{if(e.target.tagName==='A')links.classList.remove('open')};
addEventListener('load',()=>setTimeout(()=>document.getElementById('loader').classList.add('hide'),700));
const nf=document.getElementById('newsForm'),nm=document.getElementById('newsMsg');
nf.onsubmit=e=>{e.preventDefault();const ok=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(document.getElementById('email').value);nm.textContent=ok?'Thanks for subscribing! 🎉 (demo)':'Please enter a valid email.'};
