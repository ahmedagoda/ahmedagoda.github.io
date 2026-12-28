let gaze=0,lookY=0,mood=0
function drawAhmed(light,actor=orb){
const {c,ctx:g,yaw,pitch}=actor,w=c.width,h=c.height,k=Math.min(w/32,h/32),t=clock-waveAt
const cheering=performance.now()<(window.partyUntil||0),stride=actor.step||0,boost=actor.running?1.4:1
const bob=.085*sin(clock*2.6)-.48*stride*stride*boost-(cheering?.48*Math.abs(sin(clock*8)):0),turn=yaw+gaze*.22+.045*sin(clock*1.6),A=cos(turn),B=sin(turn),C=cos(pitch+lookY*.11),D=sin(pitch+lookY*.11)
let parts=[]
g.globalCompositeOperation='source-over';g.globalAlpha=1;g.clearRect(0,0,w,h)
function proj(x,y,z){let X=A*x+B*z,Z=A*z-B*x;return [w/2+k*X,h*.51+k*(C*y-D*Z),Z*C+y*D]}
function path(points,fill,edge,size=1){
g.beginPath();points.forEach(p=>g.lineTo(p[0],p[1]));g.closePath()
if(fill){g.fillStyle=fill;g.fill()}
if(edge){g.strokeStyle=edge;g.lineWidth=size;g.stroke()}
}
const center=h*.51+12.65*k*C
if(!actor.seated)for(let j=0;j<3;j++){
g.beginPath();g.ellipse(w/2,center,k*(11.7-j*1.6),k*(1.58-j*.2),0,0,T)
g.fillStyle=light?'#208fad12':'#014a741c';g.fill()
g.strokeStyle=light?'#087f9760':['#527aff50','#29bcdc9c','#49fddd'][j];g.lineWidth=k*.065;g.stroke()
}
if(!actor.seated)for(let j=0;j<40;j++){
let a=2.4*j,r=k*(10+4*sin(j*7)),x=w/2+r*cos(a),y=h*.49+r*sin(a)+k*.55*sin(j+clock)
g.fillStyle=light?'#08789566':j%3?'#30d5e488':'#818bf5ba';g.fillRect(x,y,k*.116,k*.116)
}
let skin=['#e2a077','#bc7856','#fac195'],dark=['#201f29','#14141e','#373643'],tee=['#1c1e26','#101219','#30333e'],jean=['#858790','#5d6069','#999ca3'],shoe=['#f8fbff','#ccd3df','#fff']
if(actor.style){skin=actor.style.skin;tee=actor.style.tee;dark=actor.style.dark}
function block(x,y,z,W,H,L,colors,detail,pose=p=>p,priority=0){
const P=(a,b,c)=>proj(...pose([x+a*W/2,y+b*H/2,z+c*L/2]))
let p=P(0,0,0)
parts.push([p[2]+priority,()=>{
for(let [a,b,e,f,col,isFront] of [
[[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1],colors[0],true],
[[1,-1,-1],[-1,-1,-1],[-1,1,-1],[1,1,-1],colors[1]],
[[1,-1,1],[1,-1,-1],[1,1,-1],[1,1,1],colors[1]],
[[-1,-1,-1],[-1,-1,1],[-1,1,1],[-1,1,-1],colors[1]],
[[-1,-1,-1],[1,-1,-1],[1,-1,1],[-1,-1,1],colors[2]],
[[-1,1,1],[1,1,1],[1,1,-1],[-1,1,-1],colors[1]]
]){
let [o,u,v,q]=[a,b,e,f].map(r=>P(...r))
if((u[0]-o[0])*(q[1]-o[1])-(u[1]-o[1])*(q[0]-o[0])<=0)continue
path([o,u,v,q],col,'#0c142735',k*.04)
if(isFront&&detail){
g.save();g.transform((u[0]-o[0])/W,(u[1]-o[1])/W,(q[0]-o[0])/H,(q[1]-o[1])/H,o[0],o[1])
detail((x,y,w,h,color)=>{g.fillStyle=color;g.fillRect(x,y,w,h)});g.restore()
}
}
}])
}
for(let side of [-1,1]){
const leg=([x,y,z])=>[x,y-Math.max(0,-stride*side)*(y-6)*.22*boost-(actor.action==='type'?Math.max(0,y-6)*.36:0),z+stride*side*(y-6)*.48*boost+(actor.action==='type'?2:0)]
block(side*2.09,8.63,0,4.1,6.1,4.42,jean,r=>{
r(.22,.7,.21,4.5,'#747680');r(3.65,.6,.18,4.6,'#95979e');r(.46,4.25,1.85,.24,'#777982');r(0,5.43,4.1,.4,'#676973')
},leg)
block(side*2.09,11.88,.53,4.13,1.45,5.6,shoe,r=>{r(0,1.01,4.13,.13,'#ced4dc');r(1,0,2,.14,'#dce2ec')},leg,1)
}
block(0,2.55,0,8.8,8.65,5.15,tee,r=>{
r(0,8.07,8.8,.32,'#13151c');r(.27,5.55,.24,2.4,'#272933');r(8.23,4.89,.25,3,'#14161b')
r(2.53,0,3.74,1.92,'#101119');r(3.12,1.87,2.56,.36,'#101119')
r(2.91,0,2.98,1.64,'#b76c50');r(3.39,1.58,2.02,.32,'#b76c50')
})
const face=r=>{
const hair=dark[0],frame='#11131b',beard='#865043'
r(0,0,12,1.08,hair)
for(let x of [0,11.24])r(x,1,.76,2.95,hair)
for(let j=0;j<10;j++)r(1+j,.7,1,.37+.42*(1+cos(j*.64+.63)),hair)
for(let x of [1.6,7.6]){
r(x-.06,2.91-(mood?.32:0),3,.45,hair);r(x+.24,2.69,2.18,.3,hair)
if(actor.photo||((clock%5.75<5.58)&&(clock%3.45<3.32))){
r(x,4.64,2.86,1.19,'#fff6ed');r(x+.32,4.38,2.21,.28,'#fff6ed')
x+=gaze*.5;r(x+.65,4.35+lookY*.21,1.55,1.62,'#503127');r(x+.83,4.5+lookY*.21,1.18,1.35,'#18141b');r(x+.8,4.49+lookY*.21,.47,.47,'#fff');x-=gaze*.5
}else r(x,5.1,2.8,.29,hair)
r(x-.12,6.99,1.4,.29,'#dd886d')
}
r(5.23,6.09,1.55,.72,'#ba6d50');r(5.42,5.96,1.14,.52,'#f8b78a')
if(!actor.style?.hair){for(let x of [0,11.45])r(x,3.6,.55,6.4,beard)
for(let x of [.5,10.85])r(x,7.94,.65,2.06,beard)
for(let x of [1.11,10.12])r(x,8.72,.77,1.28,beard)
r(1.86,9.31,8.28,.69,beard);r(4,7.33,4,.28,'#a36550')
r(3.67,7.64,4.66,.55,'#854436');r(4.03,8.09,3.94,.53,'#854436')
r(4.01,7.76,3.98,.26,'#ffefe4');r(4.45,8,3.1,.27,'#ffefe4');r(4.8,8.49,2.4,.25,'#d07a65')
if(mood===1||cheering||actor.photo){r(3.25,7.38,.85,.58,beard);r(7.9,7.38,.85,.58,beard);r(4.1,7.8,3.8,.5,'#fff')}
if(mood===2){r(3.2,7.3,5.6,1.5,skin[0]);r(5.3,7.42,1.4,1.23,beard)}
if(mood===3){r(3.2,7.28,5.6,1.56,skin[0]);r(4.6,7.91,2.7,.27,beard);r(6.8,7.65,.73,.29,beard);r(1.7,2.38,2.35,.36,hair)}
}else{r(4.3,7.65,3.4,.55,'#b74e68');r(4.8,7.78,2.4,.19,'#ffd6db');r(1.2,6.85,1.6,.35,'#dc8890');r(9.1,6.85,1.6,.35,'#dc8890');for(let x of [1.5,7.5])r(x,4.2,2.9,.24,'#241723')}
if(window.aaTalking||window.speechSynthesis?.speaking){
const open=.42+.72*Math.abs(sin(performance.now()*.016))
r(3.4,7.28,5.2,1.6,skin[0]);r(4.38,7.49,3.22,open,'#692f32');r(4.48,7.49,3,.2,'#fff');r(5,7.32+open,2,.2,'#f59087')
}
if(actor.style?.noFrames)return
for(let x of [.56,6.44]){
r(x+.35,3.48,4.3,3.34,'#93d4fd19')
for(let y of [3.43,6.51])r(x+.27,y,4.46,.39,frame)
for(let q of [x,x+4.61]){
r(q,3.79,.39,2.82,frame)
for(let y of [3.62,6.38])r(q+(q===x?.11:-.11),y,.39,.36,frame)
}
r(x+.54,3.5,3.64,.08,'#505362')
r(x+.54,4.13,.32,.68,'#ffffff88');r(x+.85,3.98,.38,.25,'#ffffff88')
}
r(5.5,4.19,1,.4,frame);r(0,4.04,.69,.44,frame);r(11.3,4.04,.7,.44,frame)
}
const tilt=(mood===3?.17:0)+(mood===2?-.18:0)+.065*sin(clock*1.8)+.035
const head=([x,y,z])=>[x*cos(tilt)-(y+6)*sin(tilt),-6+x*sin(tilt)+(y+6)*cos(tilt)+bob,z]
block(0,-6.1,0,12,10,9.2,skin,face,head,1.4)
if(actor.playing)block(0,-8,-4.41,12.16,7.6,1.18,dark,null,head,1.8)
if(actor.style?.hair){const long=actor.style.hair==='long';block(0,long?-2.4:-4.3,-4.9,12.5,long?17:12,2,dark,null,head,-.5);for(const side of [-1,1])block(side*5.95,long?-2.5:-4.2,1,1.25,long?15:11,7.8,dark,null,head,2.2)}
block(0,-11,0,12.45,2.55,9.65,dark,null,head,2)
for(let i=0;i<6;i++){
const rise=[.4,1,1.54,1.77,1.2,.37][i]
block(-5.15+i*2.03,-11.88-rise*.5,.24,2.21,rise+.68,8.52,dark,null,head,2.4)
}
block(.22,-12.15,4.18,6.6,1.36,1.48,dark,null,head,2.55)
for(let side of [-1,1]){
block(side*6.05,-6.85,2.33,.24,.46,4.62,['#13151e','#13151e','#34343d'],null,head,1.78)
block(side*6.18,-5.3,0,1.04,2.5,1.98,skin,null,head)
block(side*5.93,-8.91,-.6,.52,3.23,8.03,dark,null,head,1.65)
}
let wave=t<3.5?Math.min(1,t*2.4,(3.5-t)*2.4):0
for(let s of [-1,1]){
const lift=cheering?1:actor.playing?(s===1&&actor.action==='wave'?1:0):s===1?(reduced.matches?1:wave):0
const a=.12+.035*sin(clock*2)+1.71*lift,b=a+lift*(.86+.39*sin(t*8.2))
if(actor.playing&&(['type','phone'].includes(actor.action)||s===1&&['coffee','glasses'].includes(actor.action))){
const y=({type:2,coffee:-3,glasses:-6,phone:0})[actor.action]+(actor.action==='type'?actor.motion*s*.56:0),x=s*(actor.action==='glasses'?5.6:2.35)
block(s*5.4,.8,1,3,4.1,4.5,tee)
for(let i=0;i<=5;i++){let f=i/5;block(s*5.4*(1-f)+x*f,2*(1-f)+y*f,2+4*f,1.86,2.1,1.94,skin,null,undefined,.2)}
continue
}
const joint=([x,y,z])=>[s*(5.59+y*sin(a))+x*cos(a),-.08+y*cos(a)-s*x*sin(a),z+.14+.25*y*lift-stride*s*y*.46*boost]
const elbow=joint([0,3.05,0])
const fore=([x,y,z])=>[elbow[0]+s*y*sin(b)+x*cos(b),elbow[1]+y*cos(b)-s*x*sin(b),elbow[2]+z+.21*y*lift+(actor.running?.9:.3)*Math.abs(stride)*y]
block(0,1.13,0,3.18,4.25,4.32,tee,null,joint)
block(0,3.06,0,3.2,.42,4.35,['#262933','#161821','#343641'],null,joint,.07)
block(0,1.41,0,2.71,3.32,3.54,skin,null,fore,.04)
block(0,3.93,0,2.84,2.08,3.65,skin,null,fore,.16)
if(lift>.5)block(-1.46,3.68,.85,.88,1.42,1.56,skin,null,fore,.32)
}
parts.sort((a,b)=>a[0]-b[0]).forEach(p=>p[1]())
}