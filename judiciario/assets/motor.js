/* Motor de cálculo: enumera as combinações viáveis e encontra a fronteira eficiente.
   Valor = soma de peso × força, mais as perdas e os ganhos prováveis. Risco = desvio-padrão do valor. */
window.MOTOR=(()=>{'use strict';
const D=window.DADOS,n=D.ini.length,ix=Object.fromEntries(D.ini.map((i,k)=>[i.id,k])),bit=id=>1<<ix[id];
const custo=D.ini.map(i=>Math.round(i.custo*10)),dep=D.ini.map(i=>i.dep.reduce((a,d)=>a|bit(d),0)),exc=D.exc.map(e=>bit(e[0])|bit(e[1]));
const forte=D.ini.map(i=>D.met.reduce((a,m,g)=>a|(i.m[m.id]===3?1<<g:0),0)),liga=D.ini.map(i=>D.met.reduce((a,m,g)=>a|(i.m[m.id]?1<<g:0),0)),TODAS=(1<<D.met.length)-1;
const viavel=m=>{for(let k=0;k<n;k++)if(m>>k&1&&(m&dep[k])!==dep[k])return false;return !exc.some(e=>(m&e)===e)};
const mede=m=>{let c=0,v=0,f=0,l=0;const s=D.ris.map(()=>0);for(let k=0;k<n;k++)if(m>>k&1){c+=custo[k];v+=D.ini[k].ve;f|=forte[k];l|=liga[k];D.ris.forEach((r,j)=>{s[j]+=r.imp[k]})}
  return{m,c:c/10,v,r:Math.sqrt(D.ris.reduce((a,r,j)=>a+r.p*(1-r.p)*s[j]*s[j],0)),f,l}};
let T=null;const todas=()=>{if(!T){T=[];for(let m=1;m<1<<n;m++)if(viavel(m))T.push(mede(m))}return T};
const filtra=({teto=99,exige=0,trava=0,fora=0}={})=>todas().filter(t=>t.c<=teto+1e-9&&(t.m&trava)===trava&&!(t.m&fora)&&(!exige||(exige===1?t.l:t.f)===TODAS));
const fronteira=L=>{const F=[];let b=-1;for(const t of [...L].sort((a,b)=>Math.abs(a.r-b.r)>1e-6?a.r-b.r:b.v-a.v))if(t.v>b+1e-9){F.push(t);b=t.v}return F};
const porValor=(teto,trava=0,fora=0)=>{let m=0;const tenta=q=>{if(viavel(q)&&!(q&fora)&&mede(q).c<=teto+1e-9)m=q};if(trava)tenta(trava);
  D.ini.map((i,k)=>k).sort((a,b)=>D.ini[b].v-D.ini[a].v).forEach(k=>tenta(m|1<<k|dep[k]));return m?mede(m):null};
const lista=m=>D.ini.filter((i,k)=>m>>k&1);
const nf=(x,d=0)=>x.toLocaleString('pt-BR',{minimumFractionDigits:d,maximumFractionDigits:d});
return{D,n,todas,filtra,fronteira,porValor,mede,lista,viavel,nf,bit,TODAS}})();
