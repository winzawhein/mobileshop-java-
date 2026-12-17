const test=require('node:test'),assert=require('node:assert/strict');
const manager={id:'a',name:'Owner',role:'manager'},staff={id:'b',name:'Staff',role:'staff'},other={...staff,id:'c'};
async function setup(){
 const {D,update,view,daily}=await import('../supabase/functions/original-shop/workflow.mjs');
 const doc={state:D.empty(),messages:[],snapshots:{}};
 const run=(actor,type,data)=>update(doc,actor,[manager,staff,other],type,data,()=> 'original-photo-id');
 return {doc,run,view:a=>view(doc,a),daily};
}
test('targeting, read receipts and daily summary respect roles',async()=>{
 const {doc,run,view,daily}=await setup();
 const data={to:staff.id,title:'QA',body:'Hi'};
 assert.throws(()=>run(staff,'announce',data),{code:'forbidden'});
 const {target}=run(manager,'announce',data);
 assert.equal(view(other).messages.length,0);
 assert.throws(()=>run(other,'read',{message:target}),{code:'forbidden'});
 run(staff,'read',{message:target});
 assert.deepEqual(view(manager).messages[0].read,[staff.id]);
 assert.equal(daily(doc,[manager.id]).length,1);
 assert.equal(daily(doc,[manager.id]).length,0);
 assert.equal(view(staff).messages.length,1);
});
test('deletion requires manager, rejection preserves stock and stale requests fail',async()=>{
 const {doc,run}=await setup();
 const {target:product}=run(manager,'stockNew',{type:'Part',model:'Battery',note:'ဘက်ထရီ',qty:5,cost:100,price:300,limit:1});
 const {target:recordId}=run(staff,'sale',{kind:'Part',product,qty:1,payment:'Cash',photo:'data:image/jpeg;base64,AAAA'});
 const req={operation:'remove',record:'sale',version:doc.state.version,recordId,reason:'wrong'};
 assert.throws(()=>run(other,'request',req),{code:'forbidden'});
 const {target:message}=run(staff,'request',req);
 assert.throws(()=>run(staff,'decide',{message,accept:true}),{code:'forbidden'});
 run(manager,'decide',{message,accept:false});
 assert.equal(doc.state.products[0].stock,4);
 const stale=run(staff,'request',req);
 run(manager,'correct',{...req,index:0,qty:2,price:300,payment:'Cash'});
 assert.throws(()=>run(manager,'decide',{message:stale.target,accept:true}),{code:'conflict'});
 run(manager,'decide',{message:stale.target,accept:false});
 const ok=run(staff,'request',{...req,version:doc.state.version});
 run(manager,'decide',{message:ok.target,accept:true});
 assert.equal(doc.state.products[0].stock,5);
 assert.throws(()=>run(manager,'decide',{message:ok.target,accept:true}),{code:'conflict'});
});
