const test=require('node:test'), assert=require('node:assert/strict');
const D=require('../assets/domain.js');
const run=(s,type,data,role='manager')=>D.apply(s,type,data,{role,id:'a',name:'A'},new Date('2026-12-17T00:00:00Z'),()=> 'original-photo-id').state;
const initial=()=>run(D.empty(),'stockNew',{type:'Part',model:'Battery',note:'ဘက်ထရီ',qty:5,cost:100,price:300,limit:1});
const ref=(s,record,x)=>({version:s.version,index:0,record,recordId:x.id});
const proof={payment:'Cash',photo:'data:image/jpeg;base64,AAAA'};
test('sale corrections enforce access, version and inventory',()=>{
 let s=initial();
 s=run(s,'sale',{...proof,kind:'Part',product:s.products[0].id,qty:2,price:300});
 const d=ref(s,'sale',s.sales[0]);
 assert.throws(()=>run(s,'remove',d,'staff'),{code:'forbidden'});
 assert.throws(()=>run(s,'remove',ref(s,'movement',s.movements[0])),{code:'linked'});
 assert.throws(()=>run(s,'correct',{...d,qty:6,price:300,payment:'Cash'}),{code:'stock'});
 assert.equal(s.products[0].stock,3);
 s=run(s,'correct',{...d,qty:3,price:250,payment:'Cash'});
 assert.deepEqual([s.sales[0].amount,s.sales[0].cost,s.products[0].stock,s.movements[0].quantity],[750,300,2,-3]);
 assert.throws(()=>run(s,'remove',d),{code:'conflict'});
 s=run(s,'remove',ref(s,'sale',s.sales[0]));
 assert.deepEqual([s.products[0].stock,s.sales.length,s.movements.length,s.audit[0].type],[5,0,1,'remove']);
});
test('repair reversal returns parts once',()=>{
 for(const cancel of [false,true]){
 let s=initial();
 s=run(s,'repair',{...proof,model:'X',customer:'A',phone:'09',issue:'fix',part:s.products[0].id,qty:2,price:500,labor:100});
 if(cancel)s=run(s,'repairStatus',{id:s.jobs[0].id,revision:1,status:'Cancel',returnParts:true});
 s=run(s,'remove',ref(s,'repair',s.jobs[0]));
 assert.deepEqual([s.products[0].stock,s.movements.length],[5,1]);
 }
});
test('manual restock rollback restores cost',()=>{
 let s=initial();
 s=run(s,'stockMove',{product:s.products[0].id,revision:1,direction:'in',qty:5,unitCost:200});
 assert.equal(s.products[0].cost,150);
 assert.equal(D.view(s,'staff').movements[0].pricing,undefined);
 s=run(s,'remove',ref(s,'movement',s.movements[0]));
 assert.deepEqual([s.products[0].stock,s.products[0].cost],[5,100]);
});
test('trade reversal restores outgoing phone',()=>{
 const phone={type:'Phone',brand:'A',model:'B',cost:200,price:300,prepCost:0};
 let s=run(D.empty(),'stockNew',{...phone,imei:'111111111111111'});
 s=run(s,'sale',{...phone,...proof,kind:'Buy-in',imei:'222222222222222',tradeProduct:s.products[0].id,difference:100});
 s=run(s,'remove',ref(s,'sale',s.sales[0]));
 assert.deepEqual([s.sales.length,s.products.length,s.products[0].stock,s.movements.length],[0,1,1,1]);
});
