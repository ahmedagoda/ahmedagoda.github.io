const arabic=localStorage.language==='ar',L=(en,ar)=>arabic?ar:en
document.documentElement.lang=L('en','ar');document.documentElement.dir=L('ltr','rtl')
$('#lang').textContent=L('العربية','English')
$('#lang').onclick=()=>{localStorage.language=L('ar','en');location.reload()}
let cycle=localStorage.cycle||'night'
function lighting(){
 let h=new Date().getHours()
 mode(cycle==='day'||cycle==='auto'&&h>=6&&h<18)
 theme.textContent=cycle==='auto'?L('◐ Auto','◐ تلقائي'):cycle==='day'?L('☀ Day','☀ نهار'):L('☾ Night','☾ ليل')
 theme.ariaLabel=theme.textContent;dirty=true
}
theme.onclick=()=>{localStorage.cycle=cycle=({auto:'day',day:'night',night:'auto'})[cycle];lighting()}
lighting();setInterval(lighting,60000)
let audioCtx,soundOn=false
function tone(freq=560){
 if(!soundOn||!window.AudioContext)return
 audioCtx??=new AudioContext();audioCtx.resume()
 const o=audioCtx.createOscillator(),g=audioCtx.createGain(),t=audioCtx.currentTime
 o.frequency.value=freq;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.04,t+.009);g.gain.exponentialRampToValueAtTime(.0001,t+.165);o.connect(g).connect(audioCtx.destination);o.start();o.stop(t+.18)
}
function soundLabel(){$('#sound').textContent=soundOn?L('Sound on','الصوت يعمل'):L('Sound off','صامت');$('#sound').setAttribute('aria-pressed',soundOn)}
soundLabel();$('#sound').onclick=()=>{soundOn=!soundOn;soundLabel()}
let magnet
document.addEventListener('pointermove',e=>{
 let b=e.target.closest('.btn,.pill')
 if(magnet&&magnet!==b)magnet.style.translate=''
 if(!b||e.pointerType!=='mouse'||reduced.matches||stopped)return
 let r=b.getBoundingClientRect();b.style.translate=(e.clientX-r.left-r.width/2)*.09+'px '+(e.clientY-r.top-r.height/2)*.18+'px';magnet=b
})
document.addEventListener('pointerout',e=>{if(magnet&&!magnet.contains(e.relatedTarget))magnet.style.translate=''})
const tasks=[L('Wave to Ahmed','حيّي أحمد'),L('Explore the desk','استكشف المكتب'),L('Visit three countries','زر الدول الثلاث'),L('Explore four pipeline stages','استكشف مراحل البيانات الأربع'),L('Select three skills','اختر ثلاث مهارات'),L('Open all six projects','افتح المشاريع الستة')]
const limits=[1,1,3,4,3,6],progress=JSON.parse(localStorage.tour7||'[[],[],[],[],[],[]]')
const score=()=>tasks.filter((_,i)=>progress[i].length>=limits[i]).length
function badge(){$('#awards').textContent='🏆 '+score()+'/6';$('#awards').ariaLabel=L('Achievements','الإنجازات')+' '+score()+'/6'}
badge()
let dismiss7
function unlock(i,k=0){
 let a=progress[i];if(a.includes(k)||a.length>=limits[i])return
 a.push(k);localStorage.tour7=JSON.stringify(progress);badge()
 if(a.length!==limits[i])return
 greet();tone(880)
 let n=$('#notice');n.textContent='🏆 '+(score()===6?L('Universe complete!','أنجزت كل التحديات!'):tasks[i]);n.hidden=false
 clearTimeout(dismiss7);dismiss7=setTimeout(()=>n.hidden=true,2600)
}
$('#awards').onclick=()=>{
 $('#heading').textContent=L('Your achievements','إنجازاتك')
 $('#content').innerHTML='<p>'+L('Saved on this device.','محفوظة على هذا الجهاز.')+'</p>'+tasks.map((t,i)=>'<li>'+(progress[i].length===limits[i]?'🏆 ':'○ ')+t+' · '+progress[i].length+'/'+limits[i]+'</li>').join('')
 $('#panel').showModal()
}
document.addEventListener('click',e=>{
 let b=e.target.closest('button,a,#orb');if(!b)return
 tone()
 if(b.matches('#orb,.hello,#guide'))unlock(0)
 if(b.matches('.pin,#objects button,#objects a'))unlock(1)
 if(b.closest('#places'))unlock(2,all('#places button').indexOf(b))
 if(b.closest('#stages'))unlock(3,all('#stages button').indexOf(b))
 if(b.matches('#tools button,.planet'))unlock(4,b.textContent)
 if(b.matches('.project'))unlock(5,cards.indexOf(b))
})
