/* Conferência humana das respostas de um assistente digital. Dados fictícios.
   Respostas com erro = volume x taxa. A conferência corrige 90% dos erros das respostas conferidas. A base revisada reduz a taxa de erro à metade. */
(()=>{'use strict';
const $=s=>document.querySelector(s),cel=innerWidth<700,rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// assunto, respostas no mês, taxa de erro, minutos de conferência, impacto de um erro, risco maior
const A=[['Endereços e horários',400,.02,1,'baixo',0],['Documentos necessários',300,.06,2,'médio',0],['Prazos e regras',200,.1,4,'alto',1],['Situação individual',100,.2,8,'alto',1]];
const M=[['Direta',0],['Amostra',.2],['Integral',1]],EQ=[15,30,45],BS=[['Atual',1],['Revisada',.5]],CAP=.9;
let S={m:[0,0,0,0],e:30,b:0},tk=0,ANT=null;
function calc(s){const er=A.map(a=>Math.round(a[1]*a[2]*BS[s.b][1])),en=er.map((x,i)=>Math.round(x*(1-CAP*M[s.m[i]][1]))),h=A.map((a,i)=>a[1]*M[s.m[i]][1]*a[3]/60),sm=v=>v.reduce((a,b)=>a+b,0);
 return{er,en,h,E:sm(er),D:sm(en),G:en.reduce((a,x,i)=>a+(A[i][5]?x:0),0),G0:er.reduce((a,x,i)=>a+(A[i][5]?x:0),0),H:sm(h)}}
const n0=x=>Math.round(x).toLocaleString('pt-BR'),n1=x=>(Math.round(x*10)/10).toLocaleString('pt-BR');
const W=cel?600:900,H=cel?812:1010,x0=20,x1=W-20,RH=cel?160:200,MX=20;
function graf(k){const r=calc(S),a=ANT||r,fs=cel?22:24,mix=(p,q)=>p+(q-p)*k;let g=`<rect width="${W}" height="${H}" fill="#120d0a" fill-opacity=".78" rx="10"/>`;
 A.forEach((q,i)=>{const y=12+i*RH,er=mix(a.er[i],r.er[i]),en=mix(a.en[i],r.en[i]),d=cel?13:20,st=(x1-x0)/MX,nE=Math.round(r.er[i]),nD=Math.round(r.en[i]),vE=Math.round(er),vD=Math.round(en);
  g+=(i?`<path d="M${x0} ${y-3}H${x1}" stroke="#ffffff22"/>`:'')+`<text x="${x0}" y="${y+(cel?27:32)}" font-size="${fs}" font-weight="700" fill="#fff">${q[0]}</text><text x="${x1}" y="${y+(cel?27:32)}" text-anchor="end" font-size="${fs}" font-weight="700" fill="${['#FFB27E','#FFE0B0','#A9C8EC'][S.m[i]]}">${M[S.m[i]][0]}</text>`
  +`<text x="${x0}" y="${y+(cel?57:65)}" font-size="${fs-1}" fill="#F3E3D6">${q[1]} respostas${cel?'':' no mês'}, impacto ${q[4]}</text>`;
  for(let j=0;j<vE;j++){const on=j<vD;g+=`<circle cx="${x0+st*(j+.5)}" cy="${y+(cel?86:110)}" r="${d*.82}" fill="${on?'#FF7D3D':'#3f5f82'}" stroke="${on?'none':'#8FB4DD'}" stroke-width="2"/>`+(on?'':`<path d="M${x0+st*(j+.5)-d*.34} ${y+(cel?86:110)}l${d*.26} ${d*.27} ${d*.46}-${d*.54}" fill="none" stroke="#D9E8F8" stroke-width="2.4" stroke-linecap="round"/>`)}
  g+=`<text x="${x0}" y="${y+(cel?128:168)}" font-size="${fs-1}" fill="#F3E3D6">${nD} ${nD===1?'erro chega':'erros chegam'} ao cidadão, ${nE-nD} ${nE-nD===1?'corrigido':'corrigidos'}</text>`});
 const y=12+4*RH+8,bw=x1-x0,X=v=>x0+Math.min(v,50)/50*bw,h=mix(a.H,r.H),ov=r.H>S.e+.05;
 g+=`<path d="M${x0} ${y-10}H${x1}" stroke="#ffffff44"/><text x="${x0}" y="${y+24}" font-size="${fs}" font-weight="700" fill="#fff">Horas de conferência no mês</text><rect x="${x0}" y="${y+40}" width="${bw}" height="38" rx="7" fill="#ffffff16"/><rect x="${x0}" y="${y+40}" width="${Math.max(0,X(h)-x0)}" height="38" rx="7" fill="${ov?'#C2413A':'#5E8F54'}"/><text x="${x0+13}" y="${y+67}" font-size="${fs}" font-weight="700" fill="#fff">${n1(r.H)} h</text><path d="M${X(S.e)} ${y+32}V${y+86}" stroke="#FFD9A8" stroke-width="4"/><text x="${Math.min(X(S.e),x1)}" y="${y+112}" text-anchor="${S.e>=45?'end':'middle'}" font-size="${fs-1}" fill="#FFD9A8">Equipe disponível: ${S.e} h</text>`;
 $('#cf-s').innerHTML=g}
function texto(){const r=calc(S),ov=r.H>S.e+.05,D=n0(r.D),fal=A.map((a,i)=>i).filter(i=>A[i][5]&&S.m[i]<2),ind=S.m.every(x=>x===0);
 $('#cf-k').innerHTML=[['Erros que chegam ao cidadão',D+' de '+n0(r.E),'#B04A1C'],['Horas de conferência',n1(r.H)+' h','#35608F'],['Erros de alto impacto entregues',n0(r.G),'#8E3B50']].map(k=>`<div style="--c:${k[2]}"><span>${k[0]}</span><b>${k[1]}</b></div>`).join('');
 let t,p;
 if(ov){t='A conferência supera a equipe disponível';p=`Faltam ${n1(r.H-S.e)} horas no mês. Reduza a conferência nos assuntos de baixo impacto e mantenha a dos assuntos de alto impacto.`}
 else if(ind){t='Sem conferência, todos os erros chegam ao cidadão';p=`${n0(r.G)} deles estão nos assuntos de alto impacto. Escolha onde a conferência humana vem primeiro.`}
 else if(!fal.length){t='A conferência está onde o erro tem mais impacto';p=`Dos ${n0(r.G0)} erros de alto impacto, ${n0(r.G)} ainda ${Math.round(r.G)===1?'chega':'chegam'} ao cidadão. ${S.b?'A base revisada reduziu os erros na origem.':'A revisão da base de conteúdo reduz os erros na origem.'}`}
 else{t='Há assunto de alto impacto sem conferência integral';p=`${fal.map(i=>A[i][0]).join(' e ')}: ${n0(fal.reduce((a,i)=>a+r.en[i],0))} ${Math.round(fal.reduce((a,i)=>a+r.en[i],0))===1?'erro chega':'erros chegam'} ao cidadão. Sobram ${n1(S.e-r.H)} horas da equipe.`}
 $('#cf-x').innerHTML=`<small>Leitura do resultado</small><b>${t}</b><p>${p}</p>`;
 const B=(id,L,n)=>$(id).innerHTML=L.map((q,i)=>`<button type="button" data-i="${i}" aria-pressed="${i===n}">${q}</button>`).join('');B('#cf-e',EQ.map(e=>e+' horas'),EQ.indexOf(S.e));B('#cf-b',BS.map(b=>b[0]),S.b);
 $('#cf-l').innerHTML=A.map((q,i)=>`<li style="--c:${['#4F6E44','#9A6414','#B04A1C','#8E3B50'][i]}"><div><b>${q[0]}</b><span>${q[3]} ${q[3]===1?'minuto':'minutos'} por conferência</span></div><div class="cfo" role="group" aria-label="Conferência: ${q[0].toLowerCase()}">${M.map((m,j)=>`<button type="button" data-a="${i}" data-m="${j}" aria-pressed="${S.m[i]===j}">${m[0]}</button>`).join('')}</div></li>`).join('')+`<li class="rs"><span>Direta: sem conferência. Amostra: uma em cada cinco.</span><button type="button" data-z="1">Voltar ao início</button></li>`;
 $('#cf-s').setAttribute('aria-label',A.map((a,i)=>`${a[0]}: ${n0(r.en[i])} de ${n0(r.er[i])} erros chegam ao cidadão`).join('. ')+`. Conferência de ${n1(r.H)} horas, com ${S.e} disponíveis.`)}
function vai(an=1){texto();const v=++tk;if(rm||!an){graf(1);ANT=calc(S);return}const t0=performance.now();(function f(n){if(v!==tk)return;const k=Math.min(1,Math.max(0,(n-t0)/600)),e=1-(1-k)**3;graf(k<1?e:1);if(k<1)requestAnimationFrame(f);else ANT=calc(S)})(t0)}
$('#cf-s').setAttribute('viewBox',`0 0 ${W} ${H}`);vai(0);
const cl=(id,fn)=>$(id).addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const s=b.dataset.i!==undefined?`${id} [data-i="${b.dataset.i}"]`:b.dataset.z?`${id} [data-z]`:`${id} [data-a="${b.dataset.a}"][data-m="${b.dataset.m}"]`;fn(b);vai();const n=$(s);n&&n.focus({preventScroll:true})});
cl('#cf-e',b=>S.e=EQ[+b.dataset.i]);cl('#cf-b',b=>S.b=+b.dataset.i);cl('#cf-l',b=>{if(b.dataset.z)S={m:[0,0,0,0],e:30,b:0};else S.m[+b.dataset.a]=+b.dataset.m});
window.CONF={A,M,EQ,calc,poe:s=>{S={m:(s.m||[0,0,0,0]).slice(),e:s.e||30,b:s.b||0};ANT=null;vai(0)}};
})();
