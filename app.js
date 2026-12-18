const toggle=document.querySelector('.menu-toggle'), menu=document.querySelector('#menu');
function closeMenu(focus=false){toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Открыть меню');if(focus)toggle.focus();}
toggle.addEventListener('click',()=>{if(toggle.getAttribute('aria-expanded')==='true')closeMenu();else{toggle.setAttribute('aria-expanded','true');toggle.setAttribute('aria-label','Закрыть меню');menu.querySelector('a').focus();}});
menu.addEventListener('click',event=>{const link=event.target.closest('a');if(!link||toggle.getAttribute('aria-expanded')!=='true')return;closeMenu();const target=document.querySelector(link.hash);if(target){target.setAttribute('tabindex','-1');target.focus({preventScroll:true});}});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&toggle.getAttribute('aria-expanded')==='true')closeMenu(true);});
const lengths=[...document.querySelectorAll('.length')], rates=document.querySelector('.rates');
lengths.forEach(button=>button.addEventListener('click',()=>{const wasOn=button.getAttribute('aria-pressed')==='true';lengths.forEach(b=>b.setAttribute('aria-pressed',String(!wasOn&&b===button)));if(wasOn)delete rates.dataset.active;else rates.dataset.active=button.dataset.length;}));
