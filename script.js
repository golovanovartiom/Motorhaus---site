const chips = document.querySelectorAll('.chip');
const cards = document.querySelectorAll('.car-card');
const count = document.getElementById('count');
const toast = document.querySelector('.toast');
let toastTimer;
function notify(message){ toast.textContent=message; toast.classList.add('show'); clearTimeout(toastTimer); toastTimer=setTimeout(()=>toast.classList.remove('show'),2200); }
chips.forEach(chip=>chip.addEventListener('click',()=>{
  chips.forEach(item=>item.classList.remove('selected'));
  chip.classList.add('selected');
  let visible=0;
  cards.forEach(card=>{const show=chip.dataset.brand==='all'||card.dataset.brand===chip.dataset.brand;card.classList.toggle('hidden',!show);if(show)visible++;});
  count.textContent=String(visible).padStart(2,'0');
}));
document.querySelectorAll('.save-button').forEach(button=>button.addEventListener('click',()=>{button.classList.toggle('saved');button.textContent=button.classList.contains('saved')?'♥':'♡';notify(button.classList.contains('saved')?'Автомобиль добавлен в избранное':'Удалено из избранного');}));
document.querySelectorAll('.placeholder-link').forEach(link=>link.addEventListener('click',event=>{event.preventDefault();notify('Этот раздел скоро появится');}));
document.querySelector('.menu-toggle').addEventListener('click',()=>document.querySelector('.main-nav').classList.toggle('open'));
document.querySelectorAll('.main-nav .nav-link:not(.placeholder-link)').forEach(link=>link.addEventListener('click',()=>document.querySelector('.main-nav').classList.remove('open')));
