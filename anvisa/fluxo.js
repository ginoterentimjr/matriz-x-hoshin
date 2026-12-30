/* Fluxo de projetos: a mesma equipe, os mesmos oito projetos e um limite de projetos simultâneos. Dados fictícios.
   Cada projeto tem trabalho da equipe (meses) e uma espera externa, depois de 60% do trabalho. A capacidade é dividida entre os projetos que precisam da equipe. */
(()=>{'use strict';
const $=s=>document.querySelector(s),d1=x=>x.toFixed(1).replace('.',','),ms=x=>`${d1(x)} ${Math.round(x*10)/10<2?'mês':'meses'}`;
const P=[['Assistente de respostas ao público','Assistente de respostas',1.2,.6],['Painel de prazos','Painel de prazos',.8,.4],['Renovação eletrônica de licenças','Renovação eletrônica',1.6,1.2],['Guia para equipes locais','Guia para equipes',.6,.4],['Triagem de pedidos com IA','Triagem com IA',1.8,1],['Padrão internacional de códigos','Padrão de códigos',1.4,1.6],['Formação das lideranças','Formação',.8,.4],['Integração de bases de dados','Integração de bases',2,1]];
const QS=[[0,'Sem perda'],[.03,'3% por projeto'],[.05,'5% por projeto']],MAX=16;
function sim(L,q){const dt=1/120,S=P.map(()=>({w:0,e:0,i:null,f:null,s:[]}));let t=0;
 while(S.some(s=>s.f===null)&&t<60){let a=S.filter(s=>s.i!==null&&s.f===null).length;for(const s of S){if(a>=L)break;if(s.i===null){s.i=t;a++}}
  const A=P.map((_,k)=>k).filter(k=>S[k].i!==null&&S[k].f===null),W=A.filter(k=>!(S[k].w>=P[k][2]*.6-1e-9&&S[k].e<P[k][3]-1e-9)),cap=W.length?Math.max(.3,1-q*(A.length-1)):0;
  for(const k of A)if(W.includes(k)){const m=S[k].w<P[k][2]*.6-1e-9?P[k][2]*.6:P[k][2];S[k].w=Math.min(m,S[k].w+cap*dt/W.length)}else{if(!S[k].s.length)S[k].s=[t,t];S[k].e+=dt;S[k].s[1]=t+dt}
  t+=dt;for(const k of A)if(S[k].w>=P[k][2]-1e-9)S[k].f=t}
 const f=S.map(s=>s.f);return{S,L,q,pri:Math.min(...f),m6:f.filter(x=>x<=6+1e-9).length,med:f.reduce((a,b)=>a+b)/8,dur:S.reduce((a,s)=>a+s.f-s.i,0)/8,fim:Math.max(...f)}}
const C={},de=(L,q)=>C[L+'|'+q]=C[L+'|'+q]||sim(L,q);
let L=8,q=0;
const NN=['','um projeto','dois projetos','três projetos','quatro projetos','cinco projetos','seis projetos','sete projetos','oito projetos'];
function des(){const r=de(L,q),pc=x=>`${(x/MAX*100).toFixed(2)}%`,T=[1,2,3,4,5,6,7,8].map(l=>de(l,q)),mx=Math.max(...T.map(x=>x.med)),mn=Math.min(...T.map(x=>x.med)),m=T.findIndex(x=>x.med===mn)+1;
 $('#fl-o').textContent=NN[L].replace(' projetos','').replace(' projeto','');$('#fl-l').value=L;
 $('#fl-q').innerHTML=QS.map((x,i)=>`<button type="button" data-i="${i}" aria-pressed="${x[0]===q}">${x[1]}</button>`).join('');
 $('#fl-g').innerHTML=`<div class="fle" aria-hidden="true">${[0,2,4,6,8,10,12,14,16].map(x=>`<i style="left:${pc(x)}">${x}</i>`).join('')}</div>`+P.map((p,k)=>{const s=r.S[k],w=s.f-s.i;return `<div class="flp"><b><span class="lg">${p[0]}</span><span class="ct" aria-hidden="true">${p[1]}</span></b><div class="flt"><u class="${s.f<=6?'ok':''}" style="left:${pc(s.i)};width:${pc(w)}">${s.s.length?`<s style="left:${((s.s[0]-s.i)/w*100).toFixed(2)}%;width:${((s.s[1]-s.s[0])/w*100).toFixed(2)}%"></s>`:''}<em>${d1(s.f)}</em></u></div></div>`}).join('');
 $('#fl-k').innerHTML=[['Primeira entrega',ms(r.pri),'#4F6E44'],['Prontos em seis meses',`${r.m6} de 8`,'#35608F'],['Tempo médio de cada projeto',ms(r.dur),'#7A4E6D'],['Conclusão dos oito',ms(r.fim),'#B04A1C']].map(x=>`<div style="--c:${x[2]}"><span>${x[0]}</span><b>${x[1]}</b></div>`).join('');
 $('#fl-c').innerHTML=T.map((x,i)=>`<button type="button" data-l="${i+1}" aria-pressed="${i+1===L}" aria-label="Limite de ${NN[i+1]}: entrega média em ${ms(x.med)}"><u style="height:${(x.med/mx*132).toFixed(0)}px"></u><b>${d1(x.med)}</b><i>${i+1}</i></button>`).join('');
 const t=de(3,q),dif=r.med-mn;
 $('#fl-x').innerHTML=`<small>Limite: ${NN[L]} ao mesmo tempo</small><b>${L===m?'Esta é a menor data média de entrega':`A entrega média ocorre ${ms(dif)} depois da menor`}</b><p>${L===1?'Com um projeto por vez, a equipe fica sem trabalho durante as esperas externas, e o conjunto termina mais tarde.':L===m?`O limite de ${NN[m]} mantém a equipe ocupada durante as esperas e reduz o trabalho parado.`:L===8?`Com os oito em andamento, a primeira entrega ocorre em ${ms(r.pri)}. Com limite de três, em ${ms(t.pri)}.${r.fim<t.fim-.5?' O conjunto termina antes, mas cada projeto demora mais.':''}`:`Cada projeto permanece em andamento por ${ms(r.dur)}, em média. A menor data média ocorre com o limite de ${NN[m]}.`}</p><p><strong>Pergunta para a equipe.</strong> Que projeto em andamento pode ser concluído antes do início do próximo?</p>`}
$('#fl-l').addEventListener('input',e=>{L=+e.target.value;des()});
$('#fl-q').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;q=QS[+b.dataset.i][0];des();$(`#fl-q button[data-i="${b.dataset.i}"]`).focus({preventScroll:true})});
$('#fl-c').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;L=+b.dataset.l;des();$(`#fl-c button[data-l="${L}"]`).focus({preventScroll:true})});
des();window.FLUXO={P,sim,de,poe:(l,z)=>{L=l;q=z;des()}};
})();
