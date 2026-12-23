/* Klepa Up: личные чаты, поиск людей и огонёк (серия дней) */
(function(){
'use strict';
const X=window.KX;let K,W;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const KIc=(n,c)=>window.KI?KI(n,c):'';
/* ---------- уровни огонька ---------- */
const LV=[
{min:1,n:'Искра',c:['#ffe9bd','#ffb25a','#ff6a1a'],g:'#ff8a3a',sp:0},
{min:3,n:'Огонёк',c:['#fff3b8','#ffb62e','#ff6a1a'],g:'#ff9a3a',sp:2},
{min:7,n:'Пламя',c:['#fff6c4','#ff9d1f','#e8321a'],g:'#ff6a2a',sp:4},
{min:14,n:'Жар',c:['#ffd6e4','#ff4d8a','#b00b5e'],g:'#ff3d7a',sp:5,ring:1},
{min:30,n:'Ледяное пламя',c:['#eaf8ff','#4db5ff','#1747c9'],g:'#3aa0ff',sp:6,ring:1},
{min:100,n:'Золотое пламя',c:['#fffbe0','#ffd23a','#ff8a00'],g:'#ffc233',sp:7,ring:1,crown:1},
{min:200,n:'Звёздное пламя',c:['#f6eaff','#a76bff','#4a1fb8'],g:'#9b5cff',sp:8,ring:1,crown:1,halo:1},
{min:500,n:'Феникс',c:['#ffffff','#ffd23a','#ff3d1f'],g:'#ff8a1f',sp:11,ring:1,crown:1,halo:1,gem:1}];
const lvOf=n=>{let l=0;LV.forEach((x,i)=>{if(n>=x.min)l=i});return l};
let uid=0;
function flame(n,size,off){const i=lvOf(Math.max(1,n)),L=LV[i],id='fl'+(++uid),s=size||40;
 const sp=Array.from({length:L.sp},(_,k)=>`<circle class="fsp" cx="${18+((k*29)%44)}" cy="${64-((k*11)%26)}" r="${(1+(k%3)*.55).toFixed(2)}" fill="${k%2?L.c[0]:L.c[1]}" style="animation-delay:${(k*.41).toFixed(2)}s"/>`).join('');
 return `<svg class="flm fl${i}${off?' off':''}" viewBox="0 -14 80 110" width="${(s*.73).toFixed(1)}" height="${s}" aria-hidden="true"><defs><linearGradient id="${id}a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${L.c[0]}"/><stop offset=".45" stop-color="${L.c[1]}"/><stop offset="1" stop-color="${L.c[2]}"/></linearGradient><radialGradient id="${id}g"><stop offset="0" stop-color="${L.g}" stop-opacity=".6"/><stop offset="1" stop-color="${L.g}" stop-opacity="0"/></radialGradient></defs>
 ${L.halo?`<circle class="fhalo" cx="40" cy="50" r="44" fill="none" stroke="url(#${id}a)" stroke-width="1.8" stroke-dasharray="3 7"/>`:''}<ellipse class="fglow" cx="40" cy="58" rx="36" ry="40" fill="url(#${id}g)"/>${L.ring?`<ellipse class="fring" cx="40" cy="88" rx="24" ry="5" fill="none" stroke="${L.c[1]}" stroke-width="1.8" opacity=".75"/>`:''}
 <g class="fbody"><path d="M40 6C46 22 64 30 64 56c0 20-11 34-24 34S16 76 16 56c0-12 7-18 11-27 2 8 7 10 10 8C34 26 33 16 40 6z" fill="url(#${id}a)"/><path class="fin" d="M40 38c4 10 15 15 15 29 0 11-7 19-15 19s-15-8-15-19c0-8 4-11 7-17 1 5 4 6 6 5-1-6-1-11 2-17z" fill="${L.c[0]}" opacity=".78"/><path class="fco" d="M40 58c2 6 8 8 8 16 0 6-4 10-8 10s-8-4-8-10c0-4 2-6 4-9 1 3 3 3 4 2z" fill="#fff" opacity=".9"/></g>${sp}
 ${L.crown?`<path class="fcr" d="M27 2l5 7 8-11 8 11 5-7-3 14H30z" fill="#ffd23a" stroke="#fff3b0" stroke-width=".9"/>`:''}${L.gem?`<path class="fgem" d="M40 30l5 5-5 6-5-6z" fill="#9ff" opacity=".95"/>`:''}</svg>`}
window.KFLAME=flame;window.KFL={LV,lvOf};
const plural=(n,a)=>a[n%10===1&&n%100!==11?0:n%10>=2&&n%10<=4&&(n%100<10||n%100>=20)?1:2];
const dayw=n=>n+' '+plural(n,['день','дня','дней']);
const left=()=>{const ms=864e5-((Date.now()+3*36e5)%864e5),h=Math.floor(ms/36e5),m=Math.floor(ms%36e5/6e4);return h+' ч '+m+' мин'};
const api=(a,b)=>X.api(a,b);
const when=t=>{const d=new Date(t),n=new Date();return d.toDateString()===n.toDateString()?X.tm(t):d.toLocaleDateString('ru-RU',{day:'2-digit',month:'2-digit'})};
/* ---------- что значит огонёк ---------- */
function info(cur){const o=X.ov('Огонёк'),c=o.querySelector('.kc'),i=lvOf(Math.max(1,cur));
 c.innerHTML=`<div class="card kpr"><div class="dmbig">${flame(Math.max(1,cur),118,!cur)}</div><div class="t" style="font-size:20px">Огонёк в личных чатах</div><div class="sub" style="margin-top:6px;line-height:1.45">Если вы оба написали друг другу хотя бы по одному сообщению за день (по Москве), огонёк растёт. Пропустите день, и он погаснет. Чем дольше серия, тем красивее пламя.</div></div><div class="ksec">Уровни огонька</div>`+
 LV.map((l,k)=>{const nx=LV[k+1],r=l.min+(nx?'–'+(nx.min-1):'+');return`<div class="card kcard dmlv${cur&&k===i?' cur':''}"><div class="dmlf">${flame(l.min,66)}</div><div class="grow"><div class="t">${l.n}</div><div class="sub">${r} ${plural(nx?nx.min-1:5,['день','дня','дней'])}</div></div>${l.min>=30?'<span class="apill y">особый</span>':''}${cur&&k===i?'<span class="apill g">сейчас</span>':''}</div>`}).join('')}
function levelUp(n){const l=LV[lvOf(n)],e=document.createElement('div');e.className='dmup';let cf='';for(let i=0;i<30;i++)cf+=`<i style="left:${Math.random()*100}%;--c:${l.c[i%3]};--d:${(Math.random()*.9).toFixed(2)}s"></i>`;
 e.innerHTML=`<div class="dmupc"><div class="cf">${cf}</div><div class="dmbig">${flame(n,150)}</div><h3>${n} ${plural(n,['день','дня','дней'])} подряд!</h3><p>Новый уровень огонька: <b>${l.n}</b></p><button class="btn">Огонь!</button></div>`;
 e.onclick=ev=>{if(ev.target===e||ev.target.closest('.btn'))e.remove()};document.body.appendChild(e);window.KS&&KS.win(1000*(lvOf(n)+2))}
/* ---------- чат ---------- */
async function chat(pid){const o=X.ov('Чат'),c=o.querySelector('.kc'),hd=o.querySelector('.kh');c.classList.add('kchat');c.innerHTML='<div class="dmst"></div><div class="kl kmsgs"></div><div class="kcmp"></div>';
 const L=c.querySelector('.kmsgs'),ST=c.querySelector('.dmst'),S=X.social;let sig='',cur=0;
 const stat=s=>{const n=s.count||0,i=lvOf(Math.max(1,n)),l=LV[i],nx=LV[i+1];cur=n;
  let msg;if(!n&&!s.mine&&!s.theirs)msg='Напишите друг другу сегодня, чтобы зажечь огонёк';else if(s.today)msg='Сегодня огонёк засчитан. Возвращайтесь завтра';else if(s.mine&&!s.theirs)msg='Вы написали. Ждём ответ собеседника'+(n?' · осталось '+left():'');else if(!s.mine&&s.theirs)msg='Собеседник написал. Ответьте'+(n?', пока огонёк не погас · '+left():'');else msg=n?'Напишите друг другу сегодня, чтобы не потерять огонёк · осталось '+left():'Напишите друг другу сегодня';
  const pr=nx&&n?Math.min(100,Math.round((n-l.min)/(nx.min-l.min)*100)):n?100:0;
  ST.innerHTML=`<div class="card dmstc" data-i><div class="dmfl${n?'':' off'}">${flame(Math.max(1,n),54,!n)}${n?'<b>'+n+'</b>':''}</div><div class="grow"><div class="t">${n?'Огонёк · '+dayw(n)+' · '+l.n:'Огонёк не горит'}</div><div class="sub">${msg}</div>${n&&nx?`<div class="dmbar"><i style="width:${pr}%"></i></div><small class="kmuted">до «${nx.n}»: ещё ${dayw(nx.min-n)}</small>`:''}</div></div>`};
 const bub=m=>{const mine=m.from===K.U.id;return`<div class="km ${mine?'ku':''}"><div class="kmb">${S.media(m.media)}${m.text?`<p>${esc(m.text)}</p>`:''}<div class="kt">${X.tm(m.ts)}</div></div></div>`};
 const load=async()=>{const r=await api('x/dm_get',{peer:pid});if(r.e){K.toast(r.e);return o.close()}const p=r.peer;
  hd.querySelector('b').innerHTML=`<span class="dmhd">${X.av(p)}<span class="dmhn"><span>${esc(p.name)}${p.v?K.VB:''}</span><small>${p.un?'@'+esc(p.un)+' · ':''}${Date.now()-p.seen<12e4?'онлайн':'был(а) '+X.ago(p.seen)}</small></span></span>`;
  stat(r.streak);const s=r.m.map(x=>x.id).join('|');if(s===sig)return;sig=s;const st=L.scrollHeight-L.scrollTop-L.clientHeight<140||!L.children.length;L.innerHTML=r.m.map(bub).join('')||'<div class="kd">Начните диалог. Напишите первое сообщение</div>';if(st)L.scrollTop=L.scrollHeight};
 S.composer(c.querySelector('.kcmp'),'Сообщение',async b=>{const r=await api('x/dm_send',{peer:pid,text:b.text,media:b.media});if(r.e)return r;if(r.streak&&r.streak.up&&LV.some(l=>l.min===r.streak.up))levelUp(r.streak.up);sig='';load();return r});
 L.onclick=e=>{const z=e.target.closest('[data-zoom]');if(z)S.zoom(z.dataset.zoom)};
 ST.onclick=()=>info(cur);hd.querySelector('b').onclick=()=>X.showProf(pid);
 await load();o.t=setInterval(load,3000)}
/* ---------- список диалогов и поиск ---------- */
function list(){const o=X.ov('Сообщения'),c=o.querySelector('.kc');
 c.innerHTML=`<div class="ksrch">${KIc('search')}<input class="epi" id="dq" placeholder="Найти человека: имя, @юзернейм или ID" autocomplete="off" autocapitalize="off"></div><div class="dmres kl2" hidden></div><div class="dmlist kl2"></div>`;
 const R=c.querySelector('.dmres'),D=c.querySelector('.dmlist'),Q=c.querySelector('#dq');let tm=0,data=[];
 const row=(p,sub,t,un,st)=>`<div class="card kcard dmr" data-p="${p.id}">${X.av(p)}<div class="grow"><div class="kn1"><b>${esc(p.name)}</b>${p.v?K.VB:''}</div><span class="dmsub">${sub}</span></div><div class="kside">${t?`<small>${when(t)}</small>`:''}${un?`<span class="kbadge">${un}</span>`:''}</div>${st&&st.count?`<div class="dmfl sm">${flame(st.count,36)}<b>${st.count}</b></div>`:''}</div>`;
 const load=async()=>{const r=await api('x/dm_list');if(r.e)return D.innerHTML='<div class="kd">'+esc(r.e)+'</div>';data=r.l;setBadge(r.unread);
  D.innerHTML=r.l.map(d=>row(d.peer,(d.last&&d.last.from===K.U.id?'Вы: ':'')+esc(d.last?d.last.text:''),d.ts,d.unread,d.streak)).join('')||'<div class="dmem"><div class="dmbig">'+flame(30,92)+'</div><div class="t">Пока нет диалогов</div><div class="sub">Найдите человека по имени или @юзернейму и напишите ему. Пишите каждый день, чтобы разжечь огонёк</div></div>'};
 Q.oninput=()=>{clearTimeout(tm);const v=Q.value.trim();if(v.length<2){R.hidden=true;D.hidden=false;return}tm=setTimeout(async()=>{const r=await api('x/find',{q:v,n:12});if(Q.value.trim()!==v)return;D.hidden=true;R.hidden=false;R.innerHTML=(r.l||[]).map(p=>row(p,p.un?'@'+esc(p.un):'ID '+p.id)).join('')||'<div class="kd">Никого не найдено</div>'},280)};
 c.onclick=e=>{const r=e.target.closest('[data-p]');if(r)chat(+r.dataset.p)};
 load();o.t=setInterval(()=>{if(document.activeElement!==Q||!Q.value)load()},8000)}
/* ---------- кружок «Сообщения» ---------- */
let unread=0;
function setBadge(n){unread=n||0;const b=document.querySelector('.nvb');if(!b)return;b.textContent=unread>99?'99+':unread;b.hidden=!unread}
async function poll(){if(!(X&&X.W&&X.W.initData))return;const r=await api('x/dm_list');if(!r.e)setBadge(r.unread)}
function bind(){const b=document.getElementById('navchat');if(!b)return;b.onclick=()=>{if(window.KS)KS.ui();if(!(X&&X.W&&X.W.initData))return window.KENV&&KENV.toast('Сообщения работают внутри Telegram');list()}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',bind);else bind();
X.open.dm=list;X.open.dmChat=chat;
X.ready.push(()=>{K=X.K;W=X.W;poll();setInterval(poll,20000);const m=/^dm_(\d+)$/.exec((W.initDataUnsafe&&W.initDataUnsafe.start_param)||'');if(m)setTimeout(()=>chat(+m[1]),800)});
})();
