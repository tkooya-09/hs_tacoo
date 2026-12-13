const SiaSalon=(()=>{
function brush(c){
 return [(x,y,w,h,col,angle=0)=>{c.fillStyle=col;c.beginPath();c.ellipse(x,y,w,h,angle,0,7);c.fill()},
 (x,y,w,h,r,col)=>{c.fillStyle=col;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()},
 (d,col)=>{c.fillStyle=col;c.fill(new Path2D(d))}]
}
function hair(c,i,front){
 const [dot,box,fill]=brush(c),h=['#69373c','#34263b','#ad5636','#693f80','#333552','#703623','#b76b26','#45303c','#7d3925','#473263'][i%10],t=i%10
 if(!front){
 dot(330,139,92,94,h)
 for(const s of [-1,1]){
 c.save();c.translate(330,0);c.scale(s,1)
 if(t===0){dot(83,164,36,68,h,-.09);dot(87,215,34,30,h)}
 if(t===1)box(-3,128,95,71,20,h)
 if(t===2||t===9){dot(74,84,39,38,h);dot(79,68,18,6,'#ffffff29',.45);if(t===9)dot(93,190,25,112,h,-.13)}
 if(t===3)for(let k=0;k<6;k++)dot(87+9*Math.sin(k),135+k*26,23-k*2,20,h,.3*s)
 if(t===4){dot(53,190,48,106,h,-.15);dot(92,271,22,47,h,-.49)}
 if(t===5&&s===1){dot(87,124,40,52,h);dot(108,183,28,63,h,-.23);dot(114,234,22,27,h)}
 if(t===6)for(let k=0;k<4;k++)dot(86+7*(k%2),116+k*31,25,25,h)
 if(t===7){dot(0,63,46,37,h);dot(75,147,17,57,h)}
 if(t===8){dot(69,133,31,78,h,-.16);dot(92,199,19,38,h,-.49)}
 if(i>=10){dot(82,113,11,12,'#ff9baf');dot(82,113,5,5,'#ffe682')}
 c.restore()
 }
 }else{
 fill(i>=10?'M246 150Q235 49 330 49Q428 49 414 150L400 120Q357 119 330 83Q299 122 259 125Z':[
 'M246 149C238 15 425 19 415 149Q384 132 366 91Q330 130 273 122L255 152Z',
 'M246 151Q230 44 330 45Q426 44 414 152L405 118H347L339 101L337 118H266Z',
 'M245 149Q228 53 330 45Q428 44 414 152Q381 114 312 100Q294 128 247 149Z'][i%3],h)
 dot(293,81,28,5,'#ffffff22',-.4)
 if(t===3)for(let s of [-1,1])dot(330+79*s,275,14,8,'#ff6a8b')
 }
}
function shoes(c,i){
 let [dot,box,fill]=brush(c),t=i%5,col=['#ef4b8d','#39adce','#9963d8','#e98726'][Math.floor(i/5)]
 for(let s of [-1,1]){
 c.save();c.translate(330+s*25,379);c.scale(s,1)
 if(t===1||t===3){box(-14,t===1?-29:-19,29,t===1?34:23,6,col);box(-16,t===1?-30:-21,33,7,4,'#fff2ce')}
 box(-17,4,43,10,6,t===2?'white':'#8e4663')
 dot(4,1,22,11,col)
 if(t===0){dot(1,-7,8,5,'#ffdd72');dot(-6,-7,6,4,'white')}
 if(t===2){box(-14,-10,23,12,5,col);for(let j=0;j<3;j++)box(-7+j*6,-9,3,8,2,'white')}
 if(t===3)dot(8,-9,5,5,'#fff176')
 if(t===4){for(let j=-1;j<=1;j++)dot(j*7,-8,5,7,'white',j*.78);dot(0,-5,5,5,'#ffbf3c')}
 c.restore()
 }
}
function pick(mode,current,fn){
 const title=mode?'신발':'머리 모양'
 popup('<h2>'+title+' 20종</h2><div id="salonGrid" style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;max-height:65dvh;overflow:auto;padding:4px"></div>')
 for(let i=0;i<20;i++){
 const btn=button('',()=>{pop.close();fn(i)}),v=document.createElement('canvas'),c=v.getContext('2d')
 v.width=220;v.height=205;v.style.cssText='width:100%;max-height:14dvh;object-fit:contain;display:block'
 btn.style.cssText='padding:0;min-width:0;border-radius:16px;background:'+(i===current?'#ffdf80':'#fff1f3')
 btn.setAttribute('aria-label',title+' '+(i+1));btn.setAttribute('aria-pressed',i===current)
 let sc=mode?1.92:.73;c.translate(110,102);c.scale(sc,sc);c.translate(-330,mode?-371:-152)
 if(mode)shoes(c,i)
 else{let [dot]=brush(c);hair(c,i,false);dot(330,142,81,73,'#ffd3a9');hair(c,i,true);for(let x of [297,363])dot(x,152,9,13,'#422537');dot(330,183,10,5,'#cb5363')}
 btn.append(v);$('#salonGrid').append(btn)
 }
 pop.append(button('닫기',()=>pop.close(),'hot'));pop.scrollTop=0
}
return {hair,shoes,pick,brush}
})()
const SiaBistro=(()=>{
const menu=[['🍦','아이스크림','28',4],['🍩','도넛','donut',4],['🍰','케이크','2',6],['🍕','피자','10',5],['🍔','햄버거','burger',5]]
function life(){
 let state=get('lifePark2',{wins:{},progress:{},pet:-1,xp:0,care:[],theme:0,slots:[0,1,2,3,4,5],pos:[0,3]})
 state.market??={coins:5,have:{},food:{},wear:-1,decor:{},ride:0,tick:0,auto:true,weather:-1,history:[],snacks:0}
 state.bistro??={food:{},sales:0,target:0}
 return state
}
function ready(k,cv){
 let state=life(),b=state.bistro,v=document.createElement('canvas')
 v.width=200;v.height=160
 const sc=Math.min(200/cv.width,160/cv.height),w=cv.width*sc,h=cv.height*sc
 const pen=v.getContext('2d');pen.fillStyle='#fff2e5';pen.fillRect(0,0,200,160);pen.drawImage(cv,(200-w)/2,(160-h)/2,w,h)
 b.food[k]=v.toDataURL('image/jpeg',.82)
 b.target=k;set('lifePark2',state)
}
function invite(){
 const b=button('🏡 가게에서 팔기',()=>{pop.close();location.hash='bistro'},'hot')
 b.id='sellFood';pop.querySelector('h2')?.after(b);pop.scrollTop=0
}
function shopView(){
 id=-1;root.className='bistro'
 root.innerHTML=`<style>
 #root.bistro{max-width:none;min-height:100dvh;background:repeating-linear-gradient(90deg,#ee7289 0 6vw,#fff7dc 6vw 12vw) top/100% 7dvh no-repeat,linear-gradient(#ffe7bb,#fff1de 54%,#e09a61 54%);padding:8dvh 3vw 2dvh;color:#58354a;text-align:center}
 .bistro header{display:flex;align-items:center;margin:auto;padding:0;max-width:1050px}
 .bistro h1{flex:1;margin:0;font-size:clamp(18px,4vmin,37px);color:#793345;text-shadow:0 2px white}
 #root.bistro button{font-size:clamp(15px,2.4vmin,25px);padding:8px 12px;min-height:43px}
 #customer{display:flex;justify-content:center;align-items:center;gap:3vw;margin:3vmin auto;min-height:23dvh}
 #customer article{background:#fffdf6;border:4px solid #ffc7b7;border-radius:28px;padding:2vmin;font-size:clamp(17px,3vmin,32px);line-height:1.65}
 #customer span{font-size:min(20vmin,18dvh);filter:drop-shadow(0 6px 0 #dba088)}
 #counter{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));max-width:1120px;margin:2vmin auto 3vmin;gap:1.5vmin;padding:2vmin;border-radius:24px;background:#ffdbac;border-bottom:9px solid #ae613d}
 #root #counter button{min-width:0;background:#fff6ea;color:#734333;display:grid;place-items:center;gap:6px;border-radius:18px;padding:9px 2px;font-size:clamp(13px,2.2vmin,21px)}
 #counter img,#counter .foodIcon{height:clamp(58px,15vmin,165px);width:96%;object-fit:contain;display:grid;place-items:center;font-size:10vmin;font-style:normal;border-radius:13px}
 #counter b{color:#9f4138}#counter [data-ready=yes]{outline:4px solid #5bc3ac}
 @media(max-aspect-ratio:4/5){#counter{grid-template-columns:repeat(3,minmax(0,1fr))}#customer{min-height:17dvh}}
 </style><header><button id="bout">‹ 동산</button><h1>시아의 간식 가게</h1><button id="cash" class="gold"></button></header><div id="customer"></div><div id="counter"></div><div id="extras"></div>`
 $('#bout').onclick=home;$('#cash').onclick=()=>{window.buyAfterSale=true;location.hash='life'}
 $('#extras').append(button('손님 바꾸기',()=>{let s=life();s.bistro.target=(s.bistro.target+1)%5;set('lifePark2',s);show()}),button('🪙 마을 상점',()=>{window.buyAfterSale=true;location.hash='life'},'gold'))
 function show(){
 const state=life(),b=state.bistro,k=b.target,[pic,name,route,cost]=menu[k]
 $('#cash').textContent='🪙 '+state.market.coins
 $('#customer').innerHTML='<span>'+['🐰','🐼','🐯','🐻','🐨'][(b.sales+k)%5]+'</span><article>'+pic+' '+name+' 주세요!<br>🪙 '+cost+'개 줄게요.<br><button class="hot" id="serve">'+(b.food[k]?'건네주기':'만들러 가기')+'</button></article>'
 $('#serve').onclick=()=>take(k)
 function take(i){
 if(!b.food[i]){location.hash=menu[i][2];return}
 if(i!==k){say(name+' 주세요!',true);$('#serve').animate([{transform:'scale(1.18)'},{transform:'none'}],380);return}
 let s=life(),r=s.bistro,m=s.market
 if(r.target!==i||!r.food[i]){show();return}
 delete r.food[i];r.sales++;r.target=menu.findIndex((_,j)=>r.food[j]);if(r.target<0)r.target=(k+1)%5
 m.coins+=cost;m.history.unshift([name+' 판매',cost,m.coins]);m.history=m.history.slice(0,12)
 set('lifePark2',s)
 const reset=['dessert28','dessertDonut','cakePieces','pizzaTray','kitchenStack'][i]
 set(reset,[]);if(i===2)set('design2',['','',''])
 show();SiaTales.spark();tone(850)
 popup('<h2>'+pic+' 잘 먹을게요!</h2><p>판매 '+r.sales+'번 · 🪙 +'+cost+'개</p><h3>내 동전 '+m.coins+'개</h3>')
 pop.append(button('다음 손님',()=>pop.close(),'hot'),button('마을 상점',()=>{window.buyAfterSale=true;location.hash='life'}))
 }
 $('#counter').replaceChildren()
 menu.forEach(([emoji,label,route,price],i)=>{
 let btn=button('',()=>take(i)),img=document.createElement(b.food[i]?'img':'span')
 if(b.food[i]){img.src=b.food[i];img.alt=label}else {img.className='foodIcon';img.textContent=emoji}
 btn.dataset.ready=b.food[i]?'yes':'no'
 btn.append(img,document.createTextNode(label),Object.assign(document.createElement('b'),{textContent:b.food[i]?'판매 · 🪙 '+price:'만들기'}));$('#counter').append(btn)
 })
 say(name+' 주세요!')
 }
 show()
}
return {ready,invite,shopView}
})()
function siaDessert(ice){
 id=ice?28:-1
 const key=ice?'dessert28':'dessertDonut',title=ice?'아이스크림':'도넛'
 const colors=['#ff8caa','#965440','#ffdc83','#76d6c4','#b49aee','#fff9de'],flavors=['딸기','초코','망고','민트','포도','우유'],tops=['🍒','🍓','🍫','🍪','🌸','⭐']
 let items=get(key,[]),history=[],drag
 root.className='sweet2'
 root.innerHTML=`<style>
 #root.sweet2{height:100dvh;max-width:none;display:grid;grid-template-rows:auto auto minmax(0,1fr) auto;background:linear-gradient(#b4ecf5,#ffede1);padding:1.4vmin 2vmin 2.4vmin;gap:1.3vmin}
 #root.sweet2 header{display:flex;align-items:center;width:100%;padding:0;max-width:none;margin:auto}
 .sweet2 h1{flex:1;margin:0;font-size:clamp(17px,4vmin,40px)}
 #root.sweet2 button{min-height:39px;font-size:clamp(14px,2.4vmin,25px);padding:6px 11px}
 .sweet2 #say{margin:auto;font-size:clamp(14px,2.6vmin,24px);padding:6px 12px}
 #dessert{display:grid;grid-template-columns:1fr 39%;gap:2vmin;min-height:0}
 #sweetStage{position:relative;min-height:0;overflow:hidden;border:5px solid white;background:radial-gradient(ellipse,#fffcee,#ffdbdc);border-radius:4vmin;touch-action:none}
 #sweetStage canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none}
 #flavors{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-template-rows:repeat(4,minmax(0,1fr));gap:1.6vmin;min-height:0}
 #root #flavors button{min-height:0;padding:2px;touch-action:none;user-select:none;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:clamp(13px,2.3vmin,23px);border-radius:2vmin;line-height:1.2}
 #flavors span{height:55%;aspect-ratio:1;border-radius:50%;pointer-events:none}
 #dessTools{display:flex;gap:1.4vmin;justify-content:center;margin-top:6px}
 @media(max-aspect-ratio:1/1){#dessert{grid-template-columns:1fr;grid-template-rows:minmax(0,1fr) 23dvh}#flavors{grid-template-columns:repeat(6,minmax(0,1fr));grid-template-rows:repeat(2,minmax(0,1fr))}}
 @media(max-width:500px),(max-height:500px){#root.sweet2 button{font-size:13px;min-height:32px;padding:4px 7px}#root.sweet2 header{gap:4px}#flavors span{max-width:85%;height:auto;max-height:50%}}
 </style><header><button id="sreturn">‹ 동산</button><h1>${title} 만들기</h1><button id="swapDess">${ice?'🍩 도넛':'🍦 아이스크림'}</button><button class="gold" id="shopLink">가게</button></header><h2 id="say" aria-live="polite"></h2><div id="dessert"><div id="sweetStage"><canvas width="900" height="900"></canvas></div><div id="flavors"></div></div><div id="dessTools"></div>`
 const cv=$('#sweetStage canvas'),c=cv.getContext('2d'),[oval,box,path]=SiaSalon.brush(c)
 $('#sreturn').onclick=home;$('#swapDess').onclick=()=>location.hash=ice?'donut':'28';$('#shopLink').onclick=()=>location.hash='bistro'
 const count=()=>items.filter(a=>a[0]<6).length
 function draw(){
 let r=cv.getBoundingClientRect();if(!r.width||!r.height)return
 cv.width=r.width*1.6;cv.height=r.height*1.6
 const scale=Math.min(cv.width,cv.height)/460
 const bg=c.createRadialGradient(cv.width/2,cv.height/2,0,cv.width/2,cv.height/2,Math.max(cv.width,cv.height)*.76);bg.addColorStop(0,'#fffcee');bg.addColorStop(1,'#ffdbdc');c.fillStyle=bg;c.fillRect(0,0,cv.width,cv.height);c.setTransform(scale,0,0,scale,cv.width/2,cv.height/2)
 for(let i=-16;i<=16;i++)for(let j=-10;j<=10;j++)oval(i*54+(j%2)*27,j*54,4,4,'#ffffffb8')
 oval(0,188,ice?124:202,21,'#d97b772f')
 function glaze(k,x,y,r){
 const g=c.createRadialGradient(x-r*.29,y-r*.42,4,x,y,r)
 g.addColorStop(0,'#ffffff');g.addColorStop(.57,colors[k]);g.addColorStop(1,colors[k]);return g
 }
 if(ice){
 path('M-80 17L-7 194Q0 211 7 194L80 17Z','#e88b36')
 c.save();c.clip(new Path2D('M-76 18L0 197L76 18Z'));c.strokeStyle='#ffcc74';c.lineWidth=5
 for(let s of [-1,1])for(let i=-6;i<8;i++){c.beginPath();c.moveTo(-85,i*27);c.lineTo(85,i*27+s*165);c.stroke()}c.restore()
 box(-87,14,174,27,9,'#ffbb57');box(-85,16,170,6,3,'#ffe28e')
 let n=0
 for(let [k] of items)if(k<6){
 let y=-10-59*n++;oval(0,y+4,81,54,'#b54c5444');oval(0,y,81,55,glaze(k,0,y,80))
 for(let j=-3;j<=3;j++)oval(j*22,y+36-j*j*1.8,16,13,colors[k])
 for(let j=0;j<11;j++)oval(-56+j*43%111,y-25+j*13%49,4,2,['#ffffffb0','#8f3e492e'][j%2],j)
 }
 }else{
 oval(0,12,210,204,'#6fc6ca');oval(0,5,210,204,'white');oval(0,5,195,189,'#dcf7ef')
 function ring(radius,y,col){c.beginPath();c.arc(0,y,radius,0,7);c.moveTo(53,y);c.arc(0,y,53,0,7);c.fillStyle=col;c.fill('evenodd')}
 ring(174,11,'#bc682a');ring(174,0,'#ffaa52')
 if(count()){
 let k=items.find(a=>a[0]<6)[0]
 ring(160,-5,colors[k]);for(let j=0;j<38;j++){let a=j*Math.PI/19;oval(148*Math.cos(a),148*Math.sin(a)-5,17,14+6*Math.sin(j*4),colors[k])}
 c.strokeStyle='#ffffff66';c.lineWidth=10;c.lineCap='round';c.beginPath();c.arc(0,-5,136,3.5,4.8);c.stroke()
 for(let j=0;j<50;j++){let a=j*2.4,r=76+j*17%69;oval(r*Math.cos(a),r*Math.sin(a)-5,6,2.5,['white','#ee5287','#ffce43','#7b5349'][j%4],j)}
 }
 }
 for(let [k,x,y] of items)if(k>=6){c.font='42px system-ui';c.textAlign='center';c.textBaseline='middle';c.fillText(tops[k-6],x,y)}
 }
 function refresh(){
 set(key,items);undo.disabled=!history.length;draw()
 spokenHint=!count()?(ice?'맛을 골라 콘에 올려요.':'도넛에 입힐 색을 골라요.'):items.some(a=>a[0]>=6)?'맛있겠다! 완성을 눌러요.':'장식을 하나 올려요.'
 $('#say').textContent=spokenHint
 }
 function remember(){history.push(items.slice());if(history.length>32)history.shift()}
 function add(k,point,index=-1){
 if(busy)return
 if(k<6){
 if(ice&&count()===3)return nope('세 층이 다 찼어요. 장식을 골라요.')
 remember();if(!ice)items=items.filter(a=>a[0]>=6);items.push([k])
 }else{
 if(!count())return nope('먼저 맛을 골라요.')
 let num=items.length-count()
 if(num>=12&&index<0)return nope('장식이 가득 찼어요.')
 remember();if(index>=0)items.splice(index,1)
 const a=-Math.PI/2+num*2.39996
 let [x,y]=point||(ice?[(num%3-1)*46,-29-(count()-1)*59+Math.floor(num/3)*25]:[112*Math.cos(a),112*Math.sin(a)])
 if(ice){x=Math.max(-62,Math.min(62,x));y=Math.min(12,Math.max(-69-(count()-1)*59,y))}
 else{let r=Math.hypot(x,y);if(r<1){x=0;y=-105}else{let f=Math.max(78,Math.min(140,r))/r;x*=f;y*=f}}
 items.push([k,x,y])
 }
 tone(520+40*k);refresh()
 }
 function point(e){let r=cv.getBoundingClientRect(),z=460/Math.min(r.width,r.height);return [(e.clientX-r.left-r.width/2)*z,(e.clientY-r.top-r.height/2)*z]}
 function cancel(){drag?.g?.remove();drag=null}
 function bind(b,k){
 b.onpointerdown=e=>{
 if(busy||drag||e.button!==0||!e.isPrimary)return
 let i=-1
 if(b===cv){let [x,y]=point(e);i=items.findLastIndex(([v,a,d])=>v>=6&&Math.hypot(a-x,d-y)<32);if(i<0)return}
 b.setPointerCapture(e.pointerId);drag={pid:e.pointerId,x:e.clientX,y:e.clientY,i,k:i<0?k:items[i][0]}
 }
 b.onpointermove=e=>{
 if(!drag||e.pointerId!==drag.pid||!drag.g&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<13)return
 if(!drag.g){let g=document.createElement('div');g.className='fitGhost';g.textContent=tops[drag.k-6]||'';if(drag.k<6)g.style.cssText='width:70px;height:70px;border-radius:50%;background:'+colors[k];document.body.append(g);drag.g=g}
 drag.g.style.left=e.clientX+'px';drag.g.style.top=e.clientY+'px'
 }
 b.onpointerup=e=>{
 if(!drag||drag.pid!==e.pointerId)return
 let d=drag;cancel()
 if(!d.g){if(d.i<0)add(k);else{remember();items.splice(d.i,1);refresh()}return}
 let hit=document.elementFromPoint(e.clientX,e.clientY)
 if(hit===cv)add(d.k,point(e),d.i)
 else if(b!==cv&&b.contains(hit))add(k)
 }
 b.onlostpointercapture=b.onpointercancel=e=>{if(drag?.pid===e.pointerId)cancel()}
 b.oncontextmenu=e=>e.preventDefault()
 }
 bind(cv,-1)
 ;[...flavors,...tops].forEach((name,i)=>{
 let b=button(name,()=>{});b.onclick=e=>{if(e.detail===0&&!e.pointerType)add(i)}
 if(i<6){let sw=document.createElement('span');sw.style.background='radial-gradient(circle at 36% 20%, white,'+colors[i]+' 55%)';sw.style.boxShadow='inset 0 -4px #5e20262b,0 1px 3px #8d6a683e';b.prepend(sw)}
 else b.style.fontSize='clamp(23px,6.2vmin,64px)'
 $('#flavors').append(b);bind(b,i)
 })
 const undo=button('되돌리기',()=>{if(history.length){items=history.pop();refresh()}})
 $('#dessTools').append(button('처음부터',()=>{remember();items=[];refresh()}),undo,button('그림 저장',()=>{let a=document.createElement('a');a.download=title+'.png';a.href=cv.toDataURL();a.click()}),button('완성!',()=>{
 if(!count()||!items.some(a=>a[0]>=6))return nope(spokenHint)
 SiaBistro.ready(ice?0:1,cv)
 if(ice){Bloom.log(28,hard,0,0,0,0);win();return}
 busy=true;bonusGift();cheer(true);tone(820)
 later(()=>{popup('<h2>도넛 완성!</h2>'+prize()+'<p>⭐ +3</p>');SiaBistro.invite();pop.append(button('한 번 더',()=>{set(key,[]);render()}),button('동산으로',home));pop.oncancel=()=>home()},520)
 },'hot'))
 const ro=new ResizeObserver(draw);ro.observe(cv);clean=()=>{cancel();ro.disconnect()};refresh();say(spokenHint)
}
