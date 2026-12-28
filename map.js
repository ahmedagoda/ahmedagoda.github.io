(()=>{
const c=$('#globe'),g=c.getContext('2d'),proj=d3.geoOrthographic().translate([400,400]).scale(370).rotate([-32,-21]),path=d3.geoPath(proj,g)
const rows=[
 ['Egypt',[30,26],818,'74.01%','2023 · Up from 12% in 2004. The World Bank figure was 74.0119%, compared with 74% from the UN.'],
 ['Jordan',[36.6,31],400,'≈93%','2023 · About 19 percentage points higher than Egypt in the same year.'],
 ['DR Congo',[23,-3],180,'10.9%','2017 · An interpolated estimate between 10.1% in 2016 and 11.7% in 2018.']]
let land=[],active=0,start
function draw(){
 g.clearRect(0,0,800,800)
 const bg=g.createRadialGradient(280,190,0,400,400,380)
 bg.addColorStop(0,'#194f72');bg.addColorStop(1,'#040e26')
 function shape(obj,fill,stroke){g.beginPath();path(obj);if(fill){g.fillStyle=fill;g.fill()}g.strokeStyle=stroke;g.stroke()}
 g.lineWidth=2;shape({type:'Sphere'},bg,'#36dcca')
 g.lineWidth=.85;shape(d3.geoGraticule10(),null,'#629ecd45')
 for(const f of land)shape(f,+f.id===rows[active][2]?'#30bdad':'#206078','#69a5bd')
 rows.forEach(([,pt],i)=>{
 if(d3.geoDistance(pt,proj.invert([400,400]))>Math.PI/2)return
 const [x,y]=proj(pt)
 for(const r of [24,10]){g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fillStyle=(i===active?'#ffcf74':'#6fffea')+(r===24?'55':'ff');g.fill()}
 })
}
group('#places',rows.map(r=>r[0]),i=>{
 active=i;let [name,[lon,lat],,value,note]=rows[i]
 proj.rotate([-lon,-lat]);draw()
 $('#reading').innerHTML='<b>'+name+' · Internet access</b><strong>'+value+'</strong><p>'+note+'</p>'
})
fetch('world.json').then(r=>r.json()).then(w=>{land=topojson.feature(w,w.objects.countries).features;draw()}).catch(()=>c.parentElement.hidden=true)
function move(dx,dy){const [x,y]=proj.rotate();proj.rotate([x+dx,Math.max(-88,Math.min(88,y-dy))]);draw()}
c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);start=[e.clientX,e.clientY]}
c.onpointermove=e=>{if(start)move(e.movementX*.35,e.movementY*.35)}
c.onpointercancel=()=>start=null
c.onpointerup=e=>{
 if(start&&Math.hypot(e.clientX-start[0],e.clientY-start[1])<6){
 let pt=proj.invert([e.offsetX*800/c.clientWidth,e.offsetY*800/c.clientHeight])
 let distances=rows.map(r=>d3.geoDistance(pt,r[1])),min=Math.min(...distances)
 if(min<.12)$('#places').children[distances.indexOf(min)].click()
 }
 start=null
}
c.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();move(e.key==='ArrowRight'?8:e.key==='ArrowLeft'?-8:0,e.key==='ArrowUp'?-8:e.key==='ArrowDown'?8:0)}}
})()
