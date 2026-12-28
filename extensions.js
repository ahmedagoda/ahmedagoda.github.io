;(()=>{
const posts=`7520907803755073536 Database vs Knowledge Base
7519798074106449920 SparkSession vs SparkContext
7516525002763026432 Processing 100 GB in PySpark
7514845954160820225 Spark execution
7513765950844928000 Why Spark is called Spark
7513222489016098817 Spark lazy evaluation
7511487419888619521 Spark fault recovery
7510756458473586688 Distributing work in Spark
7509984173193949185 Spark unified stack
7508906654516822018 Introduction to Apache Spark
7483464118906122240 Hive DROP TABLE
7482103776980529152 Apache Hive and SQL
7475159885823844354 Spark vs Flink
7472949223055978496 Databricks
7471904306087206912 The Hadoop name
7470170347951149056 From Hadoop to Spark
7469002846655565824 Data locality
7467924870975287296 Server failures
7467615382997229568 Before Hadoop
7467121564027867136 Hadoop cluster management
7466383191310876673 HDFS
7464727481711845376 Scaling with Hadoop
7464251380258545664 Database schemas
7462834671517724672 Traditional databases
7462084675348348928 Beyond OLTP and OLAP
7461328299500384257 Star vs snowflake schema
7457047642561388544 Analyzing sales totals
7456277394631413760 Transaction consistency
7455647631478861824 Data contracts
7454280173031419904 Partitioning vs indexing
7453438337236836352 OLTP vs OLAP
7452099318355943424 Kafka, Spark and Airflow
7449490291453239296 Data processing
7448814628496875521 ETL vs ELT
7447682885899337729 Data career paths
7447016554048974848 What is data engineering?`.split('\n')
const s=document.createElement('section');s.id='ahmedverse'
s.innerHTML='<div class=tag>Data engineering · LinkedIn</div><h2>AhmedVerse</h2><input type=search style="padding:14px;border-radius:12px;width:min(100%,420px)" placeholder="'+L('Search 36 posts','ابحث في ٣٦ منشورًا')+'"><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:12px;margin-top:20px;max-height:420px;overflow:auto"></div>'
$('#contact').before(s)
const input=s.querySelector('input'),list=s.lastChild
input.oninput=()=>{list.replaceChildren();for(const p of posts.filter(x=>x.toLowerCase().includes(input.value.toLowerCase()))){const a=document.createElement('a');a.className='btn';a.textContent=p.slice(20)+' ↗';a.href='https://www.linkedin.com/feed/update/urn:li:activity:'+p.slice(0,19)+'/';a.target='_blank';a.rel='noopener';list.append(a)}if(!list.childElementCount)list.textContent=L('No matching posts','لا توجد نتائج')}
input.oninput()
$('#launch').insertAdjacentHTML('beforeend','<a href="#ahmedverse">🪐 AhmedVerse</a>')
})()
;(()=>{
const style=document.createElement('style');style.textContent=`
#ahmedverse{position:relative}#ahmedverse h2{padding-inline-end:90px;font-size:clamp(28px,5vw,54px)}
#archivePlanet{position:absolute;inset-inline-end:4%;top:58px;border-radius:50%;width:76px;height:76px;background:radial-gradient(circle at 30% 25%,#a5fff0,transparent 30%,#110e4099 75%),repeating-linear-gradient(20deg,#625add 0 7px,#9272ed 8px 13px);box-shadow:0 0 32px #7369fa66}
#archivePlanet:after{content:'';position:absolute;inset:34% -20%;border:3px solid #84edff;border-radius:50%;transform:rotate(-25deg)}
#archivePlanet:hover{transform:scale(1.08)}#visitors canvas{aspect-ratio:1;height:auto;touch-action:none}#visitors dl{display:grid;grid-template-columns:1fr auto;gap:12px}#visitors dd{margin:0;color:var(--mint);text-align:end}#visitors small{color:var(--dim)}.project[hidden]{display:none!important}
`;document.head.append(style)
const planet=document.createElement('button');planet.id='archivePlanet';planet.ariaLabel=L('Search AhmedVerse','ابحث في أحمد فيرس');planet.onclick=()=>$('#ahmedverse input').focus();$('#ahmedverse').append(planet)
const v=document.createElement('section');v.id='visitors';v.className='pair'
v.innerHTML='<div><div class=tag>Data Analytics</div><h2>Live Visitor Globe</h2><p role=status></p><dl></dl><small>'+L('Aggregate counts only. Countries appear after five visits. No cookies or visitor IDs for analytics.','إحصائيات مجمعة فقط. تظهر الدولة بعد خمس زيارات. بدون ملفات تعريف ارتباط أو معرّفات للزوار في التحليلات.')+'</small></div><canvas width=700 height=700 tabindex=0 aria-label="Visitor globe"></canvas>'
$('#contact').before(v);$('#launch').insertAdjacentHTML('beforeend','<a href="#visitors">◎ Live Visitor Globe</a>')
const labels=arabic?['الزيارات','الدول','متوسط وقت التصفح','أكثر المشاريع مشاهدة','أكثر المهارات استكشافًا']:['Visits','Countries','Average visible time','Top projects','Top skills']
const fields=labels.map(l=>{const a=document.createElement('dt'),b=document.createElement('dd');a.textContent=l;b.textContent='—';v.querySelector('dl').append(a,b);return b})
const c=v.querySelector('canvas'),g=c.getContext('2d'),projection=d3.geoOrthographic().scale(320).translate([350,350]).rotate([-25,-20]),path=d3.geoPath(projection,g)
let land=[],counts={}
function draw(){g.clearRect(0,0,700,700);function shape(o,f,col){g.beginPath();path(o);if(f){g.fillStyle=f;g.fill()}g.strokeStyle=col;g.stroke()}
shape({type:'Sphere'},'#091e3d','#65f8e6');shape(d3.geoGraticule10(),null,'#255073');for(const f of land)shape(f,counts[f.id]?'#47e5bc':'#224a69','#5686a4')}
draw();fetch('world.json').then(r=>r.json()).then(w=>{land=topojson.feature(w,w.objects.countries).features;draw()}).catch(()=>{})
function move(x,y){const [a,b]=projection.rotate();projection.rotate([a+x,Math.max(-85,Math.min(85,b-y))]);draw()}
c.onpointerdown=e=>c.setPointerCapture(e.pointerId);c.onpointermove=e=>{if(c.hasPointerCapture(e.pointerId))move(e.movementX*.4,e.movementY*.4)}
c.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();move(e.key==='ArrowRight'?10:e.key==='ArrowLeft'?-10:0,e.key==='ArrowDown'?10:e.key==='ArrowUp'?-10:0)}}
const status=v.querySelector('p'),api=''
status.textContent=L('Analytics offline · No visitor data available','الإحصائيات غير متصلة حاليًا')
if(!api)return
const optedOut=navigator.doNotTrack==='1'||navigator.globalPrivacyControl
function send(type,key=''){if(!optedOut)fetch(api,{method:'POST',body:JSON.stringify({type,key}),keepalive:true,credentials:'omit',referrerPolicy:'no-referrer'}).catch(()=>{})}
let last=performance.now(),visible=!document.hidden
function flush(){const now=performance.now();if(visible)send('seconds',Math.min(60,Math.round((now-last)/1000)));last=now;visible=!document.hidden}
send('visit');document.addEventListener('visibilitychange',flush);setInterval(flush,30000)
cards.forEach((x,i)=>x.addEventListener('click',()=>send('project',i)))
for(const selector of ['#tools button','#space .planet'])all(selector).forEach((x,i)=>x.addEventListener('click',()=>send('skill',i)))
async function refresh(){try{const r=await fetch(api,{credentials:'omit',referrerPolicy:'no-referrer'});if(!r.ok)throw Error();const a=await r.json();counts=a.map;draw();const rank=(rows,names)=>rows.map(([i,n])=>names[i]+' × '+n).join(' · ')||'—';[a.visits,a.countries,a.visits?Math.round(a.seconds/a.visits)+' s':'—',rank(a.projects,data.map(x=>x[1])),rank(a.skills,['SQL','Python','Power BI','Airflow','dbt','Hadoop'])].forEach((n,i)=>fields[i].textContent=n);status.textContent=L('Updated ','آخر تحديث ')+new Date().toLocaleTimeString()}catch{status.textContent=L('Connection unavailable','تعذّر الاتصال')}}
refresh();setInterval(()=>{if(!document.hidden)refresh()},60000)
})()