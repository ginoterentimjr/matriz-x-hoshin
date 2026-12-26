(()=>{'use strict';
const M=MOTOR,D=M.D,nf=M.nf,$=s=>document.querySelector(s),rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const E=['nenhuma','uma','duas','três','quatro','cinco','seis','as sete'];
// 1. simulador
const cel=innerWidth<700,fs=cel?25:16,X=r=>76+r/95*596,Y=v=>392-v/620*362;
let g='<rect x="76" y="30" width="600" height="362" fill="#17110e" rx="6"/>';
for(let v=0;v<=600;v+=200)g+=`<path d="M76 ${Y(v)}H676" stroke="#ffffff16"/><text x="68" y="${Y(v)+6}" text-anchor="end" font-size="${cel?20:15}" fill="#D9C8BA">${v}</text>`;
for(let r=0;r<=80;r+=20)g+=`<text x="${X(r)}" y="${396+fs}" text-anchor="middle" font-size="${fs-1}" fill="#D9C8BA">${r}</text>`;
g+=`<text x="376" y="${cel?458:446}" text-anchor="middle" font-size="${fs}" font-weight="500" fill="#FBEEE5">${cel?'Risco (pontos)':'Risco: quanto o valor pode variar (pontos)'}</text><text transform="translate(${cel?20:18} 211) rotate(-90)" text-anchor="middle" font-size="${fs}" font-weight="500" fill="#FBEEE5">${cel?'Valor (pontos)':'Valor para as metas (pontos)'}</text><g id="pt"></g><g id="fx"></g>`;
$('#gr').innerHTML=g;
const amostra=M.todas().filter((p,i)=>i%3===0&&p.r<95),pts=amostra.map(p=>{const c=document.createElementNS('http://www.w3.org/2000/svg','circle');c.setAttribute('cx',X(p.r).toFixed(1));c.setAttribute('cy',Y(p.v).toFixed(1));c.setAttribute('r',1.8);$('#pt').append(c);return c});
const rot=(x,y,t,cor)=>{const f=cel?23:15,w=t.length*f*.6+24,px=Math.max(82,Math.min(670-w,x-w/2));return `<rect x="${px}" y="${y-f*1.25}" width="${w}" height="${f*1.85}" rx="9" fill="#120d0a" stroke="${cor}" stroke-width="1.6"/><text x="${px+w/2}" y="${y}" text-anchor="middle" font-size="${f}" font-weight="700" fill="#fff">${t}</text>`};
function sim(){const t=+$('#t').value,L=M.filtra({teto:t}),F=M.fronteira(L),C=F[F.length-1],B=M.porValor(t);
 $('#to').textContent=`R$ ${nf(t,1)} mi`;
 amostra.forEach((p,i)=>{const d=p.c<=t+1e-9;pts[i].setAttribute('fill',d?'#FFE3C4':'#8a7a6e');pts[i].setAttribute('opacity',d?.5:.12)});
 const d='M'+F.map(p=>X(p.r).toFixed(1)+' '+Y(p.v).toFixed(1)).join('L');
 $('#fx').innerHTML=`<path d="${d}" fill="none" stroke="#FF7D3D" stroke-width="12" opacity=".22" stroke-linejoin="round" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#FF7D3D" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>`+F.map(p=>`<circle cx="${X(p.r)}" cy="${Y(p.v)}" r="4" fill="#FFD9A0"/>`).join('')+
 `<path d="M${X(B.r)} ${Y(B.v)-11}l11 11l-11 11l-11 -11z" fill="#4CC9F0"/><circle cx="${X(C.r)}" cy="${Y(C.v)}" r="11" fill="none" stroke="#fff" stroke-width="3"/><circle cx="${X(C.r)}" cy="${Y(C.v)}" r="5" fill="#fff"/>`+rot(X(C.r),Y(C.v)-26,'Melhor conjunto','#FF7D3D')+(B.m===C.m?'':rot(X(B.r),Y(B.v)+(cel?46:38),'Lista das mais valiosas','#4CC9F0'));
 const f=(id,p)=>{$(`#${id}v`).textContent=nf(p.v);$(`#${id}r`).textContent=`pontos de valor · risco ${nf(p.r)}`};f('b',B);f('c',C);
 const dv=Math.round(C.v)-Math.round(B.v),dr=Math.round((1-C.r/B.r)*100),bin=x=>D.met.filter((m,k)=>x>>k&1).length,b=bin(B.f),c=bin(C.f);
 $('#ler').innerHTML=B.m===C.m?'Com este orçamento, as duas formas chegam ao mesmo conjunto. Mude o valor para ver a diferença.':`Com o mesmo teto, o melhor conjunto soma <b>${nf(dv)} ${dv===1?'ponto':'pontos'} a mais</b>, com risco ${dr===0?'<b>equivalente</b>':`<b>${nf(Math.abs(dr))}% ${dr>0?'menor':'maior'}</b>`}. ${b===c?`Os dois atendem ${E[c]} das sete metas com ligação forte.`:`Ele atende ${E[c]} das sete metas com ligação forte; a lista, ${E[b]}.`}`}
$('#t').addEventListener('input',sim);sim();
let tocou=false;['pointerdown','keydown'].forEach(e=>$('#t').addEventListener(e,()=>tocou=true));
function demo(){if(rm||tocou)return;const s=[2.6,2.2,1.8,2.2,2.6,3];let i=0;const h=setInterval(()=>{if(tocou||i>=s.length)return clearInterval(h);$('#t').value=s[i++];sim()},650)}
// 2. miniaturas
{const L=M.filtra({teto:D.teto}),F=M.fronteira(L),x=r=>14+r/92*176,y=v=>186-v/520*168;$('#mf').innerHTML=L.filter((p,i)=>i%5===0).map(p=>`<circle cx="${x(p.r).toFixed(1)}" cy="${y(p.v).toFixed(1)}" r="1.2" fill="#FFE3C4" opacity=".45"/>`).join('')+`<path d="M${F.map(p=>x(p.r).toFixed(1)+' '+y(p.v).toFixed(1)).join('L')}" fill="none" stroke="#FF7D3D" stroke-width="3" stroke-linejoin="round"/>`;
let s='<path d="M72 72L128 128M128 72L72 128" stroke="#C9A24D" stroke-width="2.5"/><rect x="68" y="68" width="64" height="64" rx="7" fill="none" stroke="#ffffff45"/><circle cx="100" cy="100" r="12" fill="#1d1511" stroke="#E5662C" stroke-width="3"/>';
for(let k=0;k<5;k++){const a=17+k*10,b=142+k*10;s+=`<rect x="68" y="${a-3}" width="64" height="6" rx="2" fill="#F3E6DB" opacity=".85"/><rect x="68" y="${b-3}" width="64" height="6" rx="2" fill="#E5662C"/><rect x="${13+k*10}" y="68" width="6" height="64" rx="2" fill="#8a6b57"/><rect x="${141+k*10}" y="68" width="6" height="64" rx="2" fill="#C9A24D" opacity=".7"/>`;
 for(let q=0;q<5;q++){if((k*3+q*2)%4===0)s+=`<circle cx="${16+q*10}" cy="${a}" r="3" fill="#FFB52E"/><circle cx="${144+((q+1)%5)*10}" cy="${a}" r="3" fill="#FFB52E"/>`;else if((k+q)%4===0)s+=`<circle cx="${16+q*10}" cy="${b}" r="2.600" fill="none" stroke="#FFD9A0" stroke-width="1.6"/><circle cx="${144+q*10}" cy="${b}" r="3" fill="#FFB52E"/>`}}$('#mx').innerHTML=s}
// 3. fichas ilustrativas
const FI=[
{k:'K3',i:'I11',aba:'Prazo do registro',un:' dias',s:[20,18,15,12,10],f:'Soma dos dias entre o pedido completo e a emissão, dividida pelo número de registros emitidos no mês',o:'Sistema de registro profissional',r:'Registro e Atendimento, a cada mês',d:'Reforçar a equipe na etapa mais demorada ou simplificar a lista de documentos'},
{k:'K1',i:'I1',aba:'Visitas com orientação',un:'',ac:1,s:[3000,3100,3300,3450,3600],f:'Visitas fiscais com orientação registrada, somadas nos últimos doze meses',o:'Relatório de visita da fiscalização',r:'Fiscalização, a cada mês',d:'Rever as rotas e os segmentos com maior necessidade de orientação'},
{k:'K6',i:'I5',aba:'Inadimplência da anuidade',un:'%',s:[28,27,26,24,23],f:'Anuidades vencidas e não pagas, divididas pelas anuidades lançadas no exercício',o:'Sistema financeiro do conselho',r:'Financeiro, a cada mês',d:'Antecipar a oferta de negociação aos grupos com atraso recente'}];
const by=(l,id)=>D[l].find(x=>x.id===id);
function ficha(n){const q=FI[n],K=by('ind',q.k),I=by('ini',q.i),m=by('met',K.m),o=by('obj',Object.entries(m.o).sort((a,b)=>b[1]-a[1])[0][0]);
 $('#abas').innerHTML=FI.map((x,j)=>`<button role="tab" aria-selected="${j===n}" data-n="${j}">${x.aba}</button>`).join('');
 $('#cadeia').innerHTML=[['Iniciativa',I.t,'#E5662C'],['Indicador',K.t,'#C9861F'],['Meta de 2027',m.t,'#B04A1C'],['Objetivo de 2029',o.t,'#C9A24D']].map(([a,b,c])=>`<div class="elo" style="--c:${c}"><small>${a}</small><b>${b}</b></div>`).join('');
 $('#dl').innerHTML=[['Como se calcula',q.f],['Fonte do dado',q.o],['Quem acompanha',q.r],['Decisão que orienta',q.d]].map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('');
 const mx=Math.max(...q.s)*1.05,mn=Math.min(...q.s)*.8,x=j=>48+j*86,y=v=>205-(v-mn)/(mx-mn)*125,rv=v=>nf(v)+q.un;
 $('#gi').innerHTML=`<text x="20" y="24" font-size="17" font-weight="700" fill="#FBEEE5">Linha de base e metas trimestrais</text><path d="M20 212H420" stroke="#ffffff30"/><path d="M${q.s.map((v,j)=>x(j)+' '+y(v)).join('L')}" fill="none" stroke="#FF7D3D" stroke-width="4" stroke-linejoin="round"/>`+q.s.map((v,j)=>`<circle cx="${x(j)}" cy="${y(v)}" r="7" fill="${j===4?'#FFB52E':'#FF9A5E'}"/><text x="${x(j)}" y="${y(v)-16}" text-anchor="middle" font-size="16" font-weight="700" fill="${j===4?'#FFB52E':'#FBEEE5'}">${rv(v)}</text><text x="${x(j)}" y="236" text-anchor="middle" font-size="15" fill="#D9C8BA">${['Base','1º tri','2º tri','3º tri','4º tri'][j]}</text>`).join('')+`<text x="220" y="264" text-anchor="middle" font-size="15" fill="#D9C8BA">Trimestres de 2027${q.ac?' · escala parcial':''}</text>`}
$('#abas').addEventListener('click',e=>{const b=e.target.closest('button');if(b)ficha(+b.dataset.n)});ficha(0);
// 4. abertura: cada ponto é uma combinação real da simulação
const cv=$('#ceu'),c=cv.getContext('2d'),L=M.filtra({teto:D.teto}),F=M.fronteira(L);let W,H,P,Q,raf,t0;
function prep(){const d=Math.min(2,devicePixelRatio||1);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;c.setTransform(d,0,0,d,0,0);const x0=W>980?W*.58:W*.05,x1=W*1.1,y0=H*.9,y1=H*.13,x=r=>x0+r/100*(x1-x0),y=v=>y0-v/500*(y0-y1);P=L.map(p=>[x(p.r),y(p.v),.5+(p.m*37%11)/9,(p.m*13%628)/100]);Q=F.map(p=>[x(p.r),y(p.v)])}
function des(t){c.clearRect(0,0,W,H);const a=W>980?1:.22;c.fillStyle='#FFE3C4';for(const p of P){c.globalAlpha=a*(.24+.18*Math.sin(t/900+p[3]));c.fillRect(p[0],p[1],p[2]*1.3,p[2]*1.3)}
 const u=rm?1:Math.min(1,t/2600),k=u*(Q.length-1),q=Q.slice(0,Math.floor(k)+1);if(k%1){const m=Math.floor(k),z=k-m;q.push([Q[m][0]+(Q[m+1][0]-Q[m][0])*z,Q[m][1]+(Q[m+1][1]-Q[m][1])*z])}
 c.lineJoin=c.lineCap='round';[[14,.1],[6,.25],[2.6,1]].forEach(([w,o])=>{c.globalAlpha=o*a;c.strokeStyle='#FF8A47';c.lineWidth=w;c.beginPath();q.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.stroke()});c.globalAlpha=a;c.fillStyle='#FFD9A0';q.forEach(p=>{c.beginPath();c.arc(p[0],p[1],3.6,0,7);c.fill()})}
function laco(t){t0??=t;des(t-t0);raf=scrollY<innerHeight?requestAnimationFrame(laco):0}
prep();rm?des(9e3):raf=requestAnimationFrame(laco);addEventListener('resize',()=>{prep();if(rm)des(9e3)});addEventListener('scroll',()=>{if(!raf&&!rm&&scrollY<innerHeight)raf=requestAnimationFrame(laco)},{passive:true});
// 5. entrada das seções
const ob=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;ob.unobserve(e.target);e.target.classList.add('on');if(e.target.classList.contains('sim'))demo()}),{threshold:.15});
document.querySelectorAll('.mes,.sim,.porta,.fre,.passos div,.quem figure,.ficha').forEach(e=>{e.classList.add('sobe');ob.observe(e)});
})();
