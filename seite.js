// Verhalten der Startseite und der Unterseite. Zahlen und Links stehen in zahlen.js
{
const $=i=>document.getElementById(i),B=document.currentScript.getAttribute('src').replace(/seite\.js.*/,''),ruhig=matchMedia('(prefers-reduced-motion:reduce)').matches;
const pf='<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 16L16 4M7 4h9v9"/></svg>';
// Follower, Views und Links stehen in zahlen.js und werden jede Woche aktualisiert
const feed=[[["elastisana-m","Larissa hält einen Teller French Toast"],["shinori","Sushi-Platte mit Trockeneis"],["moji-m","Larissa isst Gyoza mit Stäbchen"],["hofhansl-m","Larissa mit Knödel, Spätzle und Rotkraut"]],[["hani-m","Larissa mit einer Frühlingsrolle"],["himbeer","Vanilleeis auf roten Bröseln mit Himbeersauce"],["taj","Larissa lacht vor zwei Schalen Curry"],["sushi","Sushi auf einer Etagere"]]];
const {stand,zeitraum,views30,kanaele,werke,mehr,werte}=window.ZAHLEN;const pkt=n=>n.toLocaleString("de-DE");
const ig=c=>'https://www.instagram.com/reel/'+c+'/',tt=c=>'https://www.tiktok.com/@lasdiary__/video/'+c,neu='target="_blank" rel="noopener"';
const zu=(i,t)=>`<div class="zu"><a href="${ig(i)}" ${neu}>Instagram</a><a href="${tt(t)}" ${neu}>TikTok</a></div>`;
const bilder=(r,k)=>r.map(([b,a])=>`<li${k?' aria-hidden="true"':''}><img src="${B}img/${b}.jpg" alt="${k?'':a}"></li>`).join('');
const setz=(i,f)=>{const e=$(i);if(e)f(e)};
setz('riesig',e=>{e.textContent=pkt(Math.round(views30/1000)*1000);e.setAttribute('aria-label',e.textContent)});setz('stand',e=>e.textContent=stand.replace(/ \d{4}$/,''));setz('zeitraum',e=>e.textContent=zeitraum);
if($('feed'))$('feed').innerHTML=feed.map(r=>`<ul>${bilder(r)}${bilder(r,1)}</ul>`).join('');
if($('links'))$('links').innerHTML=kanaele.map(([n,z,w,u])=>`<li><a href="${u}" ${neu}><b>${n}</b><span>${z?pkt(z):''}<small>${w}</small></span>${pf}</a></li>`).join('');
if($('werke'))$('werke').innerHTML=werke.slice(+($("werke").dataset.ab||0)).slice(0,$("werke").dataset.max||99).map(([b,n,o,v,i,t,a])=>`<li><a class="bild" href="${ig(i)}" ${neu} aria-label="Video über ${n} auf Instagram öffnen"><img src="${B}img/${b}.jpg" loading="lazy" alt="${a}"><em>${pkt(v)} Views</em></a><h3>${n}<small>${o}</small></h3>${zu(i,t)}</li>`).join('');
if($('mehr'))$('mehr').innerHTML=mehr.map(([n,o,v,i,t])=>`<li><b>${n}<small>${o}</small></b><strong>${pkt(v)}</strong>${zu(i,t)}</li>`).join('');
if($('werte'))$('werte').innerHTML=werte.map(([t,r])=>`<div class="block"><h3>${t}</h3>${r.map(([n,p])=>`<div class="bal"><div><span>${n}</span><b>${p} %</b></div><i style="width:${p}%"></i></div>`).join('')}</div>`).join('');
if($('halt')){
const P='<svg viewBox="0 0 18 18" fill="currentColor" aria-hidden="true"><path d="M4 3h3.5v12H4zM10.5 3H14v12h-3.5z"/></svg>',S='<svg viewBox="0 0 18 18" fill="currentColor" aria-hidden="true"><path d="M5 2.5l11 6.5-11 6.5z"/></svg>';
$('halt').innerHTML=P;
$('halt').addEventListener('click',()=>{const s=$('start').classList.toggle('steht');$('halt').innerHTML=s?S:P;$('halt').setAttribute('aria-label',s?'Bewegung starten':'Bewegung anhalten')});
}
if('IntersectionObserver'in window&&!ruhig){
 document.documentElement.classList.add('js');
 const sicht=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add('da');sicht.unobserve(e.target)}}),{threshold:.12});
 document.querySelectorAll('.auf,.bild,.block,.fach,.sterne,.kreis').forEach(e=>sicht.observe(e));
 if($('riesig')){const zahl=new IntersectionObserver(l=>{if(!l[0].isIntersecting)return;zahl.disconnect();const t0=performance.now(),z=Math.round(views30/1000);
  const lauf=t=>{const p=Math.min(1,(t-t0)/1600),v=Math.round(z*(1-Math.pow(1-p,4)));$('riesig').textContent=v+'.000';if(p<1)requestAnimationFrame(lauf)};requestAnimationFrame(lauf)},{threshold:.5});
 zahl.observe($('riesig'))}
 // Zoom und Kartenstapel hängen direkt am Scrollen
 const zo=$('zoom'),le=[...document.querySelectorAll('.leit')],ka=[...document.querySelectorAll('.karte')],kl=x=>Math.max(0,Math.min(1,x));let offen=false;
 // Das große Zitat wird beim Scrollen Wort für Wort sichtbar
 le.forEach(q=>q.innerHTML=q.textContent.split(' ').map(t=>`<span${t===q.dataset.marker?' class="mk"':''}>${t}</span>`).join(' '));
 const st=[...document.querySelectorAll('.sterne i,.stern')];
 const zeichne=()=>{offen=false;const h=innerHeight;
  st.forEach((e,i)=>e.style.setProperty('--d',((i%2?-1:1)*scrollY*.12).toFixed(1)+'deg'));
  for(const q of le){const b=q.getBoundingClientRect(),wo=[...q.children];if(b.top>h*1.2||b.bottom<-h*.2)continue;const x=(h*.88-b.top)/(h*.45+b.height*.5);wo.forEach((e,i)=>e.style.setProperty('--w',kl(x*(wo.length+3)-i).toFixed(3)))}
  const b=zo&&zo.getBoundingClientRect(),w=b?-b.top/(b.height-h):0;
  if(b&&b.top<h&&b.bottom>0){const p=kl((w-.05)/.6);zo.style.setProperty('--p',(p*p*(3-2*p)).toFixed(4));zo.style.setProperty('--e',kl((w-.62)/.2).toFixed(4))}
  ka.forEach((k,i)=>{const n=ka[i+1];if(!n)return;const t=k.offsetHeight,d=n.getBoundingClientRect().top-k.getBoundingClientRect().top;k.style.setProperty('--s',(1-.07*kl(1-d/t)).toFixed(4))})};
 const an=()=>{if(!offen){offen=true;requestAnimationFrame(zeichne)}};
 addEventListener('scroll',an,{passive:true});addEventListener('resize',an);zeichne();
}

if($('f')){
const text=()=>{const n=$('a-name').value.trim(),b=$('a-firma').value.trim(),t=$('a-text').value.trim();
return ['Hallo Larissa,',(n||b)?`hier ist ${[n,b].filter(Boolean).join(' von ')}.`:'','Thema: '+$('a-art').value,t].filter(Boolean).join('\n\n')};
const bau=()=>{$('ma').href='mailto:lasdiary13@gmail.com?subject='+encodeURIComponent('Anfrage: '+$('a-art').value)+'&body='+encodeURIComponent(text())};
for(const x of['input','change'])$('f').addEventListener(x,bau);bau();
$('f').addEventListener('submit',e=>e.preventDefault());
$('ko').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(text());$('ok').textContent='Kopiert. Jetzt nur noch in die Nachricht einfügen.'}catch{$('ok').textContent='Kopieren hat hier nicht geklappt.'}});
}
}
// Menü oben links, auf allen Seiten gleich
{const B=document.currentScript.getAttribute('src').replace(/seite\.js.*/,''),hier=document.querySelector('.menue [aria-current]')?.textContent;
const M=[['Start',B||'./','Alles auf einen Blick'],['Mehr zu mir',B+'mehr-zu-mir/','Sauerteig, Migräne, Alltag'],['Meine Arbeiten',B+'arbeiten/','Videos und Views','Arbeiten'],['Meine Kanäle',B+'#kanaele','TikTok, Instagram, Podcast, WhatsApp'],['Zahlen und Stimmen',B+'zahlen/','Reichweite und was Betriebe sagen'],['Mit mir zusammenarbeiten',B+'zusammenarbeit/','Ablauf, Termine, Extras','Zusammenarbeit'],['Anfrage',B+'#anfrage','Schreib mir']];
const k=document.createElement('div');k.id='kopfleiste';k.innerHTML=`<button type="button" class="pille" id="auf" aria-haspopup="dialog"><i aria-hidden="true"></i>Menü</button>`;const j=document.createElement('a');j.id='jetzt';j.className='pille';j.href=B+'#anfrage';j.textContent='Jetzt zusammenarbeiten';
const d=document.createElement('dialog');d.id='menue';d.setAttribute('aria-label','Menü');
d.innerHTML=`<button type="button" class="pille hell" id="zu"><i aria-hidden="true"></i>Schließen</button><ul>${M.map(([t,h,x,n=t],i)=>`<li style="--i:${i}"><a href="${h}"${n===hier?' aria-current="page"':''}><b>${t}</b><small>${x}</small></a></li>`).join('')}</ul><p class="hand">Larissa Hermann, @lasdiary__</p>`;
document.body.prepend(k);document.body.append(j,d);document.documentElement.classList.add('mm');
const zu=()=>d.close();
k.firstChild.addEventListener('click',()=>{d.showModal();document.documentElement.classList.add('fest')});
d.addEventListener('close',()=>document.documentElement.classList.remove('fest'));
d.querySelector('#zu').addEventListener('click',zu);d.querySelectorAll('a').forEach(a=>a.addEventListener('click',zu));
let y0=scrollY;const lage=()=>{const y=scrollY,f=document.getElementById('anfrage')||document.querySelector('.schluss'),im=f&&f.getBoundingClientRect().top<innerHeight*.6&&f.getBoundingClientRect().bottom>90;
 k.classList.toggle('oben-an',y<innerHeight*.6);k.classList.toggle('weg',y>y0+4&&y>innerHeight*.6);if(y<y0-4||y<innerHeight*.6)k.classList.remove('weg');const hr=document.querySelector('header .reihe');j.classList.toggle('ohne',!!im||!!hr&&hr.getBoundingClientRect().bottom>0);if(Math.abs(y-y0)>4)y0=y};
addEventListener('scroll',lage,{passive:true});lage();}
// Laufband: antippen hält es an, außerhalb des Bildschirms ruht es
{for(const l of document.querySelectorAll('.laufband')){l.addEventListener('click',()=>l.classList.toggle('halt'));new IntersectionObserver(e=>l.classList.toggle('fern',!e[0].isIntersecting)).observe(l)}}
// Diashow: läuft von selbst, lässt sich wischen und anhalten
{const s=document.getElementById('show');if(s){const u=s.querySelector('ul'),p=[...s.querySelectorAll('.punkte i')],b=s.querySelector('button'),pause=b.innerHTML,los='<svg viewBox="0 0 18 18" fill="currentColor" aria-hidden="true"><path d="M5 2.5l11 6.5-11 6.5z"/></svg>';
let steht=matchMedia('(prefers-reduced-motion:reduce)').matches,sicht=false,letzte=0;
const nr=()=>Math.round(u.scrollLeft/u.clientWidth),mal=()=>p.forEach((e,i)=>e.classList.toggle('an',i===nr())),knopf=()=>{b.innerHTML=steht?los:pause;b.setAttribute('aria-label',steht?'Bilder abspielen':'Bilder anhalten')};
u.addEventListener('scroll',mal,{passive:true});for(const x of['touchstart','pointerdown','keydown'])u.addEventListener(x,()=>letzte=Date.now(),{passive:true});
b.addEventListener('click',()=>{steht=!steht;knopf()});new IntersectionObserver(e=>sicht=e[0].isIntersecting,{threshold:.3}).observe(s);
setInterval(()=>{if(!steht&&sicht&&Date.now()-letzte>2500){const n=(nr()+1)%p.length;u.scrollTo({left:n*u.clientWidth,behavior:n?'smooth':'instant'})}},1000);mal();knopf()}}

// Besucherzählung ohne Cookies: übermittelt nur Seite, Bio-Link und Anfrage-Klicks an GoatCounter. Abschalten geht im Datenschutz.
{const aus=()=>{try{return localStorage.getItem('nicht-zaehlen')==='1'}catch{return false}};
const zaehl=(p,t,r,e)=>{if(location.hostname!=='lasdiary.github.io'||navigator.globalPrivacyControl||aus())return;
const q=new URLSearchParams({p,t,rnd:Math.random().toString(36).slice(2,7)});if(r)q.set('r',r);if(e)q.set('e','true');if(navigator.webdriver)q.set('b','153');
fetch('https://lasdiary.goatcounter.com/count?'+q,{mode:'no-cors',credentials:'omit',referrerPolicy:'no-referrer',keepalive:true}).catch(()=>{})};
const von={instagram:'Instagram-Bio',tiktok:'TikTok-Bio',whatsapp:'WhatsApp',linkedin:'LinkedIn',mail:'Mail'}[(new URLSearchParams(location.search).get('ref')||'').toLowerCase()];
const nf=document.title.startsWith('Seite nicht gefunden')||document.documentElement.dataset.seite==='404';
zaehl(nf?'/404':location.pathname.replace(/index\.html$/,''),document.title,von);
document.addEventListener('click',ev=>{const a=ev.target.closest('a,button');if(!a)return;const h=a.getAttribute('href')||'';
const n=a.id==='ma'?'anfrage-mail':h.includes('ig.me/')?'anfrage-instagram':h.endsWith('#anfrage')?'anfrage-button':0;if(n)zaehl(n,n,'',1)});
const b=document.getElementById('zaehlung');if(b){const mal=()=>b.textContent=aus()?'Wieder mitzählen':'Mich nicht mitzählen';b.hidden=false;mal();
b.addEventListener('click',()=>{try{aus()?localStorage.removeItem('nicht-zaehlen'):localStorage.setItem('nicht-zaehlen','1')}catch{}mal();document.getElementById('zaehlung-info').textContent=aus()?'Erledigt, deine Besuche auf diesem Gerät werden nicht mehr gezählt.':'Deine Besuche werden wieder mitgezählt.'})}}
