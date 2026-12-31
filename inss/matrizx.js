/* Matriz X na página: uma matriz viva, com seleção, três portfólios e a cadeia de ligações. Usa os dados e o motor da simulação. */
(()=>{'use strict';
const M=MOTOR,D=M.D,$=s=>document.querySelector(s),sv=$('#mx-s');if(!sv)return;
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches,PAL=['#FF7D3D','#C39BE8','#3FBFAE','#9CCB6B','#7FA9E6','#F2C14E','#E98AA8','#8FD3E8'];
const COR=Object.fromEntries(D.obj.map((o,k)=>[o.id,o.cor||PAL[k%PAL.length]])),met=id=>D.met.find(m=>m.id===id),ob1=m=>Object.entries(m.o).sort((a,b)=>b[1]-a[1])[0][0];
const mf=i=>Object.entries(i.m).sort((a,b)=>b[1]-a[1]||met(b[0]).peso-met(a[0]).peso),cor=i=>COR[ob1(met(mf(i)[0][0]))];
const mc=document.createElement('canvas').getContext('2d'),larg=(t,f,w=500)=>{mc.font=`${w} ${f}px Poppins,sans-serif`;return mc.measureText(t).width};
const quebra=(t,max,f,w)=>{const o=[];let l='';for(const p of t.split(' ')){const n=l?l+' '+p:p;if(l&&larg(n,f,w)>max){o.push(l);l=p}else l=n}o.push(l);return o};
const junta=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' e '+a[a.length-1],EXT=D.T&&TEXTO.ext;
const PF=[['A','Todas as metas'],['C','Melhor conjunto'],['B','Lista das mais valiosas']];
let P,I=[],sel=null,pf='A',auto=0,mexeu=false;const cel=()=>innerWidth<700;
function cadeia(id){const s=new Set([id]),t=id[0];const liga=m=>Object.entries(m.o).filter(e=>e[1]===3).forEach(e=>s.add(e[0]));
 if(t==='I'){const i=D.ini.find(x=>x.id===id);Object.keys(i.m).forEach(g=>s.add(g));Object.keys(i.k).forEach(k=>s.add(k));Object.entries(i.m).filter(e=>e[1]===3).forEach(e=>liga(met(e[0])))}
 if(t==='M'){I.filter(i=>i.m[id]).forEach(i=>s.add(i.id));D.ind.filter(k=>k.m===id).forEach(k=>s.add(k.id));Object.keys(met(id).o).forEach(o=>s.add(o))}
 if(t==='O'){D.met.filter(m=>m.o[id]===3).forEach(m=>{s.add(m.id);I.filter(i=>i.m[m.id]===3).forEach(i=>s.add(i.id));D.ind.filter(k=>k.m===m.id).forEach(k=>s.add(k.id))})}
 return s}
const papel=(i,p)=>D.areas.filter((a,k)=>i.raci[k]===p);
function desenha(entra){const c=cel(),W=c?350:1104,cw=c?21:33,nM=D.met.length,nK=c?0:D.ind.length,nA=c?0:D.areas.length,g=c?6:12;
 const xC=nM*cw+g,cwid=c?W-xC:W-(nM+nK+nA)*cw-3*g-(c?0:10),xK=xC+cwid+g,xA=xK+nK*cw+g+10,f=c?12.4:15,f2=c?12.4:13.6,NL=(t,b)=>quebra(t,cwid-(c?14:26),larg(t,f,b?700:500)>cwid-26?f2:f,b?700:500).length,mxl=Math.max(...I.map(i=>NL(i.t,1)),...D.obj.map(o=>NL(o.t,1))),rh=c?(mxl>2?48:38):(mxl>1?40:34),hc=(()=>{let h=c?146:178;const z=c?12:13.2,T=[...D.met.map(m=>m.cc||m.c),...(c?[]:[...D.ind.map(k=>k.t),...D.areas])];while(h<260&&T.some(w=>quebra(w,h-22,z,700).length>2))h+=8;return h})(),yM=I.length*rh+g,yO=yM+hc+g,H=yO+D.obj.length*rh+4;
 const S=sel?cadeia(sel):null,on=id=>!S||S.has(id),op=v=>v?1:.26;let q='';
 const xm=k=>k*cw+cw/2,xk=k=>xK+k*cw+cw/2,xa=k=>xA+k*cw+cw/2,yi=k=>k*rh+rh/2,yo=k=>yO+k*rh+rh/2;
 // trilhos
 q+='<g stroke="#ffffff14">';I.forEach((i,k)=>{q+=`<path d="M0 ${yi(k)}H${W}"/>`});D.obj.forEach((o,k)=>{q+=`<path d="M0 ${yo(k)}H${c?W:xK+nK*cw}"/>`});for(let k=0;k<nM;k++)q+=`<path d="M${xm(k)} 0V${H}"/>`;for(let k=0;k<nK;k++)q+=`<path d="M${xk(k)} 0V${H}"/>`;for(let k=0;k<nA;k++)q+=`<path d="M${xa(k)} 0V${yM}"/>`;q+='</g>';
 // fios da seleção
 const fio=(d,x,n)=>`<path d="${d}" pathLength="1" class="mxf" style="animation-delay:${n}s" fill="none" stroke="${x}" stroke-width="2.6" stroke-linejoin="round"/>`;let pt='',fi='';
 const ponto=(x,y,v,a,b)=>{const l=!S||(S.has(a)&&S.has(b)),r=c?5:6.4;pt+=v===3?`<circle cx="${x}" cy="${y}" r="${l&&S?r+1.8:r}" fill="#FFB52E" opacity="${op(l)}"/>`:`<circle cx="${x}" cy="${y}" r="${r-1}" fill="#1a120e" stroke="#4CC9F0" stroke-width="2.4" opacity="${op(l)}"/>`;return S&&l&&v===3};
 I.forEach((i,r)=>{D.met.forEach((m,k)=>{if(i.m[m.id]&&ponto(xm(k),yi(r),i.m[m.id],i.id,m.id))fi+=fio(`M${xC} ${yi(r)}H${xm(k)}V${yM}`,'#FFB52E',0)});
  if(!c){D.ind.forEach((n,k)=>{if(i.k[n.id]&&ponto(xk(k),yi(r),i.k[n.id],i.id,n.id))fi+=fio(`M${xC+cwid} ${yi(r)}H${xk(k)}V${yM}`,'#FFB52E',0)});
   [...i.raci].forEach((p,k)=>{if(p==='-')return;const l=on(i.id),K={A:['#FFB52E','#2A1C08'],R:['#7FD08C','#10261A'],C:['#1a120e','#FBEEE5']}[p];pt+=`<g opacity="${op(l)}"><circle cx="${xa(k)}" cy="${yi(r)}" r="11.5" fill="${K[0]}" ${p==='C'?'stroke="#D9C8BA" stroke-width="1.6"':''}/><text x="${xa(k)}" y="${yi(r)+4.8}" text-anchor="middle" font-size="13" font-weight="700" fill="${K[1]}">${p}</text></g>`})}});
 D.met.forEach((m,k)=>D.obj.forEach((o,r)=>{const v=m.o[o.id];if(!v)return;if(ponto(xm(k),yo(r),v,m.id,o.id))fi+=fio(`M${xm(k)} ${yM+hc}V${yo(r)}H${xC}`,COR[o.id],.45);if(!c)D.ind.forEach((n,j)=>{if(n.m===m.id&&ponto(xk(j),yo(r),v,n.id,o.id))fi+=fio(`M${xk(j)} ${yM+hc}V${yo(r)}H${xC+cwid}`,COR[o.id],.45)})}));
 q+=fi+pt;
 // faixas
 const faixa=(id,t,x,y,w,h,k,b)=>{const s=sel===id,l=on(id),wt=b||s?700:500,fz=larg(t,f,700)>w-26?f2:f,L=quebra(t,w-(c?14:26),fz,700);return `<g class="mxn" data-id="${id}" tabindex="0" role="button" aria-pressed="${s}" aria-label="${t}" opacity="${l?1:.52}"><rect x="${x}" y="${y+2}" width="${w}" height="${h-4}" rx="8" fill="${s?'#E5662C':l&&S?'#4a3022':'#2d201a'}" stroke="${s?'#FF9A5E':'#ffffff24'}"/><rect x="${x}" y="${y+2}" width="${c?4:6}" height="${h-4}" rx="2" fill="${s?'#FFD9A0':k}"/>${L.map((z,n)=>`<text x="${x+(c?10:18)}" y="${y+h/2+fz*.36+(n-(L.length-1)/2)*(c?14:15.5)}" font-size="${fz}" font-weight="${wt}" fill="#fff">${z}</text>`).join('')}</g>`};
 I.forEach((i,r)=>{q+=faixa(i.id,i.t,xC,r*rh,cwid,rh,cor(i))});D.obj.forEach((o,r)=>{q+=faixa(o.id,o.t,xC,yO+r*rh,cwid,rh,COR[o.id],1)});
 const col=(id,t,x,k,falta)=>{const s=sel===id,l=on(id),z=c?12:13.2,L=quebra(t,hc-22,z,700),cx=x+cw/2,cl=id&&id[0]!=='A';return `<g ${cl?`class="mxn" data-id="${id}" tabindex="0" role="button" aria-pressed="${s}" aria-label="${t}"`:''} opacity="${id&&!l?.52:1}"><rect x="${x+1.5}" y="${yM}" width="${cw-3}" height="${hc}" rx="7" fill="${s?'#E5662C':l&&S&&cl?'#4a3022':'#2d201a'}" stroke="${falta===2?'#FF6B5A':falta===1?'#FFB52E':'#ffffff24'}" ${falta?'stroke-width="2.4" stroke-dasharray="5 4"':''}/><rect x="${x+1.5}" y="${yM}" width="${cw-3}" height="5" rx="2" fill="${k}"/>${L.map((w,n)=>`<text transform="translate(${cx+z*.35+(n-(L.length-1)/2)*14.2} ${yM+hc-10}) rotate(-90)" font-size="${z}" font-weight="${s?700:500}" fill="#fff">${w}</text>`).join('')}</g>`};
 D.met.forEach((m,k)=>{q+=col(m.id,m.cc||m.c,k*cw,COR[ob1(m)],P.f>>k&1?0:P.l>>k&1?1:2)});
 if(!c){D.ind.forEach((n,k)=>{q+=col(n.id,n.t,xK+k*cw,COR[ob1(met(n.m))])});D.areas.forEach((a,k)=>{q+=col('A'+k,a,xA+k*cw,'#C9A24D').replace('opacity="0.52"','')})}
 // núcleo
 const mx=xC+cwid/2,my=yM+hc/2,rt=D.T.rot,z=c?12:14.5;q+=`<rect x="${xC}" y="${yM}" width="${cwid}" height="${hc}" rx="12" fill="#17100d" stroke="#ffffff24"/><path d="M${xC+10} ${yM+10}L${xC+cwid-10} ${yM+hc-10}M${xC+cwid-10} ${yM+10}L${xC+10} ${yM+hc-10}" stroke="#C9A24D" stroke-width="1.8" opacity=".75"/><circle cx="${mx}" cy="${my}" r="${c?30:36}" fill="#17100d" stroke="#E5662C" stroke-width="2.4"/><text x="${mx}" y="${my+(D.T.h.longo&&D.T.h.longo!==D.T.h.curto?-1:5)}" text-anchor="middle" font-size="${c?13:16}" font-weight="700" fill="#fff">${D.T.h.curto}</text>${D.T.h.longo&&D.T.h.longo!==D.T.h.curto?`<text x="${mx}" y="${my+15}" text-anchor="middle" font-size="${c?11.5:13}" fill="#FF9A5E">até ${D.T.h.longo}</text>`:''}`;
 const tx=(x,y,t)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${z}" font-weight="700" fill="#FBEEE5" stroke="#17100d" stroke-width="7" paint-order="stroke">${t}</text>`;q+=tx(mx,yM+(c?22:27),rt.iniciativas)+tx(mx,yM+hc-(c?14:16),rt.objetivos);
 if(!c)[[xC+(cwid/2-36)/2,rt.metas],[xC+cwid-(cwid/2-36)/2,rt.indicadores]].forEach(a=>{const L=quebra(a[1],cwid/2-58,z,700);L.forEach((w,n)=>{q+=tx(a[0],my+5+(n-(L.length-1)/2)*18,w)})});
 const foco=document.activeElement&&document.activeElement.closest&&document.activeElement.closest('#mx-s .mxn'),fid=foco&&foco.dataset.id;
 sv.setAttribute('viewBox',`0 0 ${W} ${H}`);sv.innerHTML=q;if(fid){const n=sv.querySelector(`[data-id="${fid}"]`);if(n)n.focus({preventScroll:true})}painel()}
function painel(){const e=(c,s,t)=>`<div class="elo" style="--c:${c}"><small>${s}</small>${t}</div>`,b=t=>`<b>${t}</b>`,sp=t=>`<span>${t}</span>`,x=$('#mx-c');
 if(!sel)return;const t=sel[0];let h='',q='';
 if(t==='I'){const i=D.ini.find(a=>a.id===sel),F=(x=>x.length?x:mf(i).slice(0,1))(mf(i).filter(a=>a[1]===3)).map(a=>met(a[0])),K=(x=>x.length?x:D.ind.filter(k=>i.k[k.id]))(D.ind.filter(k=>i.k[k.id]===3)),O=[...new Set(F.map(ob1))].map(o=>D.obj.find(a=>a.id===o)),C=papel(i,'C');q=i.t;
  h=e(COR[O[0].id],F.length>1?'Metas':'Meta',F.map(m=>b(m.t)).join(''))+e('#FFB52E',K.length>1?'Indicadores':'Indicador',K.map(k=>b(k.t)+sp(`${k.de} → ${k.para}`)).join(''))+e(COR[O[0].id],O.length>1?'Objetivos':'Objetivo',O.map(o=>b(o.t)).join(''))+e('#7FD08C','Responsáveis',b(`${papel(i,'R').join(', ')} responde`)+sp(`${papel(i,'A').join(', ')} aprova${C.length?`; ${junta(C)} ${C.length>1?'são consultadas':'é consultada'}`:''}`))}
 else if(t==='M'){const m=met(sel),L=I.filter(i=>i.m[sel]).sort((a,c)=>c.m[sel]-a.m[sel]),K=D.ind.filter(k=>k.m===sel),o=D.obj.find(a=>a.id===ob1(m)),R=[...new Set(L.filter(i=>i.m[sel]===3).flatMap(i=>papel(i,'R')))],F=L.filter(i=>i.m[sel]===3);q=m.t;
  h=e('#FFB52E','Iniciativas',L.length?(F.length?F.map(i=>b(i.t)).join(''):b('Sem ligação forte'))+(L.length>F.length?sp(`Ligação moderada: ${junta(L.filter(i=>i.m[sel]<3).map(i=>i.t))}`):''):b('Nenhuma neste portfólio'))+e('#FFB52E',K.length>1?'Indicadores':'Indicador',K.map(k=>b(k.t)+sp(`${k.de} → ${k.para}`)).join(''))+e(COR[o.id],'Objetivo',b(o.t))+e('#7FD08C','Áreas que respondem',b(R.length?junta(R):'A definir'))}
 else if(t==='O'){const m=D.met.filter(a=>a.o[sel]===3),L=I.filter(i=>m.some(a=>i.m[a.id]===3)),R=[...new Set(L.flatMap(i=>papel(i,'R')))],K=D.ind.filter(k=>m.some(a=>a.id===k.m));q=D.obj.find(o=>o.id===sel).t;
  h=e(COR[sel],m.length>1?'Metas':'Meta',m.map(a=>b(a.t)).join(''))+e('#FFB52E','Indicadores',K.map(k=>b(k.t)).join(''))+e('#FFB52E','Iniciativas',L.length?L.map(i=>b(i.t)).join(''):b('Sem ligação forte neste portfólio'))+e('#7FD08C','Áreas que respondem',b(R.length?junta(R):'A definir'))}
 else{const k=D.ind.find(a=>a.id===sel),L=I.filter(i=>i.k[sel]===3),m=met(k.m),o=D.obj.find(a=>a.id===ob1(m));q=k.t;h=e('#FFB52E','Evolução prevista',b(`${k.de} → ${k.para}`))+e(COR[o.id],'Meta',b(m.t))+e(COR[o.id],'Objetivo',b(o.t))+e('#7FD08C','Iniciativas',L.length?L.map(i=>b(i.t)).join(''):b('Sem ligação forte neste portfólio'))}
 $('#mx-q').innerHTML=`<small>${{I:'Iniciativa',M:'Meta',O:'Objetivo',K:'Indicador'}[t]}</small>${q}`;x.innerHTML=h}
function carteira(k){pf=k;P=M.mede(D.ref[k]);I=M.lista(P.m);document.querySelectorAll('#mx-p button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===k));
 const nm=m=>m.fr||`a meta “${m.c}”`,sf=D.met.filter((m,j)=>!(P.f>>j&1)&&P.l>>j&1).map(nm),sl=D.met.filter((m,j)=>!(P.l>>j&1)).map(nm),com=a=>junta(a).replace(/(^|, | e )a (?=meta)/g,'$1a ');
 $('#mx-l').innerHTML=!sf.length&&!sl.length?`<b>Todas as metas têm ligação forte</b> com pelo menos uma iniciativa. São ${I.length} iniciativas e ${M.nf(P.v)} pontos de valor.`:`${sl.length?`<b>Sem iniciativa:</b> ${com(sl)}. `:''}${sf.length?`<b>Sem ligação forte:</b> ${com(sf)}. `:''}O contorno tracejado mostra onde reforçar antes da aprovação.`;
 if(!sel||(sel[0]==='I'&&!I.some(i=>i.id===sel)))sel=I[0].id;desenha()}
$('#mx-p').innerHTML=PF.map(p=>`<button type="button" data-k="${p[0]}">${p[1]}</button>`).join('');
const para=()=>{mexeu=true;clearInterval(auto)};
$('#mx-p').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;para();const k=b.dataset.k,pp=M.mede(D.ref[k]),g=D.met.find((m,j)=>!(pp.l>>j&1))||D.met.find((m,j)=>!(pp.f>>j&1));if(g)sel=g.id;carteira(k)});
sv.addEventListener('click',e=>{const n=e.target.closest('.mxn');if(n){para();sel=n.dataset.id;desenha()}});
sv.addEventListener('keydown',e=>{const n=e.target.closest('.mxn');if(n&&(e.key==='Enter'||e.key===' ')){e.preventDefault();para();sel=n.dataset.id;desenha()}});
let lg=innerWidth;addEventListener('resize',()=>{if((lg<700)!==(innerWidth<700))desenha();lg=innerWidth});
carteira('A');if(document.fonts)document.fonts.ready.then(()=>desenha());
new IntersectionObserver((es,o)=>es.forEach(e=>{if(!e.isIntersecting)return;o.disconnect();if(rm||mexeu)return;let k=0;auto=setInterval(()=>{if(mexeu||++k>=I.length){clearInterval(auto);if(!mexeu){sel=I[0].id;desenha()}return}sel=I[k].id;desenha()},2600)}),{threshold:.35}).observe(sv);
})();
