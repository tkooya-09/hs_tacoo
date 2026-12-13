const SiaStyle=(()=>{
 const looks=['👗','🥻','👘','🩰',...Array.from({length:26},(_,i)=>'옷'+(i+5))]
 const names=['물빛','새싹','하늘','벚꽃','라일락','살구']
 const sets=['궁전 드레스','꽃무늬 치마','색동 한복','발레복','별빛 망토','바다 드레스']
 const colors=[['#aef3ff','#3874da','#ffdb79'],['#deffb9','#138773','#ffc664'],['#a7d7ff','#4668bd','#ffb441'],['#ffd8ee','#ee4e90','#fff2c5'],['#e5cbff','#8654de','#fff5bb'],['#ffe497','#f36549','#fff5f2']]
 const text=k=>names[(k%6+5*Math.floor(k/6))%6]+' '+sets[k%6]+' '+['','리본','꽃잎','진주','별'][Math.floor(k/6)]
 function gown(c,k,x,y){
 k=Math.max(k,0)
 let t=k%6,p=Math.floor(k/6),[a,b,d]=colors[(t+p*5)%6]
 c.save();c.translate(x-330,y-276)
 let fabric=c.createLinearGradient(245,215,390,357);fabric.addColorStop(0,a);fabric.addColorStop(.54,b);fabric.addColorStop(1,a)
 function fill(path,col){c.fillStyle=col;c.fill(new Path2D(path))}
 function dot(x,y,r,h,col){c.fillStyle=col;c.beginPath();c.ellipse(x,y,r,h,0,0,7);c.fill()}
 if(t===4)fill('M270 219 Q252 259 206 365 Q330 333 454 365 Q404 259 390 219Z','#533681')
 for(let s of [-1,1]){
 dot(330+s*43,228,23,22,a)
 dot(330+s*45,223,15,10,'#ffffff55')
 }
 if(t===2)fill('M290 212L255 223L229 304L277 326L294 261L282 367Q330 381 378 367L366 261L383 326L431 304L405 223L370 212Z',fabric)
 else {
 const width=[104,81,70,112,94,77][t],base=[346,329,351,307,350,363][t]
 fill('M286 215Q330 199 374 215L365 261 Q'+(330+width-5)+' 283 '+(330+width)+' '+base+' Q330 '+(base+39)+' '+(330-width)+' '+base+' Q'+(330-width+5)+' 283 295 261Z',fabric)
 for(let s of [-1,1])fill('M330 264 L'+(330+s*width*.65)+' '+(base+10)+' L'+(330+s*width*.32)+' '+(base+16)+' Z','#fff8e53f')
 if(t===3)for(let j=-5;j<=5;j++)dot(330+19*j,312-j*j*.42,17,14,a)
 if(t===5)for(let j=-3;j<=3;j++)dot(330+20*j,358-j*j*.5,14,12,d)
 }
 if(t===1||t===2){fill('M283 214L300 208L368 257L350 269Z',d);fill('M374 215L364 209L293 259L304 270Z','#fff4d9')}
 else fill('M298 212Q330 251 362 212Q330 203 298 212Z',a)
 fill('M293 251H367V264H293Z',d)
 for(let j=-2;j<=2;j++){
 let xx=330+j*(t===2?17:25),yy=(t===3?293:t===1?317:336)-j*j*3
 if(p===3){for(let q=-1;q<=1;q++)dot(xx+q*6,yy+q*2,3,3,'#fff9db')}
 else{c.textAlign='center';c.font='17px system-ui';c.fillText([['✨','🌺','🌸','💗','🌙','🐚'][t],'🎀','🌼','','⭐'][p],xx,yy)}
 }
 if(p===1||t===2){for(let s of [-1,1])dot(330+s*12,259,13,10,'#f65583')}
 if(p===2)for(let j=0;j<6;j++)dot(330+10*Math.sin(j*1.047),258+10*Math.cos(j*1.047),6,6,'#fff4ed')
 dot(330,258,8,8,p===1?'#ffc531':'#ff829a')
 if(t===3)for(let s of [-1,1])dot(330+s*28,380,22,12,b)
 c.restore()
 }
 function closet(choose,current){
 popup('<h2>시아의 옷장 · 30벌</h2><div id="outfits" style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px;padding:5px;max-height:60dvh;overflow:auto"></div>')
 looks.forEach((v,k)=>{
 let btn=button('',()=>{pop.close();choose(v)}),cv=document.createElement('canvas')
 btn.style.cssText='padding:0;min-width:0;border-radius:15px;background:'+(current===v?'#ffdb8b':'#fff2f5')
 btn.setAttribute('aria-label',(k+1)+'번 '+text(k));btn.setAttribute('aria-pressed',current===v)
 cv.width=260;cv.height=205;cv.style.cssText='display:block;width:100%;max-height:13vh;object-fit:contain'
 gown(cv.getContext('2d'),k,130,82);btn.append(cv);$('#outfits').append(btn)
 })
 pop.append(button('닫기',()=>pop.close(),'hot'));pop.scrollTop=0
 }
 const frost=['딸기','초코','레몬','민트','포도','우유'],shapes=['3단','하트','동그라미','네모']
 const icing=['#ff94b6','#985237','#ffcc4c','#60d6be','#bf99ef','#fff5e6']
 function picker(style,setStyle){
 popup('<h2>케이크 모양과 색</h2><div id="molds"></div><div id="icing"></div>')
 function paint(){
 for(let j of [0,1]){
 let panel=$(j?'#icing':'#molds');panel.replaceChildren()
 panel.style.cssText='display:grid;grid-template-columns:repeat('+(j?3:2)+',1fr);gap:10px;margin:14px 0'
 ;(j?frost:shapes).forEach((name,i)=>{
 let b=button((j?'<span style="color:'+icing[i]+';text-shadow:0 1px 2px #5d3042">●</span> ':['🎂 ','💗 ','🟠 ','🟨 '][i])+name,()=>{style[j]=i;paint();tone(590+i*45)})
 b.style.cssText='padding:9px 3px;font-size:18px;min-height:50px;background:'+(style[j]===i?'#ffe294':'#fff4ec')
 b.setAttribute('aria-pressed',style[j]===i);panel.append(b)
 })
 }
 }
 paint();pop.append(button('취소',()=>pop.close()),button('이대로 만들기',()=>{pop.close();setStyle(style)},'hot'))
 }
 function cake(c,[s,i],box,oval){
 let color=icing[i]
 if(!s){
 for(let j=0;j<3;j++){let x=91+j*40,y=295-j*78,w=478-j*80
 box(x,y,w,85,21,color);if(j===1)box(x,y,w,85,21,'#ffffff50')
 box(x,y+42,w,10,4,i===5?'#ffc7ce':'#ffefd6')
 box(x-4,y-6,w+8,28,14,'#fffdf5')
 for(let k=0;k<12;k++){oval(x+(k+.5)*w/12,y+16,w/24,15+(k%3)*4,'#fffdf5');oval(x+(k+.5)*w/12,y+2,5,5,['#fc6e90','#82cdb2','#f7be46'][k%3])}
 }return}
 c.save()
 let shape=new Path2D()
 if(s===1)shape=new Path2D('M330 372 C272 333 99 262 132 158 C151 83 262 64 330 143 C398 64 509 83 528 158 C561 262 388 333 330 372Z')
 else if(s===2)shape.ellipse(330,230,200,159,0,0,7)
 else shape.roundRect(134,91,392,282,35)
 for(let [dy,col] of [[19,'#bc6b48'],[13,'#ffdfa2'],[7,'#fff5ea'],[0,color]]){
 c.save();c.translate(0,dy);c.fillStyle=col;c.fill(shape);c.restore()
 }
 c.lineWidth=13;c.setLineDash([1,15]);c.lineCap='round';c.strokeStyle='#fffdf7';c.stroke(shape)
 c.clip(shape)
 for(let k=0;k<55;k++)oval(140+k*97%390,90+k*53%288,4,2,['#fffbdb','#eb5d83','#fcbd5b'][k%3])
 c.restore()
 }
 return {looks,closet,gown,picker,cake,text}
})()
function siaCook(n){
 const burger=n===39,title=burger?'햄버거 만들기':'피자 만들기',other=burger?'🍕 피자':'🍔 햄버거'
 const parts=burger?['패티','치즈','양상추','토마토','양파','윗빵']:['토마토','피망','버섯','올리브','옥수수','페퍼로니']
 const key=burger?'kitchenStack':'pizzaTray'
 let items=get(key,[]),undo=[],drag=null,dx,dy,z
 id=n===10?10:-1
 root.className='inside chefFlat'
 root.innerHTML=`<style>
 #root.chefFlat{display:grid;width:100%;height:100dvh;max-width:none;grid-template-rows:auto auto minmax(0,1fr) auto;gap:1vmin;background:linear-gradient(#ffd9a9,#ffb996);padding:1.4vmin 2vmin 2vmin}
 .chefFlat header{padding:0;display:flex;align-items:center;width:100%;max-width:none}.chefFlat header h1{flex:1;margin:0;font-size:clamp(17px,4vmin,38px)}
 #root.chefFlat button{font-size:clamp(14px,2.5vmin,26px);padding:6px 12px;min-height:40px}
 .chefFlat #say{margin:2px auto;font-size:clamp(14px,2.6vmin,25px);padding:6px 14px}
 #kitchenBoard{display:grid;grid-template-columns:1fr 32%;gap:2vmin;min-height:0}
 #cookPlate{position:relative;background:#fff4db;border:5px solid white;border-radius:4vmin;overflow:hidden;touch-action:none}
 #cookPlate canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none}
 #pantry{display:grid;grid-template-columns:repeat(2,1fr);grid-template-rows:repeat(3,minmax(0,1fr));gap:1.6vmin}
 #root #pantry button{display:flex;flex-direction:column;align-items:center;justify-content:center;padding:3px;touch-action:none;user-select:none;border-radius:2.6vmin;color:#704038;font-size:clamp(14px,2.2vmin,24px);background:#fffaf1}
 #pantry canvas{width:100%;height:65%;min-height:0;object-fit:contain;pointer-events:none}
 #root #pantry button[aria-pressed=true]{background:#fff2b9;outline:3px solid #ff9235}
 #cookTools{display:flex;gap:1.3vmin;justify-content:center;margin:6px 0}
 @media(max-aspect-ratio:1/1){#kitchenBoard{grid-template-columns:1fr;grid-template-rows:minmax(0,1fr) 26dvh}#pantry{grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(2,minmax(0,1fr))}}
 @media(max-width:530px),(max-height:500px){#root.chefFlat button{padding:4px 7px;font-size:13px;min-height:32px}#root.chefFlat header{gap:4px}#root.chefFlat #say{font-size:13px}}
 </style><header><button id="kback">‹ 돌아가기</button><h1>${title}</h1><button id="kswap">${other}</button><button id="ksound" aria-label="다시 듣기">🔊</button></header>
 <h2 id="say" aria-live="polite"></h2><div id="kitchenBoard"><div id="cookPlate"><canvas></canvas></div><div id="pantry"></div></div><div id="cookTools"></div>`
 $('#kback').onclick=()=>{if(n!==10&&typeof kitchen==='function')location.hash='cafe';else home()}
 $('#kswap').onclick=()=>location.hash=burger?'10':'burger'
 $('#ksound').onclick=()=>say($('#say').textContent,true)
 const cv=$('#cookPlate canvas'),ctx=cv.getContext('2d'),tray=$('#pantry'),tools=$('#cookTools')
 function drawPart(c,k,x,y,scale=1){
 c.save();c.translate(x,y);c.scale(scale,scale)
 const oval=(x,y,w,h,color)=>{c.fillStyle=color;c.beginPath();c.ellipse(x,y,w,h,0,0,7);c.fill()}
 const rect=(x,y,w,h,r,color)=>{c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
 const fill=(path,color)=>{c.fillStyle=color;c.fill(new Path2D(path))}
 if(burger){
 if(k===-1||k===5){
 if(k===5){fill('M-155 5Q-155 -81 0 -81Q155 -81 155 5Z','#ee9036');oval(0,-11,147,20,'#ffa948')
 for(let j=0;j<21;j++)oval(-108+j*47%216,-18-j*19%42,5,2.4,'#ffe6a2')}
 rect(-155,-9,310,34,15,'#c7682c');rect(-155,-12,310,28,14,'#ffb349')
 }else if(k===0){rect(-159,-15,318,44,20,'#743622');rect(-159,-17,318,29,15,'#a15028')
 for(let j=0;j<23;j++)oval(-140+j*53%281,-10+j*7%20,5,3,'#713823')}
 else if(k===1){fill('M-160 -9H157V7L87 8L32 30L-25 8L-90 20L-160 7Z','#ffb812');rect(-161,-10,322,14,6,'#ffde49')}
 else if(k===2){rect(-152,-10,304,23,10,'#58a63a');for(let j=0;j<13;j++)oval(-150+j*25,Math.sin(j*3.7)*6,22,13,j%2?'#80cb39':'#94dd50')}
 else if(k===3){for(let s of [-1,1]){rect(75*s-76,-9,152,29,12,'#d8342d');oval(75*s,-7,76,9,'#ff6a48');oval(75*s,-8,47,3,'#ffa36b')}}
 else for(let j=-1;j<2;j++){oval(98*j,0,57,13,'#b663bf');oval(98*j,-4,55,10,'#f7def5');oval(98*j,-5,38,6,'#b875bb')}
 }else{
 if(k===0||k===5){oval(0,2,30,30,'#bf3531');oval(0,-2,29,28,k?'#d7412c':'#ff6650')
 for(let j=0;j<6;j++)oval(16*Math.cos(j*1.047),16*Math.sin(j*1.047),k?4:6,k?4:3,k?'#ff915a':'#ffce74')}
 if(k===1||k===3){c.strokeStyle=k===1?'#42a750':'#433443';c.lineWidth=10;c.beginPath();c.ellipse(0,0,k===1?24:17,k===1?21:15,.53,0,7);c.stroke()}
 if(k===2){rect(-10,-3,20,34,7,'#e1af77');fill('M-32 3Q-31 -28 0 -28Q31 -28 32 3Q0 12 -32 3Z','#ae653e');oval(-11,-15,8,4,'#e5bc8e')}
 if(k===4)for(let j=-1;j<=1;j++)rect(17*j-8,j?0:-19,16,20,6,'#ffb600')
 }
 c.restore()
 }
 function draw(){
 const r=cv.getBoundingClientRect();if(!r.width||!r.height)return
 cv.width=r.width*1.6;cv.height=r.height*1.6
 z=Math.min(cv.width/465,cv.height/460);dx=cv.width/2;dy=cv.height/2
 ctx.setTransform(z,0,0,z,dx,dy)
 function oval(x,y,w,h,col){ctx.fillStyle=col;ctx.beginPath();ctx.ellipse(x,y,w,h,0,0,7);ctx.fill()}
 for(let i=-12;i<=12;i++){
 ctx.fillStyle='#f9af8f28';ctx.fillRect(i*84,-1200,42,2400);ctx.fillRect(-1200,i*84,2400,42)}
 if(burger){
 oval(0,171,215,53,'#c77d5b55');oval(0,164,216,50,'#5dbebf');oval(0,157,215,48,'white');oval(0,154,187,34,'#ffdfc5')
 let y=142,step=Math.min(1,274/items.reduce((sum,[k])=>sum+(k===0||k===5?36:27),0))
 drawPart(ctx,-1,0,y)
 items.forEach(([k],i)=>{y-=step*(k===0||k===5?36:27);drawPart(ctx,k,0,y)})
 }else{
 for(let [r,col] of [[222,'#92ccc8'],[217,'#fff'],[201,'#bc692f'],[196,'#f6a44d'],[181,'#dc4830'],[173,'#ffdc75']])oval(0,0,r,r,col)
 for(let j=0;j<68;j++)oval(160*Math.sin(j*4)*Math.sqrt(j/68),160*Math.cos(j*4)*Math.sqrt(j/68),7,4,'#f9b248')
 items.forEach(([k,x,y])=>drawPart(ctx,k,x,y))
 }
 }
 function update(){
 set(key,items);back.disabled=!undo.length
 let goal=hard?6:4,done=items.some(a=>a[0]===5)
 spokenHint=burger?(done?'맛있겠다! 완성을 눌러 봐요.':items.length<2?'빵 위에 좋아하는 재료를 두 개 이상 올려요.':items.length===8?'윗빵을 덮어 주세요.':'재료를 더 올리거나 윗빵을 덮어요.'):(items.length>=goal?'토핑 '+items.length+'개! 완성을 눌러 봐요.':'피자에 재료를 올려요 · '+items.length+' / '+goal)
 $('#say').textContent=spokenHint
 ;[...tray.children].forEach((b,i)=>b.setAttribute('aria-pressed',items.some(p=>p[0]===i)))
 draw()
 }
 function remember(){undo.push(items.slice());if(undo.length>40)undo.shift()}
 function add(k,x,y,index=-1){
 if(busy)return
 if(burger){
 if(items.some(a=>a[0]===5))return nope('윗빵을 열려면 되돌리기를 눌러요.')
 if(k===5&&items.length<2)return nope('먼저 속재료 두 개를 올려요.')
 if(k!==5&&items.length>=8)return nope('이제 윗빵을 올려요.')
 }else{
 if(index<0&&items.length>=30)return nope('재료를 눌러 빼 보세요.')
 if(x==null){
 const spots=[[0,0]]
 for(let r of [76,144])for(let j=0,m=r===76?6:12;j<m;j++)spots.push([r*Math.sin(j*6.283/m),r*Math.cos(j*6.283/m)])
 ;[x,y]=spots.find(([u,v])=>items.every(([,a,b])=>Math.hypot(a-u,b-v)>58))||[110*Math.sin(items.length),110*Math.cos(items.length)]
 }
 let f=Math.max(1,Math.hypot(x,y)/149);x/=f;y/=f
 }
 remember();if(index>=0)items.splice(index,1);items.push([k,x,y]);tone(500+35*k);update()
 }
 function point(e){let r=cv.getBoundingClientRect();return [(e.clientX-r.left-r.width/2)*cv.width/r.width/z,(e.clientY-r.top-r.height/2)*cv.height/r.height/z]}
 function cancel(){drag?.ghost?.remove();drag=null}
 function bind(b,k){
 b.onpointerdown=e=>{
 if(busy||drag||!e.isPrimary||e.button!==0)return
 let i=-1
 if(b===cv){if(burger)return;let [x,y]=point(e);i=items.findLastIndex(([,a,h])=>Math.hypot(a-x,h-y)<40);if(i<0)return}
 b.setPointerCapture(e.pointerId);drag={pid:e.pointerId,x:e.clientX,y:e.clientY,i,k:i<0?k:items[i][0]}
 }
 b.onpointermove=e=>{
 if(!drag||drag.pid!==e.pointerId)return
 if(!drag.ghost&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<13)return
 if(!drag.ghost){let g=document.createElement('canvas');g.width=360;g.height=140;drawPart(g.getContext('2d'),drag.k,180,90,burger?1:1.5);g.style.cssText='position:fixed;pointer-events:none;width:200px;transform:translate(-50%,-73%);z-index:500';document.body.append(g);drag.ghost=g}
 drag.ghost.style.left=e.clientX+'px';drag.ghost.style.top=e.clientY+'px'
 }
 b.onpointerup=e=>{
 if(!drag||drag.pid!==e.pointerId)return
 let d=drag;cancel()
 if(!d.ghost){if(d.i>=0){remember();items.splice(d.i,1);update()}else add(k);return}
 let r=cv.getBoundingClientRect()
 if(e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom)add(d.k,...point(e),d.i)
 else if(b!==cv&&b.contains(document.elementFromPoint(e.clientX,e.clientY)))add(k)
 }
 b.onpointercancel=b.onlostpointercapture=e=>{if(drag?.pid===e.pointerId)cancel()}
 b.oncontextmenu=e=>e.preventDefault()
 }
 parts.forEach((name,k)=>{
 let b=button(name,()=>{}),thumb=document.createElement('canvas');thumb.width=360;thumb.height=140
 drawPart(thumb.getContext('2d'),k,180,burger?85:69,burger?1:1.78)
 b.prepend(thumb);tray.append(b);bind(b,k);b.onclick=e=>{if(e.detail===0&&e.pointerType!=='touch'&&e.pointerType!=='mouse')add(k)}
 })
 bind(cv,-1)
 const back=button('되돌리기',()=>{if(undo.length){items=undo.pop();update()}})
 tools.append(button('처음부터',()=>{remember();items=[];update()}),back,button('그림 저장',()=>{let a=document.createElement('a');a.download=title+'.png';a.href=cv.toDataURL();a.click()}),button('완성!',()=>{
 if(burger?items.at(-1)?.[0]!==5:items.length<(hard?6:4))return nope(spokenHint)
 SiaBistro.ready(burger?4:3,cv);Bloom.log(n,hard,0,0,0,0)
 if(n===10){win();return}
 busy=true;bonusGift();cheer(true);tone(820)
 later(()=>{popup('<h2>'+title+' 성공!</h2>'+prize()+'<p>⭐ +3</p>');SiaBistro.invite();pop.append(button(other,()=>location.hash=burger?'10':'burger'),button('한 번 더',()=>{items=[];set(key,items);render()},'hot'),button('동산으로',home));pop.oncancel=()=>home()},520)
 },'hot'))
 const ro=new ResizeObserver(draw);ro.observe(cv);clean=()=>{ro.disconnect();cancel()}
 update();say(spokenHint)
}
