/* Klepa Up: сохранение прогресса игрока на сервере и восстановление */
(function(){
'use strict';
const X=window.KX;let K,last='',busy=0;
const nf=n=>String(n).replace(/\B(?=(\d{3})+$)/g,' ');
async function push(force){if(!K||!K.S||busy)return;let j;try{j=JSON.stringify(K.S)}catch(e){return}if(!force&&j===last)return;busy=1;const r=await X.api('x/save',{s:K.S,v:6});busy=0;if(!r.e)last=j;return r}
function apply(s){const rev=(s.rev||0)+1;Object.keys(K.S).forEach(k=>delete K.S[k]);Object.assign(K.S,s,{rev});try{K.norm()}catch(e){}K.save();K.bal();['renderAll','renderCase','renderProfile','renderInv','applyProf'].forEach(f=>{try{K[f]()}catch(e){}});last=''}
async function restoreAuto(){const l=await X.api('x/load');if(l.e||!l.l||!l.l.length)return;const S=K.S;if(S.opened||(S.inv&&S.inv.length)||S.stars>100)return;const b=l.l[0];if(!(b.stars>100||b.inv>0))return;const g=await X.api('x/load_get',{i:0});if(g.s){apply(g.s);K.toast('Ваш прогресс восстановлен с сервера',4000)}}
function restore(){if(!(X&&X.W&&X.W.initData))return window.KENV&&KENV.toast('Работает внутри Telegram');const o=X.ov('Сохранения'),c=o.querySelector('.kc');
 const draw=async()=>{const r=await X.api('x/load');c.innerHTML=`<div class="card kcard"><div class="grow"><b>Прогресс хранится на сервере</b><br>Копия обновляется каждые 30 секунд. Хранятся три последние версии.</div></div>`+((r.l||[]).map(x=>`<div class="card kcard"><div class="grow"><b>${X.dt(x.ts)}</b><br>${KST} ${nf(x.stars)} · ${KI('gift','ks')} ${x.inv} предметов</div><button class="btn sm abtn" data-i="${x.i}">Вернуть</button></div>`).join('')||'<div class="kd">Сохранений пока нет. Нажмите «Сохранить сейчас» в настройках</div>')};
 c.onclick=async e=>{const b=e.target.closest('[data-i]');if(!b)return;if(!await X.ask('Вернуть прогресс на эту дату? Текущий прогресс будет заменён.'))return;const g=await X.api('x/load_get',{i:+b.dataset.i});if(g.e)return K.toast(g.e);apply(g.s);await push(true);K.toast('Прогресс восстановлен');o.close()};draw()}
async function now(){if(!(X&&X.W&&X.W.initData))return window.KENV&&KENV.toast('Работает внутри Telegram');const r=await push(true);K.toast(r&&!r.e?'Прогресс сохранён на сервере':(r&&r.e)||'Не удалось сохранить')}
window.KSAVE={now,restore};
X.ready.push(()=>{K=X.K;restoreAuto();setTimeout(push,6000);setInterval(push,30000);document.addEventListener('visibilitychange',()=>{if(document.hidden)push()})});
})();
