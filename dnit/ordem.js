/* Ordem de início: benefício adiado conforme a sequência e o número de empreendimentos simultâneos. Dados fictícios.
   Cada barra vai do início do período até a entrega; a altura é o benefício mensal; a área é o benefício adiado. */
(()=>{'use strict';
const $=s=>document.querySelector(s),cel=innerWidth<700,rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// nome, duração em meses com a equipe dedicada, benefício em R$ milhões por mês após a entrega, cor
const P=[['Duplicação do trecho norte',18,9,'#35608F'],['Recuperação de pontes',6,8,'#4F6E44'],['Contorno urbano',12,7,'#7A4E6D'],['Sinalização de trechos críticos',3,5,'#B04A1C'],['Terminal hidroviário',9,3,'#2F6B6F'],['Estabilização de encostas',4,6,'#9A6414']];
const PR=[['Ordem de chegada',[0,1,2,3,4,5]],['Maior benefício primeiro',[0,1,2,5,3,4]],['Mais curto primeiro',[3,5,1,4,2,0]],['Maior benefício por mês de equipe',[3,5,1,2,0,4]]],SM=[[1,'Um por vez'],[2,'Dois por vez'],[3,'Três por vez'],[6,'Todos ao mesmo tempo']],T=52;
let O=PR[1][1].slice(),K=1,tk=0;
function faz(o,k){const f=o.slice(),at=[],R=[];let t=0;while(f.length||at.length){while(f.length&&at.length<k){const i=f.shift();at.push({i,r:P[i][1],s:t})}const n=at.length,d=Math.min(...at.map(a=>a.r))*n;t+=d;at.forEach(a=>a.r-=d/n);for(let j=at.length-1;j>=0;j--)if(at[j].r<1e-9){R.push({i:at[j].i,s:at[j].s,e:t});at.splice(j,1)}}
 R.forEach(r=>r.p=o.indexOf(r.i));R.sort((a,b)=>a.e-b.e||a.p-b.p);return{R,c:R.reduce((a,r)=>a+P[r.i][2]*r.e,0),um:R[0].e}}
const M=faz(PR[3][1],1),nf=x=>Math.round(x).toLocaleString('pt-BR');
const W=cel?600:900,H=cel?760:860,x0=16,x1=W-16,y0=cel?20:16,y1=H-(cel?86:92),X=t=>x0+t/T*(x1-x0),ES=(y1-y0)/P.reduce((a,p)=>a+p[2],0);
function graf(k){const r=faz(O,K);let y=y0,g=`<rect x="${x0}" y="${y0}" width="${x1-x0}" height="${y1-y0}" fill="#120d0a" fill-opacity=".72" rx="8"/>`;const fs=cel?21:22;
 for(let m=0;m<=48;m+=12)g+=`<path d="M${X(m)} ${y0}V${y1}" stroke="#ffffff26"/><text x="${X(m)}" y="${y1+(cel?30:32)}" text-anchor="${m?'middle':'start'}" font-size="${fs}" fill="#F3E3D6">${m}</text>`;
 r.R.forEach(q=>{const p=P[q.i],h=p[2]*ES,w=(X(q.e)-x0)*k,s=X(q.s),dentro=X(q.e)+16+p[0].length*fs*.6>x1,tx=dentro?x0+14:X(q.e)+12,b=p[0],um=h<fs*3;
  g+=`<rect x="${x0}" y="${y+1.5}" width="${w}" height="${h-3}" rx="5" fill="${p[3]}" fill-opacity=".5"/>`+(k===1?`<rect x="${s}" y="${y+1.5}" width="${X(q.e)-s}" height="${h-3}" rx="5" fill="${p[3]}"/>`:'')
  +`<text x="${tx}" y="${y+h/2+(um?fs*.36:-fs*.12)}" font-size="${fs}" font-weight="700" fill="#fff">${b}${um?`<tspan font-weight="400"> · mês ${nf(q.e)}</tspan>`:''}</text>`+(um?'':`<text x="${tx}" y="${y+h/2+fs*1.02}" font-size="${fs-.5}" fill="#fff">entrega no mês ${nf(q.e)}</text>`);y+=h});
 g+=`<text x="${(x0+x1)/2}" y="${H-(cel?12:14)}" text-anchor="middle" font-size="${fs}" font-weight="600" fill="#fff">Meses até a entrega. Altura da barra: benefício por mês</text>`;$('#or-s').innerHTML=g;return r}
function texto(){const r=faz(O,K),d=r.c-M.c;
 $('#or-k').innerHTML=[['Benefício adiado',`R$ ${nf(r.c)} mi`,'#B04A1C'],['Primeira entrega',`mês ${nf(r.um)}`,'#4F6E44'],['Acima do menor valor',Math.round(d)?`+ ${nf(d/M.c*100)}%`:'zero','#35608F']].map(k=>`<div style="--c:${k[2]}"><span>${k[0]}</span><b>${k[1]}</b></div>`).join('');
 let t,p;const V=i=>P[i][2]/P[i][1];
 if(K>1){const u=faz(O,1).c;if(r.c>=u){t='O trabalho simultâneo aumenta a espera';p=`A equipe divide o tempo, e cada empreendimento demora mais. Com a mesma ordem e um por vez, o benefício adiado seria de R$ ${nf(u)} milhões.`}else{t='A ordem pesa mais do que a divisão do tempo';p=`Com esta ordem e um por vez, o benefício adiado seria de R$ ${nf(u)} milhões, porque os empreendimentos longos vêm primeiro. Mude o critério e compare.`}}
 else if(!Math.round(d)){t='Menor benefício adiado';p='A ordem segue a relação entre benefício mensal e duração. Na prática, segurança, licenças e contratos também definem o início.'}
 else{let j=O.findIndex((q,i)=>i<5&&V(q)<V(O[i+1])-1e-9);const a=O[j+1],b=O[j];t=`É possível adiantar R$ ${nf(d)} milhões`;p=`${P[a][0]} tem mais benefício por mês de equipe do que ${P[b][0].toLowerCase()}. Troque a ordem dos dois e compare.`}
 $('#or-x').innerHTML=`<small>Leitura do resultado</small><b>${t}</b><p>${p}</p>`;
 $('#or-p').innerHTML=PR.map((q,i)=>`<button type="button" data-i="${i}" aria-pressed="${q[1].join()===O.join()}">${q[0]}</button>`).join('');
 $('#or-m').innerHTML=SM.map(q=>`<button type="button" data-k="${q[0]}" aria-pressed="${q[0]===K}">${q[1]}</button>`).join('');
 $('#or-l').innerHTML=O.map((i,j)=>`<li style="--c:${P[i][3]}"><i>${j+1}</i><div><b>${P[i][0]}</b><span>${P[i][1]} meses · R$ ${P[i][2]} mi/mês</span></div><button type="button" data-j="${j}" data-d="-1" ${j?'':'disabled'} aria-label="Antecipar ${P[i][0]}"><svg viewBox="0 0 24 24"><path d="M6 15l6-6 6 6"/></svg></button><button type="button" data-j="${j}" data-d="1" ${j<5?'':'disabled'} aria-label="Adiar ${P[i][0]}"><svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg></button></li>`).join('')}
function vai(anima=1){texto();const v=++tk;if(rm||!anima)return graf(1);const t0=performance.now();(function f(n){if(v!==tk)return;const k=Math.min(1,Math.max(0,(n-t0)/650));graf(k<1?1-(1-k)**3:1);if(k<1)requestAnimationFrame(f)})(t0)}
$('#or-s').setAttribute('viewBox',`0 0 ${W} ${H}`);vai(0);
$('#or-p').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;O=PR[+b.dataset.i][1].slice();vai();$(`#or-p [data-i="${b.dataset.i}"]`).focus({preventScroll:true})});
$('#or-m').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;K=+b.dataset.k;vai();$(`#or-m [data-k="${K}"]`).focus({preventScroll:true})});
$('#or-l').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const j=+b.dataset.j,d=+b.dataset.d;[O[j],O[j+d]]=[O[j+d],O[j]];vai();const n=$(`#or-l [data-j="${j+d}"][data-d="${d}"]:not(:disabled)`)||$(`#or-l [data-j="${j+d}"]:not(:disabled)`);n&&n.focus({preventScroll:true})});
window.ORDEM={P,PR,SM,faz,poe:(o,k)=>{O=o.slice();K=k;vai(0)},min:M.c};
})();
