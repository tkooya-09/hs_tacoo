async function toyRoom(game,classic){
const ticket=serial,extra=game>=36
let attempts=0,helps=0,totalAnswers=0,firstAnswers=0;const daily=game>=50,dayStart=SiaDay.dayNum(),social=game>=44&&!daily;const title=daily?SiaDay.labels[game-50]:social?Bloom.scenes[game-44][1]:names[game]||['동물 먹이 주기','바다 친구 찾기','피자 굽기','햄버거','과일주스','공항 여행','섬 드라이브','사진 짝 맞추기'][game-36]
const forest=[3,6,12,13,17,19,21,22,23,24,25,36].includes(game),blue=[7,9,18,30,37,41,42].includes(game),space=[15,31,34,35].includes(game)
root.className='toyroom '+(forest?'grass':blue?'blue':space?'cosmos':'peach')
root.innerHTML='<header><button id="trBack">‹ 동산</button><h1>'+title+'</h1><button id="trStar" class="gold">⭐ '+wallet().stars+'</button></header><div class="trMsg"><strong id="say" aria-live="polite">놀이를 준비해요</strong><b id="count3"></b></div><div id="stage3"></div><div id="picks3"></div><footer><button id="turn3" aria-label="시점 돌리기">↻ 시점</button><button onclick="render()">다시 하기</button><button id="old3">원래 놀이</button><button id="all3">전체 놀이</button></footer>'
$('#trBack').onclick=()=>{if(extra)location.hash=game===36?'zoo':game===37?'sea':game<41?'cafe':game===43?'album':'';else home()}
$('#all3').onclick=()=>{list=true;location.hash=''}
$('#old3').onclick=classic;$('#trStar').onclick=()=>{SiaDay.stop();shop()}
let T,gl
const host=$('#stage3'),bar=$('#picks3'),msg=$('#say'),score=$('#count3')
try{T=await import('./assets/three.js');if(serial!==ticket)return
gl=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true})}
catch(e){if(ticket===serial){msg.textContent='3D를 열 수 없어요. 원래 놀이를 눌러 주세요.'}return}
let cv=gl.domElement;host.append(cv);gl.setPixelRatio(Math.min(1.55,devicePixelRatio))
const S=new T.Scene(),camera=new T.OrthographicCamera(-6,6,5,-5,.1,90),ray=new T.Raycaster()
camera.position.z=25;S.add(new T.HemisphereLight(0xfffcff,0xffdfec,1.32))
let sun=new T.DirectionalLight(0xfff8dd,1.77);sun.position.set(-5,9,10);S.add(sun)
gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFSoftShadowMap
sun.castShadow=true;sun.shadow.mapSize.set(768,768);Object.assign(sun.shadow.camera,{left:-8,right:8,top:8,bottom:-8,near:.5,far:33});sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.035;sun.shadow.bias=-.0006
let rim=new T.DirectionalLight(0xc9eeff,1.12);rim.position.set(4,2,-4);S.add(rim)
const pi=Math.PI,tau=pi*2,C=[0xff5477,0xff9935,0xffd441,0x36c99e,0x4998fa,0x9868ed,0xff85be],W=0xfff9ee,D=0x332745,B=0x955132,L=0x58bf56
const hue=forest?0x98df7a:blue?0x7cdeec:space?0x6352ad:0xffc7aa
const side=f=>[-1,1].forEach(f),mats=new Map(),geos=new Map(),textures=new Map()
let hot=[],moves=[],raf,last=0,time=0,locked=false,dead=false,drag=null,angle=0,aim=0,phase=0
function node(p,x=0,y=0,z=0){const o=new T.Group();p.add(o);o.position.set(x,y,z);return o}
const world=node(S),board=node(world)
function make(p,g,c,x,y,z,a=1,b=a,d=a){
 if(!mats.has(c))mats.set(c,c?.isMaterial?c:new T.MeshStandardMaterial({color:c,roughness:.63}))
 let o=new T.Mesh(g,mats.get(c));o.position.set(x,y,z);o.scale.set(a,b,d);o.castShadow=o.receiveShadow=!o.material.isMeshBasicMaterial;p.add(o);return o
}
function geo(k,f){if(!geos.has(k))geos.set(k,f());return geos.get(k)}
function ball(p,c,x,y,z,a,b=a,d=a){return make(p,geo('orb',()=>new T.SphereGeometry(1,16,11)),c,x,y,z,a,b,d)}
function box(p,c,x,y,z,a,b,d,r=Math.min(a,b,d)*.24){
 let g=geo([a,b,d,r].join(':'),()=>{
 let g=new T.BoxGeometry(a,b,d,4,4,4),v=g.attributes.position,n=g.attributes.normal
 let h=new T.Vector3(a/2-r,b/2-r,d/2-r),l=h.clone().negate()
 for(let j=0;j<v.count;j++){let u=new T.Vector3().fromBufferAttribute(v,j),q=u.clone().clamp(l,h),dir=u.sub(q).normalize();q.addScaledVector(dir,r);v.setXYZ(j,q.x,q.y,q.z);n.setXYZ(j,dir.x,dir.y,dir.z)}
 return g})
 return make(p,g,c,x,y,z)
}
function disk(p,c,x,y,z,r,h=.28,top=1){let o=make(p,geo('c'+top,()=>new T.CylinderGeometry(top,1,1,32)),c,x,y,z,r,h,r);o.rotation.x=pi/2;return o}
function hoop(p,c,x,y,z,r,w=.09){return make(p,geo('r'+w,()=>new T.TorusGeometry(1,w,10,44)),c,x,y,z,r)}
function star(p,c,x,y,z,r){
 let g=geo('star',()=>{let f=new T.Shape();for(let i=0;i<10;i++){let a=i*pi/5,q=i%2?.53:1;f[i?'lineTo':'moveTo'](q*Math.sin(a),q*Math.cos(a))}f.closePath();return new T.ExtrudeGeometry(f,{depth:.22,bevelThickness:.07,bevelSize:.06,bevelSegments:3})})
 return make(p,g,c,x,y,z,r)
}
function ink(p,t,x,y,z,w,h=.58,color='#302c57',pic=null){
 let key=pic||t+'_'+color+'_'+w+'_'+h
 if(!textures.has(key)){
 let can=document.createElement('canvas'),ctx=can.getContext('2d');can.width=Math.max(128,Math.round(180*w/h));can.height=180
 let tx=new T.CanvasTexture(can);tx.colorSpace=T.SRGBColorSpace
 if(pic){let img=new Image();img.onload=()=>{if(dead)return;let s=Math.min(img.width,img.height);ctx.drawImage(img,(img.width-s)/2,(img.height-s)/2,s,s,0,0,can.width,180);tx.needsUpdate=true};img.src=pic}
 else{ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=color;ctx.font='900 140px system-ui,sans-serif';ctx.fillText(t,can.width/2,86,can.width*.95)}
 textures.set(key,new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false}))
 }
 return make(p,geo('label',()=>new T.PlaneGeometry()),textures.get(key),x,y,z,w,h,1)
}
function eyes(p,y,z,r=.27){
 side(s=>{ball(p,D,s*r,y,z,.104,.132,.087);ball(p,0x9a5944,s*r,y-.035,z+.05,.082,.087,.056);ball(p,D,s*r,y,z+.08,.074,.09,.037);ball(p,W,s*r-.022,y+.042,z+.116,.033);ball(p,W,s*r+.031,y-.05,z+.108,.014);ball(p,0xff8f91,s*(r+.13),y-.16,z-.045,.095,.05,.034)})
 ball(p,D,0,y-.12,z+.075,.06,.04,.04)
}
function model(p,k,x,y,z,r=1,c=null){
 let g=node(p,x,y,z);g.scale.setScalar(r)
 let col=c??C[k%7]
 if(k===0||k===1||k===2||k===3||k===4||k===5||k===6){
 const skin=c??[0xffb342,W,0x59d39b,0xff9678,0xb389ff,0x8bd2ff,0xffda4b][k]
 if(k===0||k===1||k===4||k===5){
 side(s=>{ball(g,skin,s*.42,-.59,.35,.164,.144,.17);for(let f=-1;f<=1;f++)ball(g,0xffbfaa,s*.42+f*.066,-.577,.519,.024)})
 }
 if(k===0)for(let j=0;j<10;j++)ball(g,0xe86d27,.69*Math.sin(tau*j/10),.69*Math.cos(tau*j/10),0,.32)
 side(s=>{if(k===1){ball(g,W,s*.38,.72,0,.24,.62,.22);ball(g,C[6],s*.38,.82,.17,.13,.41,.09)}
 else if(k===2||k===6){for(let j=-1;j<=1;j++)ball(g,0xffb533,j*.4,.71-Math.abs(j)*.11,0,.19,.26,.18)}
 else if(k===3){shapeEar(s)}
 else{ball(g,k===5?D:skin,s*.57,.55,.04,.276);ball(g,k===5?D:C[6],s*.57,.55,.22,.15)}})
 function shapeEar(s){let a=disk(g,skin,s*.47,.68,0,.36,.64,.02);a.rotation.x=0;a.rotation.z=-.25*s}
 ball(g,skin,0,0,0,.81,.72,.63);eyes(g,.035,.599)
 if(k===1||k===4){side(s=>ball(g,C[0],.52+s*.101,.53,.39,.14,.105,.081));ball(g,gold,.52,.53,.49,.069)}
 if(k===3){side(s=>{for(let j=0;j<2;j++)box(g,B,s*.57,-.118-j*.09,.433,.277,.022,.024).rotation.z=s*(.14-j*.27)})}
 if(k===2||k===6){ball(g,0xffe4aa,0,-.27,.55,.41,.24,.22);side(s=>ball(g,D,s*.11,-.24,.76,.033))}
 }else if(k===7){ball(g,col,0,0,0,.63,.61,.59);ball(g,B,0,.64,0,.064,.23,.06);ball(g,L,.22,.72,0,.27,.115,.11).rotation.z=.4}
 else if(k===8){for(let i=0;i<6;i++){let a=i*pi/3;ball(g,col,.52*Math.sin(a),.52*Math.cos(a),0,.29,.36,.2).rotation.z=-a}ball(g,gold,0,0,.16,.34)}
 else if(k===9){ball(g,col,0,0,0,.75,.49,.42);side(s=>ball(g,col,-.76,s*.21,0,.25,.19,.12).rotation.z=-s*.65);ball(g,W,.3,.07,.36,.147);ball(g,D,.338,.08,.483,.078);ball(g,W,-.16,.01,.405,.085,.34,.04)}
 else if(k===10){side(s=>{ball(g,col,s*.48,.31,0,.38,.59,.13).rotation.z=-.6*s;ball(g,col,s*.38,-.38,0,.31,.37,.12);ball(g,W,s*.56,.44,.12,.12);ball(g,0xffd870,s*.4,-.39,.12,.079)});ball(g,D,0,0,.12,.116,.53,.11)}
 else if(k===11){star(g,col,0,0,0,.86)}
 else if(k===12){box(g,col,0,.26,0,1.22,1.22,.72);box(g,0x28345e,0,.31,.37,.99,.64,.25);side(s=>{ball(g,0x81ffff,s*.22,.32,.5,.085);ball(g,D,s*.29,-.55,0,.21,.27,.22)});ball(g,gold,0,.95,0,.14)}
 else if(k===13){ball(g,col,0,0,0,.67,.9,.58);ball(g,W,-.26,.38,.48,.1,.19,.06);ball(g,col,0,-.94,0,.13,.12,.1)}
 else if(k===14){box(g,col,0,-.15,0,1.67,.67,.68);box(g,W,.03,.29,0,1.13,.58,.57);side(s=>{box(g,0x6ccbea,s*.25,.32,.28,.4,.31,.07);disk(g,D,s*.5,-.46,.32,.26);disk(g,W,s*.5,-.46,.48,.11)})}
 else if(k===15){box(g,W,0,-.16,0,1.4,1.16,.7);box(g,B,0,-.42,.4,.39,.66,.12);let roof=disk(g,col,0,.6,0,1.06,.9,.04);roof.rotation.x=0}
 else if(k===16){ball(g,W,0,0,0,.44,.86,.39);ball(g,col,0,.64,0,.36,.43,.33);disk(g,0x4cbde8,0,.12,.4,.24);side(s=>ball(g,col,s*.43,-.48,0,.2,.39,.18));ball(g,gold,0,-.91,0,.2,.36,.2)}
 else if(k===17){ball(g,col,0,.02,0,.62,.8,.6);for(let j=-1;j<2;j++)ball(g,W,j*.31,j%2?.31:-.17,.54,.105)}
 else if(k===18){box(g,col,0,0,0,1.65,.34,.26);side(s=>{ball(g,col,s*.68,.18,0,.24);ball(g,col,s*.68,-.18,0,.24)})}
 else if(k===19){ball(g,col,0,-.14,0,.62,.55,.55);ball(g,gold,.08,.27,.24,.3,.48,.25);ball(g,col,-.22,.35,0,.28,.56,.25).rotation.z=.36}
 else if(k===20){shapePlus()}
 function shapePlus(){box(g,col,0,0,0,1.5,.44,.26);box(g,col,0,0,0,.44,1.5,.28)}
 return g
}
const gold=C[2]
box(world,space?0x342c68:forest?0x319473:blue?0x209fc4:0xea8972,0,0,-.65,11.95,9.2,.84,.33)
box(world,hue,0,0,-.18,11.84,9.09,.46,.12)
for(let j=0;j<4;j++)disk(world,W,(j%2?1:-1)*5.54,(j>1?1:-1)*4.16,.02,.084,.055)
const walkBase=node(world),decor=node(walkBase),party=node(walkBase)
walkBase.rotation.x=pi/2
const up=(p,c,x,y,z,r,h=1,top=1)=>{let m=disk(p,c,x,y,z,r,h,top);m.rotation.x=0;return m}
const navy=0x244467,salmon=0xff7363,teal=0x17ae9f,leaf=0x269969,cream=0xffefcc
const snack=[2,5,10,15,28,38,39,40].includes(game),fair=[4,9,14,26,27,29,34].includes(game),coast=[7,18,37,41].includes(game)
const mainColor=snack?0xec4867:space?0x6453bf:forest?0x1fa99c:coast?0x2389ca:fair?0xae5cea:C[game%6],accent=C[(game+2)%6]
let lawn=space?0x514391:coast?0x39bbe2:forest?0x7ecf73:fair?0xbdb7fc:0x76d6b4
S.background=new T.Color(lawn)
box(decor,lawn,0,-1.4,0,64,1,62)
box(decor,space?0x7665aa:coast?0xffdf97:0xffdfac,0,-.59,0,18.7,.99,16.3,.45)
box(decor,space?0x8b7bc2:0xffefc4,0,-.289,0,17.94,.45,15.72,.21)
for(let i=-5;i<=5;i++)for(let s of [-1,1])box(decor,i%2?cream:W,i*1.47,-.055,6.64*s,1.41,.052,1.19)
for(let s of [-1,1])for(let j=-3;j<=3;j++)box(decor,W,7.37*s,-.055,j*1.55,1.34,.052,1.46)
function cabin(x,z,c,scale,style){
 let b=node(decor,x,-.16,z);b.scale.setScalar(scale);b.rotation.y=-x*.042
 const facade=style===2?0xffc6d2:0xffe5a6
 box(b,facade,0,1.45,0,4.65,3,3.21)
 box(b,cream,0,.24,0,4.9,.48,3.41)
 box(b,W,0,2.93,0,5.16,.28,3.72)
 for(let j=0;j<5;j++){
 let a=box(b,j%2?c:mainColor,0,3.07+j*.243,0,5.36-j*.39,.37,4-j*.55)
 if(!j)for(let i=-5;i<=5;i++)ball(b,i%2?W:c,i*.451,2.76,1.91,.253,.229,.29)
 }
 box(b,B,1.51,4,-.66,.48,1.3,.53);box(b,W,1.51,4.61,-.66,.61,.21,.65)
 for(let s of [-1,1]){
 let X=s*1.49
 box(b,W,X,1.61,1.62,1.12,1.4,.23);box(b,0x489abb,X,1.63,1.76,.91,1.15,.09)
 box(b,cream,X,1.63,1.83,.072,1.15,.09);box(b,cream,X,1.69,1.83,.93,.075,.09)
 box(b,B,X,.95,1.88,1.19,.26,.45)
 for(let j=-1;j<=1;j++){ball(b,leaf,X+j*.36,1.15,1.99,.23,.21,.22);ball(b,j===0?gold:salmon,X+j*.36,1.25,2.16,.14)}
 box(b,W,s*2.19,1.56,1.61,.18,2.82,.19)
 box(b,0xb5e2eb,s*2.32,1.71,0,.14,1.02,1.34)
 }
 box(b,W,0,1.15,1.65,1.37,2.37,.35);box(b,c,0,1.045,1.82,1.12,2.08,.23)
 ball(b,navy,0,1.46,1.96,.36,.36,.045);ball(b,0x9ceafa,0,1.46,1.99,.282,.282,.04)
 ball(b,gold,.34,.87,2,.079)
 box(b,0xa26a46,0,.13,2.11,1.71,.22,.71)
 if(style===2||fair){
 for(let s of [-1,1]){up(b,cream,s*2.13,1.95,.88,.52,3.92);up(b,c,s*2.13,4.45,.88,.72,1.53,.035);ball(b,gold,s*2.13,5.24,.88,.141)}
 }
 let sign=node(b,0,3.67,1.89);disk(sign,c,0,0,0,.76,.28);hoop(sign,gold,0,0,.14,.688,.093)
 if(style===1)star(sign,W,0,0,.24,.53)
 else model(sign,style===2?8:11,0,0,.26,.51,style===2?W:gold)
}
cabin(0,-10.06,mainColor,1.16,game%3)
side(s=>{cabin(s*7.8,-9.83,s>0?accent:teal,.91,s>0?2:0)
 cabin(s*10.77,-3.36,s<0?mainColor:accent,.84,s===1?1:2)
 for(let z of [0,2.8,5.6,8.4]){
 let x=s*(10.24+Math.sin(z+game)*.44)
 let b=node(decor,x,-.8,z)
 up(b,B,0,1.46,0,.24,2.92)
 if(coast){for(let i=0;i<6;i++){let f=node(b,0,3.21,0);f.rotation.y=i*pi/3;ball(f,leaf,0,0,.68,.36,.17,.93).rotation.x=.32}}
 else{ball(b,forest?leaf:space?0x9182ef:0x20b881,0,2.6,0,1.21,1.61,1.18);ball(b,space?0xc862de:0x73d764,.43,3.46,.19,.82,1.06,.9)
 for(let j=0;j<3;j++)ball(b,j%2?salmon:gold,j*.54-.62,2.8+.41*Math.cos(j*4),1.04,.18)}
 for(let i=0;i<3;i++)ball(b,leaf,i*.65-.76,.77,.12,.57,.63,.61)
 }
 for(let z of [-5.5,5.3]){
 let b=node(decor,s*8.44,0,z);up(b,navy,0,1,0,.083,2);up(b,gold,0,.2,0,.18,.4)
 ball(b,0xffed9b,0,2,0,.329,.403,.329);up(b,navy,0,2.42,0,.44,.38,.08);ball(b,gold,0,2.67,0,.09)
 }
})
for(let i=0;i<38;i++){
 let x=(i%2?1:-1)*(9.46+(i%5)*.18),z=9*Math.sin(i*3.75)
 ball(decor,leaf,x,.15,z,.33,.29,.36);ball(decor,C[i%7],x,.42,z,.155)
}
for(let i=-4;i<=4;i++){
 let a=i*.78;ball(decor,leaf,a,-.18,8.37,.55,.46,.62)
 ball(decor,i%2?gold:C[0],a,.18,8.42,.16)
}
const placard=node(decor,0,1.07,-7.18)
box(placard,navy,0,0,0,5.23,1.03,.21);box(placard,mainColor,0,0,.086,5.08,.91,.18)
ink(placard,title,0,0,.186,4.54,.77,'white')
placard.rotation.x=-.39
side(s=>up(decor,B,s*1.73,.51,-7.38,.075,1.07))
function batchVillage(){
 decor.updateWorldMatrix(true,true)
 let inv=decor.matrixWorld.clone().invert(),batches=new Map()
 decor.traverse(o=>{if(!o.isMesh||o.material.transparent)return;let id=o.geometry.uuid+o.material.uuid;if(!batches.has(id))batches.set(id,[]);batches.get(id).push(o)})
 for(let list of batches.values())if(list.length>1){
 const inst=new T.InstancedMesh(list[0].geometry,list[0].material,list.length)
 list.forEach((o,i)=>{inst.setMatrixAt(i,new T.Matrix4().multiplyMatrices(inv,o.matrixWorld));o.removeFromParent()})
 inst.castShadow=inst.receiveShadow=true;decor.add(inst)
 }}
batchVillage()
const walker=node(party,0,0,5.64),hero=node(walker),pose=siaDoll(hero,node,ball,game%2?0xf24b86:0xff6971)
const pet=node(party,-1.62,.71,5.66),face=model(pet,game%7,0,0,0,.68)
const fur=[0xffb342,W,0x59d39b,0xff9678,0xb389ff,0x8bd2ff,0xffda4b][game%7]
face.position.y=.35;face.rotation.x=-.24
ball(pet,fur,0,-.26,0,.35,.42,.31);ball(pet,W,0,-.24,.22,.245,.271,.132)
side(s=>{ball(pet,fur,s*.32,-.21,.09,.131,.19,.132).rotation.z=s*.57;ball(pet,fur,s*.187,-.567,.091,.154,.14,.193)})
ball(pet,gold,0,-.094,.355,.085)
const trace=up(party,0xffbb30,0,.034,0,.42,.05),shadow=up(party,0xedba88,0,.027,0,.542,.028)
trace.visible=false
const coins=[[-6.98,1.28],[6.98,-1.28],[1.84,-5.56]].map(([x,z],i)=>{
 const g=node(party,x,.8,z);star(g,gold,0,0,0,.46);hoop(g,W,0,0,.06,.59,.056);return g})
let stamps=get('walkStamp'+game,0)
function badgeCount(){return coins.reduce((n,g,i)=>n+((stamps>>i)&1),0)}
const mode=$('#turn3')
host.insertAdjacentHTML('beforeend','<div id="roomPad" aria-label="이동 조이스틱"><span>▲</span><span>◀</span><span>▶</span><span>▼</span><b></b></div><button id="roomAct">손 뻗기</button><button id="roomGems"></button><div id="roomHint" aria-live="polite"></div>')
const pad=$('#roomPad'),knob=pad.lastChild,act=$('#roomAct'),gems=$('#roomGems'),notice=$('#roomHint')
const keys=new Set(),dir=['ArrowUp','ArrowDown','ArrowLeft','ArrowRight']
let view=0,target=null,stick=null,sx=0,sz=0,arm=0,until=0,nearest=null,seated=false,rideUpdate=null,autoStamp=false
const position=walker.position,cap=(x,l)=>Math.max(-l,Math.min(l,x))
function note(s){notice.textContent=s;until=time+2.25}
function stampText(){gems.textContent='⭐ '+badgeCount()+' / 3';coins.forEach((g,i)=>g.visible=!(stamps&(1<<i)))}
stampText()
function goto(x,z){target={x:cap(x,7.8),z:cap(z,6.96)};trace.position.set(target.x,.05,target.z)}
function nextStamp(){
 let g=coins.find(g=>g.visible)
 if(g){goto(g.position.x,g.position.z);note('반짝이는 별을 따라가요')}
 else note('이곳의 산책 별을 모두 모았어요!')
}
gems.onclick=nextStamp
function resetStick(){sx=sz=0;stick=null;knob.style.transform='';keys.clear()}
function steer(e){
 if(e.pointerId!==stick)return
 const r=pad.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,z=(e.clientY-r.top)/r.height-.5,d=Math.max(.3,Math.hypot(x,z))
 sx=x/d;sz=z/d
 if(Math.abs(sx)<.17)sx=0;if(Math.abs(sz)<.17)sz=0
 target=null;knob.style.transform='translate('+sx*67+'%,'+sz*67+'%)'
}
pad.onpointerdown=e=>{if(stick!==null)return;e.preventDefault();stick=e.pointerId;pad.setPointerCapture(stick);steer(e)}
pad.onpointermove=steer
pad.onpointercancel=pad.onpointerup=pad.onlostpointercapture=e=>{if(e.pointerId===stick)resetStick()}
function keydown(e){if(pop.open||view===2||seated)return
 if(dir.includes(e.key)){keys.add(e.key);e.preventDefault();target=null}
 if(e.code==='Space'&&!e.repeat&&!e.target.closest('button')){e.preventDefault();act.click()}}
const keyup=e=>keys.delete(e.key)
window.addEventListener('keydown',keydown);window.addEventListener('keyup',keyup);window.addEventListener('blur',resetStick)
function leavePlaza(){window.removeEventListener('keydown',keydown);window.removeEventListener('keyup',keyup);window.removeEventListener('blur',resetStick);decor.traverse(v=>{if(v.isInstancedMesh)v.dispose()})}
function setView(n){
 view=n;mode.textContent=['🔎 가까이','🎯 놀이 집중','🌳 산책'][view]
 mode.setAttribute('aria-label',mode.textContent);pad.hidden=act.hidden=gems.hidden=seated||view===2
 resetStick();target=null;party.visible=view!==2
 if(view===1)note('길을 누르거나 조이스틱을 움직여요')
}
setView(0)
mode.onclick=()=>setView((view+1)%3)
const centerVector=new T.Vector3()
function localPoint(g){return walkBase.worldToLocal(g.getWorldPosition(centerVector)).clone()}
function groundTap(pt){
 if(!pt||seated||view===2)return
 goto(pt.x,-pt.y)
}
function use(g,pt,moved){
 if(!g||busy||locked||!g.visible||!hot.includes(g))return
 if(view!==2&&!seated){
 let v=localPoint(g);if(!moved)goto(v.x,v.z+1.15);else goto(pt.x,-pt.y+1.26)
 arm=1
 }
 g.userData.action(pt,moved)
}
act.onclick=()=>{
 if(!nearest||locked||busy)return note('놀이 도구 옆으로 이동해요')
 const v=localPoint(nearest);use(nearest,new T.Vector3(v.x,-v.z,0),false)
}
let lastStep=0
function walkFrame(t,dt){
 let close=view===1,focus=view===2
 const tilt=focus?.33:close?1.02:.758
 const aspect=host.clientWidth/Math.max(1,host.clientHeight),span=focus?Math.max(4.98,6.3/aspect):close?Math.max(3.23,4.18/aspect):Math.max(6.45,8.46/aspect)
 if(Math.abs(camera.top-span)>.001){camera.right=span*aspect;camera.left=-camera.right;camera.top=span;camera.bottom=-span;camera.updateProjectionMatrix()}
 world.rotation.x=-tilt
 let dx=sx+Number(keys.has('ArrowRight'))-Number(keys.has('ArrowLeft')),dz=sz+Number(keys.has('ArrowDown'))-Number(keys.has('ArrowUp'))
 if(target){dx=target.x-position.x;dz=target.z-position.z}
 let length=Math.hypot(dx,dz),walk=length>.055&&!seated&&!focus
 if(walk){
 let ds=target?Math.min(length,dt*6.6):dt*5.6*Math.min(1,length)
 position.x=cap(position.x+dx*ds/length,7.8);position.z=cap(position.z+dz*ds/length,6.96)
 hero.rotation.y+=Math.atan2(Math.sin(Math.atan2(dx,dz)-hero.rotation.y),Math.cos(Math.atan2(dx,dz)-hero.rotation.y))*Math.min(1,dt*14)
 lastStep=t
 }else{target=null;if(t-lastStep>.6&&!seated)hero.rotation.y*=.8}
 let onBoard=Math.abs(position.x)<5.95&&Math.abs(position.z)<4.59
 if(!seated){
 let elevation=0
 nearest=null
 let best=2.05
 for(let g of hot){
 if(!g.visible)continue
 const v=localPoint(g),d=Math.hypot(v.x-position.x,v.z-position.z+.46)
 if(d<best){best=d;nearest=g}
 }
 if(onBoard){
 const here=world.localToWorld(new T.Vector3(position.x,-position.z,6)),down=new T.Vector3(0,0,-1).transformDirection(world.matrixWorld)
 ray.set(here,down)
 let top=ray.intersectObjects(board.children,true).find(h=>{for(let a=h.object;a;a=a.parent)if(!a.visible)return false;return true})
 if(top)elevation=Math.min(3.5,6-top.distance)
 }
 position.y+=(elevation+.035-position.y)*Math.min(1,dt*16)
 hero.scale.setScalar(onBoard?(close?.77:.56):1)
 shadow.position.set(position.x,.027,position.z)
 act.classList.toggle('ready',!!nearest)
 if(!focus)for(let i=0;i<coins.length;i++){
 let g=coins[i];if(!g.visible)continue
 g.rotation.y=t*1.84;g.position.y=.92+.14*Math.sin(t*3+i)
 if(Math.hypot(position.x-g.position.x,position.z-g.position.z)<.85){
 stamps|=1<<i;set('walkStamp'+game,stamps);stampText()
 let w=wallet();w.stars++;set('wallet',w);$('#trStar').textContent='⭐ '+w.stars
 SiaTales.spark();tone(860);note(stamps===7?'산책 별을 모두 모았어요!':'산책 별 +1');arm=1
 }}
 }
 if(rideUpdate)rideUpdate(t,dt)
 pose(t,walk,arm,seated);arm=Math.max(0,arm-dt*2)
 trace.visible=!!target&&!focus&&!seated
 pet.position.y=.73+.045*Math.sin(3*t);pet.rotation.y=Math.atan2(position.x-pet.position.x,Math.max(1,position.z-pet.position.z))*.56
 pet.visible=!seated;shadow.visible=!seated&&!onBoard
 camera.position.x=close?position.x*.88:0
 camera.position.y=close?(-position.z*Math.cos(tilt)+position.y*Math.sin(tilt)+.94):focus?.17:.69
 notice.hidden=t>until||focus
}

function rideGarden(){
 const coaster=game===26
 const rail=node(walkBase),cart=node(walkBase),markers=[],goal=hard?8:5
 let distance=0,rate=1,pause=false,got=0
 function at(q){
 let a=q*tau;return new T.Vector3((coaster?4.57:3.37)*Math.sin(a),coaster?1.07-.61*Math.cos(3*a)+.31*Math.sin(2*a):.48+.23*Math.sin(4*a),3.17*Math.cos(a))
 }
 function railLine(offset){
 let points=seq(96).map(i=>{let a=i*tau/96,v=at(i/96);v.x+=offset*Math.sin(a);v.z+=offset*Math.cos(a);return v})
 let curve=new T.CatmullRomCurve3(points,true)
 make(rail,geo('rail'+offset,()=>new T.TubeGeometry(curve,108,.071,8,true)),gold,0,0,0)
 }
 if(coaster){
 railLine(-.36);railLine(.36)
 for(let j=0;j<40;j++){let v=at(j/40);let a=box(rail,teal,v.x,v.y-.11,v.z,.27,.16,.99);a.rotation.y=tau*j/40
 if(j%2===0)up(rail,salmon,v.x,v.y*.5,v.z,.111,v.y)}
 box(cart,salmon,0,.24,0,1.43,.47,1.77);box(cart,navy,0,.56,-.62,1.32,.84,.29)
 side(s=>{box(cart,salmon,s*.66,.55,0,.23,.54,1.61);for(let z of [-.55,.55])ball(cart,D,s*.43,.01,z,.17)})
 star(cart,gold,0,.3,.89,.25)
 }else{
 up(rail,W,0,.13,0,4.13,.26);up(rail,mainColor,0,1.51,0,.43,3.06)
 up(rail,salmon,0,3.29,0,2.1,1.46,.12)
 for(let i=0;i<14;i++)ball(rail,i%2?W:gold,1.89*Math.sin(i*tau/14),2.57,1.89*Math.cos(i*tau/14),.23)
 star(rail,gold,0,4.18,0,.51)
 ball(cart,W,0,.52,0,.48,.46,.86)
 ball(cart,W,0,1.01,.61,.41,.46,.38);ball(cart,0xffc7bd,0,.92,.89,.34,.23,.23)
 side(s=>{ball(cart,D,.255*s,1.11,.88,.056);ball(cart,W,s*.22,1.43,.56,.095,.22,.088)
 for(let z of [-.45,.45])ball(cart,W,s*.25,.23,z,.125,.34,.125)})
 ball(cart,pinkRide(),0,.57,-.77,.21,.49,.24);box(cart,mainColor,0,.9,-.12,.76,.21,.71)
 function pinkRide(){return C[0]}
 }
 const jewel=node(rail);star(jewel,gold,0,0,0,.61);hoop(jewel,W,0,0,.03,.79,.08)
 function collectRide(){
 if(!seated||locked)return
 tone(680+got*55);arm=1;cheer();score.textContent=++got+' / '+goal
 if(got===goal){pause=true;finish()}
 }
 bind(jewel,collectRide,'탑승 별')
 function mountRide(){
 if(seated||locked)return
 seated=true;hero.scale.setScalar(.84);setView(0);target=null
 tell('탑승했어요! 빛나는 별을 눌러요',0,goal)
 bar.replaceChildren();choice('천천히',()=>rate=.7);choice('빠르게',()=>rate=1.68)
 choice('멈춤',b=>{pause=!pause;b.textContent=pause?'계속 타기':'멈춤'})
 choice('내리기',()=>{seated=false;pause=false;position.set(0,0,5.53);hero.rotation.y=0;setView(0);station()})
 }
 function station(){bar.replaceChildren();tell('가까이 다가가서 타거나 탑승을 눌러요',got,goal);choice('탑승하기',mountRide,'hot')}
 bind(cart,mountRide,'탑승');station()
 rideUpdate=(t,dt)=>{
 if(seated&&!pause)distance+=dt*rate*.071
 const v=at(distance),tan=at(distance+.002).sub(v)
 cart.position.copy(v);cart.rotation.y=Math.atan2(tan.x,tan.z)
 if(!seated&&Math.hypot(position.x-v.x,position.z-v.z)<1.24)mountRide()
 if(seated){position.copy(v);position.y+=coaster?.52:1.07;hero.rotation.y=cart.rotation.y}
 jewel.visible=seated
 const m=at((got*.38197+.21)%1);jewel.position.copy(m);jewel.position.y+=1.75+Math.sin(t*3)*.18;jewel.rotation.x=-.61
 }
}

let xZoom=1
function resize(){let w=host.clientWidth,h=host.clientHeight;if(!w||!h)return
 let v=Math.max(4.95,6.26*h/w);camera.top=v;camera.bottom=-v;camera.right=v*w/h;camera.left=-camera.right;camera.updateProjectionMatrix();gl.setSize(w,h)}
let observer=new ResizeObserver(resize);observer.observe(host);resize()
function bind(g,fn,name,drop=false){g.userData.action=fn;g.userData.drop=drop;g.userData.label=name;hot.push(g);return g}
function tile(x,y,w,h,c,fn,name){let g=node(board,x,y,.08);box(g,c,0,0,.12,w,h,.34);if(fn)bind(g,fn,name);return g}
function choice(text,fn,c=''){let b=button(text,fn,c);bar.append(b);return b}
function tell(s,n='',total=''){msg.textContent=s;score.textContent=total?n+' / '+total:n;spokenHint=s;if(!spokenOnce&&!extra){spokenOnce=true;s=task[0]+' '+s}if(!familyMode)say(s);else if(!quiet&&sound&&window.speechSynthesis){speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(s);u.lang='ko-KR';u.rate=.92;speechSynthesis.speak(u)}}
let misses=0,clue=()=>'',spokenOnce=false
const task=daily?['오늘도 함께 놀자!',game===54?'한 사람은 단서를 주고 다른 사람은 그림을 골라.':'말하기를 누르고 답이나 번호를 말해 봐. 손으로 골라도 돼.']:social?['친구의 마음을 생각해 봐.',Bloom.scenes[game-44][7]]:SiaTales.stories[game]||['함께 놀자!',[
'동물 위의 안내를 보고 먹이를 골라 줘.','색을 확인한 다음 물고기를 눌러 봐.','재료를 끌어 놓고 완성을 눌러.','왼쪽 맨 아래부터 차례로 따라 쌓아.','가운데와 같은 색을 찾아 봐.','별이 오는 줄로 비행기를 옮겨.','별이 오는 길로 움직여.','사진 두 장을 열고 위치를 기억해.'
][game-36]]
const head=root.querySelector('header h1'),guide=button('💡 도움',()=>{
 if(busy||dead||pop.open)return
 SiaDay.stop();helps++;const tip=misses&&clue()||task[1]
 popup('<h2>'+title+'</h2><p>'+task[0]+'</p><div style="border-radius:18px;padding:12px;background:#fff3cc;color:#573951">'+msg.textContent+'<p>'+tip+'</p></div>')
 if(window.speechSynthesis)pop.append(button('🔊 듣기',()=>say(task[0]+' '+msg.textContent+'. '+tip,true)))
 pop.append(button('계속 놀기',()=>{window.speechSynthesis?.cancel();pop.close()},'hot'))
})
guide.style.cssText='font-size:clamp(13px,2vmin,19px);padding:7px 10px;min-height:35px;background:#ffe8a0;color:#613451'
head.parentNode.style.gridTemplateColumns='auto 1fr auto auto';head.after(guide);if(Bloom.flexible.includes(game)&&Bloom.auto())head.innerHTML+='<small style="display:block;font-size:12px;color:#2b3457;text-shadow:none">자동 · '+(hard?'도전':'쉬움')+'</small>';head.style.cssText='font-size:clamp(14px,3vmin,25px);text-align:center;white-space:normal;word-break:keep-all'
const caption=document.createElement('div')
caption.style.cssText='position:absolute;top:1%;left:2%;max-width:72%;background:#fff8ddf7;color:#473556;box-shadow:0 3px 0 #774b3826;border-radius:15px;line-height:1.32;padding:7px 10px;font-weight:800;word-break:keep-all;font-size:clamp(13px,2.1vmin,21px);z-index:4;pointer-events:none'
caption.setAttribute('aria-live','polite');host.append(caption)
let flashNo=0
function tipShow(s,ms=4800){let k=++flashNo;caption.hidden=false;caption.textContent=s;later(()=>{if(k===flashNo)caption.hidden=true},ms)}
function resetHelp(){misses=0;caption.hidden=true;flashNo++}
if(!extra)tipShow('⭐ '+task[0],6000)
function wrong(){attempts++;tone(212);misses++
 let s=(misses>1&&clue())||(game===21&&msg.textContent.includes('하나')?'지금 보이는 알부터 세고, 하나 더 생기면 다음 수, 깨어나면 앞 수야.':task[1])
 tipShow('💡 '+s)
 if(sound&&(!familyMode||!quiet)&&![31,41,42].includes(game))say(s)
 msg.animate([{transform:'translateX(-6px)'},{transform:'translateX(6px)'},{transform:'none'}],260)}
function ok(){resetHelp();tone(710);if(!extra)cheer();else SiaTales.spark()}
function after(fn,delay=420){let p=phase;later(()=>{if(!dead&&p===phase)fn()},delay)}
function clear(){if(spokenOnce)resetHelp();phase++;locked=false;board.clear();bar.replaceChildren();moves=[];hot=[];drag=null}
function finish(){if(locked||busy||dead)return;resetHelp();locked=true;score.textContent='완료!'
 Bloom.log(game,hard,attempts,helps,totalAnswers,firstAnswers)
 if(daily){SiaDay.stop();SiaDay.done(game-50,dayStart);return}
 if(social){
 bonusGift();cheer(true);let d=Bloom.read(),n=Object.keys(d.social).length
 popup('<h2>💗 '+title+'</h2><p>'+Bloom.scenes[game-44][11]+'</p><p>마음 도장 '+n+' / 6 · ⭐ +3</p>')
 let dest=seq(6).find(j=>!d.social[j])
 if(dest!==undefined)pop.append(button('다음 마음 놀이 ▶',()=>{pop.close();location.hash='heart-'+dest},'hot'))
 else pop.insertAdjacentHTML('beforeend','<h3>🌷 여섯 마음 도장을 다 모았어!</h3>')
 pop.append(button('마음 놀이터',()=>{pop.close();location.hash='heart'}),button('동산으로',()=>{pop.close();home()}));pop.oncancel=()=>home();return
 }
 if(!extra){win();return}
 bonusGift();cheer(true);popup('<h2>'+title+' 성공!</h2>'+prize()+'<p>⭐ +3</p>');row(pop,['동산으로','한 번 더'],i=>{pop.close();i?render():home()},'');pop.oncancel=()=>home()
}
function frame(t){
 if(dead)return;raf=requestAnimationFrame(frame);if(pop.open||document.hidden){resetStick();return}if(t-last<32)return
 const dt=Math.min(.085,(t-last)*.001);last=t;time+=dt
 angle+=(aim-angle)*.13;world.rotation.set(-.34,angle,0);world.scale.setScalar(xZoom)
 for(let f of moves)f(time,dt)
 walkFrame(time,dt);gl.render(S,camera)
}

function cast(e){let r=cv.getBoundingClientRect();ray.setFromCamera({x:(e.clientX-r.left)*2/r.width-1,y:1-2*(e.clientY-r.top)/r.height},camera)}
function plane(e){cast(e);let a=new T.Plane(new T.Vector3(0,0,1),-.38).applyMatrix4(board.matrixWorld),v=ray.ray.intersectPlane(a,new T.Vector3());return v&&board.worldToLocal(v)}
cv.onpointerdown=e=>{
 if(locked||busy||drag||pop.open)return
 cast(e);let hit=ray.intersectObjects(hot,true).find(h=>{for(let a=h.object;a;a=a.parent)if(!a.visible)return false;return true})
 if(!hit){groundTap(plane(e));return}
 let g=hit.object;while(g&&!g.userData.action)g=g.parent
 if(!g)return
 cv.setPointerCapture(e.pointerId);drag={g,id:e.pointerId,x:e.clientX,y:e.clientY,v:g.position.clone(),offset:plane(e)}
}
cv.onpointermove=e=>{if(!drag||drag.id!==e.pointerId||!drag.g.userData.drop)return;let v=plane(e);if(!v)return
 drag.g.position.copy(drag.v).add(v.sub(drag.offset));drag.g.position.z=1.45}
cv.onpointercancel=()=>{if(drag)drag.g.position.copy(drag.v);drag=null}
cv.onpointerup=e=>{if(!drag||drag.id!==e.pointerId)return;let {g,x,y}=drag,pt=plane(e);cv.onpointercancel();if(!locked&&!busy&&pt&&hot.includes(g))use(g,pt,Math.hypot(e.clientX-x,e.clientY-y)>9)}
clean=()=>{SiaDay.stop();leavePlaza();dead=true;cancelAnimationFrame(raf);observer.disconnect();for(let g of geos.values())g.dispose();for(let m of mats.values())m.dispose();for(let m of textures.values())m.map.dispose();sun.shadow.dispose();gl.dispose();gl.forceContextLoss()}
function idle(g,a=.1){let y=g.position.y,x=g.position.x;moves.push(t=>{g.position.y=y+Math.sin(t*2+x)*a})}
function spread(i,n,w=9){return n<2?0:(i/(n-1)-.5)*w}
function putGrid(count,cols,run,w=9,h=6){let rows=Math.ceil(count/cols);seq(count).forEach(i=>run(i,spread(i%cols,cols,w),-spread(Math.floor(i/cols),rows,h)))}
function advance(draw){ok();locked=true;after(draw)}
let count=0,N=hard?6:4
function puzzle3(){
 let n=hard?4:3,deck=mix(seq(n*n)),first=-1
 if(deck.every((v,i)=>v===i))deck.reverse()
 function draw(){clear();tell('두 조각을 바꿔 숫자 순서로 얼굴을 맞춰요',deck.filter((v,i)=>v===i).length,deck.length)
 let u=7.8/n
 putGrid(n*n,n,(i,x,y)=>{
 let v=deck[i],g=tile(x,y,u-.08,u-.08,first===i?gold:v===i?0x9eebc9:W,()=>{if(first<0)first=i;else{[deck[i],deck[first]]=[deck[first],deck[i]];first=-1}tone();draw()},'조각 '+(v+1))
 let a=v%n,b=Math.floor(v/n)
 for(let j=0;j<4;j++)for(let k=0;k<4;k++){
 let X=(a+(j+.5)/4)/n*2-1,Y=(b+(k+.5)/4)/n*2-1,d=X*X+Y*Y
 let c=d<.72?0xffc044:0x8dd7ed
 if((Math.abs(X)-.62)**2+(Y+.62)**2<.109)c=B
 if((Math.abs(X)-.32)**2+(Y+.14)**2<.026)c=D
 if(X*X+(Y-.26)**2<.11)c=W
 if(X*X+(Y-.2)**2<.024)c=D
 box(g,c,(j-1.5)*u/4,(1.5-k)*u/4,.34,u*.235,u*.235,c===D?.31:.17)}
 disk(g,0x483c81,-u*.33,u*.33,.55,.275,.09);ink(g,''+(v+1),-u*.33,u*.33,.61,.47,.44,'white')
 },(n-1)*u,(n-1)*u)
 if(deck.every((v,i)=>v===i))finish()
 }draw()
}
function pairs3(){
 let n=hard?6:3,imgs=game===43?familyFrames():[]
 if(imgs.length>=2){n=Math.min(n,imgs.length);imgs=mix(imgs)}
 let deck=mix([...seq(n),...seq(n)]),open=null
 tell('같은 친구 두 명을 찾아요',0,n)
 putGrid(deck.length,n>3?4:3,(i,x,y)=>{
 let v=deck[i],w=n>3?2.36:3,g=tile(x,y,w,w,0x8362ec,()=>{
 if(g===open||g.userData.found)return
 flip(g,true);tone()
 if(!open){open=g;return}
 let other=open;open=null
 if(other.userData.key===v){other.userData.found=g.userData.found=true;score.textContent=++count+' / '+n;ok();if(count===n)finish()}
 else{wrong();locked=true;after(()=>{flip(g,false);flip(other,false);locked=false},1000)}
 },'카드 '+i)
 g.userData.key=v
 let back=star(g,0xffe377,0,0,.35,w*.27),front=node(g,0,0,.36)
 if(imgs.length>=2)ink(front,'',0,0,.05,w*.87,w*.87,'',imgs[v]);else model(front,v,0,-.1,.15,w*.39)
 front.visible=false;g.userData.flip=on=>{back.visible=!on;front.visible=on;g.children[0].material=mats.get(on?W:0x8362ec)||g.children[0].material}
 },n>3?8.1:7,n>3?5.6:3.7)
 function flip(g,on){g.userData.flip(on);let start=time;moves.push(t=>g.rotation.y=Math.sin(Math.min(1,(t-start)*5)*pi)*.9)}
}
function decorate3(){
 let dress=game===4,room=game===11,pizza=game===10||game===38,paint=game===20
 let pieces=[],sel=0,base=node(board,0,1,.06),parts=[]
 let goal=dress?3:paint?5:room?4:hard?6:4
 const colors=[0xff477d,0xffcc34,0x1dc89d,0x7258f1,0x4396fc,0xff8747]
 function instructions(){tell(dress?'모자와 옷, 신발을 끌어 입혀요':paint?'색을 고르고 공룡을 칠해요':room?'가구를 골라 방에 놓아요':pizza?'피자에 재료를 끌어 놓아요':'케이크에 장식을 끌어 놓아요',Math.min(goal,pieces.length),goal);done.disabled=pieces.length<goal;if(!done.disabled)msg.textContent='다 꾸몄어! 완성을 눌러 줘'}
 const done=choice('완성!',finish,'hot')
 choice('처음부터',render)
 if(paint){
 let seen=new Set()
 function part(x,y,z,w,h,k){let a=ball(base,W,x,y,z,w,h,.44);bind(a,()=>{makeColor(a,colors[sel]);seen.add(k);pieces=[...seen];instructions();tone()},'색칠 '+k)}
 function makeColor(o,c){o.material=mats.get(c)}
 part(-.6,-.25,.5,2.05,1.25,0);part(1.05,.7,.66,.73,1.6,1);part(1.7,1.65,1.05,1.35,.9,2)
 side(s=>part(-.6+s*1.12,-1.42,.72,.45,.78,s+4))
 for(let j=0;j<4;j++)part(-2.7+j*.65,.45+Math.sin(j*.88)*.74,.33,.37,.47,j+6)
 ball(base,D,2.09,1.72,1.5,.14);ball(base,W,2.13,1.78,1.61,.04)
 }else if(dress){
 ball(base,D,0,1,.39,1.19,1.48,.43);ball(base,0xffcb9c,0,1.17,.72,.94,.97,.58);eyes(base,1.14,1.28,.36)
 ball(base,B,0,1.93,1.04,.89,.36,.38);side(s=>{ball(base,0xffcb9c,s*.84,-.49,.44,.21,.86,.22).rotation.z=s*.42;ball(base,0xffcb9c,s*.38,-1.63,.48,.23,.73,.25)})
 ball(base,0xb1b3ff,0,-.55,.53,.76,1,.38)
 }else if(room){box(base,0xffedcf,0,0,.15,9.9,5.35,.3);box(base,0x86cfdd,0,2.56,.96,10,.22,1.85);side(s=>box(base,0xf5ae80,s*4.89,0,.7,.25,5.3,1.4));box(base,0xffb6bb,0,0,.32,5.3,3.4,.09)}
 else{disk(base,W,0,0,.05,3.19,.15);disk(base,pizza?0xc17534:0xe8879b,0,0,.43,2.88,.68);disk(base,pizza?0xffca52:0xfff5d9,0,0,.8,2.7,.14)
 for(let j=0;j<26;j++){let a=j*tau/26;ball(base,pizza?0xffae55:W,2.7*Math.sin(a),2.7*Math.cos(a),.82,.25)}}
 function prop(g,i){
 let c=colors[i]
 if(dress){
 if(i%3===0){ball(g,c,0,.1,0,.74,.46,.22);box(g,c,0,-.14,.12,1.8,.23,.18);star(g,gold,.32,.12,.29,.2)}
 if(i%3===1){ball(g,c,0,.46,0,.63,.66,.29);let sk=disk(g,c,0,-.32,0,1.13,1.25,.44);sk.rotation.x=0;star(g,W,0,.17,.52,.21)}
 if(i%3===2)side(s=>ball(g,c,s*.38,0,0,.35,.25,.27))
 }else if(room){
 if(i===0||i===3){box(g,c,0,0,.27,1.83,1.2,.55);box(g,W,0,.47,.6,1.51,.46,.38);side(s=>box(g,c,s*.86,0,.6,.26,1.28,.47))}
 if(i===1)model(g,8,0,0,.43,.88,L)
 if(i===2)model(g,4,0,0,.34,.73)
 if(i===4){disk(g,B,0,0,.27,.8,.43);disk(g,0xffde92,0,0,.5,.86,.14)}
 if(i===5)box(g,c,0,0,.42,1.45,1.23,.86)
 }else if(paint)disk(g,c,0,0,0,.64,.24)
 else if(pizza){if(i%3===0)disk(g,0xf55040,0,0,.05,.62,.18);if(i%3===1)hoop(g,i===1?L:D,0,0,.08,.49,.24);if(i%3===2)model(g,8,0,0,.09,.7,c)}
 else model(g,[7,11,8,1,10,11][i],0,0,.1,.85,c)
 }
 function place(i,pt,moved){
 if(paint){sel=i;parts.forEach((g,j)=>g.position.y=j===i?-2.94:-3.27);tone();return}
 if(!dress&&pieces.length>=30)return wrong();let g=node(base),a=pieces.length*2.4,slot=i%3
 if(dress){if(parts[slot])base.remove(parts[slot]);parts[slot]=g;g.position.set(0,[2.12,-.61,-2.16][slot],1.27);if(!pieces.includes(slot))pieces.push(slot)}
 else{let x=moved?pt.x:Math.sin(a)*(room?3:1.62),y=moved?pt.y-1:Math.cos(a)*(room?1.5:1.62)
 if(room){x=Math.max(-3.74,Math.min(3.74,x));y=Math.max(-1.76,Math.min(1.76,y))}else{let f=Math.max(1,Math.hypot(x,y)/2.13);x/=f;y/=f}
 g.position.set(x,y,room?.38:1.01);g.scale.setScalar(room?1:.68);pieces.push(g)
 bind(g,(v,d)=>{if(d){let x=v.x,y=v.y-1;if(room?Math.abs(x)<4&&Math.abs(y)<2:Math.hypot(x,y)<2.55)g.position.set(x,y,g.position.z)}},'옮기기',true)
 }
 prop(g,i);tone(740);instructions()
 }
 colors.forEach((c,i)=>{let t=tile(spread(i,6,9.44),-3.27,1.68,1.59,W,(pt,m)=>place(i,pt,m),'소품 '+i,!paint);t.userData.drop=!paint;let a=node(t,0,0,.4);a.scale.setScalar(.69);prop(a,i);if(paint)parts.push(t)})
 if(paint)parts[0].position.y=-2.94
 instructions()
 choice('그림 저장',()=>{gl.render(S,camera);let a=document.createElement('a');a.download='시아-'+title+'.png';a.href=cv.toDataURL();a.click()})
}
function egg3(){
 let pet=get('pet',{book:[],egg:null})
 function draw(){clear()
 if(pet.egg===null){tell('키울 공룡알을 골라요');seq(3).forEach(i=>{let a=model(board,17,spread(i,3,7),0,1,1.65,C[i+2]);idle(a);bind(a,()=>{Object.assign(pet,{egg:seq(10).map(n=>3*n+i).find(k=>!pet.book.includes(k))??i,warm:0,xp:0,stats:[35,65,85]});save();draw()},'알 '+i)})}
 else if(pet.warm<3){tell('알을 세 번 눌러 깨워요',pet.warm,3);let a=model(board,17,0,0,1.4,2.9,C[pet.egg%3+2]);moves.push(t=>a.rotation.z=.12*Math.sin(t*4));bind(a,()=>{pet.warm++;tone();save();draw()},'깨우기')}
 else{let i=pet.stats.indexOf(Math.min(...pet.stats)),acts=['먹이','목욕','잠자기']
 tell('공룡 돌보기 · '+acts[i],pet.xp,12)
 let a=model(board,2,0,1,1.4,1.45+pet.xp*.09,C[pet.egg%3+2]);idle(a)
 acts.forEach((label,k)=>{let b=tile(spread(k,3,7),-2.81,3.1,1.6,W,()=>{if(k!==i)return wrong()
 pet.stats=pet.stats.map((v,j)=>i===j?100:Math.max(0,v-24));pet.xp++
 if(pet.xp>=12){if(!pet.book.includes(pet.egg))pet.book.push(pet.egg);pet.egg=null;save();finish()}else{save();tone();draw()}},label);ink(b,label,0,0,.33,2.35,.89)})}
 choice('도감 '+pet.book.length+' / 30',()=>{classic();let entry=Array.from(document.querySelectorAll('#game button')).find(e=>e.textContent.includes('도감'));entry?.click()})
 }function save(){set('pet',pet)}draw()
}
function chase(){
 let fish=game===7||game===37,butter=game===12,sky=game===18,fire=game===16,mole=game===30
 let colors=['빨강','주황','노랑','초록','파랑','보라'],waiting=false,paused=false,clock=0
 const k=fish?9:butter?10:sky?13:fire?19:4
 if(butter||fish||fire||sky){
 const scenic=node(board)
 if(butter){
 for(let s of [-1,1]){
 for(let j=0;j<3;j++){let x=(5.26-j*.77)*s;box(scenic,0x95603e,x,1.96,.1,.34,4.7,.32)
 ball(scenic,[0x44af64,0x318c5a,0x67c855][j],x,3.64,.26,.93,.88,.36)}
 for(let j=0;j<5;j++)ball(scenic,j%2?0x55ab56:0x378d5c,s*5.43,-2.83+j*1.27,.28,.57,.88,.41)
 }
 for(let i=0;i<14;i++)ball(scenic,i%2?0x53b963:0x309960,spread(i,14,10.3),-3.8,.17,.73,.58,.24)
 }else if(fish){
 for(let i=0;i<19;i++){let x=spread(i,19,10.7)
 ball(scenic,i%2?0xffd996:0xffbf73,x,-4.03,.15,.6,.46,.26)
 if(i%3===0)side(s=>ball(scenic,0x149a89,x+.12*s,-3.48,.31,.12,.71,.14).rotation.z=-s*.43)}
 for(let j=0;j<7;j++){let g=node(scenic,spread(j,7,10),3.74,.1)
 for(let a of [-.54,0,.54])ball(g,0xb5f5ff,a,Math.abs(a)*-.19,.12,.39,.17,.1)
 moves.push(t=>g.position.y=3.81+.21*Math.sin(t*1.8+j))}
 }else if(sky){
 for(let j=0;j<5;j++)for(let a of [-.66,0,.66])ball(scenic,W,spread(j,5,9)+a,j%2?3.84:-3.76,.26,.68,a?.32:.56,.3)
 }else{
 for(let i=0;i<6;i++){let x=spread(i%3,3,7.45),y=i<3?1.92:-1.92;box(scenic,0xf09565,x,y,.21,3.35,3.47,.27);box(scenic,0x674a57,x,y,.4,2.76,2.7,.12);box(scenic,W,x,y-1.39,.56,3.06,.24,.28)}
 }}
 if(fish)for(let i=0;i<28;i++){let x=Math.sin(i*2.4)*5;hoop(board,0xb5fcff,x,Math.cos(i)*3.55,.09,.05+i%4*.063)}
 if(butter)for(let j=0;j<15;j++)model(board,8,spread(j,15,10),-3.29+Math.sin(13*j)*.34,.29,.53,C[j%7])
 let deck=mix(seq(6)),order=sky?seq(6):mix(seq(6)),objs=[],goal=mole?hard?10:6:6
 if(mole)order=seq(goal).map((_,i)=>i%2?pick([3,4,5]):pick([0,1,2]))
 function prompt(){tell(mole?'고개를 내민 햄스터를 눌러요':sky?(count+1)+'번 풍선을 터뜨려요':fire?count<4?'불을 모두 꺼요':'친구를 구해요':colors[order[count]]+(fish?' 물고기를 잡아요':' 나비를 잡아요'),count,goal)}
 putGrid(6,3,(i,x,y)=>{
 let v=deck[i],c=fire?C[0]:C[v],obj=model(board,fire&&v>=4?v-4:k,x,y,.99,1.19,fire&&v>=4?null:c);objs[v]=obj
 if(mole)disk(board,mole?B:D,x,y-.37,.12,1.24,.23)
 if(mole)hoop(board,0xc08a50,x,y-.37,.24,1.17)
 if(sky)ink(obj,''+(v+1),0,0,.63,1,.94)
 bind(obj,()=>{
 if(fire?(count<4)!==(v<4):v!==order[count])return wrong()
 obj.visible=false;ok();count++
 if(count===goal){finish();return}
 prompt()
 },'목표 '+v)
 moves.push(()=>{if(mole){obj.visible=v===order[count];obj.position.y=y+.14*Math.sin(clock*5);return}
 obj.position.x=x+Math.sin(clock*(hard?1.66:.89)+i)*.52;obj.position.y=y+.47*Math.cos(clock*1.32+i)
 if(butter){obj.position.y=y+.60*Math.cos(clock*1.32+i)-1.18*Math.max(0,Math.sin(clock*1.32+i));obj.rotation.y=.35*Math.sin(clock*4+i)}
 if(butter)obj.scale.x=1.12*(.65+.35*Math.cos(clock*8))
 obj.rotation.z=.17*Math.sin(clock*2.8+i)
 })
 },7.45,3.86)
 moves.push((t,dt)=>{if(!paused){clock+=dt;if(mole&&clock>(hard?1.5:3)){order[count]=pick(seq(6).filter(i=>i!==order[count]));clock=0}}})
 choice('멈춤',b=>{paused=!paused;b.textContent=paused?'움직이기':'멈춤'})
 choice('힌트',()=>{helps++;let a=fire?objs.find(v=>v.visible&&(count<4?objs.indexOf(v)<4:true)):objs[order[count]];if(a){a.scale.y=1.65;after(()=>a.scale.y=1.19,850)}})
 prompt()
}
function pathGame(){
 const coding=game===35,n=hard?5:4,wall=hard?[1,6,8,13,15,16,18,21]:[2,4,9,11],end=n*n-1,delta=[-n,1,n,-1],ar=['↑','→','↓','←']
 let pos=0,queue=[],cells=[],runner
 const u=8.13/n
 putGrid(n*n,n,(i,x,y)=>{let g=tile(x,y,u-.1,u-.1,wall.includes(i)?0x62b16b:W,()=>{if(coding&&hard){note('화살표를 고르고 출발을 눌러 줘');return}let d=delta.indexOf(i-pos);if(d<0)return wrong();queue=[d];move()},'칸 '+i);cells.push(g)
 if(wall.includes(i)){ball(g,L,0,0,.64,.58,.58,.62);ball(g,0xa1d956,.27,.2,.72,.38)}
 if(i===end)model(g,coding?15:1,0,0,.65,u*.38)
 },u*(n-1),u*(n-1))
 runner=model(board,coding?12:2,cells[0].position.x,cells[0].position.y,.84,u*.39)
 clue=()=>{
 let todo=[[pos,'']],seen=new Set([pos])
 for(let [cell,first] of todo)for(let d=0;d<4;d++){
 let j=cell+delta[d]
 if(j<0||j>end||wall.includes(j)||seen.has(j)||Math.abs(j%n-cell%n)>1)continue
 if(j===end)return '다음 한 칸은 '+(first||ar[d])+' 방향이야.'
 seen.add(j);todo.push([j,first||ar[d]])}}
 function move(){
 if(!queue.length||locked)return
 let next=pos+delta[queue.shift()]
 if(next<0||next>end||wall.includes(next)||Math.abs(next%n-pos%n)>1){queue=[];score.textContent='';wrong();return}
 resetHelp();pos=next;tone();runner.position.set(cells[pos].position.x,cells[pos].position.y,.91)
 if(pos===end)return finish()
 score.textContent=queue.map(i=>ar[i]).join('')
 if(queue.length){locked=true;after(()=>{locked=false;move()},330)}
 }
 tell(coding?hard?'방향을 모아 출발을 눌러요':'로봇을 집으로 보내요':'옆 칸을 눌러 토끼에게 가요')
 ar.forEach((v,i)=>choice(v,()=>{if(locked)return;if(queue.length<12)queue.push(i);if(!coding||!hard)move();else score.textContent=queue.map(d=>ar[d]).join('')}))
 if(coding&&hard){choice('삭제',()=>{if(!locked){queue.pop();score.textContent=queue.map(d=>ar[d]).join('')}});choice('출발',move,'hot')}
}
function roads(){
 const track=pick([[0,1,5,9,10,11,15],[0,4,8,9,10,14,15],[0,1,2,6,5,9,13,14,15]]),dirs=[-4,1,4,-1],places=[],links=[]
 let car
 tell('길 조각을 돌려 자동차와 집을 이어요')
 putGrid(16,4,(i,x,y)=>{
 let g=tile(x,y,1.99,1.99,L,null,'');places.push(g)
 if(!track.includes(i)){ball(g,0x28a065,0,0,.72,.62);return}
 let a=track.indexOf(i),j=dirs.indexOf(track[a-1]-i),k=dirs.indexOf(track[a+1]-i)
 for(let d of [j,k])if(d>=0){let p=node(g,0,0,.32);p.rotation.z=-d*pi/2;box(p,0x44415a,0,.36,0,.83,1.35,.1);box(p,W,0,.61,.07,.084,.42,.05)}
 if(i===0){car=model(board,14,x,y,1,.76);return}
 if(i===15){model(g,15,0,0,.79,.73);return}
 let turns=(j+2)%4===k?2:4,entry={q:1};links.push(entry);g.rotation.z=pi/2
 bind(g,()=>{entry.q=(entry.q+1)%turns;g.rotation.z+=pi/2;tone();score.textContent=links.filter(l=>!l.q).length+' / '+links.length
 if(links.every(l=>!l.q)){locked=true;track.forEach((s,index)=>after(()=>{car.position.copy(places[s].position);car.position.z=1;if(s===15){locked=false;finish()}},index*230))}
 },'길 '+i)
 },6.22,6.22)
}
function music(){
 let piano=game===9,notes='도레미파솔라시',tune=piano?[0,0,4,4,5,5,4,3,3,2,2,1,1,0]:[],pads=[],idx=0,goal=hard?6:4
 function light(i){let v=pads[i];v.position.z=.04;tone([262,294,330,349,392,440,494][i],.3);v.scale.y=.81;after(()=>{v.scale.y=1;v.position.z=.33},230)}
 function play(){locked=true;idx=0;tell('불이 들어오는 순서를 기억해요',tune.length,goal)
 tune.forEach((v,i)=>after(()=>light(v),420+i*670));after(()=>{locked=false;tell('같은 순서로 눌러요',tune.length,goal)},tune.length*670+340)}
 function guideNotes(){tell(notes[tune[idx]]+' 건반을 눌러요',idx,tune.length);pads.forEach((g,i)=>g.children[g.children.length-1].visible=i===tune[idx])}
 function press(i){light(i)
 if(tune[idx]!==i){if(!piano){attempts++;play()}else wrong();return}
 resetHelp();if(++idx===tune.length){if(piano||tune.length===goal)return finish();tune.push(pick(seq(4)));play()}
 else if(piano)guideNotes()
 }
 if(piano){
 box(board,D,0,0,.25,11.35,6.2,.6)
 seq(7).forEach(i=>{let g=tile(spread(i,7,9.45),-.22,1.47,5.24,C[i],()=>press(i),notes[i]);g.position.z=.33;ink(g,notes[i],0,-1.7,.33,1,.92,'white');star(g,W,0,.1,.42,.44);pads.push(g)
 if([0,1,3,4,5].includes(i))box(board,D,g.position.x+.79,1.56,.86,.62,2.37,.5)
 });guideNotes()
 }else{
 putGrid(4,2,(i,x,y)=>{let g=node(board,x,y,.33);disk(g,C[i],0,0,0,1.76,.6);disk(g,W,0,0,.33,1.52,.18);star(g,C[i],0,0,.45,.85);bind(g,()=>press(i),'북 '+i);pads.push(g)},4.8,4.2)
 tune=[pick(seq(4))];play();choice('다시 듣기',()=>{if(!locked)play()})
 }
}
function words(){
 const alphabet=[['사과',7],['꽃',8],['물고기',9],['나비',10],['별',11],['로봇',12],['풍선',13],['자동차',14],['집',15],['토끼',1],['사자',0]]
 const quiz=[['제부도에 걸어갈 때 열리는 길은?', '바닷길','하늘길','기찻길'],['화성 갯벌에 사는 친구는?','게','사자','기린'],['겨울 화성습지에 찾아오는 친구는?', '철새','펭귄','얼룩말'],['화성시의 공룡 캐릭터는?', '코리요','펭귄','돌고래'],['화성시에서 왕릉을 볼 수 있는 곳은?','융건릉','동물원','놀이터'],['궁평항에서 해가 질 때 볼 수 있는 것은?','노을','눈사람','무지개 떡']]
 let tasks=mix(game===25?quiz:alphabet),nums=mix(seq(hard?10:5)),rounds=hard?6:4
 function draw(){clear()
 let [word,k]=tasks[count],answers=[],goal,question,explain="",insight=""
 if(game===21){
 let n=nums[count]+1,change=hard&&count>=2?(n===10?-1:n===1?1:count%2?-1:1):0
 question=change===0?'공룡알이 몇 개일까요?':change>0?'알이 하나 더 생기면 몇 개일까?':'하나가 깨어나면 남은 알은 몇 개일까?'
 goal=String(n+change)
 if(change){insight=n+'에서 하나 '+(change>0?'커져':'작아져')+'. '+goal+'개야.';explain=n+(change>0?' 더하기 ':' 빼기 ')+'1은 '+goal+'!'}
 answers=mix([n+change,...mix(seq(hard?10:5).map(i=>i+1).filter(i=>i!==n+change)).slice(0,hard?3:2)]).map(String)
 seq(n).forEach(i=>model(board,17,spread(i%5,Math.min(5,n),7.9),n>5?2.55-2.18*Math.floor(i/5):1.64,.78,n===1?1.55:1,C[i%7]))
 }else if(game===22){
 question='그림에 맞는 낱말을 골라요';goal=word;answers=mix([word,...mix(alphabet.filter(a=>a[0]!==word)).slice(0,hard?3:2).map(a=>a[0])])
 idle(model(board,k,0,1.23,1.4,2.05,k===7?C[0]:null))
 }else if(game===25){
 question=word;goal=k;answers=mix(tasks[count].slice(1));model(board,2,0,1.16,1.23,1.98,0xffdb58);star(board,gold,2.4,2,.66,.56)
 }else if(game===33){
 question='그림자와 같은 모양을 찾아요';goal=k;answers=mix([k,...mix(alphabet.filter(a=>a[1]!==k)).slice(0,hard?3:2).map(a=>a[1])])
 let s=model(board,k,0,1.4,1.25,2)
 let black=ball(s,D,0,0,0,.001).material;s.traverse(o=>{if(o.isMesh)o.material=black})
 }else{
 let list=mix([7,8,10,11,13,14]).slice(0,hard?3:2),step=hard?6:5
 if(hard&&count%3===1)list[1]=list[0]
 if(hard&&count%3===2)list[2]=list[1]
 let gap=hard?[6,5,4,3,1,2][count]:5
 question=gap===step?'기차의 다음 칸은 무엇일까요?':'물음표에 숨은 그림은?'
 let other=gap>=list.length?gap-list.length:gap+list.length
 insight=(hard?'세':'두')+' 칸씩 반복돼. 왼쪽에서 '+(other+1)+'번째 칸과 같아.'
 goal=list[gap%list.length]
 explain=list.map(a=>alphabet.find(x=>x[1]===a)[0]).join(' · ')+' 순서야!'
 answers=mix([goal,...mix([7,8,10,11,13,14].filter(v=>v!==goal)).slice(0,hard?3:2)])
 seq(step+1).forEach(i=>{let x=spread(i,step+1,9.4);box(board,C[4],x,.87,.18,1.39,1.47,.3);side(s=>disk(board,D,x+s*.43,.07,.23,.2));if(i===gap)ink(board,'?',x,1.2,.4,1,1,'white');else model(board,list[i%list.length],x,1.21,.65,.61)})
 }
 clue=()=>insight||(game===21?'한 줄에 다섯 개까지 있어. 모두 '+goal+'개야.':game===22?word+'! “'+word[0]+'”로 시작해.':game===25?'정답은 '+goal+'야. 함께 읽어 볼까?':'왼쪽에서 '+(answers.indexOf(goal)+1)+'번째 모양을 살펴봐.')
 tell(question,count,rounds)
 answers.forEach((a,i)=>{let w=answers.length===4?2.54:3.37
 let b=tile(spread(i,answers.length,answers.length===4?8.28:7.22),-2.56,w,2.38,W,()=>{if(a!==goal)return wrong()
 totalAnswers++;if(!misses)firstAnswers++;resetHelp();count++
 const reason=explain||(game===21?'알이 모두 '+goal+'개야!':game===22?word.split('').join(' · ')+'!':game===32?(hard?'세 칸':'두 칸')+'씩 똑같이 반복돼!':game===33?'테두리가 똑같아!':'맞았어! '+goal)
 tipShow(reason,1250);tone(820);locked=true
 if(sound&&(!familyMode||!quiet))say(reason)
 after(()=>{locked=false;if(count===rounds)finish();else{ok();draw()}},1250)},String(a))
 if(typeof a==='string')ink(b,a,0,0,.34,w-.26,1.06)
 else model(b,a,0,0,.63,1,C[a%7])})
 }draw()
}
function hunt(){
 let diff=game===24,dig=game===19,claw=game===29,rounds=hard?6:3
 function draw(){
 clear()
 if(dig){
 tell('흙을 두드려 공룡 뼈를 발굴해요',count,12)
 disk(board,0xbd7a47,0,0,.14,4.1,.2)
 for(let i=0;i<5;i++)model(board,18,0,2.4-i*1.2,.49,1.12,W).rotation.z=pi/2
 for(let s of [-1,1])for(let j=0;j<4;j++)model(board,18,s*1.33,1.9-j*1.32,.59,1.03,W).rotation.z=-s*.27
 putGrid(12,4,(i,x,y)=>{let g=tile(x,y,2.37,2.41,i%2?0xc58c53:0xe1ae6c,()=>{g.visible=false;tone(410+i*24);score.textContent=++count+' / 12';if(count===12)after(finish,550)},'흙 '+i);g.position.z=1.08;ball(g,B,.45,-.21,.32,.27,.17,.09)},7.39,5.1)
 return
 }
 if(diff){
 let idx=pick(seq(6)),list=mix([0,1,2,3,4,7,8,9,10,11,12,13]).slice(0,6)
 clue=()=>'위에서 '+(1+Math.floor(idx/2))+'번째 줄 '+(idx%2?'오른쪽':'왼쪽')+'을 비교해 봐.';tell('양쪽에서 다른 물건을 찾아요',count,rounds)
 side(s=>{box(board,W,s*2.84,0,.13,5.39,7.97,.32);putGrid(6,2,(i,x,y)=>{
 let v=s===1&&i===idx?15:list[i],g=model(board,v,x+s*2.84,y,.83,.99);bind(g,()=>{if(i!==idx)return wrong();if(++count===rounds)finish();else advance(draw)},'짝 '+i)
 },2.56,5.31)})
 return
 }
 let list=mix([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]),idx=pick(seq(claw?8:16)),v=list[idx]
 clue=()=>'오른쪽 그림판의 '+(1+Math.floor(idx/4))+'번째 줄을 봐.';tell((claw?'집게로 같은 인형을 뽑아요':'숲에서 같은 물건을 찾아요'),count,rounds)
 let sample=tile(-4.12,0,2.62,3.6,W);model(sample,v,0,.3,.75,1.08);ink(sample,'찾아요',0,-1.12,.36,2,.66)
 let hook=node(board,1.52,3.53,1.45)
 if(claw){box(hook,D,0,2,.1,.18,4,.13);side(s=>box(hook,gold,s*.42,-.17,.17,.17,1,.18).rotation.z=s*.44)}
 putGrid(claw?8:16,4,(i,x,y)=>{
 x+=1.5;if(claw)y-=.58
 if(!claw)for(let j=0;j<3;j++)ball(board,j%2?0x32ab76:0x6acd59,x+j*.46-.49,y-.59,.31,.45,.34,.27)
 let g=model(board,list[i],x,y,.78,claw?.97:.78)
 bind(g,()=>{if(i!==idx)return wrong();locked=true;if(claw){let t0=time;locked=true;moves.push(t=>{let f=Math.min(1,(t-t0)*1.3);hook.position.x=x;hook.position.y=y+.69+4*f;g.position.y=y+4*f})}
 after(()=>{locked=false;if(++count===rounds)finish();else advance(draw)},claw?760:30)},'물건 '+i)
 },6.07,claw?3.75:5.85)
 }draw()
}
function build(){
 let ice=game===28,burger=game===39,block=game===14
 let recipe=burger?[1,3,0,2,1]:mix(seq(6)).slice(0,hard?5:3)
 const names3=['딸기','귤','레몬','민트','소다','포도']
 function put(p,i,x,y,r){
 let c=C[i],g=node(p,x,y,.69);g.scale.setScalar(r)
 if(ice)ball(g,c,0,0,0,.91,.73,.84)
 else if(block){box(g,c,0,0,0,2.02,.74,1);side(s=>disk(g,W,s*.5,0,.51,.12,.06))}
 else{ball(g,[0xe7473d,0xf1a64a,0xffd743,L][i],0,0,0,1.57,i===1?.51:.31,.76)}
 }
 function ask(){clue=()=>'아래에서 왼쪽부터 '+(options.indexOf(recipe[count])+1)+'번째야.';tell((ice?'아이스크림을 쌓아요 · '+names3[recipe[count]]:block?'왼쪽처럼 아래부터 쌓아요':'왼쪽처럼 햄버거를 쌓아요'),count,recipe.length)}
 const y=i=>ice?-1.12+i*.88:-1.48+i*.94
 for(let s of [-1,1]){
 let x=2.64*s
 box(board,W,x,.81,.12,4.97,5.92,.31)
 if(ice){let cone=disk(board,0xd48647,x,-1.75,.63,.65,1.24,.07);cone.rotation.x=pi}
 else box(board,0x8271bb,x,-2,.48,3.93,.23,.5)
 if(s<0)recipe.forEach((a,j)=>put(board,a,x,y(j),.83))
 }
 let options=mix([...new Set(recipe)])
 options.forEach((i,j)=>{let b=tile(spread(j,options.length,8.18),-3.39,1.92,1.43,W,()=>{
 if(recipe[count]!==i)return wrong()
 resetHelp();put(board,i,2.64,y(count),.83);tone();if(++count===recipe.length)finish();else ask()},'재료 '+i);b.userData.drop=true;put(b,i,0,0,burger?.53:.71)})
 ask()
}
function errands(){
 let farm=game===13,vet=game===6,feed=game===36,market=game===5,magic=game===15
 let animals=mix([0,1,2,3,4,5]),fruits=mix([7,8,10,11,13,14]),goal=farm||vet?3:hard?6:4
 let words3=vet?['체온 재기','약 바르기','붕대 감기']:farm?['씨앗','물 주기','수확']:feed?['고기','당근','나뭇잎','생선','사과','대나무']:market?['사과','꽃','나비','별','풍선','자동차']:['빨강','주황','노랑','초록','파랑','보라']
 function draw(){
 clear()
 let a=farm||vet?count:fruits[count],target=farm||vet?count:feed?animals[count]:[7,8,10,11,13,14].indexOf(a)
 tell((farm?'농장 · ':vet?'동물병원 · ':feed?'먹이 · ':market?'장바구니 · ':magic?'물약에 넣어요 · ':'주스에 넣어요 · ')+words3[target],count,goal)
 if(vet||feed){let g=model(board,vet?3:target,0,1.37,1.35,1.95);idle(g);if(vet)model(board,20,2.62,2.57,.51,.76,0xf74666)}
 else if(farm){
 box(board,B,0,.14,.3,8,1.95,.64)
 for(let j=-1;j<=1;j++){ball(board,0x6b462f,2.54*j,.16,.67,.67,.33,.14)
 if(count){box(board,L,j*2.54,1.16,.77,.15,1.88,.18);side(s=>ball(board,L,j*2.54+s*.36,1.36,.89,.46,.19,.14).rotation.z=s*.6)}
 if(count===2)model(board,7,2.54*j,2.47,.95,1,C[0])}}
 else if(market){hoop(board,B,0,1.83,.21,1.65);box(board,0xd9924f,0,.77,.66,5.26,2.39,1);seq(count).forEach(j=>model(board,fruits[j],spread(j,count,3.8),1.7,1.53,.57))}
 else{disk(board,0x7950ab,0,1.24,.47,2.39,.78);disk(board,C[target],0,1.24,.92,2.07,.27);hoop(board,W,0,1.24,1.05,2.24,.06)
 for(let j=0;j<6;j++){let b=ball(board,W,Math.cos(j*4.2)*1.4,1.24+Math.sin(j*4.2)*1.4,1.12,.14);idle(b,.19)}}
 clue=()=>'왼쪽에서 '+(opts.indexOf(target)+1)+'번째, '+words3[target]+'을 골라 봐.';let opts=farm||vet?mix(seq(3)):mix([target,...mix(seq(6).filter(i=>i!==target)).slice(0,hard?3:2)])
 opts.forEach((v,i)=>{let b=tile(spread(i,opts.length,8),-2.73,opts.length===4?2.42:3.26,2.14,W,()=>{if(v!==target)return wrong()
 if(++count===goal){if(farm||vet){star(board,gold,0,1,2.5,1.3)}finish()}else advance(draw)},words3[v])
 b.userData.drop=true
 if(market)model(b,[7,8,10,11,13,14][v],0,0,.74,.93)
 else{if(magic||game===40)ball(b,C[v],0,.3,.69,.56)
 else model(b,vet?20:farm?[17,13,7][v]:[18,13,8,9,7,8][v],0,.3,.68,.61,vet?C[0]:feed?[B,C[1],L,C[4],C[0],L][v]:C[v+2])
 ink(b,words3[v],0,-.65,.4,2.21,.61)}})
 }draw()
}
function runner(){
 let air=game===41,car=game===42,lane=1,need=1,z=0,goal=hard?9:5
 for(let j=-1;j<=1;j++)box(board,car?0x4b5971:air?0x56cbf9:0x403172,j*3.39,0,.1,3.24,8.54,.21)
 let hero=model(board,car?14:16,0,-2.7,.97,1.03)
 if(air)box(hero,W,0,-.07,0,2.43,.35,.27)
 let target=model(board,11,0,0,.6,.77,gold)
 function renew(){need=pick(seq(3));z=3.45;target.position.x=(need-1)*3.39;tell(car?'자동차로 별을 모아요':air?'비행기로 별을 모아요':'로켓으로 별을 모아요',count,goal)}
 function go(i){lane=i;hero.position.x=(i-1)*3.39;tone(480)}
 seq(3).forEach(i=>{bind(board.children[i],()=>go(i),'길 '+i);choice(['◀ 왼쪽','● 가운데','오른쪽 ▶'][i],()=>go(i))})
 bind(target,()=>go(need),'별')
 renew()
 moves.push((t,dt)=>{if(locked)return;z-=dt*(hard?3.9:2.4);target.position.y=z;target.rotation.z=t*1.45
 if(z<-2.06){if(need===lane){ok();if(++count===goal)return finish()}else wrong();renew()}})
}
function dailyRoom(){
 const j=game-50,n=dayStart,rounds=SiaDay.list(j,n),duo=j===4
 let index=0,confirmMic=false
 const replay=$('#old3')
 replay.textContent='🔊 듣기'
 $('#trBack').textContent='‹ 오늘';$('#trBack').onclick=()=>location.hash='day'
 function show(s){tipShow(s,5800)}
 function draw(){
 clear();resetHelp()
 const data=rounds[index],giver=index%2?'시아':'아빠',finder=index%2?'아빠':'시아'
 let [friend,q,yes,no,reason,hint,left,right]=data
 let opts,go=false
 if(duo){
 yes=data[0];no=SiaDay.clues[(n+3*index+5)%8][0];q=finder+' 차례 · 들은 보물을 찾아 줘!'
 reason='정답은 '+yes+'! 열쇠를 찾았어.';hint=data[2]
 box(board,B,0,1,.67,4,2.22,1,.34);box(board,0xe49836,0,2.14,.7,4.23,.77,1.06)
 box(board,gold,0,1.54,1.3,.88,.94,.21);ball(board,D,0,1.56,1.43,.19)
 for(let k=0;k<4;k++)star(board,k<index?gold:W,k-1.5,.49,1.24,.36)
 const a=model(board,1,-3.64,1.26,.99,1.21),b=model(board,2,3.64,1.26,.99,1.21)
 idle(a);idle(b)
 }else if(j===2){
 box(board,0x4b5672,0,1.38,.25,10.6,3.9,.32)
 for(let i=0;i<7;i++)box(board,W,-1.38,.08+i*.44,.49,2.5,.25,.1)
 box(board,D,-4,1.62,.68,1.46,3.44,.59)
 disk(board,index===0?0xff4050:0x754658,-4,2.45,1.06,.55)
 disk(board,index?0x28f682:0x39716e,-4,.86,1.06,.55)
 let car=model(board,14,2.53,1.48,1.1,1.33,C[2]),bunny=model(board,1,-1.42,-.34,1,.68)
 moves.push(t=>{if(index===1&&!go)car.position.x=2.46+Math.cos(t*2)*1.13
 if(index===2&&go)bunny.position.y=Math.min(3.02,bunny.position.y+.076)})
 }else{
 const who=model(board,friend,0,1.27,1.1,1.56)
 moves.push(t=>{who.position.y=1.25+Math.sin(t*(go?8:2))*(go?.23:.09);who.rotation.z=.09*Math.sin(t*2)})
 if(j===1){
 if(q.includes('간식')){box(board,0x61c4ef,2.91,.75,.57,1.65,1.03,.63);seq(6).forEach(i=>idle(ball(board,0xcafaff,2.15+i%3*.67,1.68+.84*Math.floor(i/3),.87,.17+.1*(i%2)),.23))}
 else if(q.includes('잠잘')){box(board,teal,2.86,1.12,.67,.32,2.86,.39);seq(6).forEach(i=>box(board,W,2.57,1.78+i*.14,.69,.54,.1,.32))}
 else{let box3=box(board,0xc98851,3,1.21,.62,2.4,1.65,.5);box(board,gold,3,1.98,.93,2.6,.29,.35);model(board,12,-3,1.22,.9,.91)}
 }else if(j===3){idle(model(board,left,3,1.4,1,.89));star(board,gold,-3,1.5,.67,.63)}
 }
 opts=mix([yes,no]);score.textContent=index+' / '+rounds.length
 const speakQuestion=()=>q+' 첫 번째, '+opts[0]+'. 두 번째, '+opts[1]+'.'
 function answer(a){
 if(locked||pop.open||dead)return
 SiaDay.stop();window.speechSynthesis?.cancel()
 if(a!==yes){attempts++;misses++;tone(230);show('💡 '+hint);Bloom.listen(hint);return}
 if(!misses)firstAnswers++;totalAnswers++
 locked=true;go=true;resetHelp();tone(850);SiaTales.spark()
 msg.textContent=reason;score.textContent=(index+1)+' / '+rounds.length;Bloom.listen(reason)
 replay.onclick=()=>Bloom.listen(reason,true)
 bar.replaceChildren()
 choice(index===rounds.length-1?(duo?'보물 상자 열기':'별 받기'):duo?'역할 바꾸기':'다음 ▶',()=>{locked=false;if(++index===rounds.length)finish();else draw()},'hot')
 }
 function reveal(){
 bar.replaceChildren();msg.textContent=q
 opts.forEach((a,k)=>{
 const t=tile(k?2.64:-2.64,-2.36,5,2.26,k?0xffdea0:0xaee6ff,()=>answer(a),a)
 const pic=duo?SiaDay.clues.find(v=>v[0]===a)[1]:j===0?(a===yes?left:right):null
 if(pic!==null){const g=model(t,pic,0,.32,.79,.81,pic===7?C[0]:null);idle(g,.064)}
 ink(t,a,0,pic===null?0:-.74,.42,4.67,pic===null?.87:.65)
 const b=choice(a,()=>answer(a));b.style.cssText='font-size:clamp(14px,2.6vmin,21px);padding:9px;max-width:47%;line-height:1.16'
 })
 if(!duo){
 const mic=choice('🎤 말하기',()=>{
 const begin=()=>SiaDay.speak(opts,answer,show,mic)
 if(confirmMic){begin();return}
 popup('<h2>🎤 보호자와 함께</h2><p>시작을 누르면 최대 13초간 들어요. 게임은 목소리를 저장하거나 전송하지 않아요.</p><p>기기에서 한국어 인식이 되면 답이나 번호를 말해요. 지원되지 않으면 원하는 답에 노란 테두리가 올 때 “네!”라고 말해요. 이 모드는 주변 소리에도 반응해요.</p>')
 pop.append(button('손으로 고르기',()=>pop.close()),button('마이크 시작',()=>{confirmMic=true;pop.close();begin()},'hot'))
 },'hot')
 mic.style.cssText='font-size:16px;padding:9px'
 }
 replay.onclick=()=>{SiaDay.stop();Bloom.listen(speakQuestion(),true)}
 Bloom.listen(speakQuestion())
 }
 if(duo){
 msg.textContent=giver+' 차례 · '+finder+'는 잠깐 눈을 감아 줘!'
 replay.onclick=()=>Bloom.listen(msg.textContent,true);Bloom.listen(msg.textContent)
 choice(giver+'만 단서 보기',()=>{
 popup('<h2>🔑 '+giver+'가 알려 줄 차례</h2><p>정답은 '+yes+'!</p><p>이름은 말하지 말고 이렇게 설명해 줘.</p><h3>“'+hint+'”</h3>')
 pop.append(button('🔊 단서만 듣기',()=>Bloom.listen(hint,true)),button('가리고 '+finder+'에게 건네기',()=>{pop.close();reveal()},'hot'))
 })
 }else reveal()
 }
 draw()
}

function heart3(){
 let j=game-44,data=Bloom.scenes[j],turn=0
 function draw(){
 clear()
 const [kind,name,friend,item]=data,offset=4+turn*4,question=data[offset],good=data[offset+1],bad=data[offset+2],why=data[offset+3]
 const who=model(board,friend,-2.35,1.1,1.18,1.63)
 const pal=model(board,5===friend?2:5,2.35,1.1,1.18,1.42)
 let prop=model(board,item,0,.58,1.55,.87,C[j])
 if(j===0){
 prop.visible=false
 prop=node(board,1.8,1.9,1.85)
 box(prop,B,0,.14,0,.115,2.48,.1)
 for(let k=-2;k<=2;k++)ball(prop,k%2?C[4]:C[2],k*.63,1.13-k*k*.12,0,.56,.54,.36)
 for(let k=0;k<18;k++){let drop=ball(board,0x42bcff,Math.sin(k*27)*5,0,.38,.047,.16,.06);moves.push(t=>drop.position.y=4-(t*2.2+k*3.17)%5)}
 }
 if(j===3)model(board,8,0,2.3,.9,.83,C[6])
 if(j===4)for(let k=0;k<3;k++)box(board,C[k],-1+k,-.57,.42,.83,.72,.53)
 let glad=false
 moves.push(t=>{who.position.y=1.1+Math.sin(t*(glad?7:2))*(glad?.3:.105);pal.rotation.z=.12*Math.sin(t*2);if(glad){who.position.x+=(-1.52-who.position.x)*.1;pal.position.x+=(1.52-pal.position.x)*.1;if(!j)prop.position.x*=.92}})
 const opts=mix([good,bad])
 function answer(a){
 if(locked)return
 if(a!==good){wrong();tipShow('💡 '+data[7]);Bloom.listen(data[7]);return}
 resetHelp();locked=true;glad=true;tone(790);SiaTales.spark()
 msg.textContent=why;score.textContent=(turn+1)+' / 2';Bloom.listen(why)
 bar.replaceChildren()
 choice(turn?'마음 도장 받기':'다음 장면 ▶',()=>{locked=false;if(++turn===2)finish();else draw()},'hot')
 }
 opts.forEach((a,k)=>{
 const tile3=tile(k?2.65:-2.65,-2.26,5.02,1.94,k?0xffdfa6:0xa5e6ff,()=>answer(a),a)
 ink(tile3,a,0,0,.31,4.77,.78)
 const btn=choice(a,()=>answer(a));btn.style.cssText='font-size:clamp(14px,2.4vmin,21px);max-width:46%;word-break:keep-all;padding:10px;line-height:1.2'
 })
 const voice=()=>Bloom.listen(question+' 첫 번째. '+opts[0]+'. 두 번째. '+opts[1],true)
 $('#old3').textContent='🔊 듣기';$('#old3').onclick=voice
 $('#trBack').textContent='‹ 마음';$('#trBack').onclick=()=>location.hash='heart'
 msg.textContent=question;score.textContent=turn+' / 2'
 Bloom.listen(question+' 첫 번째. '+opts[0]+'. 두 번째. '+opts[1])
 }
 draw()
}

switch(game){
 case 50:case 51:case 52:case 53:case 54:dailyRoom();break
 case 44:case 45:case 46:case 47:case 48:case 49:heart3();break
 case 26:case 27:rideGarden();break
 case 0:puzzle3();break
 case 1:case 43:pairs3();break
 case 2:case 4:case 10:case 11:case 20:case 38:decorate3();break
 case 3:egg3();break
 case 5:case 6:case 13:case 15:case 36:case 40:errands();break
 case 7:case 12:case 16:case 18:case 30:case 37:chase();break
 case 8:roads();break
 case 9:case 34:music();break
 case 14:case 28:case 39:build();break
 case 17:case 35:pathGame();break
 case 19:case 23:case 24:case 29:hunt();break
 case 21:case 22:case 25:case 32:case 33:words();break
 case 31:case 41:case 42:runner();break
}
frame(performance.now())
}
