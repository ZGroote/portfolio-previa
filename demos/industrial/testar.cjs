const {chromium}=require(process.argv[2]+'/node_modules/playwright');
const {writeFileSync}=require('node:fs');
const assert=require('node:assert/strict');
(async()=>{
const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
try{
const page=await browser.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});
page.setDefaultTimeout(5000);
const errors=[],urls=[];
page.on('pageerror',e=>errors.push(String(e)));
page.on('request',r=>urls.push(r.url()));
const base='http://localhost:8765';
const demo='/demos/industrial/';
const nested='/repo-teste'+demo;
await page.route(base+'/repo-teste/**',async route=>{
  const url=new URL(route.request().url());
  if(url.pathname.endsWith('/teste.html'))return route.fulfill({contentType:'text/html',body:
    '<iframe style="width:390px;height:844px;border:0" src="./industrial/"></iframe><script>window.msg=[];addEventListener("message",e=>msg.push(e.data));</script>'});
  return route.fulfill({response:await route.fetch({url:base+url.pathname.replace('/repo-teste','')})});
});
await page.goto(base+'/repo-teste/demos/teste.html');
const frame=page.frameLocator('iframe');
const heading=text=>frame.getByRole('heading',{name:text,exact:true}).first().waitFor();
const go=async (hash,name)=>{await page.locator('iframe').evaluate((el,rota)=>el.contentWindow.postMessage({fonte:'portfolio',tipo:'ir',rota},location.origin),hash);await heading(name)};
await heading('Dashboard Geral');
for(const role of ['operador','supervisor','mecanico','gestor']){
  await frame.getByLabel('Perfil de demonstração').selectOption(role);
  await frame.getByLabel('Perfil de demonstração').waitFor();
}
await go('#/operador/scan?context=info','Informações da Máquina');
await frame.getByRole('button',{name:'Escanear QR de demonstração'}).click();
await heading('Torno CNC 02');
await go('#/operador/horimetro/torno-02','Registrar Horímetro');
await frame.locator('input[type=number]').fill('1240');
await frame.locator('button[type=submit]').click();
assert.equal(await frame.locator('input[type=number]').inputValue(),'1240');
await frame.locator('input[type=number]').fill('1256');
await frame.locator('button[type=submit]').click();
await page.waitForFunction(()=>msg.some(x=>x.nome==='horimetro-salvo'));
await go('#/operador/request?machineId=torno-02','Solicitar Manutenção');
const description='Vibração no eixo após a partida.';
await frame.locator('textarea').fill(description);
await frame.locator('input[type=number]').fill('1256');
await frame.getByRole('button',{name:'Enviar Solicitação'}).click();
await heading('Solicitação Enviada!');
await go('#/mecanico/pending','Solicitações Pendentes');
await frame.getByRole('link',{name:/Notificações/}).last().click();
await frame.getByText(description,{exact:true}).waitFor();
await frame.getByText(description,{exact:true}).click();
await heading('Solicitações Pendentes');
await frame.getByText(description,{exact:true}).waitFor();
await frame.getByRole('button',{name:'Aprovar'}).first().click();
await frame.getByRole('button',{name:'Fila Automática'}).click();
await page.waitForFunction(()=>msg.some(x=>x.nome==='chamado-recebido'));
await go('#/mecanico/task/os-109','Torno CNC 02');
await frame.getByRole('button',{name:'Iniciar Manutenção'}).click();
await frame.getByRole('button',{name:'Concluir Manutenção'}).click();
await frame.getByText('Concluída',{exact:true}).first().waitFor();
await go('#/gestor','Dashboard Geral');
await go('#/gestor/machine/torno-02','Torno CNC 02');
await frame.getByText('Lubrificação do eixo',{exact:true}).first().waitFor();
await go('#/gestor/qrcodes','QR Codes');
await frame.locator('main .inline-block svg').first().waitFor();
assert.deepEqual(await page.evaluate(()=>msg.filter(x=>x.tipo==='acao').map(x=>x.nome)),['maquina-aberta','horimetro-salvo','chamado-aberto','chamado-recebido']);
for(const [width,height,file] of [[390,844,'capa-m.webp'],[1280,800,'capa.webp']]){
  await page.setViewportSize({width,height});
  await page.goto(base+demo);
  await page.getByRole('heading',{name:'Dashboard Geral'}).waitFor();
  await page.getByText('Torno CNC 02',{exact:true}).first().waitFor();
  const png=await page.screenshot({animations:'disabled'});
  const webp=await page.evaluate(async ({png,width,height})=>{
    const img=new Image();img.src='data:image/png;base64,'+png;await img.decode();
    const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
    canvas.getContext('2d').drawImage(img,0,0);
    return canvas.toDataURL('image/webp',0.88).split(',')[1];
  },{png:png.toString('base64'),width,height});
  writeFileSync('demos/industrial/'+file,Buffer.from(webp,'base64'));
}
assert.deepEqual(errors,[]);
assert.ok(urls.every(u=>u.startsWith(base+'/')));
assert.ok(urls.every(u=>!u.includes('/api/')));
console.log('OK', [...new Set(urls)]);
} finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});




