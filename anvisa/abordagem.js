/* Abordagem de gestão: régua PMRL, com nove decisões e a prova de cada uma. O nível é a primeira decisão ainda sem prova. Projetos fictícios. */
(()=>{'use strict';
const $=s=>document.querySelector(s);
const ES=[['Exploração','#2C7A38','O problema é real, e a solução resolve?'],['Entrega','#A85208','As pessoas adotam por escolha própria?'],['Escala','#7E6100','A operação atende a todos com qualidade?']];
// decisão, só marque sim se, abordagem, domínio no framework Cynefin, métodos possíveis, próxima prova
const DE=[['O problema','quem descreveu a dificuldade é quem a vive','Sondagem do problema','Complexo','Entrevistas, observação e Mapa do Problema','Relato e dados de quem vive a dificuldade'],
['A solução tangível','é possível mostrar e usar a solução','Descoberta, com protótipos','Complexo','Design Sprint e prototipagem rápida','Um protótipo que o público consegue usar'],
['O encaixe entre problema e solução','há medida antes e depois do teste','Descoberta, com teste do protótipo','Complexo','Teste com usuários e medida antes e depois','A medida do efeito em um grupo pequeno'],
['Os primeiros adeptos','o uso continuou sem obrigação','Gestão ágil','Complexo','Versão mínima em uso real e Scrum','O uso por escolha própria, depois do apoio'],
['A tração','entram novos usuários e os antigos permanecem','Gestão ágil, com metas de adoção','Complexo, em transição para o Complicado','Scrum e acompanhamento de quem entra e de quem permanece','A entrada de novos usuários por três meses'],
['A travessia para a maioria','os últimos usuários têm perfil diferente','Gestão híbrida','Complicado','Plano de lançamento e gestão da mudança','A adoção em áreas que não participaram do início'],
['A operação eficiente','o custo de manter é conhecido e a fila não cresce','Gestão híbrida, com predomínio do plano','Complicado','Lean, Kanban e Teoria das Restrições','O custo mensal e o tamanho da fila'],
['A replicação','a aplicação em outro contexto já ocorreu','Gestão preditiva','Complicado','Padronização e plano com escopo, prazo e custo','O mesmo resultado em outra unidade'],
['O padrão','quem não usa é exceção conhecida','Processo previsível, com melhoria contínua','Claro','Rotina documentada, monitoramento e melhoria contínua','O registro das exceções e do motivo']];
const PJ=[['Triagem de pedidos com IA',[1,1,0,0,0,0,0,0,0]],['Renovação eletrônica de licenças',[1,1,1,1,0,1,0,0,0]],['Padrão internacional de códigos',[1,1,1,1,1,1,1,0,0]]];
let k=0,S=PJ[0][1].slice();
const ler=s=>{const f=s.findIndex(x=>!x),n=f<0?9:f+1;return{n,todas:f<0,e:Math.floor((n-1)/3),acima:f<0?0:s.slice(f+1).filter(Boolean).length}};
const lig=i=>`<button type="button" class="ab${S[i]?' pv':''}" data-i="${i}" aria-pressed="${!!S[i]}"><i>${i+1}</i><b>${DE[i][0]}</b><span>Marque se ${DE[i][1]}.</span><u>${S[i]?'Com prova':'Sem prova'}</u></button>`;
function des(foco){const r=ler(S),D=DE[r.n-1],E=ES[r.e];
 $('#ab-b').innerHTML=PJ.map((p,i)=>`<button type="button" data-i="${i}" aria-pressed="${i===k}">${p[0]}</button>`).join('');
 $('#ab-g').innerHTML=ES.map((e,j)=>`<div class="abe${j===r.e?' at':''}" style="--c:${e[1]}"><h3>${e[0]}</h3><p>${e[2]}</p>${[0,1,2].map(q=>lig(j*3+q)).join('')}</div>`).join('');
 const a=$(`#ab-g .ab[data-i="${r.n-1}"]`);if(a)a.classList.add('atual');
 $('#ab-r').style.setProperty('--c',E[1]);
 $('#ab-r').innerHTML=`<div class="abn"><small>Nível atual</small><b>PMRL ${r.n}</b><span>${E[0]}</span></div><dl><div><dt>Abordagem de gestão</dt><dd>${D[2]}</dd></div><div><dt>Domínio no framework Cynefin</dt><dd>${D[3]}</dd></div><div><dt>Métodos possíveis</dt><dd>${D[4]}</dd></div><div><dt>${r.todas?'O que acompanhar':'Próxima prova'}</dt><dd>${D[5]}</dd></div></dl>`;
 $('#ab-x').innerHTML=r.todas?'As nove decisões têm prova. O trabalho passa à rotina, com melhoria contínua.':r.acima?`O nível é a primeira decisão ainda sem prova. ${r.acima===1?'A prova registrada em uma decisão posterior não eleva':'As provas registradas em decisões posteriores não elevam'} o nível.`:'O nível é a primeira decisão ainda sem prova. É essa prova que autoriza o próximo passo.';
 if(foco>=0)$(`#ab-g .ab[data-i="${foco}"]`).focus({preventScroll:true})}
$('#ab-b').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;k=+b.dataset.i;S=PJ[k][1].slice();des();$(`#ab-b button[data-i="${k}"]`).focus({preventScroll:true})});
$('#ab-g').addEventListener('click',e=>{const b=e.target.closest('.ab');if(!b)return;const i=+b.dataset.i;S[i]=S[i]?0:1;des(i)});
des();window.ABORDA={ES,DE,PJ,ler,poe:(q,s)=>{k=q;S=(s||PJ[q][1]).slice();des()}};
})();
