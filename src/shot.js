const {spawn}=require('child_process'),fs=require('fs');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
  const only=process.argv[2]?process.argv[2].split(','):null;
  const ch=spawn('chromium',['--headless=new','--no-sandbox','--remote-debugging-port=9444','--user-data-dir='+process.env.TMPDIR+'/sb-prof','--mute-audio','--autoplay-policy=no-user-gesture-required','about:blank'],{stdio:'ignore'});
  let t;for(let i=0;i<40&&!t;i++){await sleep(250);try{t=(await(await fetch('http://127.0.0.1:9444/json')).json()).find(x=>x.type==='page')}catch{}}
  const ws=new WebSocket(t.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
  let id=0;const pend={},errs=[];
  ws.onmessage=m=>{const d=JSON.parse(m.data);if(d.id){pend[d.id](d);delete pend[d.id]}else if(d.method==='Runtime.exceptionThrown')errs.push(d.params.exceptionDetails.exception?.description||d.params.exceptionDetails.text);else if(d.method==='Runtime.consoleAPICalled'&&d.params.type==='error')errs.push('console: '+JSON.stringify(d.params.args.map(a=>a.value)));else if(d.method==='Network.requestWillBeSent'&&!/^(file|data|about)/.test(d.params.request.url))errs.push('NET '+d.params.request.url)};
  const c=(method,params={})=>new Promise(r=>{pend[++id]=r;ws.send(JSON.stringify({id,method,params}))});
  const ev=async e=>{const r=await c('Runtime.evaluate',{expression:e,awaitPromise:true,returnByValue:true});if(r.result.exceptionDetails)errs.push('EVAL '+e.slice(0,60)+' '+r.result.exceptionDetails.exception?.description);return r.result.result?.value};
  for(const d of['Runtime','Page','Network'])await c(d+'.enable');
  const load=async(w,h,mob)=>{await c('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:mob?2:1,mobile:!!mob});await c('Page.navigate',{url:'about:blank'});await c('Page.navigate',{url:'file://'+__dirname+'/../docs/index.html#test'});await sleep(900)};
  const snap=async n=>{const r=await c('Page.captureScreenshot',{format:'png'});fs.writeFileSync('shots/'+n+'.png',Buffer.from(r.result.data,'base64'))};
  const over=()=>ev(`(()=>{const o=[];document.querySelectorAll('.box,.meta,.phone,.acts,header,.tick,.reddit,#gate,.meta h2,.box h3,.row,.box p,.btn').forEach(e=>{if(e.closest('.layer:not(.on)')||!e.offsetWidth)return;if(e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+2)o.push((e.id||e.className||e.tagName)+' "'+e.textContent.trim().slice(0,24)+'" '+e.scrollWidth+'x'+e.scrollHeight+'>'+e.clientWidth+'x'+e.clientHeight)});return JSON.stringify({doc:[document.documentElement.scrollWidth,document.documentElement.scrollHeight,innerWidth,innerHeight],o})})()`);
  fs.mkdirSync('shots',{recursive:true});
  const want=n=>!only||only.includes(n);
  const T='window.__S';
  for(const [n,w,h,m] of [['d1440',1440,900],['d1920',1920,950],['d1366',1366,650],['d1536',1536,765],['d1100',1100,800],['m390',390,844,1],['ipad',820,1180,1]]) if(want(n)){
    await load(w,h,m);await snap(n+'-gate');console.log(n,'gate',await over());await ev(`document.querySelector('#goMute').click()`);await sleep(3600);await snap(n);console.log(n,await over());
    if(m){await ev('window.scrollTo(0,700)');await sleep(300);await snap(n+'-scroll')}
  }
  if(want('states')){
    await load(1440,900);await ev(`document.querySelector('#goLoud').click()`);await sleep(1500);
    await ev(`document.querySelectorAll('.card')[3].click()`);await sleep(900);await snap('reveal');await ev(`document.querySelector('#reveal').click()`);await sleep(1900);await snap('knock');await sleep(2600);
    await ev(`document.querySelector('#q').value='mais quoi ?';document.querySelector('.search').requestSubmit()`);await sleep(300);await snap('feur');
    await ev(`document.querySelector('#spin').click();document.querySelector('#press').click()`);await sleep(1400);await snap('casino');await sleep(2500);
    await ev(`document.querySelector('#bang').click()`);await sleep(2500);await snap('light');
    await ev(T+'.sixSeven()');await sleep(600);
    ;await sleep(3000);await ev(T+'.sixSeven();0');await sleep(500);await snap('six');await sleep(3000);
    await ev(T+`.S.seen={six:1,log:1};${T}.setIQ(20)`);await sleep(900);await snap('stage3');
    await ev(T+'.boss(true)');await sleep(300);await snap('boss');console.log('title',await ev('document.title'));await ev(T+'.boss(false)');
    await ev(T+'.setIQ(0)');await sleep(1600);await snap('end');console.log('ended',await ev(T+'.S.ended'));await ev(`document.querySelector('#again').click()`);await sleep(500);console.log('respawn',await ev(`[${T}.S.iq,${T}.S.ended,document.querySelector('#app').inert].join()`));
    await ev(`document.querySelector('#run').dispatchEvent(new PointerEvent('pointerdown',{clientX:document.querySelector('#run').getBoundingClientRect().left+10,clientY:500}))`);await sleep(500);console.log('manual',await ev(`[${T}.R.lane,${T}.R.manual.toFixed(1)].join()`));
    console.log('fps',await ev(`new Promise(r=>{let n=0,t=performance.now();const f=()=>{n++;performance.now()-t<3000?requestAnimationFrame(f):r((n/3).toFixed(1))};f()})`));
  }
  if(want('calm')){await load(1440,900);await ev(`document.querySelector('#calm').checked=true;document.querySelector('#goMute').click()`);await sleep(2500);await snap('calm');await load(390,844,1);await ev(`document.querySelector('#goMute').click()`);await sleep(800);await ev('window.scrollTo(0,99999)');await sleep(400);await snap('m390-end');}
  console.log('ERRORS',JSON.stringify([...new Set(errs)],null,1));ws.close();ch.kill();process.exit(0);
})();
