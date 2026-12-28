(()=>{
const names=data.map(x=>x[1]),colors=['#53edce','#4abcff','#ffae57','#af89ff','#fc8298','#939dff','#f6d66c']
const e=(id)=>document.getElementById(id),add=(id,html)=>{let el=document.createElement('section');el.id=id;el.innerHTML=html;e('contact').before(el);return el}
const base=L('What brings you here today?','إيه اللي جابك هنا النهارده؟')
$('.welcomeText').nextElementSibling.textContent=base
const paths=[
['💼',L("I'm a Recruiter","مسؤول توظيف"),'about projects desk pipeline sql earth skills galaxy play detect',[0,1,2,3,4,5],'brief'],
['⌘',L("I'm a Developer","مطوّر"),'projects sql pipeline desk play galaxy skills earth detect about',[3,4,0,5,1,2],'projects'],
['▥',L("I'm a Data Analyst","محلل بيانات"),'earth sql projects pipeline desk skills galaxy detect play about',[2,1,0,3,4,5],'earth'],
['⚙',L("I'm a Data Engineer","مهندس بيانات"),'pipeline projects sql desk galaxy play skills earth detect about',[0,3,1,4,5,2],'pipeline'],
['✦',L("I'm just exploring","جولة حرة"),'galaxy play desk detect projects sql pipeline skills earth about',[0,1,2,3,4,5],'galaxy']]
e('choices').insertAdjacentHTML('beforebegin','<div id=roles class=choices></div>')
e('roles').innerHTML=paths.map(([icon,title])=>'<button class=pill>'+icon+' '+title+'</button>').join('')+'<details><summary>'+L('More ways to explore','خيارات أخرى')+'</summary><div class=choices>'+e('choices').innerHTML+'</div></details>'
const titles={galaxy:L('Project galaxy','مجرة المشاريع'),play:L('Play as Ahmed','العب بشخصية أحمد'),sql:L('SQL playground','محرر SQL'),pipeline:L('Data factory','مصنع البيانات'),detect:L('Data detective','محقق البيانات'),desk:L('3D workspace','مكتبي ثلاثي الأبعاد')}
$('.hero').insertAdjacentHTML('afterend','<div id=launch>'+Object.entries(titles).map(([id,t],i)=>'<a href="#'+id+'"><b>0'+(i+1)+'</b>'+t+'</a>').join('')+'</div>')
let role=-1
all('#roles > button').forEach((b,i)=>b.onclick=()=>{
role=i;greet()
all('#roles > button').forEach(x=>x.setAttribute('aria-pressed',x===b))
const [,,order,ids,target]=paths[i]
order.split(' ').forEach(id=>e('contact').before(e(id)))
;[...ids,6].forEach(n=>$('.grid').append(cards[n]))
$('#filters button').click()
if(!i)$('header [data-go=brief]').click()
else{location.hash=target;e(target).scrollIntoView()}
})
const secrets=JSON.parse(localStorage.hidden9||'{}')
function award(id,title){
if(secrets[id])return;secrets[id]=title;localStorage.hidden9=JSON.stringify(secrets)
tone(990);greet();mood=1;setTimeout(()=>{mood=0;dirty=true},1800)
const n=e('notice');clearTimeout(dismiss7);n.hidden=false;n.textContent='★ '+title;dismiss7=setTimeout(()=>n.hidden=true,2800)
}
e('awards').addEventListener('click',()=>{e('content').insertAdjacentHTML('beforeend','<h3>'+L('Secret badges','أوسمة سرية')+'</h3>');for(let text of Object.values(secrets)){let p=document.createElement('p');p.textContent='★ '+text;e('content').append(p)}})
const samples=['SELECT country, SUM(sales) AS sales\nFROM orders\nGROUP BY country\nORDER BY SUM(sales) DESC;','SELECT month, SUM(units) AS units\nFROM orders GROUP BY month\nORDER BY month;','SELECT product, ROUND(AVG(sales),2) AS average\nFROM orders GROUP BY product;','SELECT * FROM orders LIMIT 12;']
add('sql','<div class=tag>SQLite / WebAssembly</div><h2>'+titles.sql+'</h2><p>'+L('144 sample orders · Local queries · First 200 rows shown','١٤٤ طلبًا تجريبيًا · تنفيذ محلي · عرض أول ٢٠٠ صف')+'</p><div class=labcols><div class=labbox><code dir=ltr>orders (id, country, product, month, sales, units)</code><div class=tools id=examples></div><textarea aria-label="SQL" spellcheck=false maxlength=8000></textarea><div class=tools><button id=run class=go>▶ '+L('Run SQL','تنفيذ SQL')+'</button><small>Ctrl + Enter</small><button id=resetSQL>'+L('Reset','استعادة')+'</button></div><output id=message></output></div><div class=labbox><div id=fields class=tools></div><div id=chart></div><div class=scroll><table id=out dir=ltr></table></div></div></div>')
const editor=$('#sql textarea')
function example(i){editor.value=samples[i]}
;[L('Country','الدولة'),L('Month','الشهر'),L('Product','المنتج'),L('Rows','السجلات')].forEach((s,i)=>{let b=document.createElement('button');b.textContent=s;b.onclick=()=>{example(i);run()};e('examples').append(b)})
example(0);e('resetSQL').onclick=()=>{example(0);run()}
editor.onkeydown=ev=>{if((ev.ctrlKey||ev.metaKey)&&ev.key==='Enter')run()}
function run(){
if(e('run').disabled)return
e('run').disabled=true
for(let id of ['out','fields','chart'])e(id).replaceChildren()
const w=new Worker('query.js'),msg=e('message')
msg.textContent=L('Running locally…','جارٍ التنفيذ…')
let timer=setTimeout(()=>end(L('Timed out. Try a smaller query.','انتهى الوقت، جرّب استعلامًا أصغر.')),12000)
function end(t){clearTimeout(timer);w.terminate();e('run').disabled=false;msg.textContent=t}
w.onerror=()=>end(L('Could not load SQLite. Reload and try again.','تعذّر تحميل المحرّك. أعد المحاولة.'))
w.onmessage=({data:{error,columns,rows}})=>{
if(error)return end(error)
end((rows.length>200?'200+':rows.length)+L(' rows',' صفوف'));rows=rows.slice(0,200)
let table=e('out'),head=table.createTHead().insertRow(),body=table.createTBody()
for(let c of columns){let th=document.createElement('th');th.textContent=c;head.append(th)}
rows.forEach(row=>{let tr=body.insertRow();row.forEach(v=>tr.insertCell().textContent=v??'NULL')})
if(!rows.length)return
if(!samples.includes(editor.value))award('query',L('Query author','كاتب الاستعلامات'))
const fields=e('fields'),nums=columns.map((_,i)=>i).filter(i=>rows.some(r=>typeof r[i]==='number'))
if(!nums.length){fields.textContent=L('Select a numeric column to chart.','اختر عمودًا رقميًا للرسم.');return}
function select(idx,label){let s=document.createElement('select');s.ariaLabel=label
idx.forEach(i=>s.add(new Option(columns[i],i)));fields.append(s);s.onchange=plot;return s}
let x=select(columns.map((_,i)=>i),L('Label','الفئة')),y=select(nums,L('Metric','القيمة'));y.value=nums.find(i=>i!==0)??nums[0]
function plot(){
const box=e('chart');box.replaceChildren()
const max=Math.max(...rows.map(r=>Math.abs(+r[y.value])||0),.00001)
rows.forEach((r,i)=>{let b=document.createElement('button');b.innerHTML='<span></span><i></i><b></b>';b.firstChild.textContent=r[x.value];b.lastChild.textContent=r[y.value];b.children[1].style.width=100*Math.abs(+r[y.value])/max+'%';if(+r[y.value]<0)b.children[1].style.background='#ed8094'
b.title=r[x.value]+' · '+r[y.value]
b.onclick=()=>{all('#sql .sel').forEach(o=>o.classList.remove('sel'));b.classList.add('sel');body.rows[i].classList.add('sel');body.parentElement.parentElement.scrollTop=body.rows[i].offsetTop-body.rows[0].offsetTop}
box.append(b)})
}plot()
}
w.postMessage(editor.value)
}
e('run').onclick=run
const obs=new IntersectionObserver(([a])=>{if(a.isIntersecting){obs.disconnect();run()}},{rootMargin:'120px'});obs.observe(e('sql'))
const faults=[L('Normal run','تشغيل عادي'),L('Missing values','قيم ناقصة'),L('Duplicate records','تكرار'),L('API failure','تعطل API'),L('Invalid data types','نوع غير صالح')]
e('pipeline').querySelector('.tag').textContent=L('StockPulse / Data factory simulation','StockPulse / محاكاة مصنع البيانات')
e('stageInfo').insertAdjacentHTML('afterend','<div class=tools><select aria-label="Scenario" id=fault>'+faults.map((s,i)=>'<option value="'+i+'">'+s+'</option>').join('')+'</select><button class=go id=startPipe>▶ '+L('Run Pipeline','شغّل المسار')+'</button></div><div id=story aria-live=polite>'+L('Simulation · 12 fictional price records','محاكاة · ١٢ سجل أسعار افتراضيًا')+'</div>')
const delay=ms=>new Promise(r=>setTimeout(r,ms))
e('startPipe').onclick=async()=>{
const f=+e('fault').value
e('startPipe').disabled=e('fault').disabled=true
e('story').replaceChildren()
let rows=Array.from({length:12},(_,id)=>({id,price:80+id*4}))
if(f===1)rows[4].price=null
if(f===2)rows.push(rows[2])
if(f===4)rows[2].price='USD?'
function log(t){let n=document.createElement('div');n.textContent=t;e('story').append(n)}
async function stage(i,t){all('#stages button')[i].click();log('0'+(i+1)+'  '+t);window.packet={at:performance.now(),i};await delay(1200)}
if(f===3){log(L('503 · Paused. Retry in 1 second…','503 · توقف مؤقت. إعادة المحاولة بعد ثانية…'));await delay(1000);log(L('Retry 1 · API recovered','المحاولة الأولى · عاد الاتصال'))}
await stage(0,rows.length+L(' records received',' سجلًا واردًا'))
let valid=rows.filter((r,i)=>Number.isFinite(r.price)&&rows.findIndex(x=>x.id===r.id)===i)
await stage(1,[L('Schema OK','البنية سليمة'),L('Null price · row 4 quarantined','عزل السجل ٤ لغياب السعر'),L('Duplicate ID 2 removed','حذف تكرار المعرّف ٢'),L('Schema OK','البنية سليمة'),L('ID 2 · USD? is not numeric. Quarantined.','عزل السجل ٢ لأن السعر نص')][f])
let avg=valid.reduce((a,b)=>a+b.price,0)/valid.length
await stage(2,valid.length+L(' clean rows → average price',' سجلًا صالحًا ← متوسط السعر'))
await stage(3,L('Dashboard · Mean $','التقرير · المتوسط $')+avg.toFixed(2))
window.packet=null;e('startPipe').disabled=e('fault').disabled=false
if(f)award('fix',L('Pipeline repair','إصلاح المسار'))
}
const studies=[
['Airflow → dbt → DuckDB → REST / BI','Airflow · dbt · SQL · DuckDB','9 dashboards · 1 REST API','٩ لوحات · واجهة REST واحدة','Prices and headlines arrive in different formats. A shared warehouse keeps reports on the same definitions.','الأسعار والعناوين بتيجي بصيغ مختلفة. المستودع الموحّد بيوحّد تعريف المؤشرات في التقارير.','Separate scheduling from transformations to make failed ingestion easier to isolate.','فصل الجدولة عن التحويل بيسهّل تحديد أعطال جمع البيانات.'],
['World Bank + UN → pandas → country × year','Python · pandas · REST','71 countries · 1,420 country-years · 10 checks','٧١ دولة · ١٤٢٠ سجلًا سنويًا · ١٠ اختبارات','Wide spreadsheets and nested API records need the same country and year keys. Mark interpolated values separately.','وحّدنا مفتاح الدولة والسنة للجداول المتسعة والبيانات المتداخلة مع تمييز القيم التقديرية.','Egypt in 2023 · World Bank 74.0119% vs UN 74.0000%. Keep source precision for reconciliation.','مصر في ٢٠٢٣ · البنك الدولي ٧٤٫٠١١٩٪ والأمم المتحدة ٧٤٪. الاحتفاظ بالدقة يسهّل المقارنة.'],
['Orders → Power Query → Star schema → DAX','Power BI · Power Query · DAX','1 fact table · 4 dimensions','جدول حقائق · ٤ أبعاد','Repeated orders can inflate totals. Clean the records before aggregation.','تكرار الطلبات يضخّم الإجمالي. عالجت التكرار قبل التجميع.','A shared calendar makes monthly and quarterly comparisons consistent.','تقويم واحد بيضمن اتساق المقارنة الشهرية وربع السنوية.'],
['Mapper → Combiner → Partitioner → Reducers','Java · Hadoop · MapReduce','20 country reducers','٢٠ وحدة تجميع حسب الدولة','Scores for a country can arrive from different mappers. Route matching keys together.','درجات الدولة بتوصل من مصادر متفرقة. جمعنا المفاتيح المتطابقة في نفس الوجهة.','Combine partial sums before the shuffle to limit network traffic.','تجميع المجاميع الجزئية قبل نقلها بيقلل حركة الشبكة.'],
['Users → Roles → Views → Audit','SQL Server · DAC · RBAC','2 access-control approaches','طريقتان للتحكم في الوصول','A user may infer a salary by subtracting two permitted totals. Review combinations of views.','طرح إجماليين مسموحين قد يكشف راتبًا. راجعت أثر جمع التقارير معًا.','Test inherited permissions as well as direct grants to check the effective access.','اختبرت الصلاحيات الموروثة والمباشرة لمعرفة الوصول الفعلي.'],
['OWL → HermiT → SPARQL → RDFLib','OWL · SPARQL · HermiT','18 OWL classes','١٨ فئة OWL','Implicit links are hard to find by inspection. Compare reasoner output with asserted facts.','العلاقات الضمنية صعبة الملاحظة. قارنا ناتج الاستدلال بالحقائق المدخلة.','Keep inferred and entered facts distinguishable so a query result can be explained.','تمييز الحقائق المستنتجة عن المُدخلة بيساعد في تفسير نتائج الاستعلام.']]
studies.push(['World Happiness Report → pandas → Plotly Dash','Python · pandas · Plotly Dash','6 contributing factors','٦ عوامل مؤثرة','Compare countries and regions through interactive filters and appropriate chart types.','مقارنة الدول والمناطق باستخدام فلاتر ورسوم تفاعلية.','Design for readability and reduce unnecessary cognitive load.','تصميم واضح يقلل العبء المعرفي غير الضروري.']);
const info=document.createElement('div');info.id='case';d.querySelector('.actions').before(info)
const say=L('Narrate','استمع للشرح'),stop=L('Stop','إيقاف')
function clean(){info.querySelector('video')?.pause();window.aaTalking=false;info.replaceChildren()}
d.addEventListener('close',()=>{if(!d.open)clean()})
cards.forEach((b,i)=>{
const open=b.onclick
b.onclick=()=>{
clean();open();d.querySelector('img').hidden=true;d.querySelector('img').style.display='none'
const [flow,stack,en,ar,problem,problemAr,reason,reasonAr]=studies[i]
const block=(title,body)=>'<div class=labbox><strong>'+title+'</strong><p>'+body+'</p></div>'
const questions=[
L('How can analysts compare headlines with price movements?','إزاي نربط الأخبار بتغيّر أسعار الأسهم؟'),
L('How did internet access change across countries?','إزاي اتغيّر استخدام الإنترنت بين الدول؟'),
L('Which periods drove sales and cost changes?','إيه الفترات اللي اتغيّرت فيها المبيعات والتكاليف؟'),
L('How can activity be aggregated by country across machines?','إزاي نجمّع نشاط كل دولة على أجهزة مختلفة؟'),
L('Can permitted reports expose a protected salary?','هل تقارير مسموحة ممكن تكشف راتبًا محميًا؟'),
L('What new connections can we infer between films and people?','إيه العلاقات اللي نقدر نستنتجها بين الأفلام والأشخاص؟'),L('Which factors are associated with national happiness?','ما العوامل المرتبطة بالسعادة الوطنية؟')]
let groups=[block(L('Challenge & solution','التحدي والحل'),L(problem,problemAr)),block(L('Technical decision','القرار التقني'),L(reason,reasonAr)),block(L('Measured scope','نطاق المشروع بالأرقام'),L(en,ar)),block(L('Tools','الأدوات'),stack)]
if(role===1||role===3)groups.unshift(groups.splice(1,1)[0])
if(role===2||role===0)groups.unshift(groups.splice(2,1)[0])
const desc=d.querySelector('p')
desc.innerHTML='<strong>'+L('Business question','سؤال المشروع')+'</strong><br>'+questions[i]
info.innerHTML='<video playsinline controls preload=metadata poster="'+data[i][0]+'.webp" src="scene'+i+'.mp4?v=14"></video><small>'+L('Animated walkthrough · Illustrations, not live production output','شرح مرسوم للتوضيح وليس تسجيل تشغيل فعلي')+'</small><div class=tools><button id=again>'+L('Replay','إعادة العرض')+'</button></div><h4>'+([0,1,3,5,6].includes(i)?L('Team implementation','تنفيذ الفريق'):L('My contribution','مساهمتي'))+'</h4><p>'+data[i][3]+'</p><h4>'+L('System architecture','مراحل النظام')+'</h4><div class=flow>'+flow+'</div><div class=labcols>'+groups.join('')+'</div>'
let video=info.querySelector('video')
const speaker=document.createElement('canvas');speaker.width=speaker.height=180;speaker.className='speakerAA';info.querySelector('.tools').prepend(speaker)
const talking={c:speaker,ctx:speaker.getContext('2d'),pitch:-.16,yaw:.12}
let lastVoice=0
function faceLoop(t){if(!speaker.isConnected)return;if(t-lastVoice>65){drawAhmed(false,talking);lastVoice=t}requestAnimationFrame(faceLoop)}
requestAnimationFrame(faceLoop)
function replay(){video.currentTime=0;video.play().catch(()=>{})}
video.addEventListener('play',()=>{window.stopWelcome?.();window.aaTalking=true})
video.addEventListener('pause',()=>window.aaTalking=false)
video.addEventListener('ended',()=>window.aaTalking=false)
e('again').onclick=replay
if(i===6)info.insertAdjacentHTML('beforeend','<div class=tools><a class=pill href="https://lnkd.in/dMMYsysh" target="_blank" rel="noopener">Project repository ↗</a></div>')
if(i===1)info.insertAdjacentHTML('beforeend','<h4>'+L('Source comparison · Egypt 2023','مقارنة المصادر · مصر ٢٠٢٣')+'</h4><div class=flow>World Bank 74.0119% &nbsp; / &nbsp; UN 74.0000%</div>')
if(i!==6&&!data[i][4])d.querySelector('.actions').insertAdjacentHTML('beforeend','<small>'+L('No public source verified','لا يوجد رابط كود عام متحقّق منه')+'</small>')
d.scrollTop=0
}
})
const positions=[[50,12],[82,26],[83,58],[67,84],[33,84],[17,58],[18,26]]
add('galaxy','<div class=tag>01 / Orbit</div><h2>'+titles.galaxy+'</h2><p>'+L('Choose a world. Each route connects two projects through a shared technique.','اختار كوكب. كل مسار بيربط مشروعين بأسلوب مشترك.')+'</p><div id=galmap><canvas></canvas></div><div id=routes class=tools></div>')
const gal=e('galmap'),sky=gal.querySelector('canvas'),ctx=sky.getContext('2d')
let flight=null,origin=[50,48],inSky=false,prev=0
new IntersectionObserver(([a])=>inSky=a.isIntersecting).observe(gal)
const craft=document.createElement('canvas');craft.width=craft.height=150
craft.style.cssText='position:absolute;pointer-events:none;z-index:4;width:clamp(86px,12vw,132px);height:auto;transform:translate(-50%,-50%);filter:drop-shadow(0 0 14px #70ffea99)'
gal.append(craft)
const pilot={c:craft,ctx:craft.getContext('2d'),yaw:.15,pitch:-.1,seated:true}
function screenJump(i){
if(!stopped)document.body.animate([{opacity:.5,filter:'blur(4px)'},{opacity:1,filter:'none'}],{duration:460})
cards[i].click()
}
positions.forEach(([x,y],i)=>{
let b=document.createElement('button');b.style.cssText='left:'+x+'%;top:'+y+'%;--c:'+colors[i]+';--a:'+i*36+'deg'
b.innerHTML='<i></i>'+names[i]+'<small>'+['Airflow','pandas','Power BI','Java','SQL Server','OWL','Plotly Dash'][i]+'</small>'
b.onclick=()=>{if(flight)return
if(stopped)return screenJump(i)
flight={i,t:performance.now()};tone(400)
setTimeout(()=>{origin=[50,48];flight=null;if(inSky&&!d.open&&!e('panel').open){gal.style.transformOrigin=x+'% '+y+'%';gal.animate([{transform:'scale(1)'},{transform:'scale(1.13)',opacity:.35},{transform:'scale(1)'}],450);screenJump(i);award('orbit',L('Orbital pilot','قائد المركبة'))}},880)}
gal.append(b)
})
const links=[[1,6,'Dashboards'],[0,4,'SQL'],[0,1,L('APIs','واجهات البيانات')],[0,2,'BI'],[1,5,'Python'],[2,3,L('Aggregation','تجميع')]]
let route=-1
links.forEach(([a,b,n],i)=>{let btn=document.createElement('button');btn.textContent=n;btn.onclick=()=>{route=route===i?-1:i;prev=0;all('#routes button').forEach((x,k)=>x.setAttribute('aria-pressed',route===k));all('#galmap button').forEach((x,k)=>x.style.opacity=route===-1||[a,b].includes(k)?1:.36)};e('routes').append(btn)})
function orbit(t){
requestAnimationFrame(orbit)
if(!inSky||d.open||prev&&(stopped&&!flight||t-prev<43))return;prev=t
const w=gal.clientWidth,h=gal.clientHeight
if(sky.width!==w*2||sky.height!==h*2){sky.width=w*2;sky.height=h*2}
ctx.setTransform(2,0,0,2,0,0);ctx.clearRect(0,0,w,h)
let neb=ctx.createRadialGradient(w*.5,h*.48,1,w*.5,h*.48,w*.56);neb.addColorStop(0,'#5a3da766');neb.addColorStop(1,'#090d28');ctx.fillStyle=neb;ctx.fillRect(0,0,w,h)
for(let j=0;j<210;j++){ctx.fillStyle=j%4?'#94beff88':'#fff';ctx.fillRect((j*191+t*.004*(1+j%3))%w,j*j*71%h,1+j%2,1+j%2)}
ctx.strokeStyle='#83caff44';for(const r of [.32,.39]){ctx.beginPath();ctx.ellipse(w/2,h*.49,w*r,h*r,0,0,2*Math.PI);ctx.stroke()}
for(let [i,[a,b]] of links.entries()){
let [x,y]=positions[a],[u,v]=positions[b]
ctx.setLineDash([4,5]);ctx.lineDashOffset=-t/90;line(ctx,[[x*w/100,y*h/100],[u*w/100,v*h/100]],route===i?'#62ffe6':colors[a]+'55',route===i?3:1);ctx.setLineDash([])
}
let p=flight?Math.min(1,(t-flight.t)/820):0,target=flight?positions[flight.i]:origin
p=p*p*(3-2*p)
let x=(origin[0]*(1-p)+target[0]*p)*w/100,y=(origin[1]*(1-p)+target[1]*p)*h/100-32*sin(p*Math.PI)+4*sin(t*.002)


drawAhmed(false,pilot);craft.style.left=x+'px';craft.style.top=y+'px'

}
requestAnimationFrame(orbit);addEventListener('resize',()=>prev=0)
const quiz=[
[L('Which order is duplicated?','أي طلب متكرر؟'),'ID   USD\n42   90\n43   72\n42   90',['43','42','90'],1,L('ID 42 occurs twice.','المعرّف ٤٢ مكرر.')],
[L('Which reading deserves a second look?','أي قراءة تحتاج مراجعة؟'),'10, 11, 10, 12, 98, 11',['98','12','10'],0,L('Check the source before removing an outlier.','راجع المصدر قبل حذف القيمة الشاذة.')],
[L('Show the monthly trend.','اعرض الاتجاه الشهري.'),'Jan 30 · Feb 46 · Mar 61',[L('Pie','دائري'),L('Map','خريطة'),L('Line','خطي')],2,L('Lines show change over time.','الرسم الخطي يوضّح التغيّر عبر الوقت.')],
[L('Complete this SQL query.','أكمل الاستعلام.'),'SELECT country, SUM(sales) FROM orders ___ country;',['WHERE','GROUP BY','LIMIT'],1,L('One total per country.','إجمالي لكل دولة.')],
[L('Why did revenue fall?','ليه الإيراد انخفض؟'),'May   100 × $5\nJune   60 × $5',[L('Fewer units','وحدات أقل'),L('Price drop','انخفاض السعر'),L('No change','مفيش تغيير')],0,L('Units fell 40% while price stayed fixed.','الكمية انخفضت ٤٠٪ والسعر ثابت.')]]
add('detect','<div class=labbox><canvas width=220 height=220></canvas><div class=tag>'+titles.detect+'</div><h2>'+L('Can you fix my dataset?','تقدر تصلّح بياناتي؟')+'</h2><div id=mission></div></div>')
let qc=$('#detect canvas'),detective={c:qc,ctx:qc.getContext('2d'),pitch:-.2,yaw:-.1}
function mission(i){
const root=e('mission'),[q,s,opts,index,hint]=quiz[i]
drawAhmed(false,detective)
root.innerHTML='<p>'+(i+1)+' / 5 · '+q+'</p><pre>'+s+'</pre>'+opts.map(x=>'<button class=pick>'+x+'</button>').join('')+'<p role=status></p><button hidden class=pill>'+L(i===4?'Play again':'Next →',i===4?'العب مجددًا':'التالي')+'</button>'
let solved=false
all('#mission .pick').forEach((b,n)=>b.onclick=()=>{
if(solved)return
let ans=$('#mission [role=status]')
if(n!==index){ans.textContent=L('Look again. Try another answer.','راجع البيانات وجرب تاني.');return}
window.partyUntil=performance.now()+1800;solved=true;b.classList.add('won');ans.textContent='✓ '+hint;award('case'+i,L('Detective','المحقق')+' '+(i+1))
root.lastChild.hidden=false;root.lastChild.onclick=()=>mission((i+1)%5)
greet();let start=performance.now()
function celebrate(t){drawAhmed(false,detective);if(!stopped&&t-start<2000)requestAnimationFrame(celebrate)}requestAnimationFrame(celebrate)
})
}
mission(0)
add('play','<div class=tag>02 / Ahmed · Data District</div><h2>'+titles.play+'</h2><p>'+L('Walk to a door or fast travel. Use WASD, Shift, Space and E, or the touch controls.','اتّجه لباب أو انتقل مباشرة. استخدم الأسهم وShift والمسافة وE أو أزرار اللمس.')+'</p><div class=tools id=travel></div><div id=view3 tabindex=0><canvas></canvas><div id=playstate></div><button id=entry hidden></button><div id=pad><i></i></div><div class=ctrl><button id=sprint>'+L('Run','اجري')+'</button><button id=jump>'+L('Jump','اقفز')+'</button></div></div><div class=tools id=acts></div><progress max=7></progress> <span id=percent></span>')
if(location.hash&&['#sql','#galaxy','#play','#detect'].includes(location.hash))requestAnimationFrame(()=>$(location.hash).scrollIntoView({behavior:'instant'}))
e('projects').after(e('pipeline'));e('pipeline').after(e('sql'));e('sql').after(e('galaxy'));e('galaxy').after(e('play'));e('play').after(e('detect'))
const gameWatch=new IntersectionObserver(([a])=>document.body.classList.toggle('inGame',a.isIntersecting),{threshold:.33});gameWatch.observe(e('view3'))
const loadGame=new IntersectionObserver(([a])=>{if(a.isIntersecting){loadGame.disconnect();import('./district.js?v=14').then(m=>m.start({colors,names,award,screenJump}))}},{rootMargin:'450px'});loadGame.observe(e('play'))
})()
