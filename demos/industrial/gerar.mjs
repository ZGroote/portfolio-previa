import { createRequire } from 'node:module';
import { mkdtemp, cp, readdir, readFile, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const source = resolve(process.argv[2]);
const output = dirname(fileURLToPath(import.meta.url));
const temp = await mkdtemp(join(tmpdir(), 'demo-portfolio-industrial-'));
const require = createRequire(join(source, 'package.json'));
const modules = join(source, 'node_modules');
const app = join(temp, 'app');
const roles = ['operador', 'mecanico', 'supervisor', 'gestor'];
const routes = [];
async function adapt(folder, role) {
  for (const entry of await readdir(folder, { withFileTypes: true })) {
    const file = join(folder, entry.name);
    if (entry.isDirectory()) await adapt(file, role);
    else if (/\.tsx?$/.test(file)) {
      let code = (await readFile(file, 'utf8')).replaceAll('\r\n','\n');
      code = code.replaceAll("'next/navigation'", "'@/navigation'").replaceAll("'next/link'", "'@/navigation'")
        .replace(/\bfetch\(/g, 'demoFetch(');
      if (code.includes('demoFetch(')) code = "import { demoFetch } from '@/dados';\n" + code;
      if (file.endsWith(join('scan','page.tsx'))) {
        const start = code.indexOf('  const videoRef');
        const end = code.indexOf('  return (\n    <div', start);
        if (start < 0 || end < 0) throw Error('Scanner original mudou');
        code = code.slice(0, start) + `  const destino = context === 'info' ? '/operador/machine/torno-02'
    : context === 'horimetro' ? '/operador/horimetro/torno-02' : '/operador/request?machineId=torno-02'
` + code.slice(end);
        const camera = code.indexOf('      {error ?');
        code = code.slice(0,camera) + `      <div className="rounded-2xl border border-slate-700 p-6 flex flex-col items-center gap-4 bg-slate-900">
        <img src="./qr.svg" alt="QR do Torno CNC 02" width="144" height="144" />
        <button className="rounded-lg bg-blue-600 px-4 py-3 text-white" onClick={() => {
          router.push(destino)
          if (context === 'info') window.demoAcao?.('maquina-aberta')
        }}>Escanear QR de demonstração</button>
      </div>
    </div>
  )
}
`;
      }
      code = code.replaceAll(/process\.env\.NEXT_PUBLIC_APP_URL \|\| 'http:\/\/localhost:3000'/g, "location.href.split('#')[0] + '#'");
      if (file.endsWith(join('qrcodes','page.tsx'))) {
        code = code.replace('window.location.reload()', "setMachines(await demoFetch('/api/machines').then(res => res.json()))");
      }
      if (file.endsWith(join('gestor','notifications','page.tsx'))) {
        code = code.replace("link.startsWith('/supervisor/')", "link.startsWith('/supervisor/') || link.startsWith('/mecanico/')");
      }
      if (file.endsWith(join('layout','app-shell.tsx'))) {
        code = code.replace('          <div className="flex items-center justify-between px-4 py-3">',
          "          <DemoPerfil />\n          <div className=\"flex items-center justify-between px-4 py-3\">");
        code = code.replaceAll("router.push('/login')", "router.push('/gestor')");
        code = "import { DemoPerfil } from '@/navigation';\n" + code;
      }
      await writeFile(file, code);
      if (role && entry.name === 'page.tsx') {
        const original = file.slice(app.length).replaceAll('\\','/').replace(/\/page\.tsx$/, '');
        routes.push([original, './app' + original + '/page']);
      }
    }
  }
}

try {
  for (const role of roles) {
    await cp(join(source,'src','app',role),join(app,role),{recursive:true});
    await adapt(join(app,role),role);
  }
  await cp(join(source,'src','components'),join(temp,'components'),{recursive:true});
  await adapt(join(temp,'components'));
  for (const name of ['cache.ts','utils.ts']) {
    const original = await readFile(join(source,'src','lib',name),'utf8');
    const code = name === 'cache.ts' ? "import { demoFetch } from '@/dados';\n" + original.replace('await fetch(url)','await demoFetch(url)') : original;
    await writeFile(join(temp,name),code);
  }
  for (const name of ['dados.js','navigation.jsx']) await cp(join(output,name),join(temp,name));
  routes.push(['/mecanico/notifications','./app/gestor/notifications/page']);
  const imports = routes.map(([,file],i)=>`import Pagina${i} from ${JSON.stringify(file)};`).join('\n');
  const table = routes.map(([route],i)=>`[${JSON.stringify(route)}, Pagina${i}]`).join(',\n');
  await writeFile(join(temp,'entry.jsx'),`import React from 'react';
import {createRoot} from 'react-dom/client';
import {Aplicativo} from './navigation';
import AppShell from './components/layout/app-shell';
${imports}
createRoot(document.getElementById('app')).render(<Aplicativo shell={AppShell} paginas={[${table}]} />);
`);
  await writeFile(join(temp,'loader.cjs'),`const ts = require(${JSON.stringify(require.resolve('typescript'))});
module.exports = code => ts.transpileModule(code, {compilerOptions:{jsx:ts.JsxEmit.ReactJSX,module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2020}}).outputText;
`);
  const config = require('next/dist/compiled/webpack/webpack');
  config.init();
  await new Promise((done,fail) => config.webpack({
    mode:'production', entry:join(temp,'entry.jsx'),
    output:{path:output,filename:'app.js',publicPath:'./'},
    resolve:{extensions:['.tsx','.ts','.jsx','.js'],modules:[modules],alias:{'@/lib/cache':join(temp,'cache.ts'),'@/lib/utils':join(temp,'utils.ts'),'@':temp}},
    module:{rules:[{test:/\.[jt]sx?$/,include:temp,use:join(temp,'loader.cjs')}]},
    optimization:{minimize:false},
  }, (err,stats)=>err || stats.hasErrors() ? fail(err || Error(stats.toString({all:false,errors:true}))) : done()));
  const postcss = require('postcss');
  const tailwind = require('tailwindcss');
  const css = (await readFile(join(source,'src/app/globals.css'),'utf8')) + `
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; }
}
`;
  const result = await postcss([tailwind({content:[temp.replaceAll('\\','/')+'/**/*.{tsx,jsx}'],
    theme:{extend:{colors:{background:'var(--background)',foreground:'var(--foreground)'}}}})]).process(css,{from:undefined});
  await writeFile(join(output,'app.css'),result.css);
  await writeFile(join(output,'qr.svg'),await require('qrcode').toString('torno-02',{type:'svg',margin:2}));
} finally {
  await rm(temp,{recursive:true,force:true});
}


