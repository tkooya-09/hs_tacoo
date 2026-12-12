const {get,set,wallet,reward,today}=parkStore,$=s=>document.querySelector(s),root=$('#root'),pop=$('#pop')
const names='그림 퍼즐|짝꿍 카드|케이크 만들기|공룡알 키우기|공주 옷 입히기|마트 놀이|동물병원|낚시 놀이|자동차 길|피아노|피자 만들기|집 꾸미기|나비 잡기|농장 키우기|블록 쌓기|마법 물약|소방관|미로 탈출|풍선 터뜨리기|화석 발굴|색칠공부|공룡 숫자|공룡 한글|숨은그림|틀린그림|화성 퀴즈'.split('|')
const zones=[[3,6,13,7,19],[2,4,10,11,15],[0,1,8,14,17],[9,12,16,18,5],[20,21,22,23,24,25]],zoneNames=['공룡숲','꾸미기','두뇌섬','체험마을','코리요']
let zone=get('zone',0),id,clean,serial=0,busy=false,ctx,spoken='',sound=get('voice',true),list=false
const seq=n=>Array.from({length:n},(_,i)=>i),pick=a=>a[Math.floor(Math.random()*a.length)],mix=a=>{a=[...a];for(let i=a.length-1;i;i--){let k=Math.floor(Math.random()*(i+1));[a[k],a[i]]=[a[i],a[k]]}return a}
function art(i,size=100,h=0){return `<i style="--size:${size}px;background-position:${i%5*25}% ${[0,26,51,76,100][Math.floor(i/5)]}%;filter:hue-rotate(${h}deg)"></i>`}
function tone(f=600,t=.16){try{ctx??=new AudioContext();ctx.resume();let o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=f;o.connect(g);g.connect(ctx.destination);g.gain.value=.085;g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+t);o.start();o.stop(ctx.currentTime+t)}catch{}}
function say(s,force=false){if(s)spoken=s;if((sound||force)&&window.speechSynthesis){speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(spoken);u.lang='ko-KR';u.rate=.92;speechSynthesis.speak(u)}}
function later(fn,ms=550){let n=serial;setTimeout(()=>{if(n===serial)fn()},ms)}
function button(t,f,c=''){let b=document.createElement('button');b.innerHTML=t;b.className=c;b.onclick=()=>{if(!busy||b.closest('dialog,header'))f(b)};return b}
function row(parent,items,fn,c='opts'){let r=document.createElement('div');r.className='row '+c;items.forEach((t,i)=>r.append(button(t,b=>fn(i,b))));parent.append(r);return r}
function grid(parent,cols,items,fn){let r=row(parent,items,fn,'');r.className='grid';r.style.setProperty('--cols',cols);return r}
function popup(html){pop.oncancel=null;pop.innerHTML=html;if(!pop.open)pop.showModal()}
function settings(){
 popup('<h2>부모님 설정</h2><p>오늘의 놀이 시간</p><small>이 브라우저에서 쓰는 시간 약속이에요.<br>잠금 기능은 없어요.</small>')
 let times=[0,10,20,30,45,60];let r=row(pop,times.map(t=>t?t+'분':'제한 없음'),i=>{set('limit',times[i]);settings()},'');r.children[times.indexOf(get('limit',0))].className='on'
 pop.append(button(sound?'음성 안내 켜짐':'음성 안내 꺼짐',()=>{sound=!sound;set('voice',sound);if(!sound)window.speechSynthesis?.cancel();settings()}),button('닫기',()=>pop.close(),'hot'))
}
function shop(){
 let w=wallet();popup(`${art(24,80)}<h2>내 별 ${w.stars}개</h2><p>완료한 놀이 배지 ${Object.keys(w.won).length}개</p><small>새 놀이 20종과 코리요 6종 · 한 판에 별 3개</small>`)
 let gift=button(w.day===today()?'오늘 선물 받았어요':'오늘 선물 받기 ⭐ +5',()=>{let a=wallet();if(a.day!==today()){a.day=today();a.stars+=5;set('wallet',a);tone();shop()}},'gold');gift.disabled=w.day===today();pop.append(document.createElement('p'),gift)
 pop.insertAdjacentHTML('beforeend','<h3>공룡 머리 장식</h3>')
 let hats=['','👑','🎀','🎩','🌸','🧢'];let r=row(pop,hats.map(h=>h?h+(w.items.includes(h)?'':' ⭐5'):'벗기'),i=>{let h=hats[i],a=wallet();if(h&&!a.items.includes(h)){if(a.stars<5)return;a.stars-=5;a.items.push(h)}a.hat=h;set('wallet',a);shop()},'shop')
 hats.forEach((h,i)=>{r.children[i].disabled=!!h&&!w.items.includes(h)&&w.stars<5;if(h===w.hat)r.children[i].className='on'})
 pop.insertAdjacentHTML('beforeend','<p class="muted">'+names.filter((_,i)=>w.won[i]).map(n=>'🏅 '+n).join(' · ')+'</p>');pop.append(button('돌아가기',()=>pop.close(),'hot'))
}
pop.onclose=()=>{if($('#stars'))$('#stars').textContent='⭐ '+wallet().stars;if($('#hat'))$('#hat').textContent=wallet().hat}
function start(i){if(i>=20){location.href='./?v=park1#'+['color','numbers','hangul','hidden','diff','quiz'][i-20];return}
 if(location.hash==='#'+i)render();else location.hash=i}
function home(){if(location.hash)location.hash='';else render()}
function render(){
 clean?.();clean=null;serial++;busy=false;window.speechSynthesis?.cancel();window.scrollTo(0,0)
 if(pop.open)pop.close()
 id=/^#(\d|1\d)$/.test(location.hash)?Number(location.hash.slice(1)):-1
 root.innerHTML=`<header>${id<0?'<a href="../#game" aria-label="AI작업실 게임">⌂ 작업실</a>':'<button onclick="home()">‹ 동산</button>'}<h1>${id<0?'시아의 어린이 놀이동산':names[id]}</h1><button id="stars" class="gold" onclick="shop()">⭐ ${wallet().stars}</button><button onclick="${id<0?'settings()':'say(null,true)'}" aria-label="${id<0?'부모님 설정':'다시 듣기'}">${id<0?'⚙':'🔊'}</button></header>`
 if(id>=0){
 root.insertAdjacentHTML('beforeend','<section id="play"><h2 aria-live="polite" id="say"></h2><div id="game"></div><div class="row"><button onclick="render()">↻ 다시 하기</button><button onclick="list=true;home()">전체 놀이</button></div></section>')
 games[id]();return}
 let nav=document.createElement('nav');root.append(nav)
 zoneNames.forEach((n,i)=>nav.append(button(n,()=>{zone=i;set('zone',i);list=false;render()},!list&&zone===i?'on':'')))
 if(list){root.insertAdjacentHTML('beforeend','<section id="all"></section>');names.forEach((n,i)=>$('#all').append(button((i<20?art(i):'<div class="big">'+['🎨','🔢','가','🔍','🖼️','💡'][i-20]+'</div>')+n+(wallet().won[i]?' 🏅':''),()=>start(i))))}
 else{root.insertAdjacentHTML('beforeend','<section id="sky"><div id="tip">손으로 돌려 보고 건물을 콕 눌러요</div></section>');let n=serial;import('./map.js').then(m=>{if(n===serial)clean=m.mount($('#sky'),zones[zone],names,start,zone)}).catch(()=>{if(n===serial){list=true;render()}})}
 root.insertAdjacentHTML('beforeend',`<div class="row" id="map"><button class="hot" onclick="list=!list;render()">${list?'3D 동산':'전체 놀이 26'}</button><button onclick="shop()">🎁 선물 · 상점</button><button onclick="start(3)">🦕 내 공룡</button></div>`)
}
function panel(s,html=''){let g=$('#game');spokenHint=s;g.innerHTML=html;$('#say').textContent=s;say(s);return g}
function nope(s='다시 해 볼까요?'){tone(195);$('#say').textContent=s;say(s);later(()=>{if($('#say').textContent===s)$('#say').textContent=spokenHint},1400)}
let spokenHint=''
function win(extra=''){if(busy)return;busy=true;reward(id);tone(720);later(()=>tone(960),180);say('참 잘했어요! 별 세 개를 모았어요.')
 later(()=>{popup(`${art(23,115)}<h2>참 잘했어요!</h2><p>${extra}</p><p>🏅 ${names[id]} · ⭐ +3</p>`);row(pop,['동산으로','한 번 더'],i=>{pop.close();i?render():home()},'').lastChild.className='hot';pop.oncancel=()=>{busy=false;home()}},520)}
function puzzle(fossil=false){
 let pic=fossil?19:pick([2,3,4,8,10,11,12,20,21,22]),n=fossil?2:3,pieces=mix(seq(n*n)),first=-1
 if(pieces.every((v,i)=>v===i))pieces.reverse()
 function draw(){let g=panel('두 조각을 눌러 자리를 바꿔요',art(pic,87))
 let r=grid(g,n,pieces.map(()=>''),(i,b)=>{if(first<0){first=i;b.classList.add('picked');tone();return}
 ;[pieces[i],pieces[first]]=[pieces[first],pieces[i]];first=-1;draw();tone();if(pieces.every((v,k)=>v===k)){if(fossil)quiz();else win()}})
 pieces.forEach((v,k)=>{let b=r.children[k];b.className='piece';b.ariaLabel='그림 조각 '+(v+1);b.style.backgroundSize=500*n+'%';b.style.backgroundPosition=(pic%5*n+v%n)*100/(5*n-1)+'% '+(Math.floor(pic/5)*n+Math.floor(v/n))*100/(5*n-1)+'%'})
 }
 function quiz(){let g=panel('뿔이 세 개인 공룡을 찾아요',art(22,150));row(g,['티라노사우루스','트리케라톱스','브라키오사우루스'],i=>i===1?win('화석 복원 성공!'):nope('트리케라톱스를 찾아요'),'' )}
 if(!fossil)return draw()
 let g=panel('붓으로 흙을 모두 털어 내요'),left=9
 grid(g,3,seq(9).map(()=>pick(['🪨','🟫','🌿'])),(i,b)=>{b.disabled=true;b.innerHTML='🦴';tone(700);if(!--left)later(draw)})
}
function pairs(){let g=panel('같은 그림 두 장을 찾아요'),a=mix(seq(20)).slice(0,6),deck=mix(a.concat(a)),open=-1,count=0
 grid(g,3,deck.map(()=>'❔'),(i,b)=>{if(b.disabled)return;b.disabled=true;b.innerHTML=art(deck[i],68);b.style.opacity=1;tone()
 if(open<0){open=i;return}let other=b.parentNode.children[open];if(deck[open]===deck[i]){b.style.background=other.style.background='#a6f5cb';if(++count===6)win()}else{busy=true;later(()=>{for(let t of [b,other]){t.disabled=false;t.textContent='❔'}busy=false},850)}open=-1})}

function dino(){
 const types=['새싹콩','구름목','뿔방울'],shades='딸기 귤빛 레몬 풀잎 바다 하늘 포도 복숭아 노을 달빛'.split(' ')
 let d=get('pet',{book:[],egg:null}),label=k=>shades[Math.floor(k/3)]+' '+types[k%3],save=()=>set('pet',d)
 function book(){popup('<h2>공룡 도감 '+d.book.length+' / 30</h2><small>세 가족의 색깔 친구들을 모아요</small>');grid(pop,3,seq(30).map(i=>d.book.includes(i)?art(20+i%3,62,Math.floor(i/3)*36)+'<small>'+label(i)+'</small>':'🥚<small>'+(i+1)+'</small>'),i=>{if(d.book.includes(i)){pop.close();popup(art(20+i%3,168,Math.floor(i/3)*36)+'<h2>'+label(i)+'</h2>');pop.append(button('도감',book))}});pop.append(button('닫기',()=>pop.close()))}
 function draw(){
 let g
 if(d.egg===null){
 g=panel('키우고 싶은 공룡알을 골라요','<p>어른 공룡이 되면 도감에 쏙!</p>')
 let eggs=types.map((_,t)=>seq(10).map(n=>n*3+t).find(k=>!d.book.includes(k))??t)
 row(g,eggs.map(k=>`<div style="filter:hue-rotate(${k*75}deg);font-size:54px">🥚</div><small>${label(k)}</small>`),i=>{Object.assign(d,{egg:eggs[i],xp:0,stats:[35,65,85],warm:0});save();draw()},'')
 }else{
 let k=d.egg,stage=Math.floor(d.xp/4),needs=['배고파요. 먹이를 주세요','씻고 싶어요. 목욕시켜 주세요','졸려요. 재워 주세요'],need=d.stats.indexOf(Math.min(...d.stats))
 g=panel(d.warm<3?'알을 세 번 쓰다듬어 주세요':needs[need],`<h3>${label(k)} · ${d.warm<3?'알':['아기','어린이','청소년'][stage]}</h3><div class="scene"><div class="moving"><div id="hat" style="font-size:37px;margin-bottom:-12px;position:relative;z-index:2">${wallet().hat}</div>${d.warm<3?'<button class="big" id="egg">🥚</button>':art(20+k%3,105+stage*38,Math.floor(k/3)*36)}</div></div>`)
 if(d.warm<3){$('#egg').onclick=()=>{d.warm++;save();tone(400+d.warm*100);draw()};g.insertAdjacentHTML('beforeend','❤️'.repeat(d.warm)+'🤍'.repeat(3-d.warm))}
 else{
 g.insertAdjacentHTML('beforeend',`<p>성장 ${d.xp} / 12</p>`+d.stats.map((v,i)=>`<div>${['포만','청결','기운'][i]} <progress max="100" value="${v}"></progress></div>`).join(''))
 row(g,['🍎 먹이','🛁 목욕','🌙 잠자기'],i=>{if(i!==need)return nope(needs[need]);tone(500+stage*120);d.stats=d.stats.map((v,j)=>i===j?100:Math.max(0,v-24));d.xp++
 if(d.xp===12){if(!d.book.includes(k))d.book.push(k);d.egg=null;save();g.innerHTML=art(20+k%3,195,Math.floor(k/3)*36);win(label(k)+' 성장 완료! 도감 '+d.book.length+' / 30');return}save();draw()},'')
 }}
 g.append(document.createElement('p'),button('📘 공룡 도감 '+d.book.length+'/30',book),button('장식 상점',shop))
 }draw()
}
function decorate(){
 let cake=id===2,room=id===11,opts=cake?['🍓🍒🫐🍋','🌸🍫🍭🍪','🕯️🎀💝🌈']:room?['🛋️🛏️🪑🛁','🪴🧸💐🐈','🖼️🪞🕰️🪟']:['👑🎀👒🎓','👗🥻👘🩰','👜💐🪄☂️']
 let values=get('design'+id,['','','']),g=panel(cake?'케이크에 장식 세 가지를 올려요':room?'가구와 소품으로 방을 꾸며요':'모자와 옷, 소품을 골라요','<canvas style="width:min(100%,350px);margin:auto;border-radius:22px" width="660" height="450"></canvas>')
 let cv=g.querySelector('canvas'),c=cv.getContext('2d')
 function draw(){c.fillStyle=room?'#ffe6dc':'#ffe4f4';c.fillRect(0,0,660,450);c.fillStyle=room?'#e6bb94':'#fff6dd';c.fillRect(0,326,660,124)
 function emoji(s,x,y,size){c.textAlign='center';c.font=size+'px system-ui';c.fillText(s,x,y)}
 if(cake){for(let j=0;j<3;j++){c.fillStyle=['#f196ab','#fff','#f8c076'][j];c.beginPath();c.roundRect(91+j*40,295-j*78,478-j*80,92,23);c.fill()} }
 else if(!room){emoji('👧',330,191,146);emoji('👠',330,407,72)}
 let pos=cake?[[205,225,84],[443,302,83],[330,132,110]]:room?[[260,385,223],[516,374,119],[329,150,135]]:[[330,104,111],[330,352,191],[474,277,100]]
 values.forEach((v,i)=>emoji(v,...pos[i]));set('design'+id,values)}
 draw()
 opts.forEach((s,j)=>row(g,[...new Intl.Segmenter('ko',{granularity:'grapheme'}).segment(s)].map(a=>a.segment),(i,b)=>{values[j]=b.textContent;draw();tone()}))
 let a=document.createElement('a');a.download=names[id]+'.png';a.textContent='그림 저장';a.onclick=()=>a.href=cv.toDataURL();g.append(a,button('완성!',()=>values.every(Boolean)?win():nope('줄마다 하나씩 골라요'),'hot'))
}
function market(){
 let pizza=id===10,pool=pizza?['🍍','🍅','🫑','🍄','🧀','🥓']:['🍎','🍌','🥕','🥛','🍇','🍞'],order=mix(pool).slice(0,3),bag=[],price=pick([3,4,5]),paid=0
 function draw(){let g=panel(pizza?'주문한 재료를 피자에 올려요':'목록에 있는 물건을 담아요',`<h2>${pizza?'주문':'목록'}　${order.join(' ')}</h2><div class="scene">${art(id,135)}<h2>${bag.join(' ')||'⬜ ⬜ ⬜'}</h2></div>`)
 row(g,pool,i=>{let v=pool[i];if(!order.includes(v)||bag.includes(v))return nope('아직 없는 재료를 찾아요');bag.push(v);tone();draw()})
 if(bag.length===3){g.lastChild.remove();g.append(button(pizza?'🔥 피자 굽기':'바코드 찍기',()=>{if(pizza)win('피자가 다 구워졌어요!');else scan()},'hot'))}}
 function scan(){let g=panel('하나씩 눌러 바코드를 찍어요');row(g,bag,(i,b)=>{b.disabled=true;tone(1050);if(++paid===3){paid=0;pay()}})}
 function pay(){let g=panel('동전을 내고 물건값을 계산해요',`<h2>물건값 ${price}원 · 낸 돈 ${paid}원</h2><div class="big">🪙</div>`)
 if(paid>=price){win('거스름돈 '+(paid-price)+'원이에요');return}
 row(g,['1원','2원','5원'],i=>{paid+=[1,2,5][i];tone();pay()})}draw()
}
function clinic(){
 let patients=mix(['🐶','🐱','🐰']),step=0
 function draw(){let g=panel(['체온을 재 주세요','다친 발에 밴드를 붙여요','물을 주세요'][step],`<div class="scene big">${patients[0]} ${['🌡️','🩹','💧'][step]}</div><p>돌본 동물 ${3-patients.length} / 3</p>`)
 row(g,mix(['🌡️','🩹','💧','🧸']),(i,b)=>{if(b.textContent!==['🌡️','🩹','💧'][step])return nope('그림과 같은 도구를 골라요');tone();if(++step===3){step=0;patients.shift()}patients.length?draw():win('모두 건강해졌어요!')})}draw()
}
function catchGame(){
 let fish=id===7,ball=id===18,fire=id===16,count=0,colors=['#ef4458','#337add','#a144d2','#1da268'],words=['빨간','파란','보라','초록']
 let pool=fish?['🐠','🐟','🐡','🦀','🐙','🐳']:ball?seq(9).map(i=>i+1):fire?['🔥','🐱','🔥','🐶','🔥','🐰','🔥','🏠','🏠']:seq(4)
 let items=mix(pool),goal=fish?mix(pool):ball?pool:fire?Array(4).fill('🔥').concat(['🐱','🐶','🐰']):mix(pool)
 function draw(){let target=goal[count],g=panel(fish?'같은 바다 친구를 낚아요':ball?'숫자 순서대로 풍선을 터뜨려요':fire?(count<4?'불을 모두 꺼요':'동물을 구해요'):words[target]+' 나비를 잡아요',`<h2>${id===12?words[target]:target}　·　${count} / ${goal.length}</h2>`)
 let r=grid(g,id===12?2:3,items.map(v=>v===null?'✓':ball?'🎈'+v:id===12?`<svg width="90" height="80" viewBox="0 0 90 80" fill="${colors[v]}"><path d="M45 39C-10 -40 -6 50 25 44C-3 74 30 90 45 52C61 90 93 74 65 44C96 50 100 -40 45 39"/><path stroke="#423056" stroke-width="5" d="M45 29v32"/></svg>`:v),i=>{if(items[i]!==target)return nope('위에 나온 그림을 찾아요');items[i]=null;tone(450+count*60);if(++count===goal.length)win();else draw()})
 Array.from(r.children).forEach((b,i)=>{b.disabled=items[i]===null;b.style.background=fish?'#b3e8fa':fire?'#ffdfb3':'white';if(!b.disabled&&!fire){b.classList.add('moving');b.style.animationDelay=-i*.35+'s'}if(ball)b.style.fontSize='26px'})
 }draw()
}

function road(){
 let bends=pick([[0,1,5,9,10,11,15],[0,4,8,9,10,14,15],[0,1,2,6,5,9,13,14,15]]),turns={},dirs=[-4,1,4,-1],lines=['┃','━','┗','┏','┓','┛']
 function shape(i){let j=bends.indexOf(i),a=dirs.indexOf(bends[j-1]-i),b=dirs.indexOf(bends[j+1]-i);if((a+2)%4===b)return a%2;return 2+((a+1)%4===b?a:b)}
 function rotate(s){return s<2?1-s:2+(s-1)%4}
 let g=panel('길을 눌러 돌리고 차와 집을 이어요')
 let r=grid(g,4,seq(16).map(i=>{if(i===0)return '🚗';if(i===15)return '🏠';if(!bends.includes(i))return '🌳';turns[i]=rotate(shape(i));return lines[turns[i]]}),(i,b)=>{if(!(i in turns))return;turns[i]=rotate(turns[i]);b.textContent=lines[turns[i]];tone();b.style.background=turns[i]===shape(i)?'#b9edbd':'white'
 if(Object.keys(turns).every(k=>turns[k]===shape(+k))){busy=true;bends.forEach((v,j)=>later(()=>{if(j)r.children[bends[j-1]].textContent='·';r.children[v].textContent='🚗';if(v===15){busy=false;win()}},j*175))}})
}
function maze(){
 let p=0,wall=pick([[1,3,8,10,12,15,18,20,21],[3,5,7,8,13,16,18],[1,6,8,13,15,16,18,21]])
 function draw(){let g=panel('옆 칸을 눌러 토끼에게 가요')
 let r=grid(g,5,seq(25).map(i=>i===p?'🦕':wall.includes(i)?'🌳':i===24?'🐰':'·'),i=>{if(wall.includes(i)||Math.abs(i%5-p%5)+Math.abs(Math.floor(i/5)-Math.floor(p/5))!==1)return nope('바로 옆 빈칸으로 가요');p=i;tone();if(i===24)win();else draw()})
 Array.from(r.children).forEach((b,i)=>{b.style.fontSize='26px';if(wall.includes(i))b.style.background='#b4e095'})}draw()
}
function piano(){
 let notes='도레미파솔라시',song='도도솔솔라라솔파파미미레레도',idx=0
 let g=panel('반짝반짝 작은 별을 연주해요','<h2 id="score"></h2>'),r=row(g,[...notes],i=>{tone([262,294,330,349,392,440,494][i],.55);if(notes[i]===song[idx]){idx++;if(idx===song.length)win();else update()}})
 r.className='keys';function update(){$('#score').innerHTML='<small>다음 음</small> '+song[idx]+'　'+idx+' / 14';Array.from(r.children).forEach((b,i)=>{b.style.background=['#ff9ca6','#ffc27d','#ffe382','#9cea9a','#85dffb','#92b4fb','#ccaffd'][i];b.style.outline=notes[i]===song[idx]?'4px solid #342391':'';b.style.zIndex=notes[i]===song[idx]?1:0})}update()
}
function farm(){
 let plots=get('plots',[0,0,0]),icons=['🟫','🌱','🌿','🥕','🧺'],tool=0
 function draw(){let g=panel('도구를 고르고 밭을 눌러요','<p>씨앗 → 물 → 햇빛 → 수확</p>')
 grid(g,3,plots.map(v=>icons[v]),i=>{if(plots[i]===4)return;if(plots[i]!==tool)return nope(['씨앗을 심어요','물을 주세요','햇빛이 필요해요','수확해요'][plots[i]]);plots[i]++;set('plots',plots);tone();draw();if(plots.every(v=>v===4)){set('plots',[0,0,0]);win('당근 세 개를 수확했어요!')}})
 row(g,['🌰','💧','☀️','🧺'],i=>{tool=i;draw()}).children[tool].className='on'}draw()
}
function blocks(){
 let pool=['🟥','🟩','🟦','🟨'],a=seq(6).map(()=>pick(pool)),stack=[]
 function draw(){let g=panel('아래부터 똑같이 블록을 쌓아요','<small>왼쪽을 보고 오른쪽에 쌓아요</small><div style="font-size:31px;line-height:1.2;margin:15px">'+seq(6).reverse().map(i=>a[i]+'　　　'+(stack[i]||'⬜')).join('<br>')+'</div>');row(g,pool,i=>{if(pool[i]!==a[stack.length])return nope('아래부터 색깔을 봐요');stack.push(pool[i]);tone(320+stack.length*70);draw();if(stack.length===6)win()})}draw()
}
function potion(){
 let combos=mix([['🟠',0,1],['🟢',1,2],['🟣',0,2]]),colors=['🔴','🟡','🔵'],one=-1
 function draw(){let [target,x,y]=combos[0],g=panel('두 색을 섞어 물약을 만들어요',art(15,125)+`<h2>${colors[one]||'❔'} + ❔ = ${target}</h2>`)
 row(g,colors,i=>{tone();if(one===-1){one=i;draw();return}let ok=Math.min(i,one)===x&&Math.max(i,one)===y;one=-1;if(ok)combos.shift();if(!combos.length)return win();draw();if(!ok)nope(colors[x]+' + '+colors[y]+' 섞어 볼까요?')})
 }draw()
}
const games=[()=>puzzle(),pairs,decorate,dino,decorate,market,clinic,catchGame,road,piano,market,decorate,catchGame,farm,blocks,potion,catchGame,maze,catchGame,()=>puzzle(true)]
window.onhashchange=render;render()
