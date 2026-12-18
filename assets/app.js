
const paths = {
 brand:['M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z','M10 6h4m-4 12h4m-5-6 2 2 4-4'],
 phone:['M8 2.8h8a2 2 0 0 1 2 2v14.4a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4.8a2 2 0 0 1 2-2Zm3 15.5h2'],
 home:['M3 10 12 3l9 7v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Zm6 11v-7h6v7'],
 bag:['M5 8h14l2 12H3L5 8Zm4 1V6a3 3 0 0 1 6 0v3'],
 tool:['M14 4a6 6 0 0 0-6.9 7.9l-4 4a2.8 2.8 0 1 0 4 4l4-4A6 6 0 0 0 19 9l-4 2-2-2 1-5Z'],
 box:['M3 7 12 3l9 4v10l-9 4-9-4V7Zm0 0 9 4 9-4m-9 4v10m4-16-9 4'],
 chart:['M4 4v16h16M8 16v-4m5 4V8m5 8V5'],
 right:['m9 5 7 7-7 7'], back:['m15 5-7 7 7 7'], search:['M16.5 10.5a6 6 0 1 1-12 0 6 6 0 1 1 12 0Zm-1.5 4.5 5 5'],
 grid:['M5 4h4v5H4V5a1 1 0 0 1 1-1Zm10 0h4a1 1 0 0 1 1 1v4h-5Zm-11 11h5v5H5a1 1 0 0 1-1-1Zm11 0h5v4a1 1 0 0 1-1 1h-4Z'],
 cal:['M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM3 10h18M8 3v4m8-4v4'],
 cash:['M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm-1 5h18m-14 5h3'],
 up:['m4 16 6-6 4 4 6-8m-5 0h5v5'], out:['m6 17 11-11m-7 0h7v7'],
 clock:['M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0Zm-9-5v5l3 2'],
 alert:['M11 4a1 1 0 0 1 2 0l8 14a1 1 0 0 1-1 2H4a1 1 0 0 1-1-2l8-14Zm1 5v4m0 3v.1'],
 plus:['M12 5v14M5 12h14'], user:['M15.5 8a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0ZM5 20v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2'],
 cam:['M4 7h4l2-3h4l2 3h4a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Zm11 6a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z'],
 pic:['M5 4h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Zm-1 12 5-5 4 4 3-3 4 4m-5-8h.1'],
 receipt:['M5 3l3 2 4-2 4 2 3-2v18l-3-2-4 2-4-2-3 2V3Zm4 6h6m-6 4h6'],
 tap:['M10 12V5a2 2 0 0 1 4 0v6m0 0 3 1 3 2-1 5H9l-4-5a1.5 1.5 0 0 1 2-2l3 2M5 5h2m10 0h2'],
 wifi:['M3 8a14 14 0 0 1 18 0m-15 4a9 9 0 0 1 12 0m-9 4a4 4 0 0 1 6 0m-3 3h.1'],
 battery:['M3 7h16v10H3Zm18 3v4M6 10h10v4H6Z'], bars:['M5 19v-4m5 4v-7m5 7V9m5 10V5'],
 lock:['M5 10h14v11H5Zm3 0V7a4 4 0 0 1 8 0v3m-4 4v3'], cloud:['M6 18a4 4 0 0 1-.7-8 6 6 0 0 1 11-2A5 5 0 0 1 18 18H6Z'],
 check:['m5 12 4 4L19 6'], swap:['M4 8h15l-4-4m5 12H5l4 4'], plusbox:['M4 4h16v16H4Zm8 4v8m-4-4h8']
};
const I = name => '<canvas class="icon" width="48" height="48" aria-hidden="true" data-draw="'+name+'"></canvas>';
function drawIcons(root=document){
 root.querySelectorAll('[data-icon]').forEach(node=>{ if(!node.firstChild) node.innerHTML=I(node.dataset.icon); });
 root.querySelectorAll('[data-draw]').forEach(canvas=>{
   const ctx=canvas.getContext('2d');ctx.resetTransform();ctx.clearRect(0,0,48,48);ctx.setTransform(2,0,0,2,0,0);
   ctx.strokeStyle=getComputedStyle(canvas).color;ctx.lineWidth=1.7;ctx.lineCap='round';ctx.lineJoin='round';
   for(const path of paths[canvas.dataset.draw] || paths.grid)ctx.stroke(new Path2D(path));
 });
}

const D=ShopDomain;
let jobs=[], products=[], sales=[], expenses=[], otherIncome=[], capital=[], movements=[];
let today=D.date();
const appState={primary:{screen:'opening',tab:'all',query:'',draft:{},notice:''}};
let role='manager';
const jobStatuses=D.statuses;
const inspectionItems=['မျက်နှာပြင်','ထိတွေ့စနစ်','ကင်မရာ','စပီကာ','အားသွင်းစနစ်','ဘက်ထရီ','မျက်နှာ / လက်ဗွေစနစ်','ကိုယ်ထည် / နောက်မှန်'];
const screenLabels={
 home:'ပင်မစာမျက်နှာ',sales:'အရောင်းနှင့် အလဲအထပ်',repairs:'ပြင်ဆင်မှု မှတ်တမ်းများ',
 stock:'လက်ကျန်စာရင်း',reports:'ငွေစာရင်းချုပ်',settings:'အကောင့်နှင့် ဆက်တင်',
 saleForm:'အရောင်းဘောက်ချာ',repairForm:'ဖုန်းလက်ခံ စစ်ဆေးရန်',expenseForm:'ငွေစာရင်းသစ်',
 stockForm:'ပစ္စည်းအဝင် / အထွက်',deliveryForm:'ဖုန်းပြန်အပ်ရန်',search:'စာရင်းရှာရန်',
 detail:'စာရင်းအသေးစိတ်',login:'အကောင့်ဝင်ရန်',team:'ဝန်ထမ်းများ',export:'စာရင်းမိတ္တူ',pin:'လုံခြုံရေးကုဒ်'
};
const statusLabels={Pending:'စောင့်ဆိုင်းဆဲ',Repairing:'ပြင်ဆင်နေဆဲ','Waiting Parts':'ပစ္စည်းစောင့်ဆဲ',Completed:'ပြင်ဆင်ပြီး',Delivered:'ပြန်အပ်ပြီး',Cancel:'ပယ်ဖျက်ထား'};
const paymentLabels={Cash:'ငွေသား',KPay:'ကေပေး',WavePay:'ဝေ့ဗ်ပေး',Other:'အခြား'};
const typeLabels={Phone:'ဖုန်း',Part:'အပိုပစ္စည်း','Buy-in':'ဝယ်ယူ / အလဲအထပ်'};
const byId=(list,id)=>list.find(item=>item.id===id);
const mmDigits=value=>String(value).replace(/[0-9]/g,digit=>'၀၁၂၃၄၅၆၇၈၉'[digit]);
const latinDigits=value=>String(value).replace(/[၀-၉]/g,digit=>String('၀၁၂၃၄၅၆၇၈၉'.indexOf(digit)));
const fmt=n=>mmDigits(Number(n||0).toLocaleString('en-US'));
const money=n=>fmt(n)+' ကျပ်';
const dateLabel=value=>value?mmDigits(value.split('-').reverse().join('/')):'';
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const match=(q,...items)=>!q||items.some(item=>latinDigits(item??'').toLowerCase().includes(latinDigits(q).trim().toLowerCase()));
const lowItems=()=>products.filter(p=>p.stock<=p.limit&&p.type==='Part');
const activeJobs=()=>jobs.filter(j=>!['Delivered','Cancel'].includes(j.status));
const stat=(icon,label,value,unit='')=>'<button class="stat drill" data-show="'+({alert:'low',bag:'sales',cash:'in',out:'out'}[icon])+'"><div>'+I(icon)+label+'</div><strong class="mono">'+value+(unit?' <small>'+unit+'</small>':'')+'</strong></button>';
const title=(heading,sub,button='')=>'<div class="top-screen"><div><h2>'+heading+'</h2><p class="sub">'+esc(sub)+'</p></div>'+button+'</div>';
const navButton=(screen,label,icon='plus',classes='primary',extra='')=>'<button class="'+classes+'" data-go="'+screen+'" '+extra+'>'+I(icon)+label+'</button>';
const formHead=(heading,sub,back)=>'<div class="form-head"><button class="icon-btn" aria-label="နောက်သို့" data-go="'+back+'">'+I('back')+'</button><div><h2>'+heading+'</h2><p class="sub">'+esc(sub)+'</p></div></div>';
const badge=status=>'<span class="badge '+({'Waiting Parts':'warn',Repairing:'lav',Pending:'neutral',Cancel:'neutral'}[status]||'')+'">'+esc(statusLabels[status]||status)+'</span>';
const tile=(icon,cls='')=>'<span class="tile '+cls+'">'+I(icon)+'</span>';
const action=(screen,label,icon,cls='',extra='')=>'<button class="action" data-go="'+screen+'" '+extra+'>'+tile(icon,cls)+label+'</button>';
const tabs=(state,items)=>'<div class="tabs">'+items.map(([value,label])=>'<button class="tab '+(state.tab===value?'active':'')+'" data-tab="'+value+'">'+label+'</button>').join('')+'</div>';
const list=items=>'<div class="list" data-results>'+(items.join('')||'<p class="empty">စာရင်းမတွေ့ပါ</p>')+'</div>';
const row=(icon,heading,sub,tail='',attrs='',cls='')=>'<'+(attrs?'button':'div')+' class="row" '+attrs+'>'+tile(icon,cls)+'<div class="grow"><strong>'+esc(heading)+'</strong><small>'+esc(sub)+'</small></div>'+tail+'</'+(attrs?'button':'div')+'>';
const jobRow=j=>row('tool',j.title,j.id+' · '+j.note,badge(j.status),'data-detail="repair:'+j.id+'"','lav');
const saleRow=s=>row(s.type==='Part'?'box':'bag',s.title,s.id+' · '+paymentLabels[s.payment],'<span class="tail mono">'+money(s.amount)+'</span>','data-detail="sale:'+s.id+'"');
const stockRow=p=>row(p.type==='Phone'?'phone':'box',p.title,p.note,'<span class="badge '+(p.stock<=p.limit?'warn':'neutral')+'">'+fmt(p.stock)+' ခု</span>','data-detail="stock:'+p.id+'"',p.type==='Phone'?'tint':'cream');
const search=(state,hint)=>'<label class="search-bar">'+I('search')+'<input data-query type="search" value="'+esc(state.query)+'" placeholder="'+hint+'" aria-label="ရှာဖွေရန်"></label>';
const info=(label,value)=>'<div class="info-line"><span>'+label+'</span><strong>'+esc(value)+'</strong></div>';
const fld=(label,key,value='',type='text',attrs='',placeholder='')=>{
 const input='<input name="'+key+'" type="'+type+'" value="'+esc(value)+'" '+attrs+' placeholder="'+esc(placeholder)+'">';
 if(type!=='password')return '<label class="field"><span>'+label+'</span>'+input+'</label>';
 return '<div class="field"><label for="secret-'+key+'">'+label+'</label><div class="secret-box">'+
  input.replace('<input ','<input id="secret-'+key+'" data-secret spellcheck="false" autocapitalize="off" autocorrect="off" ')+
  '<button type="button" class="eye-toggle" aria-label="ပြမည်" aria-pressed="false"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M2 12Q12 -3 22 12Q12 27 2 12Z"/><circle cx="12" cy="12" r="3.2"/><path class="slash" d="M4 4L20 20"/></svg></button></div></div>';
};
function toggleSecret(button){
 const field=button.previousElementSibling,show=field.type==='password';
 const start=field.selectionStart,end=field.selectionEnd;
 field.type=show?'text':'password';
 button.setAttribute('aria-pressed',String(show));
 button.setAttribute('aria-label',show?'ဖျောက်မည်':'ပြမည်');
 field.focus({preventScroll:true});
 field.setSelectionRange(start,end);
}
function loadingButton(button){
 if(!button)return ()=>{};
 const children=Array.from(button.childNodes);
 const status=document.createElement('span');
 status.className='wait-label';
 status.setAttribute('role','status');
 status.textContent=button.form?.dataset.form==='login'?'အကောင့်ဝင်နေသည်…':'ခဏစောင့်ပါ…';
 button.classList.add('working');
 button.disabled=true;
 button.replaceChildren(status);
 return ()=>{
  button.replaceChildren(...children);
  button.disabled=false;
  button.classList.remove('working');
 };
}
const opts=(items,value)=>items.map(item=>{const [key,label]=Array.isArray(item)?item:[item,item];return '<option value="'+esc(key)+'" '+(String(key)===String(value)?'selected':'')+'>'+esc(label)+'</option>';}).join('');
const select=(label,key,items,value,attrs='')=>'<label class="field"><span>'+label+'</span><select name="'+key+'" '+attrs+'>'+opts(items,value)+'</select></label>';
const textarea=(label,key,value='',attrs='')=>'<label class="field"><span>'+label+'</span><textarea name="'+key+'" rows="2" '+attrs+'>'+esc(value)+'</textarea></label>';
function totals(start=today,end=today){
 const inRange=x=>x.date>=start&&x.date<=end;
 const salesIn=sales.filter(s=>inRange(s)&&s.type!=='Buy-in');
 const repairIn=jobs.filter(j=>inRange({date:j.delivered||j.date})&&j.status==='Delivered');
 const salesTotal=salesIn.reduce((sum,s)=>sum+s.amount,0), repairsTotal=repairIn.reduce((sum,j)=>sum+j.charge,0);
 const cost=salesIn.reduce((sum,s)=>sum+s.cost,0)+repairIn.reduce((sum,j)=>sum+j.cost,0);
 const capitalIn=capital.filter(inRange).reduce((sum,x)=>sum+x.amount,0);
 const expense=expenses.filter(inRange).reduce((sum,x)=>sum+x.amount,0);
 const other=otherIncome.filter(inRange).reduce((sum,x)=>sum+x.amount,0);
 const gross=salesTotal+repairsTotal-cost;
 return {income:salesTotal+repairsTotal+other,expense,salesTotal,repairsTotal,other,cost,gross,capitalIn,net:gross-expense,stockValue:products.reduce((sum,p)=>sum+p.stock*(p.cost+(p.prepCost||0)),0)};
}
function home(){
 const t=totals(), owner=role==='manager';
 const waiting=owner&&online()?messages().filter(x=>x.pending).length:0;
 const date='<span class="date">'+I('cal')+dateLabel(today)+'</span>';
 return '<div class="greet"><div><p class="sub">'+(owner?'ဆိုင်ရှင် မြင်ကွင်း':'ဝန်ထမ်း မြင်ကွင်း')+'</p><h2>ယနေ့ ဆိုင်အခြေအနေ</h2></div>'+date+'</div>'+
 (waiting?navButton('inbox','အတည်ပြုရန် စောင့်ဆိုင်းဆဲ · '+fmt(waiting),'clock','outline wide','data-start-tab="approval"'):'')+
 '<button class="hero new-hero drill" data-show="'+(owner?'in':'active')+'"><div class="hero-label">'+I(owner?'cash':'tool')+(owner?'ယနေ့ ဝင်ငွေ':'ဆောင်ရွက်နေသော ပြင်ဆင်မှု')+'</div>'+
 '<div class="amount mono">'+(owner?money(t.income):fmt(activeJobs().length)+' လုံး')+'</div>'+
 '<div class="hero-note">'+I(owner?'up':'clock')+(owner?'ခန့်မှန်းအမြတ် '+money(t.net):'ဖုန်းပြင်ဆင်မှု မှတ်တမ်းများ')+'</div></button>'+
 '<div class="mini-stats">'+(owner?stat('out','ယနေ့ ထွက်ငွေ',fmt(t.expense),'ကျပ်'):stat('bag','ယနေ့ အရောင်း',fmt(sales.filter(s=>s.date===today&&s.type!=='Buy-in').length),'ခု'))+stat('alert','လက်ကျန်နည်း',fmt(lowItems().length),'မျိုး')+'</div>'+
 '<div class="mini-stats"><button class="stat drill" data-show="inventory"><div>'+I('box')+'လက်ရှိလက်ကျန်</div><strong>'+fmt(products.reduce((a,p)=>a+p.stock,0))+' ခု</strong></button><button class="stat drill" data-show="active"><div>'+I('tool')+'ပြင်ဆင်ဆဲ</div><strong>'+fmt(activeJobs().length)+' လုံး</strong></button></div>'+
 '<div class="section"><h3>စာရင်းအသစ်</h3></div><div class="actions quick">'+action('repairForm','ဖုန်းလက်ခံမည်','tool','lav')+action('saleForm','အရောင်းတင်မည်','bag')+'</div>'+
 '<div class="section"><h3>လုပ်ဆောင်ဆဲ ပြင်ဆင်မှု</h3>'+navButton('repairs','အားလုံး','right','text-btn')+'</div>'+list(activeJobs().slice(0,3).map(jobRow))+
 '<div class="section"><h3>လက်ကျန်နည်းသော ပစ္စည်း</h3>'+navButton('stock','ကြည့်ရန်','right','text-btn','data-start-tab="low"')+'</div>'+list(lowItems().map(stockRow));
}
function filteredRows(state){
 const q=state.query,t=state.tab;
 if(state.screen==='sales')return sales.filter(s=>(t==='all'||t===s.type)&&match(q,s.title,s.customer,s.phone,s.id,s.imei,s.date,dateLabel(s.date))).map(saleRow);
 if(state.screen==='repairs')return jobs.filter(j=>(t==='all'||t===j.status)&&match(q,j.title,j.customer,j.phone,j.id,j.imei,j.date,dateLabel(j.date),j.delivered,dateLabel(j.delivered))).map(jobRow);
 if(state.screen==='stock')return products.filter(p=>(t==='all'||(t==='low'?p.stock<=p.limit&&p.type==='Part':t===p.type))&&match(q,p.title,p.id,p.note,p.imei)).map(stockRow);
 return [...jobs.filter(j=>match(q,j.title,j.customer,j.phone,j.id,j.imei,j.date,dateLabel(j.date),j.delivered,dateLabel(j.delivered))).map(jobRow),...sales.filter(s=>match(q,s.title,s.customer,s.phone,s.id,s.imei,s.date,dateLabel(s.date))).map(saleRow)];
}
function salesView(s){
 return title('အရောင်းအဝယ်','ဖုန်း၊ အပိုပစ္စည်းနှင့် အလဲအထပ်',navButton('saleForm','အရောင်းသစ်'))+
 '<div class="choices">'+navButton('saleForm','ပစ္စည်းရောင်း','box','outline','data-kind="Part"')+
 (role==='manager'?navButton('saleForm','ဝယ်ယူ / အလဲအထပ်','swap','outline','data-kind="Buy-in"'):'')+'</div>'+
 tabs(s,[['all','အားလုံး'],['Phone','ဖုန်း'],['Part','အပိုပစ္စည်း'],...(role==='manager'?[['Buy-in','ဝယ်ယူ / အလဲအထပ်']]:[])])+
 search(s,'အမည်၊ ဖုန်းမော်ဒယ်၊ ဘောက်ချာနံပါတ်')+list(filteredRows(s));
}
function repairView(s){
 return title('ပြင်ဆင်မှုများ','ဖုန်းအပ်နှံမှုနှင့် လက်ရှိအခြေအနေ',navButton('repairForm','ဖုန်းလက်ခံမည်'))+
 search(s,'အမည်၊ ဖုန်းနံပါတ်၊ စက်နံပါတ်')+
 tabs(s,[['all','အားလုံး'],...jobStatuses.map(v=>[v,statusLabels[v]])])+list(filteredRows(s));
}
function stockView(s){
 const logs=movementRows();
 return title('လက်ကျန်စာရင်း','ဖုန်းနှင့် အပိုပစ္စည်း',role==='manager'?navButton('stockForm','အဝင် / အထွက်'):'')+
 tabs(s,[['all','အားလုံး'],['Phone','ဖုန်း'],['Part','အပိုပစ္စည်း'],['low','လက်ကျန်နည်း']])+
 search(s,'ဖုန်းမော်ဒယ်၊ ပစ္စည်းအမည်၊ စက်နံပါတ်')+list(filteredRows(s))+'<div class="section"><h3>ပစ္စည်းအဝင် / အထွက်</h3></div>'+list(logs);
}
function payment(s){
 return '<div class="field"><span>ငွေပေးချေမှု</span><div class="choices payment">'+['Cash','KPay','WavePay','Other'].map(v=>'<label><input type="radio" name="payment" value="'+v+'" '+((s.payment||'Cash')===v?'checked':'')+'>'+paymentLabels[v]+'</label>').join('')+'</div></div>';
}
function proof(d,help='ပစ္စည်းပုံ၊ ဘောက်ချာ သို့မဟုတ် ငွေလွှဲပုံ'){
 return '<div class="proof"><div class="proof-head">'+I('cam')+'<strong>အထောက်အထား ဓာတ်ပုံ</strong><span class="needed">'+(d.photo?'ပူးတွဲပြီး':'လိုအပ်သည်')+'</span></div><div class="sub">'+(d.photo?esc(d.photoName):help)+'</div>'+
 (d.photo?'<img class="proof-preview" src="'+esc(d.photo)+'" alt="ပူးတွဲပုံ">':'')+
 '<div class="photo-actions"><label>'+I('cam')+' ဓာတ်ပုံရိုက်မည်<input class="sr-only" type="file" accept="image/*" capture="environment" data-photo></label><label>'+I('pic')+' ပုံရွေးမည်<input class="sr-only" type="file" accept="image/*" data-photo></label></div></div>';
}
const save=(d,label='ဘောက်ချာတင်မည်',requiresPhoto=true)=>'<button type="submit" class="primary wide save" '+(requiresPhoto&&!d.photo?'disabled':'')+'>'+I('check')+label+'</button>'+(requiresPhoto&&!d.photo?'<p class="hint">ဓာတ်ပုံပူးတွဲပြီးမှ စာရင်းတင်နိုင်ပါမည်</p>':'');
function saleForm(s){
 const d=s.draft;
 const buying=d.kind==='Buy-in';
 const part=d.kind==='Part';
 const productOptions=products.filter(p=>p.type===d.kind&&p.stock>0).map(p=>[p.id,p.title+(p.type==='Phone'?' · '+p.note.split(' · ')[0]:'')]);
 return formHead(buying?'ဝယ်ယူ / အလဲအထပ်':'အရောင်းဘောက်ချာ',buying?'ဖုန်းဝယ်ယူခြင်းနှင့် အလဲအထပ်':'ပစ္စည်း၊ ငွေပေးချေမှုနှင့် အထောက်အထား','sales')+
 '<form class="entry" data-form="sale"><div class="form-card"><h3>'+I('bag')+'ပစ္စည်းနှင့် ဈေးနှုန်း</h3>'+
 (s.kindSelection?select('အမျိုးအစား','kind', [['Phone','ဖုန်းရောင်း'],['Part','ပစ္စည်းရောင်း'],...(role==='manager'?[['Buy-in','ဖုန်းဝယ်ယူ / အလဲအထပ်']]:[])],d.kind):'')+
 (buying?'<div class="form-grid">'+fld('အမှတ်တံဆိပ်','brand',d.brand,'text','required','ဥပမာ အက်ပဲလ်')+fld('မော်ဒယ်','model',d.model,'text','required','ဥပမာ အိုင်ဖုန်း ၁၃')+fld('သိုလှောင်မှု / မှတ်ဉာဏ်','storage',d.storage)+fld('အရောင်','color',d.color)+fld('စက်နံပါတ် / အမှတ်စဉ်','imei',d.imei,'text','required')+select('ပစ္စည်းအခြေအနေ','condition',['အဆင့် က','အဆင့် ခ','အဆင့် ဂ','အသစ်'],d.condition)+'</div>'+
 (role==='manager'?'<div class="form-grid">'+fld('ဝယ်ယူတန်ဖိုး','price',d.price,'number','min="0" required')+fld('လဲလှယ်ကွာခြားငွေ (+/−)','difference',d.difference,'number')+fld('ပြန်ရောင်းဈေး','resalePrice',d.resalePrice,'number','min="0"')+'</div>':'<div class="notice">ဝယ်ယူတန်ဖိုးကို ဆိုင်ရှင် စာရင်းသွင်းပေးပါမည်။</div>')+
 (role==='manager'?select('လဲလှယ်ပေးလိုက်သော ဖုန်း','tradeProduct',[['','သီးသန့် ဝယ်ယူမှု'],...products.filter(p=>p.type==='Phone'&&p.stock>0).map(p=>[p.id,p.title])],d.tradeProduct):'')
 :select(part?'အပိုပစ္စည်း':'ဖုန်းမော်ဒယ်','product',productOptions.length?productOptions:[['','လက်ကျန်မရှိပါ']],d.product,'required')+
 '<div class="form-grid">'+fld('ရောင်းဈေး (ကျပ်)','price',d.price,'number','min="0" required '+(role==='staff'?'readonly':''))+fld('အရေအတွက်','qty',d.qty||1,'number','min="1" '+(part?'':'max="1" readonly'))+'</div>')+
 payment(d)+'</div><div class="form-card"><h3>'+I('user')+(buying?'ဖုန်းအပ်သူ':'ဝယ်ယူသူ')+'</h3><div class="form-grid">'+fld('အမည်','customer',d.customer,'text','', 'ဥပမာ ကိုအောင်')+fld('ဖုန်းနံပါတ်','phone',d.phone,'tel','','၀၉ …')+'</div>'+textarea('အာမခံ / မှတ်ချက်','warranty',d.warranty)+'</div>'+
 proof(d)+save(d,buying?'ဝယ်ယူစာရင်းသွင်းမည်':'ဘောက်ချာတင်မည်')+'</form>';
}
const inspectionChoices=['မစစ်ရသေး','ကောင်း','ချို့ယွင်း','မပါဝင်'];
const repairSteps=['အပ်နှံသူ','စစ်ဆေးချက်','ပြင်ဆင်ရန်'];
const stepBar=current=>'<div class="step-bar" aria-label="ဖုန်းလက်ခံ အဆင့်များ">'+repairSteps.map((name,i)=>'<button type="button" data-step="'+(i+1)+'" class="'+(current===i+1?'active':'')+'" '+(current===i+1?'aria-current="step"':'')+'><b>'+fmt(i+1)+'</b>'+name+'</button>').join('')+'</div>';
const stepInfo=(title,detail)=>'<div class="step-info"><h3>'+title+'</h3><p class="sub">'+detail+'</p></div>';
function repairForm(s){
 const d=s.draft, step=d.step||1;
 const parts=products.filter(p=>p.type==='Part'&&p.stock>0).map(p=>[p.id,p.title+' · '+fmt(p.stock)+' ခု']);
 const intake='<div class="form-card">'+stepInfo('အပ်နှံသူနှင့် ဖုန်း','ပြန်ဆက်သွယ်ရန် အမည်နှင့် ဖုန်းနံပါတ် ထည့်ပါ')+
 fld('အပ်နှံသူအမည်','customer',d.customer,'text','required','ဥပမာ ကိုအောင်')+fld('ဆက်သွယ်ရန် ဖုန်းနံပါတ်','phone',d.phone,'tel','required','၀၉ …')+
 fld('ဖုန်းမော်ဒယ်','model',d.model,'text','required','ဥပမာ အိုင်ဖုန်း ၁၃')+fld('စက်နံပါတ် / အမှတ်စဉ်','imei',d.imei)+fld('အပ်နှံရက်','date',d.date||today,'date','required')+'</div>';
 const inspection='<div class="form-card inspection">'+stepInfo('ဖုန်းလက်ခံစဉ် စစ်ဆေးချက်','စစ်ဆေးနိုင်သော အချက်တစ်ခုချင်း၏ အခြေအနေ ရွေးပါ')+
 inspectionItems.map((name,i)=>select(name,'check'+i,inspectionChoices,d['check'+i])).join('')+'</div>';
 const service='<div class="form-card">'+stepInfo('ပြင်ဆင်ရမည့် အကြောင်းအရာ','ပြဿနာ၊ သုံးခဲ့သည့်ပစ္စည်းနဲ့ ကျသင့်ငွေ မှတ်တမ်းတင်ပါ')+
 textarea('တွေ့ရသော ပြဿနာ','issue',d.issue,'required')+
 select('လက်ရှိ အခြေအနေ','status',jobStatuses.slice(0,4).map(v=>[v,statusLabels[v]]),d.status||'Pending')+
 select('အသုံးပြုပြီးသော အပိုပစ္စည်း','part',[['','မသုံးရသေး'],...parts],d.part)+(d.part?fld('သုံးခဲ့သည့် အရေအတွက်','qty',d.qty||1,'number','min="1" required'):'')+
 '<div class="form-grid">'+fld('ဝန်ဆောင်ခ (ကျပ်)','labor',d.labor,'number','min="0"')+fld('စုစုပေါင်း (ကျပ်)','price',d.price,'number','min="0"')+'</div></div>'+
 proof(d,'ဖုန်းလက်ခံစဉ် အခြေအနေကို ဓာတ်ပုံရိုက်ပါ သို့မဟုတ် ရှိပြီးသားပုံ ရွေးပါ။');
 return formHead('ဖုန်းလက်ခံရန်','အပ်နှံသူ၊ ဖုန်းအခြေအနေနှင့် ပြင်ဆင်ရန် အချက်အလက်','repairs')+stepBar(step)+
 '<form class="entry repair-entry" data-form="repair">'+[intake,inspection,service][step-1]+
 (step<3?'<button class="primary wide" type="button" data-step="'+(step+1)+'">ရှေ့ဆက်မည် '+I('right')+'</button>':save(d,'ပြင်ဆင်မှု မှတ်တမ်းတင်မည်'))+'</form>';
}
function deliveryForm(s){
 const job=byId(jobs,s.id),d=s.draft;
 if(!job||['Delivered','Cancel'].includes(job.status))return '<p class="empty">မှတ်တမ်း မရှိပါ၊ သို့မဟုတ် ဆောင်ရွက်ပြီးပါပြီ။</p>';
 return formHead('ဖုန်းပြန်အပ်ရန်','ငွေပေးချေမှုနှင့် ပြန်အပ်စဉ် အထောက်အထား','repairs')+
 '<div class="handover-ticket"><div>'+tile('phone','lav')+'</div><div><strong>'+esc(job.title)+'</strong><p class="sub">'+esc(job.id)+' · '+esc(job.customer)+'</p></div>'+badge(job.status)+'</div>'+
 '<form class="entry" data-form="delivery"><div class="form-card">'+stepInfo('ကျသင့်ငွေ','ဖောက်သည် ပေးချေသည့် စုစုပေါင်းငွေကို ထည့်ပါ')+fld('ပေးချေငွေ (ကျပ်)','price',d.price,'number','min="0" required')+payment(d)+textarea('အာမခံ / မှတ်ချက်','warranty',d.warranty)+'</div>'+
 proof(d,'ဖုန်းပြန်အပ်စဉ် ပုံ သို့မဟုတ် ငွေလွှဲအထောက်အထား ပူးတွဲပါ။')+save(d,'ပြန်အပ်ပြီး မှတ်တမ်းတင်မည်')+'</form>';
}
function reportView(s){
 if(role!=='manager')return settings();
 const start=s.tab==='month'?today.slice(0,7)+'-01':s.tab==='custom'?s.draft.start||today:today;
 const end=s.tab==='custom'?s.draft.end||today:today;
 const t=totals(start,end);
 return title('ငွေစာရင်းချုပ်','ဆိုင်ရှင် · '+dateLabel(start)+(start===end?'':' – '+dateLabel(end)),navButton('expenseForm','ငွေစာရင်းသစ်'))+
 tabs(s,[['all','ယနေ့'],['month','ဒီလ'],['custom','ရက်စွဲရွေး']])+
 (s.tab==='custom'?'<div class="form-grid" style="margin-bottom:9px">'+fld('စရက်','start',start,'date')+fld('ဆုံးရက်','end',end,'date')+'</div>':'')+
 '<div class="report-card"><p class="sub">အသားတင်အမြတ်</p><strong class="mono">'+money(t.net)+'</strong></div>'+
 '<div class="mini-stats">'+stat('cash','ဝင်ငွေ',fmt(t.income),'ကျပ်')+stat('out','အသုံးစရိတ်',fmt(t.expense),'ကျပ်')+'</div>'+
 '<div class="form-card"><h3>'+I('chart')+'ရောင်းရငွေ၊ ကုန်ကျစရိတ်နှင့် အမြတ်</h3>'+
 info('ဖုန်းနှင့် ပစ္စည်း ရောင်းရငွေ',money(t.salesTotal))+info('ပြင်ဆင်ရငွေ',money(t.repairsTotal))+info('အခြားဝင်ငွေ',money(t.other))+info('ရောင်း/သုံးပြီး အရင်း',money(t.cost))+info('ရောင်း / ပြင် အမြတ်',money(t.gross))+info('အသားတင်အမြတ်',money(t.net))+info('လက်ရှိပစ္စည်း လက်ကျန်တန်ဖိုး',money(t.stockValue))+info('မတည်ရင်းနှီးငွေ',money(t.capitalIn))+'</div>'+
 '<div class="section"><h3>ကာလအတွင်း ငွေစာရင်းမှတ်တမ်းများ</h3></div>'+
 list(ledgerRows(start,end));
}
function expenseForm(s){
 const d=s.draft;
 return formHead('ဝင်ငွေ / ထွက်ငွေ','အခြားဝင်ငွေနှင့် ဆိုင်အသုံးစရိတ်','reports')+
 '<form class="entry" data-form="expense"><div class="form-card">'+select('စာရင်းအမျိုးအစား','kind',[['expense','အသုံးစရိတ်'],['income','အခြားဝင်ငွေ'],['capital','မတည်ရင်းနှီးငွေ']],d.kind||'expense')+
 select('ကဏ္ဍ','category',d.kind==='income'?['အခြားဝင်ငွေ']:d.kind==='capital'?['မတည်ရင်းနှီးငွေ']:D.expenseGroups,d.category)+
 '<div class="form-grid">'+fld('ပမာဏ (ကျပ်)','price',d.price,'number','min="1" required')+fld('ရက်စွဲ','date',d.date||today,'date','required')+'</div>'+textarea('မှတ်ချက်','note',d.note)+'</div>'+save(d,'သိမ်းမည်',false)+'</form>';
}
function stockForm(s){
 const d=s.draft,k=d.kind||'movement';
 const p=byId(products,d.product), part=d.type==='Part';
 return formHead('ပစ္စည်းစာရင်းသွင်းရန်','အဝင် / အထွက် နှင့် ပစ္စည်းအသစ်','stock')+
 '<form class="entry" data-form="stock"><div class="form-card">'+select('မှတ်တမ်းအမျိုးအစား','kind',[
  ['movement','ပစ္စည်းအဝင် / အထွက်'],['new','ပစ္စည်းအသစ်'],['price','ဈေးနှုန်းနှင့် သတိပေးချက်']],k)+
 (k==='new'?select('ပစ္စည်းအမျိုးအစား','type',[['Phone','ဖုန်း'],['Part','အပိုပစ္စည်း']],d.type||'Phone')+
 (part?fld('ပစ္စည်းအမည်','model',d.model,'text','required')+select('ပစ္စည်းအုပ်စု','note',D.partGroups,d.note):
 '<div class="form-grid">'+fld('အမှတ်တံဆိပ်','brand',d.brand,'text','required')+fld('မော်ဒယ်','model',d.model,'text','required')+
 fld('သိုလှောင်မှု / မှတ်ဉာဏ်','storage',d.storage)+fld('အရောင်','color',d.color)+select('ပစ္စည်းအခြေအနေ','condition',D.condition,d.condition)+
 fld('စက်နံပါတ် / အမှတ်စဉ်','imei',d.imei,'text','required')+'</div>')+
 '<div class="form-grid">'+fld('အရင်းဈေး','cost',d.cost,'number','min="0" required')+fld('ရောင်းဈေး','price',d.price,'number','min="0" required')+
 (part?fld('အရေအတွက်','qty',d.qty||1,'number','min="1" required')+fld('အနည်းဆုံး လက်ကျန်','limit',d.limit??2,'number','min="0"'):
 fld('ပြင်ဆင်ကုန်ကျစရိတ်','prepCost',d.prepCost,'number','min="0"'))+'</div>':
 select('ပစ္စည်း','product',products.map(p=>[p.id,p.title]),d.product,'required')+
 (k==='price'?'<div class="form-grid">'+fld('အရင်းဈေး','cost',d.cost??p?.cost,'number','min="0" required')+fld('ရောင်းဈေး','price',d.price??p?.price,'number','min="0" required')+
 (p?.type==='Part'?fld('အနည်းဆုံး လက်ကျန်','limit',d.limit??p?.limit,'number','min="0"'):fld('ပြင်ဆင်ကုန်ကျစရိတ်','prepCost',d.prepCost??p?.prepCost,'number','min="0"'))+'</div>':
 '<div class="form-grid">'+select('အဝင် / အထွက်','direction',[['in','ပစ္စည်းဝင်'],['out','ပစ္စည်းထွက်']],d.direction||'in')+
 fld('အရေအတွက်','qty',d.qty||1,'number','min="1" required')+
 (p?.type==='Part'&&d.direction!=='out'?fld('ထပ်ဝင် တစ်ခုအရင်းဈေး','unitCost',d.unitCost,'number','min="0"'):'')+'</div>'))+
 fld('ရက်စွဲ','date',d.date||today,'date','required')+textarea('မှတ်ချက်','noteText',d.noteText)+'</div>'+save(d,'သိမ်းမည်',false)+'</form>';
}
function repairWork(s){
 const job=byId(jobs,s.id),d=s.draft;
 if(!job||['Delivered','Cancel'].includes(job.status))return '<p class="empty">မှတ်တမ်း ဆောင်ရွက်ပြီးပါပြီ။</p>';
 const parts=products.filter(p=>p.type==='Part'&&p.stock>0).map(p=>[p.id,p.title+' · '+fmt(p.stock)+' ခု']);
 return formHead('ပြင်ဆင်ခဲ့သည်များ','ပစ္စည်း အသုံးပြုပြီးလျှင် လက်ကျန်မှ ထုတ်မည်','repairs')+
 '<form class="entry" data-form="repairWork"><div class="form-card">'+select('ထပ်သုံးသည့် အပိုပစ္စည်း','part',[['','မသုံးပါ'],...parts],d.part)+
 (d.part?fld('သုံးခဲ့သည့် အရေအတွက်','qty',d.qty||1,'number','min="1" required'):'')+
 '<div class="form-grid">'+fld('ဝန်ဆောင်ခ (ကျပ်)','labor',d.labor,'number','min="0"')+fld('စုစုပေါင်း (ကျပ်)','price',d.price,'number','min="0"')+'</div>'+
 textarea('လုပ်ဆောင်ခဲ့မှု မှတ်ချက်','repairNote',d.repairNote)+'</div>'+save(d,'ပြင်ဆင်မှု မှတ်တမ်းသိမ်းမည်',false)+'</form>';
}
const ledgerNames={expense:'အသုံးစရိတ်',income:'အခြားဝင်ငွေ',capital:'မတည်ရင်းနှီးငွေ'};
function ledgerRows(start,end,kind){
 return Object.entries({expense:expenses,income:otherIncome,capital}).flatMap(([key,entries])=>
   kind&&kind!==key?[]:entries.map((x,i)=>({key,x,i})))
 .filter(({x})=>x.date>=start&&x.date<=end).sort((a,b)=>b.x.date.localeCompare(a.x.date))
 .map(({key,x,i})=>row(key==='expense'?'out':'cash',x.title,dateLabel(x.date)+(x.note?' · '+x.note:''),
   '<span class="tail">'+(key==='expense'?'−':'+')+money(x.amount)+'</span>', 'data-record="'+key+'" data-index="'+i+'"'));
}
function movementRows(product){
 return movements.map((x,i)=>({x,i})).filter(({x})=>!product||x.product===product.id).map(({x,i})=>
   row('swap',x.title,dateLabel(x.date)+' · '+x.note,'<span class="tail">'+(x.quantity>0?'+':'')+fmt(x.quantity)+'</span>',
     'data-record="movement" data-index="'+i+'"'));
}
const SUPA='https://tzmmqezyghnigtvvyykw.supabase.co/functions/v1/original-shop';
const online=()=>mode==='cloud'&&session?.base===SUPA;
const messages=()=>state.messages||[];
let deviceToken='',refreshAuth;
async function renew(auth){
 if(auth?.base!==SUPA||!auth.refresh||auth.expires*1000>Date.now()+90000)return;
 if(!refreshAuth)refreshAuth=(async()=>{
  const result=await network('/api/refresh',{refresh:auth.refresh},SUPA,'');
  Object.assign(auth,result);
  await native('storeSession',{session:auth});
 })().finally(()=>refreshAuth=null);
 return refreshAuth;
}
async function registerPush(ask=false){
 if(!online()||!opened)return;
 const current=session;
 try{
  const token=await native('push',{account:account.id,ask});
  if(current!==session)return;
  await network('/api/device',{token});
  deviceToken=token;
 }catch{if(current===session&&ask)notice('ဖုန်းအသိပေးချက် မချိတ်နိုင်သေးပါ။ အက်ပ်ထဲတွင် စာဖတ်နိုင်ပါသည်။');}
}
async function readMessage(id){
 const item=messages().find(x=>x.id===id);
 if(!item)return;
 if(item.unread)await change('read',{message:id});
 go('primary','message',{id});
}
window.openShopMessage=async()=>{
 if(!online()||!opened)return;
 try{
  const id=await native('openMessage');
  if(!id||!online())return;
  if(!messages().some(x=>x.id===id)){
    const current=session,result=await network('/api/state');
    if(session!==current)return;
    if(result.state.sync>=state.sync)receive(result.state);
  }
  if(messages().some(x=>x.id===id))await readMessage(id);
  else go('primary','inbox');
 }catch{showError(error('network'));}
};
function inbox(s){
 const admin=role==='manager',d=s.draft;
 if(s.screen==='compose'&&admin){
  const choices=[['all','ဝန်ထမ်းအားလုံး'],...(s.staff||[]).filter(x=>x.enabled).map(x=>[x.id,x.name])];
  return formHead('အသိပေးစာ ပို့ရန်','ဝန်ထမ်းထံ အကြောင်းကြားမည်','inbox')+
   '<form class="entry" data-form="announce"><div class="form-card">'+select('လက်ခံမည့်သူ','to',choices,d.to||'all')+
   fld('ခေါင်းစဉ်','title',d.title||'','text','required maxlength="100"')+textarea('အကြောင်းအရာ','body',d.body||'')+
   '<label><input type="checkbox" name="important" '+(d.important?'checked':'')+'> အရေးကြီးစာ</label></div>'+
   proof(d,'ဓာတ်ပုံ ထည့်နိုင်သည်').replace('လိုအပ်သည်','မထည့်လည်းရသည်')+save(d,'ပို့မည်',false)+'</form>';
 }
 if(s.screen==='message'){
  const m=messages().find(x=>x.id===s.id);
  if(!m)return formHead('စာမတွေ့ပါ','','inbox');
  const x=byId(m.record==='sale'?sales:m.record==='repair'?jobs:products,m.recordId);
  const labels={date:'ရက်စွဲ',customer:'ဖောက်သည်',phone:'ဖုန်း',qty:'အရေအတွက်',price:m.record==='sale'?'တစ်ခုဈေး':'စုစုပေါင်း',payment:'ငွေပေးချေမှု',model:'မော်ဒယ်',imei:'စက်နံပါတ်',note:'ပြဿနာ',repairNote:'ပြင်ဆင်ချက်',labor:'ဝန်ဆောင်ခ',warranty:'အာမခံ'};
  const old=x?{...x,price:x.charge??x.amount/x.qty,model:x.title}:{};
  return formHead(esc(m.title),m.sender||'ဆိုင်အသိပေးချက်','inbox')+'<div class="entry"><div class="form-card"><p style="white-space:pre-wrap;overflow-wrap:anywhere">'+esc(m.body)+'</p>'+
   (m.photo?photoButton(m.photo,'ဓာတ်ပုံကြည့်မည်'):'')+
   (m.people&&admin?m.people.map(p=>info(p.name,m.read.includes(p.id)?'ဖတ်ပြီး':'မဖတ်ရသေး')).join(''):'')+
   (m.recordId?info('စာရင်း',m.recordId):'')+
   (m.operation==='correct'?Object.entries(m.edits).filter(([k,v])=>String(old[k]??'')!==v).map(([k,v])=>info(labels[k],(old[k]??'—')+' → '+(v||'—'))).join(''):'')+
   (m.operation?info('အခြေအနေ',m.pending?'စောင့်ဆိုင်းဆဲ':(m.accepted?'အတည်ပြုပြီး':'ငြင်းပယ်ပြီး')+' · '+m.decidedBy):'')+'</div>'+
   (x?'<button class="outline wide" data-detail="'+m.record+':'+esc(x.id)+'">စာရင်းကြည့်မည်</button>':'')+
   (admin&&m.pending?'<button class="primary wide" data-decide="yes">အတည်ပြုမည်</button><button class="outline wide" data-decide="no">ငြင်းပယ်မည်</button>':'')+'</div>';
 }
 return title('အသိပေးစာများ','မဖတ်ရသေးသောစာ '+fmt(messages().filter(x=>x.unread).length)+' စောင်',admin?navButton('compose','စာပို့ရန်'):'')+
 tabs(s,[['all','အားလုံး'],['new','မဖတ်ရသေး'],['approval','ခွင့်တောင်းစာ'],['activity','အရောင်းအဝယ်'],['notice','ဆိုင်စာ']])+
 list(messages().filter(m=>s.tab==='all'||m.kind===s.tab||s.tab==='new'&&m.unread).map(m=>row('receipt',(m.important?'❗ ':'')+m.title,
  (m.sender||'')+' · '+dateLabel(D.date(new Date(m.at)))+' '+fmtTime(m.at),m.pending?badge('Pending'):m.unread?'<span class="badge">အသစ်</span>':'›','data-message="'+m.id+'"')));
}

function recordActions(kind,index,version=state.version){
 if(index==null)return '';
 if(role!=='manager'){
  const x=({sale:sales,repair:jobs})[kind]?.[index];
  if(!online()||!x||x.createdBy!==account.id||x.trade)return '';
  if(messages().some(m=>m.pending&&m.recordId===x.id))return navButton('inbox','ခွင့်တောင်းထားပြီးပါပြီ','clock','outline wide voucher-buttons','data-start-tab="approval"');
  return '<div class="entry voucher-buttons"><button class="outline wide" data-edit="'+kind+'" data-version="'+version+'" data-index="'+index+'">ပြင်ခွင့်တောင်းမည်</button><button class="outline wide" data-remove="'+kind+'" data-version="'+version+'" data-index="'+index+'">ဖျက်ခွင့်တောင်းမည်</button></div>';
 }
 const attrs=' data-index="'+index+'" data-version="'+version+'"';
 return '<div class="actions voucher-buttons" style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:14px 0">'+
 '<button class="outline" data-edit="'+kind+'"'+attrs+'>ပြင်ဆင်မည်</button>'+
 '<button class="outline" style="color:#ad2439;border-color:#edbbc4" data-remove="'+kind+'"'+attrs+'>ဖျက်မည်</button></div>';
}
function correctionForm(s){
 const d=s.draft,k=d.record,x=d.item;
 const deleting=d.operation==='remove',trade=x.type==='Buy-in';
 const head=formHead(deleting?'စာရင်းဖျက်ရန်':'စာရင်းပြင်ရန်',x.title+(x.id?' · '+x.id:''),'return');
 const request=role==='staff';
 const reason='<div class="form-card">'+textarea('တောင်းဆိုရသည့်အကြောင်းရင်း','reason',d.reason||'')+'</div>';
 if(deleting&&request)return head+'<form class="entry" data-form="remove">'+reason+save(d,'ဖျက်ခွင့်တောင်းမည်',false)+'</form>';
 if(deleting){
   const warning=k==='repair'?(x.partsReturned?'သုံးထားသောပစ္စည်းများကို ပြန်သွင်းပြီးဖြစ်ပါသည်။':'သုံးထားသောပစ္စည်းများ လက်ကျန်ထဲ ပြန်ဝင်ပါမည်။'):
    k==='sale'?(trade?'ဝယ်ထားသောဖုန်းကို ဖယ်ရှားပြီး တွဲထားသော အလဲအထပ်ကိုပါ ပယ်ဖျက်ပါမည်။':'ရောင်းထားသောပစ္စည်း လက်ကျန်ထဲ ပြန်ဝင်ပါမည်။'):
    k==='stock'?'ပစ္စည်းနှင့် ၎င်း၏ အဝင်အထွက်မှတ်တမ်းများကို ဖယ်ရှားပါမည်။':
    k==='movement'?'ဤအဝင်အထွက်ကို ပြန်နုတ်ပြီး လက်ကျန်ကို ပြင်ပါမည်။':'ငွေစာရင်းချုပ်မှ ဤပမာဏကို ဖယ်ရှားပါမည်။';
   const value=k==='stock'?fmt(x.stock)+' ခု':k==='movement'?fmt(x.quantity)+' ခု':money(x.amount??x.charge);
   return head+'<form data-form="remove" class="entry"><div class="form-card"><h3>ဤစာရင်းကို ဖျက်မှာ သေချာပါသလား။</h3>'+
     info('အမည်',x.title)+(x.date?info('ရက်စွဲ',dateLabel(x.date)):'')+info('ပမာဏ',value)+
     '<p>'+warning+'</p><p class="sub">ဖျက်ပြီးလျှင် ပြန်ယူ၍ မရပါ။</p></div>'+
     '<button type="submit" class="primary wide" style="background:#ad2439;color:white">အတည်ပြု ဖျက်မည်</button>'+
     '<button type="button" class="outline wide" data-go="return">မဖျက်တော့ပါ</button></form>';
 }
 const f=(label,key,value=x[key],required=false)=>fld(label,key,value??'','text',required?'required':'');
 const n=(label,key,value=x[key],min=0)=>fld(label,key,value??0,'number','required min="'+min+'"');
 const payment=()=>select('ငွေပေးချေမှု','payment',Object.entries(paymentLabels),x.payment)+textarea('အာမခံ / မှတ်ချက်','warranty',x.warranty||'');
 let fields=k==='stock'?'':fld('ရက်စွဲ','date',x.date,'date','required max="'+today+'"');
 if(k==='sale'||k==='repair'){
   fields+=f('ဖောက်သည်','customer',x.customer,k==='repair')+f('ဖုန်းနံပါတ်','phone',x.phone,k==='repair');
   if(k==='sale'){
     fields+=payment();
     if(trade)fields+=n('ဝယ်ဈေး','price',x.amount)+(x.tradeOut?n('အလဲအထပ် ကွာခြားငွေ','difference',x.difference,-1e12):'');
     else fields+=n('တစ်ခုရောင်းဈေး','price',x.amount/x.qty)+(x.type==='Part'?n('အရေအတွက်','qty',x.qty,1):'<input type="hidden" name="qty" value="1">');
   }else{
     fields+=f('ဖုန်းမော်ဒယ်','model',x.title,true)+f('စက်နံပါတ်','imei')+textarea('ပြဿနာ','note',x.note)+textarea('ပြင်ဆင်ခဲ့မှု','repairNote',x.repairNote||'')+
       n('ဝန်ဆောင်ခ','labor')+n('စုစုပေါင်း ကျသင့်ငွေ','price',x.charge)+(x.status==='Delivered'?payment():'');
   }
 }else if(k==='stock'){
   fields+=x.type==='Phone'?f('အမှတ်တံဆိပ်','brand',x.brand,true)+f('မော်ဒယ်','model',x.model,true)+f('စက်နံပါတ်','imei',x.imei,true)+f('သိုလှောင်မှု','storage')+f('အရောင်','color')+select('အခြေအနေ','condition',D.condition,x.condition)+n('ပြင်ဆင်စရိတ်','prepCost'):
     f('ပစ္စည်းအမည်','model',x.title,true)+select('အမျိုးအစား','note',D.partGroups,x.note)+n('လက်ကျန်နည်း သတ်မှတ်ချက်','limit');
   fields+=n('အရင်းဈေး','cost')+n('ရောင်းဈေး','price');
 }else if(k==='movement'){
   fields+=select('အဝင် / အထွက်','direction',[['in','အဝင်'],['out','အထွက်']],x.quantity>0?'in':'out')+n('အရေအတွက်','qty',Math.abs(x.quantity),1)+textarea('မှတ်ချက်','note',x.note);
 }else{
   fields+=(k==='expense'?select('ကဏ္ဍ','category',D.expenseGroups,x.title):f('ကဏ္ဍ','category',x.title,true))+n('ပမာဏ (ကျပ်)','price',x.amount,1)+textarea('မှတ်ချက်','note',x.note);
 }
 return head+'<form class="entry" data-form="correct"><div class="form-card">'+fields+'</div>'+(request?reason:'')+save(d,request?'ပြင်ခွင့်တောင်းမည်':'ပြင်ဆင်ချက် သိမ်းမည်',false)+'</form>';
}

function breakdown(s){
 const {kind,start,end,entry:x}=s.draft;
 const head=(label,sub)=>formHead(esc(label),sub,'return');
 if(kind==='movement'&&x){
   const p=byId(products,x.product);
   const ref=D.linked(x);
   const sale=ref&&byId(sales,ref),job=ref&&byId(jobs,ref);
   return head(x.quantity>0?'ပစ္စည်းအဝင်':'ပစ္စည်းအထွက်',dateLabel(x.date))+
    '<div class="form-card">'+info('ပစ္စည်း',x.title)+info('ပစ္စည်းအမှတ်',x.product)+
    info('အရေအတွက်',fmt(Math.abs(x.quantity))+' ခု')+info('မှတ်ချက်',x.note||'—')+'</div>'+
    (ref?'<p class="sub">မူရင်းဘောက်ချာတွင် ပြင်ဆင်ပါ။</p>':recordActions(kind,s.draft.index,s.draft.version))+
    (p?list([stockRow(p)]):'')+(sale?list([saleRow(sale)]):job?list([jobRow(job)]):'');
 }
 if(kind==='active')return head('လုပ်ဆောင်ဆဲ ပြင်ဆင်မှု',fmt(activeJobs().length)+' လုံး')+list(activeJobs().map(jobRow));
 if(kind==='low'||kind==='inventory'){
   const items=kind==='low'?lowItems():products.filter(p=>p.stock>0);
   return head(kind==='low'?'လက်ကျန်နည်းသော ပစ္စည်း':'လက်ရှိလက်ကျန်',fmt(items.length)+' မျိုး')+list(items.map(stockRow));
 }
 const inRange=date=>date>=start&&date<=end;
 const sold=sales.filter(v=>v.type!=='Buy-in'&&inRange(v.date));
 if(kind==='sales')return head('ယနေ့ အရောင်း',dateLabel(start))+list(sold.map(saleRow));
 if(role!=='manager')return settings();
 if(x)return head(ledgerNames[kind],dateLabel(x.date))+'<div class="form-card">'+info('အမျိုးအစား',x.title)+info('ငွေပမာဏ',money(x.amount))+info('မှတ်ချက်',x.note||'—')+'</div>'+recordActions(kind,s.draft.index,s.draft.version);
 const t=totals(start,end), outgoing=kind==='out';
 const delivered=jobs.filter(j=>j.status==='Delivered'&&inRange(j.delivered||j.date));
 const section=(name,amount,rows)=>'<div class="section"><h3>'+name+'</h3><strong>'+money(amount)+'</strong></div>'+list(rows);
 return head(outgoing?'ထွက်ငွေအသေးစိတ်':'ဝင်ငွေအသေးစိတ်',dateLabel(start)+(start===end?'':' – '+dateLabel(end)))+
   '<div class="report-card"><p>စုစုပေါင်း</p><strong>'+money(outgoing?t.expense:t.income)+'</strong></div>'+
   (outgoing?list(ledgerRows(start,end,'expense')):
     section('ရောင်းရငွေ',t.salesTotal,sold.map(saleRow))+section('ပြင်ဆင်ရငွေ',t.repairsTotal,delivered.map(jobRow))+
     section('အခြားဝင်ငွေ',t.other,ledgerRows(start,end,'income')));
}
const trail=[];
function drill(screen,options){
 const previous={...ui,scroll:root.querySelector('.page')?.scrollTop||0};
 go('primary',screen,{...options,drilling:true});
 trail.push(previous);
}
function returnPage(){
 const previous=trail.pop();
 if(!previous)return go('primary','home');
 Object.assign(ui,previous);
 render();
 root.querySelector('.page').scrollTop=previous.scroll;
}

function detail(s){
 const type=s.detailType;
 const item=byId(type==='repair'?jobs:type==='sale'?sales:products,s.id);
 if(!item)return formHead('စာရင်းမတွေ့ပါ','စာရင်းကို ပြန်စစ်ပါ','home');
 const repair=type==='repair',sale=type==='sale';
 let content='';
 if(repair||sale){
   const total=repair?item.charge:item.amount,cost=item.cost;
   content=info('ဖောက်သည်',item.customer||'ဆိုင်လာဝယ်သူ')+info('ဖုန်းနံပါတ်',item.phone||'—')+info('ရက်စွဲ',dateLabel(item.date))+info('စက်နံပါတ် / အမှတ်စဉ်',item.imei||'—')+
   (repair?info('ပြဿနာ',item.note)+info('အခြေအနေ',statusLabels[item.status])+(info('ဝန်ဆောင်ခ',money(item.labor))+(item.payment?info('ငွေပေးချေမှု',paymentLabels[item.payment]):'')):info('ငွေပေးချေမှု',paymentLabels[item.payment]))+
   (item.warranty?info('အာမခံ / မှတ်ချက်',item.warranty):'')+
   (repair&&item.parts?.length?info('သုံးခဲ့သည့် ပစ္စည်း',item.parts.map(p=>p.title+' × '+fmt(p.qty)).join('၊ ')):'')+
   (repair&&item.repairNote?info('လုပ်ဆောင်ခဲ့မှု',item.repairNote):'')+
   (repair&&item.delivered?info('ပြန်အပ်ရက်',dateLabel(item.delivered)):'')+
   (sale&&item.type==='Buy-in'?(role==='manager'?info('ဝယ်ယူတန်ဖိုး',money(total))+info('လဲလှယ်ကွာခြားငွေ',money(item.difference)):info('မှတ်တမ်း','ဝယ်ယူ / အလဲအထပ်')):
   info('စုစုပေါင်း',money(total))+(role==='manager'?info('အရင်း',money(cost))+info('အမြတ်',money(total-cost)):''))+
   (item.tradeOut?info('လဲလှယ်ပေးလိုက်သော ဖုန်း',item.tradeOut):'');
 }else{
   content=info('အမျိုးအစား',typeLabels[item.type])+info('အသေးစိတ်',item.note)+info('စက်နံပါတ် / အမှတ်စဉ်',item.imei||'—')+info('လက်ကျန်',fmt(item.stock)+' ခု')+info('ရောင်းဈေး',money(item.price))+
   (role==='manager'?info('အရင်းဈေး',money(item.cost))+info('ပြန်ဖြည့်ရန် သတ်မှတ်ပမာဏ',fmt(item.limit)+' ခု'):'');
 }
 const images=(repair||sale)?'<div class="form-card"><h3>'+I('pic')+'အထောက်အထား ဓာတ်ပုံ</h3>'+
 (item.photo?photoButton(item.photo,repair?'လက်ခံစဉ် ဓာတ်ပုံ':'အရောင်း အထောက်အထား'):'<p class="sub">ပုံမရှိပါ</p>')+
 (item.deliveryPhoto?photoButton(item.deliveryPhoto,'ပြန်အပ်စဉ် ဓာတ်ပုံ'):'')+'</div>':'';
 const canProgress=repair&&!['Delivered','Cancel'].includes(item.status);
 const repairActions=canProgress?'<div class="form-card voucher-buttons">'+navButton('repairWork','ပြင်ဆင်ခဲ့မှု ထည့်ရန်','tool','outline wide','data-id="'+item.id+'"')+select('အခြေအနေ ပြောင်းရန်','updateStatus',jobStatuses.filter(v=>v!=='Delivered'&&(role==='manager'||v!=='Cancel')).map(v=>[v,statusLabels[v]]),item.status)+
 navButton('deliveryForm','ဖုန်းပြန်အပ်မည်','check','primary wide','data-id="'+item.id+'"')+'</div>':'';
 const print=(repair||(sale&&item.type!=='Buy-in'))?'<button class="outline wide voucher-buttons" data-action="print">'+I('receipt')+'ဘောက်ချာ ပုံနှိပ် / ဖိုင်သိမ်း</button><button class="outline wide voucher-buttons" data-action="voucherImage">'+I('pic')+'ဘောက်ချာ ပုံသိမ်းမည်</button>':'';
 const intake=repair&&item.inspection?'<div class="form-card"><h3>'+I('check')+'ဖုန်းလက်ခံစဉ် စစ်ဆေးချက်</h3>'+inspectionItems.map((label,i)=>info(label,item.inspection[i])).join('')+'</div>':'';
 return formHead(esc(item.title),item.id,repair?'repairs':sale?'sales':'stock')+'<div class="entry">'+(repair?'<div class="repair-status">'+I('tool')+'<span>လက်ရှိ ပြင်ဆင်မှုအဆင့်</span>'+badge(item.status)+'</div>':'')+'<div class="form-card">'+content+'</div>'+recordActions(type,repair?jobs.indexOf(item):sale?sales.findIndex(v=>v.id===(item.trade||item.id)):products.indexOf(item))+repairActions+images+intake+print+(type==='stock'?'<h3>ပစ္စည်းအဝင် / အထွက်</h3>'+list(movementRows(item)):'')+'</div>';
}

function renderPage(s){
 if(s.screen==='billing'&&policy)return billingPage();
 if(role==='staff'&&['reports','expenseForm','stockForm','team','export'].includes(s.screen))return settings();
 switch(s.screen){
  case 'inbox':case 'message':case 'compose':return online()?inbox(s):settings();
  case 'correction':return role==='manager'||online()?correctionForm(s):settings();
  case 'breakdown':return breakdown(s);
  case 'sales':return salesView(s);
  case 'repairs':return repairView(s);
  case 'stock':return stockView(s);
  case 'reports':return reportView(s);
  case 'saleForm':return saleForm(s);
  case 'repairForm':return repairForm(s);
  case 'deliveryForm':return deliveryForm(s);
  case 'repairWork':return repairWork(s);
  case 'expenseForm':return expenseForm(s);
  case 'stockForm':return stockForm(s);
  case 'detail':return detail(s);
  case 'settings':return settings();
  case 'login':case 'pin':case 'team':case 'export':case 'audit':return accountScreen(s);
  case 'search':return formHead('စာရင်းရှာရန်','အမည်၊ စက်နံပါတ်၊ ဖုန်းမော်ဒယ်၊ ဘောက်ချာနံပါတ်၊ ရက်စွဲ','home')+search(s,'ဥပမာ အိုင်ဖုန်း၊ ပ-၁၀၄၈၊ ၂၀၂၆-၁၂-၁၄')+list(filteredRows(s));
  default:return home();
 }
}
function activeNav(s){
 if(s.screen==='detail')return {repair:'repairs',sale:'sales',stock:'stock'}[s.detailType];
 return {saleForm:'sales',repairForm:'repairs',repairWork:'repairs',deliveryForm:'repairs',stockForm:'stock',expenseForm:'reports',team:'settings',pin:'settings',export:'settings',login:'settings'}[s.screen]||s.screen;
}

const ui=appState.primary, root=document.getElementById('primary');
const localActor={id:'local-owner',role:'manager',name:'ဆိုင်ရှင်',shopName:'ဖုန်းဆိုင်'};
let state=D.empty(), account=null, session=null, bootInfo={}, opened=false, busy=false, syncing=false, pending=null, photoDraft=null;
let mode='', lastBack='home';
const awaiting=new Map();
const errorText={device_limit:'ဖုန်းအရေအတွက် ပြည့်နေပါသည်။',staff_limit:'ဝန်ထမ်းဦးရေ ပြည့်နေပါသည်။',suspended:'ဆိုင်ကို ပိတ်ထားပါသည်။ စီမံသူထံ ဆက်သွယ်ပါ။',
 linked:'ချိတ်ဆက်ထားသော စာရင်းများ ရှိပါသည်။ နောက်ဆုံးအဝင်အထွက် သို့မဟုတ် မူရင်းဘောက်ချာကို အရင်စစ်ပါ။',
 locked:'လုံခြုံရေးကုဒ်ဖြင့် အရင်ဝင်ပါ။', invalid:'ဖြည့်ထားသည့် အချက်အလက်ကို ပြန်စစ်ပါ။',
 operation:'ဆောင်ရွက်ချက် မပြီးမြောက်ပါ။ ပြန်ကြိုးစားပါ။', request:'ဆောင်ရွက်ချက် ပုံစံမမှန်ပါ။',
 credentials:'အကောင့် သို့မဟုတ် စကားဝှက် မမှန်ပါ။', unauthorized:'အကောင့် ပြန်ဝင်ပါ။',
 conflict:'အခြားဖုန်းမှ ပြင်ဆင်ထားပါသည်။ စာရင်းကို ပြန်ဖွင့်ပြီး စစ်ပါ။',
 closed:'ဤပြင်ဆင်မှုမှတ်တမ်းကို ပိတ်ထားပြီးပါပြီ။', stock:'ပစ္စည်း လက်ကျန် မလုံလောက်ပါ။',
 serial:'စက်နံပါတ်ရှိပြီးသား သို့မဟုတ် ဖုန်းလက်ကျန် ပမာဏမမှန်ပါ။', missing:'စာရင်းမတွေ့ပါ။',
 photo:'သတ်မှတ်ထားသော ဓာတ်ပုံ အရင်ပူးတွဲပါ။', forbidden:'ဤစာရင်းအတွက် ဆိုင်ရှင်ခွင့်ပြုချက် လိုပါသည်။',
 file:'ဖိုင်ကို ဖတ်ရန် သို့မဟုတ် သိမ်းရန် မရပါ။', retry:'ခဏစောင့်ပြီး ပြန်ကြိုးစားပါ။',
 login_id:'အီးမေးလ် လိပ်စာ သို့မဟုတ် ဖုန်းနံပါတ် မှန်ကန်စွာ ထည့်ပါ။', login_exists:'ဤအကောင့် ရှိပြီးသား ဖြစ်ပါသည်။',
 password:'စကားဝှက် စာလုံးရေ ၁၀ လုံးမှ ၁၂၈ လုံးအတွင်း ထည့်ပါ။',
 backup_size:'မိတ္တူဖိုင် ကြီးလွန်းပါသည်။ ဆာဗာ၏ ဒေတာဘေ့စ် မိတ္တူကို ထုတ်ယူပါ။',
 network:'ဆာဗာ မချိတ်ဆက်နိုင်ပါ။ အင်တာနက်နဲ့ ဆာဗာလိပ်စာကို ပြန်စစ်ပါ။',
 pin:'ကုဒ် မမှန်ပါ။ အကြိမ်များစွာ မှားထားလျှင် ခဏစောင့်ပြီး ပြန်စမ်းပါ။',
 mismatch:'ကုဒ် နှစ်ခု တူညီရပါမည်။'
};
const okNotes={sale:'အရောင်း / အလဲအထပ် စာရင်းသိမ်းပြီးပါပြီ။',repair:'ဖုန်းလက်ခံ မှတ်တမ်းတင်ပြီးပါပြီ။',delivery:'ဖုန်းပြန်အပ်ပြီး မှတ်တမ်းတင်ထားပါသည်။',
 request:'ခွင့်တောင်းထားသည်',decide:'ခွင့်တောင်းစာ ဆုံးဖြတ်ပြီး',announce:'အသိပေးစာ ပို့ပြီး',correct:'စာရင်းပြင်ဆင်ပြီးပါပြီ။',remove:'စာရင်းဖျက်ပြီးပါပြီ။',
 repairStatus:'အခြေအနေ ပြောင်းပြီးပါပြီ။',repairWork:'ပြင်ဆင်ခဲ့မှု မှတ်တမ်းသိမ်းပြီးပါပြီ။',cash:'ငွေစာရင်း သိမ်းပြီးပါပြီ။',
 stockNew:'ပစ္စည်းအသစ် မှတ်တမ်းတင်ပြီးပါပြီ။',stockMove:'ပစ္စည်းလက်ကျန် ပြင်ဆင်ပြီးပါပြီ။',stockPrice:'ဈေးနှုန်းနှင့် သတ်မှတ်ချက် ပြင်ဆင်ပြီးပါပြီ။'};
const error=code=>Object.assign(new Error(code),{code});
function uid(){
 if(crypto.randomUUID)return crypto.randomUUID();
 const bytes=crypto.getRandomValues(new Uint8Array(16));
 bytes[6]=(bytes[6]&15)|64;bytes[8]=(bytes[8]&63)|128;
 const h=Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('');
 return [h.slice(0,8),h.slice(8,12),h.slice(12,16),h.slice(16,20),h.slice(20)].join('-');
}
function native(operation,input={}){
 return new Promise((resolve,reject)=>{
   const id=uid();
   awaiting.set(id,{resolve,reject});
   try{ShopBridge.run(id,operation,JSON.stringify(input));}
   catch(e){awaiting.delete(id);reject(e);}
 });
}
window.shopReply=(id,json)=>{
 const result=awaiting.get(id);
 if(!result)return;
 awaiting.delete(id);
 const payload=JSON.parse(json);
 if(payload.ok)result.resolve(payload.value);
 else result.reject(error(payload.value));
};
function notice(message){
 ui.notice=message;
 render('primary',true);
 root.querySelector('.notice')?.scrollIntoView({block:'nearest'});
}
function showError(e){notice(errorText[e?.code]||errorText.operation);}
function receive(view){
 if(!view)return;
 state=view;
 ({jobs,sales,products,expenses,otherIncome,capital,movements}=state);
}
async function network(path,body,base=session?.base,token=session?.token){
 if(!base)throw error('network');
 if(base===SUPA&&session&&token&&token===session.token&&path!=='/api/refresh'){
  await renew(session);token=session.token;
 }
 let response;
 try{response=await native('network',{path,base,token,...(body===undefined?{}:{body})});}
 catch(e){if(e.code==='locked')throw e;throw error('network');}
 if(response.status>=400)throw error(response.body.error||'operation');
 return response.body;
}
function origin(value){
 let url;
 try{url=new URL(String(value).trim());}catch{throw error('network');}
 if(url.protocol!=='https:'||!url.hostname||url.username||url.password||url.search||url.hash)throw error('network');
 return url.href.replace(/\/+$/,'');
}
function launchLocal(value){
 mode='local';account=localActor;role='manager';receive(value||D.empty());opened=true;go('primary','home');
}
let policy=null,lastCheck=0,offline=false;
function allowedOffline(t,p){
 return !!t&&Date.now()>=t&&Date.now()-t<86400000&&p&&!p.gate&&(!p.until||D.date()<=p.until);
}
function applyPolicy(p){
 policy=p;
 if(!p)return;
 const c=p.config;
 const css=document.documentElement.style;
 css.setProperty('--shop',c.color);css.setProperty('--cta',c.button);
 css.setProperty('--curve',c.radius+'px');css.setProperty('--size',c.font+'px');
}
function remember(){
 if(!session||!policy||offline)return;
 lastCheck=Date.now();
 session.cached=policy.gate?null:{at:lastCheck,policy,state};
 native('storeSession',{session}).catch(()=>{});
}
function upgrade(){
 return policy?.config.latest>policy?.version?'<button class="primary wide" data-action="upgrade">ဗားရှင်းအသစ် တင်မည်</button><p id="download"></p>':'';
}
function billingPage(){
 const c=policy.config, d=ui.draft, status=policy.payment?.status;
 const header=policy.gate?'':formHead('သက်တမ်းတိုးရန်',account.shopName,'settings');
 return header+'<div class="form-card">'+info('အစီအစဉ်',policy.plan)+info('သက်တမ်း',policy.until||'အကန့်အသတ်မရှိ')+
 (status?info('တောင်းဆိုချက်',({approved:'အတည်ပြုပြီး',pending:'စောင့်ဆိုင်းဆဲ',rejected:'ငြင်းပယ်ထားသည်'})[status]):'')+'</div>'+
 (role!=='manager'?'<p>ဆိုင်ရှင်ထံ ဆက်သွယ်ပါ။</p>':status==='pending'?'':!c.wallets.length?'<p>ငွေလက်ခံအကောင့်အတွက် စီမံသူထံ ဆက်သွယ်ပါ။</p>':
 '<form class="entry" data-form="subscribe"><div class="form-card">'+select('သက်တမ်း','months',[1,3,12].map((n,i)=>[String(n),fmt(n)+' လ • '+money(c.prices[i])]),d.months||'1')+
 select('ငွေလွှဲရန်','wallet',c.wallets,d.wallet||c.wallets[0])+'</div>'+proof(d,'ငွေလွှဲပြီးကြောင်း ပုံထည့်ပါ')+save(d,'သက်တမ်းတိုးရန် တောင်းဆိုမည်')+'</form>');
}
function restricted(){
 const gate=policy.gate;
 return '<div class="page"><div class="entry"><h2>'+esc(policy.config.name)+'</h2><h3>'+({expired:'သက်တမ်းကုန်နေပါသည်',maintenance:'ခေတ္တ ပြုပြင်နေပါသည်',suspended:'ဆိုင်ပိတ်ထားပါသည်',update:'ဗားရှင်းအသစ် တင်ရန်လိုပါသည်'})[gate]+'</h3>'+
 (gate==='expired'?billingPage():'')+upgrade()+'<button class="outline wide" data-action="refresh">ပြန်စစ်မည်</button><button class="outline wide" data-action="signout">အကောင့်ထွက်မည်</button></div></div>';
}

function launchCloud(auth,result,ask=false){
 offline=!!result.cachedMode;applyPolicy(result.policy);mode='cloud';session=auth;account=result.user||auth.user;role=account.role;receive(result.state);opened=true;go('primary','home');
 remember();deviceToken='';if(online()&&!offline&&!policy?.gate){registerPush(ask);window.openShopMessage();}
}
async function resumeMode(){
 if(!bootInfo.managed&&bootInfo.mode==='local'&&bootInfo.local){launchLocal(await native('load'));return;}
 if(bootInfo.mode==='cloud'){
   const saved=await native('session');
   if(saved){
     try{
       await renew(saved);
       const result=await network('/api/state',undefined,saved.base,saved.token);
       launchCloud(saved,result);return;
     }catch(e){
       if(e.code==='network'&&allowedOffline(saved.cached?.at,saved.cached?.policy)){
        lastCheck=saved.cached.at;return launchCloud(saved,{...saved.cached,cachedMode:true});
       }
       if(e.code==='unauthorized')await native('signout');
       ui.draft={base:saved.base,login:saved.login};
       ui.screen='login';ui.notice=errorText[e.code]||errorText.network;render();return;
     }
   }
 }
 go('primary',bootInfo.managed?'login':'welcome');
}
async function start(){
 try{
   today=D.date();
   bootInfo=await native('boot');
   if(bootInfo.pin)go('primary','unlock');
   else await resumeMode();
 }catch(e){ui.screen='welcome';showError(e);}
}
async function refresh(manual=false){
 if(mode!=='cloud'||!opened||syncing||busy)return;
 syncing=true;
 const active=session;
 try{
   const result=await network('/api/state?version='+state.version+(online()?'&sync='+state.sync:''));
   if(active!==session||busy)return;
   const wasLocked=!!policy?.gate;
   const changed=offline||JSON.stringify(policy)!==JSON.stringify(result.policy||null);
   offline=false;
   if(result.policy)applyPolicy(result.policy);
   if(changed&&result.state)receive(result.state);
   if(wasLocked&&!policy?.gate){go('primary','home');registerPush(true);}else if(changed)render('primary',true);
   if(result.policy&&(changed||Date.now()-lastCheck>300000))remember();
   today=D.date();
   if(!result.unchanged&&result.state.version>=state.version){
     receive(result.state);remember();
     if(['home','sales','repairs','stock','reports','detail','search','inbox','message'].includes(ui.screen)&&!root.querySelector('input:focus,select:focus,textarea:focus'))
       render('primary',true);
   }
   if(manual)notice('နောက်ဆုံးစာရင်းကို ရယူထားပါသည်။');
 }catch(e){
   if(active!==session)return;
   if(policy&&e.code==='network'){
    if(!allowedOffline(lastCheck,policy)&&!policy.gate){
     opened=false;mode='';session=null;policy=null;receive(D.empty());return go('primary','login',{notice:errorText.network});
    }
    if(!offline){offline=true;render();}
   }
   if(e.code==='unauthorized'){
     const old=session;
     await native('signout').catch(()=>{});
     opened=false;session=null;mode='';receive(D.empty());ui.screen='login';ui.draft={base:old?.base,login:old?.login};showError(e);
   }else if(manual)showError(e);
 }finally{syncing=false;}
}
setInterval(()=>{if(document.visibilityState==='visible')refresh();},12000);
setInterval(()=>{if(document.visibilityState==='visible'&&online()&&!busy)registerPush();},900000);
document.addEventListener('visibilitychange',()=>{
 if(document.visibilityState==='visible'){today=D.date();refresh();}
 else root.querySelectorAll('.eye-toggle[aria-pressed="true"]').forEach(button=>{
  button.previousElementSibling.type='password';
  button.setAttribute('aria-pressed','false');
  button.setAttribute('aria-label','ပြမည်');
 });
});

const gates=['opening','welcome','unlock','localSetup'];
function gateView(s){
 if(bootInfo.managed&&s.screen==='welcome')return navButton('login','ဆိုင်အကောင့်ဝင်မည်','cloud','primary wide');
 if(s.screen==='opening')return '<p class="sub">စာရင်းဖွင့်နေပါသည်…</p>';
 if(s.screen==='unlock')return '<h2>လုံခြုံရေးကုဒ်</h2><form data-form="unlock" class="entry">'+fld('ကုဒ်','pin','','password','inputmode="numeric" required','ဂဏန်း ၆–၁၀ လုံး')+save({},'ဝင်မည်',false)+'</form>';
 if(s.screen==='localSetup')return '<h2>ဤဖုန်းပေါ် ဆိုင်စာရင်း စတင်ရန်</h2><p class="sub">ဤဖုန်းထဲမှာ စာရင်းသိမ်းနိုင်ပါတယ်။ ဖုန်းပြောင်းမယ်ဆိုရင် မိတ္တူဖိုင် ထုတ်ထားပါ။</p>'+
  '<form data-form="localSetup" class="entry">'+(bootInfo.pin?fld('လက်ရှိ ကုဒ်','old','','password','inputmode="numeric" required'):'')+
  fld('ကုဒ်အသစ်','pin','','password','inputmode="numeric" required','ဂဏန်း ၆–၁၀ လုံး')+
  fld('ကုဒ်အသစ် ထပ်ထည့်ပါ','again','','password','inputmode="numeric" required')+save({},'ဆိုင်စာရင်း စတင်မည်',false)+'</form>'+navButton('welcome','နောက်သို့','back','outline');
 return '<h2>ဆိုင်စာရင်း စတင်ရန်</h2><p class="sub">ရှိပြီးသား ဆိုင်အကောင့်ဖြင့် ဝင်ပါ၊ သို့မဟုတ် ဤဖုန်းပေါ်မှာ စာရင်းအသစ် စတင်ပါ။</p>'+
 (bootInfo.local?'<button class="primary wide" data-action="openLocal">'+I('phone')+'ဤဖုန်းရှိ ဆိုင်စာရင်း ဖွင့်မည်</button>':navButton('localSetup','ဤဖုန်းပေါ် စာရင်းအသစ်','phone','primary wide'))+
 navButton('login','ဆိုင်အကောင့်ဖြင့် ဝင်မည်','cloud','outline wide');
}
function settings(){
 return title('အကောင့်နှင့် ဆက်တင်',esc(account?.shopName||'ဖုန်းဆိုင်'))+
 '<div class="form-card"><h3>'+I('user')+esc(account?.name||'ဆိုင်ရှင်')+'</h3><p class="sub">'+(role==='manager'?'ဆိုင်ရှင်':'ဝန်ထမ်း')+' · '+(mode==='cloud'?'ချိတ်ဆက်ထားသော ဆိုင်စာရင်း':'ဤဖုန်းပေါ်မှ စာရင်း')+'</p></div>'+
 '<div class="section"><h3>ဆိုင်စာရင်းနှင့် လုံခြုံရေး</h3></div>'+
 list([...(policy?[row('receipt','သက်တမ်းတိုးရန်',policy.plan+' · '+(policy.until||'အကန့်အသတ်မရှိ'),'','data-go="billing"')]:[]),...(online()?[row('receipt','အသိပေးစာများ','စာဖတ်ရန်၊ ခွင့်တောင်းစာကြည့်ရန်','','data-go="inbox"'),row('cloud','ဖုန်းအသိပေးချက် ချိတ်မည်','ဤဖုန်းတွင် အသိပေးစာ လက်ခံရန်','','data-action="registerPush"')]:[]),row('lock','လုံခြုံရေးကုဒ်','ဖုန်းပေါ် အက်ပ်ဖွင့်ခွင့်','','data-go="pin"'),
 ...(role==='manager'?[row('box','စာရင်းမိတ္တူ','သိမ်းမည် / ပြန်ယူမည်','','data-go="export"'),row('receipt','လုပ်ဆောင်မှု မှတ်တမ်း','ဘယ်သူ၊ ဘယ်အချိန် စာရင်းပြောင်းခဲ့သည်','','data-go="audit"')]:[]),
 ...(role==='manager'&&mode==='cloud'?[row('user','ဝန်ထမ်းများ','အကောင့်ဖွင့်၊ ပိတ်၊ စကားဝှက်ပြောင်း','','data-go="team"')]:[])])+
 '<div class="button-stack" style="margin-top:12px">'+
 (mode==='cloud'?'<button class="outline wide" data-action="refresh">'+I('cloud')+'ဆိုင်စာရင်း ပြန်ယူမည်</button><button class="outline wide" data-action="signout">'+I('back')+'အကောင့်မှ ထွက်မည်</button>':
 navButton('login','အွန်လိုင်း ဆိုင်အကောင့် ဝင်မည်','cloud','outline wide'))+
 (bootInfo.pin?'<button class="outline wide" data-action="lock">'+I('lock')+'ယခု ပိတ်မည်</button>':'')+'</div>';
}
const fmtTime=value=>D.mm(new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Yangon',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date(value)));
function accountScreen(s){
 const d=s.draft;
 if(s.screen==='login')return formHead('ဆိုင်အကောင့် ဝင်ရန်','ဆိုင်ရှင် သို့မဟုတ် ဝန်ထမ်းအကောင့်ဖြင့် ဝင်ပါ',opened?'settings':'welcome')+
 '<form class="entry" data-form="login"><div class="form-card">'+
 fld('အီးမေးလ် / ဖုန်းနံပါတ်','login',d.login,'text','required autocapitalize="off" autocomplete="username"')+
 fld('စကားဝှက်','password','','password','required autocomplete="current-password"')+'</div>'+save({},'အကောင့်ဝင်မည်',false)+'</form>';
 if(s.screen==='pin')return formHead('လုံခြုံရေးကုဒ်','ဖုန်းပေါ် အက်ပ်ဝင်ခွင့်ကို ကာကွယ်ရန်','settings')+
 '<form class="entry" data-form="pin"><div class="form-card">'+
 (bootInfo.pin?fld('လက်ရှိကုဒ်','old','','password','inputmode="numeric" required'):'')+
 fld('ကုဒ်အသစ်','pin','','password','inputmode="numeric" required','ဂဏန်း ၆–၁၀ လုံး')+
 fld('ကုဒ်အသစ် ထပ်ထည့်ပါ','again','','password','inputmode="numeric" required')+'</div>'+save({},'ကုဒ်သိမ်းမည်',false)+'</form>';
 if(s.screen==='team'){
   const staffRows=(s.staff||[]).map(user=>row('user',user.name,user.login,user.enabled?'<span class="badge">အသုံးပြုနိုင်</span>':'<span class="badge warn">ပိတ်ထား</span>',
     'data-staff-id="'+esc(user.id)+'"'));
   const person=s.staff?.find(u=>u.id===d.staffId);
   const edit=person?'<div class="form-card"><h3>'+esc(person.name)+'</h3><button class="outline wide" data-action="staffToggle">'+(person.enabled?'အကောင့်ပိတ်မည်':'အကောင့်ပြန်ဖွင့်မည်')+'</button>'+
    (person.legacy?'<p class="sub">မျှသုံးအကောင့်၏ စကားဝှက်ကို ဤနေရာမှ ပြောင်းမရပါ။</p>':'<form data-form="staffReset" class="entry">'+fld('စကားဝှက်အသစ်','password','','password','minlength="10" maxlength="128" required')+save({},'စကားဝှက်ပြောင်းမည်',false)+'</form>')+'</div>':'';
   return formHead('ဝန်ထမ်း အကောင့်များ','ဆိုင်စာရင်း သုံးနိုင်သော ဝန်ထမ်းများ','settings')+
   list(staffRows)+edit+'<div class="section"><h3>ဝန်ထမ်းအသစ်</h3></div>'+
   '<form data-form="staff" class="entry"><div class="form-card">'+fld('ဝန်ထမ်းအမည်','name',d.name,'text','required')+
   fld('အီးမေးလ် / ဖုန်းနံပါတ်','login',d.login,'text','required')+
   fld('စကားဝှက်','password','','password','minlength="10" maxlength="128" required')+'</div>'+save({},'အကောင့် ဖွင့်မည်',false)+'</form>';
 }
 if(s.screen==='audit')return formHead('လုပ်ဆောင်မှု မှတ်တမ်း','နောက်ဆုံး ပြောင်းလဲမှု ၁၀၀ ခု','settings')+
 list(state.audit.slice(0,100).map(x=>row('receipt',okNotes[x.type]||'မှတ်တမ်း',x.target+' · '+dateLabel(D.date(new Date(x.at)))+' '+fmtTime(x.at)+' · '+(x.by==='local-owner'?'ဆိုင်ရှင်':x.by===account?.id?'မိမိ':x.byName||'ဝန်ထမ်း'))));
 return formHead('စာရင်းမိတ္တူ','ဒေတာနှင့် အထောက်အထား ဓာတ်ပုံများ','settings')+
 '<div class="button-stack"><button class="outline wide" data-action="backup">'+I('box')+'စာရင်းအပြည့် မိတ္တူထုတ်မည်</button>'+
 '<button class="outline wide" data-action="csv">'+I('receipt')+'အရောင်းစာရင်း ဇယားဖိုင်ထုတ်မည်</button>'+
 (mode==='local'?'<button class="outline wide" data-action="restore">'+I('swap')+'မိတ္တူဖိုင်မှ ပြန်ယူမည်</button>':'')+'</div>';
}
function photoButton(id,text){
 return '<div data-photo-view><button class="outline wide" data-photo-id="'+esc(id)+'">'+I('pic')+text+'</button></div>';
}
function render(key='primary',keepScroll=false){
 const scroll=keepScroll?root.querySelector('.page')?.scrollTop||0:0;
 const noticeHtml=(ui.notice?'<div class="notice" role="status">'+esc(ui.notice)+'</div>':'')+(pending?'<button class="outline wide" data-action="retryPending">မပြီးသေးသော စာရင်း ပြန်တင်မည်</button>':'');
 if(!opened){
   root.innerHTML='<div class="page"><div class="setup"><h1 class="setup-brand"><img src="fast-fix-brand.png" alt="FAST FIX"></h1>'+noticeHtml+
   (ui.screen==='login'?accountScreen(ui):gateView(ui))+'</div></div>';
 }else{
   const active=activeNav(ui), items=[['home','home','ပင်မ'],['sales','bag','အရောင်း'],['repairs','tool','ပြင်ဆင်'],['stock','box','လက်ကျန်'],role==='manager'?['reports','chart','စာရင်းချုပ်']:['settings','grid','ဆက်တင်']];
   root.innerHTML='<div class="shell-head"><button class="mini-brand" data-go="home" aria-label="ပင်မစာမျက်နှာ"><img src="fast-fix-brand.png" alt="FAST FIX"></button><div class="head-actions">'+
    (online()?'<button class="icon-btn" data-go="inbox" aria-label="အသိပေးစာ">🔔'+fmt(messages().filter(x=>x.unread).length)+'</button>':'')+
    '<button class="icon-btn" data-go="search" aria-label="ရှာဖွေရန်">'+I('search')+'</button><button class="icon-btn avatar" data-go="settings" aria-label="အကောင့်နှင့် ဆက်တင်">'+(role==='manager'?'ရှင်':'ဝန်')+'</button></div></div>'+
    '<div class="page">'+noticeHtml+renderPage(ui)+'</div><nav class="bottom" aria-label="အဓိက ကဏ္ဍများ">'+
    items.map(([screen,icon,label])=>'<button class="nav-item '+(active===screen?'active':'')+'" data-go="'+screen+'" '+(active===screen?'aria-current="page"':'')+'><span class="nav-icon">'+I(icon)+'</span>'+label+'</button>').join('')+'</nav>';
 }
 if(opened&&policy){
  if(policy.gate)root.innerHTML=restricted().replace('<div class="entry">','<div class="entry">'+noticeHtml);
  else{
   const c=policy.config;
   const brand=root.querySelector('.mini-brand');
   if(brand&&(c.logo||c.name!=='FAST FIX'))brand.innerHTML=(c.logo?'<img style="max-width:46px" src="'+esc(c.logo)+'">':'')+esc(c.name);
   const page=root.querySelector('.page');
   page.insertAdjacentHTML('afterbegin',(offline?'<div class="notice">အင်တာနက်ပြတ်နေသည်။ စာရင်းကြည့်ရန်သာ</div>':'')+(ui.screen==='home'?upgrade()+(c.banner?'<div class="notice">'+esc(c.banner)+'</div>':''):''));
  }
 }
 root.querySelector('.page').scrollTop=scroll;
 root.setAttribute('aria-busy',String(busy));
 drawIcons(root);
}
function go(key,screen,options={}){
 if(!options.drilling)trail.length=0;
 if(role==='staff'&&['reports','expenseForm','stockForm','team','export','audit'].includes(screen))screen='settings';
 if(!opened&&!gates.includes(screen)&&screen!=='login')screen='welcome';
 if(opened&&gates.includes(screen))screen='settings';
 if(options.preserve!==true){ui.draft={};ui.query='';ui.tab=options.tab||'all';}
 if(ui.screen!==screen)lastBack=ui.screen;
 ui.screen=screen;if(screen==='breakdown'||screen==='correction')ui.draft=options.draft;ui.notice=options.notice||'';ui.id=options.id;ui.detailType=options.detailType;
 ui.revision=undefined;
 if(screen==='saleForm'){
   const kind=options.kind==='Buy-in'&&role!=='manager'?'Phone':options.kind||'Phone';
   const p=products.find(x=>x.type===kind&&x.stock>0);
   ui.kindSelection=true;
   ui.draft={kind,product:p?.id||'',price:p?.price??'',qty:1,payment:'Cash'};
 }
 if(screen==='repairForm')ui.draft={step:1,date:today};
 if(screen==='deliveryForm'||screen==='repairWork'){
   const job=byId(jobs,ui.id);
   ui.revision=job?.revision;
   ui.draft={price:job?.charge??'',labor:job?.labor??'',repairNote:job?.repairNote??'',payment:'Cash'};
 }
 if(screen==='detail'&&ui.detailType==='repair')ui.revision=byId(jobs,ui.id)?.revision;
 if(screen==='stockForm'){
   const product=products[0];
   ui.draft={kind:product?'movement':'new',type:'Phone',product:product?.id||'',date:today,
     direction:'in',condition:'အသစ်',note:D.partGroups[0],limit:2};
   ui.revision=product?.revision;
 }
 if(screen==='expenseForm')ui.draft={kind:'expense',category:D.expenseGroups[0],date:today};
 if(screen==='team'||screen==='compose'){
   ui.staff=[];
   network('/api/staff').then(result=>{if(ui.screen!==screen)return;ui.staff=result.staff;render();})
     .catch(e=>{if(ui.screen===screen)showError(e);});
 }
 render();
}
window.shopBack=()=>{
 if(busy)return true;
 if(!opened){if(ui.screen==='welcome'||ui.screen==='unlock')return false;go('primary','welcome');return true;}
 if(trail.length){returnPage();return true;}
 if(ui.screen==='home')return false;
 if(ui.screen==='repairForm'&&ui.draft.step>1){ui.draft.step--;render();return true;}
 const target={message:'inbox',compose:'inbox',repairs:'home',sales:'home',reports:'home',stock:'home',search:'home',settings:'home',pin:'settings',audit:'settings',team:'settings',export:'settings',
   login:'settings',repairForm:'repairs',deliveryForm:'repairs',repairWork:'repairs',stockForm:'stock',saleForm:'sales',expenseForm:'reports',
   detail:activeNav(ui)}[ui.screen]||'home';
 go('primary',target,{id:lastBack==='detail'?ui.id:undefined});return true;
};
async function change(type,data){
 if(offline||policy?.gate)throw error('network');
 today=D.date();
 if(mode==='local'){
   const photos={};
   const result=D.apply(state,type,data,account,new Date(),uri=>{const key=uid();photos[key]=uri;return key;});
   await native('save',{state:result.state,photos});
   receive(result.state);return result;
 }
 if(mode!=='cloud')throw error('locked');
 const signature=JSON.stringify([type,data]);
 if(pending&&pending.signature!==signature)throw error('retry');
 const key=pending?.key||uid();
 try{
   const result=await network('/api/change',{type,data,key});
   pending=null;receive(result.state);remember();return result;
 }catch(e){
   if(e.code==='network')pending={signature,key,type,data};
   else pending=null;
   throw e;
 }
}
async function run(task,button){
 if(busy)return;
 busy=true;root.setAttribute('aria-busy','true');
 const restore=loadingButton(button);
 try{await task();}
 catch(e){
   if(e.code==='conflict'&&mode==='cloud'){
     try{const result=await network('/api/state');receive(result.state);}catch{}
   }
   showError(e);
 }finally{restore();busy=false;root.setAttribute('aria-busy','false');}
}
function finish(type,result,record){
 if(['read','announce','decide','request'].includes(type))return go('primary','inbox',{notice:okNotes[type]});
 if(type==='correct'||type==='remove'){
   const dest={stock:'stock',movement:'stock',repair:'repairs',sale:'sales'}[record]||'reports';
   const report=trail.find(x=>x.screen==='reports');
   go('primary',dest,{notice:okNotes[type]});
   if(report&&dest==='reports'){ui.draft=report.draft;ui.tab=report.tab;render();}
   return;
 }
 const opts={notice:okNotes[type]};
 if(type==='cash')return go('primary','reports',opts);
 const detailType=type==='sale'?'sale':type.startsWith('stock')?'stock':'repair';
 if(!byId(detailType==='sale'?sales:detailType==='stock'?products:jobs,result.target))
    return go('primary',detailType==='sale'?'sales':'repairs',opts);
 go('primary','detail',{...opts,id:result.target,detailType});
}
function setPinInputs(data){
 const pin=D.latin(data.pin), old=D.latin(data.old);
 if(pin!==D.latin(data.again))throw error('mismatch');
 if(!/^\d{6,10}$/.test(pin))throw error('pin');
 return {pin,old};
}
async function submit(form){
 const type=form.dataset.form;
 if(type==='subscribe'){
  const values=Object.fromEntries(new FormData(form));
  await network('/api/renew',{months:Number(values.months),wallet:values.wallet,photo:ui.draft.photo,revision:policy.revision});
  policy.payment={status:'pending'};ui.draft={};return render();
 }
 if(type==='announce'){
  const data={...Object.fromEntries(new FormData(form)),photo:ui.draft.photo};
  return finish(type,await change(type,data));
 }
 if(type==='correct'||type==='remove'){
   const {record,version,index,item}=ui.draft;
   if(role==='staff')return finish('request',await change('request',{...Object.fromEntries(new FormData(form)),operation:type,record,version,recordId:item.id}));
   const result=await change(type,{...Object.fromEntries(new FormData(form)),record,version,index,recordId:item.id});
   return finish(type,result,record);
 }
 const data={...ui.draft,...Object.fromEntries(new FormData(form))};
 if(type==='unlock'){
   const valid=await native('unlock',{pin:D.latin(data.pin)});
   if(!valid)throw error('pin');
   bootInfo=await native('boot');
   return resumeMode();
 }
 if(bootInfo.managed&&type==='localSetup')throw error('forbidden');
 if(type==='localSetup'){
   await native('setPin',{...setPinInputs(data),create:true});
   bootInfo=await native('boot');
   return launchLocal(await native('load'));
 }
 if(type==='login'){
   const base=SUPA,login=data.login.trim();
   const result=await network('/api/login',{login,password:data.password},base,'');
   const auth={base,login,token:result.token,refresh:result.refresh,expires:result.expires,user:result.user};
   await native('storeSession',{session:auth});
   bootInfo=await native('boot');
   return launchCloud(auth,result,true);
 }
 if(type==='pin'){
   await native('setPin',setPinInputs(data));
   bootInfo=await native('boot');return go('primary','settings',{notice:'လုံခြုံရေးကုဒ် သိမ်းပြီးပါပြီ။'});
 }
 if(type==='staff'||type==='staffReset'){
   const command=type==='staff'?{create:true,name:data.name,login:data.login,password:data.password}:
       {reset:true,id:ui.draft.staffId,password:data.password};
   const result=await network('/api/staff',command);
   ui.staff=result.staff;ui.draft={};return notice('ဝန်ထမ်းအကောင့် သိမ်းပြီးပါပြီ။');
 }
 if(type==='repair'&&(!data.customer||!data.phone||!data.model)){
   ui.draft.step=1;throw error('invalid');
 }
 const commandType=type==='expense'?'cash':type==='stock'?({new:'stockNew',price:'stockPrice',movement:'stockMove'}[data.kind]):type;
 const result=await change(commandType,{...data,revision:ui.revision,id:ui.id});
 finish(commandType,result);
}
async function loadPhoto(button){
 const id=button.dataset.photoId;
 const source=mode==='cloud'?(await network('/api/photo/'+id)).photo:await native('photo',{id});
 if(!source||!/^data:image\/jpeg;base64,/.test(source))throw error('missing');
 const image=document.createElement('img');
 image.className='review-photo';image.alt='အထောက်အထား ဓာတ်ပုံ';image.src=source;
 button.replaceWith(image);
}
function voucherRows(){
 const repair=ui.detailType==='repair';
 const item=byId(repair?jobs:sales,ui.id);
 if(!item)throw error('missing');
 return {item, entries:[['ဘောက်ချာနံပါတ်',item.id],['ရက်စွဲ',dateLabel(item.delivered||item.date)],
  ['ဖောက်သည်',item.customer||'ဆိုင်လာဝယ်သူ'],['ဖုန်း / ပစ္စည်း',item.title],
  ['စက်နံပါတ်',item.imei||'—'],['စုစုပေါင်း',money(repair?item.charge:item.amount)],
  ['ငွေပေးချေမှု',paymentLabels[item.payment]||'—'],['အာမခံ / မှတ်ချက်',item.warranty||item.note||'—']]};
}
function voucherText(g,x,y,w,text,lineHeight){
 const parts=text.match(/.{1,180}/gu)||[''];
 for(const part of parts){
   let row='';
   const graphemes=Intl.Segmenter?Array.from(new Intl.Segmenter('my',{granularity:'grapheme'}).segment(part),p=>p.segment):Array.from(part);
   for(const token of graphemes){
     if(g.measureText(row+token).width>w&&row){g.fillText(row,x,y);y+=lineHeight;row='';}
     row+=token;
   }
   g.fillText(row,x,y);y+=lineHeight;
 }
 return y;
}
async function print(image){
 const {item,entries}=voucherRows();
 if(image){
   const canvas=document.createElement('canvas');canvas.width=960;canvas.height=1800;
   const g=canvas.getContext('2d');
   g.fillStyle='#fff';g.fillRect(0,0,960,1800);
   g.fillStyle='#392457';g.fillRect(0,0,960,152);
   g.fillStyle='#fff';g.font='700 49px "Noto Sans Myanmar", sans-serif';g.fillText(account?.shopName||'ဖုန်းဆိုင်',56,103);
   g.fillStyle='#281b41';g.font='700 31px "Noto Sans Myanmar", sans-serif';g.fillText('ဖောက်သည်ဘောက်ချာ',56,222);
   let y=269;
   for(const [label,value] of entries){
     g.font='700 22px "Noto Sans Myanmar", sans-serif';g.fillStyle='#655879';g.fillText(label,56,y);
     g.font='400 27px "Noto Sans Myanmar", sans-serif';g.fillStyle='#281b41';y=voucherText(g,56,y+44,842,String(value),48)+21;
   }
   const crop=document.createElement('canvas');crop.width=canvas.width;crop.height=Math.min(canvas.height,y+36);crop.getContext('2d').drawImage(canvas,0,0);
   const content=crop.toDataURL('image/png').split(',')[1];
   return native('export',{format:'png',name:'phone-shop-voucher-'+D.latin(item.id).replace(/[^0-9]/g,'')+'.png',content});
 }
 document.querySelector('.print-sheet')?.remove();
 const sheet=document.createElement('section');sheet.className='print-sheet';
 sheet.innerHTML='<h1>'+esc(account?.shopName||'ဖုန်းဆိုင်')+'</h1><h2>ဖောက်သည်ဘောက်ချာ</h2>'+entries.map(([label,value])=>info(label,value)).join('');
 document.body.append(sheet);
 return native('print');
}
function csvContents(){
 const cell=value=>{let text=String(value??'');if(/^[=+@\-\t\r]/.test(text))text="'"+text;return '"'+text.replaceAll('"','""')+'"';};
 return '\uFEFF'+[['ဘောက်ချာ','ရက်စွဲ','ပစ္စည်း','ငွေပေးချေမှု','ပမာဏ (ကျပ်)'],
  ...sales.filter(s=>s.type!=='Buy-in').map(s=>[s.id,s.date,s.title,paymentLabels[s.payment],s.amount])]
  .map(line=>line.map(cell).join(',')).join('\r\n');
}
function isBackup(value){
 if(value?.format!=='phone-shop-v1'||!D.backupOkay(value.state)||!value.photos||typeof value.photos!=='object'||Array.isArray(value.photos))return false;
 const photoOkay=Object.entries(value.photos).every(([id,uri])=>/^[a-z0-9-]{10,80}$/.test(id)&&typeof uri==='string'&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(uri)&&uri.length<=420000);
 return photoOkay&&[...value.state.jobs,...value.state.sales].every(r=>[r.photo,r.deliveryPhoto].every(ref=>!ref||Object.prototype.hasOwnProperty.call(value.photos,ref)));
}
async function handleAction(action){
 if(action==='upgrade'){
  const job=await native('update',{url:policy.config.apk});
  for(let n=0;n<600;n++){
   await new Promise(r=>setTimeout(r,700));
   const value=await native('progress',{job});
   const el=root.querySelector('#download');
   if(el)el.textContent=fmt(value)+'%';
   if(value===100)return;
  }
  throw error('network');
 }
 if(action==='registerPush'){deviceToken='';await registerPush(true);if(deviceToken)notice('ဖုန်းချိတ်ပြီးပါပြီ။ Android ဆက်တင်တွင် အသိပေးချက် ခွင့်ပြုထားပါ။');return;}
 if(bootInfo.managed&&action==='openLocal')throw error('forbidden');
 if(action==='openLocal'){await native('setMode',{mode:'local'});bootInfo=await native('boot');return launchLocal(await native('load'));}
 if(action==='refresh'){busy=false;return refresh(true);}
 if(action==='lock'){
   await native('lock');opened=false;session=null;mode='';receive(D.empty());pending=null;photoDraft=null;return go('primary','unlock');
 }
 if(action==='signout'){
   if(!offline)await network('/api/logout',online()?{token:deviceToken}:{}).catch(e=>{if(e.code!=='unauthorized')throw e;});
   await native('signout');offline=false;policy=null;opened=false;session=null;mode='';receive(D.empty());pending=null;bootInfo=await native('boot');return go('primary','welcome');
 }
 if(action==='retryPending'&&pending){const {type,data}=pending;return finish(type,await change(type,data),data.record);}
 if(action==='staffToggle'){
   const person=ui.staff.find(u=>u.id===ui.draft.staffId);
   if(!person)return;
   if(!confirm(person.enabled?'ဤဝန်ထမ်း၏ အသုံးပြုခွင့် ပိတ်မလား။':'ဤဝန်ထမ်း၏ အသုံးပြုခွင့် ပြန်ဖွင့်မလား။'))return;
   const result=await network('/api/staff',{id:person.id,enabled:!person.enabled});
   ui.staff=result.staff;return notice('ဝန်ထမ်းအကောင့် ပြင်ဆင်ပြီးပါပြီ။');
 }
 if(action==='print'||action==='voucherImage')return print(action==='voucherImage');
 if(role!=='manager')throw error('forbidden');
 if(action==='csv')return native('export',{format:'csv',name:'phone-shop-sales-'+today+'.csv',content:csvContents()});
 if(action==='backup'){
   const backup=mode==='cloud'?await network('/api/backup'):await native('backup');
   backup.state??=D.empty();
   return native('export',{format:'json',name:'phone-shop-backup-'+today+'.json',content:JSON.stringify(backup)});
 }
 if(action==='restore'&&mode==='local'){
   const result=await native('import');
   if(result===null)return;
   let backup;
   try{backup=JSON.parse(result);}catch{throw error('file');}
   if(!isBackup(backup))throw error('file');
   if(!confirm('ဤဖုန်းရှိ လက်ရှိစာရင်းကို မိတ္တူဖိုင်ထဲက စာရင်းဖြင့် အစားထိုးမလား။'))return;
   await native('save',{state:backup.state,photos:backup.photos,restore:true});
   receive(backup.state);
   return notice('မိတ္တူဖိုင်မှ စာရင်း ပြန်ယူပြီးပါပြီ။');
 }
}
function step(next){
 const current=ui.draft.step||1;
 if(next>current&&current===1&&!root.querySelector('.repair-entry').reportValidity())return;
 ui.draft.step=next;ui.notice='';render();
}
function compress(file){
 return new Promise((resolve,reject)=>{
   if((file.type&&!file.type.startsWith('image/'))||file.size>40*1024*1024)return reject(error('photo'));
   const url=URL.createObjectURL(file),image=new Image();
   image.onerror=()=>{URL.revokeObjectURL(url);reject(error('photo'));};
   image.onload=()=>{
     URL.revokeObjectURL(url);
     const canvas=document.createElement('canvas'),g=canvas.getContext('2d');
     let side=1280;
     while(side>=500){
       const scale=Math.min(1,side/Math.max(image.width,image.height));
       canvas.width=Math.max(1,Math.round(image.width*scale));canvas.height=Math.max(1,Math.round(image.height*scale));
       g.fillStyle='#fff';g.fillRect(0,0,canvas.width,canvas.height);g.drawImage(image,0,0,canvas.width,canvas.height);
       const jpeg=canvas.toDataURL('image/jpeg',.76);
       if(jpeg.startsWith('data:image/jpeg;base64,')&&jpeg.length<=420000)return resolve(jpeg);
       side=Math.floor(side*.75);
     }
     reject(error('photo'));
   };
   image.src=url;
 });
}
document.addEventListener('click',event=>{
 const button=event.target.closest('button');
 if(!button||busy)return;
 if(button.classList.contains('eye-toggle'))return toggleSecret(button);
 const d=button.dataset;
 if(d.go==='return'||(trail.length&&button.closest('.form-head')&&ui.screen==='detail'))return returnPage();
 if(d.message)return run(()=>readMessage(d.message),button);
 if(d.decide)return run(async()=>{
   const accept=d.decide==='yes';
   if(!confirm(accept?'ဤတောင်းဆိုချက်ကို အတည်ပြုပြီး စာရင်းပြောင်းမလား။':'ဤတောင်းဆိုချက်ကို ငြင်းပယ်မလား။'))return;
   finish('decide',await change('decide',{message:ui.id,accept}));
 },button);
 if((d.edit||d.remove)&&(role==='manager'||online())){
   const record=d.edit||d.remove,index=Number(d.index),version=Number(d.version);
   const item=({sale:sales,repair:jobs,stock:products,expense:expenses,income:otherIncome,capital,movement:movements})[record]?.[index];
   if(!item||state.version!==version)return notice(errorText.conflict);
   return drill('correction',{draft:{item:{...item},version,index,record,operation:d.edit?'correct':'remove'}});
 }
 if(d.record){
   const entry=({movement:movements,expense:expenses,income:otherIncome,capital})[d.record]?.[Number(d.index)];
   if(entry)return drill('breakdown',{draft:{kind:d.record,entry:{...entry},index:Number(d.index),version:state.version}});
   return;
 }
 if(d.show){
   const report=ui.screen==='reports';
   const start=report&&ui.tab==='month'?today.slice(0,7)+'-01':report&&ui.tab==='custom'?ui.draft.start||today:today;
   const end=report&&ui.tab==='custom'?ui.draft.end||today:today;
   return drill('breakdown',{draft:{kind:d.show,start,end}});
 }
 if(d.step)return step(+d.step);
 if(d.go)return go('primary',d.go,{id:d.id,kind:d.kind,tab:d.startTab});
 if(d.detail){const [type,id]=d.detail.split(':');return drill('detail',{id,detailType:type});}
 if(d.tab){ui.tab=d.tab;render();return;}
 if(d.photoId)return run(()=>loadPhoto(button),button);
 if(d.staffId){ui.draft.staffId=d.staffId;render('primary',true);return;}
 if(d.action)run(()=>handleAction(d.action),button);
});
document.addEventListener('input',event=>{
 const field=event.target;
 if(field.matches('[data-query]')){
   ui.query=field.value;
   const preview=document.createElement('div');preview.innerHTML=list(filteredRows(ui));
   root.querySelector('[data-results]')?.replaceWith(preview.firstElementChild);drawIcons(root);return;
 }
 if(field.closest('form')&&field.name&&!field.hasAttribute('data-secret'))ui.draft[field.name]=field.value;
});
document.addEventListener('change',event=>{
 const field=event.target;
 if(field.matches('[data-photo]')){
   const file=field.files[0];if(!file)return;
   const draft=ui.draft;photoDraft=draft;
   compress(file).then(jpeg=>{
     if(ui.draft!==draft)return;
     draft.photo=jpeg;draft.photoName='အထောက်အထား ပူးတွဲထားပါသည်';ui.notice='';render('primary',true);
   }).catch(e=>{if(ui.draft===draft)showError(e);}).finally(()=>{if(photoDraft===draft)photoDraft=null;});
   return;
 }
 const name=field.name;if(!name)return;
 if(ui.screen==='detail'&&name==='updateStatus')return run(async()=>{
   const job=byId(jobs,ui.id);
   const returnParts=field.value==='Cancel'&&job.parts.length>0&&confirm('သုံးထားသော ပစ္စည်းများကို လက်ကျန်ထဲ ပြန်သွင်းမလား။');
   finish('repairStatus',await change('repairStatus',{id:ui.id,revision:ui.revision,status:field.value,returnParts}));
 });
 if(field.closest('form')&&!field.hasAttribute('data-secret'))ui.draft[name]=field.type==='checkbox'?field.checked:field.value;
 if(ui.screen==='reports'&&['start','end'].includes(name)){ui.draft[name]=field.value;return render('primary',true);}
 if(ui.screen==='saleForm'&&name==='kind'){
   const p=products.find(x=>x.type===field.value&&x.stock>0);
   Object.assign(ui.draft,{product:p?.id||'',price:p?.price??'',qty:1});return render('primary',true);
 }
 if(ui.screen==='saleForm'&&name==='product'){
   ui.draft.price=byId(products,field.value)?.price??'';return render('primary',true);
 }
 if(ui.screen==='stockForm'&&name==='product'){
   for(const key of ['cost','price','prepCost','limit'])delete ui.draft[key];
   ui.revision=byId(products,field.value)?.revision;return render('primary',true);
 }
 if(ui.screen==='expenseForm'&&name==='kind'){
   ui.draft.category=field.value==='expense'?D.expenseGroups[0]:field.value==='capital'?'မတည်ရင်းနှီးငွေ':'အခြားဝင်ငွေ';
   return render('primary',true);
 }
 if((['repairForm','repairWork'].includes(ui.screen)&&name==='part')||(ui.screen==='stockForm'&&['kind','type','direction'].includes(name)))return render('primary',true);
});
document.addEventListener('submit',event=>{
 if(!event.target.dataset.form)return;
 event.preventDefault();
 if(photoDraft===ui.draft)return notice('ဓာတ်ပုံ ပြင်ဆင်နေပါသည်။ ခဏစောင့်ပါ။');
 run(()=>submit(event.target),event.submitter||event.target.querySelector('button[type="submit"]'));
});
render();
start();
