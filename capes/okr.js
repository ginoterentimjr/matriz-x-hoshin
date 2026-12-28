(()=>{'use strict';
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches,$=s=>document.querySelector(s),cel=innerWidth<700;
const CR=['mede um resultado','tem ponto de partida','tem alvo','a equipe influencia'];
// t: frase; c: critérios atendidos; f: frase reescrita; n: nome curto; d, a: de e para; u: unidade
const OB=[
{n:'Prevenir falhas',o:'Orientar as instituições a tempo de prevenir falhas',k:[
 {t:'Realizar 40 oficinas com as instituições',c:[0,0,1,1],q:'É uma atividade: conta o que a equipe faz.',f:'Elevar de 45% para 75% as instituições que aplicam a orientação depois da oficina',n:'Orientação aplicada',d:45,a:75,u:'%'},
 {t:'Publicar um guia de boas práticas',c:[0,0,0,1],q:'É uma entrega: termina no dia da publicação.',f:'Reduzir de 30% para 15% os pedidos devolvidos para ajuste',n:'Pedidos com ajuste',d:30,a:15,u:'%'},
 {t:'Elevar de 52% para 80% as dúvidas respondidas em cinco dias',c:[1,1,1,1],q:'Já está completo.',n:'Dúvidas em cinco dias',d:52,a:80,u:'%'},
 {t:'Aproximar a fundação das instituições de menor porte',c:[0,0,0,1],q:'É uma intenção: ainda falta dizer como se mede.',f:'Elevar de 60 para 110 as instituições de menor porte atendidas no ano',n:'Menor porte',d:60,a:110,u:''},
 {t:'Melhorar a nota do país em um índice internacional',c:[1,0,0,0],q:'Depende de muitos atores além da equipe.',f:'Elevar de 40% para 70% os planos de melhoria concluídos no prazo',n:'Planos concluídos',d:40,a:70,u:'%'}]},
{n:'Decidir com dados',o:'Avaliar com apoio em dados confiáveis',k:[
 {t:'Contratar uma plataforma de dados',c:[0,0,0,1],q:'É um meio: o resultado aparece no uso.',f:'Elevar de 35% para 70% as avaliações apoiadas em dados',n:'Avaliações com dados',d:35,a:70,u:'%'},
 {t:'Reduzir de 90 para 60 dias uma avaliação anual',c:[1,1,1,1],q:'Já está completo.',n:'Duração da avaliação',d:90,a:60,u:' dias'},
 {t:'Treinar 100 analistas em análise de dados',c:[0,0,1,1],q:'Conta participantes, e a prática fica de fora.',f:'Elevar de 20% para 60% os analistas que usam análise de dados todo mês',n:'Uso mensal de análise',d:20,a:60,u:'%'},
 {t:'Preparar as bases com mais rapidez',c:[1,0,0,1],q:'A direção está clara. Faltam o ponto de partida e o alvo.',f:'Reduzir de 12 para 5 dias o preparo das bases de cada avaliação',n:'Preparo das bases',d:12,a:5,u:' dias'},
 {t:'Ter os melhores painéis do país',c:[0,0,0,0],q:'É uma ambição: falta traduzi-la em medida.',f:'Elevar de 3 para 9 as áreas que consultam o painel toda semana',n:'Áreas que usam o painel',d:3,a:9,u:''}]},
{n:'Desenvolver pessoas',o:'Desenvolver quem trabalha na fundação',k:[
 {t:'Oferecer 12 cursos por ano',c:[0,0,1,1],q:'Conta a oferta. O aprendizado aparece no trabalho.',f:'Elevar de 38% para 70% quem aplica o curso no trabalho em 60 dias',n:'Aplicação no trabalho',d:38,a:70,u:'%'},
 {t:'Criar um programa de mentoria',c:[0,0,0,1],q:'É uma entrega: abre caminho para o resultado.',f:'Elevar de 50% para 80% os novos gestores com devolutiva mensal',n:'Devolutiva mensal',d:50,a:80,u:'%'},
 {t:'Elevar de 45% para 75% as equipes com conversa mensal de desenvolvimento',c:[1,1,1,1],q:'Já está completo.',n:'Conversa mensal',d:45,a:75,u:'%'},
 {t:'Melhorar a cooperação entre áreas',c:[1,0,0,1],q:'A direção está clara. Faltam o ponto de partida e o alvo.',f:'Elevar de 5 para 20 as trocas temporárias entre equipes',n:'Trocas entre equipes',d:5,a:20,u:''},
 {t:'Ser referência nacional em gestão de pessoas',c:[0,0,0,0],q:'É uma ambição: falta traduzi-la em medida.',f:'Elevar de 60% para 80% quem recomenda a fundação como lugar de trabalho',n:'Recomendação interna',d:60,a:80,u:'%'}]}];
const SEM=['1º semestre de 2028','2º semestre de 2028','1º semestre de 2029','2º semestre de 2029'],TR=[[.2,.46,.78,1],[.08,.2,.44,.7],[.34,.58,.8,1],[.12,.36,.66,.94],[.26,.4,.52,.66]];
const RA=[214,172,128,82,26],AN=[-42,205,48],TX=[66,-66,62],TY=[-48,-48,54],CO=['#E5662C','#35608F','#4F6E44'];
let ob=0,sel=[{i:0,ok:0,s:0},{i:2,ok:0,s:1}],tp=1,av='';
const cr=x=>x.ok?[1,1,1,1]:OB[ob].k[x.i].c,nt=x=>cr(x).reduce((a,b)=>a+b,0),pos=x=>{const r=RA[nt(x)],a=(AN[x.s]+x.i*5)*Math.PI/180;return[300+r*Math.cos(a),262+r*Math.sin(a)]};
const fr=x=>x.ok?OB[ob].k[x.i].f:OB[ob].k[x.i].t,val=v=>String(Math.round(v)).replace('.',',');
function palco(){const F=[[238,'#1B1512'],[193,'#FBEEE5'],[150,'#2F6B6F'],[105,'#C9A24D'],[56,'#B04A1C']];
 $('#ok-svg').innerHTML=`<g>${F.map(([r,c],i)=>`<circle cx="300" cy="262" r="${r}" fill="${c}" ${i===1?'stroke="#1B1512" stroke-opacity=".15"':''}/>`).join('')}</g><circle cx="300" cy="262" r="238" fill="none" stroke="#C9A24D" stroke-width="3"/>${rm?'':'<circle cx="300" cy="262" r="56" class="anel" stroke="#FFB52E" stroke-width="4"/>'}<g text-anchor="middle" font-size="${cel?26:19}" font-weight="700">${[[4,34,'#fff'],[3,80,'#1B1512'],[2,128,'#fff'],[1,172,'#1B1512'],[0,215,'#fff']].map(([n,r,c])=>`<text x="300" y="${262+r+7}" fill="${c}">${n}</text>`).join('')}</g><text x="300" y="527" text-anchor="middle" font-size="${cel?24:18}" font-weight="700" fill="#2A211C">critérios atendidos em cada anel</text><g id="ok-fl"></g>`}
function flechas(novo){let g='';sel.forEach(x=>{const[a,b]=pos(x),c=CO[x.s],dir=x.s===1?-1:1,cx=a+TX[x.s],cy=b+TY[x.s];
  g+=`<g data-i="${x.i}" class="${!rm&&novo===x.i?'voa':''}" style="--vx:${dir*230}px;--vy:${x.s===2?170:-170}px"><path d="M${cx} ${cy}L${a} ${b}" stroke="#1B1512" stroke-width="12" stroke-linecap="round"/><path d="M${cx} ${cy}L${a} ${b}" stroke="#fff" stroke-width="7" stroke-linecap="round"/><circle cx="${a}" cy="${b}" r="8" fill="#1B1512" stroke="#fff" stroke-width="3"/><circle cx="${cx}" cy="${cy}" r="${cel?28:23}" fill="${c}" stroke="#fff" stroke-width="4"/><text x="${cx}" y="${cy+(cel?10:8)}" text-anchor="middle" font-size="${cel?29:23}" font-weight="700" fill="#fff">${x.s+1}</text></g>`});$('#ok-fl').innerHTML=g}
function des(novo){const O=OB[ob];
 $('#ok-ob').innerHTML=OB.map((o,i)=>`<button data-i="${i}" aria-pressed="${i===ob}">${o.n}</button>`).join('');$('#ok-o').textContent=O.o;
 $('#ok-ls').innerHTML=O.k.map((k,i)=>{const x=sel.find(y=>y.i===i);return`<button data-i="${i}" aria-pressed="${!!x}" style="--c:${x?CO[x.s]:'#cfd8c8'}"><i>${x?x.s+1:'+'}</i>${k.t}</button>`}).join('');
 $('#ok-av').textContent=av||'Escolha até três frases. Quanto mais critérios a frase atende, mais perto do centro ela chega.';
 $('#ok-sel').innerHTML=sel.length?[...sel].sort((a,b)=>a.s-b.s).map(x=>{const k=O.k[x.i],n=nt(x),c=cr(x);return`<li style="--c:${CO[x.s]}" class="${x.ok?'novo':''}"><b class="n">${x.s+1}</b><div><p class="f">${fr(x)}</p><div class="cks">${CR.map((q,j)=>`<span class="${c[j]?'s':''}">${c[j]?'✓ ':''}${q}</span>`).join('')}</div>${x.ok?'<p class="q">Agora a frase mostra o que muda, de onde parte e aonde chega.</p>':`<p class="q">${k.q}</p>`}${n<4?`<button data-r="${x.i}">Reescrever como resultado-chave</button>`:''}</div></li>`}).join(''):'<li class="vz">Escolha uma frase da lista para começar.</li>';
 flechas(novo);ciclo()}
function ciclo(){const O=OB[ob],es=(tp+1)/4;$('#ok-tv').textContent=SEM[tp];$('#ok-t').value=tp;let bem=0,mal=0,sm=0;
 $('#ok-cy').innerHTML=[...sel].sort((a,b)=>a.s-b.s).map(x=>{const k=O.k[x.i];if(nt(x)<4){sm++;return`<li style="--c:${CO[x.s]}" class="sm"><b class="n">${x.s+1}</b><div><p class="f">${k.t}</p><p class="q">Sem medida para acompanhar: reescreva a frase para ver o avanço.</p></div></li>`}
  const p=TR[x.i][tp],v=k.d+(k.a-k.d)*p,ok=p>=es*.82;ok?bem++:mal++;
  return`<li style="--c:${CO[x.s]}"><b class="n">${x.s+1}</b><div><p class="f">${k.n}: <strong>${val(v)}${k.u}</strong> <small>de ${k.d}${k.u==='%'?'%':''} para ${k.a}${k.u}</small></p><div class="bar"><i style="width:${Math.min(100,p*100).toFixed(0)}%"></i><u style="left:${es*100}%"></u></div><p class="q ${ok?'bo':'at'}">${ok?'No ritmo previsto':'Abaixo do ritmo previsto: pede conversa'}</p></div></li>`}).join('')||'<li class="vz">Os resultados-chave escolhidos aparecem aqui.</li>';
 const u=tp===3;$('#ok-rd').innerHTML=mal?`<b>${mal===1?'Um resultado-chave pede':mal+' resultados-chave pedem'} conversa.</b> ${u?'Que aprendizado o próximo plano aproveita?':'O que a equipe precisa mudar, e de que apoio precisa da direção?'}`:bem?`<b>${u?'O ciclo termina com o rumo confirmado.':'O plano segue no ritmo.'}</b> ${u?'Que alvo o próximo plano pode assumir?':'Que prática vale compartilhar com as outras equipes?'}`:'<b>Ainda não há o que acompanhar.</b> A reunião começa quando a frase ganha medida.'}
palco();des();
$('#ok-ob').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;ob=+b.dataset.i;sel=[{i:0,ok:0,s:0},{i:[2,1,2][ob],ok:0,s:1}];av='';des();$(`#ok-ob [data-i="${ob}"]`).focus({preventScroll:true})});
$('#ok-ls').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.i,p=sel.findIndex(x=>x.i===i);av='';let novo;if(p>=0)sel.splice(p,1);else if(sel.length===3)av='Três por objetivo já bastam. Retire uma frase para incluir outra.';else{const s=[0,1,2].find(s=>!sel.some(x=>x.s===s));sel.push({i,ok:0,s});novo=i}des(novo);$(`#ok-ls [data-i="${i}"]`).focus({preventScroll:true})});
$('#ok-sel').addEventListener('click',e=>{const b=e.target.closest('[data-r]');if(!b)return;const x=sel.find(y=>y.i===+b.dataset.r);x.ok=1;av='';des(x.i)});
$('#ok-t').addEventListener('input',e=>{tp=+e.target.value;ciclo()});
})();
