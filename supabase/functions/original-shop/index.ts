import {controls} from './control.ts';
import {createClient} from "npm:@supabase/supabase-js@2.95.3";
import {decodeBase64,encodeBase64} from "jsr:@std/encoding@1/base64";
import {D,view,update,daily} from "./workflow.mjs";
import {push} from "./push.ts";
const url=Deno.env.get("SUPABASE_URL")!,key=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const client=()=>createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false}});
const db=client(), bucket=db.storage.from("original-shop"),prefix="data:image/jpeg;base64,";
const cors={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'apikey,authorization,content-type','Access-Control-Allow-Methods':'POST,OPTIONS'};
const reply=(data:unknown,status=200)=>Response.json(data,{status,headers:{...cors,"Cache-Control":"no-store"}});
function fail(code:string):never{throw Object.assign(Error(code),{code})}
function val(r:any){if(r.error)fail(['staff_limit','device_limit','conflict'].find(x=>r.error.message?.includes(x))||'operation');return r.data}
async function notify(messages:any[]){
 for(const m of messages){
  if(!m.to.length)continue;
  const devices=val(await db.from("original_shop_devices").select("member,token").in("member",m.to));
  if(!devices.length)continue;
  const result=await push(devices,m.id);
  if(result.invalid.length)await db.from("original_shop_devices").delete().in("token",result.invalid);
 }
}
const control=controls(db,val,fail,notify,D);
Deno.serve(async(req)=>{
 if(req.method==='OPTIONS')return new Response(null,{headers:cors});
 try{
  const u=new URL(req.url),route=u.pathname.split('/api/')[1],b=req.method==='POST'?await req.json():null;
  if(route==='close'){
   const nonce=req.headers.get('X-Original-Cron');
   if(!nonce||nonce!==val(await db.from('original_shop_schedule').select('nonce').eq('id',1).single()).nonce)fail('forbidden');
   const soon=D.date(new Date(Date.now()+3*86400000));
   for(const s of val(await db.from('original_shops').select('id,valid_until,reminder').eq('enabled',true).gte('valid_until',D.date()).lte('valid_until',soon))){
    if(s.reminder!==s.valid_until){
     await control.mail(s.id,'သက်တမ်းကုန်တော့မည်',s.valid_until+' မတိုင်မီ သက်တမ်းတိုးပါ။',true);
     await db.from('original_shops').update({reminder:s.valid_until}).eq('id',s.id);
    }
   }
   const docs=val(await db.from('original_shop_documents').select('shop,doc,revision,original_shops!inner(enabled,valid_until)').eq('original_shops.enabled',true));
   for(const item of docs){
    if(!item.doc.state||item.doc.summary===D.date()||item.original_shops.valid_until&&item.original_shops.valid_until<D.date())continue;
    const admins=val(await db.from('original_members').select('id,admin_blocked').eq('shop',item.shop).eq('role','manager').eq('enabled',true)).filter((x:any)=>!x.admin_blocked).map((x:any)=>x.id);
    const messages=daily(item.doc,admins);
    if(messages.length&&val(await db.from('original_shop_documents').update({doc:item.doc,revision:item.revision+1}).eq('shop',item.shop).eq('revision',item.revision).select('shop').maybeSingle()))
     EdgeRuntime.waitUntil(notify(messages));
   }
   return reply({ok:true});
  }
  let token=req.headers.get('authorization')?.replace(/^Bearer /i,''),auth:any={};
  if(route==='login'||route==='refresh'){
   const login=D.latin(b.login).trim().toLowerCase();
   const result=route==='refresh'?await client().auth.refreshSession({refresh_token:b.refresh}):
    await client().auth.signInWithPassword(login.includes('@')?{email:login,password:b.password}:{phone:login.replace(/[ -]/g,''),password:b.password});
   if(!result.data.session)fail('unauthorized');
   token=result.data.session.access_token;
   auth={token,refresh:result.data.session.refresh_token,expires:result.data.session.expires_at};
   if(route==='refresh')return reply(auth);
  }
  if(!token)fail('unauthorized');
  const user=(await db.auth.getUser(token)).data.user;
  if(!user)fail('unauthorized');
  if(route==='admin')return reply(await control.admin(user.id,b));
  const member=val(await db.from('original_members').select('id,shop,name,role,enabled,admin_blocked').eq('id',user.id).maybeSingle());
  if(!member?.enabled||member.admin_blocked)fail('unauthorized');
  const shop=member.shop,manager=member.role==='manager';
  const sid=JSON.parse(atob(token.split('.')[1].replaceAll('-','+').replaceAll('_','/'))).session_id;
  if(!sid)fail('unauthorized');
  const install=req.headers.get('x-install')||sid;
  if(!/^[a-f0-9-]{36}$/.test(install))fail('invalid');
  const sessions=()=>db.from('original_sessions');
  const row=val(await db.from('original_shops').select('*').eq('id',shop).single());
  const flags=row.features||{};
  const actor={id:user.id,role:member.role,name:member.name,shopName:row.name};
  if(route==='logout'){
   val(await sessions().delete().eq('sid',sid).eq('member',user.id));
   await db.from('original_shop_devices').delete().eq('install',install).eq('member',user.id);
   await db.auth.admin.signOut(token,'local');return reply({});
  }
  const settings=await control.config(), c=settings.config;
  const version=Number(req.headers.get('x-version')||3);
  const gate=!row.enabled?'suspended':c.maintenance?'maintenance':version<c.minimum?'update':row.valid_until&&row.valid_until<D.date()?'expired':'';
  if(route==='login'){
   if(!row.enabled)fail('suspended');
   val(await sessions().upsert({install,shop,member:user.id,sid,touched:new Date().toISOString()}));
  }else if(!val(await sessions().select('sid').eq('member',user.id).eq('install',install).eq('sid',sid).maybeSingle()))fail('unauthorized');
  const policy={gate,plan:row.plan,until:row.valid_until,features:flags,revision:settings.revision,config:c,version,shopVersion:row.revision};
  if(route==='login'||route==='state'){
   if(manager)policy.payment=val(await db.from('original_payments').select('status,created').eq('shop',shop).order('created',{ascending:false}).limit(1))[0];
   if(gate)return reply({...auth,user:actor,policy,state:{...D.empty(),sync:-1}});
  }else if(route==='renew'&&manager&&(!gate||gate==='expired')){
   await control.renew(actor,shop,b);return reply({ok:true});
  }else if(gate)fail('forbidden');
  if(route==='staff'){
   if(!manager||flags.team===false)fail('forbidden');
   return reply(await control.staff(shop,b));
  }
  if(route==='device'){
   if(!/^[a-zA-Z0-9:_.-]{32,2048}$/.test(b.token))fail('invalid');
   val(await db.from('original_shop_devices').upsert({install,member:user.id,token:b.token,touched:new Date().toISOString()}));
   return reply({registered:true});
  }
  const docs=()=>db.from('original_shop_documents');
  let current=val(await docs().select('*').eq('shop',shop).maybeSingle());
  if(!current){
   val(await docs().upsert({shop},{ignoreDuplicates:true}));
   current=val(await docs().select('*').eq('shop',shop).single());
  }
  const doc={state:D.empty(),messages:[],snapshots:{},keys:{},...current.doc};
  const result=()=>({...auth,user:actor,policy,state:{...view(doc,actor),sync:current.revision}});
  if(route==='login'||route==='state'){
   if(route==='state'&&u.searchParams.get('sync')===String(current.revision))return reply({unchanged:true,policy});
   return reply(result());
  }
  const getPhoto=async(id:string)=>prefix+encodeBase64(await val(await bucket.download(shop+'/'+id)).arrayBuffer());
  if(route==='backup'){
   if(!manager||flags.backup===false)fail('forbidden');
   const photos:Record<string,string>={};
   for(const x of [...doc.state.jobs,...doc.state.sales])for(const id of [x.photo,x.deliveryPhoto])if(id)photos[id]=await getPhoto(id);
   return reply({format:'phone-shop-v1',state:doc.state,photos});
  }
  if(route?.startsWith('photo/')){
   const id=route.slice(6),s=view(doc,actor);
   if(!id||![...s.jobs,...s.sales,...s.messages].some(x=>x.photo===id||x.deliveryPhoto===id))fail('forbidden');
   return reply({photo:await getPhoto(id)});
  }
  if(route!=='change'||!/^[a-f0-9-]{36}$/.test(b.key))fail('invalid');
  const op=user.id+':'+b.key;
  if(doc.keys[op])return reply({...result(),target:doc.keys[op].target});
  const t=String(b.type);
  const record=t==='decide'?doc.messages.find((m:any)=>m.id===b.data.message)?.record:b.data.record;
  const feature=['correct','remove','request','decide'].includes(t)?(record==='sale'?'sales':record==='repair'?'repairs':['movement','stock'].includes(record)?'stock':'cash'):t==='sale'?'sales':t.startsWith('stock')?'stock':t==='cash'?'cash':t==='announce'?'team':/^(repair|delivery)/.test(t)?'repairs':null;
  if(feature&&flags[feature]===false)fail('forbidden');
  const members=val(await db.from('original_members').select('id,role,name,admin_blocked').eq('shop',shop).eq('enabled',true)).filter((m:any)=>!m.admin_blocked);
  const files=new Map<string,Uint8Array>();
  const {outgoing,target}=update(doc,actor,members,t,b.data,(uri:string)=>{
   if(!uri.startsWith(prefix)||uri.length>420000)fail('photo');
   const bytes=decodeBase64(uri.slice(prefix.length));
   if(bytes[0]!==255||bytes[1]!==216||bytes.at(-2)!==255||bytes.at(-1)!==217)fail('photo');
   const id=crypto.randomUUID();files.set(id,bytes);return id;
  });
  doc.keys[op]={target};
  for(const [id,bytes] of files)val(await bucket.upload(shop+'/'+id,bytes,{contentType:'image/jpeg'}));
  const saved=val(await docs().update({doc,revision:current.revision+1}).eq('shop',shop).eq('revision',current.revision).select('revision').maybeSingle());
  if(!saved){
   if(files.size)await bucket.remove([...files.keys()].map(k=>shop+'/'+k));
   fail('conflict');
  }
  current=saved;
  EdgeRuntime.waitUntil(notify(outgoing).catch(()=>console.warn('Push delivery failed')));
  return reply({...result(),target});
 }catch(e){
  const code=['device_limit','staff_limit','suspended','unauthorized','stock','forbidden','invalid','linked','serial','photo','missing','closed','conflict'].includes(e.code)?e.code:'operation';
  return reply({error:code},code==='unauthorized'?401:code==='forbidden'?403:400);
 }
});
