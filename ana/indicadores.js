/* Leitura de indicadores: gráfico de comportamento do processo (XmR). Limites calculados com os 12 primeiros meses. Dados fictícios. */
(()=>{'use strict';
const $=s=>document.querySelector(s),B=12,cel=innerWidth<700;
// nome, unidade, meta, sentido (1 maior é melhor), casas, série de 20 meses, faixa do controle
const I=[
['Estações hidrológicas em operação','%',85,1,[91,93,90,92,94,91,93,92,90,93,91,92,93,91,92,94,92,91,93,90],[70,100]],
['Pedidos decididos no prazo','%',85,1,[60,64,58,62,66,61,57,63,65,60,62,59,63,61,58,64,60,62,57,65],[40,95]],
['Reguladores locais orientados','por mês',35,1,[45,49,44,48,46,50,45,47,49,44,48,46,47,50,46,48,45,47,44,31],[20,65]],
['Prazo médio do relatório de vistoria','dias',110,-1,[121,117,124,119,116,122,118,125,120,117,123,119,113,111,114,110,112,109,111,108],[90,140]]];
let k=0;const V=I.map(i=>i[4].slice()),L=I.map(i=>{const b=i[4].slice(0,B),m=b.reduce((a,c)=>a+c,0)/B,r=b.slice(1).reduce((a,c,j)=>a+Math.abs(c-b[j]),0)/(B-1);return{m,hi:i[1]==='%'?Math.min(100,m+2.66*r):m+2.66*r,lo:m-2.66*r}});
const n1=x=>x.toLocaleString('pt-BR',{minimumFractionDigits:0,maximumFractionDigits:1});
function ler(k){const v=V[k],l=L[k],i=I[k],s=i[3],u=v.length-1,R=v.slice(B),fora=v[u]>l.hi+1e-9||v[u]<l.lo-1e-9,ac=R.every(x=>x>l.m),ab=R.every(x=>x<l.m),bom=fora?(v[u]>l.hi?1:-1)*s>0:(ac?1:-1)*s>0,sinal=fora||ac||ab;
 const at=s>0?l.lo>=i[2]:l.hi<=i[2];
 if(sinal)return bom?{t:'fav',n:'Sinal favorável',d:fora?'O valor do mês está fora dos limites, no sentido desejado.':'Os oito últimos meses estão do mesmo lado da média, no sentido desejado.',a:'Registrar a causa e consolidar',e:'Identificar o que mudou, manter a prática e recalcular os limites.'}:{t:'des',n:'Sinal desfavorável',d:fora?'O valor do mês está fora dos limites.':'Os oito últimos meses estão do mesmo lado da média.',a:'Investigar a causa',e:'Verificar o que mudou no período, com responsável e prazo para a resposta.'};
 return at?{t:'est',n:'Variação esperada',d:'O valor do mês está dentro dos limites, e os limites atendem à meta.',a:'Manter e acompanhar',e:'Nenhuma justificativa adicional é necessária. A reunião avança para o próximo item.'}:{t:'rev',n:'Variação esperada, meta não assegurada',d:'O valor do mês está dentro dos limites, mas o processo atual não assegura a meta.',a:'Rever o processo',e:'Propor uma iniciativa que mude o processo, com recursos e responsável.'}}
const CO={fav:'#4F6E44',des:'#B04A1C',est:'#35608F',rev:'#9A6414'};
function des(){const i=I[k],v=V[k],l=L[k],[lo,hi]=i[5],H=cel?520:560,x0=cel?74:60,x1=cel?742:618,y0=20,y1=cel?440:490,X=j=>x0+(j+.5)/20*(x1-x0),Y=q=>y1-(q-lo)/(hi-lo)*(y1-y0),f=cel?24:15,z=ler(k),u=19,sp=i[1]==='%'?'%':'';
 let g=`<rect x="${x0}" y="${y0}" width="${x1-x0}" height="${y1-y0}" rx="8" fill="#fff"/><rect x="${x0}" y="${Y(l.hi)}" width="${x1-x0}" height="${Y(l.lo)-Y(l.hi)}" fill="#35608F" fill-opacity=".13"/>`;
 const st=(hi-lo)<=30?5:10;for(let q=Math.ceil(lo/st)*st;q<=hi;q+=st*(cel?2:1))g+=`<text x="${x0-8}" y="${Y(q)+f*.35}" text-anchor="end" font-size="${f}" fill="#5b4d43">${q}</text><path d="M${x0} ${Y(q)}H${x1}" stroke="#2A211C" stroke-opacity=".07"/>`;
 g+=`<path d="M${X(B-.5)} ${y0}V${y1}" stroke="#8d8178" stroke-dasharray="3 6"/>`;
 [[l.hi,'Limite superior'],[l.m,'Média'],[l.lo,'Limite inferior']].forEach(([q,t],n)=>g+=`<path d="M${x0} ${Y(q)}H${x1}" stroke="#35608F" stroke-width="${n===1?2.4:2}" ${n===1?'':'stroke-dasharray="9 6"'}/>`);
 if(!cel){const R=[[l.hi,'Limite superior','#35608F'],[l.m,'Média','#35608F'],[l.lo,'Limite inferior','#35608F'],[i[2],'Meta','#3E5A35']].map(a=>[...a,Y(a[0])]).sort((a,b)=>a[3]-b[3]);for(let n=1;n<4;n++)R[n][3]=Math.max(R[n][3],R[n-1][3]+38);const ex=R[3][3]-(y1-12);if(ex>0)for(let n=3,c=y1-12;n>=0;n--){R[n][3]=Math.min(R[n][3],c);c=R[n][3]-38}
 g+=R.map(a=>`<text x="${x1+12}" y="${a[3]-3}" font-size="15.5" font-weight="700" fill="${a[2]}">${a[1]}</text><text x="${x1+12}" y="${a[3]+15}" font-size="15.5" fill="${a[2]}">${n1(a[0])}${sp}</text>`).join('')}
 g+=`<path d="M${x0} ${Y(i[2])}H${x1}" stroke="#4F6E44" stroke-width="3.4"/>`+(cel?`<text x="${x0+10}" y="${Y(i[2])+(i[3]>0&&Y(i[2])>Y(l.lo)-4?28:-10)}" text-anchor="start" font-size="${f}" font-weight="700" fill="#3E5A35" paint-order="stroke" stroke="#fff" stroke-width="5">Meta: ${i[2]}${sp}</text>`:'')+``;
 g+=`<path d="M${v.map((q,j)=>X(j).toFixed(1)+' '+Y(q).toFixed(1)).join('L')}" fill="none" stroke="#2A211C" stroke-width="2.4" stroke-linejoin="round"/>`+v.map((q,j)=>`<circle cx="${X(j)}" cy="${Y(q)}" r="${j===u?(cel?12:10):(cel?6:5)}" fill="${j===u?CO[z.t]:j>=B&&/oito/.test(z.d)?CO[z.t]:'#2A211C'}" ${j===u?'stroke="#fff" stroke-width="3"':''}/>`).join('');
 g+=`<text x="${(x0+X(B-.5))/2}" y="${y1+(cel?30:24)}" text-anchor="middle" font-size="${f}" fill="#5b4d43">${cel?'12 meses de referência':'12 meses usados no cálculo dos limites'}</text><text x="${(x1+X(B-.5))/2}" y="${y1+(cel?30:24)}" text-anchor="middle" font-size="${f}" fill="#5b4d43">${cel?'Últimos 8':'Oito meses seguintes'}</text><text x="${(x0+x1)/2}" y="${y1+(cel?64:50)}" text-anchor="middle" font-size="${f}" font-weight="700" fill="#2A211C">${i[0]} (${i[1]})</text>`;
 $('#in-g').innerHTML=g;$('#in-g').setAttribute('aria-label',`${i[0]}: média ${n1(l.m)}, limites de ${n1(l.lo)} a ${n1(l.hi)}, valor do mês ${v[u]}`);
 $('#in-b').innerHTML=I.map((q,j)=>`<button type="button" data-i="${j}" aria-pressed="${j===k}">${q[0]}</button>`).join('');
 const df=v[u]-v[u-1],r=$('#in-r');r.min=lo;r.max=hi;r.value=v[u];$('#in-o').textContent=v[u]+(sp||' '+i[1]);
 $('#in-a').innerHTML=df===0?'O valor repete o do mês anterior.':`${df>0?'Aumento':'Redução'} de <b>${Math.abs(df)} ${sp?(Math.abs(df)===1?'ponto percentual':'pontos percentuais'):i[1]==='dias'?(Math.abs(df)===1?'dia':'dias'):(Math.abs(df)===1?'regulador':'reguladores')}</b> em relação ao mês anterior. Dois valores não bastam para separar variação esperada e mudança.`;
 const c=$('#in-c');c.style.setProperty('--k',CO[z.t]);c.innerHTML=`<small>${z.n}</small><b>${z.a}</b><p>${z.d} ${z.e}</p>`}
$('#in-b').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;k=+b.dataset.i;des();$(`#in-b button[data-i="${k}"]`).focus({preventScroll:true})});
$('#in-r').addEventListener('input',e=>{V[k][19]=+e.target.value;des()});$('#in-z').addEventListener('click',()=>{V[k]=I[k][4].slice();des()});
$('#in-g').setAttribute('viewBox',cel?'0 0 760 520':'0 0 760 560');des();window.INDIC={I,L,V,ler,vai:j=>{k=j;des()}};
})();
