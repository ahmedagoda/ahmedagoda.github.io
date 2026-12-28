const all=s=>Array.from(document.querySelectorAll(s)),svg=b=>'<svg aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" viewBox="0 0 24 24">'+b+'</svg>'
function group(sel,labels,change,icons){
 let el=$(sel)
 labels.forEach((label,i)=>{
 let b=document.createElement('button');b.title=label;b.ariaLabel=label;b.innerHTML=icons?svg(icons[i]):label
 b.onclick=()=>{Array.from(el.children).forEach(v=>v.setAttribute('aria-pressed',v===b));change(i)}
 el.append(b)
 });el.firstChild.click()
}
const cards=all('.project'),categories=[[1],[1,2],[2],[1],[3],[3]]
group('#filters',['All','Engineering','Analytics','Databases'],n=>cards.forEach((b,i)=>b.hidden=!!n&&!categories[i].includes(n)))
for(let card of cards){
 const image=card.querySelector('img')
 card.onpointermove=e=>{if(e.pointerType!='mouse'||reduced.matches)return
 let r=card.getBoundingClientRect()
 image.style.transform='rotateX('+(0.5-(e.clientY-r.top)/r.height)*10+'deg) rotateY('+((e.clientX-r.left)/r.width-.5)*12+'deg)'}
 card.onpointerleave=()=>image.style.transform=''
}
const reduced=matchMedia('(prefers-reduced-motion:reduce)'),T=Math.PI*2,{sin,cos}=Math
let stopped=reduced.matches,form=3,level=0,clock=0,dirty=true
function sync(){
 let b=$('#pause');b.title=b.ariaLabel=stopped?'Play animation':'Pause animation'
 b.innerHTML=svg(stopped?'<path d="M7 4L20 12 7 20Z" fill="currentColor"/>':'<path d="M9 5V19 M15 5V19" stroke-width="3"/>')
 dirty=true
}
sync();$('#pause').onclick=()=>{stopped=!stopped;sync()};reduced.onchange=()=>{stopped=reduced.matches;sync()}
theme.addEventListener('click',()=>dirty=true)
function surface(selector,yaw,pitch){
 let c=$(selector),ctx=c.getContext('2d'),obj={c,ctx,yaw,pitch,on:false,drag:false}
 new IntersectionObserver(([entry])=>{obj.on=entry.isIntersecting;dirty=true}).observe(c)
 new ResizeObserver(()=>{let scale=Math.min(1.75,devicePixelRatio*1.25);c.width=c.clientWidth*scale;c.height=c.clientHeight*scale;dirty=true}).observe(c)
 function move(x,y){obj.yaw+=x*.009;obj.pitch+=y*.009;if(obj===orb&&form===3)obj.pitch=Math.max(-.45,Math.min(.4,obj.pitch));dirty=true}
 c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);obj.drag=true}
 c.onlostpointercapture=()=>obj.drag=false
 c.onpointermove=e=>{if(obj.drag)move(e.movementX,e.movementY)}
 c.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();move(e.key==='ArrowLeft'?-12:e.key==='ArrowRight'?12:0,e.key==='ArrowDown'?12:e.key==='ArrowUp'?-12:0)}}
 return obj
}
const orb=surface('#orb',.25,-.32),stack=surface('#stack',.68,.4)
function camera(o,spin){
 let A=cos(o.yaw+spin),B=sin(o.yaw+spin),C=cos(o.pitch),D=sin(o.pitch),w=o.c.width,h=o.c.height
 return (x,y,z)=>{let X=x*A-z*B,Z=x*B+z*A,Y=y*C-Z*D,F=y*D+Z*C,k=Math.min(w,h)*(o===stack?.372:.421)/(1-F*.19);return [w/2+X*k,h/2+Y*k,F]}
}
const norm=a=>a.map(v=>v/Math.hypot(...a)),cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a]
let models=[[],[],[]]
function path(t){let r=.59+.22*cos(3*t);return [r*cos(2*t+.5),r*sin(2*t+.5),.39*sin(3*t)]}
let M=280,N=52
for(let i=0;i<M;i++){
 let t=i*T/M,p=path(t),v=norm(path(t+.002).map((x,k)=>x-p[k])),u=norm(cross(v,[0,0,1])),w=cross(v,u)
 for(let j=0;j<N;j++){
 let s=j*T/N+t*1.5,l=j/(N-1),b=(l-.5)*Math.PI
 models[0].push(p.map((x,k)=>x+.205*(u[k]*cos(s)+w[k]*sin(s))))
 let r=.87+.06*sin(6*t+8*b)*cos(b)
 models[1].push([r*cos(t)*cos(b),r*sin(b),r*sin(t)*cos(b)])
 let x=i/M*1.52-.76,z=l*1.52-.76
 models[2].push([x,.24*sin(6*x+z*2)+.17*cos(6*z-x*3),z])
 }}
let transition=1,prior=0
let waveAt=0
function greet(){waveAt=clock-(stopped?1:0);dirty=true}
orb.yaw=-.32;orb.pitch=-.13
let startPoint
orb.c.addEventListener('pointerdown',e=>startPoint=[e.clientX,e.clientY])
orb.c.addEventListener('pointerup',e=>{if(form===3&&startPoint&&Math.hypot(e.clientX-startPoint[0],e.clientY-startPoint[1])<7)greet()})
orb.c.addEventListener('keydown',e=>{if(form===3&&e.key==='Enter')greet()})
group('#forms',['Ahmed','Knot','Globe','Wave'],index=>{
 let i=(index+3)%4
 if(i===3)greet()
 $('.art').classList.toggle('welcome',i===3)
 if(i===form&&i!==3)return
 prior=form;form=i;transition=stopped||reduced.matches||prior===3||i===3?1:0;orb.yaw=[.25,.25,.68,-.32][i];orb.pitch=[-.32,-.25,.58,-.13][i];dirty=true
},[
'<path d="M6 3h12v12H6zM9 8v2m6-2v2M3 22v-4h18v4"/>',
'<g transform="rotate(-38 12 12)"><ellipse cx="12" cy="12" rx="10" ry="5"/><ellipse cx="12" cy="12" rx="5" ry="10"/></g>',
'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12H21"/>',
'<path d="M2 8Q7 2 12 8T22 8M2 13Q7 7 12 13T22 13M2 18Q7 12 12 18T22 18"/>'])
function line(g,pts,color,width=1){g.beginPath();for(let p of pts)g.lineTo(p[0],p[1]);g.strokeStyle=color;g.lineWidth=width;g.stroke()}
function drawHero(light){
 let {ctx:g,c}=orb,k=c.height/500,P=camera(orb,.22*sin(clock*.38)),f=transition**2*(3-2*transition)
 g.clearRect(0,0,c.width,c.height)
 g.globalCompositeOperation=light?'source-over':'lighter'
 for(let n=0;n<2;n++){
 let pth=[]
 for(let j=0;j<=180;j++){let t=T*j/180,ang=n?.43:-.43,x=cos(t)*c.width*.46,y=sin(t)*c.height*.25;pth.push([c.width/2+x*cos(ang)-y*sin(ang),c.height/2+x*sin(ang)+y*cos(ang)])}
 line(g,pth,light?'#25599732':'#849fec37',k*.8)
 let [x,y]=pth[Math.floor((clock*8+35+n*90)%180)];g.fillStyle=n?'#807bff':'#1de4cb';g.shadowColor=g.fillStyle;g.shadowBlur=10*k;g.beginPath();g.arc(x,y,3*k,0,T);g.fill();g.shadowBlur=0
 }
 let m=models[form],lastRow=[]
 for(let i=0;i<M;i++){
 let t=i*T/M,clr=177+70*(.5+.5*cos(t*2+clock*.28)),row=[]
 g.fillStyle='hsl('+clr+',95%,'+(light?36:64)+'%)'
 for(let j=0;j<N;j++){
 let ix=i*N+j,v=m[ix],x=v[0],y=v[1],z=v[2]
 if(f<1){let old=models[prior][ix];x=f*x+(1-f)*old[0];y=f*y+(1-f)*old[1];z=f*z+(1-f)*old[2]}
 if(form===2)y+=.09*sin(t*2-clock*2)*f
 let p=P(x,y,z);row.push(p)
 let depth=Math.max(.1,Math.min(.99,.56+p[2]*.55)),size=k*(.62+depth)*(j%6===0?1.5:1)
 g.globalAlpha=depth;g.fillRect(p[0],p[1],size,size)
 if(i&&j%5===0){g.globalAlpha=depth*.56;line(g,[lastRow[j],p],g.fillStyle,k*.76)}
 }
 if(i%4===0){g.globalAlpha=.16;line(g,row,g.fillStyle,k*.72)}
 lastRow=row
 }
 g.globalAlpha=1
}
const stages=['Market prices and financial news arrive in different formats. Airflow schedules the ingestion workflows.','Python checks incoming records against expected schemas. Failed records can be investigated before reporting.','SQL and dbt organize cleaned price and news records into analytical tables in DuckDB.','Nine dashboards and a REST API use the prepared data to explore market movements.']
group('#stages',['Ingest','Validate','Model','Report'],i=>{level=i;$('#stageInfo').textContent=stages[i];dirty=true})
function drawStack(light){
 let {ctx:g,c}=stack,P=camera(stack,sin(clock*.5)*.24),k=c.height/430
 g.clearRect(0,0,c.width,c.height)
 let colors=light?['#005cc4','#007967','#4a49ce','#8529b8']:['#438fff','#37f1dd','#8f87ff','#d58eff']
 for(let x of [-.44,.44])for(let z of [-.44,.44]){
 line(g,[P(x,.68,z),P(x,-.68,z)],colors[1]+'77',1.6*k)
 let q=P(x,.68-1.36*((clock*.35+x+z+2)%1),z);g.fillStyle=colors[1];g.fillRect(q[0]-2*k,q[1]-2*k,4*k,4*k)}
 for(let j=0;j<4;j++){
 let i=cos(stack.pitch)>0?j:3-j,y=.64-.42*i,clr=colors[i],hot=i===level
 function tile(x,z,w,l,h,dy,solid){
 let shape=[[x-w,z-l],[x+w,z-l],[x+w,z+l],[x-w,z+l]].map(([a,b])=>P(a,dy,b)),top=[[x-w,z-l],[x+w,z-l],[x+w,z+l],[x-w,z+l]].map(([a,b])=>P(a,dy-h,b))
 function face(poly,fill){line(g,[...poly,poly[0]],clr+(hot?'ef':'85'),k*(hot?1.5:.85));g.fillStyle=fill;g.fill()}
 for(let n=0;n<4;n++){let a=(n+1)%4;face([shape[n],shape[a],top[a],top[n]],clr+(solid?'66':'20'))}
 face(top,clr+(solid?'cf':hot?'55':'20'))
 }
 g.shadowBlur=hot?14*k:0;g.shadowColor=clr;tile(0,0,.61,.61,.09,y,false);g.shadowBlur=0;g.shadowBlur=0
 for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)tile(a*.31,b*.31,.115,.115,i===3?.12+.08*a+.04*b:.032,y-.095,true)
 }
 const packet=window.packet
 if(packet){
 const frac=Math.min(1,(performance.now()-packet.at)/1120)
 for(let i=0;i<12;i++){
 let t=stopped?1:Math.min(1,frac*1.38-i*.033)
 let [x,y]=P((i%4-1.5)*.31,.5-.42*(packet.i+Math.min(1,3-packet.i)*t),(Math.floor(i/4)-1)*.29)
 g.fillStyle=colors[packet.i];g.shadowColor=g.fillStyle;g.shadowBlur=18*k;g.fillRect(x-4*k,y-4*k,8*k,8*k)
 }
 g.shadowBlur=0
 }
}
let lastPaint=-100
function frame(t){
 if((dirty||!stopped||transition<1)&&t-lastPaint>32&&(orb.on||stack.on||!document.querySelector("#guide").hidden||window.roomOn)&&!d.open){
 let dt=Math.min(.05,(t-lastPaint)/1000);lastPaint=t
 if(!stopped&&!orb.drag&&!stack.drag)clock+=dt
 transition=Math.min(1,transition+dt*1.45)
 let light=document.body.classList.contains('light')
 if(orb.on)form===3?drawAhmed(light):drawHero(light);if(stack.on)drawStack(light);dirty=false}
 requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
