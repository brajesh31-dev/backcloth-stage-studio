const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const http=require('node:http');
const {chromium}=require('playwright');
const root=path.resolve(__dirname,'../site');
const prefix='/backcloth-stage-studio/';
const files=new Set(fs.readdirSync(root,{recursive:true}).filter(x=>fs.statSync(path.join(root,x)).isFile()));
const mime={'.html':'text/html','.mjs':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.txt':'text/plain','.xml':'application/xml'};
const server=http.createServer((req,res)=>{
  const url=new URL(req.url,'http://localhost');
  let name=url.pathname.startsWith(prefix)?url.pathname.slice(prefix.length):'';
  if(url.pathname===prefix) name='index.html';
  const ok=files.has(name);
  if(!ok) name='404.html';
  res.writeHead(ok?200:404,{'Content-Type':mime[path.extname(name)]||'text/plain'});
  res.end(fs.readFileSync(path.join(root,name)));
});

async function overflow(page) {
  const r=await page.evaluate(()=>({
    viewport:innerWidth,width:document.documentElement.scrollWidth,
    offenders:[...document.querySelectorAll('body *')].filter(el=>el.getBoundingClientRect().right>innerWidth+1).map(el=>el.tagName).slice(0,8)
  }));
  assert.ok(r.width<=r.viewport,JSON.stringify(r));
}

async function row(page,id) {
  return page.locator('#readout tr[data-plane="'+id+'"]').locator('td').allTextContents();
}

async function order(page) {
  return page.locator('#layers > g').evaluateAll(gs=>gs.map(g=>g.dataset.plane));
}

async function geometry(page,id,value) {
  assert.equal(await page.locator('#layers > g[data-plane="'+id+'"]').getAttribute('transform'),'translate('+value+' 0)');
}

async function journey(browser,url,width,motion) {
  const context=await browser.newContext({viewport:{width,height:900},reducedMotion:motion,hasTouch:width<=390});
  const page=await context.newPage();
  const errors=[],outside=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('request',r=>{if(!r.url().startsWith(url))outside.push(r.url())});
  for (const name of ['', 'work.html','ochre.html','salt.html','midnight.html','vermilion.html','studio.html','privacy.html']) {
    const response=await page.goto(url+name);
    assert.equal(response.status(),200);
    assert.equal(await page.locator('h1').count(),1);
    const images=await page.locator('img').evaluateAll(imgs=>imgs.every(i=>i.complete&&i.naturalWidth>0));
    assert.ok(images,name);
    await overflow(page);
  }
  await page.goto(url);
  await page.locator('nav a[href="./lab.html"]').click();
  await page.locator('#readout tr').first().waitFor({state:'visible'});
  assert.equal(await page.locator('#readout tr').count(),4);
  assert.deepEqual(await order(page),['horizon','portal','screen','wing']);
  assert.deepEqual(await row(page,'portal'),['1','-8','0','-8','Yes']);
  await geometry(page,'portal',-8);
  assert.equal(await page.locator('#undo').isDisabled(),true);
  await page.locator('#view').focus();
  await page.keyboard.press('ArrowDown');
  assert.deepEqual(await row(page,'portal'),['1','-8','2','-6','Yes']);
  await geometry(page,'portal',-6);
  await page.locator('#view').selectOption('7');
  assert.deepEqual(await row(page,'portal'),['1','-8','14','6','Yes']);
  await geometry(page,'portal',6);
  await page.locator('#offset').selectOption('20');
  await geometry(page,'portal',34);
  await page.locator('#rank').selectOption('3');
  assert.deepEqual(await order(page),['horizon','wing','screen','portal']);
  assert.deepEqual(await row(page,'portal'),['3','20','28','48','Yes']);
  assert.deepEqual(await row(page,'wing'),['1','0','14','14','Yes']);
  await geometry(page,'portal',48);
  await geometry(page,'wing',14);
  await page.locator('#plane').selectOption('screen');
  if(width<=390) await page.locator('#visible').tap();
  else await page.locator('#visible').uncheck();
  assert.deepEqual(await order(page),['horizon','wing','portal']);
  assert.deepEqual(await row(page,'screen'),['2','12','21','33','No']);
  assert.equal(await page.locator('#view-readout').textContent(),'Viewpoint 7 · 3/4 visible');
  await page.locator('#undo').click();
  assert.deepEqual(await order(page),['horizon','wing','screen','portal']);
  await page.locator('#undo').click();
  assert.deepEqual(await order(page),['horizon','portal','screen','wing']);
  await geometry(page,'portal',34);
  await page.locator('#scene').selectOption('salt');
  assert.equal(await page.locator('#scene-title').textContent(),'Salt Screen');
  assert.deepEqual(await row(page,'portal'),['1','10','0','10','Yes']);
  await page.locator('#undo').click();
  assert.equal(await page.locator('#scene-title').textContent(),'Ochre Passage');
  await geometry(page,'portal',34);
  await page.locator('#reset').click();
  assert.deepEqual(await row(page,'portal'),['1','-8','0','-8','Yes']);
  assert.equal(await page.locator('#undo').isDisabled(),true);
  assert.equal(await page.evaluate(()=>matchMedia('(prefers-reduced-motion: reduce)').matches),motion==='reduce');
  await overflow(page);
  const response=await page.goto(url+'missing-page');
  assert.equal(response.status(),404);
  assert.equal(await page.locator('h1').textContent(),'Off stage.');
  assert.deepEqual(errors,[]);
  assert.deepEqual(outside,[]);
  await context.close();
  console.log('Passed',width,motion);
}

(async()=>{
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const url='http://127.0.0.1:'+server.address().port+prefix;
  let browser;
  try{
    assert.ok(process.env.CHROMIUM_PATH,'Existing Chrome path required');
    browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,headless:true});
    for(const w of [1280,768,390,320]) {
      for(const m of ['no-preference','reduce']) await journey(browser,url,w,m);
    }
  }finally{
    if(browser)await browser.close();
    server.close();
  }
})().catch(e=>{console.error(e);process.exitCode=1});
