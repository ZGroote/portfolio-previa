import {invalidateCachePrefix} from './cache';

const company = {id:'demo',name:'Oficina Horizonte'};
const users = ['Carlos Souza','Rafael Lima','Marina Lopes','Helena Prado'].map((name,i)=>{
  const role=['OPERADOR','MECANICO','SUPERVISOR','GESTOR'][i];
  return {id:role.toLowerCase(),name,role,company,email:role.toLowerCase()+'@example.invalid',
    isActive:true,canApprove:i!==0,canOpenRequests:true,createdAt:new Date().toISOString()};
});
let perfil='gestor';
export function setPerfil(next) {
  if(perfil!==next) invalidateCachePrefix('/api');
  perfil=next;
}
const machines = [
  {id:'torno-02',name:'Torno CNC 02',model:'TC-200',serialNumber:'CNC-002',sector:'Usinagem',location:'Galpão A',
    description:'Torno de bancada da célula de usinagem.',qrCode:'./qr.svg',
    periodicMaintenances:[{id:'pm-1',task:'Lubrificação do eixo',intervalType:'hours',intervalValue:250}]},
  {id:'prensa-04',name:'Prensa Hidráulica 04',model:'PH-40',serialNumber:'PH-004',sector:'Estamparia',location:'Galpão B',periodicMaintenances:[]},
].map(machine=>({...machine,isActive:true,assetType:'MAQUINA',createdAt:new Date().toISOString()}));
const now=()=>new Date().toISOString();
let serial=104;
const requests=[];
const notifications=[];
const readings=[{id:'leitura-1',machineId:'torno-02',value:1248,readingDate:new Date(Date.now()-86400000).toISOString(),user:users[0]}];
const byId=(list,id)=>list.find(item=>item.id===id);
const mediaList=(media=[])=>media.map((item,i)=>({...item,id:'midia-'+i}));
function createRequest(body, user, status='PENDENTE') {
  const osNumber=++serial;
  const item={...body,id:'os-'+osNumber,osNumber,status,requestedBy:user.id,createdAt:now(),media:mediaList(body.media),history:[]};
  if(status!=='PENDENTE')item.assignedTo='mecanico';
  item.history.push({id:1,oldStatus:status,newStatus:status,changer:user,createdAt:now(),comment:'Solicitação criada'});
  requests.unshift(item);
  return item;
}
createRequest({machineId:'prensa-04',description:'Inspecionar ruído na bomba hidráulica.',urgency:'ALTA'},users[0]);
createRequest({machineId:'prensa-04',description:'Ajuste da vedação do cilindro.',urgency:'BAIXA',completionNotes:'Vedação substituída.'},users[0],'CONCLUIDA');
createRequest({machineId:'torno-02',description:'Verificar alinhamento da proteção do eixo.',urgency:'MEDIA'},users[0],'APROVADA');
const requestView = req=>({...req,machine:byId(machines,req.machineId),requester:byId(users,req.requestedBy),
  assignee:byId(users,req.assignedTo),approver:byId(users,req.approvedBy)});
const ok=data=>Response.json(data);
const error=(text,status=400)=>Response.json({error:text},{status});
const action=name=>window.demoAcao?.(name);
const findList=(items,q,field)=>q ? items.filter(item=>item[field]===q) : items;

export async function demoFetch(raw, options={}) {
  const url=new URL(raw,'https://demo.invalid/');
  const [,api,collection,id,verb]=url.pathname.split('/');
  const method=options.method || 'GET';
  const q=key=>url.searchParams.get(key);
  const body=typeof options.body==='string' ? JSON.parse(options.body) : {};
  const user=byId(users,perfil) || users[3];
  if(api!=='api') return error('Indisponível na demonstração',404);
  if(method!=='GET') invalidateCachePrefix('/api');
  if(collection==='auth'){
    if(id==='me')return ok(user);
    if(id==='logout')return ok({success:true});
    return error('Indisponível na demonstração',403);
  }
  if(collection==='upload' && method==='POST'){
    const file=options.body?.get('file');
    if(!file || !/^(image\/(png|jpeg|gif|webp|avif)|video\/(mp4|webm|quicktime))$/.test(file.type)) return error('Formato de mídia indisponível na demonstração');
    return ok({fileUrl:URL.createObjectURL(file),type:file.type.startsWith('video/')?'VIDEO':'IMAGE'});
  }
  if(collection==='notifications'){
    const inbox=notifications.filter(item=>item.userId===user.id);
    if(method==='GET') return ok({notifications:inbox,unreadCount:inbox.filter(item=>!item.isRead).length});
    inbox.filter(item=>id==='read-all'||item.id===id).forEach(item=>item.isRead=true);
    return ok({success:true});
  }
  if(collection==='users'){
    const target=byId(users,id);
    if(method==='GET') return ok(id ? target || {} : findList(users,q('role'),'role'));
    if(target) Object.assign(target,body);
    else if(!id) users.push({...body,id:'user-'+(++serial),isActive:true,createdAt:now()});
    return ok({success:true});
  }
  if(collection==='machines'){
    const target=byId(machines,id);
    if(method==='GET'){
      if(id) return target ? ok({...target,requests:requests.filter(item=>item.machineId===id && item.status!=='NEGADA').map(requestView)}) : error('Máquina não encontrada',404);
      const search=(q('search')||'').toLocaleLowerCase('pt-BR');
      return ok(machines.filter(m=>[m.name,m.model,m.sector,m.serialNumber].some(value=>value?.toLocaleLowerCase('pt-BR').includes(search))));
    }
    if(verb==='qrcode') return target ? ok({qrCode:target.qrCode||'./qr.svg'}) : error('Máquina não encontrada',404);
    if(target) Object.assign(target,body);
    else if(!id) machines.push({isActive:true,periodicMaintenances:[],...body,id:'maquina-'+(++serial)});
    return ok(target||machines.at(-1));
  }
  if(collection==='horimetro'){
    const machineId=body.machineId||q('machineId');
    if(!byId(machines,machineId))return error('Máquina não encontrada',404);
    const history=readings.filter(r=>r.machineId===machineId);
    if(method==='GET')return ok(history);
    if(!Number.isFinite(body.value)||body.value<(history[0]?.value??0))return error('Horímetro não pode ser menor que a última leitura');
    const reading={id:'leitura-'+(++serial),machineId,value:body.value,user,readingDate:now()};
    readings.unshift(reading);
    action('horimetro-salvo');
    return ok(reading);
  }
  if(collection==='requests'){
    const item=byId(requests,id);
    if(method==='GET'){
      if(id) return item ? ok(requestView(item)) : error('Solicitação não encontrada',404);
      let list=findList(findList(requests,q('status'),'status'),q('machineId'),'machineId');
      if(user.role==='OPERADOR')list=list.filter(r=>r.requestedBy===user.id);
      return ok(list.map(requestView));
    }
    if(!id){
      if(!byId(machines,body.machineId)||body.description?.trim().length<10||!body.description)return error('Dados inválidos');
      const request=createRequest(body,user);
      for(const receiver of users.filter(u=>u.canApprove))notifications.unshift({
        id:'aviso-'+request.id,userId:receiver.id,title:'Nova Solicitação',message:body.description,
        link:receiver.role==='MECANICO'?'/mecanico/pending':'/gestor/pending?tab=PENDENTE',isRead:false,createdAt:now(),
      });
      action('chamado-aberto');
      return ok(request);
    }
    if(!item)return error('Solicitação não encontrada',404);
    const changes={approve:['PENDENTE','APROVADA'],reject:['PENDENTE','NEGADA'],start:['APROVADA','EM_ANDAMENTO'],complete:['EM_ANDAMENTO','CONCLUIDA'],reopen:['NEGADA','PENDENTE']};
    if(!verb || verb==='assign'){Object.assign(item,body);return ok(requestView(item))}
    const transition=changes[verb];
    if(!transition || item.status!==transition[0])return error('Solicitação indisponível',409);
    const [oldStatus,newStatus]=transition;
    item.status=newStatus;
    if(verb==='approve'){item.assignedTo=body.assignTo||'mecanico';item.approvedBy=user.id}
    if(verb==='complete'){const {media,...detail}=body; Object.assign(item,detail,{completedAt:now()});item.media.push(...mediaList(media))}
    item.history.unshift({id:item.history.length+1,oldStatus,newStatus,changer:user,createdAt:now(),comment:body.reason||body.completionNotes});
    if(verb==='approve' && user.role==='MECANICO')action('chamado-recebido');
    return ok(requestView(item));
  }
  return error('Indisponível na demonstração',404);
}

