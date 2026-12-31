/* Fluxo de um processo em cinco etapas: capacidade, etapa que limita o ritmo e prazo médio. Dados fictícios.
   Conclusões por mês = menor capacidade entre as etapas. Prazo médio = solicitações em andamento / conclusões (lei de Little). Mês de 20 dias úteis. */
(()=>{'use strict';
const $=s=>document.querySelector(s),cel=innerWidth<700,rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// etapa, dias de trabalho por solicitação, pessoas na situação inicial, refaz o trabalho quando há devolução
const E=[['Triagem',1,1,1],['Análise técnica',6,4,1],['Parecer jurídico',3,2,0],['Aprovação',1,1,0],['Formalização',2,2,0]],TOT=10;
const DV=[[.3,'30%'],[.2,'20%'],[.1,'10%'],[0,'Nenhuma']],WP=[60,40,20];
const B={p:E.map(e=>e[2]),d:.3,w:60};let S={p:B.p.slice(),d:B.d,w:B.w},tk=0,ANT=null;
function calc(s){const f=E.map(e=>e[3]?1/(1-s.d):1),c=E.map((e,i)=>s.p[i]*20/(e[1]*f[i])),T0=E.reduce((a,e,i)=>a+e[1]*f[i],0),rb=Math.min(...c),th=Math.min(rb,s.w/T0*20),g=c.map((x,i)=>x<rb+1e-9?i:-1).filter(i=>i>=0);
 const n=E.map((e,i)=>Math.round(th*e[1]*f[i]/20));n[g[0]]+=s.w-n.reduce((a,b)=>a+b,0);return{c,th,ct:s.w/th*20,g,n,T0}}
const n1=x=>(Math.round(x*10)/10).toLocaleString('pt-BR'),n0=x=>Math.round(x).toLocaleString('pt-BR'),b0=calc(B),nome=g=>g.map(i=>E[i][0].toLowerCase()).join(' e ');
const W=cel?600:900,H=cel?800:850,x0=18,x1=W-18,y0=cel?16:14,RH=(H-y0-(cel?84:80))/5,MX=30,X=v=>x0+Math.min(v,MX)/MX*(x1-x0);
function graf(k){const r=calc(S),a=ANT||r,fs=cel?22:23,th=a.th+(r.th-a.th)*k,yb=y0+RH*5;let g=`<rect x="0" y="0" width="${W}" height="${yb+4}" fill="#120d0a" fill-opacity=".74" rx="10"/>`;
 E.forEach((e,i)=>{const y=y0+i*RH,lim=r.g.includes(i),c=a.c[i]+(r.c[i]-a.c[i])*k,co=lim?'#E5662C':'#5C86B5',hb=cel?36:34,yb1=y+(cel?36:34);
  g+=(i?`<path d="M${x0} ${y-2}H${x1}" stroke="#ffffff22"/>`:'')+`<text x="${x0}" y="${y+24}" font-size="${fs}" font-weight="700" fill="#fff">${e[0]}<tspan font-weight="400" fill="#F3E3D6"> · ${S.p[i]} ${S.p[i]===1?'pessoa':'pessoas'}</tspan></text>`+(lim?`<text x="${x1}" y="${y+24}" text-anchor="end" font-size="${fs-1}" font-weight="700" fill="#FFB27E">Limita o ritmo</text>`:'')
  +`<rect x="${x0}" y="${yb1}" width="${x1-x0}" height="${hb}" rx="6" fill="#ffffff14"/><rect x="${x0}" y="${yb1}" width="${X(c)-x0}" height="${hb}" rx="6" fill="${co}"/><text x="${x0+12}" y="${yb1+hb*.7}" font-size="${fs}" font-weight="700" fill="#fff">${n1(r.c[i])}${c<MX*.22?'':' por mês'}</text>`;
  const pr=30,d=cel?8.6:11,st=(x1-x0)/pr,nn=Math.round(a.n[i]+(r.n[i]-a.n[i])*k);for(let j=0;j<nn;j++)g+=`<circle cx="${x0+st*(j%pr+.5)}" cy="${yb1+hb+(cel?17:17)+Math.floor(j/pr)*(cel?21:22)}" r="${d*.72}" fill="${lim?'#FFB27E':'#BFD3EA'}"/>`;
  g+=`<path d="M${X(th)} ${yb1-3}V${y+RH-8}" stroke="#FFD9A8" stroke-width="3" stroke-dasharray="3 8" stroke-linecap="round"/>`});
 g+=`<text x="${cel?W/2:x0}" y="${yb+(cel?36:36)}" ${cel?'text-anchor="middle"':''} font-size="${fs}" font-weight="600" fill="#fff">Barra: capacidade da etapa, em solicitações por mês</text><text x="${cel?W/2:x0}" y="${yb+(cel?66:66)}" ${cel?'text-anchor="middle"':''} font-size="${fs}" fill="#F3E3D6">Ponto: uma solicitação. Linha: conclusões por mês</text>`;$('#pr-s').innerHTML=g;return r}
function texto(){const r=calc(S),liv=TOT-S.p.reduce((a,b)=>a+b,0),ct=Math.round(r.ct),c0=Math.round(b0.ct),igual=S.d===B.d&&S.w===B.w&&S.p.join()===B.p.join(),l=nome(r.g),art=r.g.length>1?'As etapas':'A etapa',v=r.g.length>1?'limitam':'limita';
 $('#pr-k').innerHTML=[['Prazo médio, em dias úteis',n0(r.ct),'#B04A1C'],['Conclusões por mês',n1(r.th),'#4F6E44'],['Em relação ao início',ct===c0?'0%':`${ct<c0?'−':'+'} ${Math.abs(Math.round((r.ct/b0.ct-1)*100))}%`,'#35608F']].map(k=>`<div style="--c:${k[2]}"><span>${k[0]}</span><b>${k[1]}</b></div>`).join('');
 let t,p;const up=r.th>b0.th+.05,dn=r.th<b0.th-.05,fl=`${art} de ${l} ${v} o ritmo.`;
 if(igual){t='A análise técnica define o ritmo';p='Acrescentar pessoas em outra etapa não aumenta as conclusões. Reduza as devoluções ou o número de solicitações em andamento e compare.'}
 else if(ct<c0){t=`O prazo passa de ${c0} para ${ct} dias úteis`;p=(up?`As conclusões sobem de ${n1(b0.th)} para ${n1(r.th)} por mês. `:dn?`As conclusões ficam em ${n1(r.th)} por mês, abaixo do início. `:'As conclusões por mês não mudam. ')+(S.w<B.w?'Com menos solicitações abertas ao mesmo tempo, cada uma espera menos. ':'')+fl}
 else if(ct===c0){t='A mudança não altera o prazo';p=`${fl} Atue ${r.g.length>1?'nessas etapas':'nessa etapa'} e compare.`}
 else{t=`O prazo aumenta para ${ct} dias úteis`;p=`${fl} A capacidade ficou em ${n1(r.th)} solicitações por mês.`}
 if(liv)p+=` Há ${liv} ${liv===1?'pessoa disponível':'pessoas disponíveis'} para outra etapa.`;
 $('#pr-x').innerHTML=`<small>Leitura do resultado</small><b>${t}</b><p>${p}</p>`;
 $('#pr-d').innerHTML=DV.map((q,i)=>`<button type="button" data-i="${i}" aria-pressed="${q[0]===S.d}">${q[1]}</button>`).join('');
 $('#pr-w').innerHTML=WP.map((q,i)=>`<button type="button" data-i="${i}" aria-pressed="${q===S.w}">${q}</button>`).join('');
 $('#pr-l').innerHTML=E.map((e,i)=>`<li style="--c:${r.g.includes(i)?'#B04A1C':'#35608F'}"><i>${S.p[i]}</i><div><b>${e[0]}</b><span>${e[1]} ${e[1]===1?'dia':'dias'} de trabalho por solicitação</span></div><button type="button" data-j="${i}" data-d="-1" ${S.p[i]>1?'':'disabled'} aria-label="Retirar uma pessoa de ${e[0]}"><svg viewBox="0 0 24 24"><path d="M6 12h12"/></svg></button><button type="button" data-j="${i}" data-d="1" ${liv?'':'disabled'} aria-label="Acrescentar uma pessoa a ${e[0]}"><svg viewBox="0 0 24 24"><path d="M6 12h12M12 6v12"/></svg></button></li>`).join('')
  +`<li class="rs"><span>${liv?`Pessoas disponíveis: ${liv}`:'Dez pessoas distribuídas. Retire uma para mover.'}</span><button type="button" data-z="1">Voltar ao início</button></li>`}
function vai(an=1){texto();const v=++tk;if(rm||!an){graf(1);ANT=calc(S);return}const t0=performance.now();(function f(n){if(v!==tk)return;const k=Math.min(1,Math.max(0,(n-t0)/600)),e=1-(1-k)**3;graf(k<1?e:1);if(k<1)requestAnimationFrame(f);else ANT=calc(S)})(t0)}
$('#pr-s').setAttribute('viewBox',`0 0 ${W} ${H}`);vai(0);
const cl=(id,fn)=>$(id).addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;fn(b);vai();const s=b.dataset.i!==undefined?`${id} [data-i="${b.dataset.i}"]`:b.dataset.z?`${id} [data-z]`:`${id} [data-j="${b.dataset.j}"][data-d="${b.dataset.d}"]:not(:disabled)`,n=$(s)||$(`${id} [data-j="${b.dataset.j}"]:not(:disabled)`);n&&n.focus({preventScroll:true})});
cl('#pr-d',b=>S.d=DV[+b.dataset.i][0]);cl('#pr-w',b=>S.w=WP[+b.dataset.i]);cl('#pr-l',b=>{if(b.dataset.z)S={p:B.p.slice(),d:B.d,w:B.w};else S.p[+b.dataset.j]+=+b.dataset.d});
window.PROCESSO={E,B,DV,WP,calc,poe:s=>{S={p:(s.p||B.p).slice(),d:s.d??B.d,w:s.w??B.w};ANT=null;vai(0)}};
})();
