/* Participação: o mesmo conjunto de contribuições, ordenado por quatro critérios. Territórios, temas e números fictícios. */
(()=>{'use strict';
const $=s=>document.querySelector(s),nf=n=>Math.round(n).toLocaleString('pt-BR');
// território, contribuições recebidas, participação na população (%), escolha de cada tema (%)
const T=[['Litoral',5200,40,[8,17,24,14,6,19,12]],['Agreste',1400,20,[22,18,12,14,12,15,7]],['Sertão',900,18,[31,16,9,13,15,8,8]],['Serra',600,8,[14,19,13,12,22,12,8]],['Vale',500,9,[24,17,12,15,14,13,5]],['Chapada',400,5,[20,16,11,12,23,9,9]]];
const TE=[['Água para consumo e produção','Água','#35608F'],['Educação técnica','Educação','#4F6E44'],['Estradas e logística','Estradas','#6E6259'],['Saúde regional','Saúde','#8E3B50'],['Internet no interior','Internet','#7A4E6D'],['Crédito a pequenos negócios','Crédito','#9A6414'],['Energia limpa','Energia','#B04A1C']];
const CR=[['Total de contribuições','Cada contribuição tem o mesmo peso. O território com mais respostas influencia mais o resultado.'],['Peso pela população','Cada território tem o peso da sua população, seja qual for o número de respostas.'],['Peso igual por território','Cada território tem o mesmo peso. As necessidades dos menores ganham visibilidade.'],['Presença entre as três primeiras','Conta em quantos territórios o tema está entre as três primeiras escolhas.']];
const O0=T.map(t=>t[1]);let c=0,N=O0.slice();
const pres=T.map(t=>[...t[3].keys()].sort((a,b)=>t[3][b]-t[3][a]).slice(0,3));
function calc(k,n=N){const s=n.reduce((a,b)=>a+b,0),m=TE.map((_,j)=>T.reduce((a,t)=>a+t[3][j],0)/T.length);
 const v=TE.map((_,j)=>k===0?T.reduce((a,t,i)=>a+t[3][j]*n[i],0)/s:k===1?T.reduce((a,t)=>a+t[3][j]*t[2],0)/100:k===2?m[j]:pres.filter(p=>p.includes(j)).length);
 const o=[...v.keys()].sort((a,b)=>v[b]-v[a]||m[b]-m[a]);return{v,o,pos:TE.map((_,j)=>o.indexOf(j)+1)}}
const ex=(k,x)=>k===3?`${x} de 6 territórios`:`${x.toFixed(1).replace('.',',')}%`;
const lista=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' e '+a[a.length-1];
const Q=['Nenhum tema está','Um tema está','Dois temas estão','Três temas estão'];
$('#pa-t').innerHTML=T.map((t,i)=>`<div><label for="pa-${i}"><b>${t[0]}</b><span>${t[2]}% da população</span><output id="pa-o${i}" for="pa-${i}"></output></label><input type="range" id="pa-${i}" data-i="${i}" min="100" max="6000" step="100" value="${t[1]}"></div>`).join('');
$('#pa-r').innerHTML=TE.map((t,j)=>`<li id="pa-l${j}" style="--c:${t[2]}"><i></i><div><b>${t[0]}</b><u><s></s></u></div><em></em></li>`).join('');
function des(){
 $('#pa-c').innerHTML=CR.map((x,i)=>`<button type="button" data-i="${i}" aria-pressed="${i===c}">${x[0]}</button>`).join('');
 $('#pa-d').textContent=CR[c][1];
 N.forEach((n,i)=>{$('#pa-o'+i).textContent=nf(n);$('#pa-'+i).value=n});
 const R=CR.map((_,k)=>calc(k)),r=R[c],mx=Math.max(...r.v);
 r.o.forEach((j,p)=>{const l=$('#pa-l'+j);l.style.setProperty('--p',p);l.className=p<3?'on':'';l.querySelector('i').textContent=p+1;l.querySelector('s').style.width=`${Math.max(2,r.v[j]/mx*100)}%`;l.querySelector('em').textContent=ex(c,r.v[j])});
 $('#pa-m').innerHTML=`<thead><tr><th scope="col">Tema</th>${CR.map((x,i)=>`<th scope="col" class="${i===c?'at':''}"><span class="lg">${x[0]}</span><span class="ct" aria-hidden="true">${['Total','Popu­lação','Terri­tório','Pre­sença'][i]}</span></th>`).join('')}</tr></thead><tbody>${TE.map((t,j)=>[t,j]).sort((a,b)=>R[c].pos[a[1]]-R[c].pos[b[1]]).map(([t,j])=>`<tr><th scope="row"><span class="lg">${t[0]}</span><span class="ct" aria-hidden="true">${t[1]}</span></th>${R.map((x,k)=>`<td class="${x.pos[j]<4?'on':''} ${k===c?'at':''}" style="--c:${t[2]}"><span>${x.pos[j]}º</span></td>`).join('')}</tr>`).join('')}</tbody>`;
 const f=TE.map((_,j)=>j).filter(j=>R.every(x=>x.pos[j]<4)),e=TE.map((_,j)=>j).filter(j=>!f.includes(j)&&R.some(x=>x.pos[j]<4)),nm=j=>TE[j][0].toLowerCase();
 $('#pa-x').innerHTML=`<small>Critério: ${CR[c][0].toLowerCase()}</small><b>Prioridades: ${lista(r.o.slice(0,3).map(nm))}</b><p>${Q[f.length]} entre as três prioridades nos quatro critérios${f.length?`: ${lista(f.map(nm))}`:''}.${e.length?` ${e.length===1?'Outro tema depende':'Outros '+['','','dois','três','quatro','cinco','seis'][e.length]+' dependem'} do critério: ${lista(e.map(nm))}.`:''}</p><p><strong>Pergunta para a equipe.</strong> Que critério será adotado e publicado antes da consulta?</p>`;
 $('#pa-z').hidden=N.every((n,i)=>n===O0[i])}
$('#pa-c').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;c=+b.dataset.i;des();$(`#pa-c button[data-i="${c}"]`).focus({preventScroll:true})});
$('#pa-t').addEventListener('input',e=>{N[+e.target.dataset.i]=+e.target.value;des()});
$('#pa-z').addEventListener('click',()=>{N=O0.slice();des();$('#pa-0').focus({preventScroll:true})});
des();window.PARTICIPA={T,TE,CR,calc,poe:(k,n)=>{c=k;if(n)N=n.slice();des()}};
})();
