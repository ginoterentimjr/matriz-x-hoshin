/* Condições para um comportamento: capacidade, oportunidade e motivação (COM-B). Exemplos fictícios, com cinco condições que podem ser retiradas e restauradas. */
(()=>{'use strict';
const $=s=>document.querySelector(s);
const EL=[['Conhecimento','#35608F','A equipe sabe o que fazer e como fazer?','Educação, treinamento ou apoio','M4 8c5-2 9-1 13 2 4-3 8-4 13-2v18c-5-2-9-1-13 2-4-3-8-4-13-2zM17 10v18','Capacidade'],
['Condições de trabalho','#4F6E44','Há tempo, ferramenta e acesso aos dados?','Reorganização do ambiente ou apoio','M17 5a12 12 0 1 0 0 24a12 12 0 1 0 0-24zM17 10v7l5 3','Oportunidade'],
['Apoio do grupo','#7A4E6D','Colegas e chefias adotam a prática?','Reorganização do ambiente social ou apoio','M12 7a5 5 0 1 0 0 10a5 5 0 1 0 0-10zM3 28c0-6 4-9 9-9s9 3 9 9M23 9a4 4 0 0 1 0 8M25 19c4 1 6 4 6 8','Oportunidade'],
['Convicção','#9A6414','A pessoa entende o motivo e concorda com ele?','Educação, persuasão ou incentivo','M17 4a9 9 0 0 0-5 16v4h10v-4a9 9 0 0 0-5-16zM13 29h8','Motivação'],
['Hábito','#B04A1C','Há um momento fixo que lembra a prática?','Exemplo, incentivo ou reorganização do ambiente','M6 12a12 12 0 0 1 21-2M28 4v7h-7M28 22a12 12 0 0 1-21 2M6 30v-7h7','Motivação']];
// tema, comportamento, [condição presente, sinal, ação para construir a condição]
const DI=[['Usar IA com revisão','Revisar a resposta da IA antes de usar o texto',[
['A equipe reconhece os erros frequentes da ferramenta','Erros identificados na revisão','Exercício de revisão com respostas que contêm erros'],
['Há ferramenta autorizada e tempo previsto para revisar','Revisão prevista no prazo','Incluir a etapa de revisão no prazo da atividade'],
['A chefia também revisa e comenta os próprios textos','Revisões comentadas em equipe','A chefia apresenta à equipe um texto que revisou'],
['A equipe sabe que quem assina responde pelo texto','Dúvidas apresentadas à chefia','Analisar um caso em que a revisão evitou um erro'],
['Uma lista de verificação aparece antes do envio','Lista preenchida em cada texto','Incluir a lista de verificação na etapa de envio']]],
['Informar riscos cedo','Informar o risco de atraso na semana em que ele surge',[
['A equipe distingue risco, atraso e variação esperada','Riscos descritos com causa e efeito','Exercício de descrição de riscos com projetos fictícios'],
['Há um canal único, com resposta em dois dias','Tempo até a primeira resposta','Criar um canal único, com prazo de resposta'],
['A liderança agradece o aviso antes de tratar o problema','Avisos recebidos por mês','Combinar com as lideranças a primeira resposta a cada aviso'],
['A equipe percebe que o aviso gera ajuda','Avisos com providência','Divulgar os avisos que geraram providência'],
['A reunião semanal abre com a pergunta sobre riscos','Pergunta feita toda semana','Abrir a reunião semanal com a pergunta sobre riscos']]],
['Priorizar com critérios','Registrar o motivo da escolha em cada reunião de priorização',[
['As lideranças aplicam os critérios de valor e de risco','Critérios usados sem consulta','Exercício de priorização com três projetos fictícios'],
['A pauta reserva dez minutos, e o registro tem campo próprio','Registro feito na reunião','Incluir o campo “motivo da escolha” no formulário da reunião'],
['A direção pede o motivo em todas as escolhas','Pergunta feita em toda reunião','A direção registra primeiro o motivo das próprias escolhas'],
['O registro já ajudou a rever uma decisão','Consulta aos registros anteriores','Mostrar uma decisão revista com o apoio do registro'],
['O registro é o último item da pauta','Reunião encerrada com o registro','Fixar o registro como último item da pauta']]]];
let d=0,on=[1,0,1,1,1];
const NU=['Nenhuma condição presente','Uma condição presente','Duas condições presentes','Três condições presentes','Quatro condições presentes','Cinco condições presentes'];
const ju=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' e '+a[a.length-1];
function ler(){const f=on.filter(Boolean).length,a=EL.map((e,i)=>on[i]?-1:i).filter(i=>i>=0);
 const t=!a.length?'Um novo curso não é necessário. O próximo passo é acompanhar os sinais de cada condição.':on[0]?'A equipe já sabe o que fazer. Um novo curso, sozinho, dificilmente muda esse comportamento.':a.length===1?'O treinamento é a ação indicada para esse caso.':'O treinamento ajuda, acompanhado de ações para as outras condições.';return{f,a,t}}
function des(foco){const D=DI[d],z=ler();
 $('#ml-b').innerHTML=DI.map((x,i)=>`<button type="button" data-i="${i}" aria-pressed="${i===d}">${x[0]}</button>`).join('');
 $('#ml-t').innerHTML=`Comportamento esperado: <b>${D[1]}</b>`;
 $('#ml-g').innerHTML=EL.map((e,i)=>`<button type="button" class="ml${on[i]?'':' fora'}" style="--c:${e[1]}" data-i="${i}" aria-pressed="${!!on[i]}"><i><svg viewBox="0 0 34 34" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${e[4]}"/></svg></i><small>${e[0]}</small><b>${on[i]?D[2][i][0]:'Condição ausente'}</b><span>${on[i]?'Sinal: '+D[2][i][1].charAt(0).toLowerCase()+D[2][i][1].slice(1):e[2]}</span></button>`).join('');
 $('#ml-f').innerHTML=z.a.length?`<ul>${z.a.map(i=>`<li style="--c:${EL[i][1]}"><b>${EL[i][0]}.</b> ${D[2][i][2]}. <span>${EL[i][3]}.</span></li>`).join('')}</ul>`:'As cinco condições estão presentes. Retire uma delas para ver que ação ajuda a construí-la.';
 const c=$('#ml-r');c.style.setProperty('--k',z.f===5?'#4F6E44':z.f===4?'#9A6414':'#B04A1C');
 c.innerHTML=`<small>${NU[z.f]}</small><b>${z.f===5?'O comportamento tem condições de se repetir':'A construir: '+ju(z.a.map(i=>EL[i][0].toLowerCase()))}</b><p><strong>Um curso resolve?</strong> ${z.t}</p>`;
 $('#ml-z').hidden=z.f===5;if(foco>=0)$(`#ml-g button[data-i="${foco}"]`).focus({preventScroll:true})}
$('#ml-b').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;d=+b.dataset.i;des();$(`#ml-b button[data-i="${d}"]`).focus({preventScroll:true})});
$('#ml-g').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.i;on[i]=on[i]?0:1;des(i)});
$('#ml-z').addEventListener('click',()=>{on=[1,1,1,1,1];des()});
des();window.COMPORTA={EL,DI,ler,poe:(k,v)=>{d=k;on=v.slice();des()}};
})();
