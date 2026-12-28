(()=>{
const c=$('#room'),g=c.getContext('2d'),portrait=document.createElement('canvas')
portrait.width=portrait.height=440
const actor={c:portrait,ctx:portrait.getContext('2d'),yaw:.08,pitch:-.13,seated:true}
let yaw=-.34,zoom=1,drag,lit=true,last=0,coffee=-999
let pins=[
 [-2.18,2.95,-.5,L('Monitor · Projects','الشاشة · المشاريع'),'projects'],
 [1.58,2.2,1.2,L('Laptop · GitHub','اللابتوب · GitHub'),'github'],
 [3.88,1.86,-.34,L('Server · Pipeline','الخادم · البيانات'),'pipeline'],
 [-3.5,4.4,-2.2,L('Books · Credentials','الكتب · الشهادات'),'cert'],
 [2.5,4.45,-2.2,L('Photo · Journey','الصورة · رحلتي'),'experience'],
 [-.57,1.86,1.2,L('Coffee break','استراحة قهوة'),'coffee'],
 [-4,2.47,.28,L('Lamp','الإضاءة'),'lamp']
]
$('#experience article:last-child').id='cert'
pins.forEach((p,i)=>{
 let pin=document.createElement('button'),b=document.createElement('button')
 pin.className='pin';pin.textContent=i+1;pin.title=pin.ariaLabel=p[3];b.className='pill';b.textContent=(i+1)+' · '+p[3]
 pin.onclick=b.onclick=()=>{
 let id=p[4]
 if(id==='github')window.open('https://github.com/ahmedagoda','_blank','noopener')
 else if(id==='coffee'){coffee=performance.now();greet()}
 else if(id==='lamp'){localStorage.cycle=cycle=document.body.classList.contains("light")?"night":"day";lighting()}
 else location.hash=id
 paint(performance.now())
 }
 $('#scene').append(pin);$('#objects').append(b);p.push(pin)
})
function paint(t){
 const day=document.body.classList.contains('light'),k=96*zoom,A=cos(yaw),B=sin(yaw),mint='#59edd5',wood='#bc8063',black='#132038'
 function P(x,y,z){let u=x*A-z*B,v=x*B+z*A;return [720+k*u,400-k*((y-2.35)*.927-v*.375),v*.927+y*.375]}
 function poly(pts,col){g.beginPath();pts.forEach(p=>g.lineTo(p[0],p[1]));g.closePath();g.fillStyle=col;g.fill()}
 function box(x,y,z,w,h,d,col){
 const q=(a,b,e)=>P(x+a*w/2,y+b*h/2,z+e*d/2),s=yaw>0?1:-1
 const side=[q(s,-1,-1),q(s,-1,1),q(s,1,1),q(s,1,-1)],top=[q(-1,1,-1),q(1,1,-1),q(1,1,1),q(-1,1,1)]
 poly(side,col);poly(side,'#030d2659');poly([q(-1,-1,1),q(1,-1,1),q(1,1,1),q(-1,1,1)],col);poly(top,col);poly(top,'#ffffff26')
 }
 g.clearRect(0,0,1440,800)
 box(0,-.2,0,9.9,.36,5.4,day?'#819ab6':'#263852')
 box(0,2.76,-2.55,9.88,5.55,.18,day?'#b8d4e5':'#263958')
 for(let x=-4.7;x<4.9;x+=.3)box(x,2.7,-2.43,.035,5.4,.03,day?'#cfe3ed':'#374866')
 box(0,5.44,-2.38,9.85,.08,.09,mint)
 // Window
 box(-.54,3.53,-2.26,3.8,3.4,.16,black)
 box(-.54,3.53,-2.14,3.58,3.2,.08,day?'#6dcff5':'#18234b')
 box(.5,4.54,-2.07,.54,.54,.04,day?'#fff09b':'#e8ecff')
 for(let i=0;i<12;i++){let h=.4+.96*Math.abs(sin(i*9));box(-2.17+i*.29,1.97+h/2,-2,.29,h,.09,day?'#4781a6':'#0c1434');for(let j=0;j<3;j++)box(-2.17+i*.29,2+j*.12,-1.93,.1,.05,.03,i%2?mint:'#ffd68b')}
 box(-.54,3.53,-1.9,.09,3.3,.08,black)
 box(-3.58,3.81,-2,1.99,.13,.7,wood)
 for(let i=0;i<7;i++){let h=.65+.25*cos(i*2);box(-4.24+i*.21,3.88+h/2,-2,.18,h,.48,[mint,'#748ff6','#ffbe68','#ef716b'][i%4])}
 box(2.68,4.06,-2.23,1.98,1.9,.13,wood);box(2.68,4.06,-2.11,1.78,1.7,.1,'#a4e4e6')
 box(2.68,3.59,-2,.99,.61,.09,black);box(2.68,4.24,-2,.72,.75,.09,'#db966a');box(2.68,4.59,-1.92,.84,.28,.09,black)
 for(let x of [2.49,2.87])box(x,4.24,-1.91,.29,.2,.04,black)
 box(0,1.57,-1,1.49,2.95,.34,black)
 drawAhmed(day,actor)
 const [ax,ay]=P(.04,2.44,-.35),sz=k*4.18
 g.drawImage(portrait,ax-sz/2,ay-sz/2,sz,sz)
 for(let x of [-3.55,2.68])for(let z of [-.6,1.19])box(x,.72,z,.19,1.4,.19,black)
 box(-.46,1.48,.3,7.55,.18,2.65,wood);box(-.46,1.44,1.64,7.5,.035,.04,mint)
 box(-2.08,1.66,-.43,1,.12,.6,black);box(-2.08,2,-.43,.16,.71,.17,black)
 box(-2.08,2.83,-.43,2.44,1.62,.16,black);box(-2.08,2.83,-.33,2.25,1.44,.05,'#0d3050')
 for(let i=0;i<9;i++){let h=.22+.72*Math.abs(sin(i*4+(stopped?0:t*.0006)));box(-3+i*.23,2.27+h/2,-.26,.13,h,.06,i%2?mint:'#859aff')}
 box(-1.87,1.61,1.08,1.68,.09,.62,black)
 for(let i=0;i<12;i++)for(let j=0;j<4;j++)box(-2.62+i*.135,1.68,.86+j*.14,.106,.043,.11,'#8599ad')
 box(1.61,1.63,.99,1.85,.1,1.1,'#859bba');box(1.61,2.23,.49,1.84,1.19,.09,black)
 for(let i=0;i<7;i++){let w=.4+.44*(1+cos(i*2));box(.89+w/2,2.63-i*.13,.56,w,.05,.04,i%3?mint:'#ffa07b')}
 box(3.99,1.29,-.34,1.37,2.58,1.94,black)
 for(let i=0;i<5;i++){box(3.99,.38+i*.46,.67,1.17,.38,.12,'#344565');box(3.74,.38+i*.46,.75,.48,.07,.02,'#132238');box(4.37,.38+i*.46,.75,.09,.09,.02,i===2?'#ffad51':mint)}
 box(-3.88,1.65,.3,.57,.12,.57,black);box(-3.88,2.15,.3,.08,1,.08,black)
 box(-3.88,2.78,.3,.66,.56,.65,day?'#f79a58':'#ffdc86')
 let [lx,ly]=P(-3.88,2.6,.3);if(!day){let gr=g.createRadialGradient(lx,ly,0,lx,ly,160);gr.addColorStop(0,'#ffcd6766');gr.addColorStop(1,'#ffcd6700');g.fillStyle=gr;g.fillRect(lx-160,ly-160,320,320)}
 let lift=Math.max(0,Math.min(1,(t-coffee)/430,(2100-t+coffee)/430)),cx=-.57+.58*lift,cy=1.82+1.22*lift,cz=1.21-.71*lift
 box(cx,cy,cz,.4,.46,.4,'#faf4dc');box(cx,cy+.24,cz,.32,.01,.32,'#5d3024');box(cx+.24,cy,cz,.13,.22,.1,'#fcf0df')
 for(let i=0;i<3;i++)box(cx+.09*sin(i*3+clock),cy+.39+i*.13,cz,.045,.1,.04,'#ffffff77')
 pins.forEach(([x,y,z,,,pin])=>{let [u,v]=P(x,y,z);pin.style.left=u/14.4+'%';pin.style.top=v/8+'%'})
}
new IntersectionObserver(([e])=>{window.roomOn=e.isIntersecting}).observe(c)
function tick(t){if(window.roomOn&&t-last>55&&(!stopped||t-coffee<2200||last===0)){paint(t);last=t}requestAnimationFrame(tick)}
paint(0);requestAnimationFrame(tick)
function turn(a){yaw=Math.max(-.79,Math.min(.79,yaw+a));paint(performance.now())}
c.onpointerdown=e=>{drag=e.clientX;c.setPointerCapture(e.pointerId)}
c.onpointermove=e=>{if(drag!=null){turn((drag-e.clientX)*.005);drag=e.clientX}}
c.onlostpointercapture=()=>drag=null
c.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();turn(e.key==='ArrowLeft'?-.1:.1)}}
theme.addEventListener('click',()=>paint(performance.now()))
})()
