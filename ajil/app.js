{
const still=matchMedia('(prefers-reduced-motion: reduce)').matches||(navigator.connection&&navigator.connection.saveData),vs=document.querySelectorAll('video');
const load=v=>v.L||(v.L=fetch(v.dataset.v).then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>{v.src=URL.createObjectURL(new Blob([b],{type:'video/mp4'}))}).catch(()=>{v.src=v.dataset.v}));
document.addEventListener('contextmenu',e=>{if(e.target.closest('video'))e.preventDefault()});
if(!('IntersectionObserver' in window))vs.forEach(v=>{v.controls=true;load(v)});
else{const io=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;v.on=e.isIntersecting;if(!v.on){v.pause();return}load(v).then(()=>{if(still||!v.on)return;const p=v.play();if(p)p.catch(()=>{if(v.on)v.controls=true})})}),{threshold:.3});vs.forEach(v=>{v.muted=true;v.controls=still;io.observe(v)})}
const fm=n=>String(n).replace(/\B(?=(\d{3})+$)/g,'\u202f').replace('-','−');
document.querySelectorAll('.ch[data-c]').forEach(box=>{
const c=JSON.parse(box.dataset.c),NS='http://www.w3.org/2000/svg',el=(t,a,x)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(x!=null)e.textContent=x;return e};
const svg=el('svg',{role:'img','aria-label':box.getAttribute('aria-label')||''});box.append(svg);
const draw=()=>{const W=box.clientWidth,H=Math.min(340,Math.max(250,W*.5)),L=c.pad||52,R=c.right||14,T=26,B=40;if(!W)return;svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.setAttribute('height',H);svg.replaceChildren();
const X=v=>L+(v-c.x[0])/(c.x[1]-c.x[0])*(W-L-R),Y=v=>T+(c.y[1]-v)/(c.y[1]-c.y[0])*(H-T-B);
c.yt.forEach(v=>{svg.append(el('line',{x1:L,x2:W-R,y1:Y(v),y2:Y(v),stroke:v===c.base?'var(--soft)':'var(--line)','stroke-width':v===c.base?1.5:1}),el('text',{x:L-9,y:Y(v)+5,'text-anchor':'end'},fm(v)+(c.yu||'')))});
c.xt.forEach(v=>svg.append(el('text',{x:X(v),y:H-14,'text-anchor':'middle'},fm(v)+(v===c.xt[c.xt.length-1]?' '+c.xu:''))));
c.s.forEach(s=>svg.append(el('path',{d:'M'+s.p.map(q=>X(q[0]).toFixed(1)+' '+Y(q[1]).toFixed(1)).join('L'),fill:'none',stroke:s.c,'stroke-width':3,'stroke-linejoin':'round','stroke-linecap':'round'})));
(c.m||[]).forEach(q=>{svg.append(el('circle',{cx:X(q[0]),cy:Y(q[1]),r:6,fill:q[3],stroke:'var(--bg)','stroke-width':2}),el('text',{x:X(q[0])+(q[4]||0),y:Y(q[1])+(q[5]||-14),'text-anchor':q[6]||'start',class:'l'},q[2]))});
const ln=el('line',{y1:T,y2:H-B,stroke:'var(--soft)','stroke-width':1,visibility:'hidden'}),tx=el('text',{y:14,class:'l',visibility:'hidden'});svg.append(ln,tx);
const at=e=>{const r=svg.getBoundingClientRect(),x=(e.clientX-r.left)*W/r.width,h=Math.max(c.x[0],Math.min(c.x[1],c.x[0]+(x-L)/(W-L-R)*(c.x[1]-c.x[0])));const v=c.s.map(s=>{let i=s.p.findIndex(q=>q[0]>=h);if(i<1)i=1;const a=s.p[i-1],b=s.p[i];return (s.n?s.n+' ':'')+fm(Math.round((a[1]+(b[1]-a[1])*(h-a[0])/(b[0]-a[0]))/(c.r||1))*(c.r||1))+(c.yu||'')});
ln.setAttribute('x1',X(h));ln.setAttribute('x2',X(h));tx.setAttribute('x',Math.min(W-R-4,Math.max(L,X(h))));tx.setAttribute('text-anchor',X(h)>W/2?'end':'start');tx.textContent=(Math.round(h*2)/2)+' '+c.xu+': '+v.join(', ');ln.setAttribute('visibility','visible');tx.setAttribute('visibility','visible')};
svg.onpointermove=at;svg.onpointerdown=at;svg.onpointerleave=()=>{ln.setAttribute('visibility','hidden');tx.setAttribute('visibility','hidden')}};
const ro=new ResizeObserver(draw);ro.observe(box)});
}
