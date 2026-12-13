/* Klepa Up: обучение при первом входе, «Что нового» и подсказки со стрелками */
(function(){
'use strict';
const VER='6.0',KEY='kup_onb';
const rd=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){return{}}},wr=o=>{try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}};
const K=()=>window.KENV||{},I=(n,c)=>window.KI?KI(n,c):'',ima=k=>{const e=K();return e.G&&e.G[k]&&e.ima?e.ima(e.G[k]):''};
const chest=()=>{const i=document.querySelector('#cases img');return i?i.src:''};
const fl=(n,s)=>window.KFLAME?KFLAME(n,s):'';
/* ---------- баннеры ---------- */
const SL=[
{c:['#3a2a00','#120c00'],a:'#ffd21f',t:'Добро пожаловать в Klepa Up',d:'Открывайте кейсы, собирайте NFT-подарки и редкие юзернеймы, общайтесь, торгуйте и развивайте огонёк. Давайте покажем, что здесь есть.',art:()=>`<div class="tg"></div>${chest()?`<img class="tchest" src="${chest()}" alt="">`:`<div class="tbig">${I('gift')}</div>`}<i class="tsp s1"></i><i class="tsp s2"></i><i class="tsp s3"></i><i class="tsp s4"></i>`},
{c:['#2a0b12','#0e0508'],a:'#ff6b7d',t:'Кейсы и NFT',d:'Четыре кейса от «Обычного» до «Юзернеймов». Выпадают NFT-подарки, номера и коллекционные юзернеймы. Каждый приз можно оставить, продать или выставить на рынок.',art:()=>`<div class="tfan">${ima('cat')}${ima('pepe3')}${ima('cap')}</div>`},
{c:['#06222a','#041014'],a:'#4ff0a6',t:'Магазин и рынок',d:'Номера России, Украины, Беларуси, Франции, США и Японии, юзернеймы и NFT. На рынке игроки продают друг другу свои предметы за звёзды.',art:()=>`<div class="tcards"><div class="tc a">+7 999 999-99-99</div><div class="tc b">@king</div><div class="tc c">${ima('monkey')}</div></div>`},
{c:['#0b1a3a','#050a18'],a:'#6cc8ff',t:'Банк и QR-код',d:'Переводите звёзды по @username, показывайте красивый QR-код, сканируйте чужие и смотрите историю с аналитикой.',art:()=>`<div class="tqr">${I('qr')}</div><i class="tsp s1"></i><i class="tsp s3"></i><div class="tcoin c1">${window.KST||''}</div><div class="tcoin c2">${window.KST||''}</div>`},
{c:['#2b1004','#100602'],a:'#ff9d1f',t:'Личные чаты и огонёк',d:'Кружок слева внизу открывает личные сообщения: ищите людей и пишите им. Если вы оба пишете каждый день, растёт огонёк. У него 8 уровней, а на 30, 100 и 500 днях он особенно красивый.',art:()=>`<div class="tfls"><span>${fl(3,70)}</span><span>${fl(30,92)}</span><span>${fl(100,112)}</span><span>${fl(500,92)}</span></div>`},
{c:['#06210f','#03100a'],a:'#3ddc84',t:'Новый год и календарь',d:'Гирлянда, снегопад и шапка Деда Мороза. Новогодний календарь на 7 дней: с 1 по 7 декабря каждый день новый подарок, призы видны заранее.',art:()=>`<div class="tnt">${I('tree')}</div><div class="tdoors"><i>1</i><i>2</i><i>3</i></div><i class="tsp s2"></i><i class="tsp s4"></i>`},
{c:['#241247','#0c0719'],a:'#b98bff',t:'Профиль и юзернеймы',d:'Профиль теперь отдельный кружок справа внизу. Выберите коллекционный юзернейм, закрепите лучшие NFT и подайте заявку на официальную галочку.',art:()=>`<div class="tpr"><div class="tav">O</div><span class="tb1">${window.KENV&&KENV.VB?KENV.VB:''}</span><span class="tb2">@gold</span></div>`},
{c:['#1b1b26','#08080d'],a:'#ffd21f',t:'Настройки под себя',d:'Темы, 7 цветовых схем, 5 шрифтов, звуки прокрутки и выигрыша, вибрация. Обучение и «Что нового» всегда доступны в Настройках.',art:()=>`<div class="tpal"><i style="--c:#ffd21f"></i><i style="--c:#b98bff"></i><i style="--c:#4ff0a6"></i><i style="--c:#ff6b7d"></i><i style="--c:#6cc8ff"></i></div><div class="tfont">Aa</div>`}];
function slides(done){close();let i=0,sx=0,mv=0;const o=document.createElement('div');o.className='obd';o.id='obd';
 o.innerHTML='<button class="obskip">Пропустить</button><div class="obtr">'+SL.map(s=>`<section class="obs"><div class="obart">${s.art()}</div><h2>${s.t}</h2><p>${s.d}</p></section>`).join('')+'</div><div class="obdots">'+SL.map(()=>'<i></i>').join('')+'</div><div class="obbt"><button class="btn g obpv">Назад</button><button class="btn obnx">Далее</button></div>';
 document.body.appendChild(o);const tr=o.querySelector('.obtr'),dots=[...o.querySelectorAll('.obdots i')],nx=o.querySelector('.obnx'),pv=o.querySelector('.obpv');
 const show=n=>{i=Math.max(0,Math.min(SL.length-1,n));const s=SL[i];tr.style.transform='translateX(-'+i*100+'%)';o.style.setProperty('--c1',s.c[0]);o.style.setProperty('--c2',s.c[1]);o.style.setProperty('--a',s.a);dots.forEach((d,k)=>d.classList.toggle('on',k===i));nx.textContent=i===SL.length-1?'Начать':'Далее';pv.style.visibility=i?'visible':'hidden';if(window.KS)KS.ui()};
 const fin=()=>{o.classList.add('out');setTimeout(()=>{o.remove();done&&done()},280)};
 nx.onclick=()=>i===SL.length-1?fin():show(i+1);pv.onclick=()=>show(i-1);o.querySelector('.obskip').onclick=fin;dots.forEach((d,k)=>d.onclick=()=>show(k));
 o.addEventListener('pointerdown',e=>{sx=e.clientX;mv=0});o.addEventListener('pointermove',e=>{mv=e.clientX-sx});o.addEventListener('pointerup',()=>{if(mv<-50)show(i+1);else if(mv>50)show(i-1);mv=0});show(0)}
/* ---------- что нового ---------- */
const NEWS=[['chat','Личные сообщения','Кружок слева внизу: найдите человека и напишите ему. Фото и видео тоже можно.'],['tree','Огонёк в чатах','Пишите друг другу каждый день, огонёк растёт и меняется: 8 уровней, особые на 30, 100 и 500 днях.'],['user','Новое нижнее меню','Профиль и сообщения вынесены в отдельные круги по бокам, в центре Игры, Магазин, Подарки и Апгрейд.'],['gift','Календарь с призами','Новогодний календарь на 7 дней, теперь видно, что вы получите в каждой двери.'],['market','Рынок, номера, юзернеймы','Продавайте NFT, номера 6 стран и коллекционные юзернеймы другим игрокам.'],['palette','Настройки и обучение','Темы, цвета, шрифты, звук и вибрация. Обучение и подсказки со стрелками всегда под рукой.']];
function news(){close();const o=document.createElement('div');o.className='obd news';o.id='obd';o.style.setProperty('--c1','#2a2308');o.style.setProperty('--c2','#0c0a03');o.style.setProperty('--a','#ffd21f');
 o.innerHTML='<div class="nwh"><div class="nwi">'+I('star')+'</div><h2>Что нового</h2><p>Версия '+VER+'</p></div><div class="nwl">'+NEWS.map(n=>`<div class="nwc"><div class="nwk">${I(n[0])}</div><div><b>${n[1]}</b><span>${n[2]}</span></div></div>`).join('')+'</div><div class="obbt"><button class="btn g obtour">Показать, где что находится</button><button class="btn obnx">Отлично</button></div>';
 document.body.appendChild(o);const fin=cb=>{o.classList.add('out');setTimeout(()=>{o.remove();cb&&cb()},280)};o.querySelector('.obnx').onclick=()=>fin();o.querySelector('.obtour').onclick=()=>fin(tour);if(window.KS)KS.win(300)}
/* ---------- подсказки со стрелками ---------- */
const ST=[
{sel:'.pill',t:'Ваши звёзды',d:'Баланс. Звёзды нужны для кейсов, магазина, рынка и переводов.'},
{sel:'#cases .cc',t:'Кейсы',d:'Откройте кейс и получите NFT, номер или юзернейм. Нажмите на кейс, чтобы увидеть шансы.'},
{sel:'#rlb',t:'Ежедневная рулетка',d:'Бесплатное вращение раз в день. Красная точка значит, что бонус ждёт вас.'},
{sel:'#aifab',t:'Помощник',d:'ИИ-помощник знает всё про приложение и ответит на любой вопрос.'},
{sel:'#thm',t:'Тема',d:'Переключайте тёмную и светлую тему. Больше вариантов в Настройках.'},
{sel:'.nybn',t:'Новогодний календарь',d:'Семь дверей с призами, видно что внутри. Открывайте по одной каждый день.'},
{sel:'#nav [data-i="1"]',t:'Магазин',d:'Номера по странам, юзернеймы, NFT и рынок игроков.'},
{sel:'#nav [data-i="2"]',t:'Мои подарки',d:'Ваша коллекция: продавайте, выставляйте на рынок, закрепляйте в профиле.'},
{sel:'#nav [data-i="3"]',t:'Апгрейд',d:'Улучшайте подарки за шанс получить дороже.'},
{sel:'#navchat',t:'Сообщения',d:'Личные чаты: найдите человека и пишите. Каждый день общения растит огонёк.'},
{sel:'.nvr',t:'Профиль',d:'Ваш профиль, подарки, банк, чаты и настройки. Отдельный круг справа.'},
{go:4,sel:'.kmenu [data-m=bank]',t:'Банк',d:'Переводы по @username, QR-код, сканер и история.'},
{sel:'.kmenu [data-m=adv]',t:'Новогодний календарь',d:'Тот же календарь, если баннер на главной выключен.'},
{sel:'.kmenu [data-m=chats]',t:'Чаты и канал',d:'Общий чат, официальный канал и поддержка.'},
{sel:'.kmenu [data-m=set]',t:'Настройки',d:'Темы, шрифты, звуки, вибрация, Новый год, обучение.'},
{go:0}];
function close(){const x=document.getElementById('obd');if(x)x.remove();const t=document.querySelector('.tco');if(t)t.remove()}
async function tour(){close();const o=document.createElement('div');o.className='tco';o.innerHTML='<div class="thl"></div><svg class="tca" viewBox="0 0 36 46"><path d="M18 3C18 16 18 26 18 40M8 31L18 42L28 31" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg><div class="tct"></div>';document.body.appendChild(o);
 const hl=o.querySelector('.thl'),ar=o.querySelector('.tca'),tc=o.querySelector('.tct'),steps=ST.slice();let i=0,alive=true;
 const vis=el=>{if(!el)return false;const r=el.getBoundingClientRect(),s=getComputedStyle(el);return r.width>8&&r.height>8&&s.visibility!=='hidden'&&s.display!=='none'};
 const end=()=>{alive=false;o.remove();try{K().go&&K().go(0);scrollTo(0,0)}catch(e){}};
 async function step(){if(!alive)return;if(i>=steps.length)return end();const s=steps[i];if(s.go!==undefined){try{K().go(s.go)}catch(e){}await new Promise(r=>setTimeout(r,500));if(!s.sel){i++;return step()}}
  const el=document.querySelector(s.sel);if(!vis(el)){i++;return step()}
  const fixed=!!el.closest('.nav,.pill,#rlb,#aifab');if(!fixed){el.scrollIntoView({block:'center'});await new Promise(r=>setTimeout(r,350))}
  const r=el.getBoundingClientRect(),pad=6,W=innerWidth,H=innerHeight,cx=r.left+r.width/2,below=r.top+r.height/2<H*.5,cs=getComputedStyle(el).borderRadius;
  Object.assign(hl.style,{left:r.left-pad+'px',top:r.top-pad+'px',width:r.width+pad*2+'px',height:r.height+pad*2+'px',borderRadius:parseFloat(cs)>0?(parseFloat(cs)+pad)+'px':'18px'});
  const n=steps.filter((x,k)=>k<=i&&x.sel).length,tot=steps.filter(x=>x.sel).length;
  tc.innerHTML=`<div class="tcn">${n} из ${tot}</div><h3>${s.t}</h3><p>${s.d}</p><div class="tcb"><button class="btn g tsk">Пропустить</button><button class="btn tnx">${i>=steps.length-2?'Готово':'Далее'}</button></div>`;
  const tw=Math.min(320,W-28);tc.style.width=tw+'px';tc.style.left=Math.max(14,Math.min(W-tw-14,cx-tw/2))+'px';
  ar.style.left=Math.max(8,Math.min(W-44,cx-18))+'px';
  if(below){ar.style.top=r.bottom+pad+2+'px';ar.style.bottom='auto';ar.classList.add('up');tc.style.top=r.bottom+pad+52+'px';tc.style.bottom='auto'}
  else{ar.style.top=(r.top-pad-48)+'px';ar.style.bottom='auto';ar.classList.remove('up');tc.style.top='auto';tc.style.bottom=(H-(r.top-pad-52))+'px'}
  o.classList.add('on');if(window.KS)KS.ui();
  tc.querySelector('.tnx').onclick=()=>{i++;step()};tc.querySelector('.tsk').onclick=end}
 step()}
/* ---------- запуск ---------- */
const AUTO_SKIP=/^(pay_|dm_|ch$)/;
function auto(){const r=rd(),tg=window.Telegram&&Telegram.WebApp,sp=tg&&tg.initDataUnsafe&&tg.initDataUnsafe.start_param;if(sp&&AUTO_SKIP.test(sp))return;if(document.documentElement.classList.contains('banned'))return;
 if(!r.done){wr({done:1,ver:VER});slides(()=>tour())}else if(r.ver!==VER){wr({done:1,ver:VER});news()}}
let tries=0;const wait=()=>{if(window.KENV&&document.querySelector('#cases .cc')&&!document.querySelector('#modal.on')){setTimeout(auto,1100);return}if(++tries<40)setTimeout(wait,300)};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',wait);else wait();
window.KTOUR={slides:cb=>slides(cb),tour,news,ver:VER};
})();
