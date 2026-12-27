(()=>{'use strict';
const M=MOTOR,D=M.D,nf=M.nf,$=s=>document.querySelector(s),rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const E=['nenhuma','uma','duas','três','quatro','cinco','seis','as sete'];
// 1. simulador
const cel=innerWidth<700,fs=cel?25:16,X=r=>76+r/110*596,Y=v=>392-v/620*362;
let g='<rect x="76" y="30" width="600" height="362" fill="#17110e" rx="6"/>';
for(let v=0;v<=600;v+=200)g+=`<path d="M76 ${Y(v)}H676" stroke="#ffffff16"/><text x="68" y="${Y(v)+6}" text-anchor="end" font-size="${cel?20:15}" fill="#D9C8BA">${v}</text>`;
for(let r=0;r<=100;r+=20)g+=`<text x="${X(r)}" y="${396+fs}" text-anchor="middle" font-size="${fs-1}" fill="#D9C8BA">${r}</text>`;
g+=`<text x="376" y="${cel?458:446}" text-anchor="middle" font-size="${fs}" font-weight="500" fill="#FBEEE5">${cel?'Risco (pontos)':'Risco: quanto o valor pode variar (pontos)'}</text><text transform="translate(${cel?20:18} 211) rotate(-90)" text-anchor="middle" font-size="${fs}" font-weight="500" fill="#FBEEE5">${cel?'Valor (pontos)':'Valor para as metas (pontos)'}</text><g id="pt"></g><g id="fx"></g>`;
$('#gr').innerHTML=g;
const amostra=M.todas().filter((p,i)=>i%3===0&&p.r<108),pts=amostra.map(p=>{const c=document.createElementNS('http://www.w3.org/2000/svg','circle');c.setAttribute('cx',X(p.r).toFixed(1));c.setAttribute('cy',Y(p.v).toFixed(1));c.setAttribute('r',1.8);$('#pt').append(c);return c});
const rot=(x,y,t,cor)=>{const f=cel?23:15,w=t.length*f*.6+24,px=Math.max(82,Math.min(670-w,x-w/2));return `<rect x="${px}" y="${y-f*1.25}" width="${w}" height="${f*1.85}" rx="9" fill="#120d0a" stroke="${cor}" stroke-width="1.6"/><text x="${px+w/2}" y="${y}" text-anchor="middle" font-size="${f}" font-weight="700" fill="#fff">${t}</text>`};
function sim(){const t=+$('#t').value,L=M.filtra({teto:t}),F=M.fronteira(L),C=F[F.length-1],B=M.porValor(t);
 $('#to').textContent=`R$ ${nf(t,0)} mi`;
 amostra.forEach((p,i)=>{const d=p.c<=t+1e-9;pts[i].setAttribute('fill',d?'#FFE3C4':'#8a7a6e');pts[i].setAttribute('opacity',d?.5:.12)});
 const d='M'+F.map(p=>X(p.r).toFixed(1)+' '+Y(p.v).toFixed(1)).join('L');
 $('#fx').innerHTML=`<path d="${d}" fill="none" stroke="#FF7D3D" stroke-width="12" opacity=".22" stroke-linejoin="round" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#FF7D3D" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>`+F.map(p=>`<circle cx="${X(p.r)}" cy="${Y(p.v)}" r="4" fill="#FFD9A0"/>`).join('')+
 `<path d="M${X(B.r)} ${Y(B.v)-11}l11 11l-11 11l-11 -11z" fill="#4CC9F0"/><circle cx="${X(C.r)}" cy="${Y(C.v)}" r="11" fill="none" stroke="#fff" stroke-width="3"/><circle cx="${X(C.r)}" cy="${Y(C.v)}" r="5" fill="#fff"/>`+rot(X(C.r),Y(C.v)-26,'Melhor conjunto','#FF7D3D')+(B.m===C.m?'':rot(X(B.r),Y(B.v)+(cel?46:38),'Lista das mais valiosas','#4CC9F0'));
 const f=(id,p)=>{$(`#${id}v`).textContent=nf(p.v);$(`#${id}r`).textContent=`pontos de valor · risco ${nf(p.r)}`};f('b',B);f('c',C);
 const dv=Math.round(C.v)-Math.round(B.v),dr=Math.round((1-C.r/B.r)*100),bin=x=>D.met.filter((m,k)=>x>>k&1).length,b=bin(B.f),c=bin(C.f);
 $('#ler').innerHTML=B.m===C.m?'Com este orçamento, as duas formas chegam ao mesmo conjunto. Mude o valor para ver a diferença.':`Com o mesmo teto, o melhor conjunto soma <b>${nf(dv)} ${dv===1?'ponto':'pontos'} a mais</b>, com risco ${dr===0?'<b>equivalente</b>':`<b>${nf(Math.abs(dr))}% ${dr>0?'menor':'maior'}</b>`}. ${b===c?`Os dois atendem ${E[c]} das sete metas com ligação forte.`:`Ele atende ${E[c]} das sete metas com ligação forte; a lista, ${E[b]}.`}`}
$('#t').addEventListener('input',sim);sim();
let tocou=false;['pointerdown','keydown'].forEach(e=>$('#t').addEventListener(e,()=>tocou=true));
function demo(){if(rm||tocou)return;const s=[260,220,180,220,260,300];let i=0;const h=setInterval(()=>{if(tocou||i>=s.length)return clearInterval(h);$('#t').value=s[i++];sim()},650)}
// 2. miniaturas
{const L=M.filtra({teto:D.teto}),F=M.fronteira(L),x=r=>14+r/112*176,y=v=>186-v/520*168;$('#mf').innerHTML=L.filter((p,i)=>i%5===0).map(p=>`<circle cx="${x(p.r).toFixed(1)}" cy="${y(p.v).toFixed(1)}" r="1.2" fill="#FFE3C4" opacity=".45"/>`).join('')+`<path d="M${F.map(p=>x(p.r).toFixed(1)+' '+y(p.v).toFixed(1)).join('L')}" fill="none" stroke="#FF7D3D" stroke-width="3" stroke-linejoin="round"/>`;
let s='<path d="M72 72L128 128M128 72L72 128" stroke="#C9A24D" stroke-width="2.5"/><rect x="68" y="68" width="64" height="64" rx="7" fill="none" stroke="#ffffff45"/><circle cx="100" cy="100" r="12" fill="#1d1511" stroke="#E5662C" stroke-width="3"/>';
for(let k=0;k<5;k++){const a=17+k*10,b=142+k*10;s+=`<rect x="68" y="${a-3}" width="64" height="6" rx="2" fill="#F3E6DB" opacity=".85"/><rect x="68" y="${b-3}" width="64" height="6" rx="2" fill="#E5662C"/><rect x="${13+k*10}" y="68" width="6" height="64" rx="2" fill="#8a6b57"/><rect x="${141+k*10}" y="68" width="6" height="64" rx="2" fill="#C9A24D" opacity=".7"/>`;
 for(let q=0;q<5;q++){if((k*3+q*2)%4===0)s+=`<circle cx="${16+q*10}" cy="${a}" r="3" fill="#FFB52E"/><circle cx="${144+((q+1)%5)*10}" cy="${a}" r="3" fill="#FFB52E"/>`;else if((k+q)%4===0)s+=`<circle cx="${16+q*10}" cy="${b}" r="2.600" fill="none" stroke="#FFD9A0" stroke-width="1.6"/><circle cx="${144+q*10}" cy="${b}" r="3" fill="#FFB52E"/>`}}$('#mx').innerHTML=s}
const IC={"lim": "<svg viewBox=\"0 0 34 34\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2.600\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 4v26M29 4v26\"/><path d=\"M11 17h12M14 13l-4 4 4 4M20 13l4 4-4 4\"/></svg>", "esc": "<svg viewBox=\"0 0 34 34\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2.600\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 28C8 14 16 8 30 6\"/><circle cx=\"11\" cy=\"24\" r=\"1.500\"/><circle cx=\"18\" cy=\"19\" r=\"1.500\"/><circle cx=\"25\" cy=\"15\" r=\"1.500\"/></svg>", "rev": "<svg viewBox=\"0 0 34 34\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2.600\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M28 13A12 12 0 0 0 7 11M6 4v8h8M6 21a12 12 0 0 0 21 2M28 30v-8h-8\"/></svg>", "des": "<svg viewBox=\"0 0 34 34\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2.600\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7 7l20 20M27 7L7 27\"/><circle cx=\"17\" cy=\"17\" r=\"4.500\"/></svg>"};
// 3. percurso
const EN=[
{n:'Limites e critérios',k:'lim',c:'#B04A1C',f:'luz',q:'Que limite governa o seu portfólio hoje?',v:['identificar os limites de orçamento, equipe, prazo e norma','calcular quanto valor cada limite retira do portfólio','definir critérios de valor comuns às áreas'],p:'Mapa de limites do portfólio, com critérios e pesos',m:'Análise de sensibilidade, a partir da programação linear de George Dantzig',e:'Gestão para resultados'},
{n:'Escolha',k:'esc',c:'#35608F',f:'onda',q:'Que conjunto de iniciativas cabe nesses limites?',v:['comparar conjuntos de iniciativas por valor e por risco','medir o preço de cada exigência do colegiado','registrar o motivo da escolha'],p:'Portfólio de referência, com o motivo registrado',m:'Fronteira eficiente, a partir de Harry Markowitz',e:'Gestão para resultados'},
{n:'Revisão',k:'rev',c:'#8E3B50',f:'comporta',q:'O que permanece quando o limite muda no meio do ano?',v:['recompor o portfólio diante de uma redução de limites','definir os sinais que acionam uma revisão','distinguir o que se mantém, o que se adia e o que se encerra'],p:'Regra de revisão do portfólio, com gatilhos e responsáveis',m:'Simulação de cenários e apoio de inteligência artificial, com verificação humana',e:'Gestão de crises'},
{n:'Desdobramento',k:'des',c:'#4F6E44',f:'curso',q:'Quem responde pelo que ficou, e quem precisa saber do que foi adiado?',v:['ligar cada iniciativa a metas, indicadores e responsáveis','identificar as áreas afetadas pela decisão','preparar a comunicação da escolha às equipes'],p:'Matriz X do portfólio e plano de comunicação da decisão',m:'Hoshin Kanri, de Yoji Akao, e Lean Change Management, de Jason Little',e:'Coordenação e colaboração em rede'}];
EN.forEach(e=>{new Image().src=`img/${e.f}.jpg`});
function enc(i,foco){const e=EN[i];$('#rota').innerHTML=EN.map((x,j)=>`<button role="tab" aria-selected="${j===i}" tabindex="${j===i?0:-1}" data-i="${j}" style="--c:${x.c}" aria-label="Sessão ${j+1}: ${x.n}"><i>${IC[x.k]}</i>${x.n}</button>`).join('');
 const d=$('#enc');d.style.setProperty('--c',e.c);d.innerHTML=`<div class="ft" style="background-image:url(img/${e.f}.jpg)"><div><small>SESSÃO ${i+1}</small><h3>${e.q}</h3></div></div><div class="tx"><h4>Ao término, os participantes serão capazes de:</h4><ul>${e.v.map(t=>`<li>${t}</li>`).join('')}</ul><h4>O que cada grupo constrói</h4><p class="pr">${e.p}</p><h4>Método</h4><p>${e.m}</p><h4>Competência da matriz da Enap</h4><p>${e.e}</p></div>`;if(foco)$(`#rota button[data-i="${i}"]`).focus()}
$('#rota').addEventListener('click',e=>{const b=e.target.closest('button');if(b)enc(+b.dataset.i)});
$('#rota').addEventListener('keydown',e=>{const i=+(e.target.dataset.i||0),k={ArrowRight:1,ArrowLeft:-1}[e.key];if(k){e.preventDefault();enc((i+k+4)%4,1)}});enc(0);
// 4. limites: o melhor conjunto dentro de quatro limites e o ganho de ampliar cada um
{const LM={"I1": {"eq": 46, "me": 24, "ob": 0}, "I2": {"eq": 36, "me": 12, "ob": 0}, "I3": {"eq": 20, "me": 15, "ob": 0}, "I4": {"eq": 34, "me": 18, "ob": 0}, "I5": {"eq": 24, "me": 30, "ob": 0}, "I6": {"eq": 16, "me": 12, "ob": 1}, "I7": {"eq": 18, "me": 10, "ob": 1}, "I8": {"eq": 58, "me": 16, "ob": 0}, "I9": {"eq": 26, "me": 9, "ob": 0}, "I10": {"eq": 14, "me": 10, "ob": 0}, "I11": {"eq": 8, "me": 6, "ob": 0}, "I12": {"eq": 22, "me": 12, "ob": 0}, "I13": {"eq": 30, "me": 20, "ob": 0}, "I14": {"eq": 28, "me": 20, "ob": 0}},q=D.ini.map(i=>LM[i.id].eq),h=D.ini.map(i=>LM[i.id].me),OB=D.ini.reduce((a,i,k)=>a|(LM[i.id].ob?1<<k:0),0);
const T=M.todas().map(t=>{let e=0,p=0;for(let k=0;k<M.n;k++)if(t.m>>k&1){e+=q[k];if(h[k]>p)p=h[k]}return{m:t.m,c:t.c,v:t.v,e,p}}).sort((a,b)=>b.v-a.v||a.c-b.c);
const best=(o,e,p,n)=>T.find(t=>t.c<=o+1e-9&&t.e<=e&&t.p<=p&&(!n||(t.m&OB)===OB));
const S={o:300,e:140,p:18,n:true},P0={...S};
const NM={o:'Orçamento',e:'Equipe',p:'Prazo'},UN={o:v=>`R$ ${nf(v)} mi`,e:v=>`${nf(v)} pessoas`,p:v=>`${nf(v)} meses`};
function lim(){const b=best(S.o,S.e,S.p,S.n);for(const k of 'oep')$(`#l${k}o`).textContent=UN[k](S[k]);$('#ln').setAttribute('aria-pressed',S.n);
 if(!b){$('#lv').textContent='0';$('#lc').innerHTML='';$('#lg').innerHTML='';$('#ll').innerHTML='<b>Nenhum conjunto cabe nestes limites.</b> Amplie um deles para continuar.';$('#lu').innerHTML='';return}
 $('#lv').textContent=nf(b.v);
 $('#lc').innerHTML=D.ini.map((i,k)=>`<span class="${b.m>>k&1?'in':''}${LM[i.id].ob?' ob':''}">${i.t}</span>`).join('');
 const us={o:[b.c,S.o],e:[b.e,S.e],p:[b.p,S.p]};
 $('#lu').innerHTML=Object.keys(us).map(k=>{const[a,t]=us[k],w=Math.min(100,a/t*100);return `<div><span>${NM[k]}<b>${nf(w)}%</b></span><i><u style="width:${w}%;background:${w>99?'#FF7D3D':'#8FB3B5'}"></u></i></div>`}).join('');
 const am={o:best(S.o*1.2,S.e,S.p,S.n),e:best(S.o,Math.floor(S.e*1.2),S.p,S.n),p:best(S.o,S.e,Math.floor(S.p*1.2),S.n)};
 const gv=Object.fromEntries(Object.keys(am).map(k=>[k,Math.round(am[k].v)-Math.round(b.v)])),mx=Math.max(...Object.values(gv)),top=Object.keys(gv).filter(k=>gv[k]===mx&&mx>0);
 $('#lg').innerHTML=Object.keys(gv).map(k=>`<div class="${top.includes(k)?'top':''}"><small>${NM[k]} 20% maior</small><b>${gv[k]>0?'+':''}${nf(gv[k])}</b><span>${gv[k]===1?'ponto':'pontos'}</span></div>`).join('');
 const j=top.map(k=>NM[k].toLowerCase());
 $('#ll').innerHTML=!mx?'<b>Nenhum dos três limites, sozinho, acrescenta valor.</b> Aqui, só uma mudança conjunta melhora o portfólio.':`<b>O limite que governa este portfólio é ${j[0]==='equipe'?'a equipe':'o '+j[0]}.</b> Com 20% a mais, o ganho é de ${nf(mx)} ${mx===1?'ponto':'pontos'}.${gv.o===0&&top[0]!=='o'?' O mesmo aumento no orçamento não acrescenta nenhum ponto.':''}`}
for(const k of 'oep')$(`#l${k}`).addEventListener('input',e=>{S[k]=+e.target.value;lim()});
$('#ln').onclick=()=>{S.n=!S.n;lim()};
const poe=n=>{Object.assign(S,n);for(const k of 'oep')$(`#l${k}`).value=S[k];lim()};
$('#lch').addEventListener('click',e=>{const b=e.target.closest('button');if(b)poe({...P0,...JSON.parse(b.dataset.v)})});lim()}
// 5. abertura: a fronteira do caso se desenha sobre a luz
{const F=M.fronteira(M.filtra({teto:D.teto})),mr=F[F.length-1].r,mv=F[F.length-1].v,P=F.map(p=>[60+p.r/mr*560,560-p.v/mv*400]);$('#hl').innerHTML=`<path class="ln" pathLength="1" d="M${P.map(p=>p.map(v=>v.toFixed(1)).join(' ')).join('L')}" fill="none" stroke="#FF7D3D" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>`+P.map((p,i)=>`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${i===P.length-1?11:5.5}" fill="#FFE6C4" ${i===P.length-1?'stroke="#FF7D3D" stroke-width="5"':''}/>`).join('')}
// 5. entrada das seções
const ob=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;ob.unobserve(e.target);e.target.classList.add('on');if(e.target.classList.contains('sim'))demo()}),{threshold:.15});
document.querySelectorAll('.cont>div,.enc,.lims,.sim,.porta,.regras div,.passos div,.quem figure').forEach(e=>{e.classList.add('sobe');ob.observe(e)});
})();
