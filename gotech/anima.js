(()=>{'use strict';
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches,$$=(s,r=document)=>[...r.querySelectorAll(s)];
// 1. faixa da paleta: acompanha a leitura
const TN=['#4E6E8E','#35608F','#5E7D52','#7A4E6D','#B04A1C','#8E3B50','#2F6B6F'],f=document.createElement('div');f.className='fita';f.setAttribute('aria-hidden','true');f.innerHTML='<div>'+TN.map(c=>`<i style="background:${c}"></i>`).join('')+'</div>';document.body.prepend(f);
const an=()=>{const h=document.documentElement.scrollHeight-innerHeight;f.firstChild.style.clipPath=`inset(0 ${100-100*Math.min(1,Math.max(.03,scrollY/Math.max(1,h)))}% 0 0)`};addEventListener('scroll',an,{passive:true});addEventListener('resize',an);an();
if(rm)return;
document.documentElement.classList.add('viva');
// 2. título da abertura, palavra a palavra
const h=document.querySelector('.hero h1');if(h){let n=0;h.setAttribute('aria-label',h.textContent);const w=e=>[...e.childNodes].forEach(c=>{if(c.nodeType===3){const q=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{if(!t.trim())return q.append(t);const s=document.createElement('span');s.className='pal';s.setAttribute('aria-hidden','true');s.style.animationDelay=.15+n++*.09+'s';s.textContent=t;q.append(s)});c.replaceWith(q)}else w(c)});w(h)}
// 3. rede viva sobre a foto da abertura
const cv=document.querySelector('.hero canvas');if(cv){const x=cv.getContext('2d');let W,H,P,on=true,last=0;const mede=()=>{const r=cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;x.setTransform(d,0,0,d,0,0);const N=W<700?20:46;P=Array.from({length:N},(_,i)=>({x:W*(W<700?.05+.9*Math.random():.50+.5*Math.random()),y:H*(W<700?.12+.36*Math.random():.14+.76*Math.random()),a:Math.random()*6.3,v:.10+.16*Math.random(),r:i%6?2.1:4.2,c:i%6?'#FFE3C4':['#FF9A5E','#FFB52E','#8FC1E8','#D9A5CF'][(i/6|0)%4]}))};
 const L=()=>W<700?95:165;const passo=t=>{if(!on)return;requestAnimationFrame(passo);if(t-last<30)return;last=t;x.clearRect(0,0,W,H);P.forEach(p=>{p.x+=Math.cos(p.a)*p.v;p.y+=Math.sin(p.a)*p.v;p.a+=(Math.random()-.5)*.07;if(p.x<W*(W<700?.02:.48)||p.x>W-4||p.y<H*.1||p.y>H*(W<700?.52:.94))p.a+=Math.PI*.5});
  for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){const a=P[i],b=P[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<L()){const k=1-d/L();x.strokeStyle=`rgba(255,196,140,${(.52*k).toFixed(3)})`;x.lineWidth=1.1;x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke();if((i*7+j)%5===0){const q=((t/2600)+(i*.13+j*.07))%1;x.fillStyle=`rgba(255,226,170,${(.95*k).toFixed(3)})`;x.beginPath();x.arc(a.x+(b.x-a.x)*q,a.y+(b.y-a.y)*q,1.9,0,6.3);x.fill()}}}
  P.forEach(p=>{x.fillStyle=p.c;x.globalAlpha=.92;x.beginPath();x.arc(p.x,p.y,p.r,0,6.3);x.fill();x.globalAlpha=1})};
 mede();let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(mede,200)});new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&!on){on=true;requestAnimationFrame(passo)}else on=v}).observe(cv);requestAnimationFrame(passo)}
// 4. entrada dos blocos, em sequência, e números que contam
const num=b=>{const m=b.textContent.match(/^(\D*)(\d+)(\D*)$/);if(!m)return;const v=+m[2],t0=performance.now();(function q(n){const k=Math.min(1,Math.max(0,(n-t0)/1300)),e=1-(1-k)**3;b.textContent=m[1]+Math.round(v*e)+m[3];if(k<1)requestAnimationFrame(q)})(t0)};
const ob=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;ob.unobserve(e.target);e.target.classList.add('viu');$$('.nums b',e.target).forEach(num)}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
$$('.cap,section h2,section .lede,.linha,#dj,#tl,.eqg>div,.aviso,.cred,.nums,.rg>div,.lids,.sit,.fim .lede,.fim .acoes,.tlg,.djg').forEach(e=>{e.classList.add('entra');ob.observe(e)});
})();
