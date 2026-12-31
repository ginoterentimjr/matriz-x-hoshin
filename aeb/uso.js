/* Uso efetivo de licenças de IA. Oitenta licenças fictícias. Cada pessoa tem de zero a três obstáculos: tarefa, regras, apoio de colegas ou orientação da liderança. Oito não têm tarefa compatível (N) e ficam no acesso.
   Nível = 3 menos os obstáculos restantes: 0 sem acesso, 1 acesso no mês, 2 uso semanal, 3 uso semanal com conferência. O nível muda um degrau por mês.
   A primeira ação começa no mês 1, a segunda no 4, a terceira no 7 e a quarta no 10. */
(()=>{'use strict';
const $=s=>document.querySelector(s),cel=innerWidth<700,rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const P=[];const ad=(o,n)=>{for(let i=0;i<n;i++)P.push(o)};
[['',12],['T',7],['R',6],['A',4],['L',1],['N',2],['TR',8],['TA',6],['RA',4],['TL',2],['RL',1],['TN',3],['TRA',9],['TRL',6],['TAL',4],['RAL',2],['TRN',3]].forEach(q=>ad(...q));
const N=P.length,OR=[...P.keys()].sort((a,b)=>(a*37%N)-(b*37%N));
const DEF=[['Acesso no mês','a',1,'um acesso no mês'],['Uso semanal','b',2,'uso toda semana'],['Uso com conferência','c',3,'uso semanal com conferência humana registrada']];
const AC=[['T','Formação com tarefas da área','Cada equipe pratica com o próprio trabalho.'],['R','Guia de dados e conferência','Define o que pode entrar na ferramenta e quem confere.'],['A','Multiplicadores por área','Um colega apoia as dúvidas do dia a dia.'],['L','Rotina com as lideranças','O uso entra na conversa mensal da equipe.']];
const MES=[3,6,12],META=60,COR=['#5b4e45','#7FA6D6','#FFD27A','#FF7D3D'],NV=['Sem acesso no mês','Acesso no mês','Uso semanal','Uso com conferência'];
let S={d:0,m:12,o:[]},tk=0,ANT=null;
function serie(o){let lv=P.map(()=>0);const R=[lv];for(let t=1;t<=12;t++){lv=P.map((p,i)=>{if(t===1)return 1;const f=[...p].filter(q=>{const k=o.indexOf(q);return k<0||t<=1+3*k}).length,a=Math.min(3-f,p.includes('N')?1:3);return R[t-1][i]+Math.sign(a-R[t-1][i])});R.push(lv)}return R}
const pc=n=>Math.round(n/N*100),conta=(lv,d)=>lv.filter(v=>v>=DEF[d][2]).length;
function calc(s){const R=serie(s.o);return{R,n:DEF.map((_,d)=>conta(R[s.m],d)),lv:[0,1,2,3].map(v=>R[s.m].filter(x=>x===v).length)}}
const W=cel?600:900,H=cel?1030:920,gx=cel?30:20,gy=cel?26:28,ps=54,co=cel?10:16,rd=20;
const cx=76,cy=cel?582:474,cw=cel?500:796,ch=cel?300:350,X=t=>cx+t/12*cw,Y=v=>cy+ch-v/100*ch,fs=22;
function graf(k){const c=calc(S),a=ANT||c;let g=`<rect width="${W}" height="${H}" fill="#120d0a" fill-opacity=".78" rx="10"/>`;
 OR.forEach((i,j)=>{const v=c.R[S.m][i],on=v>=DEF[S.d][2],x=gx+rd+(j%co)*ps,y=gy+rd+Math.floor(j/co)*ps;g+=`<circle cx="${x}" cy="${y}" r="${rd-3}" fill="${v?COR[v]:'none'}" stroke="${on?'#fff':v?'none':'#8d7d71'}" stroke-width="${on?3:1.6}"/>`});
 const ly=gy+N/co*ps+(cel?30:26),LX=cel?[0,276,0,276]:[0,400,0,400];[0,1,2,3].forEach(v=>{const x=gx+LX[v],y=ly+Math.floor(v/2)*(cel?38:34)+4;g+=`<circle cx="${x+11}" cy="${y}" r="9" fill="${v?COR[v]:'none'}" stroke="${v?'none':'#8d7d71'}" stroke-width="1.6"/><text x="${x+28}" y="${y+6}" font-size="20" fill="#F3E3D6">${NV[v]}: ${c.lv[v]}</text>`});
 if(!cel)g+=`<text x="${gx}" y="${ly+86}" font-size="20" fill="#D9C8BA">Cada círculo é uma licença, no mês ${S.m}. O contorno branco indica uso efetivo.</text>`;
 for(let v=0;v<=100;v+=20)g+=`<path d="M${cx} ${Y(v)}H${cx+cw}" stroke="#ffffff1c"/><text x="${cx-9}" y="${Y(v)+6}" text-anchor="end" font-size="${fs-1}" fill="#D9C8BA">${v}</text>`;
 [0,3,6,9,12].forEach(t=>g+=`<text x="${X(t)}" y="${cy+ch+fs+9}" text-anchor="middle" font-size="${fs-1}" fill="#D9C8BA">${t}</text>`);
 g+=`<text x="${cx+cw/2}" y="${cy+ch+66}" text-anchor="middle" font-size="${fs}" fill="#FBEEE5">Meses desde a contratação</text><text transform="translate(${cx-56} ${cy+ch/2}) rotate(-90)" text-anchor="middle" font-size="${fs}" fill="#FBEEE5">Licenças em uso (%)</text>`;
 g+=`<path d="M${cx} ${Y(META)}H${cx+cw}" stroke="#9BD08A" stroke-width="2.4" stroke-dasharray="8 6"/><text x="${cx+cw}" y="${Y(META)-8}" text-anchor="end" font-size="${fs}" font-weight="700" fill="#B9E3AB">Meta: ${META}%</text><path d="M${X(S.m)} ${cy}V${cy+ch}" stroke="#ffffff55" stroke-dasharray="3 5"/>`;
 [0,1,2].filter(d=>d!==S.d).concat(S.d).forEach(d=>{const on=d===S.d,L=c.R.map((lv,t)=>{const o=a.R[t],y0=conta(o,d)/N*100,y1=conta(lv,d)/N*100;return[X(t),Y(y0+(y1-y0)*k)]});g+=`<polyline points="${L.map(q=>q[0].toFixed(1)+','+q[1].toFixed(1)).join(' ')}" fill="none" stroke="${COR[d+1]}" stroke-width="${on?5:2}" opacity="${on?1:.55}" stroke-linejoin="round"/>`+(on?`<circle cx="${L[S.m][0]}" cy="${L[S.m][1]}" r="8" fill="#fff" stroke="${COR[d+1]}" stroke-width="4"/>`:'')});
 if(cel)[0,1].forEach(i=>g+=`<text x="${gx}" y="${cy+ch+104+i*30}" font-size="20" fill="#D9C8BA">${[`Cada círculo é uma licença, no mês ${S.m}.`,'O contorno branco indica uso efetivo.'][i]}</text>`);
 $('#us-s').innerHTML=g}
const lista=a=>a.length>1?a.slice(0,-1).join(', ')+' e '+a[a.length-1]:a[0];
function texto(){const c=calc(S),p=c.n.map(pc),v=p[S.d],df=v-META;
 $('#us-k').innerHTML=[['Uso efetivo no mês '+S.m,v+'%','#B04A1C'],['Licenças contadas',c.n[S.d]+' de '+N,'#35608F'],['Pontos em relação à meta',df===0?'Na meta':Math.abs(df)+(df>0?' acima':' abaixo'),'#4F6E44']].map(k=>`<div style="--c:${k[2]}"><span>${k[0]}</span><b>${k[1]}</b></div>`).join('');
 const rest={T:0,R:0,A:0,L:0};P.forEach(q=>[...q].forEach(z=>{if(z!=='N'&&!S.o.includes(z))rest[z]++}));const pr=Object.keys(rest).filter(z=>!S.o.includes(z)).sort((a,b)=>rest[b]-rest[a])[0];
 let t,x;const R0=`No mesmo mês, o resultado é de ${p[0]}% com acesso, ${p[1]}% com uso semanal e ${p[2]}% com conferência.`;
 if(df>=0&&S.d<2&&p[2]<META){t='A meta parece atendida, conforme a definição';x=`${R0} A ficha do indicador precisa dizer o que conta como uso efetivo.`}
 else if(df>=0){t='A meta é atendida';x=S.o.length===4&&S.m===12?`${R0} Oito pessoas não têm tarefa compatível com a ferramenta. Convém redistribuir essas licenças.`:`${R0} Registre a definição e acompanhe a continuidade do uso.`}
 else{t=S.o.length?'O uso avança, e a meta ainda não foi atingida':'Sem apoio, o uso inicial diminui';x=`${R0} ${pr?`O obstáculo mais frequente agora é ${({T:'saber em que tarefa usar',R:'conhecer as regras de dados e de conferência',A:'ter um colega que apoie',L:'receber orientação da liderança'})[pr]}, para ${rest[pr]} pessoas.`:'As últimas ações começaram há pouco, e o efeito aparece nos meses seguintes.'}`}
 $('#us-x').innerHTML=`<small>Leitura do indicador</small><b>${t}</b><p>${x}</p>`;
 const B=(id,A,n)=>$(id).innerHTML=A.map((q,i)=>`<button type="button" data-i="${i}" aria-pressed="${i===n}">${q}</button>`).join('');B('#us-d',DEF.map(d=>d[0]),S.d);B('#us-w',MES.map(m=>'Mês '+m),MES.indexOf(S.m));
 $('#us-l').innerHTML=AC.map((q,j)=>{const k=S.o.indexOf(q[0]);return`<li style="--c:${['#9A6414','#35608F','#4F6E44','#8E3B50'][j]}" class="${k<0?'fora':''}"><i>${k<0?'':k+1}</i><div><b>${q[1]}</b><span>${k<0?q[2]:'Começa no mês '+(1+3*k)+'. '+q[2]}</span></div><button type="button" data-a="${q[0]}" aria-pressed="${k>=0}" aria-label="${k<0?'Incluir':'Retirar'} ${q[1].toLowerCase()}"><svg viewBox="0 0 24 24"><path d="${k<0?'M6 12h12M12 6v12':'M6 12h12'}"/></svg></button></li>`}).join('')+`<li class="rs"><span>Uma ação começa a cada três meses, na ordem escolhida</span><button type="button" data-z="1">Voltar ao início</button></li>`;
 $('#us-s').setAttribute('aria-label',`Licenças em uso efetivo no mês ${S.m}: ${p[0]}% com acesso no mês, ${p[1]}% com uso semanal e ${p[2]}% com conferência. Meta de ${META}%.`)}
function vai(an=1){texto();const v=++tk;if(rm||!an){graf(1);ANT=calc(S);return}const t0=performance.now();(function f(n){if(v!==tk)return;const k=Math.min(1,Math.max(0,(n-t0)/600)),e=1-(1-k)**3;graf(k<1?e:1);if(k<1)requestAnimationFrame(f);else ANT=calc(S)})(t0)}
$('#us-s').setAttribute('viewBox',`0 0 ${W} ${H}`);vai(0);
const cl=(id,fn)=>$(id).addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const s=b.dataset.i!==undefined?`${id} [data-i="${b.dataset.i}"]`:b.dataset.z?`${id} [data-z]`:`${id} [data-a="${b.dataset.a}"]`;fn(b);vai();const n=$(s);n&&n.focus({preventScroll:true})});
cl('#us-d',b=>S.d=+b.dataset.i);cl('#us-w',b=>S.m=MES[+b.dataset.i]);cl('#us-l',b=>{if(b.dataset.z)S={d:0,m:12,o:[]};else{const a=b.dataset.a;S.o=S.o.includes(a)?S.o.filter(q=>q!==a):[...S.o,a]}});
window.USO={P,AC,DEF,META,N,calc,serie,conta,poe:s=>{S={d:s.d||0,m:s.m||12,o:s.o||[]};ANT=null;vai(0)}};
})();
