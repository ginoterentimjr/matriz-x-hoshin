/* Papéis de pessoas e IA em cada etapa de um processo. Quatro etapas a partir de Parasuraman, Sheridan e Wickens (2000); níveis e limites são um critério didático da consultoria. Processos fictícios. */
(()=>{'use strict';
const $=s=>document.querySelector(s);
const ET=[['Coleta','Reunir as informações','#35608F','M5 7h24v22H5zM10 13h14M10 19h14M10 25h8'],['Análise','Interpretar e resumir','#7A4E6D','M15 5a10 10 0 1 0 0 20a10 10 0 1 0 0-20zM22 22l8 8M11 17l3-4 3 3 3-6'],['Decisão','Escolher o que fazer','#9A6414','M17 4v26M17 9H8l-4 4 4 4h9M17 13h9l4 4-4 4h-9'],['Execução','Realizar e registrar','#4F6E44','M5 18l8 8L30 8']];
// nível, quem faz, frase para o plano
const NV=[['A pessoa faz','A pessoa faz, sem IA'],['A IA sugere','A IA sugere, e a pessoa faz'],['A pessoa aprova','A IA faz, e a pessoa aprova antes'],['A pessoa acompanha','A IA faz, e a pessoa acompanha por amostra']];
const G3=['baixo','médio','alto'],C3=['baixa','média','alta'];
// limite do nível: linha = impacto de um erro; coluna = confiabilidade medida
const LIM=[[2,3,4],[2,3,3],[1,2,3]];
// processo, exemplos de cada etapa, [nível, impacto, confiabilidade]
const PR=[['Chamado interno',['Ler o pedido e o histórico','Classificar o assunto e a urgência','Definir a equipe que atende','Responder a quem pediu'],[[4,0,2],[3,1,1],[4,1,1],[2,1,1]]],
['Compra de materiais',['Reunir os preços','Comparar propostas com o pedido','Escolher a proposta','Registrar a compra'],[[3,1,2],[3,1,1],[3,2,1],[4,2,2]]],
['Correção de um sistema',['Reunir registros da falha','Indicar a causa provável','Escolher a correção','Publicar a nova versão'],[[4,0,2],[2,1,0],[2,2,0],[3,2,1]]]];
let p=0,V=PR.map(x=>x[2].map(y=>y.slice()));
const lim=(i,c)=>LIM[i][c];
const ler=()=>{const v=V[p],ac=[],ap=[];v.forEach((e,i)=>{const L=lim(e[1],e[2]);if(e[0]>L)ac.push([i,L]);if(e[0]<=L&&e[0]<=3)ap.push(i)});return{ac,ap}};
const ju=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' e '+a[a.length-1];
function des(foco){const X=PR[p],v=V[p],z=ler();
 $('#pp-b').innerHTML=PR.map((x,i)=>`<button type="button" data-i="${i}" aria-pressed="${i===p}">${x[0]}</button>`).join('');
 $('#pp-g').innerHTML=ET.map((e,i)=>{const [n,im,cf]=v[i],L=lim(im,cf),x=n>L;return `<div class="pp${x?' acima':''}" style="--c:${e[2]}"><div class="ppt"><i><svg viewBox="0 0 34 34" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${e[3]}"/></svg></i><div><b>${e[0]}</b><span>${X[1][i]}</span></div></div><div class="ppn" role="group" aria-label="Papel da IA na etapa ${e[0]}">${[4,3,2,1].map(k=>`<button type="button" id="pp${i}${k}" data-e="${i}" data-n="${k}" aria-pressed="${k===n}" class="${k>L?'nao':''}">${NV[k-1][0]}</button>`).join('')}</div><div class="ppc"><button type="button" id="ppi${i}" data-e="${i}" data-c="1">Impacto de um erro: <b>${G3[im]}</b></button><button type="button" id="ppf${i}" data-e="${i}" data-c="2">Confiabilidade: <b>${C3[cf]}</b></button></div><p>${x?`Acima do limite. Limite para o caso: “${NV[L-1][0]}”.`:n===L?'No limite para o caso.':'Abaixo do limite para o caso.'}</p></div>`}).join('');
 const r=$('#pp-r'),ok=!z.ac.length;r.style.setProperty('--k',ok?'#4F6E44':'#B04A1C');
 r.innerHTML=`<small>${ok?'Desenho dentro dos limites':z.ac.length===1?'Uma etapa a rever':['','','Duas','Três','Quatro'][z.ac.length]+' etapas a rever'}</small><b>${ok?'Próximo passo: testar com uma equipe':'Rever: '+ju(z.ac.map(([i])=>ET[i][0].toLowerCase()))}</b><p>${ok?'O teste mede o resultado de cada etapa, por prazo definido, antes de ampliar o uso.':z.ac.map(([i,L])=>`<strong>${ET[i][0]}:</strong> ${NV[L-1][1].charAt(0).toLowerCase()+NV[L-1][1].slice(1)}.`).join(' ')+' Outra opção: medir a confiabilidade em um teste e rever o limite.'}</p>`;
 $('#pp-f').innerHTML='<ul>'+ET.map((e,i)=>{const n=Math.min(v[i][0],lim(v[i][1],v[i][2]));return `<li style="--c:${e[2]}"><b>${e[0]}.</b> ${NV[n-1][1]}.</li>`}).join('')+'</ul>';
 if(foco){const b=document.getElementById(foco);if(b)b.focus({preventScroll:true})}}
$('#pp-b').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;p=+b.dataset.i;des();$(`#pp-b button[data-i="${p}"]`).focus({preventScroll:true})});
$('#pp-g').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.e;if(b.dataset.n)V[p][i][0]=+b.dataset.n;else{const c=+b.dataset.c;V[p][i][c]=(V[p][i][c]+1)%3}des(b.id)});
$('#pp-z').addEventListener('click',()=>{V=PR.map(x=>x[2].map(y=>y.slice()));des()});
des();window.PAPEIS={ET,NV,PR,LIM,G3,C3,ler,poe:(k,w)=>{p=k;V[k]=w.map(y=>y.slice());des()},vai:k=>{p=k;des()}};
})();
