;(()=>{
const by=id=>document.getElementById(id),curtain=by('curtain'),canvas=curtain.querySelector('canvas'),ctx=canvas.getContext('2d')
let launched=false,welcomed=false,pending=false
const greeting=L("Welcome to Ahmed's portfolio!",'أهلًا بك في معرض أعمال أحمد!')
const toast=document.createElement('div');toast.id='voiceToast';toast.setAttribute('role','status');toast.hidden=true;document.body.append(toast)
const welcomeAudio=new Audio('welcome14.mp3');welcomeAudio.preload='auto'
function welcome(){
if(welcomed||pending||document.hidden)return
pending=true;welcomeAudio.muted=false;welcomeAudio.volume=1
welcomeAudio.play().then(()=>{welcomed=true;pending=false;window.aaTalking=true;greet();toast.textContent=greeting;toast.hidden=false;setTimeout(()=>toast.hidden=true,2700)}).catch(()=>{pending=false})
}
welcomeAudio.addEventListener('ended',()=>window.aaTalking=false)
welcomeAudio.addEventListener('pause',()=>window.aaTalking=false)
window.stopWelcome=()=>{welcomeAudio.pause();welcomed=true;pending=false;window.aaTalking=false}
function enter(){
if(launched)return
launched=true;document.documentElement.classList.remove('screening');curtain.remove()
localStorage.aaFilm1='1';greet()

welcome()
}
welcome();document.addEventListener('visibilitychange',welcome)
for(const b of [by('orb'),document.querySelector('.hello')])b.addEventListener('click',()=>{if(welcomed&&welcomeAudio.paused){welcomed=false;welcomeAudio.currentTime=0;welcome()}})
for(let name of ['pointerup','click','keydown','touchend'])document.addEventListener(name,()=>{if(!welcomed){if(!launched)enter();else welcome()}},{capture:true,passive:true})

if(document.documentElement.classList.contains('screening')){
curtain.querySelector('button').textContent=L('Skip ↗','تخطي ↖');curtain.querySelector('button').onclick=enter
const esc=ev=>{if(ev.key==='Escape')enter()};document.addEventListener('keydown',esc,{once:true})
let seed=93;const rand=()=>((seed=seed*16807%2147483647)/2147483647)
const dots=[]
for(const [ax,ay,bx,by] of [[-1,.45],[-.52,-.53],[-.05,.45],[.42,-.53]].map(([x,y],i)=>[x,y,x+.475,i%2?.45:-.53]).concat([[-.8,.08], [.155,.08]].map(([x,y])=>[x,y,x+.55,y]))){
for(let i=0;i<48;i++){let r=i/48;dots.push([ax+(bx-ax)*r,ay+(by-ay)*r,rand(),rand(),rand(),rand()])}
}
const portrait=document.createElement('canvas');portrait.width=portrait.height=500
const actor={c:portrait,ctx:portrait.getContext('2d'),yaw:.13,pitch:-.19,seated:true,playing:true,action:'wave'}
let origin
const clamp=x=>Math.min(1,Math.max(0,x))
function intro(now){
if(launched)return
origin??=now;let t=(now-origin)/1000
if(t>=3)return enter()
let w=innerWidth,h=innerHeight,k=Math.min(devicePixelRatio,1.5),size=Math.min(w*.33,h*.48)
if(canvas.width!==Math.floor(w*k)||canvas.height!==Math.floor(h*k)){canvas.width=w*k;canvas.height=h*k}
ctx.setTransform(k,0,0,k,w*k/2,h*k*.46)
let gradient=ctx.createRadialGradient(0,0,1,0,0,w*.8);gradient.addColorStop(0,'#112e51');gradient.addColorStop(1,'#040817');ctx.fillStyle=gradient;ctx.fillRect(-w,-h,w*2,h*2)
const zoom=1+22*clamp((t-1.17)/.72)**3
ctx.textAlign='center'
for(let [a,b,x,y,z,r] of dots){
let m=clamp((t-z*.32)/.77),f=(1-m)**3
let X=((x-.5)*w*f+a*size*(1-f))*zoom,Y=((y-.5)*h*f+b*size*(1-f))*zoom
ctx.globalAlpha=(.35+.65*r)*(1-clamp((t-1.4)/.52));ctx.fillStyle=r>.55?'#79fbda':r>.1?'#60dfff':'#cdc6ff'
ctx.font='bold '+Math.min(80,Math.round((10+size*.035)*zoom))+'px monospace'
ctx.fillText(String(Math.floor(r*10)),X,Y)
}
for(let i=0;i<96;i++){let s=i*2.4,l=(i*63+60*t)%530+34,r=l*(1+2*clamp((t-1.1)/.89)),vx=cos(s),vy=sin(s);ctx.globalAlpha=.45;line(ctx,[[r*vx,r*vy],[(r+1+35*sin(Math.PI*clamp((t-1.16)/.86)))*vx,(r+1+35*sin(Math.PI*clamp((t-1.16)/.86)))*vy]],'#63c9ed',1.4)}
let reveal=clamp((t-1.55)/.42);ctx.globalAlpha=reveal
if(reveal){drawAhmed(false,actor);let u=Math.min(w*.68,h*.51)*(1-(1-reveal)*.5);ctx.drawImage(portrait,-u/2,-u*.58,u,u)}
ctx.globalAlpha=clamp((t-1.7)/.35);ctx.fillStyle='#e7ffff';ctx.font='bold '+Math.min(44,w*.057)+'px Space,Arial';ctx.fillText('Turning Data Into Decisions.',0,Math.min(h*.31,w*.37),w*.92)
ctx.globalAlpha=1;ctx.fillStyle='#53f8d6';ctx.fillRect(-w/2,h*.54-4,w*t/3,4)
requestAnimationFrame(intro)
}
requestAnimationFrame(intro)
}else enter()
const os=document.createElement('dialog');os.id='deskOS';os.setAttribute('aria-label','Ahmed OS')
os.innerHTML='<div id=osBar><strong>◈ Ahmed OS</strong><time></time><button class=osBtn id=homeOS>'+L('Desktop','سطح المكتب')+'</button><button id=exitOS class=osBtn>'+L('Exit','خروج')+' ×</button></div><div id=desktop><div id=osMark><svg viewBox="0 0 210 115" fill="none" stroke="#62efdb" stroke-width="11"><path d="M9 105 55 12 102 105M31 67h49M87 75l31-63 46 93M100 67h46"/></svg><span>AHMED AYMAN · DATA LAB</span></div><div id=dock></div></div><div id=shelf></div>'
document.body.append(os)
const desk=by('desktop'),windows=new Map()
const apps=[
['files',L('File Explorer','المشاريع'),'#1761b8','M2 6h7l3 3h10v12H2z M2 11h20',files],
['terminal',L('Terminal','الطرفية'),'#156065','M3 4h18v16H3z M7 9l3 3-3 3m6 0h4',terminal],
['analytics',L('Analytics','التحليلات'),'#8156cd','M4 4v16h17M8 15v-5m5 5V6m5 9v-3',analytics],
['resume',L('Resume','السيرة الذاتية'),'#385add','M5 2h10l4 5v15H5zM9 8h3M9 12h6M9 16h5',resume],
['gallery',L('Gallery','المعرض'),'#b43e7a','M3 3h18v18H3zM3 17l6-5 4 3 4-6 4 6M8 8h1',gallery],
['certs',L('Certificates','الشهادات'),'#bc7422','M12 3a6 6 0 1 1 0 12 6 6 0 1 1 0-12M8 14l-2 7 6-3 6 3-2-7',certs],
['mail',L('Mail','البريد'),'#1271a8','M2 5h20v15H2zM2 6l10 8L22 6',mail],
['selfie',L('Selfie','سيلفي'),'#087d74','M2 7h5l2-3h6l2 3h5v14H2zM12 10a4 4 0 1 1 0 8 4 4 0 1 1 0-8',selfie]
]
let layer=1
function button(parent,name,act,style='osBtn'){let b=document.createElement('button');b.className=style;b.textContent=name;b.onclick=act;parent.append(b);return b}
function link(parent,name,url){let a=document.createElement('a');a.className='osBtn';a.textContent=name;a.href=url;a.rel='noopener';a.target='_blank';parent.append(a);return a}
function row(parent,cls='taskRow'){let a=document.createElement('div');a.className=cls;parent.append(a);return a}
function bring(w){for(let v of windows.values())v.tab.classList.toggle('active',v===w);w.el.hidden=false;w.tab.classList.remove('sleep');w.el.style.zIndex=++layer;w.tab.scrollIntoView({block:'nearest',inline:'nearest'})}
function minimize(w){w.el.hidden=true;w.tab.classList.remove('active');w.tab.classList.add('sleep')}
function fit(w){
let W=desk.clientWidth,H=desk.clientHeight,full=w.max||W<710
let width=full?W:Math.min(610,W-12),height=full?H:Math.min(505,H-18)
Object.assign(w.el.style,{width:width+'px',height:height+'px',left:(full?0:Math.max(0,Math.min(W-width,w.x)))+'px',top:(full?0:Math.max(0,Math.min(H-height,w.y)))+'px'})
}
function openApp(id){
if(windows.has(id)){let w=windows.get(id);bring(w);fit(w);return}
let a=apps.find(x=>x[0]===id);if(!a)return
let win=row(desk,'osWin'),top=row(win,'winTop'),body=row(win,'winBody'),n=windows.size%5
win.setAttribute('role','region');win.ariaLabel=a[1];top.innerHTML='<b>'+a[1]+'</b>'
let w={el:win,x:Math.min(246,desk.clientWidth*.24)+n*32,y:15+n*34,max:false};windows.set(id,w)
w.tab=button(by('shelf'),a[1],()=>{if(!win.hidden&&+win.style.zIndex===layer)minimize(w);else bring(w)})
button(top,'−',()=>minimize(w)).ariaLabel=L('Minimize','تصغير')
button(top,'□',()=>{w.max=!w.max;fit(w)}).ariaLabel=L('Maximize or restore','تكبير أو استعادة')
button(top,'×',()=>{win.remove();w.tab.remove();windows.delete(id)}).ariaLabel=L('Close','إغلاق')
win.onpointerdown=()=>bring(w)
let start=null
top.onpointerdown=ev=>{if(ev.target.closest('button')||w.max||desk.clientWidth<710)return
top.setPointerCapture(ev.pointerId);start=[ev.clientX-win.offsetLeft,ev.clientY-win.offsetTop]}
top.onpointermove=ev=>{if(start){w.x=ev.clientX-start[0];w.y=ev.clientY-start[1];fit(w)}}
top.onlostpointercapture=()=>start=null
bring(w);fit(w);a[4](body)
}
apps.forEach(([id,title,color,path])=>{
let b=button(by('dock'),title,()=>openApp(id),'')
b.innerHTML='<i style="--tint:'+color+'"><svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="'+path+'"/></svg></i>'+title
})
by('homeOS').onclick=()=>windows.forEach(minimize);by('exitOS').onclick=()=>os.close()
new ResizeObserver(()=>windows.forEach(fit)).observe(desk)
let timer
window.openAhmedOS=(app)=>{
if(!os.open){os.showModal();let update=()=>os.querySelector('time').textContent=new Date().toLocaleTimeString(L('en-US','ar-EG'),{hour:'2-digit',minute:'2-digit'});update();timer=setInterval(update,30000)}
if(app)openApp(app)
}
os.onclose=()=>{clearInterval(timer);os.querySelectorAll('video').forEach(v=>v.pause())}
const shortcut=button(by('objects'),'◈ Ahmed OS',()=>window.openAhmedOS(),'pill');shortcut.id='osBtn';by('objects').prepend(shortcut)
const direct=button(by('launch'),'◈ Ahmed OS',()=>window.openAhmedOS(),'pill')
button(by('acts'),L('Selfie with Ahmed','سيلفي مع أحمد'),()=>window.openAhmedOS('selfie'))
button(by('objects'),L('All projects','كل المشاريع'),()=>location.hash='projects','pill')
const project=(i)=>{os.close();cards[i].click()}
function tiles(el,demo=false){
const area=row(el,'osTiles')
data.forEach(([file,name],i)=>{let b=button(area,name,()=>{if(!demo)return project(i)
let v=el.querySelector('video');window.stopWelcome?.();v.src='scene'+i+'.mp4?v=14';v.play().catch(()=>{});el.scrollTop=0},'osTile')
b.innerHTML='<img loading=lazy src="'+file+'.webp" alt="">'+name})
}
function files(el){el.innerHTML='<h4>'+L('Projects · 7 case studies','المشاريع · ٧ دراسات حالة')+'</h4>';tiles(el)}
function gallery(el){
el.innerHTML='<h4>'+L('Project films','أفلام المشاريع')+'</h4><video controls playsinline preload=none poster="01-StockPulse.webp" src="scene0.mp4?v=14"></video>'
el.querySelector('video').addEventListener('play',()=>window.stopWelcome?.());const bar=row(el);link(bar,L('Event posts & photos ↗','صور ومنشورات الفعاليات ↗'),'https://www.linkedin.com/in/ahmed-ayman-g/recent-activity/all/')
button(bar,L('My journey','رحلتي'),()=>{os.close();location.hash='experience'})
button(bar,L('Photo studio','استوديو الصور'),()=>openApp('selfie'))
tiles(el,true)
}
function resume(el){
for(let job of ['Analyst','Engineer']){
let url='Ahmed-Ayman-Data-'+job+'.pdf'
let box=row(el,'osTile');box.innerHTML='<h4>'+L('Data '+job,job==='Analyst'?'محلل بيانات':'مهندس بيانات')+'</h4>'
let r=row(box);link(r,L('Read PDF ↗','فتح PDF ↗'),url);link(r,L('Download','تحميل'),url).download=url
}
}
function certs(el){
const cert=$('#cert')
el.innerHTML='<h3>'+cert.querySelector('h3').textContent+'</h3>'
cert.querySelectorAll('p').forEach(p=>el.append(p.cloneNode(true)))
link(el,L('LinkedIn credentials ↗','شهاداتي على لينكدإن ↗'),cert.querySelector('a').href)
}
function mail(el){
const addr='ahmedagoda10711@gmail.com'
el.innerHTML='<h4 dir=ltr>'+addr+'</h4><p>'+L('Prepare an email, then review and send it in your mail app.','جهز الرسالة ثم راجعها وأرسلها من تطبيق البريد.')+'</p><label>'+L('Subject','العنوان')+'<input maxlength=130></label><label>'+L('Message','الرسالة')+'<textarea rows=5 maxlength=1300></textarea></label>'
const r=row(el)
button(r,L('Open email draft','فتح المسودة'),()=>location.href='mailto:'+addr+'?subject='+encodeURIComponent(el.querySelector('input').value)+'&body='+encodeURIComponent(el.querySelector('textarea').value))
link(r,'LinkedIn ↗','https://www.linkedin.com/in/ahmed-ayman-g/')
}
function terminal(el){
let box=row(el,'shell');box.innerHTML='<pre></pre><form><span>ahmed:~$</span><input aria-label="Command" autocomplete=off spellcheck=false maxlength=100><button type=submit>↵</button></form>'
const output=box.querySelector('pre'),input=box.querySelector('input')
const help='help · whoami · ls · project 1–7 · clear\nopen '+apps.map(a=>a[0]).join(' | ')
output.textContent='Ahmed OS / '+L('Portfolio commands','أوامر الموقع')+'\n'+help+'\n'
box.querySelector('form').onsubmit=ev=>{ev.preventDefault();let q=input.value.trim().toLowerCase();input.value='';output.textContent+='$ '+q+'\n'
if(q==='clear')output.textContent=''
else if(q==='help')output.textContent+=help+'\n'
else if(q==='ls')output.textContent+=data.map((v,i)=>i+1+' · '+v[1]).join('\n')+'\n'
else if(q==='whoami')output.textContent+='Ahmed Ayman · Data Analyst & Engineer · Cairo\n'
else if(/^project [1-7]$/.test(q))project(+q.slice(-1)-1)
else if(q.startsWith('open ')&&apps.some(a=>a[0]===q.slice(5)))openApp(q.slice(5))
else output.textContent+=L('Unknown command. Type help.','أمر غير معروف. اكتب help')+'\n'
output.textContent=output.textContent.slice(-3500);el.scrollTop=el.scrollHeight}
input.focus()
}
function analytics(el){
el.innerHTML='<h4>'+L('Orders · sample dashboard','الطلبات · لوحة تجريبية')+'</h4><p>'+L('Same 144 demo orders as the SQL playground. Select a bar to drill down.','نفس الطلبات الـ١٤٤ التجريبية في محرر SQL. اضغط على عمود للتفاصيل.')+'</p>'
const r=row(el),total=row(el,'osTile'),bar=row(el,'osBars'),fields=['country','product','month']
const options=(labels)=>{let s=document.createElement('select');labels.forEach((a,i)=>s.add(new Option(a,i)));s.onchange=render;r.append(s);return s}
const dim=options([L('Country','الدولة'),L('Product','المنتج'),L('Month','الشهر')]),measure=options([L('Sales','المبيعات'),L('Units','الكمية')])
let filter=null;button(r,L('Reset','استعادة'),()=>{filter=null;render()})
const rows=Array.from({length:144},(_,i)=>({country:['Egypt','Jordan','UAE','Kenya','Morocco','Ghana'][i%6],product:['Monitor','Mouse','Laptop','Keyboard'][Math.floor(i/6)%4],month:'2025-'+String(Math.floor(i/12)+1).padStart(2,'0'),sales:100+(i*71+i*i*17)%2300,units:1+(i*17)%11}))
function render(){
const group=fields[+dim.value],metric=+measure.value?'units':'sales',sums=new Map()
let a=rows.filter(v=>!filter||v[filter[0]]===filter[1]);for(let v of a)sums.set(v[group],(sums.get(v[group])||0)+v[metric])
const format=n=>(metric==='sales'?'$':'')+n.toLocaleString()
total.textContent=(filter?filter[1]+' · ':'')+a.length+L(' orders · ',' طلب · ')+format(a.reduce((s,v)=>s+v[metric],0));bar.replaceChildren()
for(let [name,n] of sums){let b=button(bar,'',()=>{filter=[group,name];dim.value=(+dim.value+1)%3;render()},'');b.innerHTML='<span>'+name+'</span><i style="width:'+100*n/Math.max(...sums.values())+'%"></i><b>'+format(n)+'</b>'}
}render()
}
function selfie(el){
const photo=document.createElement('canvas');photo.width=1200;photo.height=800;photo.className='osPhoto'
const g=photo.getContext('2d'),controls=row(el),palette=[
['Nova',['#cb885c','#9d5a3b','#f3b789'],['#7958e5','#46368c','#b2a5fa'],['#402341','#23192d','#6d4766']],
['Jade',['#93563b','#673221','#c88764'],['#0bbaa7','#047665','#51e8d1'],['#241e2e','#181522','#413149']],
['Sol',['#fac7ab','#dc9573','#ffdfc6'],['#e57c35','#96451e','#ffb95a'],['#915331','#5b311c','#ce8a4d']],
['Sky',['#e7aa88','#b87d5a','#f8cbb4'],['#258bea','#1357a9','#78beff'],['#254470','#152746','#4e76a9']],
['Luna',['#efba99','#c88768','#ffddc0'],['#c26fab','#813e71','#f09dca'],['#372030','#1c1321','#68425d'],'long'],
['Mira',['#b87f59','#89583f','#e9ad88'],['#3eaca9','#246f73','#83e0cd'],['#241923','#120f19','#4f3450'],'bob']]
let user=0,nick=''
el.append(photo)
const field=document.createElement('input');field.placeholder=L('Your name (optional)','اسمك (اختياري)');field.ariaLabel=field.placeholder;field.maxLength=24;field.oninput=()=>{nick=field.value;draw()};el.append(field)
const r=row(el)
button(r,L('Save selfie ↓','حفظ الصورة ↓'),()=>{let link=document.createElement('a');link.download='Ahmed-and-friends.png';photo.toBlob(blob=>{if(!blob)return;link.href=URL.createObjectURL(blob);document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),60000)})})
const choices=palette.map(([name],i)=>button(controls,name,()=>{user=i;draw()}))
function draw(){
choices.forEach((b,i)=>b.classList.toggle('active',i===user))
const [,skin,tee,dark,hair]=palette[user]
let bg=g.createLinearGradient(0,0,1160,780);bg.addColorStop(0,'#06152e');bg.addColorStop(.5,'#252459');bg.addColorStop(1,'#114861');g.fillStyle=bg;g.fillRect(0,0,1200,800)
for(let j=0;j<180;j++){g.fillStyle='#8fe9ff88';g.fillRect(j*79%1200,j*j*41%800,3,3)}
for(let j=0;j<30;j++){let h=90+150*Math.abs(sin(j*13));g.fillStyle='#091933';g.fillRect(j*40,730-h,39,h);g.fillStyle='#4d88ae';for(let i=0;i<5;i++)g.fillRect(7+j*40,745-h+16*i,22,4)}
g.textAlign='center';g.fillStyle='#73ffe1';g.font='bold 27px monospace';g.fillText('A H M E D   O S     /     P H O T O   L A B',600,60)
for(let i=0;i<2;i++){
let c=document.createElement('canvas');c.width=c.height=720
drawAhmed(false,{c,ctx:c.getContext('2d'),yaw:i?-.18:.18,pitch:-.17,photo:true,playing:true,action:i?'wave':'',style:i?{skin,tee,dark,noFrames:user%2||!!hair,hair}:null})
g.drawImage(c,i?448:28,64,700,700)
}
g.fillStyle='#f3fcff';g.font='bold 35px Arial';g.fillText('Ahmed Ayman   ×   '+(nick.trim()||palette[user][0]),600,760,1100)
}draw()
}
})()
