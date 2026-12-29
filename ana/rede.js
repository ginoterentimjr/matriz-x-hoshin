(()=>{'use strict';
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;let ant={},ga=[];const M=MOTOR,D=M.D,$=s=>document.querySelector(s),nf=M.nf,cel=innerWidth<700;
const US=D.areas.map((a,i)=>i).slice(1),CO=['#35608F','#B04A1C','#2F6B6F','#7A4E6D','#9A6414','#4F6E44'];
const PT=D.ini.map(i=>US.filter(u=>'RC'.includes(i.raci[u]||'-'))),NP=US.length*(US.length-1)/2;
const PR=[['Todas as metas',D.ref.A],['Melhor conjunto',D.ref.C],['Lista das mais valiosas',D.ref.B]];
const pos=US.map((u,k)=>{const a=-Math.PI/2+k*2*Math.PI/US.length;return[320+Math.cos(a)*(cel?205:215),285+Math.sin(a)*(cel?178:182)]});
let m=PR[0][1];if(cel)$('#rmap').setAttribute('viewBox','-125 20 890 530');
const lig=q=>{const L={};D.ini.forEach((i,k)=>{if(q>>k&1)PT[k].forEach((a,x)=>PT[k].slice(x+1).forEach(b=>{const c=a+'-'+b;(L[c]??=[]).push(k)}))});return L};
const junta=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' e '+a[a.length-1];
function des(){const L=lig(m),ks=Object.keys(L),gr=US.map(u=>ks.filter(k=>k.split('-').map(Number).includes(u)).length),P=M.mede(m),pj=M.lista(m),em=pj.filter(i=>PT[D.ini.indexOf(i)].length>1).length;
 $('#rp').innerHTML=PR.map((p,i)=>`<button data-i="${i}" aria-pressed="${p[1]===m}">${p[0]}</button>`).join('');
 let g='';US.forEach((a,x)=>US.slice(x+1).forEach((b,y)=>{const p=pos[x],q=pos[x+1+y],n=(L[a+'-'+b]||[]).length;g+=n?`<path d="M${p}L${q}" stroke="#E5662C" stroke-opacity="${.55+.15*Math.min(n,3)}" stroke-width="${3+n*4}" stroke-linecap="round" ${ant[a+'-'+b]||rm?'':'pathLength="1" class="traca"'}/>${rm?'':Array.from({length:n},(_,z)=>`<circle r="5" fill="#FFD27A" stroke="#7A3410" stroke-width="1"><animateMotion dur="${2.4+(x*3+y)%4*.35}s" begin="-${(z/n*2.4).toFixed(2)}s" repeatCount="indefinite" path="M${(x+y)%2?p+'L'+q:q+'L'+p}"/></circle>`).join('')}`:`<path d="M${p}L${q}" stroke="#cdbfb0" stroke-width="1.5" stroke-dasharray="2 8" stroke-linecap="round"/>`}));
 US.forEach((u,k)=>{const [x,y]=pos[k],r=34+gr[k]*4,on=gr[k]>0;g+=`<circle ${ga[k]!==gr[k]?'class="no"':''} cx="${x}" cy="${y}" r="${r}" fill="${on?CO[k]:'#fff'}" stroke="${on?'#fff':CO[k]}" stroke-width="4" ${on?'':'stroke-dasharray="5 7"'}/><text x="${x}" y="${y+9}" text-anchor="middle" font-size="27" font-weight="700" fill="${on?'#fff':CO[k]}">${gr[k]}</text><text x="${k%3?x+(k<3?r+12:-r-12):x}" y="${k===0?y-r-12:k===3?y+r+(cel?30:26):y+(cel?9:7)}" text-anchor="${k%3?(k<3?'start':'end'):'middle'}" font-size="${cel?26:20}" font-weight="700" fill="#2A211C" paint-order="stroke" stroke="#fff" stroke-width="6">${D.areas[u]}</text>`});
 $('#rmap').innerHTML=g;ant=L;ga=gr;
 $('#rnum').innerHTML=`<div><b>${ks.length} de ${NP}</b><span>ligações entre unidades</span></div><div><b>${em} de ${pj.length}</b><span>iniciativas com duas ou mais unidades</span></div><div><b>R$ ${nf(P.c,0)} mi</b><span>de custo, com teto de R$ ${nf(D.teto,0)} mi</span></div>`;
 const mx=Math.max(...gr),top=US.filter((u,k)=>gr[k]===mx).map(u=>D.areas[u]),so=US.filter((u,k)=>!gr[k]).map(u=>D.areas[u]);
 let t=!pj.length?'Escolha ao menos uma iniciativa para formar o mapa.':!mx?'As iniciativas escolhidas têm uma única unidade cada. Ainda não há ligação entre elas.':`<b>${junta(top)}</b> ${top.length>1?'têm':'tem'} mais ligações: ${mx} de ${US.length-1} possíveis. ${so.length?`<b>${junta(so)}</b> ${so.length>1?'não participam':'não participa'} de iniciativa conjunta. Convém verificar se essa ausência foi planejada.`:'Todas as unidades participam de alguma iniciativa conjunta.'}`;
 if(pj.length){if(!M.viavel(m))t+=' <b>Atenção:</b> duas das iniciativas dependem da mesma equipe de dados.';if(P.c>D.teto+1e-9)t+=` <b>O custo passa do teto</b> em R$ ${nf(P.c-D.teto,0)} milhões.`;t+=` O conjunto soma ${nf(P.v)} pontos de valor para as metas.`}
 $('#rler').innerHTML=t;
 $('#rch').innerHTML=D.ini.map((i,k)=>`<button data-k="${k}" aria-pressed="${!!(m>>k&1)}">${i.t}</button>`).join('')}
$('#rp').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;m=PR[+b.dataset.i][1];des();$(`#rp button[data-i="${b.dataset.i}"]`).focus({preventScroll:true})});
$('#rch').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;m^=1<<+b.dataset.k;des();$(`#rch button[data-k="${b.dataset.k}"]`).focus({preventScroll:true})});
des()})();
