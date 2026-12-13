import {build,buildings,colors} from './neighbors.js'
import * as T from './assets/three.js'
const places=['별빛 학교','새싹 시청','소방서','시아네 집','빵집','동물병원']
const hues=['#3564b9','#10857f','#ce4048','#cb497f','#9d581d','#5a50b3']
export function mount(el,visit,neighbors=false,inside=false){
 const layout=neighbors?[0,1,2,3,5]:[0,1,2,3,4,5]
 function point(i){let slot=layout[i];return new T.Vector3((slot%3-1)*5.4,0,slot<3?-8.5:8.21)}
 const renderer=new T.WebGLRenderer({alpha:true,antialias:true}),canvas=renderer.domElement
 renderer.setPixelRatio(Math.min(window.devicePixelRatio,2))
 el.prepend(canvas)
 const scene=new T.Scene(),cam=new T.OrthographicCamera(-10,10,10,-10,.1,120)
 const light=new T.DirectionalLight(0xfff1cf,2.16)
 light.position.set(-7,13,6)
 scene.add(light,new T.HemisphereLight(0xfffbff,0xffdfc4,1.82))
 const white='#fff9e7',yellow='#ffba2c',wood='#a75634',blue='#569fda',red='#f04a56',mint='#28bfa0',ink='#363052',pink='#ff61a3'
 const mat=new Map(),geo={},fixed=new T.Group(),pickers=[],pins=[],pi=Math.PI
 scene.add(fixed)
 function group(x,y,z,p=fixed){let g=new T.Group();g.position.set(x,y,z);p.add(g);return g}
 function rounded(){
 const g=new T.BoxGeometry(1,1,1,4,4,4),a=g.attributes.position,n=g.attributes.normal
 for(let i=0;i<a.count;i++){
 let v=new T.Vector3().fromBufferAttribute(a,i),c=v.clone().clampScalar(-.39,.39),d=v.sub(c).normalize()
 n.setXYZ(i,d.x,d.y,d.z);c.addScaledVector(d,.11);a.setXYZ(i,c.x,c.y,c.z)}
 return g}
 geo.b=rounded();geo.s=new T.SphereGeometry(1,16,12);geo.c=new T.CylinderGeometry(1,1,1,24);geo.k=new T.ConeGeometry(1,1,16)
 geo.t=new T.TorusGeometry(1,.11,8,24)
 const shape=new T.Shape();shape.moveTo(-.5,0);shape.lineTo(.5,0);shape.lineTo(0,1);shape.closePath()
 geo.tri=new T.ExtrudeGeometry(shape,{depth:1,bevelEnabled:false});geo.tri.translate(0,0,-.5)
 function obj(p,k,col,x,y,z,a,b=a,c=a){
 if(!mat.has(col))mat.set(col,col==='shadow'?new T.MeshBasicMaterial({color:0x183e47,opacity:.15,transparent:true,depthWrite:false}):new T.MeshStandardMaterial({color:col,roughness:.82}))
 let o=new T.Mesh(geo[k],mat.get(col));o.position.set(x,y,z);o.scale.set(a,b,c);p.add(o);return o}
 const box=(p,...q)=>obj(p,'b',...q),ball=(p,...q)=>obj(p,'s',...q),pole=(p,...q)=>obj(p,'c',...q)
 function shade(p,x,z,w,d,y=.034){return ball(p,'shadow',x,y,z,w,.012,d)}
 function hit(p,x,y,z,w,h,d,id){let b=new T.Mesh(geo.b);b.position.set(x,y,z);b.scale.set(w,h,d);p.updateWorldMatrix(true,false);b.applyMatrix4(p.matrixWorld);b.updateMatrixWorld();b.userData.id=id;pickers.push(b)}
 function tree(x,z,k){
 let g=group(x,0,z);shade(g,.16,-.13,.71,.46);pole(g,wood,0,.55,0,.119,1.1,.119)
 if(k%3){ball(g,k%2?'#42c57c':'#7bcc3c',0,1.18,0,.62,.85,.59);ball(g,'#a2db53',-.18,1.5,.18,.38,.44,.39)}
 else for(let j=0;j<3;j++)obj(g,'k',['#1c9975','#2fbd85','#68d681'][j],0,.94+.43*j,0,.67-.11*j,1.25,.67-.11*j)}
 function bush(x,z,col){let g=group(x,.06,z);ball(g,'#49b958',0,.23,0,.57,.34,.4)
 for(let j=-1;j<=1;j++){ball(g,col,j*.31,.49-.08*Math.abs(j),.09,.135);ball(g,yellow,j*.31,.55-.08*Math.abs(j),.17,.056)}}
 function lamp(x,z){let g=group(x,0,z);pole(g,ink,0,.7,0,.065,1.4,.065);pole(g,ink,0,.18,0,.14,.36,.14);ball(g,'#fff6a6',0,1.43,0,.246);obj(g,'k',ink,0,1.67,0,.28,.23,.28)}
 if(inside){
 const p=fixed,oak='#d88f68',rose='#ea6595',lilac='#9574d4'
 box(p,oak,0,-.25,0,12.4,.46,8.6)
 for(let i=0;i<14;i++)box(p,i%2?'#ffc992':'#ffd8ab',0,-.06,-3.9+i*.6,12,.14,.596)
 box(p,'#ffb7b9',0,2.44,-4.15,12.32,5,.32)
 for(let i=-9;i<=9;i++)box(p,'#ffc7c6',i*.62,2.45,-3.98,.23,4.92,.04)
 box(p,white,0,.23,-3.95,12,.46,.13)
 box(p,rose,0,4.99,-4.15,12.45,.18,.45)
 for(let s of [-1,1]){
 box(p,'#ffabae',6.07*s,.62,0,.23,1.32,8.4)
 box(p,white,6.07*s,1.31,0,.29,.12,8.4)
 box(p,'#ffc6bf',6.07*s,2.45,-3,.23,5,2.36)
 }
 box(p,white,0,3,-3.82,3.6,2.95,.2);box(p,'#72cbf6',0,3,-3.69,3.25,2.59,.08)
 ball(p,yellow,.84,3.7,-3.62,.36,.36,.07)
 for(let j=-1;j<2;j++)ball(p,white,-.81+.33*j,3.16,-3.59,.41,j?.18:.32,.07)
 box(p,white,0,3,-3.54,.11,2.67,.1);box(p,white,0,2.79,-3.54,3.25,.11,.1)
 box(p,white,0,1.56,-3.64,3.85,.16,.51)
 for(let s of [-1,1]){
 box(p,rose,s*1.75,3,-3.4,.52,3,.35);box(p,yellow,s*1.75,2.66,-3.35,.55,.19,.4)
 }
 // Wardrobe with twin doors
 let a=group(-4.06,0,-2.85)
 box(a,lilac,0,2,0,2.98,4,1.48)
 for(let s of [-1,1]){
 box(a,'#dbbaff',s*.69,2,.76,1.31,3.7,.18)
 ball(a,yellow,s*.22,1.91,.92,.13)
 ball(a,white,s*.72,2.98,.85,.38,.39,.07)
 ball(a,pink,s*.72,2.98,.9,.24,.25,.07)}
 box(a,white,0,4,0,3.12,.19,1.61)
 hit(a,0,2,0,3,4.2,1.8,4)
 // Bed
 let d=group(4,0,-1.4)
 box(d,oak,0,.52,0,3,1,4.87);box(d,rose,0,1.32,-2.23,3.12,2.59,.35)
 box(d,white,0,1.06,0,2.96,.53,4.62);box(d,'#fff2cf',0,1.44,-1.49,2.33,.46,1.09)
 box(d,'#ff859f',0,1.25,.73,3.05,.4,3.16);box(d,white,0,1.44,-.64,3.1,.21,.39)
 for(let x of [-.89,0,.89])for(let z of [.1,1,1.9])ball(d,'#ffe9ad',x,1.45,z,.18,.03,.18)
 hit(d,0,1,0,3.1,2,4.9,11)
 // Play rug and toy bear
 ball(p,'#f77895',0,.033,1.1,3.39,.05,2.46);ball(p,'#fff5c9',0,.067,1.1,3.17,.04,2.28)
 ball(p,'#69d7ca',0,.096,1.1,2.89,.03,2.04)
 let bear=group(4.68,0,2.62)
 ball(bear,oak,0,.59,0,.61,.69,.5);ball(bear,oak,0,1.3,0,.74,.64,.55)
 for(let s of [-1,1]){ball(bear,oak,.54*s,1.76,0,.27);ball(bear,ink,.26*s,1.36,.53,.061);ball(bear,oak,.42*s,.27,.35,.32)}
 ball(bear,white,0,1.14,.52,.32,.21,.1);ball(bear,ink,0,1.23,.62,.091)
 let t=group(-4.25,0,1.45)
 pole(t,wood,0,.53,0,.23,1,.23);pole(t,oak,0,.11,0,.74,.19,.74)
 pole(t,white,0,1.07,0,1.32,.19,1.32)
 pole(t,blue,0,1.19,0,.92,.08,.92);pole(t,rose,0,1.45,0,.8,.48,.8);pole(t,white,0,1.71,0,.83,.13,.83)
 for(let i=0;i<7;i++)ball(t,red,.57*Math.cos(i*.898),1.84,.57*Math.sin(i*.898),.14,.19,.14)
 pole(t,yellow,0,2,0,.07,.5,.07);ball(t,'#ff9339',0,2.36,0,.087,.16,.087)
 hit(t,0,1.1,0,2.66,2.3,2.66,2)
 }else{
 for(let sign of [-1,1]){
 let z=sign*6.85
 box(fixed,'#e9a568',0,-.6,z,18,1.02,10.18)
 box(fixed,'#ffdb93',0,-.35,z,18.12,.42,10.26)
 box(fixed,'#9ddb68',0,-.15,z,18.15,.32,10.32)
 box(fixed,'#ffe4b2',0,.02,sign*2.69,16.6,.05,1.22)
 for(let x of [-7.72,7.72])box(fixed,'#ffe4b2',x,.02,z,1.16,.05,9.44)
 for(let x of [-5.4,0,5.4])box(fixed,'#ffe4b2',x,.02,z,1.31,.06,9.55)
 for(let x of [-8.48,8.48,-2.72,2.72]){tree(x,z+.6,Math.round(x*2));tree(x,z-1.45,Math.abs(Math.floor(x)));bush(x,z+1.71,pink)}
 for(let x of [-6.55,-3.9,3.9,6.55])bush(x,z+1.74,white)
 for(let x of [-7.02,-1.67,1.67,7.02])lamp(x,sign*2.12)
 }
 box(fixed,'#ffe4b2',0,.023,11.07,16.12,.05,1.1)
 for(let k=0;k<19;k++){let x=-8.2+k*.9;box(fixed,'#fffad4',x,.063,11.06,.52,.02,.15)}
 for(let x of [-7.2,-3.6,3.6,7.2]){let z=-11.04;tree(x,z,Math.floor(x));tree(x+.8,z,1)}
 for(let sign of [-1,1]){
 let z=sign*4.34
 for(let x of [-6.5,-2.7,2.7,6.5]){
 bush(x,z,sign===1?pink:white)
 for(let k=-2;k<=2;k++)box(fixed,white,x+k*.26,.3,z+.44,.16,.63,.112)
 box(fixed,white,x,.29,z+.51,1.41,.1,.07)
 }
 for(let x of [-1.15,1.15]){bush(x,z,red)}
}
function bridge(x,col,id){
 let g=group(x,0,0)
 for(let j=-8;j<=8;j++){
 let z=j*.273,y=.061+.45*Math.cos(z*.69)
 box(g,j%2?'#ffd295':'#ffdeaa',0,y-.084,z,1.93,.17,.279).rotation.x=.31*Math.sin(z*.69)
 for(let s of [-1,1]){
 box(g,col,.916*s,y+.61,z,.105,.123,.31).rotation.x=.31*Math.sin(z*.69)
 box(g,col,.916*s,y-.12,z,.152,.25,.31).rotation.x=.31*Math.sin(z*.69)
 if(j%2===0){pole(g,col,.916*s,y+.26,z,.07,.7,.07);ball(g,yellow,.916*s,y+.73,z,.103)}
 }}
 hit(g,0,.36,0,2.15,1.2,4.3,id)}
 bridge(-4.5,'#ec4853',6);bridge(4.5,'#3872c9',7)
 function pane(g,x,y,z,w=.63,h=.68){
 box(g,white,x,y,z,w+.14,h+.14,.14);box(g,'#72bee2',x,y,z+.083,w,h,.08)
 box(g,white,x,y,z+.131,.05,h,.045);box(g,white,x,y+.07,z+.131,w,.054,.045)
 box(g,'#d6f8ff',x-w*.21,y+h*.24,z+.13,w*.29,.046,.035).rotation.z=.61
 for(let j=-1;j<=1;j++){let q=x+j*w*.36;ball(g,'#399d6c',q,y-h*.5,z+.25,.124,.1,.106);ball(g,j?pink:yellow,q,y-h*.5+.065,z+.314,.073)}
 
 box(g,'#ffebbd',x,y-h*.5-.07,z+.13,w+.24,.105,.24)}
 function roof(g,w,h,z,y,col){
 obj(g,'tri',white,0,y,0,w,h,z)
 let tilt=Math.atan2(h,w/2),len=Math.hypot(h,w/2)+.32
 for(let s of [-1,1]){
 let a=group(s*w/4,y+h/2+.105,0,g);a.rotation.z=-s*tilt
 box(a,col,0,0,0,len,.24,z+.42)
 for(let k=-3;k<=3;k++)box(a,col,0,.148,k*z/7,len-.05,.088,.10)}
 box(g,col,0,y+h+.12,0,.24,.2,z+.54)}
 function disk(g,col,x,y,z,r){let o=pole(g,col,x,y,z,r,.12,r);o.rotation.x=pi/2}
 function clock(g,y,z){
 disk(g,wood,0,y,z,.53);disk(g,white,0,y,z+.09,.445)
 box(g,ink,0,y+.125,z+.18,.064,.28,.065);box(g,ink,.105,y-.054,z+.18,.28,.063,.065).rotation.z=-.45}
 function door(g,c){box(g,white,0,.68,1.31,1.07,1.38,.23);box(g,c,0,.66,1.46,.86,1.31,.15)
 box(g,'#afe8f8',0,.94,1.55,.53,.45,.065);ball(g,yellow,.28,.55,1.58,.076)
 box(g,'#fff6d3',0,.094,1.67,1.42,.19,.52)}
 function flag(g,y,col){pole(g,wood,0,y+.47,0,.04,1,.04);box(g,col,.41,y+.73,0,.82,.46,.084);ball(g,yellow,0,y+1,0,.095)}
 ;(neighbors?buildings:places).forEach((label,i)=>{
 let {x,z}=point(i),g=group(x,0,z)
 let col=[blue,mint,red,pink,'#eb7a38','#8870d8'][i]
 let h=[2.55,2.52,2.66,1.88,1.95,2.4][i]
 shade(g,.22,-.12,2.56,1.75)
 if(neighbors){
 build(i,g,{obj,box,ball,pole,group,roof,door,pane,disk})
 h=[2.58,2.47,2.78,2.72,3.47][i]
 }else{
 box(g,['#ffc958','#ffe5b6','#ff9c73','#ffb8cc','#ffdb87','#eee5ff'][i],0,h/2+.05,0,4.04,h,2.54)
 box(g,col,0,.23,0,4.14,.33,2.62)
 if(i!==2)door(g,col)
 for(let side of [-1,1]){
 box(g,white,side*1.93,h*.51,1.28,.147,h-.15,.16)
 for(let k=0;k<2;k++)box(g,white,side*2.03,h*.49,k*.95-.46,.11,.87,.74)
 for(let k=0;k<2;k++){let a=k*.95-.46;box(g,'#59a4c4',side*2.1,h*.49,a,.094,.69,.58);box(g,white,side*2.156,h*.49,a,.05,.7,.05)}
 if(i!==2){let x=side*.69;pole(g,ink,x,1.18,1.49,.027,.38,.027);ball(g,'#ffe080',x,1.36,1.51,.112,.144,.112);pole(g,col,x,1.5,1.5,.125,.06,.125)}
 }
 if(i===4||i===3){for(let j=-4;j<=4;j++){let c=j%2?white:col;box(g,c,j*.414,1.78,1.55,.425,.1,.67).rotation.x=.34;ball(g,c,j*.414,1.63,1.87,.21,.155,.097)}}
 
 if(i!==1&&i!==2)for(let s of [-1,1])pane(g,1.29*s,1.02,1.31,.78,.74)
 if(i===0){
 box(g,col,0,h+.07,0,4.43,.3,2.9)
 for(let s of [-1,1])pane(g,1.3*s,2.03,1.31,.91,.57)
 box(g,white,0,2.48,.47,1.45,2.08,1.94)
 clock(g,2.84,1.51);let top=group(0,0,.47,g);roof(top,1.65,.78,2,3.41,col);flag(top,4.63,red)
 }else if(i===1){
 box(g,mint,0,h,0,4.51,.28,3.02)
 for(let x of [-1.76,-.83,.83,1.76]){pole(g,white,x,1.35,1.5,.154,2.04,.154);for(let y of [.37,2.31])box(g,white,x,y,1.5,.46,.22,.42)}
 for(let s of [-1,1])pane(g,1.29*s,1.27,1.31,.55,1.17)
 for(let j=0;j<2;j++)box(g,white,0,.1+j*.17,1.65-j*.16,4.35-j*.22,.18,.95-j*.14)
 pole(g,white,0,2.99,0,1.13,.76,1.13);ball(g,mint,0,3.32,0,1.31,1.08,1.31)
 obj(g,'tri',white,0,2.57,1.52,4.33,.97,.29);disk(g,yellow,0,2.95,1.71,.256);flag(g,4.36,pink)
 }else if(i===2){
 box(g,red,0,h,0,4.37,.33,2.88)
 for(let s of [-1,1]){box(g,white,s*.94,1,1.34,1.75,1.94,.25);box(g,ink,s*.94,.93,1.5,1.49,1.65,.14)
 let car=group(s*.94,.53,1.59,g);box(car,red,0,0,0,1.18,.69,1.25);box(car,red,0,.5,.13,1.15,.62,.9);box(car,'#acf0ff',0,.52,.6,.94,.37,.08)
 for(let a of [-1,1]){ball(car,yellow,a*.39,0,.63,.122);box(car,ink,.43*a,-.25,.32,.24,.39,.56)}
 box(car,white,0,-.14,.64,.9,.1,.09);ball(car,blue,0,.9,.11,.18)}
 box(g,white,1.24,3.11,-.21,1.01,1.6,1.31);box(g,red,1.24,3.93,-.21,1.21,.25,1.52);pane(g,1.24,3.33,.47,.48,.43)
 box(g,red,0,2.23,1.38,3.91,.53,.22);for(let x of [-1.45,0,1.45])ball(g,yellow,x,2.23,1.52,.135)
 }else if(i===3){
 roof(g,4.19,1.39,2.68,h,col);box(g,'#ef776d',1.36,2.86,-.51,.55,1.48,.56);box(g,white,1.36,3.63,-.51,.73,.2,.71)
 disk(g,pink,0,2.4,1.38,.418);disk(g,'#b6ecfb',0,2.4,1.46,.31)
 for(let s of [-1,1])bush(x+s*1.29,z+1.55,yellow)
 }else if(i===4){
 box(g,wood,0,2.03,0,4.35,.29,2.83)
 for(let j=-5;j<=5;j++){let c=j%2?white:col;box(g,c,j*.381,1.97,1.59,.395,.18,.98).rotation.x=.34;ball(g,c,j*.381,1.76,2.02,.194,.18,.128)}
 ball(g,'#d9792d',0,2.72,0,1.48,.66,.7);for(let j=-1;j<=1;j++)ball(g,'#ffe5a2',j*.59,2.97,.49,.122,.386,.11).rotation.z=-.46
 }else{
 box(g,col,0,h+.08,0,4.45,.34,2.86);box(g,white,0,2.74,.6,1.71,1.74,1.65)
 box(g,red,0,2.78,1.49,1.19,.38,.16);box(g,red,0,2.78,1.49,.38,1.19,.16)
 for(let x of [-1.32,1.32])box(g,mint,x,1.7,1.48,1.16,.15,.57)
 }
 }
 hit(g,0,h*.65,0,4.29,h*1.38,3.31,i)
 let b=document.createElement('button');b.className='place';b.textContent=label;b.style.setProperty('--tone',(neighbors?colors:hues)[i]);b.onclick=()=>visit(i);el.append(b);pins.push([b,new T.Vector3(x,.05,z+2.19)])
 })

 if(neighbors){for(let x of [-1.48,1.48]){tree(x,8.5,1);bush(x,9.5,pink);bush(x,7.33,yellow)}}
 }
 // Draw identical parts together on mobile.
 const batches=new Map()
 fixed.updateMatrixWorld(true)
 fixed.traverse(o=>{if(!o.isMesh)return;let key=o.geometry.uuid+o.material.uuid;if(!batches.has(key))batches.set(key,[]);batches.get(key).push(o)})
 for(let parts of batches.values()){let o=new T.InstancedMesh(parts[0].geometry,parts[0].material,parts.length);parts.forEach((p,i)=>o.setMatrixAt(i,p.matrixWorld));scene.add(o)}
 scene.remove(fixed)
 const kid=group(0,.07,2.72,scene),feet=[]
 const stepGirl=siaDoll(kid,(p,x=0,y=0,z=0)=>group(x,y,z,p),ball)
  shade(kid,0,0,.49,.31,0)
 const duck=group(0,-.67,0,scene)
 ball(duck,yellow,0,.04,0,.45,.25,.28);ball(duck,yellow,.24,.31,0,.25)
 ball(duck,'#fb8030',.47,.29,0,.17,.06,.133);ball(duck,ink,.32,.37,.221,.04)
 for(let i=0;i<3;i++)ball(duck,white,-.61-i*.32,0,.1*i,.18,.04,.045)
 if(inside){duck.visible=false;kid.position.set(0,.14,1.25)}
 kid.scale.setScalar(1.12);let time=0,raf,last=0,dead=false,w,h,mag=1,angle=-.095,drag,focus=0,queue=[],phase=0
 let reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 function walk(index){
 let x=index===6?-4.5:4.5,z=kid.position.z,side=z<0?-1:1
 queue=[]
 if(Math.abs(z)<2.68){queue.push([kid.position.x,2.7*side])}
 queue.push([x,side*2.7],[x,-side*2.7],[0,-side*2.7])
 if(reduced){kid.position.set(0,.07,-side*2.7);queue=[]}
 focus=0;mag=1;render()
 }
 function render(){
 if(dead||!w||!h)return
 let span=inside?Math.max(13.35*h/w,9.85):Math.max(20.8*h/w,22.8)/mag
 cam.top=span/2;cam.bottom=-cam.top;cam.right=span*w/h/2;cam.left=-cam.right
 let fx=focus?focus.x:0,fz=focus?focus.z:0
 if(inside){cam.position.set(1.8,19,26);cam.lookAt(0,1.95,0)}else{cam.position.set(fx+26*Math.sin(angle),focus?20:28,fz+26*Math.cos(angle));cam.lookAt(fx,1.1,fz)}cam.updateProjectionMatrix();cam.updateMatrixWorld()
 for(let [b,v] of pins){let pt=v.clone().project(cam);b.hidden=!!focus||Math.abs(pt.x)>.96||Math.abs(pt.y)>.94
 b.style.left=Math.min(w-b.offsetWidth/2-2,Math.max(b.offsetWidth/2+2,(pt.x+1)*w/2))+'px';b.style.top=(1-pt.y)*h/2+'px'}
 renderer.render(scene,cam)
 }
 function frame(t){if(dead)return;raf=requestAnimationFrame(frame);if(document.hidden||document.querySelector('dialog[open]')||t-last<(queue.length?33:84))return
 let dt=Math.min(.1,(t-last)/1000);last=t;time+=dt
 if(!reduced){duck.position.x=8*Math.sin(time*.18);duck.position.z=.21*Math.cos(time*1.2);duck.rotation.y=Math.cos(time*.18)>0?0:pi}
 let moving=queue.length>0
 if(queue.length){
 let [x,z]=queue[0],p=kid.position,dx=x-p.x,dz=z-p.z,d=Math.hypot(dx,dz),step=Math.min(dt*4.1,d)
 if(d>.001){kid.rotation.y=Math.atan2(dx,dz);p.x+=dx*step/d;p.z+=dz*step/d}
 p.y=inside?.14:.072+(Math.abs(p.z)<=2.29?.45*Math.cos(p.z*.69):0)
 phase+=dt*12;feet.forEach((leg,j)=>leg.rotation.x=Math.sin(phase+j*pi)*.55)
 if(d<=step+.001){queue.shift();if(!queue.length){kid.rotation.y=0;feet.forEach(f=>f.rotation.x=0)}}
 }
 stepGirl(time,moving);if(inside?moving:!reduced||queue.length)render()
 }
 let ro=new ResizeObserver(()=>{w=el.clientWidth;h=el.clientHeight;renderer.setSize(w,h);render()});ro.observe(el)
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,angle,false]}
 canvas.onpointermove=e=>{if(drag&&!inside){let dx=e.clientX-drag[0];if(Math.abs(dx)>6){drag[3]=true;angle=Math.max(-.265,Math.min(.265,drag[2]-dx*1.45/w));render()}}}
 canvas.onpointercancel=()=>drag=null
 canvas.onpointerup=e=>{if(!drag)return;let tap=!drag[3]&&Math.abs(e.clientY-drag[1])<12;drag=null;if(!tap||focus)return
 let r=canvas.getBoundingClientRect(),ray=new T.Raycaster();ray.setFromCamera({x:2*(e.clientX-r.left)/w-1,y:1-2*(e.clientY-r.top)/h},cam)
 let hit=ray.intersectObjects(pickers,false)[0]?.object
 if(inside){
 if(hit){visit(hit.userData.id);return}
 let pt=ray.ray.intersectPlane(new T.Plane(new T.Vector3(0,1,0),-.14),new T.Vector3())
 if(pt&&Math.abs(pt.x)<6&&Math.abs(pt.z)<4.2){
 let x=T.MathUtils.clamp(pt.x,-2,1.92),z=T.MathUtils.clamp(pt.z,-2.7,3.44)
 if(reduced){kid.position.set(x,.14,z);render()}else queue=[[x,z]]
 }
 return}
 if(hit){let id=hit.userData.id;id<6?visit(id):walk(id)}}
 raf=requestAnimationFrame(frame)
 return {walk,atHome(){kid.position.set(-5.4,.07,10.48);render()},zoom(i){if(i===null){focus=0;mag=1;angle=-.095}else{focus=point(i);mag=neighbors&&i===4?2.31:2.69;angle=-.2}render()},
 destroy(){dead=true;cancelAnimationFrame(raf);ro.disconnect();for(let g of Object.values(geo))g.dispose();for(let a of mat.values())a.dispose();for(let p of pickers)p.material.dispose();scene.traverse(o=>{if(o.isInstancedMesh)o.dispose()});renderer.dispose();renderer.forceContextLoss()}}
}

