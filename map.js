import * as T from './assets/three.js'
export function mount(el,ids,names,open,zone,ride=null){
const renderer=new T.WebGLRenderer({alpha:true,antialias:true}),canvas=renderer.domElement
renderer.setPixelRatio(Math.min(devicePixelRatio,1.65));el.prepend(canvas)
const scene=new T.Scene(),cam=new T.OrthographicCamera(-10,10,10,-10,.1,100)
scene.add(new T.HemisphereLight(0xfffaff,0xffdfc3,1.68))
let sun=new T.DirectionalLight(0xfff3df,2.04);sun.position.set(-7,13,5);scene.add(sun)
const festival=el.id==='sky'&&el.closest('.moonPark')
let fireworks=()=>{}
if(festival){
 scene.children[0].intensity=1.24;sun.color.set(0xffdfed);sun.intensity=1.7
 let rim=new T.DirectionalLight(0x83acff,1.6);rim.position.set(4,3,-6);scene.add(rim)
 const dots=new T.Group();cam.add(dots);scene.add(cam)
 const bursts=Array.from({length:4},(_,i)=>{
 const geo=new T.BufferGeometry(),v=new Float32Array(96*3),attr=new T.BufferAttribute(v,3)
 geo.setAttribute('position',attr)
 const material=new T.PointsMaterial({color:[0xffcf63,0xff93e1,0x69ffed,0xe9dbff][i],transparent:true,depthWrite:false,size:4,sizeAttenuation:false,blending:T.AdditiveBlending})
 const particles=new T.Points(geo,material);particles.frustumCulled=false;dots.add(particles)
 return {particles,material,v,attr}
 })
 const calm=matchMedia('(prefers-reduced-motion: reduce)').matches
 fireworks=t=>bursts.forEach(({particles,material,v,attr},i)=>{
 let time=calm?.51:(t/3250+i*.25)%1,u=Math.max(0,(time-.21)/.79),r=Math.min(cam.right,cam.top)*.245*(1-(1-u)**3)
 particles.position.set(cam.right*[-.67,.28,.69,-.27][i],cam.top*((i%2?.60:.46)-Math.max(0,.21-time)*2.4)-u*u*1.2,-16)
 material.opacity=1-u*u;material.size=Math.max(2,Math.min(w,h)/154)*(time<.21?1.7:1)
 for(let j=0;j<96;j++){
 let a=j*2.39996,z=1-2*j/96,d=r*Math.sqrt(1-z*z)*(j%3===0?.64:1)
 v[j*3]=Math.cos(a)*d;v[j*3+1]=Math.sin(a)*d;v[j*3+2]=r*z
 }
 attr.needsUpdate=true
 })
}

const tau=Math.PI*2,mat=new Map(),geos={s:new T.SphereGeometry(1,18,12),c:new T.CylinderGeometry(1,1,1,24),r:new T.ConeGeometry(1,1,24),b:new T.BoxGeometry(),t:new T.TorusGeometry(1,.065,8,40)}
function group(p,x,y,z){let g=new T.Group();g.position.set(x,y,z);p.add(g);return g}
function m(p,k,color,x,y,z,a,b=a,c=a){
 if(!mat.has(color))mat.set(color,new T.MeshStandardMaterial({color,roughness:.75}))
 let o=new T.Mesh(geos[k],mat.get(color));o.position.set(x,y,z);o.scale.set(a,b,c);p.add(o);return o}
let colors=['#ff6688','#8276ef','#ffab39','#18bfb3','#599bf6'],white='#fffaf2',gold='#ffcf42',green='#52be65'
m(scene,'c','#e9a05b',0,-.72,0,8.38,1.17,8.38)
m(scene,'c','#ffc980',0,-.5,0,8.46,.39,8.46)
m(scene,'c','#ffe6a7',0,-1.35,0,8.6,.32,8.6)
m(scene,'c','#4dcaca',0,-1.61,0,8.83,.22,8.83)
m(scene,'t','#e5fffc',0,-1.66,0,8.58,8.58,.22).rotation.x=1.571
;m(scene,'c',['#a2e778','#b3e890','#7ae3cb','#ffd6a1','#b4dcff','#ffd392','#b7a8ff'][zone],0,-.14,0,8.5,.38,8.5)
m(scene,'c','#ffefc6',0,.055,0,6.01,.045,6.01);m(scene,'c',green,0,.08,0,2.41,.035,2.41)
let sm=new T.MeshBasicMaterial({color:0x153748,opacity:.13,transparent:true,depthWrite:false})
let shadeGeo=new T.CircleGeometry(1,24)
function shade(p,x,y,z,a,b){let f=new T.Mesh(shadeGeo,sm);f.rotation.x=-Math.PI/2;f.scale.set(a,b,1);f.position.set(x,y,z);p.add(f);return f}
shade(scene,.6,.107,-.35,2.6,.86)
for(let k=0;k<36;k++){let a=k*tau/36
 m(scene,'b','#ffdb9a',3.45*Math.sin(a),.087,3.45*Math.cos(a),.37,.023,.16).rotation.y=a
}
for(let j=0;j<28;j++){
 let t=tau*j/28,x=(ride?8:7.45)*Math.sin(t),z=(ride?8:7.45)*Math.cos(t),h=ride?.36:.55+.21*(j%4)
 if(ride&&j%3||!ride&&z>4&&j%3)continue
 shade(scene,x+.17,.08,z-.11,.77,.5);m(scene,'c','#b77441',x,.46,z,.13,.9,.13);m(scene,'s',j%2?'#2aba89':'#84cb45',x,h+.32,z,.57,h,.57)
 for(let k=0;k<3;k++)m(scene,'s',k===1?gold:colors[j%5],x+k*.21,.23,z+.47,k===1?.22:.18)
}
if(ride)for(let j=0;j<6;j++)for(let k=0;k<3;k++)m(scene,'s','#ffffff',10*Math.sin(j*2)+k*.9,3+j%3,-9+j%2,1.45,k===1?1.15:.72,1)
const balloons=[]
for(let s of [-1,1]){
 let a=group(scene,5.8*s,8,-2)
 balloons.push(a)
 m(a,'s',s>0?'#ff759e':'#7164ed',0,0,0,1.02,1.15,1.02)
 m(a,'s',gold,0,0,0,1.05,.37,1.05)
 for(let k of [-1,1])m(a,'b','#986344',.29*k,-1.13,0,.04,.85,.04)
 m(a,'c','#ca854c',0,-1.63,0,.42,.45,.42)
}
for(let j=0;j<25;j++){
 let a=j*2.4,r=9.4+j%5
 m(scene,'s','#f4ffff',Math.sin(a)*r,-1.7,Math.cos(a)*r,.38,.05,.09)
}
let boat=group(scene,-4,-1.35,10)
m(boat,'s','#f48155',0,0,0,1,.29,.49)
m(boat,'b','#955c48',0,.85,0,.065,1.74,.065)
m(boat,'r',white,.23,.95,0,.59,1.42,.12)

let hub=group(scene,0,4.8,-.4),wheel=group(hub,0,0,0),pods=[]
for(const side of [-1,1])m(hub,'b','#7067cd',side*.86,-2.32,0,.29,5.15,.27).rotation.z=side*.38
m(wheel,'t','#fc628b',0,0,0,2.35);m(wheel,'s',gold,0,0,.1,.62,.62,.38)
for(let j=0;j<10;j++){let a=tau*j/10
 m(wheel,'b',white,0,0,0,.08,4.62,.09).rotation.z=a
 let pod=group(wheel,2.35*Math.cos(a),2.35*Math.sin(a),.27);pods.push(pod)
 m(pod,'s',colors[j%5],0,-.39,0,.5,.4,.43);m(pod,'s','#c3faff',0,-.12,0,.4,.3,.37);m(pod,'s',gold,0,.09,0,.46,.1,.4)
}
const people=group(scene,0,.18,3.3),girl=group(people,0,0,0),pet=group(scene,-1,.18,3.2)
const skin='#ffd0aa',hair='#4d2941',pink='#ff447c',mint=['#2ec8a1','#b889ea','#ff964c'][(window.parkStore.get('pet',{}).egg||0)%3]
if(!ride){shade(people,0,-.069,0,.55,.4);shade(pet,0,-.069,0,.42,.32)}
 if(!ride){people.scale.setScalar(1.12);pet.scale.setScalar(1.22)}
 let legs=[]
for(let s of [-1,1]){
 let leg=group(girl,s*.17,.55,0);legs.push(leg)
 m(leg,'c',white,0,-.2,0,.105,.42,.105);m(leg,'s',pink,0,-.42,.065,.16,.13,.22)
 m(girl,'s',skin,s*.4,.8,0,.12,.26,.12).rotation.z=s*.44
 m(girl,'s',hair,s*.48,1.85,-.14,.24)
 m(girl,'s',gold,s*.42,2.02,0,.115)
 m(pet,'s',mint,s*.18,.19,0,.18,.19,.22)
}
m(girl,'c',pink,0,1,0,.29,.59,.29);m(girl,'r',pink,0,.84,0,.49,.78,.49)
m(girl,'s',skin,0,1.57,0,.575,.54,.56);m(girl,'s',hair,0,1.69,-.085,.61,.58,.56)
m(girl,'s',hair,0,1.94,.29,.53,.235,.248)
m(pet,'s',mint,0,.52,0,.44,.46,.45);m(pet,'s',white,0,.48,.18,.35,.35,.32)
m(pet,'s',mint,0,1,.13,.5,.45,.5);m(pet,'s',mint,0,.91,.43,.42,.2,.3)
for(let i=0;i<3;i++)m(pet,'r',gold,0,1.48-.12*i,.2-i*.26,.14,.29,.14)
for(let s of [-1,1]){
 m(girl,'s',hair,s*.206,1.58,.53,.056,.083,.05);m(girl,'s','#ff8b94',s*.32,1.45,.453,.088,.045,.04)
 m(pet,'s',hair,s*.21,1.105,.565,.056,.073,.048)
}
let walking=.31,walkTo=.31,rideTime=0,track,train,merry,horses=[]
const point=(a)=>new T.Vector3(5.95*Math.sin(a),2.25+1.35*Math.cos(2*a)+.46*Math.sin(3*a),5.65*Math.cos(a))
if(ride){
 hub.visible=false
 let cart=group(scene,0,0,0);cart.add(people,pet);people.position.set(0,0,0);pet.position.set(0,0,-.91);train=cart
 if(ride.roller){
 track=new T.CatmullRomCurve3(Array.from({length:100},(_,i)=>point(i*tau/100)),true)
 for(let s of [-1,1]){
 let curve=new T.CatmullRomCurve3(track.points.map((v,i)=>v.clone().add(new T.Vector3(.51*s*Math.sin(i*tau/100),0,.51*s*Math.cos(i*tau/100)))),true)
 scene.add(new T.Mesh(new T.TubeGeometry(curve,180,.096,8,true),mat.get(gold)))
 m(cart,'b',pink,s*.56,.33,-.45,.18,.74,2.35)
 for(let z of [-1.14,.3])m(cart,'c','#564a82',s*.52,-.16,z,.2,.21,.2).rotation.z=1.57
 }
 m(cart,'b',colors[4],0,0,-.45,1.3,.28,2.36);m(cart,'b',pink,0,.32,.68,1.28,.75,.21)
 for(let j=0;j<48;j++){let a=j*tau/48,v=point(a)
 m(scene,'b',colors[1],v.x,v.y-.1,v.z,.17,.13,1.32).rotation.y=a
 if(j%2===0)m(scene,'c',colors[4],v.x,v.y/2,v.z,.115,v.y,.115)}
 }else{
 merry=group(scene,0,0,0)
 m(merry,'c',gold,0,.35,0,5.55,.46,5.55)
 m(merry,'c',pink,0,3,0,.58,6,.58)
 m(merry,'r',pink,0,6.33,0,5.77,2.12,5.77)
 m(merry,'s',gold,0,7.5,0,.43)
 for(let i=0;i<32;i++){let a=i*tau/32;m(merry,'s',i%2?white:gold,5.31*Math.sin(a),5.32,5.31*Math.cos(a),.53,.38,.53)}
 for(let i=0;i<7;i++){
 let a=i*tau/7,base=group(merry,4.22*Math.sin(a),0,4.22*Math.cos(a));base.rotation.y=a+Math.PI/2
 m(base,'c',gold,0,3,-.24,.072,5.2,.072)
 let horse=group(base,0,1.66,0);horses.push(horse)
 m(horse,'s',white,0,0,0,.49,.44,1);m(horse,'s',colors[i%5],0,.3,0,.48,.21,.57)
 m(horse,'s',white,0,.52,.72,.36,.73,.34).rotation.x=.42;m(horse,'s',white,0,1,1,.39,.37,.54)
 m(horse,'s',colors[i%5],0,.92,.62,.32,.58,.22)
 m(horse,'s',colors[i%5],0,-.12,-.97,.23,.5,.22).rotation.x=.48
 for(let s of [-1,1]){m(horse,'s',hair,s*.34,1.1,1.12,.063);m(horse,'r',white,s*.22,1.39,.88,.115,.25,.115)
 for(let z of [-.56,.56])m(horse,'c',white,s*.26,-.39,z,.105,.64,.105).rotation.x=-.45*z}
 if(i===0){horse.add(cart);cart.position.y=.38;pet.position.z=-.83;pet.scale.setScalar(.72)}
 }
 }
}
function motion(dt){
 if(ride){
 rideTime+=dt*ride.speed()
 if(track){let u=rideTime*.078%1;train.position.copy(track.getPointAt(u));train.position.y+=.36;train.lookAt(track.getPointAt((u+.01)%1).add(new T.Vector3(0,.36,0)))}
 else{merry.rotation.y=rideTime*.56;horses.forEach((p,i)=>p.position.y=1.8+.39*Math.sin(rideTime*3+i))}
 angle=rideTime*.11
 }else{
 let diff=walkTo-walking;walking+=Math.sign(diff)*Math.min(dt*1.4,Math.abs(diff))
 let a=walking,move=Math.abs(diff)>.02
 people.position.set(2.68*Math.sin(a),.18,2.68*Math.cos(a));people.rotation.y=a+(move?Math.sign(diff)*1.05:0)
 pet.position.set(2.51*Math.sin(a-.68),.18+(move?.15*Math.abs(Math.sin(a*10)):0),2.51*Math.cos(a-.68));pet.rotation.y=a-.68
 legs.forEach((l,i)=>l.rotation.x=move?Math.sin(a*10+i*Math.PI)*.64:0)
 }
}
let angle=0;motion(0)


let pins=[],targets=[],textures=[],materials=[],sprite=new T.TextureLoader().load('assets/toys.webp',()=>{textures.forEach(t=>t.needsUpdate=true);render()});sprite.colorSpace=T.SRGBColorSpace
ids.forEach((id,i)=>{
 let angle=i*tau/ids.length,g=group(scene,5.65*Math.sin(angle),.11,5.65*Math.cos(angle)),c=colors[i%5]
 g.userData.id=id;targets.push(g)
 shade(g,.25,.007,-.16,2,1.86)
 for(let side of [-1,1]){
 m(g,'s',green,side*1.38,.46,.69,.46,.4,.44)
 m(g,'s',gold,side*1.4,.77,.84,.15)
 }
 
 m(g,'c','#e6bb80',0,.09,0,1.84,.18,1.84);m(g,'c',white,0,.22,0,1.74,.19,1.74)
 m(g,'c',c,0,.98,0,1.32,1.42,1.32)
 if(id===3||id===13||id===7){m(g,'s',c,0,1.57,0,1.54,1.28,1.54);for(let side of [-1,1])m(g,'s',gold,side*.95,2.6,0,.3,.53,.3)}
 else if(id===4||id===11||id===20){for(let s of [-1,1]){m(g,'c',white,1.12*s,1.52,0,.42,2.5,.42);m(g,'r',c,1.12*s,3.12,0,.57,1.12,.57)}m(g,'r',gold,0,2.25,0,1.49,1.3,1.49)}
 else {m(g,'r',c,0,2.13,0,1.69,1.12,1.69);for(let k=0;k<12;k++)m(g,'s',k%2?white:gold,1.36*Math.sin(k*tau/12),1.63,1.36*Math.cos(k*tau/12),.39,.26,.39)}
 m(g,'c',white,0,3.22,0,.047,1.5,.047)
 m(g,'s',gold,0,3.98,0,.13)
 m(g,'b',c,.46,3.63,0,.86,.45,.075)
 m(g,'s',gold,.45,3.63,.046,.139,.14,.05)
 m(g,'c',white,0,2.26,1.45,1.23,.17,1.23).rotation.x=.95
 let icon=id<20?id:[23,20,22,17,1,24,8,4,2,6,20,23,13,21,9,14][id-20],tex=sprite.clone();textures.push(tex)
 tex.repeat.set(.199,.19);tex.offset.set(icon%5*.2, .797-Math.floor(icon/5)*.2);tex.needsUpdate=true
 if(id>=26){
 let sign=document.createElement('canvas');sign.width=sign.height=192
 let ctx=sign.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,192,192);ctx.font='132px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(['🎢','🎠','🍦','🧸','🐹','🚀','🚂','🐾','🥁','🤖'][id-26],96,102)
 tex=new T.CanvasTexture(sign);tex.colorSpace=T.SRGBColorSpace;textures.push(tex)
 }
 let material=new T.MeshBasicMaterial({map:tex});materials.push(material)
 let face=new T.Mesh(new T.CircleGeometry(1.14,32),material);face.position.set(0,2.36,1.58);face.rotation.x=-.62;g.add(face)
 let b=document.createElement('button');b.textContent=names[id];b.className='pin'+(window.parkStore.wallet().won[id]?' done':'');b.style.setProperty('--c',c);b.onclick=()=>open(id);el.append(b);pins.push(b)
})
let w,h,drag=null,raf,dead=false,last=0
function render(){
 if(dead||!w)return
 cam.position.set(Math.sin(angle)*22,21,Math.cos(angle)*22);cam.lookAt(0,ride?2:1.4,0);if(ride){
 let v=ride.roller?train.position.clone():horses[0].getWorldPosition(new T.Vector3())
 v.y+=.84
 let dir=Math.atan2(v.x,v.z)+.56
 cam.position.set(v.x+Math.sin(dir)*14,v.y+(ride.roller?7:4),v.z+Math.cos(dir)*14);cam.lookAt(v)
 }
 cam.updateMatrixWorld();balloons.forEach((a,j)=>{let x=(j?1:-1)*6.75;a.position.x=x*Math.cos(angle)-3*Math.sin(angle);a.position.z=-x*Math.sin(angle)-3*Math.cos(angle);a.visible=!ride&&(h>w*1.16||w>h*1.35);if(w>h){a.position.x*=1.42;a.position.z*=1.42;a.position.y=4.8}})
 hub.rotation.y=angle
 targets.forEach((g,i)=>{g.rotation.y=angle;let pt=g.position.clone();pt.y=-.49;pt.project(cam)
 let b=pins[i];b.style.left=Math.max(b.offsetWidth/2,Math.min(w-b.offsetWidth/2,(pt.x+1)*w/2))+'px';b.style.top=(1-pt.y)*h/2+'px';b.style.zIndex=Math.round(100-pt.z*50)})
 for(let i=0;i<pins.length;i++)for(let j=0;j<i;j++){
 let a=pins[i],b=pins[j],dy=parseFloat(a.style.top)-parseFloat(b.style.top)
 if(Math.abs(parseFloat(a.style.left)-parseFloat(b.style.left))<(a.offsetWidth+b.offsetWidth)/2+2&&Math.abs(dy)<46){
 let lower=dy>0?a:b;lower.style.top=(parseFloat(lower.style.top)+46-Math.abs(dy))+'px'
 }}
 fireworks(performance.now());renderer.render(scene,cam)
}
let ro=new ResizeObserver(()=>{w=el.clientWidth;h=el.clientHeight;let span=ride?Math.max(8*h/w,7):Math.max(18.5*h/w,17.75);cam.top=span/2;cam.bottom=-cam.top;cam.right=span*w/h/2;cam.left=-cam.right;cam.updateProjectionMatrix();renderer.setSize(w,h);render()});ro.observe(el)
function frame(t){if(dead)return;raf=requestAnimationFrame(frame);if(t-last<50||document.hidden||document.querySelector('dialog[open]'))return;motion(Math.min(.08,(t-last)/1000));last=t;balloons.forEach((a,j)=>a.position.y=8.5+j+Math.sin(t*.001+j)*.45);boat.rotation.z=.08*Math.sin(t*.002);wheel.rotation.z=t*.00019;pods.forEach(p=>p.rotation.z=-wheel.rotation.z);render()}
if(ride||!matchMedia('(prefers-reduced-motion: reduce)').matches)raf=requestAnimationFrame(frame)
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,angle,false]}
canvas.onpointermove=e=>{if(!drag)return;let dx=e.clientX-drag[0];if(Math.abs(dx)>6){drag[3]=true;angle=drag[2]-dx*5/w;render()}}
canvas.onpointercancel=()=>drag=null
canvas.onpointerup=e=>{if(!drag)return;let click=!drag[3]&&Math.abs(e.clientY-drag[1])<10;drag=null;if(!click)return
 let r=canvas.getBoundingClientRect(),ray=new T.Raycaster();ray.setFromCamera({x:2*(e.clientX-r.left)/w-1,y:1-2*(e.clientY-r.top)/h},cam)
 let hit=ray.intersectObjects(targets,true)[0];if(hit){open(hit.object.parent.userData.id);return}
 let loc=ray.ray.intersectPlane(new T.Plane(new T.Vector3(0,1,0),-.18),new T.Vector3())
 if(loc&&!ride&&loc.length()<8.8){let a=Math.atan2(loc.x,loc.z);walkTo=walking+Math.atan2(Math.sin(a-walking),Math.cos(a-walking));if(!raf){walking=walkTo;motion(0);render()}}}
return ()=>{dead=true;cancelAnimationFrame(raf);ro.disconnect();scene.traverse(o=>o.geometry?.dispose());[sm,...mat.values(),...textures,...materials,sprite].forEach(t=>t.dispose());if(festival)cam.traverse(o=>o.material?.dispose());renderer.dispose();renderer.forceContextLoss()}
}
