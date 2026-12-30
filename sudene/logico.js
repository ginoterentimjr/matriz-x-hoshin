/* Modelo lógico: do objetivo ao efeito na região. Exemplos fictícios, com cinco elos que podem ser retirados e restaurados. */
(()=>{'use strict';
const $=s=>document.querySelector(s);
const EL=[['Recursos','#6E6259','Que equipe, orçamento e dados a iniciativa exige?','Sem os recursos definidos, o prazo da entrega não pode ser confirmado.','M5 11h24v17H5zM11 11V7h12v4M5 18h24'],
['Atividades','#7A4E6D','Que etapas transformam os recursos em entrega?','Sem as atividades, as áreas não identificam a própria participação.','M17 11a6 6 0 1 0 0 12a6 6 0 1 0 0-12zM17 4v5M17 25v5M4 17h5M25 17h5M8 8l3 3M23 23l3 3M26 8l-3 3M11 23l-3 3'],
['Entrega','#4F6E44','Que produto estará pronto, e em que data?','Sem a entrega, a execução não pode ser acompanhada durante o ano.','M5 11l12-6 12 6v13l-12 6-12-6zM5 11l12 6 12-6M17 17v13'],
['Resultado','#9A6414','Que mudança o público atendido percebe?','Sem o resultado, o acompanhamento mede apenas o esforço da equipe.','M17 5a12 12 0 1 0 0 24a12 12 0 1 0 0-24zM17 11a6 6 0 1 0 0 12a6 6 0 1 0 0-12zM17 16v2'],
['Efeito na região','#B04A1C','A que objetivo e a que efeito de longo prazo a iniciativa contribui?','Sem o efeito, a iniciativa perde a ligação com o objetivo.','M4 28C8 14 16 8 30 6M22 5l8 1-2 8']];
// tema, iniciativa fictícia, [texto do cartão, indicador, trecho da frase]
const DI=[['Desenvolvimento territorial','Escola de gestores municipais',[
['Equipe de formação, rede de instrutores e R$ 7 milhões','Equipe e instrutores disponíveis','a equipe de formação, a rede de instrutores e R$ 7 milhões'],
['Mapear as necessidades e oferecer cursos por território','Cursos realizados','mapear as necessidades e oferecer cursos por território'],
['500 gestores municipais formados em 2028','Gestores: de 120 para 500','500 gestores municipais formados em 2028'],
['Municípios apresentam projetos mais completos','Projetos aprovados sem ajuste','os municípios apresentam projetos mais completos'],
['Menos diferenças entre os territórios até 2031','Acesso a serviços por território','as diferenças entre os territórios diminuem']]],
['Inovação regional','Rede de centros de inovação',[
['Equipe de inovação, centros parceiros e R$ 6 milhões','Equipe e parceiros definidos','a equipe de inovação, os centros parceiros e R$ 6 milhões'],
['Selecionar os centros, definir agendas e lançar chamadas','Chamadas lançadas','selecionar os centros, definir agendas e lançar chamadas'],
['40 projetos de inovação apoiados em 2028','Projetos: de 15 para 40','40 projetos de inovação apoiados em 2028'],
['Empresas da região adotam novas soluções','Empresas com solução adotada','as empresas da região adotam novas soluções'],
['Mais renda e emprego qualificado até 2031','Emprego qualificado','a região gera mais renda e emprego qualificado']]],
['Gestão e dados','Novo fluxo de acompanhamento',[
['Equipe de projetos, base de dados e R$ 5 milhões','Equipe e dados disponíveis','a equipe de projetos, a base de dados e R$ 5 milhões'],
['Rever as etapas, padronizar registros e formar equipes','Etapas revistas','rever as etapas, padronizar registros e formar equipes'],
['80% dos projetos concluídos no prazo em 2028','No prazo: de 55% para 80%','80% dos projetos concluídos no prazo em 2028'],
['Áreas decidem com a mesma informação','Decisões com dado registrado','as áreas decidem com a mesma informação'],
['Obras e serviços chegam antes à população até 2031','Prazo até a entrega à população','obras e serviços chegam antes à população']]]];
let d=0,on=[1,1,1,1,1];
const NU=['Nenhum elo definido','Um elo definido','Dois elos definidos','Três elos definidos','Quatro elos definidos','Cinco elos definidos'];
function ler(){const f=on.filter(Boolean).length,a=EL.map((e,i)=>on[i]?-1:i).filter(i=>i>=0);return{f,a}}
function des(foco){const D=DI[d],z=ler(),AB=['Os recursos são ','As atividades são ','A entrega é ','Como resultado, ','No longo prazo, '],s=i=>on[i]?`${AB[i]}<b>${D[2][i][2]}</b>.`:`<b class="va">${EL[i][0]} a definir.</b>`;
 $('#ml-b').innerHTML=DI.map((x,i)=>`<button type="button" data-i="${i}" aria-pressed="${i===d}">${x[0]}</button>`).join('');
 $('#ml-t').innerHTML=`Iniciativa fictícia: <b>${D[1]}</b>`;
 $('#ml-g').innerHTML=EL.map((e,i)=>`<button type="button" class="ml${on[i]?'':' fora'}" style="--c:${e[1]}" data-i="${i}" aria-pressed="${!!on[i]}"><i><svg viewBox="0 0 34 34" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${e[4]}"/></svg></i><small>${i+1}. ${e[0]}</small><b>${on[i]?D[2][i][0]:'A definir'}</b><span>${on[i]?D[2][i][1]:e[2]}</span></button>`).join('');
 $('#ml-f').innerHTML=[0,1,2,3,4].map(s).join(' ');
 const c=$('#ml-r');c.style.setProperty('--k',z.f===5?'#4F6E44':z.f===4?'#9A6414':'#B04A1C');
 c.innerHTML=z.f===5?`<small>${NU[5]}</small><b>Cadeia completa</b><p>A iniciativa pode seguir para a Matriz X, com metas, indicadores e responsáveis. Retire um elo para ver a pergunta que fica sem resposta.</p>`:`<small>${NU[z.f]}</small><b>${z.a.length>1?'Elos a definir':'Elo a definir'}: ${z.a.map(i=>EL[i][0].toLowerCase()).join(', ')}</b><p>${EL[z.a[0]][3]}</p><p><strong>Pergunta para a equipe.</strong> ${EL[z.a[0]][2]}</p>`;
 $('#ml-z').hidden=z.f===5;if(foco>=0)$(`#ml-g button[data-i="${foco}"]`).focus({preventScroll:true})}
$('#ml-b').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;d=+b.dataset.i;des();$(`#ml-b button[data-i="${d}"]`).focus({preventScroll:true})});
$('#ml-g').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.i;on[i]=on[i]?0:1;des(i)});
$('#ml-z').addEventListener('click',()=>{on=[1,1,1,1,1];des()});
des();window.LOGICO={EL,DI,ler,poe:(k,v)=>{d=k;on=v.slice();des()}};
})();
