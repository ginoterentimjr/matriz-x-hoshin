/* Composição de um índice: pesos e forma de cálculo mudam a ordem dos programas com os mesmos resultados. Dados fictícios.
   Média aritmética: soma de peso x valor. Média geométrica: produto dos valores elevados aos pesos. */
(()=>{'use strict';
const $=s=>document.querySelector(s),cel=innerWidth<700,rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const C=['Prazo','Alcance','Qualidade','Economia'],CC=['#8FB8E8','#FFD27A','#F6B2C4','#B9D8A8'];
const G=[['Produção',[95,90,40,90]],['Formação',[78,76,77,75]],['Difusão',[60,95,80,70]],['Acervo',[85,55,90,72]]];
const PS=[['Iguais',[.25,.25,.25,.25]],['Alcance maior',[.2,.4,.2,.2]],['Qualidade maior',[.2,.2,.4,.2]]],FM=[['Média aritmética','a'],['Média geométrica','g']];
const z=()=>G.map(g=>g[1].slice());let S={p:0,f:0,k:0,v:z()},tk=0,ANT=null;
const ind=(v,p,f)=>f?Math.exp(v.reduce((a,x,i)=>a+PS[p][1][i]*Math.log(x),0)):v.reduce((a,x,i)=>a+PS[p][1][i]*x,0);
function calc(s){const x=s.v.map(v=>ind(v,s.p,s.f)),o=x.map((_,i)=>i).sort((a,b)=>x[b]-x[a]||a-b),r1=q=>Math.round(q*10)/10,pos=x.map(q=>1+x.filter(y=>r1(y)>r1(q)).length),t=o.filter(i=>pos[i]===1);return{x,o,pos,t}}
const n1=x=>x.toLocaleString('pt-BR',{minimumFractionDigits:1,maximumFractionDigits:1}),L=t=>t.length>1?t.slice(0,-1).map(i=>G[i][0]).join(', ')+' e '+G[t[t.length-1]][0]:G[t[0]][0];
const W=cel?600:900,H=cel?922:904,x0=18,x1=W-18,RH=(H-(cel?120:100))/4,D=27,X=v=>x0+v/100*(x1-x0);
function graf(k){const r=calc(S),a=ANT||r,fs=cel?22:23;let g=`<rect width="${W}" height="${RH*4+18}" fill="#120d0a" fill-opacity=".76" rx="10"/>`;
 G.forEach((q,i)=>{const y=14+i*RH,um=r.pos[i]===1,v=a.x[i]+(r.x[i]-a.x[i])*k,co=um?'#E5662C':'#3F7A80',yb=y+38,ya=y+(cel?104:103);
  g+=(i?`<path d="M${x0} ${y-4}H${x1}" stroke="#ffffff22"/>`:'')+`<text x="${x0}" y="${y+26}" font-size="${fs}" font-weight="700" fill="#fff">${q[0]}</text><text x="${x1}" y="${y+26}" text-anchor="end" font-size="${fs}" font-weight="${um?700:400}" fill="${um?'#FFB27E':'#F3E3D6'}">${r.pos[i]}º lugar</text>`
  +`<rect x="${x0}" y="${yb}" width="${x1-x0}" height="38" rx="6" fill="#ffffff14"/><rect x="${x0}" y="${yb}" width="${X(v)-x0}" height="38" rx="6" fill="${co}"/><text x="${x0+12}" y="${yb+27}" font-size="${fs+1}" font-weight="700" fill="#fff">${n1(v)}</text>`
  +`<path d="M${x0} ${ya}H${x1}" stroke="#ffffff40" stroke-width="2"/>`;
  const R=S.v[i].map((c,j)=>[X(c),j,c]).sort((a,b)=>a[0]-b[0]);const nv=[];R.forEach(p=>{let l=0;while(nv.some(u=>u[1]===l&&Math.abs(u[0]-p[0])<(cel?30:32)))l++;nv.push([p[0],l]);p.push(l)});
  R.forEach(([x,j,c,l])=>{const d=cel?13:14;g+=`<g transform="translate(${x} ${ya+l*D})"><circle r="${d}" fill="${CC[j]}" stroke="#120d0a" stroke-width="2"/><text y="${d*.52}" text-anchor="middle" font-size="${cel?18:18}" font-weight="700" fill="#2A211C">${C[j][0]}</text></g>`})});
 const yl=RH*4+(cel?52:54);g+=(cel?[0,1,2,3].map(j=>[x0+(j%2)*290,yl+Math.floor(j/2)*36,j]):[0,1,2,3].map(j=>[x0+j*216,yl,j])).map(([x,y,j])=>`<circle cx="${x+14}" cy="${y}" r="14" fill="${CC[j]}"/><text x="${x+14}" y="${y+7}" text-anchor="middle" font-size="19" font-weight="700" fill="#2A211C">${C[j][0]}</text><text x="${x+37}" y="${y+8}" font-size="${fs}" fill="#fff">${C[j]}</text>`).join('');$('#ix-s').innerHTML=g}
const BA=calc(S);
function texto(){const r=calc(S),l=r.t,ex=JSON.stringify(S.v)===JSON.stringify(z()),seg=r.o.find(i=>r.pos[i]>1),df=seg===undefined?0:Math.round(r.x[l[0]]*10)/10-Math.round(r.x[seg]*10)/10;
 $('#ix-k').innerHTML=[['Primeiro lugar',l.length>2?'Empate':L(l),'#B04A1C'],['Índice',n1(r.x[l[0]]),'#4F6E44'],['Diferença para o seguinte',n1(df),'#35608F']].map(k=>`<div style="--c:${k[2]}"><span>${k[0]}</span><b>${k[1]}</b></div>`).join('');
 let t,p;const um=l.length===1,mv=S.v[l[0]],mi=mv.indexOf(Math.min(...mv)),mn=mv[mi],W0=['Os quatro componentes têm o mesmo peso.','O alcance vale 40%, e os demais valem 20% cada um.','A qualidade vale 40%, e os demais valem 20% cada um.'][S.p],F0=S.f?'A média geométrica reduz o índice de quem tem um componente baixo.':'Na média aritmética, um valor alto compensa um valor baixo.';
 if(ex&&!S.p&&!S.f){t='A Produção aparece em primeiro lugar';p='O índice de 78,8 não mostra que a qualidade está em 40. Mude os pesos ou a forma de cálculo e compare a ordem.'}
 else if(!um){t=`${L(l)} dividem o primeiro lugar`;p=`${W0} ${F0}`}
 else if(ex){t=BA.t[0]===l[0]?`A ${G[l[0]][0]} continua em primeiro lugar`:`${l[0]===3?'O':'A'} ${G[l[0]][0]} passa ao primeiro lugar`;p=`Os resultados dos programas são os mesmos. ${W0} ${F0}`}
 else{t=`${l[0]===3?'O':'A'} ${G[l[0]][0]} fica em primeiro lugar`;p=`${W0} ${F0} O componente mais baixo ${l[0]===3?'do':'da'} ${G[l[0]][0]} é ${C[mi].toLowerCase()}, com ${mn}.`}
 $('#ix-x').innerHTML=`<small>Leitura do resultado</small><b>${t}</b><p>${p}</p>`;
 const B=(id,A,n)=>$(id).innerHTML=A.map((q,i)=>`<button type="button" data-i="${i}" aria-pressed="${i===n}">${q[0]}</button>`).join('');B('#ix-d',PS,S.p);B('#ix-w',FM,S.f);B('#ix-g',G,S.k);
 $('#ix-l').innerHTML=C.map((c,j)=>`<li style="--c:${['#35608F','#9A6414','#8E3B50','#4F6E44'][j]}"><i>${S.v[S.k][j]}</i><div><b>${c}</b><span>Peso de ${Math.round(PS[S.p][1][j]*100)}%</span></div><button type="button" data-j="${j}" data-d="-5" ${S.v[S.k][j]>10?'':'disabled'} aria-label="Reduzir ${c.toLowerCase()} até 5 pontos"><svg viewBox="0 0 24 24"><path d="M6 12h12"/></svg></button><button type="button" data-j="${j}" data-d="5" ${S.v[S.k][j]<100?'':'disabled'} aria-label="Aumentar ${c.toLowerCase()} até 5 pontos"><svg viewBox="0 0 24 24"><path d="M6 12h12M12 6v12"/></svg></button></li>`).join('')+`<li class="rs"><span>Resultados ${S.k===3?'do':'da'} ${G[S.k][0]}, de 0 a 100</span><button type="button" data-z="1">Voltar ao início</button></li>`;
 $('#ix-s').setAttribute('aria-label',`Índice por programa: ${G.map((q,i)=>q[0]+' '+n1(r.x[i])).join(', ')}`)}
function vai(an=1){texto();const v=++tk;if(rm||!an){graf(1);ANT=calc(S);return}const t0=performance.now();(function f(n){if(v!==tk)return;const k=Math.min(1,Math.max(0,(n-t0)/600)),e=1-(1-k)**3;graf(k<1?e:1);if(k<1)requestAnimationFrame(f);else ANT=calc(S)})(t0)}
$('#ix-s').setAttribute('viewBox',`0 0 ${W} ${H}`);vai(0);
const cl=(id,fn)=>$(id).addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;fn(b);vai();const s=b.dataset.i!==undefined?`${id} [data-i="${b.dataset.i}"]`:b.dataset.z?`${id} [data-z]`:`${id} [data-j="${b.dataset.j}"][data-d="${b.dataset.d}"]:not(:disabled)`,n=$(s)||$(`${id} [data-j="${b.dataset.j}"]:not(:disabled)`);n&&n.focus({preventScroll:true})});
cl('#ix-d',b=>S.p=+b.dataset.i);cl('#ix-w',b=>S.f=+b.dataset.i);cl('#ix-g',b=>S.k=+b.dataset.i);cl('#ix-l',b=>{if(b.dataset.z)S={p:0,f:0,k:S.k,v:z()};else{const j=+b.dataset.j;const x=S.v[S.k][j];S.v[S.k][j]=Math.max(10,Math.min(100,+b.dataset.d>0?Math.floor(x/5)*5+5:Math.ceil(x/5)*5-5))}});
window.INDICE={C,G,PS,FM,calc,z,poe:s=>{S={p:s.p||0,f:s.f||0,k:s.k||0,v:s.v||z()};ANT=null;vai(0)}};
})();
