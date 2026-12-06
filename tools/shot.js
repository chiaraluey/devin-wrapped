const {chromium}=require('playwright-core');
const [,,W,H,pre,waits]=process.argv;
(async()=>{const b=await chromium.launch({executablePath:process.env.HOME+'/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome',args:['--use-gl=swiftshader','--enable-unsafe-swiftshader']});
const ws=JSON.parse(waits);
await Promise.all(ws.map(async([s,ms])=>{const p=await b.newPage({viewport:{width:+W,height:+H}});await p.goto('file:///home/ubuntu/repos/devin-wrapped/devin-wrapped.html?s='+s);await p.waitForTimeout(ms);
 if(s===3)await p.mouse.move(+W*.5,+H*.8);await p.screenshot({path:`/home/ubuntu/repos/devin-wrapped/shots/${pre}${s}.png`});await p.close()}));
await b.close()})();
