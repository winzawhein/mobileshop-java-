import * as source from './domain.js';
const D=globalThis.ShopDomain||source.default;
export {D};
function check(ok,code='invalid'){if(!ok)throw Object.assign(Error(code),{code})}
const text=(s,n)=>{check(typeof s==='string'&&s.trim()&&s.length<=n);return s.trim()};
const visible=(m,a)=>m.to.includes(a.id)||m.from===a.id;
export function view(doc,a){
 const messages=doc.messages.filter(m=>visible(m,a)).map(m=>{
  const {to,read,...rest}=m;
  return {...rest,unread:to.includes(a.id)&&!read.includes(a.id),
    ...(a.role==='manager'?{to,read}:{})};
 });
 return {...D.view(doc.state,a.role),messages};
}
export function update(doc,a,members,type,d,photo,now=new Date()){
 const sys=a.role==='manager',state=doc.state, outgoing=[];
 const admins=members.filter(u=>u.role==='manager').map(u=>u.id);
 const staff=members.filter(u=>u.role==='staff');
 function send(to,kind,title,body,extra={}){
  const m={id:crypto.randomUUID(),at:now.toISOString(),to,read:[],kind,title,body,...extra};
  doc.messages.unshift(m);outgoing.push(m);return m;
 }
 let target;
 const rows=k=>k==='sale'?state.sales:state.jobs;
 function execute(t,data,actor=a){
  const result=D.apply(state,t,data,actor,now,photo);
  doc.state=result.state;target=result.target;
 }
 if(type==='announce'){
  check(sys,'forbidden');
  const people=staff.filter(u=>d.to==='all'||u.id===d.to);
  check(people.length,'missing');
  const msg=send(people.map(p=>p.id),'notice',text(d.title,100),text(d.body,1500),
   {from:a.id,sender:a.name,important:!!d.important,people:people.map(({id,name})=>({id,name})),photo:d.photo?photo(d.photo):null});
  target=msg.id;
 }else if(type==='read'){
  const m=doc.messages.find(m=>m.id===d.message);
  check(m?.to.includes(a.id),'forbidden');
  if(!m.read.includes(a.id))m.read.push(a.id);
 }else if(type==='request'){
  check(!sys&&['sale','repair'].includes(d.record)&&['correct','remove'].includes(d.operation),'forbidden');
  const x=rows(d.record).find(x=>x.id===d.recordId);
  check(x&&x.createdBy===a.id&&!x.trade&&x.type!=='Buy-in','forbidden');
  check(d.version===state.version&&!doc.messages.some(m=>m.pending&&m.recordId===x.id),'conflict');
  const fields=['customer','phone','price','qty','payment','date','model','imei','note','repairNote','labor','warranty'];
  const edits=Object.fromEntries(fields.filter(k=>typeof d[k]==='string').map(k=>[k,d[k]]));
  if(d.operation==='correct')D.apply(state,'correct',{...edits,record:d.record,recordId:x.id,index:rows(d.record).indexOf(x),version:state.version},{role:'manager'},now,photo);
  const m=send(admins,'approval',d.operation==='remove'?'ဖျက်ခွင့်တောင်းခံမှု':'ပြင်ခွင့်တောင်းခံမှု',text(d.reason,500),
   {from:a.id,sender:a.name,record:d.record,recordId:x.id,pending:true,operation:d.operation,edits});
  doc.snapshots[m.id]=x;target=m.id;
 }else if(type==='decide'){
  check(sys,'forbidden');
  const m=doc.messages.find(m=>m.id===d.message);
  check(m?.pending&&m.to.includes(a.id)&&typeof d.accept==='boolean','conflict');
  if(d.accept){
   const list=rows(m.record),index=list.findIndex(x=>x.id===m.recordId);
   check(index>=0&&JSON.stringify(list[index])===JSON.stringify(doc.snapshots[m.id]),'conflict');
   execute(m.operation,{...m.edits,record:m.record,recordId:m.recordId,index,version:state.version});
  }
  delete doc.snapshots[m.id];
  m.pending=false;m.accepted=d.accept;m.decidedBy=a.name;m.decidedAt=now.toISOString();
  send([m.from],'approval',d.accept?'အတည်ပြုပြီးပါပြီ':'ငြင်းပယ်ထားပါသည်',m.recordId+' · '+a.name,{record:m.record,recordId:m.recordId});
  target=m.id;
 }else{
  execute(type,d);
  if(['repair','sale','delivery'].includes(type)){
   const sale=type==='sale', x=(sale?doc.state.sales:doc.state.jobs).find(x=>x.id===target);
   send(admins,'activity',sale?'အရောင်းအဝယ်အသစ်':type==='repair'?'ဖုန်းလက်ခံပြီး':'ဖုန်းပြန်အပ်ပြီး',
    a.name+' · '+x.title+' · '+D.mm(x.amount??x.charge)+' ကျပ်',{record:sale?'sale':'repair',recordId:x.id});
  }
 }
 if(doc.state!==state){
  for(const p of doc.state.products){
   const prev=state.products.find(x=>x.id===p.id);
   if(p.stock<=p.limit&&(!prev||prev.stock>prev.limit))send(admins,'activity','လက်ကျန်နည်းနေပါသည်',p.title+' · '+D.mm(p.stock)+' ခု',{record:'stock',recordId:p.id});
  }
 }
 if(['request','decide','announce'].includes(type))doc.state.audit.unshift({type,target,by:a.id,byName:a.name,at:now.toISOString(),version:doc.state.version});
 return {outgoing,target};
}

export function daily(doc,admins,now=new Date()){
 const day=D.date(now);
 if(doc.summary===day||!admins.length)return [];
 const s=doc.state;
 const sales=s.sales.filter(x=>x.date===day&&x.type!=='Buy-in');
 const repairs=s.jobs.filter(x=>x.delivered===day&&x.status==='Delivered');
 const sum=(list,k)=>list.reduce((v,x)=>v+x[k],0);
 const total=sum(sales,'amount')+sum(repairs,'charge');
 const expenses=sum(s.expenses.filter(x=>x.date===day),'amount');
 const net=total-sum(sales,'cost')-sum(repairs,'cost')-expenses;
 const m={id:crypto.randomUUID(),at:now.toISOString(),kind:'activity',title:'နေ့စဉ်စာရင်းချုပ် · '+day,
  body:'အရောင်းနှင့် ပြင်ဆင်ခ '+D.mm(total)+' ကျပ်\nအသုံးစရိတ် '+D.mm(expenses)+' ကျပ်\nအသားတင်အမြတ် '+D.mm(net)+' ကျပ်',to:admins,read:[]};
 doc.summary=day;doc.messages.unshift(m);return [m];
}
