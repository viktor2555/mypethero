'use strict';
/* ====== Edite aqui: contato, serviços, S.O.S., pets, rotina ====== */
const ZAP='5519974090051';
const SERVICOS=[
 ['i-clinica','Consulta veterinária','Uma conversa com calma sobre alimentação, comportamento e saúde, com exame completo do focinho ao rabo.',['Cães e gatos de todas as idades','Orientação por escrito para casa','Retorno combinado na própria consulta']],
 ['i-vacina','Vacinação','O calendário certo para filhotes e o reforço em dia para os adultos, anotado na carteirinha.',['Avaliação antes de cada dose','Plano montado conforme idade e rotina','Exigida para hospedagem no hotel']],
 ['i-cirurgia','Cirurgia e castração','Preparação, procedimento e recuperação explicados passo a passo antes de você decidir.',['Exames antes da cirurgia','Orientação de jejum e repouso','Acompanhamento do pós-operatório']],
 ['i-remedio','Farmácia pet','Antipulgas, vermífugos e o que mais foi receitado, com ajuda para acertar dose e horário.',['Conferência da receita','Dose pelo peso do pet','Dicas para dar comprimido sem briga']],
 ['i-racao','Pet shop','Ração, petiscos, camas e brinquedos escolhidos para o porte e a energia de cada bicho.',['Opções para filhotes, adultos e idosos','Troca gradual de ração explicada','Brinquedos por nível de mordida']],
 ['i-banho','Banho e tosa','Água morna, secagem sem pressa e escovação. Tem banho de mentira logo abaixo para treinar.',['Tosa higiênica ou completa','Corte de unhas e limpeza de orelhas','Gatos em horário mais tranquilo']]];
const CASOS=[
 ['Comeu algo tóxico',['Tire o produto de perto e guarde a embalagem.','Ligue e diga o que foi, quanto e há quanto tempo.','Traga a embalagem e o pet imediatamente.'],'Não provoque vômito nem dê leite, óleo ou sal sem orientação do veterinário.'],
 ['Está engasgado',['Se ele ainda tosse, deixe tossir e venha para cá.','Abra a boca com cuidado e olhe se há algo visível.','Só retire o objeto se conseguir pegá-lo com facilidade.'],'Não enfie os dedos às cegas: o objeto pode descer mais. Se ele não consegue respirar, ligue já para receber orientação por voz.'],
 ['Convulsão',['Afaste móveis, degraus e outros animais.','Apague a luz, faça silêncio e marque o tempo.','Quando passar, mantenha-o calmo e traga para avaliação.'],'Não segure o pet nem ponha a mão na boca dele. Crise de mais de 2 minutos, ou uma atrás da outra, é emergência imediata.'],
 ['Calor excessivo',['Leve para a sombra ou um lugar ventilado.','Molhe o corpo com água fresca e use um ventilador.','Ofereça pequenos goles de água e venha com o ar ligado.'],'Não use gelo nem água gelada e não cubra com toalha molhada, que segura o calor.'],
 ['Sangramento',['Pressione com pano limpo ou gaze, sem ficar levantando para olhar.','Se encharcar, ponha outro pano por cima.','Mantenha a pressão durante todo o caminho.'],'Não faça torniquete nem passe produtos na ferida. Se há algo cravado, não retire.'],
 ['Atropelamento ou queda',['Cuide da sua segurança antes de se aproximar.','Passe o pet para uma tábua ou manta firme, mexendo o mínimo.','Aqueça com uma coberta e venha, mesmo que ele pareça bem.'],'Não dê comida, água ou remédio humano. Com dor, até o mais dócil pode morder.']];
const PETS_=[
 ['d-caramelo','Caramelo','Cão','2 anos','#59b2ff',90,95,60,'Abraça a perna de quem chega e acha que toda visita é para ele.'],
 ['g-cinza','Mingau','Gata','1 ano','#ff8a8f',45,80,85,'Dorme no teclado, acorda para o sachê e volta a dormir no teclado.'],
 ['d-chocolate','Cacau','Cão','4 anos','#8fe0a6',60,85,80,'Companheiro de caminhada longa e de sofá comprido.'],
 ['g-laranja','Paçoca','Gato','3 anos','#59b2ff',80,90,55,'Mia para o interfone e resolve qualquer caixa de papelão.'],
 ['d-creme','Nuvem','Cadela','7 meses','#ff8a8f',98,92,50,'Filhote com pata grande demais para o próprio corpo.'],
 ['g-preto','Jade','Gata','5 anos','#8fe0a6',35,70,95,'Observa tudo do alto do armário e escolhe com cuidado em quem confiar.'],
 ['d-preto','Trovão','Cão','6 anos','#ffd9dc',50,96,90,'O nome engana: tem medo de chuva e carinho de sobra.'],
 ['g-branco','Lua','Gata','8 anos','#59b2ff',25,88,92,'Quer uma janela com sol e alguém que não tenha pressa.']];
const ROTINA=[[7,'Bom dia! Café da manhã no potinho de cada um'],[9,'Passeio no gramado, com direito a cheirar tudo'],[11,'Brincadeira em grupo, separada por porte'],[13,'Soneca na sombra da árvore'],[15,'Água fresca e brinquedos recheados'],[17,'Último passeio enquanto o sol se põe'],[19,'Jantar e escovação'],[20.5,'Luz baixa, coberta e silêncio'],[22,'Todo mundo roncando']];
const PORTES=['Pequeno','Médio','Grande','Gato'],EXTRAS=['Banho na saída','Passeio extra','Remédio no horário','Foto do dia'];
const DOA=[['i-racao','Ração','potes de ração','#a8602a','bola'],['#osso','Ossinho','ossinhos','#fff1cf','osso'],['#cor','Agrado','agrados','#ffb80f','cor']];

/* ====== Ajudantes ====== */
const $=i=>document.getElementById(i),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const ic=n=>`<svg class="ic" aria-hidden="true"><use href="#${n}"/></svg>`;
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const zap=t=>`https://wa.me/${ZAP}?text=${encodeURIComponent(t)}`;
let guarda={};try{guarda=JSON.parse(localStorage.getItem('mph-rascunho'))||{}}catch{}
const salva=()=>{try{localStorage.setItem('mph-rascunho',JSON.stringify(guarda))}catch{}};
$$('.zapgeral').forEach(a=>a.href=zap('Olá! Vim pelo site My Pet Hero e quero uma informação.'));

/* ====== Partículas: patinhas, corações, bolhas, estrelas ====== */
const fx=$('fx'),fc=fx.getContext('2d');let ps=[],rodando=false;
const P={pata:new Path2D('M12 11c-3.400 0-6.600 4-6.600 7 0 2 1.500 3 3.200 3 1.400 0 2.200-.7 3.400-.7s2 .7 3.400.7c1.700 0 3.200-1 3.200-3 0-3-3.200-7-6.600-7zM2.700 10.500a2.300 3 0 1 0 4.600 0a2.300 3 0 1 0-4.600 0M6.900 5.600a2.400 3.300 0 1 0 4.800 0a2.400 3.300 0 1 0-4.800 0M12.300 5.600a2.400 3.300 0 1 0 4.800 0a2.400 3.300 0 1 0-4.800 0M16.700 10.500a2.300 3 0 1 0 4.600 0a2.300 3 0 1 0-4.600 0'),
cor:new Path2D('M12 21S2.500 15 2.500 8.600A5.100 5.100 0 0 1 12 6a5.100 5.100 0 0 1 9.500 2.600C21.500 15 12 21 12 21z'),osso:new Path2D('M7 9.500A3 3 0 1 0 3.500 12 3 3 0 1 0 7 14.500h10a3 3 0 1 0 3.500-2.500A3 3 0 1 0 17 9.500z'),estrela:new Path2D('M12 0c1 8 4 11 12 12-8 1-11 4-12 12-1-8-4-11-12-12 8-1 11-4 12-12z')};
function solta(tipo,x,y,n=1,o={}){if(PARADO)return;for(let i=0;i<n;i++){const a=Math.random()*6.28,v=(o.v??3)*(.4+Math.random());ps.push({tipo,x:x+(Math.random()-.5)*(o.esp??10),y:y+(Math.random()-.5)*(o.esp??10),vx:Math.cos(a)*v,vy:Math.sin(a)*v-(o.sobe??1.5),g:o.g??.03,r:Math.random()*6.28,vr:(Math.random()-.5)*.1,s:(o.s??22)*(.6+Math.random()*.8),v:1,q:o.q??.016,c:Array.isArray(o.c)?o.c[i%o.c.length]:o.c??'#dc1420'})}
 if(ps.length>420)ps.splice(0,ps.length-420);if(!rodando){rodando=true;requestAnimationFrame(anda)}}
function anda(){const d=Math.min(devicePixelRatio||1,1.5),W=innerWidth,H=innerHeight;if(fx.width!=Math.round(W*d)||fx.height!=Math.round(H*d)){fx.width=Math.round(W*d);fx.height=Math.round(H*d)}
 fc.setTransform(d,0,0,d,0,0);fc.clearRect(0,0,W,H);ps=ps.filter(p=>p.v>0);
 for(const p of ps){p.x+=p.vx;p.y+=p.vy;p.vx*=.97;p.vy=p.vy*.97+p.g;p.r+=p.vr;p.v-=p.q;fc.save();fc.globalAlpha=Math.max(0,Math.min(1,p.v*2));fc.translate(p.x,p.y);
  if(p.tipo=='bolha'){const s=p.s/2;const g=fc.createRadialGradient(-s*.35,-s*.35,s*.1,0,0,s);g.addColorStop(0,'#fff');g.addColorStop(.3,'#ffffff55');g.addColorStop(.85,'#cfeaff66');g.addColorStop(1,'#ffffffe0');fc.fillStyle=g;fc.beginPath();fc.arc(0,0,s,0,7);fc.fill()}
  else{fc.rotate(p.tipo=='cor'?Math.sin(p.r)*.4:p.r);fc.scale(p.s/24,p.s/24);fc.translate(-12,-12);fc.fillStyle=p.c;fc.fill(P[p.tipo])}fc.restore()}
 if(ps.length)requestAnimationFrame(anda);else{rodando=false;fc.clearRect(0,0,W,H)}}
addEventListener('click',e=>{if(e.clientX||e.clientY)solta('pata',e.clientX,e.clientY,e.target.closest('.b,button')?7:3,{c:['#ffb80f','#1263d6','#dc1420','#0d8a37'],v:4,s:24})});

/* ====== Títulos e entradas ====== */
$$('h2').forEach(h=>{const t=h.textContent;let i=0;h.setAttribute('aria-label',t);h.innerHTML=t.split(' ').map(w=>`<span aria-hidden="true" style="white-space:nowrap">${[...w].map(c=>`<span class="l" style="--i:${i++}">${esc(c)}</span>`).join('')}</span>`).join(' ')});
const ve=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('v');ve.unobserve(e.target)}}),{threshold:.2});
const olhaPop=()=>$$('h2,.pop').forEach(e=>ve.observe(e));
const secs=$$('main>section[id]'),naveg=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$$('nav a').forEach(a=>a.getAttribute('href')=='#'+e.target.id?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))}),{rootMargin:'-45% 0px -50%'});secs.forEach(s=>naveg.observe(s));
/* No celular o menu precisa sair do cabeçalho para ficar fixo embaixo */
const nav=document.querySelector('nav'),cab=document.querySelector('body>header'),mq=matchMedia('(max-width:960px)');
const poe=()=>mq.matches?document.body.append(nav):cab.append(nav);poe();mq.addEventListener('change',poe);

/* ====== Hero ====== */
const hero=$('inicio'),est1={foc:[.5,.62],m:[0,0],noite:0,tarde:0,vento:0},alvoM=[0,0],hm1=VIVO.humor();
const cobre=(a,foc)=>{const b=1.7768;return(a>b?[1,b/a]:[a/b,1]).map(v=>v*.95)};
function pontos(){const W=hero.clientWidth,H=hero.clientHeight,k=cobre(W/H);$$('.ponto').forEach(p=>{const x=(+p.dataset.x-est1.foc[0]*(1-k[0]))/k[0]*W,y=(+p.dataset.y-est1.foc[1]*(1-k[1]))/k[1]*H;p.style.left=Math.min(W-90,Math.max(90,x))+'px';p.style.top=Math.min(H-40,y)+'px'})}
pontos();addEventListener('resize',pontos);
VIVO.parque($('cena1'),est1);VIVO.pets($('heroi'),hm1);
let ultimo=0,px=0,py=0,ult=[0,0];
hero.addEventListener('pointermove',e=>{ultimo=performance.now();const r=hero.getBoundingClientRect();alvoM[0]=(e.clientX-r.left)/r.width*2-1;alvoM[1]=(e.clientY-r.top)/r.height*2-1;px=e.clientX;py=e.clientY;
 const l=$('heroi'),b=l.getBoundingClientRect();hm1.mira(l,px,py);
 const nx=(px-b.left)/b.width,ny=(py-b.top)/b.height,d=Math.hypot(px-ult[0],py-ult[1]);ult=[px,py];
 if(nx>.12&&nx<.8&&ny>.03&&ny<.55){hm1.carinho=Math.min(1.5,hm1.carinho+d*.006);if(hm1.carinho>.35&&Math.random()<.22)solta('cor',px,py,1,{sobe:3,v:1.5,c:['#dc1420','#ff6d8a','#ffb80f'],s:26})}});
/* Borboletas: fogem do cursor; quando o cursor descansa, os dois seguem uma delas */
const CORES=['#ffb80f','#ff6d8a','#ffffff','#ff8a2b'],bor=PARADO?[]:CORES.map((c,i)=>{const e=document.createElement('div');e.className='bor';e.innerHTML=`<svg viewBox="0 0 44 38"><g style="animation-delay:-${i*.11}s"><path fill="${c}" stroke="#06225a" stroke-width="1.500" d="M22 20C16 2 2 0 3 11c1 8 10 9 19 9zm0 0C28 2 42 0 41 11c-1 8-10 9-19 9zm0 0C12 20 6 26 9 32c4 6 12-2 13-12zm0 0c10 0 16 6 13 12-4 6-12-2-13-12z"/></g><path d="M22 14v16" stroke="#06225a" stroke-width="3" stroke-linecap="round"/></svg>`;hero.append(e);return{e,x:innerWidth*(.15+i*.23),y:160+i*70,a:i*2,vx:0,vy:0}});
function tique(ms){requestAnimationFrame(tique);if(scrollY>hero.clientHeight)return;const t=ms/1000,W=hero.clientWidth,H=hero.clientHeight,r=hero.getBoundingClientRect();
 for(const i of[0,1])est1.m[i]+=(alvoM[i]-est1.m[i])*.05;est1.vento+=((Math.sin(t*.31)>.75?1.6:0)-est1.vento)*.02;
 bor.forEach((b,i)=>{b.a+=(Math.sin(t*.7+i*3)+Math.sin(t*1.9+i))*.035;b.vx+=Math.cos(b.a)*.09;b.vy+=Math.sin(b.a)*.06;const dx=b.x-(px-r.left),dy=b.y-(py-r.top),d=Math.hypot(dx,dy);if(ultimo&&d<130){b.vx+=dx/d*.9;b.vy+=dy/d*.9}
  if(b.x<30)b.vx+=.2;if(b.x>W-60)b.vx-=.2;if(b.y<100)b.vy+=.2;if(b.y>H*.72)b.vy-=.2;b.vx*=.965;b.vy*=.965;b.x+=b.vx;b.y+=b.vy+Math.sin(t*9+i)*.5;b.e.style.transform=`translate(${b.x}px,${b.y}px) rotate(${b.vx*9}deg)`});
 if(bor[0]&&ms-ultimo>2200){const b=bor[Math.floor(t/7)%4];hm1.mira($('heroi'),b.x+22+r.left,b.y+19+r.top)}}
if(!PARADO)requestAnimationFrame(tique);

/* ====== Serviços ====== */
$('orb').insertAdjacentHTML('beforeend',SERVICOS.map((s,i)=>{const a=(i/6)*6.2832-1.5708;return`<button type="button" style="--cx:${Math.cos(a).toFixed(3)};--cy:${Math.sin(a).toFixed(3)}" data-i="${i}" aria-label="${s[1]}"><img src="assets/${s[0]}.webp" alt=""></button>`}).join(''));
let auto=true;const abre=i=>{const s=SERVICOS[i];$$('#orb button').forEach((b,j)=>b.setAttribute('aria-pressed',i==j));$('serv').innerHTML=`<h3>${s[1]}</h3><p class="lead">${s[2]}</p><ul>${s[3].map(x=>`<li>${ic('pata')}${x}</li>`).join('')}</ul><a class="b" href="#contato" data-ir="${s[1]}">${ic('zap')}Pedir horário</a>`};
abre(0);$('orb').addEventListener('click',e=>{const b=e.target.closest('button');if(b){auto=false;abre(+b.dataset.i)}});

/* ====== Banho ====== */
{const L=document.createElement('canvas');L.width=315;L.height=266;L.alfa=false;const c=L.getContext('2d',{willReadFrequently:true}),hm=VIVO.humor();let limpo=false,total=1,dedo=false;
const suja=()=>{c.globalCompositeOperation='source-over';c.clearRect(0,0,315,266);for(let i=0;i<30;i++){const x=45+Math.random()*195,y=22+Math.random()*112;const r=9+Math.random()*13,g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'#000');g.addColorStop(.6,'#000c');g.addColorStop(1,'#0000');c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
 L.mudou=true;total=mede();limpo=false;mostra(0)};
const mede=()=>{const d=c.getImageData(0,0,315,150).data;let s=0;for(let i=3;i<d.length;i+=16)if(d[i]>90)s++;return s||1};
const mostra=p=>{$('mbar').style.width=p+'%';$('mtx').textContent=p>=100?'Limpinhos e cheirosos!':`Limpeza: ${p}%`};
suja();const cx=$('boxe'),bu=$('bucha');let ant=null,conta=0;
VIVO.pets($('molhado'),hm,L).then(o=>{if(!o){$('mtx').textContent='';return}
 o.c.addEventListener('pointermove',e=>{const r=o.c.getBoundingClientRect(),k=cx.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*315,y=(e.clientY-r.top)/r.height*215;
  bu.style.opacity=1;bu.style.transform=`translate(${e.clientX-k.left-37}px,${e.clientY-k.top-27}px) rotate(${Math.sin(e.clientX*.05)*16}deg)`;hm.mira(o.c,e.clientX,e.clientY);
  c.globalCompositeOperation='destination-out';c.lineCap='round';c.lineWidth=34;c.strokeStyle='#000b';c.beginPath();c.moveTo(...(ant||[x,y]));c.lineTo(x+.1,y);c.stroke();ant=[x,y];L.mudou=true;o.redesenha?.();
  if(y<150){hm.carinho=Math.min(1.2,hm.carinho+.03);if(Math.random()<.5)solta('bolha',e.clientX,e.clientY,2,{g:-.03,s:30,q:.012,esp:40})}
  if(++conta%8==0&&!limpo){const p=Math.min(100,Math.round((1-mede()/total)*115));mostra(p);if(p>=100){limpo=true;c.clearRect(0,0,315,266);c.globalCompositeOperation='source-over';hm.carinho=3;const m=k.left+k.width/2;solta('estrela',m,k.top+k.height*.35,26,{c:['#fff','#ffb80f'],v:9,esp:220,s:30});solta('bolha',m,k.top+k.height*.5,40,{v:8,g:-.04,esp:320,s:44,q:.008})}}});
 o.c.addEventListener('pointerleave',()=>{bu.style.opacity=0;ant=null;hm.alvo=[0,0]});});
$('lama').onclick=suja;
const b=(n,y,h)=>Array.from({length:n},(_,i)=>{const r=26+((i*37)%30);return`<circle class="esp" cx="${70+i*1120/(n-1)}" cy="${y+((i*53)%h)}" r="${r}" fill="url(#es)"/>`}).join('');$('espumas').innerHTML=b(20,6,34);$('espumas2').innerHTML=[250,300,860,905,950].map((x,i)=>`<circle class="esp" cx="${x}" cy="${70+i%2*26}" r="${22+i*4%17}" fill="url(#es)"/>`).join('')}

/* ====== S.O.S. ====== */
$('casos').innerHTML=CASOS.map((c,i)=>`<button type="button" data-i="${i}">${c[0]}</button>`).join('');
const caso=i=>{const c=CASOS[i];$$('#casos button').forEach((b,j)=>b.setAttribute('aria-pressed',i==j));$('passos').innerHTML=`<h3>${c[0]}: faça agora</h3><ol>${c[1].map((p,j)=>`<li style="--i:${j}">${p}</li>`).join('')}</ol><p class="nao"><b>Evite:</b> ${c[2]}</p>`;$('zapsos').href=zap(`S.O.S.! Estou indo para a clínica com meu pet. Situação: ${c[0]}.`)};
caso(0);$('casos').onclick=e=>{const b=e.target.closest('button');if(b)caso(+b.dataset.i)};
{let n=0,fim=0,tm;const b=$('pulmao'),t=$('resptx');b.onclick=()=>{if(!fim){n=0;fim=Date.now()+30000;t.textContent='Contando. Toque a cada respiração completa.';tm=setInterval(()=>{const f=fim-Date.now();b.style.setProperty('--p',100-f/300);if(f<=0){clearInterval(tm);fim=0;const r=n*2;b.style.setProperty('--p',0);b.textContent='Contar de novo';
  t.innerHTML=n<3?'<b>Poucos toques para calcular.</b> Tente de novo, tocando a cada subida e descida do peito.':`<b>${r} respirações por minuto.</b> `+(r>30?'Acima da referência para um pet em repouso. Repita com ele dormindo; se continuar alto ou houver esforço para respirar, ligue agora.':r<15?'Abaixo de 15 pode ser normal em sono profundo. Se ele estiver mole, pálido ou difícil de acordar, ligue agora.':'Dentro da referência para um pet em repouso. Se houver esforço para respirar ou língua arroxeada, ligue mesmo assim.')}},100);b.innerHTML='<b>0</b>toque'}else{n++;b.innerHTML=`<b>${n}</b>toque`}}}

/* ====== Hotel: o dia no slider ====== */
const est2={foc:[.5,.8],m:[0,0],noite:0,tarde:0},mix=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};let cena2;
const hora=()=>{const h=+$('hora').value;est2.noite=mix(17.6,20,h);est2.tarde=mix(15.5,17.8,h)*(1-mix(18.5,20,h))+.45*(1-mix(7,9,h));const r=ROTINA.filter(x=>x[0]<=h+.001).pop();$('htx').textContent=`${Math.floor(h)}h${h%1>=.5?'30':''}`;if($('hat').textContent!=r[1])$('hat').textContent=r[1];$('hora').setAttribute('aria-valuetext',$('htx').textContent);$('dia').classList.toggle('noite',h>=20);cena2?.redesenha?.()};
hora();$('hora').addEventListener('input',()=>{passeia=false;hora()});VIVO.parque($('cena2'),est2).then(o=>cena2=o);
$('dia').addEventListener('pointermove',e=>{const r=$('dia').getBoundingClientRect();est2.m=[(e.clientX-r.left)/r.width*2-1,(e.clientY-r.top)/r.height*2-1]});
/* Na primeira visita o dia passa sozinho até a noite */
let passeia=!PARADO;new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();const go=()=>{if(!passeia)return;const s=$('hora');s.value=+s.value+.05;hora();if(+s.value<21)setTimeout(go,38)};setTimeout(go,900)}},{threshold:.55}).observe($('dia'));

/* ====== Hotel: reserva ====== */
const hoje=new Date;hoje.setHours(0,0,0,0);const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`,deIso=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c)},fd=s=>deIso(s).toLocaleDateString('pt-BR',{day:'numeric',month:'short',weekday:'short'}).replace(/\./g,'');
let ent=guarda.ent>=iso(hoje)?guarda.ent:'',sai=ent&&guarda.sai>ent?guarda.sai:'',mes=new Date((ent?deIso(ent):hoje).getFullYear(),(ent?deIso(ent):hoje).getMonth(),1);
$('porte').innerHTML=PORTES.map((p,i)=>`<label><input type="radio" name="porte" id="po${i}" value="${p}" ${i==1?'checked':''}><span>${p}</span></label>`).join('');$('extras').innerHTML=EXTRAS.map((p,i)=>`<label><input type="checkbox" id="ex${i}" value="${p}"><span>${p}</span></label>`).join('');
function calen(){$('mes').textContent=mes.toLocaleDateString('pt-BR',{month:'long',year:'numeric'});$('mant').disabled=mes<=hoje;let h=['D','S','T','Q','Q','S','S'].map(d=>`<i>${d}</i>`).join('')+'<i></i>'.repeat(mes.getDay());const n=new Date(mes.getFullYear(),mes.getMonth()+1,0).getDate();
 for(let d=1;d<=n;d++){const x=new Date(mes.getFullYear(),mes.getMonth(),d),s=iso(x),k=s==ent?'pt'+(sai?' a':''):s==sai?'pt z':ent&&sai&&s>ent&&s<sai?'en':'';h+=`<button type="button" data-d="${s}" class="${k}" ${x<hoje?'disabled':''} aria-label="${x.toLocaleDateString('pt-BR',{day:'numeric',month:'long'})}" ${k.startsWith('pt')?'aria-pressed="true"':''}>${d}</button>`}
 $('grade').innerHTML=h;$('caltx').textContent=!ent?'Escolha o dia da entrada.':!sai?`Entrada: ${fd(ent)}. Agora escolha a saída.`:`${fd(ent)} até ${fd(sai)}`}
const noites=()=>ent&&sai?Math.round((deIso(sai)-deIso(ent))/864e5):0;
function passe(){const n=noites(),ex=$$('#extras input:checked').map(x=>x.value);if($('pn').textContent!=n&&n&&!PARADO)$('pn').animate([{transform:'scale(1.6)'},{transform:'none'}],{duration:350,easing:'ease-out'});$('pn').style.display='inline-block';$('pn').textContent=n;$('pnl').textContent=n==1?'noite':'noites';$('ppet').textContent=$('rpet').value||'Nome do pet';$('pporte').textContent=document.querySelector('[name=porte]:checked').value;$('pin').textContent=ent?fd(ent):'Escolha o dia';$('pout').textContent=sai?fd(sai):'Escolha o dia';$('pex').textContent=ex.join(', ')||'Só a hospedagem';$('carimbo').classList.remove('v');$('rzap').hidden=true;$('rerro').textContent=''}
$('grade').onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset.d;if(!ent||sai||d<=ent){ent=d;sai=''}else sai=d;Object.assign(guarda,{ent,sai});salva();calen();passe();document.querySelector(`[data-d="${d}"]`)?.focus({preventScroll:true})};
$('mant').onclick=()=>{mes.setMonth(mes.getMonth()-1);calen()};$('mprox').onclick=()=>{mes.setMonth(mes.getMonth()+1);calen()};
$('fres').addEventListener('input',passe);
$('fres').onsubmit=e=>{e.preventDefault();passe();const f=!ent||!sai?['Escolha entrada e saída no calendário.',null]:!$('rpet').value.trim()?['Escreva o nome do pet.',$('rpet')]:!$('rtutor').value.trim()?['Escreva o seu nome.',$('rtutor')]:0;if(f){$('rerro').textContent=f[0];f[1]?.focus();return}
 const n=noites();$('carimbo').classList.add('v');$('rzap').hidden=false;$('rzap').href=zap(`Olá! Quero reservar o hotel My Pet Hero.\nPet: ${$('rpet').value.trim()} (${$('pporte').textContent})\nEntrada: ${deIso(ent).toLocaleDateString('pt-BR')}\nSaída: ${deIso(sai).toLocaleDateString('pt-BR')} (${n} ${n==1?'noite':'noites'})\nIncluir: ${$('pex').textContent}\nObservações: ${$('robs').value.trim()||'nenhuma'}\nTutor: ${$('rtutor').value.trim()}`);const r=$('carimbo').getBoundingClientRect();setTimeout(()=>solta('estrela',r.left+66,r.top+66,16,{c:['#fff','#1263d6'],v:7}),420)};

/* ====== Adoção ====== */
$('pets').innerHTML=PETS_.map((p,i)=>`<button type="button" class="pet1 pop" style="--f:${p[4]};--e:${i%4*.09}s" data-i="${i}"><span class="jan"><span class="cp2"><img src="assets/${p[0]}.webp" alt="" loading="lazy" width="460" height="460"></span></span><h3>${p[1]}</h3><span>${p[2]}, ${p[3]}</span></button>`).join('');
$('fil').onclick=e=>{const b=e.target.closest('button');if(!b)return;$$('#fil button').forEach(x=>x.setAttribute('aria-pressed',x==b));$$('.pet1').forEach((x,i)=>{x.hidden=b.dataset.t&&PETS_[i][0][0]!=b.dataset.t;if(!x.hidden&&!PARADO)x.animate([{transform:'scale(.6)',opacity:0},{transform:'none',opacity:1}],{duration:420,easing:'cubic-bezier(.3,1.7,.5,1)'})})};
$('pets').onclick=e=>{const b=e.target.closest('.pet1');if(!b)return;const p=PETS_[b.dataset.i];$('dgc').innerHTML=`<div class="ft" style="--f:${p[4]}"><img src="assets/${p[0]}.webp" alt="${p[1]}"></div><div class="tx"><h2 id="dnome" style="font-size:42px">${p[1]}</h2><p>${p[2]}, ${p[3]}. ${p[8]}</p>${[['Energia',p[5]],['Carinho',p[6]],['Calma',p[7]]].map(x=>`<div class="barra">${x[0]}<i style="--w:${x[1]}%"></i></div>`).join('')}<a class="b verm" href="#contato" data-ir="Adoção" data-msg="Quero conhecer ${p[1]}.">${ic('cor')}Quero conhecer</a></div>`;$('dlg').showModal();if(e.clientX)solta('cor',e.clientX,e.clientY,12,{v:7,s:28})};
$('fecha').onclick=()=>$('dlg').close();$('dlg').onclick=e=>{if(e.target==$('dlg'))$('dlg').close()};

/* ====== Doações: itens caem e enchem o pote ====== */
{const cv=$('pote'),c=cv.getContext('2d'),q=[0,0,0,0];let it=[],alt=new Float32Array(46),viva=false;
$('itens').innerHTML=DOA.map((d,i)=>`<button type="button" data-i="${i}">${d[0][0]=='#'?`<i class="ptd" style="color:${d[3]}">${ic(d[0].slice(1))}</i>`:`<img src="assets/${d[0]}.webp" alt="">`}<span>${d[1]}<small id="dq${i}">0</small></span></button>`).join('');
const faz=(p)=>{c.save();c.translate(p.x,p.y);c.rotate(p.r);c.fillStyle=p.c;if(p.f=='bola'){c.beginPath();c.arc(0,0,21,0,7);c.fill();c.fillStyle='#d08a4c';c.beginPath();c.arc(-6,-7,8,0,7);c.fill()}else if(p.f=='pilula'){c.beginPath();c.roundRect(-28,-13,56,26,13);c.fill();c.fillStyle='#fff';c.beginPath();c.roundRect(0,-13,28,26,[0,13,13,0]);c.fill()}else{c.scale(2.6,2.6);c.translate(-12,-12);c.fill(P[p.f])}c.restore()};
const quadro=()=>{c.clearRect(0,0,900,900);c.fillStyle='#075a22';c.beginPath();c.ellipse(450,800,400,46,0,0,7);c.fill();c.fillStyle='#0a3f93';c.beginPath();c.ellipse(450,520,345,86,0,0,7);c.fill();
 let mexe=false;c.save();c.beginPath();c.rect(0,0,900,520);c.ellipse(450,520,345,86,0,0,Math.PI);c.clip();for(const p of it){if(!p.ok){mexe=true;p.vy+=.9;p.y+=p.vy;p.x+=p.vx;p.r+=p.vr;const k=Math.max(0,Math.min(45,Math.floor((p.x-115)/14.900))),chao=560-alt[k]-Math.abs(p.x-450)*.05;if(p.y>chao){if(p.vy>7&&!p.b){p.b=1;p.vy*=-.32;p.y=chao}else{p.ok=1;p.y=chao;for(let j=-3;j<=3;j++)if(alt[k+j]!==undefined)alt[k+j]+=5.5-Math.abs(j)*1.2}}}faz(p)}c.restore();
 const g=c.createLinearGradient(0,520,0,810);g.addColorStop(0,'#2b8cf2');g.addColorStop(1,'#0a3f93');c.fillStyle=g;c.beginPath();c.moveTo(88,520);c.bezierCurveTo(100,700,60,770,60,790);c.bezierCurveTo(60,835,840,835,840,790);c.bezierCurveTo(840,770,800,700,812,520);c.ellipse(450,520,362,96,0,0,Math.PI);c.fill();
 c.strokeStyle='#7dbbff';c.lineWidth=16;c.beginPath();c.ellipse(450,520,354,92,0,0,Math.PI);c.stroke();c.fillStyle='#fff';c.save();c.translate(368,634);c.scale(6.8,6.8);c.fill(P.pata);c.restore();
 if(mexe)requestAnimationFrame(quadro);else viva=false};
const texto=()=>{const l=DOA.map((d,i)=>q[i]?`${q[i]} ${d[2]}`:'').filter(Boolean).join(', ');DOA.forEach((d,i)=>$('dq'+i).textContent=q[i]);$('dtx').textContent=l?`No pote: ${l}.`:'';$('dzap').href=zap(l?`Olá! Quero doar: ${l}. Como combinamos a entrega?`:'Olá! Quero fazer uma doação. Do que vocês mais precisam?')};
const cai=(i,n)=>{for(let k=0;k<n;k++)it.push({x:450+(Math.random()-.5)*420,y:-40-Math.random()*320,vx:(Math.random()-.5)*2,vy:0,r:Math.random()*6,vr:(Math.random()-.5)*.2,c:DOA[i][3],f:DOA[i][4]});if(it.length>230)it=it.slice(-230);if(PARADO)for(let k=0;k<120;k++)quadro();if(!viva){viva=true;requestAnimationFrame(quadro)}};
$('itens').onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.i;q[i]++;cai(i,9);texto()};$('dzero').onclick=()=>{it=[];alt.fill(0);q.fill(0);texto();quadro()};
texto();quadro();new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();cai(0,26)}},{threshold:.4}).observe(cv)}

/* ====== Carteirinha ====== */
{const f=()=>{$('cn').textContent=$('cnome').value||'Seu herói';$('cp').textContent=$('cpod').value};$('fcart').addEventListener('input',f);setTimeout(f);let u;$('cfoto').onchange=e=>{const a=e.target.files[0];if(!a)return;if(u)URL.revokeObjectURL(u);u=URL.createObjectURL(a);$('cimg').src=u};
const k=$('cart');k.parentNode.addEventListener('pointermove',e=>{const r=k.parentNode.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;if(PARADO)return;k.style.setProperty('--ry',(x-.5)*26+'deg');k.style.setProperty('--rx',(.5-y)*20+'deg');k.style.setProperty('--gx',x*100+'%');k.style.setProperty('--gy',y*100+'%')});k.parentNode.addEventListener('pointerleave',()=>{k.style.setProperty('--rx','0deg');k.style.setProperty('--ry','0deg')})}

/* ====== Contato ====== */
$('kserv').innerHTML=[...SERVICOS.map(s=>s[1]),'Hotel','Adoção','Doação','Outro assunto'].map(x=>`<option>${x}</option>`).join('');$('kdia').min=iso(hoje);
document.addEventListener('click',e=>{const a=e.target.closest('[data-ir]');if(!a)return;if($('dlg').open)$('dlg').close();$('kserv').value=a.dataset.ir;if(a.dataset.msg)$('kmsg').value=a.dataset.msg;$('kzap').hidden=true;guarda.kserv=$('kserv').value;salva()});
$('fcon').addEventListener('input',()=>{$('kzap').hidden=true;$('kerro').hidden=true});
$('fcon').onsubmit=e=>{e.preventDefault();const er=t=>{$('kerro').textContent=t;$('kerro').hidden=false};if(!$('knome').value.trim()){er('Escreva o seu nome.');$('knome').focus();return}const d=$('kdia').value;if(d&&d<iso(hoje)){er('Escolha um dia a partir de hoje.');$('kdia').focus();return}
 $('kzap').href=zap(`Olá! Sou ${$('knome').value.trim()}.\nAssunto: ${$('kserv').value}\nPet: ${$('kpet').value.trim()||'não informado'}\nMelhor dia: ${d?deIso(d).toLocaleDateString('pt-BR'):'a combinar'} (${$('kper').value.toLowerCase()})\n${$('kmsg').value.trim()}`);$('kzap').hidden=false;$('kzap').focus()};

/* ====== Rascunho: o que foi digitado volta se a página recarregar ====== */
const campos=$$('input[id],select[id],textarea[id]').filter(x=>x.type!='file'&&x.id!='hora');
campos.forEach(x=>{if(x.id in guarda){if(/radio|checkbox/.test(x.type))x.checked=guarda[x.id];else x.value=guarda[x.id]}});
document.addEventListener('change',e=>{if(!campos.includes(e.target))return;if(e.target.type=='radio')campos.filter(x=>x.type=='radio').forEach(x=>guarda[x.id]=x.checked);else guarda[e.target.id]=e.target.type=='checkbox'?e.target.checked:e.target.value;salva()});
calen();passe();olhaPop();
new IntersectionObserver(e=>document.querySelector('.voa').classList.toggle('fim',e[0].isIntersecting)).observe(document.querySelector('footer'));
