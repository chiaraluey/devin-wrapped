const {chromium}=require('playwright-core');
const [,,W,H,name]=process.argv;const w=+W,h=+H;
const FPS=60,DUR=16,N=FPS*DUR,dir=`/home/ubuntu/repos/devin-wrapped/video/${name}`;
require('fs').mkdirSync(dir,{recursive:true});
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
// cursor path keyframes [time s, x frac, y frac]
const K=[[7.2,1.08,.78],[7.9,.72,.84],[8.3,.15,.9],[8.85,.35,.66],[9.2,.88,.92],[9.85,.6,.72],[10.15,.08,.82],[10.75,.5,.96],[11.05,.95,.68],[11.7,1.15,.5]];
function cur(t){if(t<K[0][0]||t>K[K.length-1][0])return null;for(let i=0;i<K.length-1;i++){const a=K[i],b=K[i+1];if(t<=b[0]){const u=ease((t-a[0])/(b[0]-a[0]));return [(a[1]+(b[1]-a[1])*u)*w,(a[2]+(b[2]-a[2])*u)*h]}}}
(async()=>{const b=await chromium.launch({executablePath:process.env.HOME+'/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome',args:['--use-gl=swiftshader','--enable-unsafe-swiftshader']});
const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:2});
await p.addInitScript(()=>{let now=0,q=[];performance.now=()=>now;window.requestAnimationFrame=cb=>{q.push(cb);return q.length};
 window.__step=ms=>{now+=ms;const c=q;q=[];c.forEach(f=>f(now));document.getAnimations().forEach(a=>{a.pause();a.currentTime=Math.max(0,now-(window.__show||0))})}});
await p.goto('file:///home/ubuntu/repos/devin-wrapped/devin-wrapped.html?s=3');
await p.waitForFunction(()=>document.querySelector('.slide canvas'));
await p.evaluate(()=>{S[3].dur=1e9;window.__show=performance.now();
 document.getElementById('bars').style.display='none';document.getElementById('hint').style.display='none';
 const sub=[...document.querySelectorAll('.slide .mono')].find(e=>/114/.test(e.textContent));if(sub)sub.textContent='114 times in 421 messages';
 const c=document.createElement('div');c.id='vc';c.innerHTML='<svg width="34" height="34" viewBox="0 0 24 24"><path d="M4 2l16 9-7 1.6-3.6 6.9z" fill="#0b0b0b" stroke="#f3ede2" stroke-width="1.6" stroke-linejoin="round"/></svg>';
 c.style.cssText='position:fixed;left:0;top:0;z-index:99;pointer-events:none;display:none;filter:drop-shadow(0 3px 6px rgba(0,0,0,.35))';document.body.appendChild(c)});
for(let f=0;f<N;f++){const t=f/FPS,c=cur(t);
 await p.evaluate(([c,ms])=>{const v=document.getElementById('vc'),el=document.querySelector('.slide');
  if(c){v.style.display='block';v.style.transform=`translate(${c[0]-4}px,${c[1]-2}px)`;el.dispatchEvent(new PointerEvent('pointermove',{clientX:c[0],clientY:c[1],bubbles:true}))}
  else if(v.style.display==='block'){v.style.display='none';el.dispatchEvent(new PointerEvent('pointermove',{clientX:-9999,clientY:-9999,bubbles:true}))}
  window.__step(ms)},[c,1000/FPS]);
 await p.screenshot({path:`${dir}/${String(f).padStart(4,'0')}.jpg`,type:'jpeg',quality:94});
 if(f%120===0)console.log(name,f)}
await b.close()})();
