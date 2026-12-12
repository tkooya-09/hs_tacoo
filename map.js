import * as T from './assets/three.js'
export function mount(el,ids,names,open,zone){
const renderer=new T.WebGLRenderer({alpha:true,antialias:true}),canvas=renderer.domElement
renderer.setPixelRatio(Math.min(devicePixelRatio,1.65));el.prepend(canvas)
const scene=new T.Scene(),cam=new T.OrthographicCamera(-10,10,10,-10,.1,100)
scene.add(new T.HemisphereLight(0xfffaff,0xffebdd,2))
let sun=new T.DirectionalLight(0xfff3df,2.1);sun.position.set(5,12,7);scene.add(sun)
const tau=Math.PI*2,mat=new Map(),geos={s:new T.SphereGeometry(1,18,12),c:new T.CylinderGeometry(1,1,1,24),r:new T.ConeGeometry(1,1,24),b:new T.BoxGeometry(),t:new T.TorusGeometry(1,.065,8,40)}
function group(p,x,y,z){let g=new T.Group();g.position.set(x,y,z);p.add(g);return g}
function m(p,k,color,x,y,z,a,b=a,c=a){
 if(!mat.has(color))mat.set(color,new T.MeshStandardMaterial({color,roughness:.75}))
 let o=new T.Mesh(geos[k],mat.get(color));o.position.set(x,y,z);o.scale.set(a,b,c);p.add(o);return o}
let colors=['#ff6688','#8276ef','#ffab39','#18bfb3','#599bf6'],white='#fffaf2',gold='#ffcf42',green='#52be65'
m(scene,'c','#f7be78',0,-.84,0,8.4,1.4,8.4);m(scene,'c',['#a2e778','#b3e890','#7ae3cb','#ffd6a1','#b4dcff'][zone],0,-.14,0,8.5,.38,8.5)
m(scene,'c','#ffefc6',0,.055,0,5.9,.035,5.9);m(scene,'c',green,0,.08,0,3.65,.035,3.65)
for(let j=0;j<28;j++){
 let t=tau*j/28,x=7.45*Math.sin(t),z=7.45*Math.cos(t),h=.55+.21*(j%4)
 if(z>4&&j%3)continue
 m(scene,'c','#b77441',x,.46,z,.13,.9,.13);m(scene,'s',j%2?'#2aba89':'#84cb45',x,h+.32,z,.57,h,.57)
 for(let k=0;k<3;k++)m(scene,'s',k===1?gold:white,x+k*.18,.2,z+.4,.15)
}
for(let j=0;j<6;j++)for(let k=0;k<3;k++)m(scene,'s','#ffffff',10*Math.sin(j*2)+k*.9,3+j%3,-9+j%2,1.45,k===1?1.15:.72,1)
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

let hub=group(scene,0,4,0),wheel=group(hub,0,0,0),pods=[]
for(const side of [-1,1])m(hub,'b','#7067cd',side*.72,-1.8,0,.27,3.95,.27).rotation.z=side*.38
m(wheel,'t','#fc628b',0,0,0,2.35);m(wheel,'s',gold,0,0,.1,.62,.62,.38)
for(let j=0;j<10;j++){let a=tau*j/10
 m(wheel,'b',white,0,0,0,.08,4.62,.09).rotation.z=a
 let pod=group(wheel,2.35*Math.cos(a),2.35*Math.sin(a),.27);pods.push(pod)
 m(pod,'s',colors[j%5],0,-.39,0,.5,.4,.43);m(pod,'s','#c3faff',0,-.12,0,.4,.3,.37);m(pod,'s',gold,0,.09,0,.46,.1,.4)
}
let pins=[],targets=[],textures=[],materials=[],sprite=new T.TextureLoader().load('assets/toys.webp',()=>{textures.forEach(t=>t.needsUpdate=true);render()});sprite.colorSpace=T.SRGBColorSpace
ids.forEach((id,i)=>{
 let angle=i*tau/ids.length,g=group(scene,5.65*Math.sin(angle),.11,5.65*Math.cos(angle)),c=colors[i%5]
 g.userData.id=id;targets.push(g)
 m(g,'c','#e6bb80',0,.09,0,1.84,.18,1.84);m(g,'c',white,0,.22,0,1.74,.19,1.74)
 m(g,'c',c,0,.98,0,1.32,1.42,1.32)
 if(id===3||id===13||id===7){m(g,'s',c,0,1.57,0,1.54,1.28,1.54);for(let side of [-1,1])m(g,'s',gold,side*.95,2.6,0,.3,.53,.3)}
 else if(id===4||id===11||id===20){for(let s of [-1,1]){m(g,'c',white,1.12*s,1.52,0,.42,2.5,.42);m(g,'r',c,1.12*s,3.12,0,.57,1.12,.57)}m(g,'r',gold,0,2.25,0,1.49,1.3,1.49)}
 else {m(g,'r',c,0,2.13,0,1.69,1.12,1.69);for(let k=0;k<12;k++)m(g,'s',k%2?white:gold,1.36*Math.sin(k*tau/12),1.63,1.36*Math.cos(k*tau/12),.39,.26,.39)}
 m(g,'s',gold,0,2.87,0,.24)
 m(g,'c',white,0,2.26,1.45,1.23,.17,1.23).rotation.x=.95
 let icon=id<20?id:[23,20,22,17,1,24][id-20],tex=sprite.clone();textures.push(tex)
 tex.repeat.set(.199,.19);tex.offset.set(icon%5*.2, .797-Math.floor(icon/5)*.2);tex.needsUpdate=true
 let material=new T.MeshBasicMaterial({map:tex});materials.push(material)
 let face=new T.Mesh(new T.CircleGeometry(1.14,32),material);face.position.set(0,2.36,1.58);face.rotation.x=-.62;g.add(face)
 let b=document.createElement('button');b.textContent=names[id];b.className='pin';b.style.setProperty('--c',c);b.onclick=()=>open(id);el.append(b);pins.push(b)
})
let angle=0,w,h,drag=null,raf,dead=false,last=0
function render(){
 if(dead||!w)return
 cam.position.set(Math.sin(angle)*22,21,Math.cos(angle)*22);cam.lookAt(0,1.4,0);cam.updateMatrixWorld();balloons.forEach((a,j)=>{let x=(j?1:-1)*6.1;a.position.x=x*Math.cos(angle)-3*Math.sin(angle);a.position.z=-x*Math.sin(angle)-3*Math.cos(angle);a.visible=h>w*1.18})
 hub.rotation.y=angle
 targets.forEach((g,i)=>{g.rotation.y=angle;let pt=g.position.clone();pt.y=-.64;pt.project(cam)
 let b=pins[i];b.style.left=Math.max(b.offsetWidth/2,Math.min(w-b.offsetWidth/2,(pt.x+1)*w/2))+'px';b.style.top=(1-pt.y)*h/2+'px';b.style.zIndex=Math.round(100-pt.z*50)})
 for(let i=0;i<pins.length;i++)for(let j=0;j<i;j++){
 let a=pins[i],b=pins[j],dy=parseFloat(a.style.top)-parseFloat(b.style.top)
 if(Math.abs(parseFloat(a.style.left)-parseFloat(b.style.left))<(a.offsetWidth+b.offsetWidth)/2+2&&Math.abs(dy)<46){
 let lower=dy>0?a:b;lower.style.top=(parseFloat(lower.style.top)+46-Math.abs(dy))+'px'
 }}
 renderer.render(scene,cam)
}
let ro=new ResizeObserver(()=>{w=el.clientWidth;h=el.clientHeight;let span=Math.max(17.6*h/w,16.8);cam.top=span/2;cam.bottom=-cam.top;cam.right=span*w/h/2;cam.left=-cam.right;cam.updateProjectionMatrix();renderer.setSize(w,h);render()});ro.observe(el)
function frame(t){if(dead)return;raf=requestAnimationFrame(frame);if(t-last<50||document.hidden||document.querySelector('dialog[open]'))return;last=t;balloons.forEach((a,j)=>a.position.y=8.5+j+Math.sin(t*.001+j)*.45);boat.rotation.z=.08*Math.sin(t*.002);wheel.rotation.z=t*.00019;pods.forEach(p=>p.rotation.z=-wheel.rotation.z);render()}
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)raf=requestAnimationFrame(frame)
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,angle,false]}
canvas.onpointermove=e=>{if(!drag)return;let dx=e.clientX-drag[0];if(Math.abs(dx)>6){drag[3]=true;angle=drag[2]-dx*5/w;render()}}
canvas.onpointercancel=()=>drag=null
canvas.onpointerup=e=>{if(!drag)return;let click=!drag[3]&&Math.abs(e.clientY-drag[1])<10;drag=null;if(!click)return
 let r=canvas.getBoundingClientRect(),ray=new T.Raycaster();ray.setFromCamera({x:2*(e.clientX-r.left)/w-1,y:1-2*(e.clientY-r.top)/h},cam)
 let hit=ray.intersectObjects(targets,true)[0];if(hit)open(hit.object.parent.userData.id)}
return ()=>{dead=true;cancelAnimationFrame(raf);ro.disconnect();scene.traverse(o=>o.geometry?.dispose());[...mat.values(),...textures,...materials,sprite].forEach(t=>t.dispose());renderer.dispose();renderer.forceContextLoss()}
}
