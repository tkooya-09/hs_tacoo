window.siaLife=async function(room){
const places=['햇살 유치원','별빛 학교','마을 병원','과일 마트','소방서','경찰서','시아네 집','동물 정원'],inside=room>=0,house=room===6,garden=room===7,work=room>=0&&room<6
const state=get('lifePark2',{wins:{},progress:{},pet:-1,xp:0,care:[],theme:0,slots:[0,1,2,3,4,5],pos:[0,3]})
const save=()=>set('lifePark2',state),total=()=>Object.keys(state.wins).length,serialNo=serial
let petNames=['구름 토끼','초코 강아지','치즈 고양이'],theme=['#ffb4bf','#87d7cc','#bea0fc','#ffdb78']
const tasks=[
[['가방을 어디에 둘까?','가방 놓기','가방을 정리했어!'],['친구들과 동그랗게 모여 노래하자.','노래하기','랄랄라! 친구들이 따라 불렀어.'],['빨강, 노랑, 파랑 블록으로 탑을 쌓자.','블록 쌓기','우리가 만든 탑이 완성됐어!']],
[['칠판에서 사과의 첫 글자를 찾아 줘.','한글 칠판','사, 과! 두 글자를 읽었어.'],['책상 위 구슬을 모두 세어 볼까?','수 세기','구슬 세기 성공!'],['그림책을 책장에 돌려놓자.','책 정리','책을 꽂고 수업을 마쳤어.']],
[['꼬마 곰이 왔어. 이름표를 찾아 접수하자.','접수대','곰돌이 이름을 적었어.'],['진찰대에서 곰 인형의 심장 소리를 들어 봐.','진찰대','콩닥콩닥! 곰돌이가 웃었어.'],['곰돌이가 좋아하는 별 스티커를 선물하자.','스티커','용기 내 준 곰돌이에게 별을 붙였어!']],
[['손님이 빨간 사과를 부탁했어.','사과','사과를 바구니에 담았어.'],['두 번째 주문은 포도송이야.','포도','보라색 포도도 담았어.'],['계산대에서 과일 두 가지를 계산하자.','계산대','영수증을 건네고 인사했어!']],
[['출동 준비! 노란 소방 모자를 챙기자.','소방 모자','모자 준비 완료!'],['훈련용 소방차의 불빛을 켜자.','소방차','반짝반짝! 소방차가 도착했어.'],['연습용 물방울 표적을 맞혀 보자.','물방울','소방 훈련을 마쳤어!']],
[['분실물 센터에 토끼가 왔어. 이야기를 들어 보자.','상담 창구','“파란 가방을 잃어버렸어.”'],['분실물 선반에서 파란 가방을 찾아 줘.','물건 찾기','가방 안에 토끼 이름표가 있어!'],['가방을 기다리는 토끼에게 돌려주자.','토끼 친구','토끼가 고맙다고 인사했어!']]
]
root.className='lifePark'
root.innerHTML=`<style>
#root.lifePark{height:100dvh;max-width:none;width:100%;display:grid;grid-template-rows:auto auto minmax(0,1fr) auto;padding:0;background:linear-gradient(#8edbff,#fcf4c8);color:#263659;overflow:hidden}
.lifePark .lrow{display:flex;align-items:center;justify-content:center;gap:7px;padding:7px 6px;flex-wrap:wrap}
.lifePark button{font-size:clamp(14px,2.15vmin,23px);min-height:42px;padding:8px 14px;box-shadow:0 4px #28476440;line-height:1.15}
.lifePark .lrow b{flex:1;font-size:clamp(17px,3vmin,32px)}
#lmsg{margin:4px auto 0;background:#fffffff5;padding:8px 18px;border-radius:22px;font-size:clamp(15px,2.25vmin,24px);max-width:98%;color:#313759;z-index:2}
#lscene{min-height:0;position:relative;overflow:hidden;touch-action:none}#lscene canvas{display:block;touch-action:none}
#lscene button{position:absolute;transform:translate(-50%,-50%);min-height:34px;border:2px solid white;border-radius:14px;padding:6px 10px;color:white;font-size:clamp(12px,1.9vmin,20px);white-space:nowrap}
#ltools{background:#fff4daae;padding-bottom:12px}
@media(max-width:600px),(max-height:520px){.lifePark button{padding:6px 8px;min-height:36px;font-size:14px}#lscene button{padding:5px 4px;font-size:12px}#lmsg{padding:5px 10px}.lifePark .lrow{gap:5px;padding:5px}}
</style><div class="lrow"><button id="lback">${inside?'‹ 마을':'‹ 동산'}</button><b>${inside?places[room]:'시아의 생활 마을'}</b><button id="lmap">🗺️ 지도</button><button id="lstar">⭐ ${wallet().stars}</button></div><div id="lmsg" aria-live="polite">마을을 열고 있어요</div><div id="lscene"></div><div class="lrow" id="ltools"></div>`
const el=$('#lscene'),tools=$('#ltools'),msg=$('#lmsg')
function tell(t){msg.textContent=t;Bloom.listen(t)}
function enter(i){if(pop.open)pop.close();location.hash=i<0?'life':'life-'+i}
$('#lback').onclick=()=>inside?enter(-1):home()
$('#lstar').onclick=shop
$('#lmap').onclick=()=>{
 popup('<h2>시아의 모험 수첩</h2><p>학교와 직업 도장 '+total()+' / 6</p>')
 places.forEach((v,i)=>{let b=button(v+(state.wins[i]?' ✓':''),()=>{if(i===room)pop.close();else enter(i)},i===room?'hot':'');b.style.cssText='width:45%;font-size:16px;margin:4px;padding:10px 3px';pop.append(b)})
 pop.append(document.createElement('br'),button('기존 마을',()=>{pop.close();location.hash='town'}),button('닫기',()=>pop.close()))
}
let T
try{T=await import('./assets/three.js');if(serial!==serialNo)return

 const renderer=new T.WebGLRenderer({alpha:true,antialias:true}),canvas=renderer.domElement
 renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.45))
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
// Model coordinates: ground y=0, entrance faces +Z.
const buildings=['경찰서','우체국','도서관','마트','교회']
const colors=['#2754a3','#bd3348','#8051a7','#167b64','#b45533']
function build(i,g,{obj,box,ball,pole,group,roof,door,pane,disk}){
 const cream='#fff6dc',gold='#ffbb33',glass='#85d8e9',navy='#22396f',rose='#ee4454',cobalt='#3665c9',green='#30ae74',lilac='#915cc9',berry='#bd5542',wood='#904336'
 const sides=[-1,1]
 function bar(x,y,z,w,h,d,c,r=0){let b=box(g,c,x,y,z,w,h,d);b.rotation.z=r;return b}
 function line(x1,y1,x2,y2,z,r,col){bar((x1+x2)/2,(y1+y2)/2,z,Math.hypot(x2-x1,y2-y1),r,r,col,Math.atan2(y2-y1,x2-x1))}
 function shell(h,col,trim){
 bar(0,h/2,0,4,h,2.52,col)
 bar(0,.145,0,4.08,.29,2.62,trim)
 for(let s of sides)for(let t of sides){
 let side=group(1.99*s,0,.57*t,g);side.rotation.y=s*Math.PI/2
 pane(side,0,1.12,0,.56,.73)}
 door(g,trim)}
 function awning(a,b,y){
 for(let k=-5;k<=5;k++){let col=k%2?a:b
 bar(k*.375,y,1.55,.38,.15,.77,col).rotation.x=.32
 ball(g,col,k*.375,y-.14,1.89,.19,.17,.112)}}
 function blooms(x){
 bar(x,.44,1.49,.93,.27,.37,wood)
 for(let n=-1;n<2;n++){ball(g,green,x+n*.27,.64,1.51,.19,.18,.17);ball(g,n?gold:rose,x+n*.27,.76,1.57,.105)}}
 if(i===0){
 shell(2.56,'#badffa',cobalt)
 bar(0,2.64,0,4.39,.27,2.87,navy)
 bar(0,2.82,0,4.11,.13,2.67,cobalt)
 for(let s of sides){
 pane(g,1.26*s,1.07,1.28,.83,.83)
 pane(g,1.35*s,2.07,1.28,.64,.38)
 bar(s*.47,3.18,.16,.88,.43,.73,s<0?rose:'#469cf9')
 }
 bar(0,2.97,.16,2.07,.18,.86,cream)
 bar(0,1.58,1.59,1.54,.16,.7,navy)
 disk(g,cream,0,2.32,1.46,.714);disk(g,navy,0,2.32,1.55,.605)
 for(let j=0;j<5;j++){
 let a=j*2*Math.PI/5
 let tip=obj(g,'tri',gold,-.144*Math.sin(a),2.32+.144*Math.cos(a),1.65,.45,.377,.09)
 tip.rotation.z=a}
 disk(g,gold,0,2.32,1.65,.252)
 for(let j=0;j<3;j++)bar(-1.61+j*.27,.62,1.43,.13,.11,.09,gold)
 }else if(i===1){
 shell(1.96,'#ffb895',rose)
 roof(g,4.27,1.17,2.78,1.99,rose)
 for(let s of sides)pane(g,1.24*s,1.08,1.29,.78,.72)
 bar(0,2.28,1.55,1.74,1.09,.17,rose)
 bar(0,2.28,1.65,1.56,.91,.105,cream)
 for(let s of sides)line(0,2.16,s*.72,2.65,1.74,.068,rose)
 ball(g,gold,0,2.18,1.79,.098)
 pole(g,navy,-1.38,.35,1.79,.118,.7,.118)
 bar(-1.38,.91,1.8,.69,.84,.59,rose)
 ball(g,rose,-1.38,1.32,1.8,.345,.245,.296)
 bar(-1.38,1.13,2.105,.46,.087,.049,navy);bar(-1.38,.83,2.11,.27,.145,.044,cream)
 blooms(1.27)
 }else if(i===2){
 shell(2.27,'#ffe0a4',lilac)
 bar(0,2.3,0,4.41,.33,2.94,lilac)
 for(let s of sides){
 let x=1.24*s
 bar(x,1.22,1.3,1.1,1.56,.15,wood)
 for(let row of [0,1])for(let j=0;j<4;j++){
 let h=.44+.075*((j+row)%3)
 bar(x-.336+.222*j,.54+row*.708+h/2,1.425,.19,h,.16,[green,rose,cobalt,gold,lilac][j+row])
 bar(x-.336+.222*j,.66+row*.708,1.514,.16,.04,.025,cream)}
 for(let y of [.48,1.18,1.93])bar(x,y,1.43,1.11,.097,.24,wood)
 bar(s*1.81,1.26,1.32,.145,1.98,.25,cream)
 }
 for(let j=0;j<3;j++){
 let y=2.66+j*.384,a=group(.12*(j%2),y,.12,g);a.rotation.y=[-.11,.14,-.06][j]
 box(a,[cobalt,rose,green][j],0,0,0,2.71-j*.24,.39,1.59)
 box(a,cream,.05,0,.077,2.52-j*.24,.215,1.53)}
 bar(.53,3.27,1.03,.225,.56,.086,gold)
 for(let s of sides){bar(.317*s,1.96,1.55,.69,.51,.12,cream,s*.22)}
 }else if(i===3){
 shell(2.04,'#fff0b4',green)
 bar(0,2.17,0,4.43,.38,2.89,green)
 for(let s of sides){pane(g,1.25*s,1.12,1.28,.96,.86);blooms(1.25*s)}
 awning(green,cream,1.9)
 for(let s of sides)ball(g,rose,.263*s,2.91,.13,.601,.686,.605)
 bar(0,3.61,.13,.14,.57,.14,wood,-.32)
 ball(g,'#67c643',.39,3.76,.12,.414,.168,.21).rotation.z=.42
 ball(g,'#ffb2a2',-.46,3.19,.62,.104,.159,.055)
 for(let j=0;j<4;j++)ball(g,[gold,rose,green,gold][j],-1.57+j*.2,.81,1.65,.11)
 }else{
 shell(1.95,'#ffe4c7',berry)
 roof(g,4.17,1.17,2.68,1.97,berry)
 for(let s of sides){
 let x=s*1.34
 disk(g,cream,x,1.36,1.37,.374);bar(x,1,1.36,.75,.8,.135,cream)
 disk(g,glass,x,1.36,1.46,.264);bar(x,1,1.46,.525,.76,.11,glass)
 bar(x,1.14,1.56,.06,1.03,.056,cream);bar(x,1.2,1.56,.54,.069,.056,cream)
 blooms(x)}
 bar(0,2.84,.95,1.35,2.11,1.36,cream)
 bar(0,3.89,.95,1.52,.18,1.48,wood)
 obj(g,'k',berry,0,4.41,.95,1.02,1.12,1.02).rotation.y=.785
 bar(0,5.19,.95,.13,.94,.13,gold);bar(0,5.335,.95,.649,.131,.13,gold)
 disk(g,wood,0,3.02,1.67,.36);bar(0,2.81,1.68,.71,.42,.11,wood)
 obj(g,'k',gold,0,2.94,1.82,.307,.606,.25);ball(g,gold,0,2.614,1.82,.103)
 bar(0,1.65,1.87,1.46,.19,.75,berry)
 }
}

function houseShape(i,g,x,z){
 let col=[blue,mint,red,pink,'#eb7a38','#8870d8'][i]
 let h=[2.55,2.52,2.66,1.88,1.95,2.4][i]
 shade(g,.22,-.12,2.56,1.75)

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
function roomBase(){
 const p=fixed,oak='#d88f68',rose='#ea6595',lilac='#9574d4'
 box(p,oak,0,-.25,0,12.4,.46,8.6)
 for(let i=0;i<14;i++)box(p,i%2?'#ffc992':'#ffd8ab',0,-.06,-3.9+i*.6,12,.14,.596)
 box(p,house?theme[state.theme]:['#ffce81','#9cdbe5','#a3e0d8','#ffe083','#ffb0a0','#a5c7ff'][room],0,2.44,-4.15,12.32,5,.32)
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
}
const skin=['#df6a33','#4468bc','#9c54b2','#119278','#c53d51','#3155a8','#cc5086','#398454']
const point=i=>({x:(i%4-1.5)*6,z:i<4?-7.4:5.5})
const goal=[],actives=[],loops=[],furniture=[],keys=new Set()
let raf,last=0,clockTime=0,walking=[],afterWalk=null,dead=false,zoom=1,w,h,reach=0,selected=-1,edit=false
const control=(name,fn,style='')=>{let b=button(name,fn,style);tools.append(b);return b}
function pin(name,x,y,z,fn,c){
 const b=button(name,fn);b.style.background=c;el.append(b);pins.push([b,new T.Vector3(x,y,z)]);return b
}
function sign(p,text,x,y,z,size=1){
 const a=document.createElement('canvas');a.width=384;a.height=160
 let ctx=a.getContext('2d');ctx.fillStyle='#fff8df';ctx.fillRect(0,0,384,160);ctx.fillStyle=ink;ctx.font='bold 106px sans-serif';ctx.textBaseline='middle';ctx.textAlign='center';ctx.fillText(text,192,78,354)
 let texture=new T.CanvasTexture(a);texture.colorSpace=T.SRGBColorSpace
 let mesh=new T.Mesh(new T.PlaneGeometry(2.4*size,size),new T.MeshBasicMaterial({map:texture}));p.add(mesh);mesh.position.set(x,y,z);mesh.rotation.x=-.21;actives.push(mesh)
}
function petModel(parent,type){
 const g=group(0,0,0,parent),fur=[white,'#b86d40','#ffa649'][type]
 ball(g,fur,0,.41,0,.42,.42,.46);ball(g,fur,0,.96,.09,.57,.52,.51)
 for(let s of [-1,1]){
 if(type===0){ball(g,fur,.25*s,1.58,0,.17,.44,.15);ball(g,'#ff95ab',.25*s,1.61,.088,.098,.28,.08)}
 else if(type===1)ball(g,wood,s*.53,.98,.08,.2,.45,.26).rotation.z=s*.23
 else obj(g,'k',fur,s*.32,1.41,.04,.23,.53,.24)
 ball(g,ink,s*.21,.99,.56,.065,.09,.065);ball(g,white,s*.21+.018,1.02,.62,.022)
 ball(g,'#ff9289',s*.34,.86,.49,.082,.042,.05);ball(g,fur,s*.25,.12,.21,.18,.13,.19)
 }
 ball(g,ink,0,.86,.61,.062,.046,.035);pole(g,red,0,.54,0,.41,.095,.42);ball(g,yellow,0,.51,.44,.092)
 let tail=ball(g,fur,0,.46,-.44,.13,.24,.16)
 loops.push(t=>{tail.rotation.z=.7*Math.sin(t*7);g.rotation.z=.046*Math.sin(t*3)})
 shade(g,0,0,.46,.36);return g
}
function apple(p,x,y,z,c=red,r=.29){
 ball(p,c,x,y,z,r,r*.96,r);ball(p,mint,x+.1,y+r,z,.15,.058,.078).rotation.z=.4
}
function pack(p,c){box(p,c,0,.48,0,1.07,1.11,.6);box(p,white,0,.34,.33,.78,.41,.11);ball(p,yellow,0,.61,.35,.09);obj(p,'t',c,0,1,0,.24,.24,.24)}
function boardBooks(g){
 box(g,wood,0,.86,0,2.34,1.77,.66)
 for(let j=0;j<2;j++)for(let a=0;a<7;a++)box(g,[mint,pink,yellow,blue,white][(j+a)%5],(a-3)*.28,.49+j*.8,.22,.24,.47+(a%3)*.09,.43)
}
function activities(){
 const where=state.progress[room]||0
 tell((where+1)+'/3 · '+tasks[room][where][0])
}
function schoolChoice(k){
 const stage=state.progress[room]||0
 if(k!==stage){tell('먼저 '+tasks[room][stage][1]+'부터 해 보자.');return}
 function success(){
 if(pop.open)pop.close();reach=1;tone(830);SiaTales.spark()
 state.progress[room]=(stage+1)%3
 if(stage<2){save();tell(tasks[room][stage][2]+' '+tasks[room][stage+1][0]);return}
 state.wins[room]=(state.wins[room]||0)+1;save();bonusGift();cheer(true);$('#lstar').textContent='⭐ '+wallet().stars
 popup('<h2>🏅 '+places[room]+' 도장!</h2><p>'+tasks[room][2][2]+'</p><p>도장 '+total()+' / 6 · ⭐ +3</p>')
 let next=seq(6).find(i=>!state.wins[i])
 if(next===undefined)pop.insertAdjacentHTML('beforeend','<h3>🌈 시아 마을의 멋진 이웃이 됐어!</h3>')
 pop.append(button('마을로',()=>enter(-1)),button(next===undefined?'동물 정원':'다음 · '+places[next??7],()=>enter(next??7),'hot'),button('한 번 더',()=>{pop.close();activities()}))
 pop.oncancel=activities
 }
 const practice={
 '0-1':['북을 따라 쳐 봐!',['짝짝','콩','짝짝','콩'],['짝짝','콩']],
 '0-2':['아래부터 한 층씩 쌓아 봐.',['🟥','🟨','🟦'],['🟨','🟦','🟥']],
 '1-2':['책등 번호 순서로 꽂아 줘.',['📕 1','📗 2','📘 3'],['📗 2','📘 3','📕 1']],
 '2-1':['청진기를 누르고 콩닥 소리를 들어 봐.',['🩺','🩺','🩺'],['🩺']],
 '3-2':['주문대로 찍은 뒤 영수증을 줘.',['🍎','🍇','🧾'],['🧾','🍎','🍇']],
 '4-2':['물방울 세 개를 모두 눌러 줘.',['💧','💧','💧'],['💧','💧','💧']],
 '5-1':['토끼의 파란 가방을 찾아 줘.',['🟦 가방'],['🟥 가방','🟦 가방','🟨 가방']]
 }[room+'-'+stage]
 if(practice){
 let [prompt,target,choices]=practice,num=0
 popup('<h2>'+prompt+'</h2><p id="sequence" style="font-size:26px;min-height:39px"></p><div id="tryIt"></div><p id="lifeHint" aria-live="polite"></p>')
 function display(){ $('#sequence').textContent=target.map((v,i)=>i<num?'✓':room===5?'？':v).join('  ') }
 display();Bloom.listen(prompt+(room===0&&stage===1?' 짝짝, 콩, 짝짝, 콩.':''))
 for(let v of choices){
 let b=button(v,()=>{
 if(num>=target.length)return
 if(v!==target[num]){tone(246);$('#lifeHint').textContent='다음은 '+target[num]+' 순서야.';return}
 if(room===4||room===1||room===3||stage===2&&room===0)b.disabled=true
 if(room===2){tone(185,.14);later(()=>tone(147,.13),170)}else tone(v==='콩'?300:520+num*80)
 num++;display();$('#lifeHint').textContent=num+' / '+target.length
 if(num===target.length)success()
 })
 b.style.cssText='min-width:70px;min-height:64px;font-size:25px;margin:5px';$('#tryIt').append(b)
 }
 pop.append(button('다시 보기',()=>pop.close()));return
 }
 const card=[
 [['가방에 달린 내 이름은?','시아','토끼','곰돌이'],['짝짝, 콩, 짝짝, 다음은?','콩','쉿','짝짝'],['맨 아래 빨강, 그 위 노랑, 마지막은?','파랑','빨강','노랑']],
 [['사과의 첫 글자는?','사','과','나'],['책상 위 구슬은 몇 개였지?',String(beads),String(beads-1),String(beads+1)],['책을 다 읽었어. 어디에 둘까?','책장','바닥','창문']],
 [['오늘 온 인형의 이름표는?','곰돌이','토끼','시아'],['가슴에서 두근두근 소리를 듣는 물건은?','청진기','빗','연필'],['별 스티커를 골라 줘.','⭐','🌷','🍇']],
 [['사과는 무슨 색이었지?','빨강','파랑','보라'],['포도와 같은 색을 찾아 줘.','보라','노랑','초록'],['사과 한 개와 포도 한 송이, 몇 가지일까?','2','1','3']],
 [['소방 모자 색은?','노랑','파랑','분홍'],['소방차 위에서 본 두 색은?','빨강과 파랑','초록과 보라','하양과 노랑'],['물방울과 같은 모양은?','💧','☀️','🌙']],
 [['누가 잃어버린 물건을 찾으러 왔지?','토끼','사자','판다'],['토끼의 가방은 무슨 색이지?','파랑','빨강','노랑'],['가방을 돌려주기 전에 확인할 것은?','이름표','간식','날씨']]
 ][room][stage]
 popup('<h2>'+card[0]+'</h2>');const answers=mix(card.slice(1));Bloom.listen([card[0],...answers].join('. '))
 for(let v of answers)pop.append(button(v,()=>{if(v===card[1])success();else{tone(250);$('#lifeHint').textContent='한 번 더 생각해 봐. '+tasks[room][stage][0];Bloom.listen($('#lifeHint').textContent)}}))
 pop.insertAdjacentHTML('beforeend','<p id="lifeHint" aria-live="polite"></p>');pop.append(button('다시 보기',()=>pop.close()))
}
const beads=3+Math.floor(Math.random()*3)
function station(k){
 const x=(k-1)*4.05,g=group(x,0,-1.32,scene),p=group(0,1.22,0,g),c=[mint,'#ec8861',blue][k]
 box(g,c,0,.57,0,3.15,1.14,1.71);box(g,white,0,1.17,0,3.3,.15,1.84)
 for(let s of [-1,1])box(g,white,s*.96,.57,.87,.56,.12,.09)
 shade(g,0,0,1.84,1)
 if(room===0){
 if(!k){pack(p,pink);sign(p,'시아',0,.38,.42,.32)}
 if(k===1){pole(p,red,0,.39,0,.72,.72,.72);pole(p,white,0,.78,0,.76,.12,.76);sign(p,'♫',0,1.37,0,.63)}
 if(k===2)for(let i=0;i<3;i++)box(p,[red,yellow,blue][i],0,.24+i*.48,0,1.45-i*.31,.47,.8)
 }else if(room===1){
 if(!k){box(p,'#206b5c',0,1,0,3,1.95,.18);sign(p,'사과',0,1,.13,.82)}
 if(k===1)for(let i=0;i<beads;i++)ball(p,[pink,yellow,mint,blue,red][i],(i-(beads-1)/2)*.58,.33,0,.276)
 if(k===2)boardBooks(p)
 }else if(room===2){
 if(!k)sign(p,'곰돌이',0,.6,0,.78)
 if(k===1){let teddy=petModel(p,1);for(let s of [-1,1])ball(teddy,wood,.43*s,1.38,0,.2);let ring=obj(p,'t',ink,1,.76,.27,.39);ball(p,blue,1,.38,.34,.17)}
 if(k===2)sign(p,'⭐',0,.8,0,1.2)
 }else if(room===3){
 if(!k)for(let i=-1;i<=1;i++)apple(p,i*.81,.43,0,red,.39)
 if(k===1){for(let i=0;i<4;i++)for(let l=0;l<=i;l++)ball(p,'#9055d6',(l-i/2)*.41,.22+i*.37,0,.229);ball(p,mint,0,1.66,0,.47,.13,.22)}
 if(k===2){box(p,ink,0,.48,0,2,.84,1);sign(p,'₩',0,.55,.53,.55);box(p,white,0,.98,0,1.31,.22,.35)}
 }else if(room===4){
 if(!k){ball(p,yellow,0,.37,0,.81,.72,.73);pole(p,yellow,0,.25,0,1,.13,.95);box(p,red,0,.69,.65,.31,.34,.11)}
 if(k===1){box(p,red,0,.69,0,2.29,1,.99);box(p,'#96e0f8',.58,1.21,0,.95,.61,.92);for(let i of [-1,1]){ball(p,ink,i*.72,.34,.49,.32);let light=ball(p,i<0?red:blue,i*.23,1.68,0,.18);loops.push(t=>light.scale.y=.18+(state.progress[4]===2?.13*Math.sin(t*10+i):0))}}
 if(k===2){obj(p,'k',blue,0,1.03,0,.55,1.11,.55);ball(p,blue,0,.55,0,.56)}
 }else{
 if(k===1)for(let i=-1;i<=1;i++){let a=group(i*.93,0,0,p);a.scale.setScalar(.78);pack(a,[yellow,blue,red][i+1])}
 else petModel(p,0)
 }
 hit(g,0,1,0,3.3,3,1.8,k)
 const b=pin(tasks[room][k][1],x,.68,.03,()=>activate(k),skin[room])
 loops.push(t=>{let now=state.progress[room]||0;p.position.y=1.22+(now===k?.08*Math.sin(3*t):0)
 b.style.outline=now===k?'4px solid #ffd847':'none';b.style.opacity=k<now?.69:1})
}
function choosePet(){
 popup('<h2>누구와 함께 살까?</h2><p>친구를 바꿔도 함께 쌓은 마음은 남아.</p>')
 petNames.forEach((v,i)=>pop.append(button(['🐰','🐶','🐱'][i]+v,()=>{state.pet=i;save();pop.close();render()})))
 pop.append(button('닫기',()=>pop.close()))
}
function petInfo(){return state.pet<0?'함께 지낼 친구를 골라 줘.':petNames[state.pet]+' · '+['아기','꼬마','단짝'][Math.min(2,Math.floor(state.xp/3))]+' ♥ '+state.xp}
function care(i){
 if(state.pet<0)return choosePet()
 if(state.care.includes(i)){tell('이번에는 '+['먹이','빗질','공놀이'].filter((_,j)=>!state.care.includes(j)).join(' 또는 ')+'를 해 보자.');return}
 state.care.push(i);state.xp++;reach=1;SiaTales.spark();tone(720)
 let happy=state.care.length===3
 if(happy){state.care=[];bonusGift();$('#lstar').textContent='⭐ '+wallet().stars;cheer(true)}
 save();tell(petInfo()+' · '+(happy?'모두 돌봤어! 별 세 개를 받았어.':['냠냠!','털이 보송보송해!','공을 잡았어!'][i]))
}
function yard(){
 for(let i=-2;i<=2;i++){tree(i*2.65,-3.5,i+3);bush(i*2.65,-2.62,white)}
 for(let i=0;i<3;i++){
 let x=(i-1)*4,g=group(x,0,-1.09)
 pole(g,white,0,.25,0,1.24,.45,1.24)
 if(i===0){pole(g,pink,0,.66,0,.85,.43,.85);for(let k=-1;k<=1;k++)apple(g,k*.46,.94,0,red,.24)}
 if(i===1){box(g,wood,0,.78,0,1.9,.29,.54);for(let k=0;k<6;k++)box(g,blue,.31-k*.21,1.1,0,.11,.54,.46)}
 if(i===2){ball(g,yellow,0,1.12,0,.68);for(let s of [-1,1])ball(g,red,s*.32,1.23,.54,.13)}
 hit(g,0,1,0,2.7,2,2.4,i)
 const b=pin(['먹이','빗질','공놀이'][i],x,.26,.56,()=>activate(i),skin[room])
 loops.push(()=>b.style.opacity=state.care.includes(i)?.6:1)
 }
 control('🐾 친구 선택',choosePet,'hot');control('우리 집',()=>enter(6));tell(petInfo())
 if(state.pet<0)choosePet()
}
function slot(i){return [(i%3-1)*4,i<3?-2.18:1.33]}
function arrange(){
 if(state.flowers===31){
 let pot=group(0,1.91,-3.19)
 pole(pot,wood,0,0,0,.41,.49,.36)
 for(let j=-2;j<=2;j++){pole(pot,mint,j*.18,.39,0,.033,.54,.03);ball(pot,j%2?yellow:pink,j*.2,.7-Math.abs(j)*.12,.02,.15)}
 }
 for(let i=0;i<6;i++){
 let g=group(0,0,0,scene),c=theme[state.theme];furniture.push(g)
 if(!i){box(g,wood,0,.36,0,2.79,.7,2.14);box(g,white,0,.75,0,2.7,.37,2.03);box(g,c,0,1,.36,2.71,.29,1.31);box(g,'#fff4cd',0,1,-.63,1.98,.36,.57)}
 if(i===1)boardBooks(g)
 if(i===2){box(g,c,0,.63,0,2.91,.84,1.49);box(g,c,0,1.16,-.64,2.91,1.41,.44);for(let v of [-1,1])box(g,white,v*.87,1.25,0,.74,.59,.48)}
 if(i===3){pole(g,wood,0,.54,0,.24,1,.24);pole(g,white,0,1,0,1.18,.2,1.18);apple(g,0,1.38,0)}
 if(i===4){pole(g,wood,0,.36,0,.52,.75,.52);for(let k=0;k<6;k++)ball(g,k%2?mint:'#6ac245',Math.sin(k)*.38,1.32,Math.cos(k)*.39,.31,.83,.3).rotation.z=-Math.sin(k)*.58}
 if(i===5){pole(g,c,0,.26,0,1,.47,.94);pole(g,white,0,.46,0,.81,.18,.8);ball(g,pink,0,.66,0,.42,.19,.36)}
 shade(g,0,0,1.42,1.04)
 }
 settle()
 control('🛋️ 가구 옮기기',b=>{edit=!edit;selected=-1;b.textContent=edit?'✓ 배치 완료':'🛋️ 가구 옮기기';settle();tell(edit?'가구를 끌거나 두 개를 차례로 눌러 자리를 바꿔 줘.':'배치를 저장했어.')},'hot')
 control('🎨 색 바꾸기',()=>{state.theme=(state.theme+1)%4;save();render()})
 control('🐾 동물 정원',()=>enter(7))
 control('기존 집',()=>location.hash='house')
 tell('우리 집 가구를 옮기고 색을 바꿔 봐!')
}
function settle(){furniture.forEach((g,i)=>{let [x,z]=slot(state.slots[i]);g.position.set(x,i===selected?.54:0,z)})}
function swap(i,j){
 if(j>=0&&i!==j){[state.slots[i],state.slots[j]]=[state.slots[j],state.slots[i]];save();tone(820);tell('가구 자리를 바꿨어!')}
 selected=-1;settle()
}

const arc=geo.arc=new T.TorusGeometry(1,.109,8,24,pi)
function murals(){
 for(let s of [-1,1]){
 let g=group(s*3.85,3.13,-3.74)
 const trim=skin[room]
 box(g,trim,0,0,0,2.84,2.24,.19)
 box(g,room===1?'#206453':white,0,0,.13,2.62,2.02,.1)
 if(room===0||house){
 if(s<0){
 for(let k=0;k<4;k++){const ring=obj(g,'t',[red,yellow,mint,blue][k],0,-.5,.26,1-k*.174);ring.geometry=arc}
 for(let j=-1;j<=1;j++)ball(g,'#b6eafa',.53*j,-.51,.34,.54,.25,.1)
 }else{
 for(let i=0;i<8;i++)ball(g,house?pink:'#ff9b37',Math.cos(i*pi/4)*.59,Math.sin(i*pi/4)*.59,.32,.28,.28,.09)
 disk(g,yellow,0,0,.45,.45);for(let j of [-1,1])ball(g,ink,.16*j,0,.53,.055)
 }
 }else if(room===1)sign(g,s<0?'가 나 다':'1 2 3',0,0,.24,.97)
 else if(room===2||room===4){
 if(s===-1&&room===2){box(g,red,0,0,.32,1.54,.49,.16);box(g,red,0,0,.32,.49,1.54,.16)}
 else if(s===1&&room===4)sign(g,'119',0,0,.28,.93)
 else {for(let i=-1;i<=1;i++){box(g,trim,i*.63,0,.35,.12,.89,.09).rotation.z=.57;box(g,trim,i*.63+.31,0,.35,.12,.89,.09).rotation.z=-.57}}
 }else if(room===3){
 for(let i=-3;i<=3;i++)box(g,i%2?mint:white,i*.38,1,.39,.39,.2,.72).rotation.x=.28
 for(let i=-1;i<=1;i++)apple(g,i*.64,-.2,.38,s>0?'#8956bc':red,.31)
 }else{
 if(s===-1)sign(g,'경찰',0,0,.26,.93)
 else {disk(g,blue,0,0,.24,.92);disk(g,yellow,0,0,.33,.72);sign(g,'★',0,0,.42,.57)}
 }
 }
}
if(!inside){
 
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
 bridge(-4.5,'#ec4853',8);bridge(4.5,'#3872c9',9)
for(let s of [-1,1]){
 box(fixed,'#a7dd71',0,-.43,s*6.91,26,.91,10.25)
 for(let z of [s*3.03,s*10.24])box(fixed,'#ffe4ba',0,.04,z,24.83,.061,1.62)
 for(let x of [-12,-6,0,6,12])box(fixed,'#ffe4ba',x,.047,s*6.5,1.4,.052,7.7)
 for(let x=-11;x<=11;x+=2){tree(x,s*11.38,x+13);bush(x+.68,s*11.21,pink)}
 for(let x of [-11,-7,-2,2,7,11]){lamp(x,s*2.11);bush(x+.61,s*2.13,white)}
 }
 box(fixed,'#67ccf4',0,-.35,0,26,.5,3.97)
 for(let j=0;j<52;j++)box(fixed,'#b1edff',12*Math.sin(87*j),-.088,1.58*Math.cos(j*19),.35,.025,.075)
 for(let i=0;i<8;i++){
 let {x,z}=point(i),g=group(x,0,z)
 if(i===7){
 for(let a of [-1,1]){tree(x+1.64*a,z,2);bush(x+1.56*a,z+1,pink)}
 box(g,wood,0,.64,0,2,1.31,1.8);roof(g,2.3,1.1,2,1.31,mint);disk(g,ink,0,.62,.91,.57)
 }else if(i===3||i===5)build(i===3?3:0,g,{obj,box,ball,pole,group,roof,door,pane,disk})
 else if(i===0){
 box(g,'#ffd269',0,1.03,0,4.19,2.07,2.65);door(g,pink);roof(g,4.31,1.28,2.79,2.1,'#fb7d4b')
 for(let a of [-1,1])pane(g,a*1.33,1,1.36);disk(g,white,0,2.42,1.46,.45);disk(g,yellow,0,2.42,1.56,.34);flag(g,3.4,mint)
 }else houseShape([0,0,5,0,2,0,3][i],g,x,z)
 hit(g,0,1.33,0,4.7,3.6,3.42,i)
 pin((state.wins[i]?'✓ ':'')+places[i],x,.45,z+2.41,()=>activate(i),skin[i])
 }
 control('🔎 가까이',b=>{zoom=zoom===1?1.87:1;b.textContent=zoom===1?'🔎 가까이':'전체 보기'})
 control('🐾 '+(state.pet<0?'입양하기':'돌보기'),()=>activate(7))
 control('🏠 집 꾸미기',()=>activate(6))
 control('기존 마을',()=>location.hash='town')
 tell('길이나 건물을 눌러 봐! · 도장 '+total()+' / 6')
}else{
 if(garden){box(fixed,'#a6e374',0,-.28,0,13,.57,9.2);yard()}
 else{
 roomBase();murals()
 if(work){
 for(let k=0;k<3;k++)station(k)
 let ids=mix([0,1,2])
 for(let k of ids)control(tasks[room][k][1],()=>activate(k))
 activities()
 }else arrange()
 }
}

 const batches=new Map()
 fixed.updateMatrixWorld(true)
 fixed.traverse(o=>{if(!o.isMesh)return;let key=o.geometry.uuid+o.material.uuid;if(!batches.has(key))batches.set(key,[]);batches.get(key).push(o)})
 for(let parts of batches.values()){let o=new T.InstancedMesh(parts[0].geometry,parts[0].material,parts.length);parts.forEach((p,i)=>o.setMatrixAt(i,p.matrixWorld));scene.add(o)}
 scene.remove(fixed)
 const kid=group(0,.07,2.72,scene),feet=[]
 const stepGirl=siaDoll(kid,(p,x=0,y=0,z=0)=>group(x,y,z,p),ball)
  shade(kid,0,0,.49,.31,0)
const pos=kid.position,limit=(v,a,b)=>Math.max(a,Math.min(v,b))
if(inside)pos.set(0,.1,3.08);else pos.set(state.pos[0],.1,state.pos[1])
kid.scale.setScalar(inside?1.03:.9)
const buddy=state.pet<0?null:petModel(scene,state.pet)
if(buddy)buddy.position.copy(pos)
const marker=obj(scene,'t',yellow,0,.145,0,.39);marker.rotation.x=pi/2;marker.visible=false
const seeds=[[-10,3.02],[-6,-3.12],[6,-3.07],[11,3.16],[0,10.14]]
if(!inside){
 const badges=()=>seeds.filter((_,i)=>state.flowers&(1<<i)).length
 for(let i=0;i<seeds.length;i++){
 if(state.flowers&(1<<i))continue
 let [x,z]=seeds[i],stem=group(x,.7,z,scene)
 for(let j=0;j<6;j++)ball(stem,j%2?pink:white,.32*Math.sin(j*pi/3),.32*Math.cos(j*pi/3),0,.22)
 ball(stem,yellow,0,0,.1,.24)
 loops.push(t=>{if(!stem.visible)return;stem.position.y=.83+.16*Math.sin(t*3+i)
 if(Math.hypot(kid.position.x-x,kid.position.z-z)<1.05){
 stem.visible=false;state.flowers=(state.flowers||0)|(1<<i);save()
 let w=wallet();w.stars++;set('wallet',w);$('#lstar').textContent='⭐ '+w.stars;tone(944);SiaTales.spark()
 tell(badges()===5?'다섯 송이를 모았어! 집에 꽃바구니가 생겼어.':'산책 꽃 '+badges()+' / 5 · 별 하나!')
 }})
 }
 control('🌼 꽃 찾기',()=>{let v=seeds.find((_,i)=>!(state.flowers&(1<<i)));if(v)path(...v);else tell('다섯 송이 모두 우리 집에 있어!')})
}

function path(x,z,fn){
 walking=[];afterWalk=fn;keys.clear()
 if(inside){x=limit(x,-5.5,5.5);z=limit(z,work||garden?.62:-3.25,3.72)}
 else{
 x=limit(x,-12,12);z=limit(z,-10.4,10.4)
 let side=pos.z<0?-1:1,end=z<0?-1:1
 if(Math.abs(z)<2){z=side*2.64;end=side}
 if(Math.abs(pos.z)<2.1){walking.push([pos.x,end*3]);side=end}
 if(blocked(x,z))z=z>0?8.65:-4.45
 function lane(x){return Math.round(x/6)*6}
 if(pos.z<-9.38||pos.z>7.45){let a=lane(pos.x);walking.push([a,pos.z],[a,side*3])}
 else walking.push([pos.x,side*3])
 if(side!==end){
 let bridge=Math.abs(x-4.5)+Math.abs(pos.x-4.5)<Math.abs(x+4.5)+Math.abs(pos.x+4.5)?4.5:-4.5
 walking.push([bridge,side*3],[bridge,end*3])
 }
 if(z<-9.38||z>7.45)walking.push([lane(x),end*3],[lane(x),z])
 else walking.push([x,end*3])
 }
 walking.push([x,z]);marker.position.set(x,.12,z);marker.visible=true
}
function blocked(x,z){return Math.abs(x-6*Math.round(x/6))>.68&&(Math.abs(z+7.4)<2||Math.abs(z-5.5)<2)}
function activate(i){
 if(!inside){let {x,z}=point(i);tell(places[i]+'에 가는 중이야.')
 path(x,z+3,()=>{state.pos=[x,z+3];save();enter(i)})}
 else path((i-1)*4,1.38,()=>{if(garden)care(i);else schoolChoice(i)})
}
function draw(){
 if(!w||!h)return
 let span=(inside?Math.max(13.8*h/w,10.7):Math.max(27*h/w,20.9))/zoom
 let fx=zoom===1?0:pos.x,fz=zoom===1?0:pos.z
 cam.top=span/2;cam.bottom=-span/2;cam.right=span*w/h/2;cam.left=-cam.right
 cam.position.set(fx,inside?22:31,fz+24);cam.lookAt(fx,inside?1.4:.74,fz);cam.updateProjectionMatrix();cam.updateMatrixWorld()
 for(let [b,v] of pins){
 let a=v.clone().project(cam)
 b.hidden=Math.abs(a.x)>.965||Math.abs(a.y)>.935
 b.style.left=(a.x+1)*w/2+'px';b.style.top=(1-a.y)*h/2+'px'
 }
 renderer.render(scene,cam)
}
function frame(t){
 if(dead)return;raf=requestAnimationFrame(frame);if(pop.open||document.hidden||t-last<33)return
 let dt=Math.min(.16,(t-last)/1000);last=t;clockTime+=dt
 let moving=walking.length>0
 if(moving){
 let [x,z]=walking[0],dx=x-pos.x,dz=z-pos.z,len=Math.hypot(dx,dz),step=dt*(inside?6:10)
 if(len>.01)kid.rotation.y=Math.atan2(dx,dz)
 if(len<=step){pos.x=x;pos.z=z;walking.shift()
 if(!walking.length){marker.visible=false;kid.rotation.y=0;let f=afterWalk;afterWalk=null;f?.()}}
 else{pos.x+=dx*step/len;pos.z+=dz*step/len}
 }
 pos.y=.094+(!inside&&Math.abs(pos.z)<2.3?.45*Math.cos(pos.z*.69):0)
 reach=Math.max(0,reach-dt);stepGirl(clockTime,moving,reach)
 if(buddy){const p=buddy.position;p.lerp(new T.Vector3(pos.x+(pos.x>4?-1.13:1.13),pos.y,pos.z+.5),Math.min(1,dt*6));p.y=pos.y+Math.abs(Math.sin(clockTime*9))*(moving?.22:.018);buddy.scale.setScalar(.64+Math.min(6,state.xp)*.053);buddy.rotation.y=moving?kid.rotation.y:0}
 loops.forEach(fn=>fn(clockTime));draw()
}
const ro=new ResizeObserver(()=>{w=el.clientWidth;h=el.clientHeight;if(w&&h){renderer.setSize(w,h);draw()}});ro.observe(el)
const ray=new T.Raycaster(),ground=new T.Plane(new T.Vector3(0,1,0),0)
function locate(e){
 const r=canvas.getBoundingClientRect()
 ray.setFromCamera({x:2*(e.clientX-r.left)/r.width-1,y:1-2*(e.clientY-r.top)/r.height},cam)
 return ray.ray.intersectPlane(ground,new T.Vector3())
}
let drag=null
canvas.onpointerdown=e=>{
 if(drag||!w)return
 let p=locate(e),id=-1
 if(edit){let o=ray.intersectObjects(furniture,true)[0]?.object;while(o&&o.parent!==scene)o=o.parent;id=furniture.indexOf(o)}
 drag={i:id,p,x:e.clientX,y:e.clientY,id:e.pointerId};canvas.setPointerCapture(e.pointerId)
}
canvas.onpointermove=e=>{
 if(!edit||!drag||drag.id!==e.pointerId||drag.i<0)return
 let g=furniture[drag.i],p=locate(e),[x,z]=slot(state.slots[drag.i]);g.position.set(limit(x+p.x-drag.p.x,-4,4),.52,limit(z+p.z-drag.p.z,-2.18,1.33))
}
canvas.onpointercancel=()=>{drag=null;if(edit)settle()}
canvas.onpointerup=e=>{
 if(!drag||drag.id!==e.pointerId)return
 let d=drag;drag=null
 let p=locate(e),dist=Math.hypot(e.clientX-d.x,e.clientY-d.y)
 if(edit){
 if(d.i<0){selected=-1;settle();return}
 if(dist>7){
 let g=furniture[d.i],near=state.slots.map(v=>{let [x,z]=slot(v);return Math.hypot(x-g.position.x,z-g.position.z)})
 swap(d.i,near.indexOf(Math.min(...near)))
 }else if(selected===-1){selected=d.i;settle();tell('자리를 바꿀 다른 가구를 눌러 줘.')}else swap(selected,d.i)
 return}
 const hit=ray.intersectObjects(pickers,false)[0]?.object
 if(hit&&hit.userData.id<8)activate(hit.userData.id)
 else if(hit){path(hit.userData.id===8?-4.5:4.5,pos.z>0?-3:3)}
 else if(p)path(p.x,p.z)
}
function keyboard(e){
 if(pop.open||edit||!e.key.startsWith('Arrow'))return
 e.preventDefault()
 const dx=+(e.key==='ArrowRight')-+(e.key==='ArrowLeft'),dz=+(e.key==='ArrowDown')-+(e.key==='ArrowUp')
 let x=pos.x+dx*.85,z=pos.z+dz*.85
 if(!inside&&(blocked(x,z)||Math.abs(x)>12||Math.abs(z)>10.5||Math.abs(z)<2.15&&Math.abs(Math.abs(x)-4.5)>.65))return
 walking=[[inside?limit(x,-5.5,5.5):x,inside?limit(z,house?-3.22:.62,3.62):z]];afterWalk=null;marker.visible=false
}
window.addEventListener('keydown',keyboard)
raf=requestAnimationFrame(frame)
clean=()=>{dead=true;window.removeEventListener('keydown',keyboard);cancelAnimationFrame(raf);ro.disconnect()
 for(let g of Object.values(geo))g.dispose();for(let a of mat.values())a.dispose();for(let p of pickers)p.material.dispose()
 actives.forEach(a=>{a.geometry.dispose();a.material.map.dispose();a.material.dispose()})
 scene.traverse(o=>{if(o.isInstancedMesh)o.dispose()});renderer.dispose();renderer.forceContextLoss()}
}catch(e){console.error(e);msg.textContent='3D 화면을 열지 못했어요. 동산으로 돌아가 다시 시도해 주세요.'}
}
