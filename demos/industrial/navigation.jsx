import React, {createContext, useContext, useEffect, useState} from 'react';
import {setPerfil} from './dados';

const nomes = {operador:'Operador', mecanico:'Mecânico', supervisor:'Supervisor', gestor:'Gestor'};
const Context = createContext(null);
const go = rota => {
  const hash = rota.startsWith('#') ? rota : '#' + rota;
  if (location.hash !== hash) {
    history.pushState({demoIndustrial:true}, '', hash);
    dispatchEvent(new HashChangeEvent('hashchange'));
  }
};
const router = {
  push: go,
  replace: go,
  back: () => history.state?.demoIndustrial ? history.back() : go('/'+location.hash.split(/[/?]/)[1]),
};
export const useRouter = () => router;
export const usePathname = () => useContext(Context).path;
export const useSearchParams = () => useContext(Context).search;
export const useParams = () => useContext(Context).params;
export default function Link({href,...props}) { return <a href={'#'+href} {...props}/>; }

export function DemoPerfil() {
  const {perfil} = useContext(Context);
  return <label className="flex items-center justify-between gap-2 px-4 pt-2 text-xs text-slate-300">
    Perfil de demonstração
    <select className="min-h-11 bg-slate-800 rounded-lg px-2 text-white" value={perfil} onChange={e=>go('/'+e.target.value)}>
      {Object.entries(nomes).map(([id,nome])=><option key={id} value={id}>{nome}</option>)}
    </select>
  </label>;
}

export function Aplicativo({shell:Shell,paginas}) {
  const [endereco,setEndereco] = useState(location.hash.slice(1) || '/gestor');
  const [path,query=''] = endereco.split('?');
  const [perfil,setRole] = useState('gestor');
  useEffect(()=>{
    const mudou=()=>{
      const next=location.hash.slice(1) || '/gestor';
      const role=next.split(/[/?]/)[1];
      if (role in nomes && (/^\/[a-z]+(?:\?|$)/.test(next) || role !== 'gestor')) {
        setRole(role);
      }
      setEndereco(next);
      window.scrollTo(0,0);
    };
    mudou();
    addEventListener('hashchange',mudou);
    window.demoAoIr?.(go);
    return ()=>removeEventListener('hashchange',mudou);
  },[]);
  setPerfil(perfil);
  const parts=path.split('/');
  const params={};
  const match=paginas.find(([pattern])=>{
    const expected=pattern.split('/');
    if(expected.length!==parts.length) return false;
    if(!expected.every((part,i)=>part.startsWith('[')||part===parts[i]))return false;
    expected.forEach((part,i)=>{if(part.startsWith('['))params[part.slice(1,-1)]=parts[i]});
    return true;
  });
  const Pagina=match?.[1];
  return <Context.Provider value={{path,search:new URLSearchParams(query),params,perfil}}>
    <Shell key={perfil}>{Pagina ? <Pagina key={endereco}/> :
      path.endsWith('/notifications') ? <p>Notificações — indisponível na demonstração.</p> :
      <a href={'#/'+perfil}>Voltar ao início</a>}</Shell>
  </Context.Provider>;
}
