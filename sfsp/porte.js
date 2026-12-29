/* Porte e aprovação: leitura didática dos arts. 9º a 12, 16, 19 e 20 da Portaria SF nº 246/2026. Projetos fictícios. */
(()=>{'use strict';
const $=s=>document.querySelector(s),cel=innerWidth<700;
const CV=[10,15,20,30,40,50,60,70,80,90,100,110,120,140,160,180,200,220,240,260,280,300,320,340,350,360,380,400,410,420,450,500,550,600,700,800,900,1000,1200];
// projeto fictício, custo (R$ mil), TI, aumento de custo %, aumento de prazo %, escopo alterado
const D=[['Integração de cadastros',350,1,20,10,0],['Painel de pedidos',60,1,0,0,0],['Reorganização do atendimento',180,0,15,40,0],['Portal de serviços digitais',900,1,10,0,0],['Revisão de um manual',15,0,0,0,0]];
const PO=[
{n:'Ação operacional',f:'abaixo de R$ 20 mil',c:'#6E6259',a:'Tratamento como atividade operacional ou de rotina',l:'Rotina'},
{n:'Pequeno porte',f:'de R$ 20 mil a R$ 100 mil',c:'#4F6E44',a:'Gestor de negócio',t:'Gestor de negócio e Líder técnico',l:'Pequeno'},
{n:'Médio porte',f:'acima de R$ 100 mil, até R$ 400 mil',c:'#9A6414',a:'Gestor das macroáreas envolvidas',t:'Gestor das macroáreas envolvidas e Coordenador de TI',l:'Médio'},
{n:'Grande porte',f:'acima de R$ 400 mil',c:'#B04A1C',a:'Comitê de Governança Operacional',t:'Comitê de Governança Operacional',l:'Grande'}];
const QA=[[],['Gestor','de negócio'],['Gestor das','macroáreas','envolvidas'],['Comitê de','Governança','Operacional']];
let k=0,V=D.map(d=>d.slice(1));
const porte=v=>v<20?0:v<=100?1:v<=400?2:3;
const quem=(p,ti)=>ti&&PO[p].t?PO[p].t:PO[p].a;
const R=v=>v>=1000?`R$ ${(v/1000).toLocaleString('pt-BR',{minimumFractionDigits:1,maximumFractionDigits:2})} mi`:`R$ ${v.toLocaleString('pt-BR',{maximumFractionDigits:1})} mil`;
function ler(v,ti,ac,ap,es){const p=porte(v),nv=Math.round(v*(100+ac))/100,q=porte(nv),muda=ac>0||ap>0||es;
 const doc=!p?'A iniciativa não segue o ciclo de projetos.':p===1?(ti?'O registro na ferramenta própria dispensa o TAP.':'TAP em versão simplificada, recomendada para este porte.'):p===2?'TAP em versão simplificada, apresentado em reunião à autoridade competente.':'TAP completo, apresentado em reunião ao Comitê.';
 let m;
 if(!p&&!q)m={ok:1,t:'Sem projeto a aprovar',d:'O valor permanece abaixo de R$ 20 mil.'};
 else if(!muda)m={ok:1,t:'Sem alteração',d:'O projeto segue como foi aprovado.'};
 else{const mot=[];if(q!==p)mot.push(`o custo passa a ${R(nv)} e muda o porte`);if(ac>25)mot.push('o aumento de custo supera 25%');if(ap>25)mot.push('o aumento de prazo supera 25%');if(es)mot.push('o escopo muda de forma relevante');
  m=mot.length?{ok:0,t:'Nova aprovação',d:`Motivo: ${mot.length>1?mot.slice(0,-1).join(', ')+' e '+mot[mot.length-1]:mot[0]}. Porte resultante: ${PO[q].n.toLowerCase()}.`}:{ok:1,t:'Segue sem nova aprovação',d:`Custo de ${R(nv)}. Os aumentos estão no limite de 25%, com o mesmo porte e o mesmo escopo.`}}
 return{p,q,nv,quem:p?quem(p,ti):PO[0].a,doc,m}}
// eixo com quatro colunas de mesma largura
const LI=[[0,20],[20,100],[100,400],[400,1300]],X0=20,CW=180;
const px=v=>{const i=v<20?0:v<=100?1:v<=400?2:3,[a,b]=LI[i];return X0+i*CW+(Math.min(v,b)-a)/(b-a)*(CW-22)+8};
function des(){const [v,ti,ac,ap,es]=V[k],z=ler(v,ti,ac,ap,es),H=cel?700:745,yb=H-(cel?120:112);let g='';
 PO.forEach((o,i)=>{const on=i===z.p,no=i===z.q&&z.q!==z.p,h=(cel?[110,220,330,440]:[125,260,395,530])[i],x=X0+i*CW;
  g+=`<rect x="${x+4}" y="${yb-h}" width="${CW-8}" height="${h}" rx="12" fill="${o.c}" fill-opacity="${on?1:no?.62:.24}"/><text x="${x+CW/2}" y="${yb-h+(cel?42:36)}" text-anchor="middle" font-size="${cel?28:21}" font-weight="700" fill="${on||no?'#fff':'#2A211C'}">${o.l}</text>`+(cel?'':`<text x="${x+CW/2}" y="${yb-h+60}" text-anchor="middle" font-size="15" fill="${on||no?'#fff':'#4b3f36'}">${['abaixo de R$ 20 mil','até R$ 100 mil','até R$ 400 mil','acima de R$ 400 mil'][i]}</text>`+(i?`<path d="M${x+26} ${yb-h+76}H${x+CW-26}" stroke="${on||no?'#fff':'#2A211C'}" stroke-opacity=".45"/>`+QA[i].map((t,n)=>`<text x="${x+CW/2}" y="${yb-h+102+n*21}" text-anchor="middle" font-size="15.5" font-weight="600" fill="${on||no?'#fff':'#2A211C'}">${t}</text>`).join(''):''))});
 const a=px(v),b=px(z.nv),y=yb+(cel?34:30);
 g+=`<path d="M${X0} ${yb+2}H${X0+4*CW}" stroke="#2A211C" stroke-width="2"/>`;
 if(z.nv!==v)g+=`<path d="M${a} ${y}H${b-9}" stroke="#B04A1C" stroke-width="5" stroke-linecap="round"/><path d="M${b-14} ${y-9}L${b-2} ${y}L${b-14} ${y+9}" fill="none" stroke="#B04A1C" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
 g+=`<circle cx="${a}" cy="${y}" r="${cel?13:11}" fill="#1B1512" stroke="#fff" stroke-width="3"/>`;
 const f=cel?26:17,tx=Math.max(X0+(cel?100:70),Math.min(X0+4*CW-(cel?275:180),a));
 g+=`<text x="${tx}" y="${y+(cel?48:38)}" text-anchor="middle" font-size="${f}" font-weight="700" fill="#2A211C">${R(v)}</text>`+(z.nv!==v?`<text x="${Math.min(X0+4*CW-(cel?95:70),Math.max(b,tx+(cel?210:150)))}" y="${y+(cel?48:38)}" text-anchor="middle" font-size="${f}" font-weight="700" fill="#B04A1C">${R(z.nv)}</text>`:'');
 if(!cel)g+=`<text x="${X0}" y="26" font-size="16" font-weight="700" fill="#2A211C">Porte conforme o custo estimado, e quem aprova</text>`;
 const s=$('#po-g');s.setAttribute('viewBox',`0 0 760 ${H}`);s.innerHTML=g;s.setAttribute('aria-label',`${PO[z.p].n}, com custo de ${R(v)}`);
 $('#po-b').innerHTML=D.map((d,j)=>`<button type="button" data-i="${j}" aria-pressed="${j===k}">${d[0]}</button>`).join('');
 $('#po0').value=CV.indexOf(v);$('#poo0').textContent=R(v);$('#po1').value=ac;$('#poo1').textContent=ac+'%';$('#po2').value=ap;$('#poo2').textContent=ap+'%';
 [['#po-t',ti,'Projeto de TI'],['#po-e',es,'Escopo alterado']].forEach(([q,on,t])=>{$(q).setAttribute('aria-pressed',!!on);$(q).textContent=`${t}: ${on?'sim':'não'}`});
 const c=$('#po-r');c.style.setProperty('--k',PO[z.p].c);
 c.innerHTML=`<small>${PO[z.p].f}</small><b>${PO[z.p].n}</b><p><b>${z.p?'Aprovação':'Encaminhamento'}:</b> ${z.quem}.</p><p><b>Documento:</b> ${z.doc}</p><p><b>${z.m.t}.</b> ${z.m.d}</p>`}
const L=[['Custo estimado',0,CV.length-1,1],['Aumento de custo',0,50,5],['Aumento de prazo',0,50,5]];
$('#po-c').innerHTML=L.map((t,j)=>`<label for="po${j}">${t[0]}<output id="poo${j}" for="po${j}"></output></label><input type="range" id="po${j}" min="${t[1]}" max="${t[2]}" step="${t[3]}">`).join('');
$('#po-b').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;k=+b.dataset.i;des();$(`#po-b button[data-i="${k}"]`).focus({preventScroll:true})});
$('#po-c').addEventListener('input',e=>{const j=+e.target.id.slice(2),x=+e.target.value;V[k][[0,2,3][j]]=j?x:CV[x];des()});
$('#po-t').addEventListener('click',()=>{V[k][1]=V[k][1]?0:1;des()});$('#po-e').addEventListener('click',()=>{V[k][4]=V[k][4]?0:1;des()});
des();window.PORTE={D,PO,ler,porte,CV};
})();
