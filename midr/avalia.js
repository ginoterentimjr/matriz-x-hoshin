(()=>{'use strict';
const $=s=>document.querySelector(s),rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// seis perguntas; a resposta vale 0, 1 ou 2
const Q=[
['Dados usados','Que dados a ferramenta recebe?',['Públicos','Internos, sem restrição','Pessoais, sigilosos ou restritos']],
['Ferramenta','Em que situação ela está?',['Homologada','Em teste, em ambiente controlado','Pública, sem homologação']],
['Efeito sobre pessoas','O resultado afeta alguém?',['Sem efeito direto','Apoia uma decisão','Define uma decisão']],
['Verificação humana','Quando a pessoa confere?',['Antes de cada uso','Por amostra','Sem conferência definida']],
['Correção do erro','Um erro é fácil de corrigir?',['Imediata','Com algum custo','Difícil de reverter']],
['Alcance','Quem usa ou recebe o resultado?',['Uma equipe','Várias áreas','Público externo']]];
const CASO=[['Resumo de processos',[1,0,0,0,0,0]],['Assistente para os municípios',[0,1,1,1,1,2]],['Triagem de pedidos',[2,1,1,0,1,1]],['Minuta em ferramenta pública',[2,2,0,0,0,0]],['Priorização automática de obras',[1,0,2,2,2,2]]];
const NV=[['Cuidado básico','#4F6E44'],['Cuidado moderado','#9A6414'],['Cuidado reforçado','#B04A1C'],['Uso vedado','#B3261E']];
let v=CASO[0][1].slice(),cs=0,ag=-90,tk=0;
const nivel=()=>{const s=v.reduce((a,b)=>a+b,0);if(v[0]===2&&v[1]===2)return 3;if(v[2]===2||(v[2]>0&&(v[3]===2||v[0]===2))||s>=7)return 2;return s>=3||v[0]===2||v[1]===2?1:0};
const prov=()=>{const L=[];const a=(t,d)=>L.push([t,d]);
 if(v[0]===2&&v[1]===2)a('Art. 7º','Não inserir informações sigilosas, dados pessoais ou informações de acesso restrito em ferramenta pública ou não homologada.');
 if(v[1]===2)a('Art. 13','Aguardar a homologação de segurança antes de usar a ferramenta no trabalho.');
 if(v[1]===1)a('Art. 5º','Testar em ambiente controlado, de preferência com dados simulados ou anonimizados.');
 if(v[0]===2)a('Art. 8º','Fazer a avaliação prévia, que apoia o relatório de impacto à proteção de dados.');
 if(v[2]>0)a('Arts. 11 e 12','Garantir informação clara à pessoa afetada e revisão por agente público.');
 if(v[3]===2)a('Decisão do gestor','Definir quem confere, em que momento e com que critério.');
 a('Art. 10','Registrar o uso de IA no documento. Os autores respondem pelo conteúdo final.');
 return L.slice(0,4)};
const tx=['A equipe pode usar a ferramenta com conferência e registro.','O gestor define limites e acompanha os primeiros resultados.','A decisão pede análise conjunta antes do uso, com responsáveis definidos.','O gestor interrompe o uso com esses dados e procura uma ferramenta homologada.'];
$('#av-c').innerHTML=CASO.map((c,i)=>`<button data-i="${i}">${c[0]}</button>`).join('');
$('#av-q').innerHTML=Q.map((q,i)=>`<fieldset><legend>${q[0]}<span>${q[1]}</span></legend><div>${q[2].map((o,k)=>`<button type="button" data-q="${i}" data-k="${k}">${o}</button>`).join('')}</div></fieldset>`).join('');
const P=(a,r)=>{const t=(a-90)*Math.PI/180;return[300+Math.cos(t)*r,292+Math.sin(t)*r]};
const arco=(a,b,r1,r2)=>{const[p,q,s,u]=[P(a,r2),P(b,r2),P(b,r1),P(a,r1)];return`M${p}A${r2} ${r2} 0 0 1 ${q}L${s}A${r1} ${r1} 0 0 0 ${u}Z`};
function mede(n,ang){let g='';NV.forEach((x,i)=>{const a=-90+i*45;g+=`<path d="${arco(a+1.2,a+43.8,150,i===n?252:232)}" fill="${x[1]}" opacity="${i===n?1:.34}"/>`});
 const[x,y]=P(ang,206);g+=`<path d="M300 292L${x.toFixed(1)} ${y.toFixed(1)}" stroke="#1B1512" stroke-width="9" stroke-linecap="round"/><circle cx="300" cy="292" r="19" fill="#1B1512"/><circle cx="300" cy="292" r="7" fill="#FFB52E"/>`;
 $('#av-m').innerHTML=g}
function vai(n){const alvo=-90+n*45+22.5,de=ag,t0=performance.now(),m=++tk;if(rm){ag=alvo;return mede(n,ag)}(function f(t){if(m!==tk)return;const k=Math.min(1,Math.max(0,(t-t0)/750)),e=1-(1-k)**3;ag=de+(alvo-de)*e+Math.sin(k*Math.PI*3)*5*(1-k);mede(n,ag);if(k<1)requestAnimationFrame(f)})(t0)}
function des(){const n=nivel(),x=NV[n];document.querySelectorAll('#av-c button').forEach((b,i)=>b.setAttribute('aria-pressed',i===cs));document.querySelectorAll('#av-q button').forEach(b=>b.setAttribute('aria-pressed',v[+b.dataset.q]===+b.dataset.k));
 $('#av-n').textContent=x[0];$('#av-n').style.color=x[1];$('#av-t').textContent=tx[n];$('#av-p').innerHTML=prov().map(p=>`<li><b>${p[0]}</b><span>${p[1]}</span></li>`).join('');vai(n)}
$('#av-c').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;cs=+b.dataset.i;v=CASO[cs][1].slice();des()});
$('#av-q').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;v[+b.dataset.q]=+b.dataset.k;cs=CASO.findIndex(c=>c[1].join()===v.join());des()});
window.AVALIA={caso:i=>{cs=i;v=CASO[i][1].slice();des()}};des()})();
