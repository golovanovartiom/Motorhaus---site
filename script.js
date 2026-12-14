const CARS = [
  {id:'bmw',brand:'BMW',name:'M4 Competition',year:2024,price:112900,tag:'СПОРТ-СЕДАН',engine:'3.0 л',hp:510,gear:'Автомат',fuel:'Бензин',zero:3.5,top:250,drive:'Полный',img:'image-bmw',photo:'photo-1555215695-3004980ad54e',
   desc:'Купе с характером гоночной машины: точный руль, жёсткая подвеска и двигатель, который тянет до самой отсечки.',
   features:['Тормозная система M Compound','Адаптивная подвеска M','Спортивные сиденья M с подогревом','Digital-кокпит с проекцией на стекло']},
  {id:'mercedes',brand:'Mercedes-Benz',name:'AMG GT 4-Door',year:2024,price:168500,tag:'ПРЕМИУМ-СЕДАН',engine:'4.0 л',hp:585,gear:'Автомат',fuel:'Бензин',zero:3.2,top:315,drive:'Полный',img:'image-mercedes',photo:'photo-1618843479313-40f8afb4b4d8',
   desc:'Четыре двери и ручная сборка двигателя AMG. Комфорт для дальних поездок и мощность для обгонов без раздумий.',
   features:['Пневмоподвеска AMG Ride Control','Панорамная крыша','Аудиосистема Burmester','Активный выхлоп с режимами']},
  {id:'audi',brand:'Audi',name:'RS 7 Sportback',year:2023,price:124000,tag:'СПОРТ-КУПЕ',engine:'4.0 л',hp:600,gear:'Автомат',fuel:'Бензин',zero:3.6,top:250,drive:'Quattro',img:'image-audi',photo:'photo-1603584173870-7f23fdae1b7a',
   desc:'Лифтбэк, в котором помещается семья и багаж, а разгон до сотни — как у суперкара.',
   features:['Полный привод Quattro','Матричные LED-фары','Керамические тормоза (опция)','Виртуальная приборная панель']},
  {id:'porsche',brand:'Porsche',name:'911 Carrera GTS',year:2024,price:179900,tag:'СПОРТ-КАР',engine:'3.0 л',hp:541,gear:'PDK',fuel:'Бензин',zero:3.0,top:312,drive:'Задний',img:'image-porsche',photo:'photo-1503376780353-7e6692767b70',
   desc:'Классический силуэт и заднемоторная компоновка. Тот самый автомобиль, на котором одинаково хорошо ехать по городу и по треку.',
   features:['Спортивный пакет Sport Chrono','Активная подвеска PASM','Спорт-выхлоп','Салон Alcantara']}
];
const eur = n => '€ ' + n.toLocaleString('ru-RU').replace(/\u00a0/g,' ');
const $ = (s,r=document) => r.querySelector(s);
const $$ = (s,r=document) => [...r.querySelectorAll(s)];

/* Уведомления */
const toast = $('.toast'); let toastTimer;
function notify(message){ toast.textContent=message; toast.classList.add('show'); clearTimeout(toastTimer); toastTimer=setTimeout(()=>toast.classList.remove('show'),2600); }

/* Меню */
const nav = $('.main-nav');
$('.menu-toggle').addEventListener('click',()=>nav.classList.toggle('open'));
$$('.main-nav .nav-link').forEach(l=>l.addEventListener('click',()=>nav.classList.remove('open')));

/* Избранное (делегирование — работает и для динамических карточек) */
document.addEventListener('click',e=>{
  const b=e.target.closest('.save-button'); if(!b) return;
  b.classList.toggle('saved'); const on=b.classList.contains('saved');
  b.textContent=on?'♥':'♡'; notify(on?'Автомобиль добавлен в избранное':'Удалено из избранного');
});

/* Формы */
document.addEventListener('submit',e=>{const f=e.target.closest('form[data-toast]');if(!f)return;e.preventDefault();notify(f.dataset.toast);f.reset();});

/* Шаблон карточки */
const cardHTML=(c,i)=>`<article class="car-card" data-brand="${c.brand}">
  <div class="car-image ${c.img}"><span class="car-tag">${c.tag}</span><button class="save-button" aria-label="Сохранить автомобиль">♡</button><span class="image-number">${String(i+1).padStart(2,'0')}</span></div>
  <div class="car-info"><div class="car-title"><div><span class="car-brand">${c.brand.toUpperCase()}</span><h3>${c.name}</h3></div><span class="year">${c.year}</span></div>
  <div class="specs"><span>${c.engine} · ${c.hp} л.с.</span><span>${c.gear} · ${c.fuel}</span></div>
  <div class="car-bottom"><strong>${eur(c.price)}</strong><a href="#car-${c.id}" class="details">Подробнее <span>↗</span></a></div></div></article>`;

/* ===== Каталог ===== */
{
  const chips=$$('.chip'), cards=$$('.car-card'), count=$('#count');
  const apply=brand=>{
    let visible=0;
    chips.forEach(ch=>ch.classList.toggle('selected',ch.dataset.brand===brand));
    cards.forEach(card=>{const show=brand==='all'||card.dataset.brand===brand;card.classList.toggle('hidden',!show);if(show)visible++;});
    count.textContent=String(visible).padStart(2,'0');
  };
  chips.forEach(ch=>ch.addEventListener('click',()=>apply(ch.dataset.brand)));
  window.applyBrand=b=>apply(chips.some(c=>c.dataset.brand===b)?b:'all');
}

/* ===== Подбор ===== */
{
  const st={brand:'all',power:0};
  const budget=$('#budget'), val=$('#budgetVal'), sort=$('#sort'), grid=$('#pickGrid');
  const render=()=>{
    val.textContent=eur(+budget.value);
    let list=CARS.filter(c=>c.price<=+budget.value&&(st.brand==='all'||c.brand===st.brand)&&c.hp>=st.power);
    const s=sort.value;
    list.sort((a,b)=>s==='price'?a.price-b.price:s==='power'?b.hp-a.hp:b.year-a.year||a.price-b.price);
    $('#found').textContent=list.length;
    grid.innerHTML=list.length?list.map(cardHTML).join(''):'<div class="empty" style="grid-column:1/-1"><b>Ничего не найдено</b>Увеличьте бюджет, выберите другую марку или снизьте требования к мощности.</div>';
  };
  const bind=(id,key,num)=>$$('#'+id+' .chip').forEach(ch=>ch.addEventListener('click',()=>{
    $$('#'+id+' .chip').forEach(x=>x.classList.toggle('selected',x===ch)); st[key]=num?+ch.dataset.v:ch.dataset.v; render();}));
  bind('pickBrand','brand'); bind('pickPower','power',true);
  budget.addEventListener('input',render); sort.addEventListener('change',render);
  $('#reset').addEventListener('click',()=>{
    st.brand='all';st.power=0;budget.value=budget.max;sort.value='price';
    $$('.filters .chip').forEach(c=>c.classList.toggle('selected',c.dataset.v==='all'||c.dataset.v==='0'));render();});
  render();
}

/* ===== Страница автомобиля ===== */
function renderCar(id){
  const root=$('#carRoot');
  const car=CARS.find(c=>c.id===id);
  if(!car){
    root.innerHTML='<div class="empty" style="margin-top:30px"><b>Автомобиль не найден</b>Возможно, ссылка устарела. <a class="link-lime" href="#catalog">Вернуться в каталог</a></div>';
  } else {
    document.title=`${car.brand} ${car.name} — Motorhaus`; $('#crumb').textContent=`${car.brand} ${car.name}`;
    const others=CARS.filter(c=>c!==car);
    root.innerHTML=`
    <section class="car-hero">
      <div class="car-hero-img ${car.img}" role="img" aria-label="${car.brand} ${car.name}"><span class="car-tag">${car.tag}</span></div>
      <div class="buy-box"><span class="car-brand">${car.brand.toUpperCase()} · ${car.year}</span><h1>${car.name}</h1><div class="price">${eur(car.price)}</div><p>${car.desc}</p>
        <a class="hero-button" href="#visit">Записаться на тест-драйв <span>↘</span></a></div>
    </section>
    <section class="section"><div class="spec-grid">
      <div><b>${car.hp} л.с.</b><span>Мощность</span></div><div><b>${car.zero} с</b><span>Разгон 0–100 км/ч</span></div>
      <div><b>${car.top} км/ч</b><span>Максимальная скорость</span></div><div><b>${car.drive}</b><span>Привод</span></div></div></section>
    <section class="section"><div class="two-col">
      <div class="list-panel"><h3>Характеристики</h3><ul><li>Двигатель <span>${car.engine}, бензин</span></li><li>Коробка передач <span>${car.gear}</span></li><li>Год выпуска <span>${car.year}</span></li><li>Топливо <span>${car.fuel}</span></li></ul></div>
      <div class="list-panel"><h3>Комплектация</h3><ul>${car.features.map(f=>`<li>${f}</li>`).join('')}</ul></div></div></section>
    <section class="section" id="visit"><div class="two-col">
      <div class="contact-info"><h2 style="font:600 26px Manrope;letter-spacing:-.035em;margin:0 0 14px">Тест-драйв</h2><p>Оставьте контакты — подтвердим время и подготовим автомобиль. Занимает около 40 минут.</p></div>
      <form class="list-panel form" data-toast="Заявка на тест-драйв отправлена"><h3>${car.brand} ${car.name}</h3><input placeholder="Ваше имя" required><input type="tel" placeholder="Телефон" required><select aria-label="Время"><option>Утром, 10:00–13:00</option><option>Днём, 13:00–16:00</option><option>Вечером, 16:00–19:00</option></select><button type="submit">Записаться</button></form></div></section>
    <section class="section catalog"><h2>Другие автомобили</h2><div class="car-grid" style="grid-template-columns:repeat(3,1fr)">${others.map((c,i)=>cardHTML(c,CARS.indexOf(c))).join('')}</div></section>`;
  }
}

/* ===== Маршрутизация по #хэшу: каждая вкладка — своя «страница» ===== */
const TITLES={home:'Motorhaus — автомобильный каталог',brands:'Марки — Motorhaus',select:'Подбор авто — Motorhaus',about:'О нас — Motorhaus'};
function route(){
  const raw=decodeURIComponent(location.hash.slice(1)),dash=raw.indexOf('-'),name=raw?(dash<0?raw:raw.slice(0,dash)):'home',arg=dash<0?undefined:raw.slice(dash+1);
  const view=['catalog','home'].includes(name)?'home':['brands','select','about','car'].includes(name)?name:'home';
  $$('.view').forEach(v=>v.classList.toggle('active',v.dataset.view===view));
  const activeKey=view==='home'?(name==='catalog'?'catalog':''):view==='car'?'catalog':view;
  $$('.nav-link').forEach(l=>{const on=l.dataset.route===activeKey;l.classList.toggle('active',on);on?l.setAttribute('aria-current','page'):l.removeAttribute('aria-current');});
  document.title=TITLES[view]||document.title;
  if(name==='catalog'){window.applyBrand&&window.applyBrand(arg||'all');}
  if(view==='car')renderCar(arg);
  if(name==='catalog')$('#catalog').scrollIntoView(); else window.scrollTo(0,0);
}
window.addEventListener('hashchange',route);
route();
