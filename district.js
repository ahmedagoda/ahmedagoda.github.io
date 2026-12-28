export function start({colors,names,award,screenJump}){
const view=$('#view3'),c=view.querySelector('canvas'),g=c.getContext('2d'),hero=document.createElement('canvas')
hero.width=hero.height=300
const actor={c:hero,ctx:hero.getContext('2d'),yaw:0,pitch:-.17,seated:true,playing:true}
const worlds=names.map((name,i)=>({name,x:(i%3-1)*8,z:10+Math.floor(i/3)*12,color:colors[i],door:0}))
let x=0,z=0,h=0,v=0,last=0,walk=0,active=false,focus=-1,dx=0,dz=0,run=false,idle=performance.now(),pose='',until=0
const seen=new Set(JSON.parse(localStorage.worlds9||'[]')),keys=new Set(),entry=$('#entry')
function mark(){
localStorage.worlds9=JSON.stringify([...seen]);$('#play progress').value=seen.size;$('#percent').textContent=Math.round(seen.size/worlds.length*100)+'% · '+L('district explored','من المدينة')
if(seen.size===worlds.length)award('worlds',L('City guide','دليل المدينة'))
}
mark()
function button(id,label,act){let b=document.createElement('button');b.textContent=label;b.onclick=()=>{act();view.focus({preventScroll:true})};$(id).append(b);return b}
function warp(i){
if(!stopped)view.animate([{opacity:.35,transform:'scale(.96)',filter:'blur(9px)'},{opacity:1,transform:'none',filter:'none'}],{duration:590})
pose='';idle=performance.now();x=worlds[i]?.x||0;z=i<0?0:worlds[i].z-2.2;actor.yaw=i<0?0:Math.PI;h=v=0
}
button('#travel',L('Office','المكتب'),()=>warp(-1))
worlds.forEach(({name},i)=>button('#travel',name,()=>warp(i)))
function act(a){
if(a==='type')warp(-1)
pose=a;idle=performance.now();until=idle+(a==='type'?7500:3100);actor.yaw=a==='type'?-.28:0
if(a==='coffee')award('coffee',L('Coffee break','وقت القهوة'))
}
;[['type',L('Sit & type','اجلس واكتب')],['coffee',L('Coffee','قهوة')],['glasses',L('Adjust glasses','اضبط النظارة')],['wave',L('Turn & wave','التفت ولوّح')]].forEach(([id,t])=>button('#acts',t,()=>act(id)))
function jump(){if(h<=0){v=5;pose='';tone(700)}}
entry.onclick=()=>{if(focus!==-1){seen.add(focus);mark();screenJump(focus)}}
view.addEventListener('keydown',ev=>{
const k=ev.key.toLowerCase()
if(!['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright','shift',' ','e'].includes(k))return
if(ev.target!==view&&k===' ')return
ev.preventDefault();keys.add(k);if(k===' ')jump();if(k==='e'&&focus!==-1&&!ev.repeat)entry.click()
})
window.addEventListener('keyup',ev=>keys.delete(ev.key.toLowerCase()))
function reset(){keys.clear();run=false;dx=dz=0;pad.firstChild.style.transform='none'}
const pad=$('#pad');window.addEventListener('blur',reset);view.addEventListener('focusout',reset)
pad.onpointerdown=ev=>{view.focus({preventScroll:true});pad.setPointerCapture(ev.pointerId);steer(ev)}
function steer(ev){let r=pad.getBoundingClientRect(),u=ev.clientX-r.left-r.width/2,w=ev.clientY-r.top-r.height/2,m=Math.max(34,Math.hypot(u,w));dx=u/m;dz=-w/m;pad.firstChild.style.transform='translate('+dx*32+'px,'+(-dz*32)+'px)'}
pad.onpointermove=ev=>{if(pad.hasPointerCapture(ev.pointerId))steer(ev)};pad.onlostpointercapture=()=>{dx=dz=0;pad.firstChild.style.transform='none'}
$('#jump').onclick=jump
$('#sprint').onpointerdown=ev=>{ev.currentTarget.setPointerCapture(ev.pointerId);run=true}
$('#sprint').onlostpointercapture=()=>run=false
const down=(a,b)=>Number(keys.has(a)||keys.has(b)),clip=(x,l,r)=>Math.max(l,Math.min(x,r))
function frame(t){
requestAnimationFrame(frame)
if(!active||d.open||$('#panel').open||t-last<30)return
const dt=Math.min(.06,(t-last)/1000);last=t
let u=dx+down('d','arrowright')-down('a','arrowleft'),w=dz+down('w','arrowup')-down('s','arrowdown'),m=Math.hypot(u,w),speed=(run||keys.has('shift')?7:3.8)*dt/Math.max(1,m)
if(m>.05){
let nx=clip(x+u*speed,-15,15),nz=clip(z+w*speed,-3,worlds.at(-1).z+6)
const free=(a,b)=>!worlds.some(o=>Math.abs(a-o.x)<3&&b>o.z-.75&&b<o.z+3.35)
if(free(nx,z))x=nx
if(free(x,nz))z=nz
walk+=speed*m*(run||keys.has("shift")?2.3:3.3);idle=t;pose='';let goal=Math.atan2(u,-w);actor.yaw+=Math.atan2(sin(goal-actor.yaw),cos(goal-actor.yaw))*Math.min(1,dt*14)
}
h=Math.max(0,h+v*dt);v=h>0?v-11*dt:0
if(t>until)pose=!stopped&&t-idle>12500?'phone':''
if(pose==='phone')actor.yaw=.17
actor.running=m>.05&&(run||keys.has('shift'));actor.step=m>.05?sin(walk):0;actor.action=pose;actor.motion=sin(t*.012)
const W=view.clientWidth,H=view.clientHeight,S=Math.min(W/7.4,H/6.25),k=Math.min(2,devicePixelRatio)
if(c.width!==Math.floor(W*k)||c.height!==Math.floor(H*k)){c.width=W*k;c.height=H*k}
g.setTransform(k,0,0,k,0,0)
const fog=g.createLinearGradient(0,0,0,H);fog.addColorStop(0,'#050d23');fog.addColorStop(.33,'#413675');fog.addColorStop(.34,'#152342');fog.addColorStop(1,'#070c1c');g.fillStyle=fog;g.fillRect(0,0,W,H)
function point(a,b,y=0){let f=6/Math.max(.25,6+b-z);return [W/2+(a-x)*S*f,H*.29+(H*.48-y*S)*f,S*f]}
function polygon(points,fill){g.fillStyle=fill;g.beginPath();points.forEach(p=>g.lineTo(...p.slice(0,2)));g.closePath();g.fill()}
function rect(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
for(let j=0;j<80;j++){let u=(j*123.4-x*7+W*3)%W,y=H*(.12+.19*(.5+.5*cos(j*9)));rect(u,y,29,H*.36-y,'#0e1732');for(let r=y+6;r<H*.33;r+=11)rect(u+5,r,12,2,'#535d91')}
for(let j=-22;j<=22;j++)line(g,[point(j,z-3),point(j,z+40)],'#44d5ff2e')
for(let j=Math.floor(z)-3;j<z+40;j++)line(g,[point(-24,j),point(24,j)],'#668eff44')
focus=-1
worlds.slice().reverse().forEach(o=>{
let i=worlds.indexOf(o),near=Math.abs(o.x-x)<2.25&&o.z-z<3.25&&o.z>z
if(near)focus=i
o.door=clip(o.door+(near?1:-1)*(stopped?1:dt*2.5),0,1)
if(o.z<z-2.7)return
let [X,Y,K]=point(o.x,o.z),a=o.color
const box=(l,b,w,h,col)=>rect(X+l*K,Y-(b+h)*K,w*K,h*K,col)
let edge=o.x<x?2.62:-2.62
polygon([point(o.x+edge,o.z),point(o.x+edge,o.z+2.6),point(o.x+edge,o.z+2.6,4),point(o.x+edge,o.z,4)],'#111932')
box(-2.62,0,5.24,4,'#101832')
for(let side of [-1,1]){
let px=side*1.88
box(px-.48,.22,.96,2.5,'#060f21')
for(let r=0;r<16;r++)box(px-.42+r*.052,.35,.033,.12+.85*Math.abs(sin(r*4.2+clock+i)),a+'a1')
box(px-.47,1.4,.94,.02,a)
}
for(let r=0;r<16;r++)box(-2.35+.30*r,3.74,.22,.025,r%3===i%3?a:'#31425d')
box(-2.62,3.9,5.24,.09,a);box(-2.62,0,5.24,.06,a)
for(let j of [-1,1]){box(2.47*j,0,.055,4,a);for(let r=0;r<4;r++)box(1.88*j-.32,1.61+.27*r,.64,.095,r%2?a+'88':'#36476c')}
box(-1.1,0,2.2,2.59,a);box(-1.02,0,2.04,2.5,'#050b1e')
for(let j=0;j<5;j++)box(-.94+j*.18,.15+j*.13,1.88-j*.36,.04,a)
box(-1.02,0,1.01*(1-o.door),2.5,'#354470');box(.01+1.01*o.door,0,1.01*(1-o.door),2.5,'#293d68')
g.textAlign='center';g.font='bold '+Math.max(8,K*.4)+'px Arial';g.fillStyle=a;g.fillText(o.name,X,Y-K*3.15,4.85*K)
})
if(z<2.1){
let [X,Y,K]=point(0,2.25),r=(u,b,w,h,c)=>rect(X+K*u,Y-K*(b+h),K*w,K*h,c)
for(let j of [-2,2])r(j,0,.13,1.25,'#516187')
r(-2.4,1.2,4.8,.14,'#d69a75');r(-.07,1.34,.14,.38,'#7a89ad');r(-1.45,1.68,2.9,1.54,'#283259');r(-1.38,1.76,2.76,1.38,'#061527')
for(let j=0;j<11;j++)r(-1.2+.22*j,1.86,.14,.49+.4*sin(j+clock),'#5ff5dc')
for(let j=0;j<6;j++){r(-2.3+j*.12,1.35,.11,.43+.1*sin(j),colors[j]);r(-1.2+j*.4,2.88,.32,.033,colors[j])}
r(-.68,1.35,1.36,.09,'#4c7897');r(1.65,1.35,.34,.37,'#fff9e2')
}
let seat=pose==='type'?.32+.048*sin(clock*3):0
g.fillStyle='#0006';g.beginPath();g.ellipse(W/2,H*.77,S*.59,S*.14,0,0,T);g.fill()
if(seat)rect(W/2-S*.59,H*.77-S*.78,S*1.18,S*.78,'#47557b')
drawAhmed(false,actor)
let size=S*2.65,cy=H*.77-S*(1.09+h-seat+actor.step**2*(actor.running?.13:.055))
g.drawImage(hero,W/2-size/2,cy-size/2,size,size)
if(pose==='type'){
const open=clip((t-idle)/440,0,1),left=W/2-S*.65,y=cy+S*.51
rect(left-S*.07,y,S*1.44,.08*S,'#6cabcb')
rect(left,y-.77*S*open,1.3*S,.77*S*open,'#33496d')
if(open>.8){g.fillStyle='#72f5e3';g.font='bold '+S*.18+'px monospace';g.textAlign='center';g.fillText('AA',W/2,y-.29*S)}
}
if(pose==='coffee'||pose==='phone'){
let cup=pose==='coffee',y=cy-S*(cup?.32:.06)
rect(W/2-S*.14,y,S*.28,S*.34,cup?'#fae6ca':'#101324');rect(W/2-S*.115,y+.02*S,S*.23,S*(cup?.04:.26),cup?'#7e4c31':'#59f6fc')
}
let ox=W-112,oy=12
rect(ox,oy,100,116,'#070d20ec')
for(let o of worlds){rect(ox+40+o.x*3,oy+99-o.z*2,20,8,o.color)}
g.font='bold 9px monospace';g.textAlign='center';g.fillStyle='#a2e8ff';g.fillText('N  ↑',ox+50,oy+11)
rect(ox+39,oy+106,22,4,'#8a92c1');rect(ox+47+x*3,oy+102-z*2,6,6,'white')
entry.hidden=focus<0;if(focus>=0&&entry.dataset.world!==String(focus)){entry.dataset.world=focus;entry.textContent=L('Enter ','ادخل ')+names[focus]}
$('#playstate').textContent=pose==='type'?L('Typing…','يكتب…'):z<3?L('Office · ↑ Exit','المكتب · ↑ اخرج'):L('District','المدينة')+' · '+seen.size+'/'+worlds.length
}
new IntersectionObserver(([a])=>{active=a.isIntersecting;if(!active)reset()}).observe(view)
requestAnimationFrame(frame)
}
