/* Níveis de delegação: indicação didática, a partir de três critérios. Referência: Appelo (2011), Management 3.0. */
(()=>{'use strict';
const $=s=>document.querySelector(s),cel=innerWidth<700;
// nome, quem decide, frase para a conversa, acompanhamento
const N=[
['Informar','A liderança decide e comunica.','A decisão já foi tomada, e quero explicar o motivo.','Conferir se a orientação ficou clara'],
['Convencer','A liderança decide e defende a decisão.','Tomei esta decisão e quero mostrar por que ela ajuda a equipe.','Ouvir dúvidas na mesma semana'],
['Consultar','A liderança decide depois de ouvir a equipe.','Antes de decidir, quero ouvir a sua análise.','Comunicar a decisão e o que mudou com a consulta'],
['Concordar','Liderança e equipe decidem em conjunto.','Vamos decidir em conjunto. Que opção você sustenta?','Registrar o acordo e a data de revisão'],
['Aconselhar','A equipe decide depois de ouvir a liderança.','A decisão é sua. Posso contar o que observaria no seu lugar.','Conversa breve antes da decisão'],
['Perguntar','A equipe decide e informa depois.','Decida e depois me conte o que escolheu e por quê.','Relato na conversa mensal'],
['Delegar','A equipe decide, sem relato obrigatório.','Esta decisão fica com você. Conte comigo se precisar.','Leitura do indicador de resultado']];
// decisão, impacto, experiência, reversão, alçada definida em norma
const D=[
['Escala de atendimento da unidade',2,4,5,0],
['Resposta-padrão a uma dúvida frequente',3,3,4,0],
['Resposta a uma demanda sensível',5,2,2,0],
['Ordem das tarefas do próprio trabalho',1,5,5,0],
['Decisão reservada por norma à chefia',4,4,2,1]];
const CR=['Impacto de um erro','Experiência da pessoa no tema','Facilidade de reverter'],CO=['#4E6E8E','#35608F','#2F6B6F','#4F6E44','#9A6414','#B04A1C','#7A4E6D'];
let k=0,V=D.map(d=>d.slice(1));
const nivel=(i,e,r,n)=>{const s=.30*(6-i)+.45*e+.25*r,q=Math.min(7,Math.max(1,1+Math.round((s-1)/4*6)));return n?Math.min(3,q):q};
// o critério que mais limita: o que mais elevaria o nível se melhorasse um ponto
const alvo=([i,e,r,n])=>n?-1:[[1,.45*(5-e)],[2,.25*(5-r)],[0,.30*(i-1)]].sort((a,b)=>b[1]-a[1])[0][0];
const PX=['Reduzir o impacto: começar por um caso menor ou por um período de teste.','Ampliar a experiência: acompanhar uma decisão parecida e conversar sobre o resultado.','Facilitar a reversão: definir uma data de revisão e um critério de retorno.'];
function des(){const v=V[k],q=nivel(...v),f=cel?25:16,W=760,H=cel?700:745,w=(W-40)/7;let g='';
 N.forEach((x,j)=>{const on=j+1===q,h=(cel?120:110)+j*(cel?58:82),X=20+j*w,Y=H-(cel?56:46)-h;
  g+=`<rect x="${X+3}" y="${Y}" width="${w-6}" height="${h}" rx="9" fill="${CO[j]}" fill-opacity="${on?1:.26}"/><text x="${X+w/2}" y="${Y+(cel?44:36)}" text-anchor="middle" font-size="${cel?34:26}" font-weight="700" fill="${on?'#fff':'#2A211C'}">${j+1}</text>`+(cel?(on?`<text x="24" y="60" font-size="40" font-weight="700" fill="${CO[j]}">${j+1} · ${x[0]}</text>`:''):`<text x="${X+w/2}" y="${Y-12}" text-anchor="middle" font-size="${on?17.5:15}" font-weight="${on?700:500}" fill="${on?CO[j]:'#5b4d43'}">${x[0]}</text>`)});
 g+=`<path d="M20 ${H-(cel?52:42)}H${W-20}" stroke="#2A211C" stroke-width="2"/><text x="20" y="${H-(cel?18:18)}" font-size="${f}" font-weight="700" fill="#2A211C">${cel?'Liderança decide':'A liderança decide'}</text><text x="${W-20}" y="${H-(cel?18:18)}" text-anchor="end" font-size="${f}" font-weight="700" fill="#2A211C">${cel?'Equipe decide':'A equipe decide'}</text>`;
 const s=$('#dl-g');s.setAttribute('viewBox',`0 0 ${W} ${H}`);s.innerHTML=g;s.setAttribute('aria-label',`Sete níveis de delegação. Nível indicado: ${q}, ${N[q-1][0]}`);
 $('#dl-b').innerHTML=D.map((d,j)=>`<button type="button" data-i="${j}" aria-pressed="${j===k}">${d[0]}</button>`).join('');
 [0,1,2].forEach(j=>{$('#dl'+j).value=v[j];$('#dlo'+j).textContent=`${v[j]} de 5`});$('#dl-n').setAttribute('aria-pressed',!!v[3]);$('#dl-n').textContent=v[3]?'Alçada definida em norma: sim':'Alçada definida em norma: não';
 const a=alvo(v),c=$('#dl-t');c.style.setProperty('--k',CO[q-1]);
 c.innerHTML=`<small>Nível ${q} de 7</small><b>${N[q-1][0]}</b><p>${N[q-1][1]} Exemplo de abertura: “${N[q-1][2]}”</p><p><b>Acompanhamento:</b> ${N[q-1][3][0].toLowerCase()+N[q-1][3].slice(1)}.</p><p><b>Próximo passo:</b> ${v[3]?'A norma preserva a decisão com a liderança. A equipe pode preparar a análise e a recomendação.':q===7?'Manter a leitura do resultado e oferecer uma nova responsabilidade.':PX[a]}</p>`}
$('#dl-c').innerHTML=CR.map((t,j)=>`<label for="dl${j}">${t}<output id="dlo${j}" for="dl${j}"></output></label><input type="range" id="dl${j}" min="1" max="5" step="1">`).join('');
$('#dl-b').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;k=+b.dataset.i;des();$(`#dl-b button[data-i="${k}"]`).focus({preventScroll:true})});
$('#dl-c').addEventListener('input',e=>{V[k][+e.target.id.slice(2)]=+e.target.value;des()});$('#dl-n').addEventListener('click',()=>{V[k][3]=V[k][3]?0:1;des()});
des();window.DELEGA={N,D,nivel,CO,CR,vai:j=>{k=j;des()}};
})();
