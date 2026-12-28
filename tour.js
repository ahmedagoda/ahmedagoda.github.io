(()=>{
const panel=$('#panel'),content=$('#content'),guide=$('#guide'),c=guide.querySelector('canvas'),mini={c,ctx:c.getContext('2d'),yaw:-.15,pitch:-.18}
const options={desk:"3D workspace",projects:'Explore my projects',skills:'Discover my skills',ask:'Ask me anything',cv:'Download my CV',contact:"Let's work together",earth:'Africa & MENA globe',experience:'My journey',brief:'Quick view'}
const button=id=>'<button class=pill data-go="'+id+'">'+options[id]+'</button>'
const choices=Object.keys(options).slice(0,6).map(button).join('')
$('#choices').innerHTML=choices
const cvs=['Analyst','Engineer'].map(x=>'<a class=pill download href="Ahmed-Ayman-Data-'+x+'.pdf">↓ Data '+x+' CV</a>').join('')
let timer,last=0,section='',visible=false
function react(n){
 mood=n;greet();clearTimeout(timer);timer=setTimeout(()=>{mood=0;dirty=true;last=0},2200);last=0
}
function follow(){
 visible=scrollY>$('.hero').offsetHeight*.78;guide.hidden=!visible
 if(!visible)return
 const current=all('main section[id]').filter(x=>x.getBoundingClientRect().top<innerHeight*.56).pop()
 const name=scrollY+innerHeight>=document.documentElement.scrollHeight-10?'contact':current?.id||'projects'
 if(name!==section){section=name;guide.querySelector('span').textContent=({earth:'Globe',about:'Journey'})[name]||name;react(1)}
}
addEventListener('scroll',follow,{passive:true});follow()
addEventListener('pointermove',e=>{
 if(stopped||orb.drag||e.pointerType!=='mouse')return
 const r=(visible?guide:orb.c).getBoundingClientRect()
 gaze=Math.max(-1,Math.min(1,(e.clientX-r.x-r.width/2)/300))
 lookY=Math.max(-1,Math.min(1,(e.clientY-r.y-r.height*.32)/250))
})
orb.c.addEventListener('click',()=>react(1))
$('.hello').onclick=()=>react(1)
function show(title,html){
 $('#heading').textContent=title;content.innerHTML=html;panel.showModal();panel.scrollTop=0
}
const prompt="Hey, I'm Ahmed! 👋"
guide.onclick=()=>{react(1);show(prompt,'<p>What would you like to explore today?</p><div class=choices>'+Object.keys(options).map(button).join('')+'</div>')}
panel.onclick=e=>{if(e.target===panel)panel.close()}
const project=i=>'<button class=pill data-card="'+i+'">'+data[i][1]+' ↗</button>'
const email='<a class=pill href="mailto:ahmedagoda10711@gmail.com">Email Ahmed ↗</a>'
function ask(){
 show('Ask me anything','<p>Search my portfolio answers, or email me a question.</p><form id=question><input required maxlength=200 dir=auto aria-label="Question" placeholder="What did you build with SQL?"><button class=pill>Ask</button></form><div class=choices>'+['Power BI','StockPulse','Education','Availability'].map(x=>'<button class=pill>'+x+'</button>').join('')+'</div><div aria-live=polite id=reply></div>'+email)
 const input=$('#question input')
 function answer(){
 const q=input.value.toLowerCase()
 const i=[/stock|airflow|dbt|duckdb|ستوك/,/africa|mena|أفريقيا|افريقيا|pandas/,/amazon|power bi|dax|أمازون/,/hadoop|java/,/sql|security|database/,/cinema|owl/].findIndex(x=>x.test(q))
 $('#reply').innerHTML=i>=0?'<p>'+data[i][3]+'</p>'+project(i):/cv|resume|سيرة/.test(q)?cvs:/education|الدراسة|uni|study|experience|ieee|depi|gdg|جامعة|خبر/.test(q)?'<p>I study Data Science at Helwan National University and completed the DEPI Microsoft Data Engineer track.</p>'+button('experience'):/hire|availability|متاح|work|contact|location|شغل|تواصل/.test(q)?'<p>I’m based in Cairo and open to internships and junior data roles.</p>'+button('contact'):/skill|tool|python|مهار/.test(q)?'<p>I use Python and SQL for data pipelines and Power BI for reporting.</p>'+button('skills'):/project|مشروع|مشاريع/.test(q)?button('projects'):'<p>I don’t have a saved answer for that. Send it to me directly.</p>'
 }
 $('#question').onsubmit=e=>{e.preventDefault();answer()}
 all('#content .choices button').forEach(b=>b.onclick=()=>{input.value=b.dataset.original||b.textContent;answer()})
 input.focus()
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-go],[data-card]');if(!b)return
 panel.close();d.close()
 const id=b.dataset.go
 react(id==='ask'||id==='skills'?2:1)
 if(!id)return cards[+b.dataset.card].click()
 if(id==='ask')return ask()
 if(id==='cv')return show('Choose your CV','<p>Download a PDF tailored to the role.</p><div class=choices>'+cvs+'</div>')
 if(id==='brief')return show('Ahmed Ayman · Quick view','<p>Cairo, Egypt · Open to junior roles and internships</p><b>Data analytics & engineering</b><p>SQL, Python, Power BI, Airflow and dbt. Data Science at Helwan National University, expected 2027. DEPI Microsoft Data Engineer graduate and GDGoC Co-President.</p><div class=choices>'+cvs+'</div>'+[0,1,2].map(i=>'<p>'+project(i)+' '+data[i][2]+'</p>').join('')+email)
 location.hash=id;$('#'+id).scrollIntoView({behavior:reduced.matches?'instant':'smooth'})
})
const skills=[
 ['SQL','#62f5d0',4,'Tested role-based permissions and reporting views in SQL Server.'],
 ['Python','#75acff',1,'Reshaped World Bank tables and flattened UN data with pandas.'],
 ['Power BI','#ffcd65',2,'Built a sales model with Power Query and a DAX calendar.'],
 ['Airflow','#ff9470',0,'Scheduled financial news and market price workflows.'],
 ['dbt','#df8aff',0,'Transformed warehouse data and tested models in DuckDB.'],
 ['Hadoop','#7de6ff',3,'Distributed activity scores across 20 country reducers.']]
const planets=skills.map(([name,color,index,detail],i)=>{
 const p=document.createElement('button'),b=document.createElement('button')
 b.className='pill';b.textContent=name;p.className='planet';p.style.setProperty('--color',color);p.innerHTML='<span>'+name+'</span>';p.tabIndex=-1
 $('#space').append(p);$('#tools').append(b)
 p.onclick=b.onclick=()=>{
 all('#tools button,.planet').forEach(x=>x.setAttribute('aria-pressed',x===b||x===p))
 $('#use').innerHTML='<p>'+detail+'</p>'+project(index);react(2)
 }
 return p
})
$('#tools button').click();mood=0
let orbit=true,hover=false,angle=0,prev=0
new IntersectionObserver(([e])=>orbit=e.isIntersecting).observe($('#space'))
$('#space').onpointerenter=()=>hover=true;$('#space').onpointerleave=()=>hover=false
function tick(t){
 if(visible&&(!last||!stopped&&t-last>60)){drawAhmed(document.body.classList.contains('light'),mini);last=t}
 if(!prev||orbit&&!hover&&!stopped&&t-prev>40){
 angle+=.002;prev=t
 planets.forEach((p,i)=>{
 let a=i*T/6+angle,z=sin(a)
 p.style.transform='translate(-50%,-50%) translate('+cos(a)*38+'cqw,'+z*27+'cqw) scale('+(1+z*.19)+')'
 p.style.zIndex=z>0?3:1
 })
 }
 requestAnimationFrame(tick)
}
tick(1)
})()
