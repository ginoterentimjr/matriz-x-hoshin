/* Rede de multiplicadores: difusão do uso de IA por contato entre colegas. Pessoas, áreas e ligações fictícias.
   Regra: a cada mês, uma pessoa começa a usar quando o número exigido de contatos já usa. */
(()=>{'use strict';
const $=s=>document.querySelector(s),cel=innerWidth<700,rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const AR=[['Promotorias','#35608F'],['Secretarias','#4F6E44'],['Atendimento','#9A6414'],['Tecnologia','#7A4E6D'],['Planejamento','#B04A1C'],['Escola','#8E3B50']],N=12,MX=8,MES=12;
const LI=[],V=Array.from({length:72},()=>[]),liga=(a,b,t)=>{V[a].push(b);V[b].push(a);LI.push([a,b,t])};
for(let a=0;a<6;a++)for(let i=0;i<N;i++){liga(a*N+i,a*N+(i+1)%N,0);liga(a*N+i,a*N+(i+2)%N,0)}
// ligações entre áreas: largas (vários contatos) e estreitas (um contato). Posição 0 no alto, em sentido horário.
const larga=(a,x,b,y)=>{const p=a*N,q=b*N;liga(p+x[0],q+y[0],1);liga(p+x[0],q+y[1],1);liga(p+x[1],q+y[1],1);liga(p+x[1],q+y[0],1)};
larga(0,[2,3],1,[10,9]);larga(1,[2,3],2,[10,9]);larga(0,[5,6],3,[1,0]);larga(4,[2,3],5,[10,9]);liga(3*N+3,4*N+9,1);liga(2*N+6,5*N+0,1);
const PR=[['Uma pessoa por área',[0,12,24,37,48,65]],['Seis na mesma área',[7,8,9,10,11,0]],['Duplas em três áreas',[0,1,24,25,54,55]]];
let S=new Set(PR[0][1]),lim=2,mes=MES,pre=0,toc=0;
const de=(s,l)=>{const q=Array(72).fill(-1),n=[s.length];s.forEach(i=>q[i]=0);for(let m=1;m<=MES;m++){const z=[];for(let i=0;i<72;i++)if(q[i]<0&&V[i].filter(j=>q[j]>=0&&q[j]<m).length>=l)z.push(i);z.forEach(i=>q[i]=m);n.push(n[m-1]+z.length)}
 const ar=AR.map((_,a)=>q.slice(a*N,a*N+N).filter(x=>x>=0).length);return{q,n,ar,alc:ar.filter(x=>x>=N/2).length,fim:n.indexOf(n[MES])}};
const C=cel?[[165,150],[455,150],[455,470],[165,470],[165,790],[455,790]]:[[165,165],[475,165],[785,165],[165,490],[475,490],[785,490]],R=cel?104:106;
const XY=i=>{const a=i/N|0,t=(i%N)*Math.PI/6-Math.PI/2;return[C[a][0]+R*Math.cos(t),C[a][1]+R*Math.sin(t)]};
function palco(){const s=$('#df-s');s.setAttribute('viewBox',cel?'30 24 560 894':'40 40 870 575');
 s.innerHTML=LI.map(([a,b,t])=>{const p=XY(a),q=XY(b);return`<path data-l="${a}-${b}" d="M${p.map(x=>x.toFixed(1)).join(' ')}L${q.map(x=>x.toFixed(1)).join(' ')}" stroke="#fff" stroke-opacity="${t?.42:.2}" stroke-width="${t?2.2:1.3}"/>`}).join('')
 +AR.map((a,i)=>`<text x="${C[i][0]}" y="${C[i][1]-1}" text-anchor="middle" font-size="${cel?21:20}" font-weight="700" fill="#fff">${a[0]}</text><text id="df-a${i}" x="${C[i][0]}" y="${C[i][1]+(cel?28:23)}" text-anchor="middle" font-size="${cel?21:16.5}" fill="#F3E3D6"></text>`).join('')
 +V.map((_,i)=>{const p=XY(i);return`<g class="dfn" data-i="${i}" role="button" tabindex="${i%N?-1:0}" transform="translate(${p[0].toFixed(1)} ${p[1].toFixed(1)})"><circle r="${cel?27:23}" fill="transparent"/><circle class="c" r="${cel?17:15}"/><path class="m" d="M0-8.500L2.600-2.900 8.600-2.200 4.200 2 5.300 8 0 5-5.300 8-4.200 2-8.600-2.200-2.600-2.900z" fill="#1B1512" transform="scale(${cel?1.15:1})"/></g>`}).join('')}
function pinta(){const r=de([...S],lim);document.querySelectorAll('#df-s .dfn').forEach((g,i)=>{const on=r.q[i]>=0&&r.q[i]<=mes,m=S.has(i);g.setAttribute('class','dfn'+(m?' mu':on?' on':''));g.setAttribute('aria-pressed',m);g.setAttribute('aria-label',`${AR[i/N|0][0]}, pessoa ${i%N+1}${m?', multiplicadora':on?', usa':', ainda não usa'}`)});
 AR.forEach((a,i)=>{const k=r.q.slice(i*N,i*N+N).filter(x=>x>=0&&x<=mes).length;$('#df-a'+i).textContent=`${k} de ${N}`});
 LI.forEach(([a,b])=>{const p=$(`#df-s [data-l="${a}-${b}"]`),on=r.q[a]>=0&&r.q[a]<=mes&&r.q[b]>=0&&r.q[b]<=mes;p.setAttribute('stroke',on?'#FFB52E':'#fff');p.setAttribute('stroke-opacity',on?.75:b/N|0===(a/N|0)?.2:.42)});
 $('#df-m').value=mes;$('#df-mo').textContent=mes===0?'início':mes===1?'1 mês':mes+' meses';
 const mx=72,X=i=>46+i*43.5;$('#df-g').innerHTML=[0,24,48,72].map(v=>`<path d="M40 ${188-v*2.35}H610" stroke="#E6DDD2"/><text x="32" y="${194-v*2.35}" text-anchor="end" font-size="${cel?22:16}" fill="#5A4A3E">${v}</text>`).join('')+r.n.map((v,i)=>`<rect x="${X(i)}" y="${188-v*2.35}" width="33" height="${v*2.35}" rx="6" fill="${i<=mes?'#B04A1C':'#E3CDBE'}"/>${i%(cel?3:1)===0?`<text x="${X(i)+16.5}" y="${cel?218:210}" text-anchor="middle" font-size="${cel?22:16}" fill="#2A211C" font-weight="${i===mes?700:400}">${i}</text>`:''}`).join('');
 $('#df-k').innerHTML=[['Multiplicadores',S.size,'#8E3B50'],['Usam a IA',`${r.n[mes]} de 72`,'#B04A1C'],['Áreas com metade da equipe',`${AR.filter((_,i)=>r.q.slice(i*N,i*N+N).filter(x=>x>=0&&x<=mes).length>=N/2).length} de 6`,'#4F6E44']].map(k=>`<div style="--c:${k[2]}"><span>${k[0]}</span><b>${k[1]}</b></div>`).join('');
 const f=AR.filter((_,i)=>r.ar[i]<N/2).map(a=>a[0]),n=r.n[MES],nl=f.length>1?f.slice(0,-1).join(', ')+' e '+f[f.length-1]:f[0]||'';let t,p;
 if(!S.size){t='Nenhum multiplicador escolhido';p='Selecione pessoas na rede ou use uma das três opções.'}
 else if(n===S.size){t='O uso não se amplia';p='Nenhum colega tem dois contatos que já usam a IA. Escolha duas pessoas que trabalham juntas na mesma área.'}
 else if(!f.length){t=`As seis áreas em ${r.fim===1?'1 mês':r.fim+' meses'}`;p=lim===1?'Quando basta um contato, quase toda distribuição funciona. É o caso de um aviso ou de uma notícia. Mude para dois contatos e compare.':'Pessoas que trabalham juntas reforçam o uso entre si, e o hábito passa às áreas com vários contatos em comum.'}
 else{t=`${6-f.length===1?'Uma área alcançada':6-f.length?`${6-f.length} de 6 áreas alcançadas`:'O uso começa, mas não chega a metade de nenhuma área'}`;p=`Ainda ${f.length===1?'falta':'faltam'} ${nl}. ${S.size<MX-1?'Inclua uma dupla em uma dessas áreas.':'Troque uma pessoa da mesma área por uma dupla em outra.'}`}
 $('#df-x').innerHTML=`<small>Resultado em 12 meses</small><b>${t}</b><p>${p}</p>`;
 $('#df-p').innerHTML=PR.map((q,i)=>`<button type="button" data-i="${i}" aria-pressed="${i===pre}">${q[0]}</button>`).join('');
 $('#df-l').innerHTML=[1,2].map(q=>`<button type="button" data-l="${q}" aria-pressed="${q===lim}">${q===1?'Um colega usando':'Dois colegas usando'}</button>`).join('')}
function anda(){const v=++toc;if(rm){mes=MES;pinta();return}mes=0;pinta();(function f(){setTimeout(()=>{if(v!==toc)return;mes++;pinta();if(mes<MES)f()},430)})()}
const muda=i=>{toc++;if(S.has(i))S.delete(i);else if(S.size<MX)S.add(i);else{$('#df-x').innerHTML='<small>Limite do exemplo</small><b>Oito multiplicadores</b><p>Retire uma pessoa antes de incluir outra.</p>';return}pre=-1;mes=MES;pinta()};
palco();pinta();
$('#df-s').addEventListener('click',e=>{const g=e.target.closest('.dfn');if(g)muda(+g.dataset.i)});
$('#df-s').addEventListener('keydown',e=>{const g=e.target.closest('.dfn');if(!g)return;const i=+g.dataset.i,a=i/N|0,k={ArrowRight:1,ArrowLeft:-1}[e.key];if(e.key==='Enter'||e.key===' '){e.preventDefault();muda(i)}else if(k){e.preventDefault();const j=a*N+(i%N+k+N)%N;$(`#df-s [data-i="${j}"]`).focus()}});
$('#df-p').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;pre=+b.dataset.i;S=new Set(PR[pre][1]);anda();$(`#df-p [data-i="${pre}"]`).focus({preventScroll:true})});
$('#df-l').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;lim=+b.dataset.l;anda();$(`#df-l [data-l="${lim}"]`).focus({preventScroll:true})});
$('#df-m').addEventListener('input',e=>{toc++;mes=+e.target.value;pinta()});$('#df-v').addEventListener('click',anda);
window.DIFUSA={de,PR,AR,V,LI,poe:(s,l,m)=>{toc++;S=new Set(s);lim=l;mes=m??MES;pre=PR.findIndex(p=>p[1].length===s.length&&p[1].every(x=>S.has(x)));pinta()}};
})();
