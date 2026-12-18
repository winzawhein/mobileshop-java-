import jpeg from 'npm:jpeg-js@0.4.4';
export function controls(db:any,val:any,fail:any,notify:any,D:any){
 const table=(name:string)=>db.from('original_'+name);
 const bucket=db.storage.from('original-shop');
 const config=async()=>val(await table('config').select('*').eq('id',1).single());
 const need=(x:any)=>{if(!x)fail('invalid')};
 const str=(v:any,n=100)=>{need(typeof v==='string'&&v.trim()&&v.length<=n);return v.trim()};
 const int=(v:any,min=0,max=500)=>{need(Number.isSafeInteger(v)&&v>=min&&v<=max);return v};
 async function person(shop:string,role:string,b:any){
  const login=str(b.login,200).toLowerCase(),name=str(b.name);
  need(login.includes('@')&&typeof b.password==='string'&&b.password.length>=10&&b.password.length<=128);
  const r=await db.auth.admin.createUser({email:login,password:b.password,email_confirm:true});
  if(r.error)fail('invalid');
  const id=r.data.user.id;
  const added=await table('members').insert({id,shop,role,login,name});
  if(added.error){await db.auth.admin.deleteUser(id);fail(added.error.message.includes('staff_limit')?'staff_limit':'operation')}
 }
 async function revoke(shop:string,member?:string){
  let sessions=table('sessions').delete().eq('shop',shop);
  if(member)sessions=sessions.eq('member',member);
  val(await sessions);
  const ids=member?[member]:val(await table('members').select('id').eq('shop',shop)).map((x:any)=>x.id);
  if(ids.length)val(await db.from('original_shop_devices').delete().in('member',ids));
 }
 async function staff(shop:string,b:any){
  if(b?.create)await person(shop,'staff',b);
  else if(b){
   const user=val(await table('members').select('id,legacy,admin_blocked').eq('id',b.id).eq('shop',shop).eq('role','staff').single());
   if(b.reset){
    if(user.legacy||user.admin_blocked)fail('forbidden');
    need(typeof b.password==='string'&&b.password.length>=10);
    val(await db.auth.admin.updateUserById(user.id,{password:b.password}));
   }else{
    need(typeof b.enabled==='boolean');
    val(await table('members').update({enabled:b.enabled}).eq('id',user.id));
   }
   await revoke(shop,user.id);
  }
  return {staff:val(await table('members').select('id,name,login,enabled,legacy,admin_blocked').eq('shop',shop).eq('role','staff').order('name'))};
 }
 async function mail(shop:string,title:string,body:string,owners=false){
  const people=val(await table('members').select('id,role').eq('shop',shop).eq('enabled',true).eq('admin_blocked',false));
  const to=people.filter((x:any)=>!owners||x.role==='manager').map((x:any)=>x.id);
  if(!to.length)return;
  const m={title,body,id:crypto.randomUUID(),kind:'notice',at:new Date().toISOString(),sender:'Super Admin',to,read:[]};
  const docs=()=>db.from('original_shop_documents');
  val(await docs().upsert({shop},{ignoreDuplicates:true}));
  for(let i=0;i<4;i++){
   const {revision,doc}=val(await docs().select('*').eq('shop',shop).single());
   doc.messages=[m,...(doc.messages||[])];
   if(val(await docs().update({doc,revision:revision+1}).eq('shop',shop).eq('revision',revision).select('shop').maybeSingle())){
    EdgeRuntime.waitUntil(notify([m]));return;
   }
  }
  fail('conflict');
 }
 async function renew(actor:any,shop:string,b:any){
  const c=await config(),idx=[1,3,12].indexOf(b.months);
  need(c.revision===b.revision&&idx>=0&&c.config.wallets.includes(b.wallet)&&b.photo?.startsWith('data:image/jpeg;base64,')&&b.photo.length<=420000);
  const bytes=Uint8Array.from(atob(b.photo.split(',')[1]),x=>x.charCodeAt(0));
  const image=jpeg.decode(bytes,{useTArray:true,maxResolutionInMP:2,maxMemoryUsageInMB:48});
  need(image.width>=32&&image.height>=32);
  const proof=shop+'/payments/'+crypto.randomUUID();
  val(await bucket.upload(proof,bytes,{contentType:'image/jpeg'}));
  const r=await table('payments').insert({shop,member:actor.id,months:b.months,amount:c.config.prices[idx],wallet:b.wallet,proof});
  if(r.error){await bucket.remove([proof]);fail('conflict')}
 }
 async function admin(id:string,b:any){
  if(!val(await db.from('ff_admins').select('id').eq('id',id).maybeSingle()))fail('forbidden');
  const op=b.action;
  let shop=b.shop||null;
  if(op==='proof'){
   const p=val(await table('payments').select('proof').eq('id',b.id).single());
   return {url:val(await bucket.createSignedUrl(p.proof,90)).signedUrl};
  }
  if(op==='create'){
   shop=val(await table('shops').insert({name:str(b.shopName),plan:'Trial',valid_until:D.date(new Date(Date.now()+6*86400000))}).select('id').single()).id;
   try{await person(shop,'manager',b)}catch(e){await table('shops').delete().eq('id',shop);throw e}
  }else if(op==='save'){
   need(typeof b.enabled==='boolean'&&['Free','Trial','Basic','Pro','Premium'].includes(b.plan));
   need(!b.until||/^\d{4}-\d\d-\d\d$/.test(b.until));
   const features=Object.fromEntries(['sales','repairs','stock','cash','team','backup'].map(k=>[k,b.features[k]!==false]));
   const data={name:str(b.name),enabled:b.enabled,valid_until:b.until||null,plan:b.plan,features,staff_limit:int(b.staff),device_limit:int(b.devices,1),revision:b.revision+1};
   if(!val(await table('shops').update(data).eq('id',shop).eq('revision',b.revision).select('id').maybeSingle()))fail('conflict');
   if(!b.enabled||b.resetDevices)await revoke(shop);
  }else if(op==='logout'){await revoke(str(shop))}
  else if(op==='block'){
   need(typeof b.block==='boolean');
   val(await table('members').update({admin_blocked:b.block}).eq('shop',shop).eq('id',b.id).select('id').single());
   if(b.block)await revoke(shop,b.id);
  }else if(op==='review'){
   need(typeof b.approve==='boolean');
   shop=val(await db.rpc('original_review',{payment:b.id,admin_id:id,ok:b.approve}));
   await mail(shop,'သက်တမ်းတိုးခြင်း',b.approve?'အတည်ပြုပြီးပါပြီ။':'ငြင်းပယ်ထားပါသည်။',true);
  }else if(op==='send'){
   const shops=shop?[shop]:val(await table('shops').select('id').eq('enabled',true)).map((x:any)=>x.id);
   for(const s of shops)await mail(s,str(b.title),str(b.body,1200));
  }else if(op==='config'){
   const c=b.config;
   need(c.prices.length===3&&Array.isArray(c.wallets)&&c.wallets.length<=2);
   need([c.color,c.button].every(x=>/^#[0-9a-f]{6}$/i.test(x)));
   need(!c.logo||(/^data:image\/(png|jpeg);base64,[A-Za-z0-9+/=]+$/.test(c.logo)&&c.logo.length<200000));
   need(!c.latest||/^https:\/\/github\.com\/winzawhein\/mobileshop-java-\/releases\/download\/[\w.-]+\/[\w.-]+\.apk$/.test(c.apk));
   const data={name:str(c.name,45),color:c.color,button:c.button,font:int(c.font,12,20),radius:int(c.radius,0,30),banner:String(c.banner||'').slice(0,400),logo:c.logo||'',maintenance:c.maintenance===true,
    prices:c.prices.map((p:number)=>int(p,1,1e9)),wallets:c.wallets.map((w:string)=>str(w)),latest:int(c.latest,0,2100000000),minimum:int(c.minimum,0,c.latest),apk:c.apk||''};
   if(!val(await table('config').update({revision:b.revision+1,config:data}).eq('id',1).eq('revision',b.revision).select('id').maybeSingle()))fail('conflict');
  }else if(op!=='list')fail('invalid');
  if(op!=='list')val(await table('admin_log').insert({actor:id,action:op,shop}));
  return {...await config(),shops:val(await table('shops').select('*,original_members(id,name,login,role,admin_blocked,enabled),original_sessions(member,touched)').order('name')),
   payments:val(await table('payments').select('id,shop,months,amount,wallet,status,created').eq('status','pending').order('created')),
   log:val(await table('admin_log').select('*').order('at',{ascending:false}).limit(40))};
 }
 return {admin,config,staff,renew,mail};
}
