const $=s=>document.querySelector(s), modal=$('dialog'),yc='https://n2892675.yclients.ru',vk='https://vk.ru/club243542390';
document.querySelectorAll('.social').forEach(el=>el.innerHTML='<a href="'+vk+'" target="_blank"><img src="vk.svg" alt="ВКонтакте"></a><a href="https://max.ru/channel_Tata_Lion" aria-label="Канал в MAX" title="MAX" target="_blank"><i class="ph ph-chat-circle"></i></a><a href="https://www.tiktok.com/@manikur925?_r=1&_t=ZN-9BZUj7VWjji" target="_blank"><img src="tiktok.svg" alt="TikTok"></a>');
const list=[
['Маникюр без покрытия',900,'Маникюр без покрытия','Обработка ногтей и кутикулы'],
['Маникюр с покрытием гель-лаком',1200,'Маникюр с покрытием','Стойкое покрытие гель-лаком'],
['Коррекция наращённых ногтей',1900,'Коррекция ногтей','Обновление формы и покрытия'],
['Наращивание ногтей с покрытием гель-лаком',2300,'Наращивание ногтей','Длина, форма и гель-лак'],
['Дизайн (4 ногтя)',200,'Дизайн ногтей','Акцент на четырёх ногтях'],
['Маникюр с укреплением гель-лаком',1400,'Укрепление ногтей','Маникюр и укрепление гель-лаком'],
['Укрепление и дизайн ногтей',1500],['Френч (на все ногти)',300],['Лёгкий дизайн (2 ногтя)',0],['Сложный дизайн (все ногти)',300],['Снятие без последующего маникюра',300],['Укрепление акригелем',500],['Ремонт (1 ноготь)',100],['Доращивание (1 ноготь)',150]];
const price=i=>list[i][1]?list[i][1].toLocaleString('ru-RU')+' ₽':'Бесплатно';

const select=$('#service');list.forEach((s,i)=>select.add(new Option(s[2]||s[0],i)));select.value=1;
function choose(i){select.value=i;modal.close();$('#booking').scrollIntoView({block:'center'});select.focus({preventScroll:true})}
function show(html){$('article').innerHTML=html;modal.showModal();$('article').scrollTop=0}
$('#close').onclick=()=>modal.close();modal.onclick=e=>{if(e.target===modal)modal.close()};
function prices(){show('<h2>Все услуги</h2>'+list.map((s,i)=>'<button onclick="choose('+i+')">'+s[0]+'<b>'+price(i)+'</b></button>').join('')+'<a class="dark" href="price.jpg" target="_blank">Открыть прайс Татьяны</a>')}
function locationInfo(){show('<h2>Как найти кабинет</h2><p>Ярославль, Ленинградский проспект, 64</p><a class="dark" target="_blank" href="https://2gis.ru/yaroslavl/geo/70000001119857899">Открыть в 2ГИС</a><br><img src="entrance.png" alt="Вход в здание"><img src="door.png" alt="Вход в кабинет">')}
const today=new Date();today.setHours(0,0,0,0);let chosen=new Date(today);chosen.setDate(chosen.getDate()+1);let cursor=new Date(chosen.getFullYear(),chosen.getMonth(),1),slot='14:30';
function cal(){quickDates();let y=cursor.getFullYear(),m=cursor.getMonth(),name=cursor.toLocaleString('ru',{month:'long'});$('#month').textContent=name[0].toUpperCase()+name.slice(1)+' '+y;$('#prev').disabled=cursor<=today;$('#days').innerHTML='Пн Вт Ср Чт Пт Сб Вс'.split(' ').map(d=>'<small>'+d+'</small>').join('')+'<span></span>'.repeat((cursor.getDay()+6)%7);
for(let n=1;n<=new Date(y,m+1,0).getDate();n++){let d=new Date(y,m,n),btn=document.createElement('button');btn.textContent=n;btn.disabled=d<today;if(+d===+chosen)btn.className='dark';btn.onclick=()=>{chosen=d;cal()};$('#days').append(btn)}
$('#date').innerHTML='Время для примера<br>на '+chosen.toLocaleString('ru',{day:'numeric',month:'long'});$('#slots').innerHTML=['10:00','11:00','12:00','13:00','14:30','15:00','16:00','16:30','17:00'].map(t=>'<button class="'+(slot===t?'dark':'pill')+'">'+t+'</button>').join('');$('#slots').querySelectorAll('button').forEach(b=>b.onclick=()=>{slot=b.textContent;cal()})}
for(let [id,k] of [['#prev',-1],['#next',1]])$(id).onclick=()=>{cursor.setMonth(cursor.getMonth()+k);chosen=new Date(Math.max(+cursor,+today));cal()};cal();
function confirmDemo(){show('<h2>Онлайн-запись</h2><p>'+list[select.value][0]+' · '+price(select.value)+'</p><p>'+chosen.toLocaleDateString('ru',{day:'numeric',month:'long',year:'numeric'})+' в '+slot+'</p><p>Это пример записи. Время не забронировано. Проверьте свободные часы и выберите время заново в YCLIENTS или позвоните Татьяне.</p><a class="dark" target="_blank" href="'+yc+'">Открыть YCLIENTS</a><br><a href="tel:+79290771812">+7 (929) 077-18-12</a>')}
const photos=[[12,'Френч со стразами',1,2],[0,'Красный маникюр',3],[5,'Сливовый градиент',3,2],[14,'Тёмный френч',1,2],[2,'Синий металлик',3],[13,'Нюдовый маникюр',1],[7,'Красный и мятный',2,3],[10,'Светлый дизайн',2],[11,'Яркая палитра',3],[15,'Цветные кончики',2]];
let filter=0, expanded=false, current=0;
const strip=$('#gallery'),filtered=()=>photos.filter(p=>!filter||p.slice(2).includes(filter));
const sizes={0:[1170,1011],2:[808,1000],5:[1080,1712],7:[1280,720],10:[254,360],11:[254,450],12:[254,326],13:[254,338],14:[254,338],15:[254,254]};
const servicePhotos=[13,5,14,0,12,2];
$('#cards').innerHTML=list.slice(0,6).map((s,i)=>'<button class="card" onclick="choose('+i+')"><div class="servicePic" aria-hidden="true">'+frame([servicePhotos[i],''])+'</div><span><b>'+s[2]+'</b><small>'+s[3]+'</small><span class="cost"><span class="dark">'+price(i)+'</span><i class="ph ph-arrow-right pill"></i></span></span></button>').join('');
function frame([id,title]){
 const [w,h]=sizes[id];
 return '<span class="frame" style="--ratio:'+w/h+'"><img draggable="false" src="v'+id+'.jpg" alt="'+title+'" style="width:'+(id>=10?80000/w:100)+'%;height:'+(id>=10?45000/h:id===5?192000/h:100)+'%"></span>'
}
function gallery(){
 const items=filtered();
 $('#filters').innerHTML=['Все','Классика','Дизайн','Покрытие'].map((f,i)=>'<button onclick="filter='+i+';expanded=false;gallery()" class="'+(filter===i?'dark':'pill')+'" aria-pressed="'+(filter===i)+'">'+f+'</button>').join('');
 $('#more').textContent=expanded?'Свернуть':'Показать все';
 $('#more').setAttribute('aria-expanded',expanded);
 strip.classList.toggle('expanded',expanded);
 strip.innerHTML=items.map((item,i)=>'<button onclick="photo('+i+')">'+frame(item)+'</button>').join('');
 strip.scrollLeft=0;syncStrip()
}
function syncStrip(){
 const hide=expanded||strip.scrollWidth<=strip.clientWidth+1;
 $('.galleryNav').hidden=hide;
 $('#more').hidden=!expanded&&hide;
}
function slide(dir){
 const buttons=[...strip.children],x=strip.scrollLeft,max=strip.scrollWidth-strip.clientWidth;
 const offsets=buttons.map(b=>b.offsetLeft-buttons[0].offsetLeft);
 const next=dir>0?(x>=max-2?0:offsets.find(v=>v>x+2)??max):(x<2?max:offsets.reverse().find(v=>v<x-2)??0);
 strip.scrollTo({left:next,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
}
$('#more').onclick=()=>{expanded=!expanded;gallery()};
new ResizeObserver(syncStrip).observe(strip);
gallery();
function photo(index){
 const items=filtered();current=(index+items.length)%items.length;
 if(!modal.open)show('<div id="viewer"><h2 aria-live="polite"></h2><div class="picture"></div><div class="controls"><button aria-label="Предыдущее фото" class="pill" onclick="photo(current-1)"><i class="ph ph-arrow-left"></i></button><span></span><button aria-label="Следующее фото" class="pill" onclick="photo(current+1)"><i class="ph ph-arrow-right"></i></button></div><a class="dark" target="_blank" href="'+vk+'">Смотреть в сообществе VK</a></div>');
 $('#viewer h2').textContent=items[current][1];$('.picture').innerHTML=frame(items[current]);$('.controls span').textContent=(current+1)+' / '+items.length;
}
let startTouch;
modal.addEventListener('touchstart',e=>{startTouch=e.target.closest('.picture')?e.touches[0]:null},{passive:true});
modal.addEventListener('touchend',e=>{
 if(!startTouch||!$('#viewer'))return;
 const dx=e.changedTouches[0].clientX-startTouch.clientX,dy=e.changedTouches[0].clientY-startTouch.clientY;
 if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.3)photo(current+(dx<0?1:-1));startTouch=null
});
document.addEventListener('keydown',e=>{
 if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
 const dir=e.key==='ArrowRight'?1:-1;
 if(modal.open&&$('#viewer')){e.preventDefault();photo(current+dir)}
 else if(!modal.open&&e.target.closest('#portfolio')&&!expanded){e.preventDefault();slide(dir)}
});
$('#extraToggle').onclick=function(){
 const open=$('.extras').classList.toggle('all');this.setAttribute('aria-expanded',open);this.textContent=open?'Свернуть':'Ещё 5 услуг'
};
function quickDates(){
 const box=$('.quick');box.replaceChildren();
 for(let n=0;n<5;n++){
 const d=new Date(today);d.setDate(d.getDate()+n);
 const button=document.createElement('button');
 button.className=+d===+chosen?'dark':'pill';
 button.innerHTML='<b>'+d.toLocaleDateString('ru',{weekday:'short'})+'</b>'+d.toLocaleDateString('ru',{day:'numeric',month:'short'}).replace('.','');
 button.onclick=()=>{chosen=d;cursor=new Date(d.getFullYear(),d.getMonth(),1);cal()};box.append(button)
 }}
$('#addons').innerHTML=[7,8,9,10,11,12,13,6].map(i=>'<button onclick="choose('+i+')"><span>'+list[i][0]+'</span><b>'+price(i)+'</b></button>').join('');
const menu=$('.menu'),nav=$('nav');
menu.onclick=()=>{menu.setAttribute('aria-expanded',nav.classList.toggle('open'))};
nav.onclick=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')};
document.addEventListener('keydown',e=>{if(e.key==='Escape')nav.onclick()});
document.addEventListener('click',e=>{if(!e.target.closest('header'))nav.onclick()});
function navState(){
 const sections=[...nav.querySelectorAll('a')];let current=sections[0];
 for(let a of sections)if($(a.hash).getBoundingClientRect().top<=innerHeight*.35)current=a;
 if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)current=sections.at(-1);
 sections.forEach(a=>a.classList.toggle('dark',a===current))
}
addEventListener('scroll',navState,{passive:true});navState();



