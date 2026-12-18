'use strict';
const assert=require('node:assert/strict');
const {test}=require('node:test');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const {webcrypto}=require('node:crypto');
const ShopDomain=require('../assets/domain.js');
const assets=path.join(__dirname,'../assets');
const appSource=fs.readFileSync(path.join(assets,'app.js'),'utf8').replace(/render\(\);\s*start\(\);\s*$/,'');

function runtime(){
 const page={scrollTop:0};
 const root={innerHTML:'',setAttribute(){},querySelector(selector){return selector==='.page'?page:null;},querySelectorAll(){return [];}};
 const document={addEventListener(){},getElementById(){return root;},querySelectorAll(){return [];}};
 const context=vm.createContext({rootElement:root,ShopDomain,document,window:{},URL,crypto:webcrypto,setInterval(){},console,confirm:()=>true,
   FormData:class{constructor(form){return Object.entries(form.values||{});}}});
 vm.runInContext(appSource,context,{filename:'app.js'});
 return {root,context,run:source=>vm.runInContext(source,context)};
}

test('offline device setup, Burmese staged repair UI, and save/reload behavior',async()=>{
 const {root,run}=runtime();
 await run(`new Promise(async(resolve,reject)=>{
   try{
     let saved=null, pin='';
     const photos={};
     native=async(op,args={})=>{
       if(op==='boot')return {mode:pin?'local':'',local:Boolean(pin),pin:Boolean(pin)};
       if(op==='setPin'){pin=args.pin;return true;}
       if(op==='unlock')return args.pin===pin;
       if(op==='save'){saved=JSON.parse(JSON.stringify(args.state));Object.assign(photos,args.photos);return true;}
       if(op==='load')return saved;
       if(op==='lock')return true;
       throw Error(op);
     };
     await start(); globalThis.welcome=root.innerHTML;
     go('primary','localSetup');
     await submit({dataset:{form:'localSetup'},values:{pin:'၁၂၃၄၅၆',again:'၁၂၃၄၅၆'}});
     globalThis.homeSnapshot=root.innerHTML;
     go('primary','repairForm');
     Object.assign(ui.draft,{step:2,customer:'စမ်းသပ်သူ',phone:'၀၉',model:'စမ်းသပ်ဖုန်း'});
     render(); globalThis.checksHtml=root.innerHTML;
     ui.draft.step=3;render();globalThis.noPhoto=root.innerHTML;
     ui.draft.photo='data:image/jpeg;base64,/9j/2Q==';
     await submit({dataset:{form:'repair'},values:{issue:'မျက်နှာပြင်',status:'Pending',price:'65000'}});
     const ticket=ui.id;
     globalThis.received=root.innerHTML;
     go('primary','deliveryForm',{id:ticket});
     ui.draft.photo='data:image/jpeg;base64,/9j/2Q==';
     await submit({dataset:{form:'delivery'},values:{price:'65000',payment:'KPay',warranty:'၁ လ'}});
     globalThis.delivered=root.innerHTML;
     await handleAction('lock');
     globalThis.locked=root.innerHTML;
     await submit({dataset:{form:'unlock'},values:{pin:'123456'}});
     go('primary','detail',{id:ticket,detailType:'repair'});
     globalThis.reopened=root.innerHTML;
     globalThis.photoCount=Object.keys(photos).length;
     resolve();
   }catch(e){reject(e);}
 })`);
 const get=name=>run(name);
 assert.match(get('welcome'),/ဤဖုန်းပေါ် စာရင်းအသစ်/);
 assert.match(get('homeSnapshot'),/ယနေ့ ဆိုင်အခြေအနေ/);
 for(const text of ['မျက်နှာပြင်','ထိတွေ့စနစ်','ကင်မရာ','စပီကာ','အားသွင်းစနစ်','ဘက်ထရီ','မျက်နှာ / လက်ဗွေစနစ်','ကိုယ်ထည် / နောက်မှန်'])
   assert.ok(get('checksHtml').includes(text),text);
 assert.match(get('noPhoto'),/type="submit"[^>]+disabled/);
 assert.match(get('received'),/ဖုန်းလက်ခံ မှတ်တမ်းတင်ပြီးပါပြီ/);
 assert.match(get('delivered'),/ပြန်အပ်စဉ် ဓာတ်ပုံ/);
 assert.match(get('locked'),/လုံခြုံရေးကုဒ်/);
 assert.match(get('reopened'),/ကေပေး/);
 assert.equal(get('photoCount'),2);
 assert.match(root.innerHTML,/အာမခံ/);
});

test('a network timeout keeps the operation key for a safe retry',async()=>{
 const {run}=runtime();
 await run(`new Promise(async(resolve,reject)=>{
   try{
     opened=true;mode='cloud';account={id:'owner',role:'manager'};role='manager';
     const keys=[];
     network=async(path,body)=>{keys.push(body.key);if(keys.length===1)throw error('network');return {state:D.empty(),target:'ရ-၀၀၀၁'};};
     const body={kind:'Phone'};
     try{await change('sale',body);}catch(e){if(e.code!=='network')throw e;}
     if(!pending)throw Error('Missing pending command');
     await change('sale',body);
     globalThis.keys=keys;globalThis.cleared=pending===null;
     resolve();
   }catch(e){reject(e);}
 })`);
 const keys=run('keys');
 assert.equal(keys[0],keys[1]);
 assert.equal(run('cleared'),true);
});

test('Home cards and dated cash details preserve the selected report',()=>{
 const {root,run}=runtime();
 run(`opened=true;today='2026-12-17';
 expenses=[{title:'Rent',amount:500,date:today,note:'December <rent>'},{title:'Old expense',amount:50,date:'2026-11-01'}];
 otherIncome=[{title:'Misc',date:today,amount:80}];
 sales=[{title:'Phone A',id:'S1',date:today,amount:200,cost:90,type:'Phone',payment:'Cash'},{title:'Excluded',type:'Buy-in',date:today}];
 go('primary','home')`);
 for(const k of ['in','out','inventory','low','active'])assert.ok(root.innerHTML.includes('data-show="'+k+'"'));
 run(`go('primary','reports',{tab:'custom'});ui.draft={start:'2026-12-01',end:today};
 drill('breakdown',{draft:{kind:'in',...ui.draft}})`);
 assert.match(root.innerHTML,/Phone A/);assert.match(root.innerHTML,/Misc/);assert.doesNotMatch(root.innerHTML,/Excluded|Rent/);
 run("window.shopBack()");
 assert.equal(run('ui.tab'),'custom');
 assert.match(root.innerHTML,/Rent/);assert.doesNotMatch(root.innerHTML,/Old expense/);
 run("drill('breakdown',{draft:{kind:'expense',entry:expenses[0]}})");
 assert.match(root.innerHTML,/December &lt;rent&gt;/);
 run("role='staff';render()");
 assert.doesNotMatch(root.innerHTML,/December/);
});

test('stock and movement drill-down link the product without disclosing staff costs',()=>{
 const {root,run}=runtime();
 run(`opened=true;role='staff';products=[{id:'A',title:'Battery',type:'Part',stock:1,price:90,cost:70,limit:2},{id:'B',title:'Cable',type:'Part',stock:4,price:60,limit:1}];
 movements=[{title:'Battery',product:'A',quantity:-2,date:today,note:'used'},{title:'Cable',product:'B',quantity:4,date:today,note:'new cable'}];
 go('primary','home');drill('breakdown',{draft:{kind:'low'}})`);
 assert.match(root.innerHTML,/Battery/);assert.doesNotMatch(root.innerHTML,/Cable/);
 run("drill('detail',{detailType:'stock',id:'A'})");
 assert.match(root.innerHTML,/data-record="movement"/);assert.doesNotMatch(root.innerHTML,/new cable|အရင်းဈေး/);
 run("drill('breakdown',{draft:{kind:'movement',entry:movements[0]}})");
 assert.match(root.innerHTML,/ပစ္စည်းအထွက်/);assert.match(root.innerHTML,/data-detail="stock:A"/);
 run("window.shopBack();window.shopBack();window.shopBack()");
 assert.equal(run('ui.screen'),'home');
});

test('Original Shop online inbox, owner compose and staff approval forms',()=>{
 const {run,root}=runtime();
 run(`opened=true;mode='cloud';session={base:SUPA};account={role:'staff',id:'s'};role='staff';
 receive({...D.empty(),sales:[{id:'S',title:'Part',date:today,amount:100,qty:1,createdBy:'s',payment:'Cash',type:'Part'}],messages:[{id:'m',kind:'notice',title:'Notice',body:'Hello',unread:true,at:new Date().toISOString()}]});
 go('primary','detail',{id:'S',detailType:'sale'})`);
 assert.match(root.innerHTML,/ပြင်ခွင့်တောင်းမည်/);
 run("go('primary','correction',{draft:{record:'sale',item:sales[0],operation:'correct'}})");
 assert.match(root.innerHTML,/name="reason"/);
 run("go('primary','inbox')");
 assert.match(root.innerHTML,/Notice/);
 assert.doesNotMatch(root.innerHTML,/data-go="compose"/);
 run("role='manager';go('primary','inbox')");
 assert.match(root.innerHTML,/data-go="compose"/);
 assert.match(run("inbox({screen:'compose',draft:{},staff:[]})"),/name="important"/);
 run("go('primary','message',{id:'m'})");
 assert.match(root.innerHTML,/Hello/);
});

test('login loading restores button after request',async()=>{
 const {run,context}=runtime();
 context.document.createElement=()=>({setAttribute(){}});
 await run(`(async()=>{
 const btn={form:{dataset:{form:'login'}},childNodes:['login'],classList:{add(){},remove(){}},replaceChildren(...items){this.childNodes=items}};
 let release;
 const active=run(()=>new Promise(done=>release=done),btn);
 if(!btn.disabled||!btn.childNodes[0].textContent.includes('အကောင့်ဝင်နေသည်'))throw Error('loading');
 release();await active;
 if(btn.disabled||btn.childNodes[0]!=='login')throw Error('restore');
 })()`);
});

test('managed mode requires a shop, respects expiry and requires payment proof',()=>{
 const {run}=runtime();
 const welcome=run("bootInfo={managed:true,local:true};gateView({screen:'welcome'})");
 assert.doesNotMatch(welcome,/openLocal|localSetup/);
 assert.equal(run("allowedOffline(Date.now()-86500000,{})"),false);
 assert.equal(run("allowedOffline(Date.now()-1000,{gate:'expired'})"),false);
 assert.equal(run("allowedOffline(Date.now()-1000,{})"),true);
 const html=run("role='manager';account={shopName:'demo'};policy={gate:'expired',plan:'Basic',config:{prices:[1,2,3],wallets:['KPay 09']}};restricted()");
 assert.match(html,/KPay 09/);
 assert.match(html,/data-form="subscribe"/);
 assert.match(html,/disabled/);
 assert.doesNotMatch(run("role='staff';restricted()"),/data-form="subscribe"/);
 assert.doesNotMatch(run("role='manager';policy.gate='maintenance';restricted()"),/data-form="subscribe"/);
});
