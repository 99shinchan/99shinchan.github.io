document.getElementById('year').textContent = new Date().getFullYear();
const menu=document.getElementById('menu'),nav=document.getElementById('nav');
menu.addEventListener('click',()=>nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>nav.classList.remove('open')));
const overlay=document.getElementById('detailOverlay'),title=document.getElementById('detailTitle'),detail=document.getElementById('detailText'),close=document.getElementById('detailClose');
function openDetails(card){title.textContent=card.dataset.title||'Explore this area';detail.textContent=card.dataset.detail||'Explore the skills and approach behind this area of work.';overlay.classList.add('open');overlay.setAttribute('aria-hidden','false');close.focus();}
function closeDetails(){overlay.classList.remove('open');overlay.setAttribute('aria-hidden','true');}
document.querySelectorAll('.interactive-card').forEach(card=>{card.addEventListener('click',()=>openDetails(card));card.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();openDetails(card);}});});
close.addEventListener('click',closeDetails);overlay.addEventListener('click',event=>{if(event.target===overlay)closeDetails();});document.addEventListener('keydown',event=>{if(event.key==='Escape')closeDetails();});document.getElementById('detailContact').addEventListener('click',closeDetails);
