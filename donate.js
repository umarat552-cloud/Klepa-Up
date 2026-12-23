/* Klepa Up: донат-магазин (Telegram Stars) */
(function(){
'use strict';
const X=window.KX;let K,W,info=null;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nf=n=>String(n).replace(/\B(?=(\d{3})+$)/g,' ');
const TG='<svg class="tgst" viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="tgg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7cc4ff"/><stop offset="1" stop-color="#2a6bff"/></linearGradient></defs><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.2 1.2-6.5L2.5 9.5l6.6-.9z" fill="url(#tgg)"/></svg>';
const draw=async c=>{const r=await X.api('x/pay_info');if(r.e){c.innerHTML='<div class="kd">'+esc(r.e)+'</div>';return}info=r;window.KDN=r;const mul=1+r.pct/100;
 c.innerHTML=`<div class="dnh"><div class="dni">${KST}</div><h2>Купить звёзды</h2><p>Курс: <b>100 звёзд = 10 ${TG} Telegram Stars</b></p></div>${r.first?`<div class="dnf"><div class="dnfi">${KI('gift')}</div><div><b>Акция: первая покупка x${mul}</b><span>Бонус +${r.pct}% к любому набору, только один раз</span></div></div>`:''}<div class="dnl">${r.packs.map(p=>{const ex=r.first?Math.round(p.s*r.pct/100):0;return`<button class="dnp" data-id="${p.id}"><i class="dns">${KST}</i><div class="dnt"><b>${nf(p.s+ex)}</b><small>${ex?`<s>${nf(p.s)}</s> звёзд`:'звёзд'}</small><span class="dne">${p.b?`<em>+${p.b}% за размер</em>`:''}${ex?`<em class="fp">+${nf(ex)} первая покупка</em>`:''}</span></div><span class="dnb">${TG}<b>${p.tg}</b></span></button>`}).join('')}</div><button class="btn g sm" data-h>История покупок</button><div class="kmuted" style="text-align:center">Оплата через Telegram Stars. Звёзды зачисляются сразу после оплаты. Вопросы по оплате: /paysupport в боте.</div>`};
function success(total,first){const e=document.createElement('div');e.className='dnok';let cf='';for(let i=0;i<30;i++)cf+=`<i style="left:${Math.random()*100}%;--c:${['#ffd21f','#ff7ae6','#4ff0a6','#6cc8ff'][i%4]};--d:${(Math.random()*.9).toFixed(2)}s"></i>`;
 e.innerHTML=`<div class="dnoc"><div class="cf">${cf}</div><div class="dnbig">${KST}</div><h3>Покупка прошла!</h3><p>+${nf(total)} звёзд${first?' с бонусом первой покупки':''}</p><button class="btn">Отлично</button></div>`;e.onclick=ev=>{if(ev.target===e||ev.target.closest('.btn'))e.remove()};document.body.appendChild(e);window.KS&&KS.win(5e4)}
async function buy(p,c){const before=K.S.stars,first=!!(info&&info.first),r=await X.api('x/pay_invoice',{pack:p.id});if(r.e){K.hp('error');return K.toast(r.e)}
 const done=async()=>{K.toast('Оплата прошла, зачисляем звёзды…');for(let i=0;i<10;i++){await X.inbox();if(K.S.stars>before)break;await new Promise(z=>setTimeout(z,2000))}if(K.S.stars>before)success(K.S.stars-before,first);else K.toast('Звёзды скоро появятся, обновите приложение');draw(c)};
 if(W&&W.openInvoice)W.openInvoice(r.url,s=>{if(s==='paid')done();else if(s==='cancelled')K.toast('Оплата отменена');else if(s==='failed')K.toast('Оплата не прошла');else K.toast('Платёж обрабатывается')});else if(W&&W.openTelegramLink)W.openTelegramLink(r.url);else open(r.url)}
async function history(){const o=X.ov('История покупок'),c=o.querySelector('.kc'),r=await X.api('x/pay_history');c.innerHTML=(r.l||[]).map(x=>`<div class="card kcard"><div class="grow"><b>+${nf(x.total)} звёзд</b>${x.first?' · первая покупка':''}<br><small class="kmuted">${nf(x.tg)} Telegram Stars · ${X.dt(x.ts)}</small></div></div>`).join('')||'<div class="kd">Покупок пока нет</div>'}
function open_(){if(!(X&&X.W&&X.W.initData))return window.KENV&&KENV.toast('Донат-магазин работает внутри Telegram');const o=X.ov('Донат-магазин'),c=o.querySelector('.kc');draw(c);
 c.onclick=e=>{const p=e.target.closest('[data-id]'),h=e.target.closest('[data-h]');if(p){const pk=info&&info.packs.find(z=>z.id===p.dataset.id);if(pk)buy(pk,c)}else if(h)history()}}
X.open.donate=open_;
X.ready.push(async()=>{K=X.K;W=X.W;const r=await X.api('x/pay_info');if(!r.e)window.KDN=r});
})();
