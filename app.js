const loader=document.getElementById('route-loader');
const hideLoader=()=>{if(loader)loader.classList.add('is-hidden')};
window.addEventListener('load',()=>setTimeout(hideLoader,450),{once:true});
setTimeout(hideLoader,4200);
const menu=document.getElementById('menu'),nav=document.getElementById('navlinks');
const closeMenu=()=>{nav.classList.remove('open');menu.classList.remove('is-open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Відкрити меню');document.body.classList.remove('menu-open')};
menu.setAttribute('aria-expanded','false');
menu.addEventListener('click',()=>{const isOpen=nav.classList.toggle('open');menu.classList.toggle('is-open',isOpen);menu.setAttribute('aria-expanded',String(isOpen));menu.setAttribute('aria-label',isOpen?'Закрити меню':'Відкрити меню');document.body.classList.toggle('menu-open',isOpen)});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
document.addEventListener('click',e=>{if(nav.classList.contains('open')&&!nav.contains(e.target)&&!menu.contains(e.target))closeMenu()});
const header=document.querySelector('header');
const progressFill=document.getElementById('scroll-progress-fill');
const updateScrollUI=()=>{const max=document.documentElement.scrollHeight-window.innerHeight;const p=max>0?window.scrollY/max:0;if(progressFill)progressFill.dataset.progress=String(Math.round(p*20)*5);header.classList.toggle('is-scrolled',window.scrollY>24)};
updateScrollUI();window.addEventListener('scroll',updateScrollUI,{passive:true});
document.getElementById('year').textContent=new Date().getFullYear();
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealItems=document.querySelectorAll('.reveal');
if(!reduceMotion&&'IntersectionObserver' in window){
 document.body.classList.add('motion-ready');
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -36px 0px'});
 revealItems.forEach(el=>observer.observe(el));
}else{revealItems.forEach(el=>el.classList.add('visible'))}
const setupSwipeRail=(selector,noteSelector)=>{
 const rail=document.querySelector(selector),note=document.querySelector(noteSelector);
 if(!rail||!note)return;
 const fill=note.querySelector('.swipe-meter i'),count=note.querySelector('b');
 const cards=[...rail.children].filter(el=>el.matches('.service,.gallery-card'));
 const update=()=>{const max=rail.scrollWidth-rail.clientWidth;const p=max>0?rail.scrollLeft/max:0;if(fill)fill.dataset.progress=String(Math.round(p*20)*5);if(count){const index=Math.min(cards.length,Math.max(1,Math.round(p*(cards.length-1))+1));count.textContent=String(index).padStart(2,'0')+' / '+String(cards.length).padStart(2,'0')}};
 rail.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update,{passive:true});update();
};
setupSwipeRail('.services','.services-swipe-note');
setupSwipeRail('.gallery','.gallery-swipe-note');
const dock=document.getElementById('mobile-dock'),hero=document.querySelector('.hero'),booking=document.getElementById('booking');
if(dock&&hero&&booking&&'IntersectionObserver' in window){
 let heroVisible=true,bookingVisible=false;
 const syncDock=()=>dock.classList.toggle('is-visible',!heroVisible&&!bookingVisible);
 const heroObserver=new IntersectionObserver(entries=>{heroVisible=entries[0].isIntersecting;syncDock()},{threshold:.08});
 const bookingObserver=new IntersectionObserver(entries=>{bookingVisible=entries[0].isIntersecting;syncDock()},{threshold:.08});
 heroObserver.observe(hero);bookingObserver.observe(booking);
}else if(dock){dock.classList.add('is-visible')}
document.getElementById('booking').addEventListener('submit',e=>{
 e.preventDefault();const d=new FormData(e.currentTarget);
 const message=`Заявка з сайту IVAN POMAZANSKIY
Ім'я: ${d.get('name')}
Телефон: ${d.get('phone')}
Послуга: ${d.get('type')}
Напрямок: ${d.get('direction')||'Не вказано'}
Деталі: ${d.get('details')||'Не вказано'}`;
 window.open('https://wa.me/447481959203?text='+encodeURIComponent(message),'_blank','noopener');
});
