(()=>{'use strict';
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches,$=s=>document.querySelector(s),cel=innerWidth<820,D=window.DADOS;
const CO={O1:'#35608F',O2:'#4F6E44',O3:'#2F6B6F',O4:'#9A6414',O5:'#7A4E6D'},RED='#B3261E';
// a: área; t: resultado-chave; i: iniciativa; b: frase inicial, ainda sem ligação com meta
const KR=[
{a:'Atendimento',t:'Elevar de 64% para 70% os atendimentos no prazo',i:'I6'},
{a:'Comunicação',t:'Elevar de 52% para 60% as dúvidas resolvidas no primeiro contato',i:'I5'},
{a:'Dados',t:'Elevar de 2 para 5 as equipes que usam IA com verificação',i:'I3'},
{a:'Dados',t:'Elevar de 35% para 45% as decisões apoiadas em dados',i:'I10',b:'Publicar 12 painéis novos'},
{a:'Escola',t:'Elevar de 900 para 1.500 os estudantes alcançados',i:'I12',b:'Realizar seis eventos no trimestre'},
{a:'Pessoas',t:'Elevar de 25% para 40% as lideranças formadas',i:'I8'},
{a:'Pessoas',t:'Elevar de 50% para 70% os novos gestores com devolutiva mensal',i:'I13'},
{a:'Planejamento',t:'Elevar de 60% para 68% as iniciativas entregues no prazo',i:'I9'}];
const ini=Object.fromEntries(D.ini.map(x=>[x.id,x])),met=Object.fromEntries(D.met.map(x=>[x.id,x])),obj=Object.fromEntries(D.obj.map(x=>[x.id,x]));
const MI={I6:'M1',I5:'M2',I3:'M6',I10:'M3',I12:'M5',I8:'M7',I13:'M7',I9:'M4'},MO={};D.met.forEach(m=>{MO[m.id]=Object.keys(m.o).find(k=>m.o[k]===3)});
Object.entries(MI).forEach(([i,m])=>{const v=ini[i].m||{};if(v[m]!==3)console.error('ligação sem base',i,m,JSON.stringify(ini[i]))});
const MOM=['OKRs por área','OKRs vinculados ao plano','Ciclo ajustado'];
let mo=0,sel=null;
const ativo=k=>mo===2||!k.b,txt=k=>k.b&&mo<2?k.b:k.t,cad=k=>({i:k.i,m:MI[k.i],o:MO[MI[k.i]]});
const quebra=(s,n)=>{const L=[''];s.split(' ').forEach(w=>{const l=L[L.length-1];(l+' '+w).trim().length>n?L.push(w):L[L.length-1]=(l+' '+w).trim()});return L};
const mets=['M1','M2','M6','M3','M5','M7','M4'],objs=['O1','O2','O3','O4','O5'],inis=KR.map(k=>k.i);
const H=62,G=8,T0=46,TOT=8*H+7*G,yK=n=>T0+n*(H+G),yM=n=>T0+n*(TOT+G)/7,hM=(TOT+G)/7-G,yO=n=>T0+n*(TOT+G)/5,hO=(TOT+G)/5-G;
const X={k:0,i:420,m:686,o:950},W={k:340,i:206,m:206,o:230};
const cx=(x1,y1,x2,y2,c,w,k,a)=>`<path ${a&&!rm?'class="lk1" pathLength="1" style="animation-delay:'+k*.12+'s"':''} d="M${x1} ${y1}C${(x1+x2)/2} ${y1} ${(x1+x2)/2} ${y2} ${x2} ${y2}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
function caixa(id,x,y,w,h,c,s,sub,est,op){const f=est==='cheia'?c:est==='falta'?'#fff':est==='vaga'?'#F7F3EC':'#fff',t=est==='cheia'?'#fff':est==='falta'?RED:'#2A211C',n=Math.floor((w-26)/7.9),L=quebra(s,n),lh=18,tot=L.length*lh+(sub?17:0),y0=y+h/2-tot/2+13;
 return`<g data-n="${id}" tabindex="0" role="button" aria-label="${(sub?sub+': ':'')+s}" opacity="${op}"><rect class="bx" x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${f}" stroke="${est==='falta'?RED:est==='cheia'?c:'#E2D9CD'}" stroke-width="${est==='falta'?2:1.4}" ${est==='falta'?'stroke-dasharray="6 6"':''}/>${est==='card'?`<path d="M${x+7} ${y+9}V${y+h-9}" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`:''}${sub?`<text x="${x+20}" y="${y0-1}" font-size="13.5" font-weight="700" fill="${est==='falta'?RED:est==='cheia'?'#fff':c}">${sub}</text>`:''}${L.map((l,i)=>`<text x="${x+(est==='cheia'||est==='vaga'||est==='falta'&&!sub?14:20)}" y="${y0+(sub?17:0)+i*lh}" font-size="${15}" font-weight="${est==='cheia'?700:500}" fill="${t}">${l}</text>`).join('')}</g>`}
function chain(){if(!sel)return null;const R={k:new Set,i:new Set,m:new Set,o:new Set};KR.forEach((k,n)=>{const c=cad(k),on=ativo(k)&&mo>0;const hit=sel==='k'+n||on&&(sel===c.i||sel===c.m||sel===c.o);if(hit){R.k.add(n);if(on){R.i.add(c.i);R.m.add(c.m);R.o.add(c.o)}}});if(sel[0]==='M')R.m.add(sel);if(sel[0]==='O')R.o.add(sel);if(sel[0]==='I')R.i.add(sel);return R}
function svg(an){const R=chain(),op=(t,v)=>!R||R[t].has(v)?1:.2,cobM=new Set,cobO=new Set;KR.forEach(k=>{if(mo&&ativo(k)){const c=cad(k);cobM.add(c.m);cobO.add(c.o)}});
 let g='';[['OKRs do trimestre',X.k],['Iniciativas do ano',X.i],['Metas do ano',X.m],['Plano até 2030',X.o]].forEach(([t,x],n)=>g+=`<text x="${x}" y="24" font-size="18" font-weight="700" fill="${n&&!mo?'#A99B8D':'#2A211C'}">${t}</text>`);
 if(mo)KR.forEach((k,n)=>{if(!ativo(k))return;const c=cad(k),co=CO[c.o],o=op('k',n),nov=k.b&&mo===2;g+=`<g opacity="${o}">`+cx(X.k+W.k,yK(n)+H/2,X.i,yK(n)+H/2,nov?'#E5662C':co,nov?5:3.5,n,an)+cx(X.i+W.i,yK(n)+H/2,X.m,yM(mets.indexOf(c.m))+hM/2,nov?'#E5662C':co,nov?5:3.5,n+2,an)+cx(X.m+W.m,yM(mets.indexOf(c.m))+hM/2,X.o,yO(objs.indexOf(c.o))+hO/2,nov?'#E5662C':co,nov?5:3.5,n+4,an)+'</g>'});
 KR.forEach((k,n)=>{const c=cad(k),l=mo&&ativo(k);g+=caixa('k'+n,X.k,yK(n),W.k,H,k.b&&mo===2?'#B04A1C':CO[c.o],txt(k),k.a,mo===1&&k.b?'falta':'card',op('k',n))+caixa(k.i,X.i,yK(n),W.i,H,CO[c.o],ini[k.i].t,'',l?'cheia':'vaga',l?op('i',k.i):.45)});
 mets.forEach((m,n)=>g+=caixa(m,X.m,yM(n),W.m,hM,CO[MO[m]],met[m].c,'',!mo?'vaga':cobM.has(m)?'cheia':'falta',mo?op('m',m):.45));
 objs.forEach((o,n)=>g+=caixa(o,X.o,yO(n),W.o,hO,CO[o],obj[o].t,'',!mo?'vaga':cobO.has(o)?'cheia':'falta',mo?op('o',o):.45));
 return`<svg viewBox="-3 0 1186 ${T0+TOT+6}" role="group" aria-label="Cadeia dos resultados-chave até os objetivos do plano">${g}</svg>`}
function lista(){let h='<div class="lgc">';KR.forEach((k,n)=>{const c=cad(k);h+=`<div class="kc" style="--c:${CO[c.o]}"><small>${k.a}</small><p>${txt(k)}</p>${!mo?'':ativo(k)?`<ol><li>Iniciativa: ${ini[k.i].t}</li><li>Meta do ano: ${met[c.m].c}</li><li>Plano: ${obj[c.o].t}</li></ol>`:'<span class="sem">Ainda sem ligação com uma meta do ano</span>'}</div>`});
 if(mo===1)h+='<div class="falta"><b>Metas do ano sem resultado-chave no trimestre:</b> decisões com dados e estudantes alcançados.</div>';return h+'</div>'}
function des(an){const lk=KR.filter(k=>mo&&ativo(k)),cm=new Set(lk.map(k=>cad(k).m)).size,co=new Set(lk.map(k=>cad(k).o)).size;
 $('#lg-m').innerHTML=MOM.map((t,i)=>`<button data-i="${i}" aria-pressed="${i===mo}">${i+1}. ${t}</button>`).join('');$('#lg-v').innerHTML=cel?lista():svg(an);
 $('#lg-n').innerHTML=(mo?[[`${lk.length} de 8`,'itens vinculados ao plano'],[`${cm} de 7`,'metas do ano com resultado-chave'],[`${co} de 5`,'objetivos do plano atendidos']]:[['8','itens definidos no trimestre'],['6','áreas com OKRs próprios']]).map(([a,b])=>`<div><b>${a}</b><span>${b}</span></div>`).join('');
 let t=['<b>OKRs definidos por área.</b> Nesta etapa, a contribuição conjunta para o plano ainda não está registrada.','<b>Vínculos registrados.</b> Dois itens não contribuem para nenhuma meta do ano, e duas metas, em vermelho, não têm resultado-chave no trimestre.','<b>Itens reescritos.</b> Os dois itens que descreviam atividades passam a medir resultados. As sete metas do ano têm resultado-chave no trimestre.'][mo];
 if(sel&&!cel){const k=sel[0]==='k'?KR[+sel[1]]:null;
  if(k)t=mo&&ativo(k)?`<b>${k.a}:</b> o resultado-chave movimenta a iniciativa “${ini[k.i].t}”, a meta “${met[cad(k).m].c}” e o objetivo “${obj[cad(k).o].t}”.`:mo?`<b>${k.a}:</b> “${txt(k)}” descreve uma atividade. No ciclo ajustado, o item passa a medir o resultado dessa atividade.`:`<b>${k.a}:</b> “${txt(k)}”. No momento seguinte, veja a que meta e a que objetivo ele se liga.`;
  else{const R=chain(),n=R.k.size,no=(ini[sel]||met[sel]||obj[sel]),ar=[...new Set([...R.k].map(i=>KR[i].a))];t=!mo?'Avance para o segundo momento e veja quem contribui para este item.':n?`<b>${no.c||no.t}:</b> ${n===1?'recebe um resultado-chave':'recebe '+['','','dois','três','quatro'][n]+' resultados-chave'} neste trimestre, de ${ar.length>1?ar.slice(0,-1).join(', ')+' e '+ar[ar.length-1]:ar[0]}.`:`<b>${no.c||no.t}:</b> nenhum resultado-chave do trimestre contribui para este item. O colegiado pode incluir um ou registrar que a meta fica para o ciclo seguinte.`}}
 $('#lg-t').innerHTML=t}
$('#lg-m').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;mo=+b.dataset.i;sel=null;des(true);$(`#lg-m [data-i="${mo}"]`).focus({preventScroll:true})});
const toca=n=>{sel=sel===n?null:n;des(false);const x=$(`#lg-v [data-n="${n}"]`);x&&x.focus({preventScroll:true})};
$('#lg-v').addEventListener('click',e=>{const b=e.target.closest('[data-n]');if(b&&!cel)toca(b.dataset.n)});
$('#lg-v').addEventListener('keydown',e=>{if(cel||e.key!=='Enter'&&e.key!==' ')return;const b=e.target.closest('[data-n]');if(b){e.preventDefault();toca(b.dataset.n)}});
window.LIGA={ir:n=>{mo=n;sel=null;des(false)}};des(false)})();
