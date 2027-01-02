/* Cenários: duas incertezas formam quatro cenários; a página mostra que objetivos continuam relevantes em todos. Dados fictícios. */
(()=>{'use strict';
const $=s=>document.querySelector(s);
const U=[['Uso de IA na profissão','Uso gradual','Uso acelerado'],['Atividade da construção','Construção estável','Construção em alta'],['Eventos climáticos extremos','Clima mais estável','Clima mais extremo'],['Participação dos profissionais','Participação estável','Participação ampliada']];
// relevância de base (1 a 5) e efeito de cada polo, na ordem das incertezas
const O=[['Orientar o uso responsável de IA',4,[[0,1],[0,1],[0,0],[0,0]],'dúvidas registradas no atendimento'],
['Apoiar cidades na adaptação climática',3,[[0,0],[0,1],[1,2],[0,1]],'pedidos de apoio de municípios'],
['Simplificar o registro profissional',3,[[0,1],[1,2],[0,0],[0,1]],'pedidos de registro em análise'],
['Ampliar a presença nas regiões',3,[[0,0],[0,1],[0,1],[1,2]],'atendimentos nas regionais'],
['Fiscalizar com dados e orientação',4,[[0,1],[0,0],[0,1],[0,0]],'processos concluídos no prazo'],
['Preparar equipes e lideranças',4,[[0,0],[0,0],[0,0],[0,1]],'participação nas formações'],
['Ampliar estudos com universidades',3,[[0,0],[0,0],[0,0],[0,0]],'estudos conjuntos em curso']];
const N=['Nenhum','Um','Dois','Três','Quatro','Cinco','Seis','Sete'];
let a=0,b=2,q=1;
const QD=[[0,1],[1,1],[0,0],[1,0]]; // superior: segunda incerteza no polo final
const rel=(o,k)=>Math.max(1,Math.min(5,o[1]+o[2][a][QD[k][0]]+o[2][b][QD[k][1]]));
function des(){
 [['#ce-a',a,b],['#ce-b',b,a]].forEach(([s,v,x])=>{$(s).innerHTML=U.map((u,i)=>`<button type="button" data-i="${i}" aria-pressed="${i===v}" ${i===x?'disabled':''}>${u[0]}</button>`).join('')});
 $('#ce-g').innerHTML=QD.map((p,k)=>{const L=O.map(o=>[o[0],rel(o,k)]),n=L.filter(x=>x[1]>=4).length,m=L.filter(x=>x[1]===5).slice(0,3).map(x=>x[0].toLowerCase().replace(/\bia\b/g,'IA'));return`<button type="button" class="ceq" data-k="${k}" aria-pressed="${k===q}"><small>Cenário ${k+1}</small><b>${U[a][1+p[0]]},<br>${U[b][1+p[1]].toLowerCase().replace(/\bia\b/,'IA')}</b><em>${m.length?`Maior relevância: ${m.join('; ')}.`:'Nenhum objetivo com relevância máxima.'}</em><span>${n} de 7 objetivos com relevância alta</span></button>`}).join('');
 $('#ce-x').innerHTML=`<span>${U[a][1]}</span><b>${U[a][0]}</b><span>${U[a][2]}</span>`;$('#ce-y').innerHTML=`<b>${U[b][0]}</b>`;
 const T=O.map(o=>{const v=QD.map((_,k)=>rel(o,k)),f=v.filter(x=>x>=4).length;return{o,v,f}}),r=T.filter(t=>t.f===4).length;
 $('#ce-l').innerHTML=T.map(t=>`<li class="${t.f===4?'fx':t.f?'cd':'ob'}"><div><b>${t.o[0]}</b><span>${t.f===4?'Relevância alta nos quatro cenários':t.f?`Depende do cenário. Sinal a acompanhar: ${t.o[3]}`:`Relevância menor neste horizonte. Sinal a acompanhar: ${t.o[3]}`}</span></div><i aria-label="Relevância por cenário: ${t.v.join(', ')}">${t.v.map((x,k)=>`<u class="${x>=4?'al':''} ${k===q?'at':''}">${x}</u>`).join('')}</i></li>`).join('');
 const c=T.length-r;$('#ce-r').innerHTML=`<b>${N[r]} ${r===1?'objetivo mantém':'objetivos mantêm'} relevância alta nos quatro cenários</b> e ${r===1?'é candidato':'são candidatos'} ao plano. ${c?`${N[c]} ${c===1?'depende':'dependem'} do cenário e ${c===1?'recebe':'recebem'} um sinal de acompanhamento.`:''}`}
const vai=(s,f)=>$(s).addEventListener('click',e=>{const x=e.target.closest('button');if(!x||x.disabled)return;f(+(x.dataset.i??x.dataset.k));des();const n=$(`${s} button[data-${x.dataset.i?'i':'k'}="${x.dataset.i??x.dataset.k}"]`);if(n)n.focus({preventScroll:true})});
vai('#ce-a',i=>a=i);vai('#ce-b',i=>b=i);vai('#ce-g',k=>q=k);des();
window.CENARIOS={U,O,QD,rel:(i,k)=>rel(O[i],k),par:(x,y)=>{a=x;b=y;des()}};
})();
