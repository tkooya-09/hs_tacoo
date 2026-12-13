const {get,set,wallet,reward,today}=parkStore,$=s=>document.querySelector(s),root=$('#root'),pop=$('#pop')
const names='그림 퍼즐|짝꿍 카드|케이크 만들기|공룡알 키우기|공주 옷 입히기|마트 놀이|동물병원|낚시 놀이|자동차 길|피아노|피자 만들기|집 꾸미기|나비 잡기|농장 키우기|블록 쌓기|마법 물약|소방관|미로 탈출|풍선 터뜨리기|화석 발굴|색칠공부|공룡 숫자|공룡 한글|숨은그림|틀린그림|화성 퀴즈|별빛 코스터|회전목마|아이스크림|인형 뽑기|햄스터 톡톡|우주 탐험|과일 기차|그림자 찾기|리듬 따라하기|로봇 코딩'.split('|')
const zones=[[3,6,13,7,19],[2,4,10,11,15],[0,1,8,14,17],[9,12,16,18,5],[20,21,22,23,24,25],[26,27,28,29,30],[31,32,33,34,35]],zoneNames=['공룡숲','꾸미기','두뇌섬','체험마을','코리요','놀이기구','탐험교실']
let hard=get('challenge',false),zone=get('zone36',5),id,clean,serial=0,busy=false,ctx,spoken='',sound=get('voice',true),list=false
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
 popup('<h2>부모님 설정</h2><button class="hot" onclick="Bloom.report()">🌱 성장 보고서 · 자동 난이도</button><p>오늘의 놀이 시간</p><small>이 브라우저에서 쓰는 시간 약속이에요.<br>잠금 기능은 없어요.</small>')
 pop.insertAdjacentHTML('beforeend','<p class="muted">쉬움과 도전은 새 놀이의 목표 개수, 속도, 보기 수와 그림 퍼즐 조각 수를 바꿔요.</p>');let times=[0,10,20,30,45,60];let r=row(pop,times.map(t=>t?t+'분':'제한 없음'),i=>{set('limit',times[i]);settings()},'');r.children[times.indexOf(get('limit',0))].className='on'
 pop.append(button(sound?'음성 안내 켜짐':'음성 안내 꺼짐',()=>{sound=!sound;set('voice',sound);if(!sound)window.speechSynthesis?.cancel();settings()}),button('닫기',()=>pop.close(),'hot'))
 webSettings()
}
function shop(){
 let w=wallet();popup(`${art(24,80)}<h2>내 별 ${w.stars}개</h2><p>완료한 놀이 배지 ${Object.keys(w.won).length}개</p><small>놀이동산 36종 · 한 판에 별 3개</small>`)
 let gift=button(w.day===today()?'오늘 선물 받았어요':'오늘 선물 받기 ⭐ +5',()=>{let a=wallet();if(a.day!==today()){a.day=today();a.stars+=5;set('wallet',a);tone();shop()}},'gold');gift.disabled=w.day===today();pop.append(document.createElement('p'),gift)
 pop.insertAdjacentHTML('beforeend','<h3>공룡 머리 장식</h3>')
 let hats=['','👑','🎀','🎩','🌸','🧢'];let r=row(pop,hats.map(h=>h?h+(w.items.includes(h)?'':' ⭐5'):'벗기'),i=>{let h=hats[i],a=wallet();if(h&&!a.items.includes(h)){if(a.stars<5)return;a.stars-=5;a.items.push(h)}a.hat=h;set('wallet',a);shop()},'shop')
 hats.forEach((h,i)=>{r.children[i].disabled=!!h&&!w.items.includes(h)&&w.stars<5;if(h===w.hat)r.children[i].className='on'})
 pop.insertAdjacentHTML('beforeend','<p class="muted">'+names.filter((_,i)=>w.won[i]).map(n=>'🏅 '+n).join(' · ')+'</p>');pop.append(button('돌아가기',()=>pop.close(),'hot'))
}
pop.onclose=()=>{if($('#stars'))$('#stars').textContent='⭐ '+wallet().stars;if($('#hat'))$('#hat').textContent=wallet().hat}
function legacyStudy(i){if(i>=20&&i<26){location.href='./?v=story1#'+['color','numbers','hangul','hidden','diff','quiz'][i-20];return}
}
function start(i){if(location.hash==='#'+i)render();else location.hash=i}
function home(){if(location.hash.startsWith('#house-')&&!list){location.hash='house';return}if(location.hash.startsWith('#town-')&&!list){location.hash='town';return}if(location.hash)location.hash='';else render()}
function cottage(){
 list=false
 const n=serial
 root.className='town cottage'
 root.innerHTML=`<header><button id="exitHouse">‹ 마을</button><h1><b>시아</b>네 집</h1><button class="gold" id="stars" onclick="shop()">⭐ ${wallet().stars}</button><button id="houseScreen">전체 화면</button></header><div id="townTip">바닥을 눌러 걷고 옷장, 침대, 케이크를 눌러 봐요</div><div id="village"></div><section id="townCtl"></section>`
 $('#exitHouse').onclick=()=>location.hash='town'
 let fs=$('#houseScreen')
 fs.hidden=!document.fullscreenEnabled
 function sync(){fs.textContent=document.fullscreenElement?'화면 복귀':'전체 화면'}
 sync();document.addEventListener('fullscreenchange',sync)
 fs.onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{$('#townTip').textContent='이 브라우저에서는 전체 화면을 열 수 없어요'}}
 function play(k){location.hash='house-'+k}
 row($('#townCtl'),['🎂 케이크','👗 옷 입히기','🛏️ 집 꾸미기'],j=>play([2,4,11][j]),'').children[1].className='hot'
 const host=$('#village')
 let scene
 clean=()=>{scene?.destroy();document.removeEventListener('fullscreenchange',sync)}
 import('./town.js?v=plaza1').then(m=>{if(n===serial)scene=m.mount(host,play,false,true)}).catch(()=>{if(n===serial){host.innerHTML='<div class="big">🏡</div>';$('#townTip').textContent='아래에서 놀이를 골라요'}})
}
function town(){
 const neighbors=location.hash==='#neighbors' 
 const places=neighbors?['경찰서','우체국','도서관','마트','교회'].map(t=>[t,'옆으로 밀어 건물을 살펴봐요.',[]]):[
 ['별빛 학교','시계탑 아래에서 한글과 숫자를 배워요.',[22,21,35]],
 ['새싹 시청','우리 마을을 알아보고 길을 이어요.',[25,8]],
 ['소방서','소방차와 함께 동물을 구하러 가요.',[16]],
 ['시아네 집','가구를 고르고 나만의 방을 만들어요.',[11,4]],
 ['빵집','달콤한 케이크와 피자를 만들어요.',[2,10]],
 ['동물병원','아픈 동물을 돌봐요.',[6,3]]]
 root.className='town'
 root.innerHTML=`<header><button id="leave">‹ 동산</button><h1><b>시아</b>네 마을</h1><button class="gold" id="stars" onclick="shop()">⭐ ${wallet().stars}</button><button aria-label="부모님 설정" onclick="settings()">⚙</button></header><div id="street"><button class="hot" onclick="location.hash='life'">생활 마을</button><button onclick="location.hash='town'" class="${neighbors?'':'on'}">시아네 마을</button><button onclick="location.hash='neighbors'" class="${neighbors?'on':''}">이웃 거리</button></div><div id="townTip">건물을 누르면 가까이서 볼 수 있어요</div><div id="village"></div><section id="townCtl"></section>`
 let scene,n=serial,host=$('#village'),ctl=$('#townCtl'),tip=$('#townTip')
 $('#leave').onclick=()=>{list=false;location.hash=''}
 function main(){
 scene?.zoom(null)
 tip.textContent=scene?'건물을 눌러 구경하고 다리를 건너요':'마음에 드는 곳을 골라요'
 ctl.innerHTML=''
 if(scene)row(ctl,['🌉 장미다리','🌉 하늘다리'],i=>{scene.walk(6+i);tone();tip.textContent=(i?'하늘다리':'장미다리')+'를 건너 산책해요'},'bridges')
 else row(ctl,places.map(v=>v[0]),visit,'')
 }
 function visit(i){
 if(!neighbors&&i===3){location.hash="house";return}
 scene?.zoom(i);tone(620)
 let [name,intro,ids]=places[i];tip.textContent=name;ctl.innerHTML='<div>'+intro+'</div>'
 if(neighbors){
 let r=row(ctl,['‹ 이전','거리로','다음 ›'],j=>{if(j===1)main();else visit((i+(j===0?-1:1)+places.length)%places.length)},'')
 r.children[1].className='hot'
 return
 }
 let r=row(ctl,['전체 마을',...ids.map(k=>names[k])],j=>{if(!j)return main();let k=ids[j-1];location.hash='town-'+k},'')
 r.firstChild.className='hot'
 }
 import('./town.js?v=plaza1').then(m=>{if(n!==serial)return;scene=m.mount(host,visit,neighbors);clean=()=>scene.destroy();main();if(backAtHouse&&!neighbors)scene.atHome()}).catch(()=>{if(n===serial){host.innerHTML=neighbors?'<div class="big">🚓 ✉️ 📚<br>🍎 ⛪</div>':'<div class="big">🏫 🏛️ 🚒<br>🏡 🥐 🏥</div>';main()}})
}

let backAtHouse=false
function render(){document.querySelector('.webSnap')?.remove();
 backAtHouse=!!root.querySelector("#exitHouse")
 document.querySelector(".siaBurst")?.remove();clean?.();clean=null;serial++;busy=false;window.speechSynthesis?.cancel();window.scrollTo(0,0)
 if(pop.open)pop.close()
 delete root.dataset.land;hard=get('challenge',false)
 SiaDay.stop();if(/^#life(?:-[0-7])?$/.test(location.hash)){list=false;const openStore=window.buyAfterSale;window.buyAfterSale=false;siaLife(location.hash==='#life'?-1:Number(location.hash.at(-1))).then(()=>{if(openStore&&location.hash==='#life')$('#coins')?.click()});return}
 if(location.hash==='#day'){SiaDay.menu();return}
 if(location.hash==='#heart'){Bloom.menu();return}
 if(location.hash==='#growth'){Bloom.report();pop.oncancel=()=>home();return}
 if(enterRoom())return
 if(/^#book(?:-\d+)?$/.test(location.hash)){list=false;SiaTales.book(root,names,start);return}
 if(['#zoo','#sea','#pool'].includes(location.hash))return explore(location.hash.slice(1))
 if(['#zoo-play','#sea-play'].includes(location.hash))return habitat(location.hash==='#sea-play')
 if(location.hash==='#album'){familyAlbum();return}
 if(location.hash==='#house'){cottage();return}
 if(location.hash==='#town'||location.hash==='#neighbors'){town();return}
 let link=location.hash.replace(/^#(?:town|house)-/,'#').replace(/^#yeon-([24])$/,'#$1')
 id=/^#(\d|1\d|2[6-9]|3[0-5])$/.test(link)?Number(link.slice(1)):-1
 root.className=id>=0?'inside':list?'gallery':'island'
 root.innerHTML=`<header>${id<0?'<a href="../#game" aria-label="AI작업실 게임">🏠</a>':(location.hash.startsWith('#house-')?'<button onclick="home()">‹ 시아네 집</button>':location.hash.startsWith('#town-')?'<button onclick="home()">‹ 마을</button>':'<button onclick="home()">‹ 동산</button>')}<h1>${id<0?'<b>시아</b>의 놀이동산':names[id]}</h1><button id="stars" class="gold" onclick="shop()">⭐ ${wallet().stars}</button><button onclick="${id<0?'settings()':'say(null,true)'}" aria-label="${id<0?'부모님 설정':'다시 듣기'}">${id<0?'⚙':'🔊'}</button></header>`
 if(id>=0){
 root.insertAdjacentHTML('beforeend','<section id="play"><h2 aria-live="polite" id="say"></h2><div id="game"></div><div class="row"><button onclick="render()">↻ 다시 하기</button><button onclick="list=true;home()">전체 놀이</button></div></section>')
 games[id]();
 if(root.classList.contains('studio'))SiaTales.scene(root,id)
 if(!root.classList.contains('studio')){
 if(!root.classList.contains('wild')){
 let theme=[3,13,17,19,30].includes(id)?'garden':[5,6,9,10,28,29,34].includes(id)?'peach':[15,31,33,35].includes(id)?'night':'azure'
 root.classList.add('fresh',theme)
 SiaTales.scene(root,id);SiaTales.cue(id)
 }
 if(document.fullscreenEnabled){
 let fs=button('⛶',async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{nope('전체 화면을 열 수 없어요')}})
 fs.title='전체 화면 전환';fs.setAttribute('aria-label',fs.title);$('header').append(fs)
 }
 }
 return}
 let nav=document.createElement('nav');root.append(nav)
 const tags=['🦕','🎨','🧩','🎈','🌟','🎡','🚀'];zoneNames.forEach((n,i)=>nav.append(button('<span aria-hidden="true">'+tags[i]+'</span>'+n,()=>{zone=i;set('zone36',i);list=false;render()},!list&&zone===i?'on':'')))
 nav.append(button('<span>⚡</span>'+(Bloom.auto()?'자동':hard?'도전':'쉬움'),()=>{hard=Bloom.auto()?false:!hard;set('autoBloom',false);set('challenge',hard);tone();render()},hard?'hot':''))
 if(list){
 let w=wallet(),count=names.filter((_,i)=>w.won[i]).length
 root.insertAdjacentHTML('beforeend',`<section id="all"><div class="summary">🏅 완료 ${count} / 36 <progress value="${count}" max="36"></progress><button onclick="list=false;render()">3D 동산</button></div></section>`)
 zones.forEach((ids,k)=>{
 let group=document.createElement('section');group.className='collection'
 group.innerHTML=`<h2>${tags[k]} ${zoneNames[k]}<small>${ids.filter(i=>w.won[i]).length} / ${ids.length}</small></h2><div class="shelf"></div>`
 for(let i of ids){let pic=i<20?art(i):'<div class="big">'+['🎨','🔢','가','🔍','🖼️','💡',...extraIcons][i-20]+'</div>'
 group.lastChild.append(button(pic+names[i]+(w.won[i]?'<b aria-label="완료">🏅</b>':''),()=>start(i),w.won[i]?'won':''))}
 if(ids.includes(10))group.lastChild.append(button('<div class="big">🍩</div>도넛 만들기',()=>location.hash='donut'),button('<div class="big">🏡</div>간식 가게',()=>location.hash='bistro'),button('<div class="big">🍔</div>햄버거 만들기',()=>location.hash='burger'))
 $('#all').append(group)})
 }
 else{root.insertAdjacentHTML('beforeend','<section id="sky"><div id="tip">길을 누르면 걸어요 · 건물을 누르면 시작!</div></section>');let n=serial;import('./map.js?v=plaza1').then(m=>{if(n===serial)clean=m.mount($('#sky'),zones[zone],names,start,zone)}).catch(()=>{if(n===serial){list=true;render()}})}
 root.insertAdjacentHTML('beforeend',`<div class="row" id="map"><button class="hot" onclick="list=!list;render()"><span>▦</span> ${list?'3D 동산':'전체 놀이 36'}</button><button onclick="shop()">${art(24,36)} 선물 상점</button><button onclick="start(3)">${art(20,36)} 내 공룡</button><button class="townBtn" onclick="location.hash='life'"><span>🏡</span>시아 마을</button><button class="bookLaunch" onclick="location.hash='book'"><span>📖</span>이야기 여행</button><button style="background:#fff0bf;color:#853453" onclick="location.hash='heart'"><span>💕</span>마음 놀이</button><button onclick="location.hash='day'" style="background:#ffda72;color:#65401b"><span>🌤️</span>오늘 모험</button><button class="albumOpen"   onclick="location.hash='album'"><span>📷</span>앨범</button></div>`);if(!matchMedia('(max-height:520px) and (orientation:landscape)').matches)$('#map').style.gridTemplateColumns='repeat(8,minmax(0,1fr))';parkExtras()
}
function panel(s,html=''){let g=$('#game');g.dataset.game=id;spokenHint=s;g.innerHTML=html;$('#say').textContent=s;say(s);return g}
function nope(s='다시 해 볼까요?'){tone(195);$('#say').textContent=s;say(s);later(()=>{if($('#say').textContent===s)$('#say').textContent=spokenHint},1400)}
let spokenHint=''
function cheer(big=false){if(!big)praise();webPhoto()
 document.querySelector('.siaBurst')?.remove()
 let fx=document.createElement('div')
 fx.className='siaBurst';fx.setAttribute('aria-hidden','true')
 fx.style.cssText='position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:99999;display:grid;place-items:center'
 document.body.append(fx)
 const still=matchMedia('(prefers-reduced-motion: reduce)').matches||!fx.animate
 let star=document.createElement('div')
 star.style.cssText='font-size:'+(big?'24':'13')+'vmin;filter:drop-shadow(0 6px 3px #a563192e)'
 star.textContent=big?'🌟':'⭐';fx.append(star)
 if(!still){
 star.animate([{transform:'scale(.25) rotate(-30deg)'},{transform:'scale(1.16) rotate(8deg)',offset:.44},{transform:'scale(1) translateY(-30%)',opacity:0}],{duration:big?660:425,fill:'forwards'})
 for(let j=0;j<(big?64:19);j++){
 let chip=document.createElement('span'),a=j*2.4,r=(big?26:13)+Math.random()*(big?44:24)
 let x=Math.cos(a)*r,y=Math.sin(a)*r
 chip.style.cssText='position:absolute;left:50%;top:46%;font-size:4vmin;line-height:1;color:'+['#ff4586','#63dfff','#ffb72b','#a87cff','#2bce8e'][j%5]
 chip.textContent=['★','●','▰','✦','✨'][j%5];fx.append(chip)
 chip.animate([{transform:'scale(.3)'},{transform:`translate(${x}vw,${y-8}vh) rotate(180deg)`,offset:.58},{transform:`translate(${x*1.1}vw,${y+26}vh) rotate(390deg)`,opacity:0}],{duration:(big?1100:520)+Math.random()*230,fill:'forwards'})
 }
 }
 setTimeout(()=>fx.remove(),still?280:big?1400:770)
}

function offerChallenge(again=render,host=pop){
 if(hard)return
 host.append(button('다음 난이도 ▶ 도전',()=>{hard=true;if(Bloom.auto()&&Bloom.flexible.includes(id)){const d=Bloom.read();d.levels[id]=true;set('bloom1',d)}else set('challenge',true);if(pop.open)pop.close();again()},'advance'))
}
function continueTale(i){
 const {order,stories,chapters,chapter}=SiaTales,step=order.indexOf(i),next=order[step+1],part=chapter(i)
 const [intro,tip,end,ask,yes,no]=stories[i],mem=get('taleIdeas',{})
 const shelf=document.createElement('section')
 shelf.style.cssText='border-radius:19px;background:#eff8ff;color:#233961;padding:10px;margin:8px auto;line-height:1.5;word-break:keep-all'
 pop.querySelector('.talePrize').after(shelf)
 const playVoice=s=>{if(window.speechSynthesis){speechSynthesis.cancel();let a=new SpeechSynthesisUtterance(s);a.lang='ko-KR';a.rate=.87;speechSynthesis.speak(a)}}
 const note=document.createElement('strong'),options=document.createElement('div')
 note.textContent=ask;note.setAttribute('aria-live','polite')
 const read=button('🔊 듣기',()=>playVoice(end+' '+ask+' '+options.innerText))
 shelf.append(note,options)
 if(window.speechSynthesis)shelf.append(read)
 for(let a of mix([yes,no])){
 let b=button(a,()=>{
 if(a!==yes){b.disabled=true;note.textContent='다시 생각해 봐. '+ask;tone(250);return}
 mem[i]=true;set('taleIdeas',mem);tone(930);SiaTales.spark()
 options.replaceChildren();note.textContent='💡 맞았어! '+yes+' · 생각 도장 '+Object.keys(mem).length+' / 36'
 read.onclick=()=>playVoice(ask+' '+yes)
 })
 options.append(b)
 }
 const done=chapters[part][2].filter(j=>wallet().won[j]).length
 const mark=document.createElement('div')
 mark.textContent=order.every(j=>wallet().won[j])?'🏆 이야기 36쪽을 모두 모았어!':done===6?'🏅 '+(part+1)+'장 완성!':(part+1)+'장 · 이야기 '+done+' / 6'
 shelf.prepend(mark)
 const remaining=order.find(j=>!wallet().won[j]),dest=next??remaining
 let go=button(dest===undefined?'📖 처음부터 읽기':(next===undefined?'남은 이야기':(step+1)%6?'다음 이야기':(part+2)+'장 시작')+' ▶ '+names[dest],()=>{
 window.speechSynthesis?.cancel();pop.close();if(dest===undefined)location.hash='book-0';else start(dest)
 },'hot')
 go.id='storyNext';shelf.after(go);Bloom.decorate(i,go)
}
function win(extra=''){if(busy)return;busy=true;cheer(true);reward(id);tone(720);later(()=>tone(960),180);say('참 잘했어요! 별 세 개를 모았어요.')
 later(()=>{popup(`<h2>참 잘했어요!</h2>${prize()}${SiaTales.reward(id)}<p>${extra}</p><p>🏅 ${names[id]} · ⭐ +3</p>`);if([2,10,28].includes(id))SiaBistro.invite();if([0,1,5,7,12,14,15,16,17,18,21,22,23,24,25,26,27,29,30,31,32,33,34,35].includes(id))offerChallenge();row(pop,[location.hash.startsWith('#house-')?'시아네 집으로':'동산으로','한 번 더'],i=>{pop.close();i?render():home()},'').lastChild.className='hot';pop.append(button('📖 동화책 보기',()=>{pop.close();location.hash='book-'+SiaTales.chapters.flatMap(a=>a[2]).indexOf(id)}));continueTale(id);pop.oncancel=()=>{busy=false;home()}},520)}
function puzzle(fossil=false){
 let pic=fossil?19:pick([2,3,4,8,10,11,12,20,21,22]),n=fossil?2:hard?4:3,pieces=mix(seq(n*n)),first=-1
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
 if(open<0){open=i;return}let other=b.parentNode.children[open];if(deck[open]===deck[i]){cheer();b.style.background=other.style.background='#a6f5cb';if(++count===6)win()}else{busy=true;later(()=>{for(let t of [b,other]){t.disabled=false;t.textContent='❔'}busy=false},850)}open=-1})}

function dino(){
 const types=['새싹콩','구름목','뿔방울'],shades='딸기 귤빛 레몬 풀잎 바다 하늘 포도 복숭아 노을 달빛'.split(' ')
 let d=get('pet',{book:[],egg:null}),label=k=>shades[Math.floor(k/3)]+' '+types[k%3],save=()=>set('pet',d)
 function book(){popup('<h2>공룡 도감 '+d.book.length+' / 30</h2><small>세 가족의 색깔 친구들을 모아요</small>');grid(pop,3,seq(30).map(i=>d.book.includes(i)?art(20+i%3,62,Math.floor(i/3)*36)+'<small>'+label(i)+'</small>':'🥚<small>'+(i+1)+'</small>'),i=>{if(d.book.includes(i)){pop.close();popup(art(20+i%3,168,Math.floor(i/3)*36)+'<h2>'+label(i)+'</h2>');pop.append(button('도감',book))}});pop.append(button('닫기',()=>pop.close()))}
 function draw(){
 let g
 if(d.egg===null){
 g=panel('키우고 싶은 공룡알을 골라요','<div class="nursery">'+art(21,78)+art(20,105)+art(22,78)+'</div><p>어른 공룡이 되면 도감에 쏙!</p>')
 let eggs=types.map((_,t)=>seq(10).map(n=>n*3+t).find(k=>!d.book.includes(k))??t)
 row(g,eggs.map(k=>`<div style="filter:hue-rotate(${k*75}deg);font-size:54px">🥚</div><small>${label(k)}</small>`),i=>{Object.assign(d,{egg:eggs[i],xp:0,stats:[35,65,85],warm:0});save();draw()},'')
 }else{
 let k=d.egg,stage=Math.floor(d.xp/4),needs=['배고파요. 먹이를 주세요','씻고 싶어요. 목욕시켜 주세요','졸려요. 재워 주세요'],need=d.stats.indexOf(Math.min(...d.stats))
 g=panel(d.warm<3?'알을 세 번 쓰다듬어 주세요':needs[need],`<h3>${label(k)} · ${d.warm<3?'알':['아기','어린이','청소년'][stage]}</h3><div class="scene"><div class="moving"><div id="hat" style="font-size:37px;margin-bottom:-12px;position:relative;z-index:2">${wallet().hat}</div>${d.warm<3?'<button class="big" id="egg">🥚</button>':art(20+k%3,105+stage*38,Math.floor(k/3)*36)}</div></div>`)
 if(d.warm<3){$('#egg').onclick=()=>{d.warm++;save();tone(400+d.warm*100);draw()};g.insertAdjacentHTML('beforeend','❤️'.repeat(d.warm)+'🤍'.repeat(3-d.warm))}
 else{
 g.insertAdjacentHTML('beforeend',`<p>성장 ${d.xp} / 12</p>`+d.stats.map((v,i)=>`<div>${['포만','청결','기운'][i]} <progress max="100" value="${v}"></progress></div>`).join(''))
 row(g,['🍎 먹이','🛁 목욕','🌙 잠자기'],i=>{if(i!==need)return nope(needs[need]);cheer();tone(500+stage*120);d.stats=d.stats.map((v,j)=>i===j?100:Math.max(0,v-24));d.xp++
 if(d.xp===12){if(!d.book.includes(k))d.book.push(k);d.egg=null;save();g.innerHTML=art(20+k%3,195,Math.floor(k/3)*36);win(label(k)+' 성장 완료! 도감 '+d.book.length+' / 30');return}save();draw()},'')
 }}
 g.append(document.createElement('p'),button('📘 공룡 도감 '+d.book.length+'/30',book),button('장식 상점',shop))
 }draw()
}
function decorate(){
 function emoji(s,x,y,size){c.save();c.textAlign='center';c.font=size+'px system-ui';c.fillText(s,x,y);c.restore()}
 const cake=id===2,room=id===11,dress=id===4
 const opts=cake?[['🍓','🍒','🫐','🍋'],['🌸','🍫','🍭','🍪'],['🕯️','🎀','💝','🌈']]:room?[['🛋️','🛏️','🪑','🛁'],['🪴','🧸','💐','🐈'],['🖼️','🪞','🕰️','🪟']]:[['👑','🎀','👒','🎓'],['👗','🥻','👘','🩰'],['👜','💐','🪄','☂️']]
 const labels=cake?['과일','장식','맨 위']:room?['가구','소품','벽 장식']:['머리','옷','소품']
 const key='design'+id,positionsKey=key+'Positions'
 const original=cake?[[205,198,84],[443,277,83],[330,84,110]]:room?[[260,311,212],[516,335,119],[329,93,130]]:[[330,60,104],[330,276,182],[436,250,99]]
 let values=get(key,['','','']),pos=get(positionsKey,original.map(v=>v.slice())),drag=null,lastTap=0
 let salon=get('salonPair',[0,0])
 let style=get('cakeStyle',[0,0]);let pieces=cake?get('cakePieces',values.map((v,i)=>v&&[i,v,...pos[i]]).filter(Boolean)):[],historyStack=[]
 function remember(){historyStack.push(dress?[values.slice(),pos.slice(),salon.slice()]:[pieces.slice(),style.slice()]);if(historyStack.length>40)historyStack.shift()}
 function place(i,v,x,y,idx=-1){
 if(idx<0&&pieces.length>=36)return nope('장식이 가득 찼어요. 장식을 눌러 빼 보세요')
 remember()
 if(idx>=0)pieces.splice(idx,1)
 const size=[67,65,82][i]
 if(x==null){
 let locations=[[200,196],[330,195],[460,196],[155,329],[250,329],[340,329],[430,329],[515,329],[330,263],[189,265],[465,265],[330,106],[228,106],[432,106]]
 if(style[0])locations=[[252,197],[330,215],[410,197],[196,190],[464,190],[272,270],[390,270],[330,313],[330,270],[222,244],[438,244],[257,133],[404,133],[330,163]]
 let spots=locations.slice([0,8,11][i]).concat(locations)
 ;[x,y]=spots.find(([a,b])=>pieces.every(q=>Math.hypot(q[2]-a,q[3]-b)>59))||[130+Math.random()*400,165+Math.random()*180]
 }
 const bound=(n,m)=>Math.min(m-size/2,Math.max(size/2,n))
 pieces.push([i,v,bound(x,660),bound(y,450),size]);update();tone(605+i*120)
 }
 const g=panel(dress?'머리 모양이나 모자, 옷, 소품을 골라요':room?'가구를 방 안으로 끌어 놓으세요':'장식을 누르거나 끌어 봐요. 케이크 위에서 누르면 빠져요','<div class="stage"><canvas></canvas></div><div class="tray"></div>')
 root.classList.add('studio')
 const stage=g.firstChild,tray=g.lastChild,cv=stage.firstChild,c=cv.getContext('2d'),tools=$('#play>.row'),header=$('header')
 let scale=1,dx=0,dy=0
 cv.setAttribute('aria-label',names[id]+' 꾸미기 화면')
 function save(){set(key,values);set(positionsKey,pos);if(dress)set('salonPair',salon)}
 function refresh(){
 let r=stage.getBoundingClientRect(),ratio=Math.min(2,2048/Math.max(r.width,r.height))
 if(!r.width||!r.height)return
 cv.width=Math.round(r.width*ratio);cv.height=Math.round(r.height*ratio)
 scale=Math.min(cv.width/(dress?460:660),cv.height/(dress?407:450))
 dx=cv.width/2-330*scale;dy=cv.height/2-(dress?199:225)*scale
 draw()
 }
 function draw(){
 c.setTransform(1,0,0,1,0,0)
 let gradient=c.createLinearGradient(0,0,0,cv.height);gradient.addColorStop(0,room?'#ffefdb':'#ffe1ef');gradient.addColorStop(1,room?'#dca282':'#ffeff9')
 c.fillStyle=gradient;c.fillRect(0,0,cv.width,cv.height)
 c.setTransform(scale,0,0,scale,dx,dy)
 let left=-dx/scale,right=660-left,top=-dy/scale,bottom=450-top
 function icon(s,x,y,size){
 c.save();c.font=size+'px system-ui';c.textAlign='center';c.textBaseline='middle'
 let m=c.measureText(s),actual=m.actualBoundingBoxAscent+m.actualBoundingBoxDescent
 let f=Math.min(1,size/(actual||size),size/(m.width||size))
 c.translate(x,y);c.scale(f,f);c.fillText(s,0,(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2);c.restore()}
 function path(d,color){c.fillStyle=color;c.fill(new Path2D(d))}
 function grad(x,y,w,h,a,b){let v=c.createLinearGradient(x,y,x+w,y+h);v.addColorStop(0,a);v.addColorStop(1,b);return v}

 function box(x,y,w,h,r,col){c.fillStyle=col;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
 function oval(x,y,w,h,col){c.fillStyle=col;c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);c.fill()}
 if(room){
 box(left,top,right-left,bottom-top,0,"#ffe6dc");box(left,326,right-left,bottom-326,0,"#e6bb94")
 for(let x=0;x<660;x+=44)box(x,0,21,326,0,'#ffefd9')
 box(0,310,660,18,0,'#fffaf3')
 for(let y=331;y<450;y+=38)box(0,y,660,3,0,'#dca680')
 oval(323,385,284,48,'#83ceb6');oval(323,385,266,39,'#bdf4e0')
 box(39,37,145,177,19,'white');box(49,47,125,157,12,'#96dffd')
 oval(132,88,21,21,'#fff9a1');oval(83,146,29,13,'white');oval(94,134,17,13,'white')
 box(107,42,9,169,0,'white');box(47,117,130,9,0,'white')
 box(457,182,174,14,7,'#b77c54');emoji('📚',582,181,55);emoji('🌵',501,180,61)
 box(236,17,185,151,9,'#d99473');box(245,26,167,133,4,'#fffdf2')
 }else if(cake){
 box(left,326,right-left,bottom-326,0,'#fff6dd')
 for(let i=0;i<14;i++){let x=i*52;oval(x,10,30,41,i%2?'#fd9db8':'#fff8e1')}
 for(let x of [66,586]){emoji('✨',x,107,55);emoji('✨',x+12,238,37)}
 oval(330,383,275,43,'#f3b5ad')
 }
 if(cake){oval(330,376,270,42,'#b0e8f4');oval(330,369,266,35,'#fff')
 SiaStyle.cake(c,style,box,oval)
 }
  if(dress){
 const skin='#ffcfaa',hair='#69373c'
 box(left,top,right-left,bottom-top,0,grad(0,top,0,bottom-top,'#ffcfdf','#fff6e6'))
 box(left,345,right-left,bottom-345,0,'#ffe6d6')
 for(let s of [-1,1]){
 c.save();c.translate(s===-1?left:right,top);c.scale(-s,1)
 path('M0 0H139 Q122 107 51 195 Q75 264 92 390 H0Z',grad(0,0,102,0,'#de5c90','#ff9db3'))
 path('M12 0H87 Q82 116 29 195 Q57 270 58 390 H17Z','#ffffff26')
 box(-7,183,67,22,9,'#ffbd55');oval(57,194,11,11,'#ffeb86');c.restore()
 }
 for(let x=left+5;x<right+45;x+=48)oval(x,top-3,26,26,(Math.round((x-left-5)/48)%2)?'#fff7e2':'#ffadc4')
 oval(330,391,Math.min(228,(right-left)*.45),38,'#efa6b4');oval(330,387,Math.min(217,(right-left)*.43),32,'#fff4d3')
 oval(330,389,94,12,'#df8d9155')
 for(let s of [-1,1]){
 let x=330+s*Math.min(172,(right-left)*.30)
 icon('✨',x,114,38);icon('✨',x+s*24,285,28)
 
 }
 SiaSalon.hair(c,salon[0],false)
 for(let s of [-1,1]){
 let x=330+s*24
 box(x-12,284,24,103,12,skin)
 box(x-12,342,24,44,9,'#fff7eb')
 
 c.save();c.translate(330+s*32,220);c.rotate(-s*.74);box(-10,-5,20,78,10,skin);oval(0,71,13,14,skin);c.restore()
 }
 box(312,190,36,46,13,skin)
 path('M287 218 Q330 197 373 218 L363 257 Q385 277 399 311 Q330 333 261 311 Q275 276 297 257 Z','#b996ed')
 for(let s of [-1,1])oval(330+s*39,225,21,18,'#cda5fa')
 box(294,251,72,12,5,'#ffdd84')
 function gown(k,x,y){
 SiaStyle.gown(c,k,x,y)
 }
 if(values[1])gown(SiaStyle.looks.indexOf(values[1]),pos[1][0],pos[1][1])
  for(let s of [-1,1])oval(330+s*78,153,15,18,skin)
 oval(330,142,81,73,grad(330,72,0,145,'#ffe7bd','#ffc39f'))
 SiaSalon.hair(c,salon[0],true);SiaSalon.shoes(c,salon[1])
 for(let s of [-1,1]){
 let x=330+s*33
 oval(x,152,10,14,'#472538');oval(x-3,147,3.7,4,'white');oval(x+s*17,173,12,7,'#ff9793')
 oval(330+s*82,170,5,7,'#ffdf50')
 }
 path('M317 177Q330 183 343 177Q330 201 317 177','#a43e59')
 if(values[0])icon(values[0],pos[0][0],pos[0][1],104)
 if(values[2])icon(values[2],pos[2][0],pos[2][1],99)
 }else if(cake){for(let [,v,x,y,size] of pieces)icon(v,x,y,size)}else values.forEach((v,i)=>{if(v)icon(v,...pos[i])})
 }

 function point(e){
 let r=cv.getBoundingClientRect()
 return [(cv.width*(e.clientX-r.left)/r.width-dx)/scale,(cv.height*(e.clientY-r.top)/r.height-dy)/scale]
 }
 function update(){
 if(cake){
 values=['','',''];for(let [i,v,x,y,size] of pieces){values[i]=v;pos[i]=[x,y,size]}
 set('cakePieces',pieces);set('cakeStyle',style)
 }
 undo.disabled=!historyStack.length
 tray.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',cake?pieces.some(q=>q[1]===b.textContent):values[b.dataset.slot]===b.textContent))
 if(dress&&$('#styleChoice'))$('#styleChoice').textContent='옷장 30벌'
 save();draw()
 }
 function apply(i,v,x,y,free=false){
 if(cake)return place(i,v,x,y)
 if(dress)remember()
 let [ax,ay,size]=original[i]
 if(x==null||y==null){x=ax;y=ay}
 const clamp=(n,l,h)=>Math.max(l,Math.min(h,n))
 if(dress){
 if(!free&&Math.abs(x-330)<116){x=ax;y=ay}
 if(i===0){x=clamp(x,282,378);y=clamp(y,51,80)}
 if(i===1){x=clamp(x,314,346);y=clamp(y,267,286)}
 if(i===2){if(!free&&Math.abs(x-330)>112&&Math.abs(y-250)<72){x=x<330?224:436;y=250}
 if(Math.abs(x-330)<105&&y<248)y=248}
 }
 let pad=size*.5
 x=clamp(x,pad,660-pad);y=clamp(y,pad,450-pad)
 if(dress&&i===2)x=clamp(x,151,509)
 pos[i]=[x,y,size];values[i]=v;update();tone(505+i*100)
 }
 function begin(e,i,v,free,idx=-1){
 if(busy||drag||!e.isPrimary||e.button!==0)return
 let target=e.currentTarget
 target.setPointerCapture(e.pointerId)
 let [x,y]=point(e)
 let center=idx>=0?pieces[idx].slice(2):pos[i]
 drag={i,v,free,idx,target,pid:e.pointerId,x:e.clientX,y:e.clientY,ox:free?center[0]-x:0,oy:free?center[1]-y:0}
 }
 function inside(e){let r=cv.getBoundingClientRect();return e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom}
 function move(e){
 if(!drag||drag.pid!==e.pointerId)return
 let d=drag
 if(!d.ghost&&Math.hypot(d.x-e.clientX,d.y-e.clientY)<(e.pointerType==='touch'?14:6))return
 if(!d.ghost){let ghost=document.createElement('div');ghost.className='fitGhost';ghost.textContent=d.v;if(dress&&d.i===1){let thumb=document.createElement('canvas');thumb.width=260;thumb.height=205;thumb.style.width='128px';SiaStyle.gown(thumb.getContext('2d'),SiaStyle.looks.indexOf(d.v),130,82);ghost.replaceChildren(thumb)}document.body.append(ghost);d.ghost=ghost}
 d.ghost.style.left=e.clientX+'px';d.ghost.style.top=e.clientY+'px'
 stage.classList.toggle('over',inside(e))
 }
 function cancel(e){
 if(!drag||e&&drag.pid!==e.pointerId)return
 drag.ghost?.remove();stage.classList.remove('over');drag=null
 }
 function finish(e){
 if(!drag||drag.pid!==e.pointerId)return
 let d=drag;cancel()
 if(d.ghost&&!d.free&&!inside(e)&&d.target.getBoundingClientRect().left<=e.clientX&&d.target.getBoundingClientRect().right>=e.clientX&&d.target.getBoundingClientRect().top<=e.clientY&&d.target.getBoundingClientRect().bottom>=e.clientY){lastTap=performance.now()+380;apply(d.i,d.v);return}
 if(cake&&d.idx>=0){
 if(!d.ghost){remember();pieces.splice(d.idx,1);update();tone(370)}
 else if(inside(e)){let [x,y]=point(e);place(d.i,d.v,x+d.ox,y+d.oy,d.idx)}
 return
 }
 if(d.ghost){lastTap=performance.now()+380
 if(inside(e)){let [x,y]=point(e);apply(d.i,d.v,x+d.ox,y+d.oy,d.free)}}
 }
 function bind(b){
 b.addEventListener('pointermove',move);b.addEventListener('pointerup',finish)
 b.addEventListener('pointercancel',cancel);b.addEventListener('lostpointercapture',cancel)
 b.oncontextmenu=e=>e.preventDefault()
 }
 cv.onpointerdown=e=>{
 let [x,y]=point(e)
 if(cake){
 for(let j=pieces.length-1;j>=0;j--){
 let [i,v,px,py,size]=pieces[j]
 if(Math.abs(x-px)<size*.56&&Math.abs(y-py)<size*.56){begin(e,i,v,true,j);break}
 }
 return
 }
 for(let i of [2,0,1]){let [px,py,size]=pos[i];if(values[i]&&Math.abs(x-px)<size*.57&&Math.abs(y-py)<size*.57){begin(e,i,values[i],true);break}}
 };bind(cv)
 opts.forEach((items,i)=>{
 let line=row(tray,items,(j,b)=>{if(performance.now()>lastTap)apply(i,items[j])})
 for(let b of line.children){b.dataset.slot=i;b.setAttribute('aria-label',labels[i]+' '+b.textContent);b.onpointerdown=e=>{lastTap=0;begin(e,i,b.textContent,false)};bind(b)}
 let lab=document.createElement('label');lab.textContent=labels[i];line.prepend(lab)
 })
 const reset=tools.firstChild;reset.textContent='처음부터';reset.onclick=()=>{if(!busy){if(cake||dress)remember();if(dress)salon=[0,0];if(cake){pieces=[];style=[0,0]}values=['','',''];pos=original.map(v=>v.slice());update()}}
 const undo=button('되돌리기',()=>{if(historyStack.length){if(dress){[values,pos,salon]=historyStack.pop()}else {[pieces,style]=historyStack.pop()}update()}})
 if(cake||dress)tools.replaceChild(undo,tools.children[1])
 const a=document.createElement('a');a.download=names[id]+'.png';a.textContent='그림 저장';a.onclick=()=>a.href=cv.toDataURL('image/png')
 tools.className='tools';tools.append(a,button('완성!',()=>(cake?pieces.length>0:dress?(salon[2]||values[0])&&values[1]&&values[2]:values.every(Boolean))?(cake&&SiaBistro.ready(2,cv),win()):nope(cake?'장식을 하나 올려 보세요':'줄마다 하나씩 골라요'),'hot'))
 let fs=button('전체 화면',async()=>{
 try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}
 catch{nope('이 브라우저에서는 전체 화면을 열 수 없어요')}
 })
 function state(){fs.textContent=document.fullscreenElement?'화면 복귀':'전체 화면'}
 if(document.fullscreenEnabled){header.append(fs);fs.id='expand';state();document.addEventListener('fullscreenchange',state)}
 if(dress||cake){
 let choose=button(dress?'옷장 30벌':'모양 · 색',()=>dress?SiaStyle.closet(v=>apply(1,v),values[1]):SiaStyle.picker(style.slice(),v=>{remember();style=v;update()}),'gold')
 choose.id='styleChoice'
 choose.style.cssText='position:absolute;top:2%;right:2%;z-index:3;font-size:clamp(14px,2.3vmin,24px);padding:8px 13px;min-height:41px'
 stage.append(choose)
 if(dress){
 let bar=document.createElement('div');bar.style.cssText='position:absolute;top:2%;left:2%;display:grid;gap:9px'
 ;['머리 20종','신발 20종'].forEach((t,m)=>{
 let b=button(t,()=>SiaSalon.pick(m,salon[m],i=>{remember();salon[m]=i;if(!m)salon[2]=true;update();tone(730)}),'gold')
 b.id=m?'shoePick':'hairPick';b.style.cssText='font-size:clamp(13px,2.2vmin,22px);min-height:40px;padding:5px 9px';bar.append(b)
 });stage.append(bar)
 }
 }
 let ro=new ResizeObserver(refresh);ro.observe(stage);refresh();update()
 clean=()=>{cancel();ro.disconnect();document.removeEventListener('fullscreenchange',state)}
}

function market(){
 let pizza=id===10,pool=pizza?['🍍','🍅','🫑','🍄','🧀','🥓']:['🍎','🍌','🥕','🥛','🍇','🍞'],order=mix(pool).slice(0,3),bag=[],price=pick([3,4,5]),paid=0
 function draw(){let g=panel(pizza?'주문한 재료를 피자에 올려요':'목록에 있는 물건을 담아요',`<h2>${pizza?'주문':'목록'}　${order.join(' ')}</h2><div class="scene">${art(id,135)}<h2>${bag.join(' ')||'⬜ ⬜ ⬜'}</h2></div>`)
 row(g,pool,i=>{let v=pool[i];if(!order.includes(v)||bag.includes(v))return nope('아직 없는 재료를 찾아요');cheer();bag.push(v);tone();draw()})
 if(bag.length===3){g.lastChild.remove();g.append(button(pizza?'🔥 피자 굽기':'바코드 찍기',()=>{if(pizza)win('피자가 다 구워졌어요!');else scan()},'hot'))}}
 function scan(){let g=panel('하나씩 눌러 바코드를 찍어요');row(g,bag,(i,b)=>{b.disabled=true;tone(1050);if(++paid===3){paid=0;pay()}})}
 function pay(){let g=panel('동전을 내고 물건값을 계산해요',`<h2>물건값 ${price}원 · 낸 돈 ${paid}원</h2><div class="big">🪙</div>`)
 if(paid>=price){win('거스름돈 '+(paid-price)+'원이에요');return}
 row(g,['1원','2원','5원'],i=>{paid+=[1,2,5][i];tone();pay()})}draw()
}
function clinic(){
 let patients=mix(['🐶','🐱','🐰']),step=0
 function draw(){let g=panel(['체온을 재 주세요','다친 발에 밴드를 붙여요','물을 주세요'][step],`<div class="scene big"><span class="patient">${patients[0]}</span> ${['🌡️','🩹','💧'][step]}</div><p>돌본 동물 ${3-patients.length} / 3</p>`)
 row(g,mix(['🌡️','🩹','💧','🧸']),(i,b)=>{if(b.textContent!==['🌡️','🩹','💧'][step])return nope('그림과 같은 도구를 골라요');cheer();tone();if(++step===3){step=0;patients.shift()}patients.length?draw():win('모두 건강해졌어요!')})}draw()
}
const wingTones=[['#8b1433','#fb2147','#ff9d76'],['#12256e','#1559ef','#66edff'],['#501483','#9631ec','#f9aaff'],['#00563a','#00b865','#b3fc65']]
function skipper(n,key){
 let [rim,tint,shine]=wingTones[n]
 let wing=`<path d="M57 49C39 5 2 0 4 19Q4 43 27 51C2 69 26 107 48 80Q58 69 57 49" fill="url(#${key})" stroke="${rim}" stroke-width="4"/>
 <path d="M55 55Q14 53 11 19Q40 22 55 55M52 58Q50 81 28 83Q22 61 52 58" fill="${shine}" opacity=".64"/>
 <path d="M56 53Q31 43 20 27M55 54Q30 54 17 41M54 57L32 76" fill="none" stroke="${rim}" opacity=".45" stroke-width="2"/>
 <g fill="ivory"><circle cx="12" cy="17" r="4"/><circle cx="22" cy="19" r="3"/><circle cx="16" cy="30" r="2"/><circle cx="30" cy="73" r="5"/><circle cx="39" cy="78" r="2.5"/></g>`
 return `<svg viewBox="0 0 120 100" aria-hidden="true"><defs><radialGradient id="${key}" cx="60%" cy="60%" r="72%"><stop stop-color="${shine}"/><stop offset=".57" stop-color="${tint}"/><stop offset="1" stop-color="${rim}"/></radialGradient></defs>
 <g class="flap">${wing}<g transform="translate(120 0) scale(-1 1)">${wing}</g></g>
 <g fill="#382341"><path d="M58 41Q55 19 46 18M62 41Q65 19 74 18" stroke="#382341" stroke-width="2.4" fill="none"/>
 <circle cx="46" cy="18" r="3"/><circle cx="74" cy="18" r="3"/><ellipse cx="60" cy="59" rx="6" ry="20"/><circle cx="60" cy="40" r="10"/></g>
 <circle cx="56" cy="38" r="2" fill="white"/><circle cx="64" cy="38" r="2" fill="white"/></svg>`
}
function blossom(i){
 let col=['#fff8dc','#ff95b2','#ffcb40','#fff9da'][i%4]
 return `<svg viewBox="0 0 100 124" aria-hidden="true"><path d="M51 115Q49 84 52 47" stroke="#448424" stroke-width="6" fill="none"/>
 <path d="M50 108Q15 108 9 76Q44 75 50 108M52 100Q58 69 94 72Q84 97 52 100" fill="#67bf33" stroke="#307e29" stroke-width="3"/>
 ${seq(9).map(j=>`<ellipse cx="50" cy="24" rx="12" ry="23" transform="rotate(${j*40} 50 46)" fill="${col}" stroke="#ffaa5c" stroke-width="1.4"/>`).join('')}
 <circle cx="50" cy="46" r="18" fill="#ee9223"/><circle cx="50" cy="43" r="16" fill="#ffce22"/><ellipse cx="46" cy="36" rx="7" ry="4" fill="#fff39e"/></svg>`
}
function catchGame(){
 const forest=id===12,sea=id===7,sky=id===18,kind=forest?'forest':sea?'reef':sky?'clouds':'rescue'
 const words=['빨간','파란','보라','초록'],animals=['🐠','🐟','🐡','🦀','🐙','🐳'],labels=['열대어','물고기','복어','게','문어','고래']
 const pool=forest?seq(4):sea?animals:sky?seq(9).map(i=>i+1):['🔥','🐱','🔥','🐶','🔥','🐰','🔥','🏠','🏠']
 const items=mix(pool),goals=forest||sea?mix(pool):sky?pool:['🔥','🔥','🔥','🔥','🐱','🐶','🐰']
 let count=0,clock=0,frame,last=0,waiting=0,still=matchMedia('(prefers-reduced-motion: reduce)').matches,paused=still
 const name=v=>forest?words[v]+' 나비':sea?labels[animals.indexOf(v)]:sky?v+'번 풍선':({'🔥':'불','🐱':'고양이','🐶':'강아지','🐰':'토끼','🏠':'집'})[v]
 const prompt=v=>forest?name(v)+'를 잡아요':sea?'같은 바다 친구를 찾아요':sky?v+'번 풍선을 터뜨려요':v==='🔥'?'불을 모두 꺼요':name(v)+' 친구를 구해요'
 const g=panel(prompt(goals[0]),'<div class="field"></div>'),field=g.firstChild,tools=$('#play>.row')
 root.classList.add('wild',kind)
 const score=document.createElement('div');score.className='trail';g.prepend(score)
 let motion=button('',()=>{paused=!paused;motionLabel()})
 function motionLabel(){motion.textContent=paused?'▶ 움직이기':'Ⅱ 멈추기';root.classList.toggle('rest',paused)}
 motionLabel()
 if(kind!=='rescue')tools.prepend(motion)
 const guide=button('💡 힌트',hint);tools.append(guide)
 function add(cls,x,y,html){
 let d=document.createElement('div');d.className=cls;d.style.left=x+'%';d.style.top=y+'%';d.innerHTML=html;d.setAttribute('aria-hidden','true');field.append(d);return d
 }
 if(sea||forest)for(let i=0;i<22;i++){let b=add('mote',Math.random()*98,Math.random()*95,'');b.style.animationDelay=-Math.random()*9+'s'}
 if(sea)for(let i=0;i<12;i++)add('kelp',i*9,102,'🌿')
 if(sky)for(let i=0;i<5;i++)add('puff',10+i*18,10+(i*41)%80,'☁️').style.animationDelay=-i*3+'s'
 const stops=[[20,26],[47,19],[78,26],[84,53],[72,77],[48,71],[19,78],[13,48]]
 if(forest)stops.forEach(([x,y],i)=>add('bloom',x,y+6,blossom(i)).style.animationDelay=-i*.45+'s')
 const targets=items.map((v,i)=>{
 const b=button('',()=>select(v,b),'critter')
 b.setAttribute('aria-label',name(v));b.draggable=false
 if(forest)b.innerHTML=skipper(v,'wing'+i)
 else if(sky)b.innerHTML=`<span style="--rubber:${['#e83a68','#196ada','#993fd5','#139368','#f26925'][i%5]}">${v}</span>`
 else b.innerHTML='<span>'+v+'</span>'
 if(kind==='rescue'){b.classList.add(v==='🔥'?'flame':'cabin');if(v==='🏠'){b.disabled=true;b.tabIndex=-1}}
 b.style.setProperty('--delay',-i*.37+'s')
 field.append(b)
 b.onpointerdown=e=>{if(!busy){b.setPointerCapture(e.pointerId);b.classList.add('hold')}}
 b.onlostpointercapture=()=>b.classList.remove('hold')
 return b
 })
 function hint(){
 const b=targets.find((b,i)=>!b.disabled&&items[i]===goals[count])
 if(!b)return
 b.classList.add('guide');clearTimeout(b.timer);b.timer=setTimeout(()=>b.classList.remove('guide'),2200);waiting=clock
 }
 function status(){
 let v=goals[count],msg=prompt(v)
 if(count){spokenHint=msg;$('#say').textContent=msg;say(msg)}
 score.innerHTML=`<div class="sample">${forest?skipper(v,'ask'):'<span>'+v+'</span>'}</div><div class="beads">${goals.map((a,i)=>`<b class="${i<count?'done':''}">${i<count?'★':''}</b>`).join('')}</div><strong>${count} / ${goals.length}</strong>`
 waiting=clock
 }
 function select(v,b){
 if(b.disabled||busy)return
 if(v!==goals[count]){
 tone(245);hint();say(prompt(goals[count]))
 if(!paused)b.animate([{translate:'-5px'},{translate:'5px'},{translate:'0'}],{duration:220})
 return
 }
 b.disabled=true;b.classList.remove('guide');b.classList.add('caught')
 if(kind==='rescue')b.innerHTML=v==='🔥'?'💦':'❤️'
 if(sea)b.innerHTML='🫧'
 if(sky)b.innerHTML='💥'
 tone(540+count*55);count++
 if(count===goals.length){score.innerHTML='⭐ '+count+' / '+count;win();return}
 cheer();status()
 }
 function place(t){
 for(let i=0;i<targets.length;i++){
 let b=targets[i]
 if(b.disabled&&b.classList.contains('caught')||b.classList.contains('hold'))continue
 let x,y,a=0
 if(forest){
 let p=t/(hard?3.25:5.6)+2*i+.15*Math.sin(i*4),k=Math.floor(p)%8,f=p%1,u=Math.min(1,f/.62),s=u*u*(3-2*u),lift=Math.sin(s*Math.PI)
 let [X,Y]=stops[k],[xx,yy]=stops[(k+1)%8]
 x=X+(xx-X)*s+lift*3*Math.sin(t*2+i);y=Y+(yy-Y)*s-6.5*lift+Math.sin(t*3+i)*.75
 a=(xx-X)*lift*1.25+Math.sin(t*2+i)*6
 b.classList.toggle('land',u===1)
 }else if(sea){
 x=26+48*(i%2)+13*Math.sin(t*.52+i*2);y=18+32*Math.floor(i/2)+5*Math.sin(t*1.35+i)
 a=8*Math.sin(t*2+i)
 }else{
 x=18+(i%3)*32;y=17+Math.floor(i/3)*32
 if(sky){x+=4*Math.cos(t*.85+i);y+=6*Math.sin(t+i*3);a=6*Math.sin(t+i)}
 }
 b.style.left=x+'%';b.style.top=y+'%';b.style.transform='translate(-50%,-50%) rotate('+a+'deg)'
 }
 }
 function tick(now){
 if(busy)return
 frame=requestAnimationFrame(tick)
 if(now-last<32)return
 if(!paused&&!pop.open&&!document.hidden){
 clock+=Math.min(.065,(now-last)/1000);if(kind!=='rescue')place(clock)
 if(clock-waiting>10&&!hard)hint()
 }
 last=now
 }
 status();place(0);frame=requestAnimationFrame(tick)
 clean=()=>{cancelAnimationFrame(frame);targets.forEach(b=>clearTimeout(b.timer))}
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
 let g=panel('반짝반짝 작은 별을 연주해요','<h2 id="score"></h2>'),r=row(g,[...notes],i=>{tone([262,294,330,349,392,440,494][i],.55);if(notes[i]===song[idx]){SiaTales.trail(r.children[i],"♫");idx++;if(idx===song.length)win();else update()}})
 r.className='keys';function update(){$('#score').innerHTML='<small>다음 음</small> '+song[idx]+'　'+idx+' / 14';Array.from(r.children).forEach((b,i)=>{b.style.background=['#ff9ca6','#ffc27d','#ffe382','#9cea9a','#85dffb','#92b4fb','#ccaffd'][i];b.style.outline=notes[i]===song[idx]?'4px solid #342391':'';b.style.zIndex=notes[i]===song[idx]?1:0})}update()
}
function farm(){
 let plots=get('plots',[0,0,0]),icons=['🟫','🌱','🌿','🥕','🧺'],tool=0
 function draw(){let g=panel('도구를 고르고 밭을 눌러요','<p>씨앗 → 물 → 햇빛 → 수확</p>')
 grid(g,3,plots.map(v=>icons[v]),i=>{if(plots[i]===4)return;if(plots[i]!==tool)return nope(['씨앗을 심어요','물을 주세요','햇빛이 필요해요','수확해요'][plots[i]]);SiaTales.trail(g.querySelectorAll(".grid button")[i],['🌱','💦','☀️','🥕'][tool]);plots[i]++;set('plots',plots);tone();draw();if(plots.every(v=>v===4)){set('plots',[0,0,0]);win('당근 세 개를 수확했어요!')}})
 row(g,['🌰','💧','☀️','🧺'],i=>{tool=i;draw()}).children[tool].className='on'}draw()
}
function blocks(){
 let pool=['🟥','🟩','🟦','🟨'],a=seq(6).map(()=>pick(pool)),stack=[]
 function draw(){let g=panel('아래부터 똑같이 블록을 쌓아요','<small>왼쪽을 보고 오른쪽에 쌓아요</small><div style="font-size:31px;line-height:1.2;margin:15px">'+seq(6).reverse().map(i=>a[i]+'　　　'+(stack[i]||'⬜')).join('<br>')+'</div>');row(g,pool,i=>{if(pool[i]!==a[stack.length])return nope('아래부터 색깔을 봐요');cheer();stack.push(pool[i]);tone(320+stack.length*70);draw();if(stack.length===6)win()})}draw()
}
function potion(){
 let combos=mix([['🟠',0,1],['🟢',1,2],['🟣',0,2]]),colors=['🔴','🟡','🔵'],one=-1
 function draw(){let [target,x,y]=combos[0],g=panel('두 색을 섞어 물약을 만들어요',art(15,125)+`<h2>${colors[one]||'❔'} + ❔ = ${target}</h2>`)
 row(g,colors,i=>{tone();if(one===-1){one=i;draw();return}let ok=Math.min(i,one)===x&&Math.max(i,one)===y;one=-1;if(ok){cheer();combos.shift()}if(!combos.length)return win();draw();if(!ok)nope(colors[x]+' + '+colors[y]+' 섞어 볼까요?')})
 }draw()
}
const games=[()=>puzzle(),pairs,decorate,dino,decorate,market,clinic,catchGame,road,piano,market,decorate,catchGame,farm,blocks,potion,catchGame,maze,catchGame,()=>puzzle(true)]
const extraIcons=['🎢','🎠','🍦','🧸','🐹','🚀','🚂','🐾','🥁','🤖']
function ride(){
 let roller=id===26,g=panel(roller?'기차를 타고 별을 콕 눌러요':'말을 타고 하트를 콕 눌러요','<section id="ride"></section><p id="points"></p>')
 let n=serial,got=0,goal=hard?8:5,stop=false,rate=hard?1.25:.8,host=$('#ride')
 let prize=button(roller?'⭐':'💖',()=>{if(stop)return;cheer();tone(450+got*65);got++;score();if(got===goal){stop=true;prize.remove();win('한 바퀴 모험 성공!');return}move()},'prize')
 function score(){$('#points').textContent='모은 보물 '+got+' / '+goal}
 function move(){prize.style.left=pick([16,34,52,70,84])+'%';prize.style.top=pick([15,32,49,66,83])+'%'}
 score();host.append(prize);move()
 let controls=row(g,['천천히','빠르게','잠깐 멈춤'],(i,b)=>{if(got===goal)return
 if(i===2){stop=!stop;b.textContent=stop?'계속 타기':'잠깐 멈춤';prize.hidden=stop}
 else{rate=i?1.45:.65;controls.children[0].classList.toggle('on',!i);controls.children[1].classList.toggle('on',!!i)}},'')
 controls.children[+hard].className='on'
 import('./map.js?v=plaza1').then(m=>{if(n===serial)clean=m.mount(host,[],names,start,0,{roller,speed:()=>stop?0:rate})}).catch(err=>{console.error(err.stack);if(n===serial){host.insertAdjacentHTML('afterbegin','<div class="flatRide">'+extraIcons[id-26]+'</div>');controls.remove()}})
}
function ice(){
 let flavors=['🍓','🍋','🍫','🫐','🥝'],colors=['#ff90a5','#ffdf58','#976854','#aba2fc','#91d670'],order=mix(flavors).slice(0,hard?5:3),stack=[]
 function draw(){
 let g=panel('왼쪽부터 차례로 쌓아 주세요',`<div class="order">${order.map((v,i)=>i<stack.length?'✅':v).join(' ')}</div><div class="cone">${stack.slice().reverse().map(v=>'<span style="background:'+colors[flavors.indexOf(v)]+'">'+v+'</span>').join('')}<div></div></div>`)
 row(g,flavors,(i,b)=>{if(flavors[i]!==order[stack.length])return nope('다음 맛을 확인해요');cheer();stack.push(flavors[i]);tone(350+stack.length*85);draw();if(stack.length===order.length)win('아이스크림 완성!')})}draw()
}
function claw(){
 let toys=mix(['🧸','🐥','🐳','🐯','🐰','🐼']).slice(0,hard?6:4),order=mix(toys),pos=0
 function draw(){let g=panel('화살표로 옮기고 인형을 뽑아요',`<div class="order">찾을 인형　${order[0]}</div><div class="machine" style="--n:${toys.length}"><div class="grab">🧲</div>${toys.map(t=>'<span>'+t+'</span>').join('')}</div>`)
 let hand=g.querySelector('.grab'),update=()=>hand.style.left=((pos+.5)*100/toys.length)+'%';update()
 row(g,['◀','뽑기','▶'],i=>{if(i!==1){pos=(pos+(i?1:-1)+toys.length)%toys.length;update();tone(440);return}
 busy=true;hand.style.top='68%';later(()=>{busy=false;hand.style.top='0';if(toys[pos]!==order[0])return nope('인형 위에 자석을 맞춰요');toys[pos]='';order.shift();cheer();tone(820);if(order.length)draw();else win('인형을 모두 뽑았어요!')},460)})}draw()
}
function mole(){
 let score=0,goal=hard?10:6,g=panel('고개를 내민 햄스터를 눌러요','<h3></h3>'),target=-1,tick=0
 let r=grid(g,3,seq(9).map(()=>''),i=>{if(i!==target)return nope('햄스터를 찾아요');cheer();tone(600+score*40);if(++score===goal){tick++;r.children[i].textContent='🌟';win()}else show()})
 r.classList.add('burrows')
 function show(){let key=++tick;target=pick(seq(9).filter(i=>i!==target));[...r.children].forEach((b,i)=>b.textContent=i===target?'🐹':pick(['🕳️','🥕','🕳️']));r.children[target].innerHTML='<span class="hamster" style="display:inline-block">🐹</span>';g.firstChild.textContent=score+' / '+goal
 later(()=>{if(key===tick&&!busy)show()},hard?1250:2700)}show()
}
function space(){
 let lane=1,score=0,goal=hard?9:5,g=panel('별이 있는 길로 로켓을 옮겨요','<h3></h3><div class="space"></div>'),sky=g.lastChild,target=0
 let lanes=seq(3).map(i=>button('',()=>{lane=i;move()}));sky.append(...lanes)
 function move(){lanes.forEach((b,i)=>{b.classList.toggle('active',i===lane);b.innerHTML='<span>'+(i===target?'⭐':'🪐')+'</span><strong>'+(lane===i?'🚀':'')+'</strong>'})}
 function next(){target=pick(seq(3).filter(t=>t!==lane));g.firstChild.textContent='별 '+score+' / '+goal;move()}
 row(g,['◀','발사','▶'],i=>{if(i!==1){lane=Math.min(2,Math.max(0,lane+(i?1:-1)));move();return}
 if(lane!==target)return nope('별 아래로 옮겨요');busy=true;lanes[lane].lastChild.style.bottom='68%';cheer();tone(820)
 later(()=>{busy=false;if(++score===goal)win();else next()},460)})
 next()
}
function pattern(){
 let step=0
 function draw(){
 let pool=mix(['🍊','🍏','🍇','🍒','🍉']),[a,b,c]=pool,unit=(hard?[[a,b,c],[a,b,a,c],[a,a,b,c]]:[[a,b],[a,a,b],[a,b,c]])[step],train=unit.concat(unit),ans=train.pop()
 let g=panel('다음 칸에 탈 과일을 찾아요',`<p>${step+1} / 3</p><div class="train">🚂<br>${train.map(t=>'<span>'+t+'</span>').join('')}<span>？</span></div>`)
 row(g,mix(pool.slice(0,hard?5:3)),(i,b)=>{if(b.textContent!==ans)return nope('앞에서부터 다시 살펴봐요');cheer();tone(720);if(++step===3)win();else draw()})}draw()
}
function shadowGame(){
 let bag=mix([3,4,6,7,8,11,12,16,20,21,22]),step=0
 function draw(){let ans=bag[step],choices=mix([ans,...mix(bag.filter(v=>v!==ans)).slice(0,hard?5:2)])
 let g=panel('그림자의 주인을 찾아요',`<p>${step+1} / 5</p><div class="shadow">${art(ans,165)}</div>`)
 grid(g,3,choices.map(t=>art(t)),i=>{if(choices[i]!==ans)return nope('모양을 다시 봐요');cheer();tone(660);if(++step===5)win();else draw()})}draw()
}
function drums(){
 let track=[],idx=0,icons=['🥁','🔔','🎹','🎸'],tones=[230,660,440,330],g=panel('빛나는 순서대로 따라 쳐요','<h3></h3>')
 let pads=grid(g,2,icons,(i,b)=>{if(playing)return;flash(i);if(i!==track[idx]){idx=0;nope('다시 들어 봐요');play();return}
 if(++idx===track.length){if(track.length===(hard?6:4))win();else round()}})
 let playing=false
 function flash(i){let b=pads.children[i];SiaTales.trail(b,"♪");tone(tones[i],.34);b.classList.add('lit');later(()=>b.classList.remove('lit'),310)}
 function play(){playing=true;idx=0;g.firstChild.textContent='잘 들어요 · '+track.length+'번';track.forEach((i,k)=>later(()=>flash(i),550+k*620));later(()=>{playing=false;g.firstChild.textContent='이제 내 차례!'},track.length*620+450)}
 function round(){track.push(pick(seq(hard?4:3)));play()}
 g.append(button('다시 듣기',()=>{if(!playing)play()}));round()
}
function robot(){
 let size=hard?5:4,p=0,path=[],goal=size*size-1,walls=hard?[1,6,8,13,15,16,18,21]:[2,4,9,11],symbols=['↑','→','↓','←'],shifts=[-size,1,size,-1]
 function draw(){let g=panel('방향을 골라 로봇을 집까지 보내요')
 let board=grid(g,size,seq(goal+1).map(i=>p===i?'🤖':i===goal?'🏠':walls.includes(i)?'🪨':'·'),i=>{let d=shifts.indexOf(i-p);if(d>=0){path=[d];run()}})
 board.classList.add('bot')
 let queue=document.createElement('p');queue.textContent=path.map(i=>symbols[i]).join(' ')||(hard?'화살표를 고르고 출발을 눌러요':'화살표를 누르면 바로 움직여요');g.append(queue)
 row(g,symbols,i=>{if(!hard){path=[i];run();return}if(path.length<12)path.push(i);draw()});if(hard)row(g,['지우기','출발'],i=>{if(!i){path.pop();draw()}else if(path.length)run();else nope('화살표를 먼저 눌러요')},'').lastChild.className='hot'
 function run(){busy=true;let next=p+shifts[path.shift()];if(next<0||next>goal||walls.includes(next)||Math.abs(next%size-p%size)>1){busy=false;path=[];draw();nope('다른 길로 가 봐요');return}
 p=next;tone(520);draw();if(p===goal){busy=false;win()}else if(path.length)later(run,330);else busy=false}}
 draw()
}
games.push(...Array(6).fill(null),ride,ride,ice,claw,mole,space,pattern,shadowGame,drums,robot)
const familyMode=false
const localPics=[]
function familyFrames(){return localPics}
function albumPic(j){
 let url=familyFrames()[j]
 return url?'<img draggable="false" alt="사진 '+(j+1)+'" src="'+url+'">':art(j,105)
}
function praise(){
 if(!sound||!get('praiseOn',true))return
 if(familyMode){if(!quiet&&narrator.paused)speakClip('right')}
 else if(window.speechSynthesis&&!speechSynthesis.speaking){
 let u=new SpeechSynthesisUtterance(pick(['정말 잘했어요!','멋져요!','참 잘했어요!']))
 u.lang='ko-KR';u.rate=.94;speechSynthesis.speak(u)
 }
}
function photoOptions(wrap){
 let size=get('familySize',1)
 wrap.insertAdjacentHTML('beforeend','<p>응원 사진 크기</p>')
 let sizes=row(wrap,['작게','보통','크게'],(i,b)=>{
 set('familySize',i);for(let t of sizes.children)t.classList.toggle('on',b===t)
 if(familyMode)photoMoment(null,false,photoPrev<0?10:photoPrev);else webPhoto(true)
 },'')
 sizes.children[size].className='on'
 let a=button('',()=>{let on=!get('praiseOn',true);set('praiseOn',on);label();if(on)praise()})
 function label(){a.textContent=get('praiseOn',true)?'🔊 중간 칭찬 켜짐':'중간 칭찬 꺼짐'}
 label();wrap.append(a)
}
let webIndex=0,webUntil=0
function webPhoto(preview=false){
 if(!localPics.length||!get('memoryFX',true)||!preview&&performance.now()<webUntil)return
 document.querySelector('.webSnap')?.remove()
 let f=document.createElement('div');f.className='webSnap sz'+get('familySize',1)
 f.innerHTML=albumPic(webIndex++%localPics.length)
 let ms=get('memorySeconds',8)*1000
 if(f.showPopover){f.setAttribute('popover','manual');document.body.append(f);f.showPopover()}else document.body.append(f)
 webUntil=performance.now()+ms+500
 setTimeout(()=>f.remove(),ms)
}
function webSettings(){
 const wrap=document.createElement('div');pop.append(wrap)
 const on=get('memoryFX',true)
 wrap.append(button(on?'응원 사진 켜짐':'응원 사진 꺼짐',()=>{set('memoryFX',!on);document.querySelector('.webSnap')?.remove();settings()}))
 if(on){
 wrap.insertAdjacentHTML('beforeend','<p>응원 사진 표시 시간</p><small>사진은 가족 앨범에서 골라 주세요.</small>')
 const times=[3,5,8,12],r=row(wrap,times.map(t=>t+'초'),(i,b)=>{set('memorySeconds',times[i]);for(let t of r.children)t.classList.toggle('on',t===b);webPhoto(true)},'')
 r.children[times.indexOf(get('memorySeconds',8))].className='on'
 }
 photoOptions(wrap)
}
function familyAlbum(){
 id=-1;root.className='familyAlbum'
 root.innerHTML='<header><button id="albumExit">‹ 동산</button><h1>우리 가족 앨범</h1><button id="pairPlay">짝 맞추기</button></header><section id="photos"></section>'
 const host=$('#photos')
 let timer,playing=false,pos=0,turn=0,wait
 const stop=()=>{playing=false;clearInterval(timer);clearTimeout(wait);turn++}
 clean=()=>{stop();window.removeEventListener('keydown',keyboard);document.removeEventListener('visibilitychange',visibility)}
 $('#albumExit').onclick=()=>{list=false;location.hash=''}
 $('#pairPlay').onclick=()=>location.hash='photo3'
 function keyboard(e){if(pop.open||!$('#largePhoto'))return
 if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1);if(e.key==='Escape')gallery()}
 function visibility(){if(document.hidden&&playing)toggle()}
 window.addEventListener('keydown',keyboard);document.addEventListener('visibilitychange',visibility)
 function gallery(){
 stop();$('#pairPlay').textContent='짝 맞추기';$('#pairPlay').onclick=()=>location.hash='photo3'
 let n=familyFrames().length
 host.innerHTML='<div class="albumIntro"><strong>'+(n?'사진 '+n+'장':'가족사진을 골라 보세요')+'</strong><div class="albumTools"></div></div><div class="photoTiles"></div>'
 const bar=$('.albumTools'),tiles=$('.photoTiles')
 if(n)bar.append(button('▶ 이어 보기',()=>{view(0);toggle()},'hot'))
 if(!familyMode){
 const input=document.createElement('input');input.type='file';input.multiple=true;input.accept='image/jpeg,image/png,image/webp';input.hidden=true
 input.onchange=async()=>{
 const token=++turn,files=[...input.files].slice(0,40-localPics.length)
 for(let file of files){
 if(!['image/jpeg','image/png','image/webp'].includes(file.type))continue
 let img=new Image(),url=URL.createObjectURL(file);img.src=url
 try{await img.decode();if(token!==turn){URL.revokeObjectURL(url);return}localPics.push(url)}catch{URL.revokeObjectURL(url)}
 }
 if(token===turn)gallery()
 }
 bar.append(input)
 if(n<40)bar.append(button('＋ 사진 선택',()=>input.click()))
 if(n)bar.append(button('앨범 비우기',()=>{localPics.splice(0).forEach(url=>URL.revokeObjectURL(url));gallery()}))
 tiles.insertAdjacentHTML('beforebegin','<p>이 탭에서만 볼 수 있어요. 새로고침하면 선택한 사진이 사라져요.</p>')
 }
 for(let j=0;j<(n||12);j++){
 let tile=button(albumPic(j),()=>view(j));tile.setAttribute('aria-label',(n?'사진 ':'그림 ')+(j+1));tiles.append(tile)}
 host.scrollTop=0
 }
 function step(d){let n=familyFrames().length||12;pos=(pos+d+n)%n
 $('#largePhoto').innerHTML=albumPic(pos);$('#photoNumber').textContent=(pos+1)+' / '+n
 }
 function toggle(){playing=!playing;clearInterval(timer)
 if(playing)timer=setInterval(()=>step(1),get('memorySeconds',8)*1000)
 $('#autoSlide').textContent=playing?'Ⅱ 멈춤':'▶ 재생'}
 function view(j){
 stop();pos=j
 host.innerHTML='<div class="viewPhotos"><div id="largePhoto"></div><div class="albumTools"><button id="toGrid">목록</button><button id="prevPic" aria-label="이전 사진">◀</button><b id="photoNumber"></b><button id="nextPic" aria-label="다음 사진">▶</button><button class="hot" id="autoSlide">▶ 재생</button></div></div>'
 step(0);$('#toGrid').onclick=gallery;$('#prevPic').onclick=()=>step(-1);$('#nextPic').onclick=()=>step(1);$('#autoSlide').onclick=toggle
 let x
 $('#largePhoto').onpointerdown=e=>{x=e.clientX;e.currentTarget.setPointerCapture(e.pointerId)}
 $('#largePhoto').onpointerup=e=>{if(Math.abs(e.clientX-x)>35)step(e.clientX<x?1:-1)}
 }
 function cards(){
 stop();const token=turn
 $('#pairPlay').textContent='앨범 보기';$('#pairPlay').onclick=gallery
 let n=familyFrames().length,goal=n<2?(hard?6:3):Math.min(n,hard?6:3)
 let group=mix(seq(n<2?12:n)).slice(0,goal),deck=mix([...group,...group])
 let first=null,total=0,locked=false
 host.innerHTML='<div class="pairHead"><strong>같은 그림을 찾아요</strong><b id="pairScore">0 / '+goal+'</b><button id="deal">다시 섞기</button></div><div class="pairTable"></div>'
 $('#deal').onclick=cards
 const table=$('.pairTable');table.style.setProperty('--rows',Math.ceil(deck.length/3))
 deck.forEach(j=>{
 const tile=button('✦',()=>{
 if(locked||first===tile||tile.disabled)return
 tile.innerHTML=n<2?art(j,120):albumPic(j);tile.classList.add('open');tone(550)
 if(!first){first=tile;return}
 let other=first;first=null
 if(other.dataset.key===String(j)){
 other.disabled=tile.disabled=true;total++;$('#pairScore').textContent=total+' / '+goal
 tone(830);praise();SiaTales.spark()
 if(total===goal){bonusGift();$('.pairHead strong').innerHTML='🎉 '+prize();$('#deal').textContent='한 번 더';if(n<2||n>3)offerChallenge(cards,$('.pairHead'));tone(1040)}
 }else{locked=true;wait=setTimeout(()=>{if(token!==turn)return;for(let t of [tile,other]){t.innerHTML='✦';t.classList.remove('open')}locked=false},950)}
 })
 tile.dataset.key=j;tile.setAttribute('aria-label','카드 '+(table.childElementCount+1));table.append(tile)
 })
 }
 gallery()
}

const treasures=['🐣','🧸','🦄','🐳','🦋','🎠','🍀','🚂','🌈','💎','🪄','👑','🐼','🎀','🦕','🛸','🐬','🌻','🏰','🪐','🎨','🐈','🦚','🏆']
function bonusGift(){let w=wallet();w.stars+=3;w.extraWins=(w.extraWins||0)+1;set("wallet",w);}
function earned(){return (wallet().extraWins||0)+Object.values(wallet().won).reduce((a,b)=>a+Number(b),0)}
function prize(){let n=earned();return '<button class="prize" onclick="presentBox(this)">🎁 선물 열기</button><span hidden>'+treasures[(n-1)%24]+'　'+n+'번째 선물!</span>'}
function presentBox(b){b.hidden=true;b.nextElementSibling.hidden=false;tone(990);SiaTales.spark()}
function collection(){
 let n=earned()
 popup('<h2>🎁 내 선물함</h2><p>모은 선물 '+n+'개 · '+Math.min(n,24)+' / 24종</p><div class="loot">'+treasures.map((s,i)=>'<div>'+ (i<n?s+'<small>×'+Math.ceil((n-i)/24)+'</small>':'🔒')+'</div>').join('')+'</div><p>놀이에 성공하면 하나씩 받아요!</p>')
 pop.append(button('닫기',()=>pop.close(),'hot'))
}
let lightOverride=null
function parkExtras(){
 const h=new Date().getHours(),night=lightOverride??(h>=18||h<6)
 root.classList.toggle('moonPark',night&&!list)
 let r=document.createElement('div');r.className='parkExtras'
 r.append(button('🦁 동물원',()=>location.hash='zoo'),button('🐳 아쿠아리움',()=>location.hash='sea'),button('💦 워터파크',()=>location.hash='pool'),button('🎁 선물함',collection))
 if(!list)r.append(button(night?'☀️ 낮으로':'🎆 불꽃놀이',()=>{lightOverride=!night;render()}))
 if(list)$('#all').prepend(r);else $('#sky').append(r)
 if(night&&!list)$('#tip').textContent='별빛 축제 · 손으로 돌려 보세요'
}
function habitat(sea){
 id=-1;list=false;root.className='habitat '+(sea?'ocean':'grove')
 const data=sea?[['🐬','돌고래'],['🐠','열대어'],['🐙','문어'],['🐢','거북이'],['🐳','고래'],['🦀','게']]:[['🐰','토끼','🥕','당근'],['🐼','판다','🎋','대나무'],['🐵','원숭이','🍌','바나나'],['🐿️','다람쥐','🌰','밤'],['🐨','코알라','🌿','나뭇잎'],['🦁','사자','🍖','고기']]
 const count=hard?6:3,order=mix(data).slice(0,count)
 let score=0,locked=false
 root.innerHTML='<header><button onclick="home()">‹ 동산</button><h1>'+(sea?'산호초 아쿠아리움':'숲속 동물원')+'</h1><button onclick="collection()">🎁 선물함</button></header><div class="mission" aria-live="polite"></div><section class="biome"></section><div class="feed"></div>'
 const board=$('.biome'),feed=$('.feed'),msg=$('.mission')
 const scenery=document.createElement('div');scenery.className='wildDecor';scenery.setAttribute('aria-hidden','true')
 scenery.innerHTML=seq(28).map(i=>'<span style="left:'+((i*43)%99)+'%;bottom:'+(sea?i%6:(i*7)%33)+'%;font-size:'+(sea?5+i%6:3+i%4)+'vmin;animation-delay:-'+i*.9+'s">'+(sea?['🌿','🪸','🐚','🫧','🫧','🫧'][i%6]:['🌷','🌱','🌼','🌿'][i%4])+'</span>').join('')
 root.append(scenery)
 function hint(){let [pic,name,food,label]=order[score];msg.innerHTML=(sea?pic+' '+name+' 찾아요':name+'에게 '+food+' '+label+' 줘요')+' <b>'+score+' / '+count+'</b>'}
 function hit(item,b){
 if(locked)return
 if(item!==order[score]){
 tone(230);b.animate([{translate:'-6px'},{translate:'6px'},{translate:'0'}],240);return}
 locked=true;score++;tone(650+score*60);SiaTales.spark()
 if(sea)b.style.visibility='hidden'
 else $('.friend').textContent='💖'
 msg.textContent=item[1]+(sea?' 발견!':' 냠냠!')+'　'+score+' / '+count
 later(()=>{
 if(score<count){locked=false;draw();return}
 bonusGift();cheer(true);say('참 잘했어요!')
 popup('<h2>'+ (sea?'바다 탐험 성공!':'동물 친구들이 배불러요!')+'</h2>'+prize()+'<p>⭐ +3</p>')
 offerChallenge();row(pop,['동산으로','한 번 더'],i=>{pop.close();i?render():home()},'');pop.oncancel=()=>home()
 },720)
 }
 function draw(){
 hint()
 if(sea){
 if(score)return
 mix(order).forEach((item,i)=>{
 let b=button("<span>"+item[0]+"</span>",b=>hit(item,b));b.setAttribute('aria-label',item[1]);b.firstChild.style.animationDelay=-i*1.3+'s'
 board.append(b)})
 }else{
 let item=order[score]
 board.innerHTML='<div class="friend">'+item[0]+'</div>'
 feed.replaceChildren()
 mix([item,...mix(data.filter(x=>x!==item)).slice(0,hard?4:2)]).forEach(x=>{
 let b=button(x[2]+'<small>'+x[3]+'</small>',b=>hit(x,b));feed.append(b)
 let drag
 b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);drag=e}
 b.onpointermove=e=>{if(drag)b.style.translate=(e.clientX-drag.clientX)+'px '+(e.clientY-drag.clientY)+'px'}
 b.onpointercancel=()=>{drag=null;b.style.translate=''}
 b.onpointerup=e=>{
 if(!drag)return
 const moved=Math.hypot(e.clientX-drag.clientX,e.clientY-drag.clientY)>10
 b.onpointercancel()
 if(moved){
 b.onclick=ev=>{if(!ev.detail)hit(x,b)}
 setTimeout(()=>b.onclick=()=>hit(x,b),400)
 const box=$('.friend').getBoundingClientRect()
 if(e.clientX>=box.left&&e.clientX<=box.right&&e.clientY>=box.top&&e.clientY<=box.bottom)hit(x,b)
 }}
 })
 }}
 draw()
}

async function explore(kind){
 const sea=kind==='sea',pool=kind==='pool',ticket=serial
 id=-1;list=false;root.className='walkPark'
 const title=pool?'파도 워터파크':sea?'산호빛 수족관':'초록숲 동물원'
 const labels=pool?['딸기','레몬','포도','민트','오렌지','하늘']:sea?['흰동가리','문어','바다거북','고래','가오리','복어']:['사자','토끼','판다','코끼리','기린','곰']
 root.innerHTML=`<header><button onclick="home()">‹ 동산</button><h1>${title}</h1><button onclick="collection()">🎁 선물함</button></header><div id="walkView"><div id="walkInfo" aria-live="polite">준비 중…</div><div id="walkPad"><button aria-label="왼쪽">◀</button><button aria-label="앞으로">▲</button><button aria-label="뒤로">▼</button><button aria-label="오른쪽">▶</button></div><div id="walkActions"><button id="follow">다음 친구</button><button id="jumpIn" class="hot">${pool?'🛝 미끄럼틀':sea?'바다 친구 찾기':'먹이 주기'}</button></div></div>`
 const host=$('#walkView'),info=$('#walkInfo'),jump=$('#jumpIn'),follow=$('#follow')
 if(!pool)jump.onclick=()=>location.hash=sea?'sea-play':'zoo-play'
 let T,gl
 try{T=await import('./assets/three.js');if(ticket!==serial)return
 gl=new T.WebGLRenderer({antialias:true,alpha:false})}catch(e){if(ticket===serial){info.textContent='3D 화면을 열 수 없어요';follow.textContent='다시 시도';follow.onclick=render;if(pool)jump.hidden=true}return}
 const canvas=gl.domElement;host.prepend(canvas);gl.setPixelRatio(Math.min(1.65,devicePixelRatio))
 const scene=new T.Scene(),cam=new T.OrthographicCamera(-8,8,8,-8,.1,100),V=T.Vector3
 scene.background=new T.Color(pool?0x65dee9:sea?0x0677a3:0x8bdb7c)
 scene.add(new T.HemisphereLight(0xfffaff,sea?0x6adbff:0xffdbb6,1.85))
 const sun=new T.DirectionalLight(0xfff7e3,2.15);sun.position.set(-6,11,6);scene.add(sun)
 const geo={o:new T.SphereGeometry(1,16,12),c:new T.CylinderGeometry(1,1,1,20),b:new T.BoxGeometry(),k:new T.ConeGeometry(1,1,16),r:new T.TorusGeometry(1,.2,12,36)},mats=new Map()
 const group=(parent,x=0,y=0,z=0)=>{let g=new T.Group();parent.add(g);g.position.set(x,y,z);return g}
 function shape(p,k,c,x,y,z,a,b=a,d=a){
 if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.62}))
 let obj=new T.Mesh(geo[k],mats.get(c));obj.position.set(x,y,z);obj.scale.set(a,b,d);p.add(obj);return obj}
 const ball=(p,...a)=>shape(p,'o',...a),box=(p,...a)=>shape(p,'b',...a),ring=(p,c,x,y,z,r)=>{let a=shape(p,'r',c,x,y,z,r);a.rotation.x=Math.PI/2;return a}
 const white=0xfff8e9,ink=0x30263e,pink=0xff5787,gold=0xffc239,wood=0x9a5b37,teal=0x12b998
 const both=fn=>[-1,1].forEach(fn),land=group(scene),targets=[],bubbles=[],palette=[pink,gold,0x9650fa,teal,0xff7429,0x368bff]
 const width=pool?5.15:2.45
 box(land,pool?0x20bedf:sea?0x237f9a:0xffda91,0,-.23,0,width*2+.6,.42,52)
 both(s=>{
 const edge=width+.34
 box(land,pool?white:sea?0x70faff:wood,s*edge,.06,0,.16,.18,52)
 if(!pool)box(land,sea?0x77ddfb:wood,s*edge,.57,0,.1,.12,52)
 for(let z=-22;z<=22;z+=2){
 if(!pool)shape(land,'c',sea?0xa4efff:wood,s*edge,.34,z,.095,.78,.095)
 if(pool){box(land,0x88f4ff,s*2.65,.009,z,.09,.02,1.5);box(land,0xffe4ab,s*8,-.1,z,5,.25,2)}
 if(sea){
 for(let j=-1;j<2;j++)ball(land,[pink,0xff9944,0x8949c8][(z+22)%3],s*6.2+j*.28,.32,z,.15,.5+(j+1)*.3,.18).rotation.z=-j*.38
 const bubble=ball(scene,0x8deaff,s*(3.2+Math.random()*2),1,z,.06+Math.random()*.07);bubbles.push(bubble)
 }else if(z%4===0){
 let x=s*(pool?7.3:6.8)
 shape(land,'c',wood,x,1.1,z,.23,2.2,.23)
 if(pool){shape(land,'k',z%8?pink:gold,x,2.4,z,1.65,.84,1.65);ring(land,white,x,2.05,z,1.3)}
 else{ball(land,0x299c62,x,2.5,z,1.3,1.55,1.28);ball(land,0x67c853,x+s*.63,3.1,z+.25,1)}
 }
 if(!pool)ball(land,sea?0x226297:0x51b245,s*5,-.15,z,2.2,.38,1.7)
 if(!sea&&!pool)for(let j=0;j<3;j++)ball(land,[pink,white,gold][j],s*(3.2+j*.35),.29,z+j*.2,.135)
 }})
 for(let z=-20;z<=20;z+=2)if(!pool)box(land,sea?0x4cd6df:0xf5c37f,0,.005,z,5.5,.01,.05)
 if(sea)for(let z=-16;z<=16;z+=8){let arc=shape(land,'r',0x49bce9,0,0,z,3.5);arc.geometry=new T.TorusGeometry(1,.025,8,32,Math.PI)}
 function eyes(p,y,z,x=.29,r=.105){both(s=>{ball(p,ink,s*x,y,z,r,r*1.25,r);ball(p,0x865339,s*x,y-.036,z+.051,r*.8,r*.82,r*.6);ball(p,ink,s*x,y,z+.08,r*.72);ball(p,white,s*x-.023,y+r*.48,z+.154,r*.36);ball(p,white,s*x+.023,y-r*.42,z+.15,r*.17)})}
 function animal(p,i){
 const c=[0xffbd3e,white,white,0x8ab3da,0xffcb49,0xbe7853][i],head=group(p,0,i===4?1.92:1.1,.18)
 ball(p,c,0,.68,-.25,.68,.59,.77)
 both(s=>{ball(p,i===2?ink:c,s*.42,.34,.13,.24,.31,.34)
 ball(head,i===2?ink:c,s*.53,i===1?.83:.51,i===3?-.18:0,i===3?.56:.24,i===1?.67:i===3?.64:.26,.21)
 if(i===1)ball(head,0xffafc2,s*.53,.87,.14,.13,.46,.11)
 if(i===2)ball(head,ink,s*.3,.09,.58,.235,.26,.14)
 if(i===4){ball(head,wood,s*.29,.76,0,.09,.24,.09);ball(head,wood,s*.29,.98,0,.13);ball(p,wood,s*.32,1.38,.27,.13)}
 })
 if(i===0)for(let j=0;j<10;j++)ball(head,0xd76529,.71*Math.sin(j*.628),.71*Math.cos(j*.628),-.12,.35)
 if(i===4)ball(p,c,0,1.33,0,.39,.76,.42)
 both(s=>{ball(head,0xff9387,s*.43,-.124,.593,.108,.05,.039)
 ball(p,c,s*.4,.38,-.65,.26,.36,.25)
 if(i===4||i===0)for(let a=0;a<3;a++)ball(head,wood,s*(.46+a*.07),.37-a*.084,.443,.035)
 if(i===1||i===5)ball(head,0xffb3b3,s*.53,.54,.191,.131,.12,.073)})
 ball(p,i%2?0xf86693:0x429ee1,0,.665,.32,.5,.095,.27);ball(p,gold,0,.561,.61,.093)
 ball(head,c,0,0,0,.8,.73,.7);eyes(head,.09,i===2?.72:.65)
 if(i===3){for(let j=0;j<6;j++)ball(head,c,0,-.14-j*.12,.71+j*j*.013,.17)}
 else{ball(head,i===4?0xffda9d:0xffe6cc,0,-.22,.64,.36,.23,.19);ball(head,i===1?pink:ink,0,-.13,.82,.105,.076,.065)}
 }
 function swimmer(p,i){
 let c=[0xff742f,0xff598b,0x43ca84,0x568aff,0x808adc,gold][i]
 if(i===1){ball(p,c,0,.1,0,.74,.8,.74);for(let j=0;j<8;j++)ball(p,c,.65*Math.sin(j*.785),-.46,.65*Math.cos(j*.785),.19,.19,.34).rotation.y=j*.785;eyes(p,.12,.7);return}
 if(i===2){ball(p,0x148563,0,0,0,.79,.52,.89);ball(p,c,0,.04,.88,.43);eyes(p,.1,1.24,.19,.07);both(s=>{for(let z of [-.5,.42])ball(p,c,s*.77,-.12,z,.48,.12,.24)});return}
 if(i===3||i===0){for(let j=-1;j<2;j++)ball(p,0xc3f8ff,j*.19,.61,-.18,.063);ball(p,c,0,.62,-.31,.098,.31,.22).rotation.x=-.54}
 let tall=i===4?.24:.66
 ball(p,c,0,0,0,i===4?1.34:.75,tall,1)
 if(i===0)for(let z of [-.42,.24])ball(p,white,0,0,z,.77*Math.sqrt(1-z*z),.68*Math.sqrt(1-z*z),.13)
 if(i===5)for(let j=0;j<12;j++)ball(p,0xe18c28,.75*Math.sin(j*.524),.66*Math.cos(j*.524),0,.092)
 both(s=>{ball(p,c,s*.29,0,-1,.24,.13,.48).rotation.y=-s*.88;ball(p,c,s*.72,-.09,0,.35,.08,.24)})
 ball(p,white,0,-tall*.49,.24,.6,tall*.59,.72);eyes(p,.065,.9,.31,.09)
 }
 for(let i=0;i<6;i++){
 let side=i%2?1:-1,z=pool?9-i*3.6:8-Math.floor(i/2)*7,x=side*(pool?2.04:4.18),p=group(scene,x,0,z)
 if(pool){ring(p,palette[i],0,0,0,.6);ball(p,gold,0,.12,0,.23)}
 else if(sea)swimmer(p,i);else animal(p,i)
 p.rotation.y=-side*.63
 targets.push({p,x,z,seen:false,side})
 }
 const avatar=group(scene),doll=group(avatar),legs=[]
 const stroll=siaDoll(doll,group,ball,pink)
 avatar.scale.setScalar(.93)
  if(pool){ring(doll,0xff728b,0,.68,0,.59);doll.position.y=-.48}
 const startPos=pool?12:11
 avatar.position.z=startPos
 const slides=[]
 const shadow=ball(scene,pool?0x1ca8cb:sea?0x1b657d:0xe2a467,0,.023,0,.49,.016,.37)
 if(pool){
 box(land,0x20bedf,0,-.23,-36,11,.42,20)
 box(land,teal,0,4.7,-17.3,10,.4,2.4)
 for(let j=-4;j<=4;j+=2){
 shape(land,'c',white,j,2.5,-18,.12,5,.12)
 shape(land,'c',white,j,5.8,-18,.055,2.1,.055)
 box(land,palette[(j+4)/2],j+.37,6.45,-18,.74,.54,.09)
 }
 for(let j=0;j<130;j++){
 let x=Math.sin(j*4.94)*4.85,z=(j*13.31)%38-21
 ball(land,0x63daed,x,.023,z,.09+j%4*.053,.012,.039)
 }
 for(let j=0;j<24;j++){
 let x=(j%2?1:-1)*6.8,z=-20-Math.floor(j/2)*1.8
 ball(land,j%3?teal:0x61cf70,x,.2,z,1.6,1.35,1.5)
 }
 }
 if(pool)for(let s of [-1,1]){
 let path=new T.CatmullRomCurve3([[s*3.9,5,-16],[s*1.7,4.6,-14],[s*3.8,3,-11],[s*2,1,-8],[s*2,.05,-5]].map(a=>new V(...a)))
 slides.push(path)
 for(let k of [0,-1,1]){
 let line=new T.CatmullRomCurve3(path.getPoints(48).map(p=>p.add(new V(k*.69,k?.08:-.65,0))))
 const pipe=shape(land,'b',k?white:s===1?pink:gold,0,0,0,1);pipe.geometry=new T.TubeGeometry(line,64,k?.095:.78,14,false)
 }
 for(let t of [0,.24,.48,.68]){let a=path.getPointAt(t);shape(land,'c',0x568bba,a.x,a.y/2-.4,a.z,.16,a.y,.16)}
 }
 // Batch stationary pieces by geometry and material.
 const batches=new Map()
 for(let o of land.children){let key=o.geometry.uuid+o.material.uuid;if(!batches.has(key))batches.set(key,[]);batches.get(key).push(o)}
 for(let batch of batches.values())if(batch.length>2){let m=new T.InstancedMesh(batch[0].geometry,batch[0].material,batch.length);batch.forEach((o,j)=>{o.updateMatrix();m.setMatrixAt(j,o.matrix);land.remove(o)});land.add(m)}
 let dest=null,ride=null,which=0,num=0,raf,last=0,press=-1,done=false,elapsed=0
 const keys=new Set(),arrows=['ArrowLeft','ArrowUp','ArrowDown','ArrowRight'],pos=avatar.position,ray=new T.Raycaster()
 const levelKey='trailLevel_'+kind,stage=Math.max(1,Math.min(3,Number(get(levelKey,hard?2:1))||1))
 const goal=stage===1?3:6,order=mix(targets),tag=['','쉬움','도전','순서 찾기']
 const choose=button(stage+'단계 ⌄',()=>{
 popup('<h2>난이도 선택</h2><p>고른 단계의 처음부터 시작해요</p>')
 tag.slice(1).forEach((t,i)=>pop.append(button((i+1)+'단계 · '+t,()=>go(i+1),stage===i+1?'hot':'')))
 pop.append(button('계속하기',()=>pop.close()))
 },'stagePick')
 function go(i){set(levelKey,i);pop.close();render()}
 $('#walkView').append(choose)
 const wanted=()=>stage===3?order[num]:targets.find(a=>!a.seen)
 const marker=shape(scene,'k',0xff4d79,0,0,0,.32,.63,.32);marker.rotation.z=Math.PI;marker.visible=false
 function message(text=''){
 let a=wanted()
 if(stage===3&&a)text=labels[targets.indexOf(a)]+(pool?' 튜브':'')+' 찾아요'
 info.textContent=(text||(pool?'튜브를 모아요':'친구에게 다가가요'))+' · '+num+' / '+goal
 }
 message()
 const clamp=(v,n)=>Math.max(-n,Math.min(n,v))
 function visit(a){if(!a)return;dest={x:pool?a.x:a.side*1.94,z:a.z};message(labels[targets.indexOf(a)]+(pool?' 튜브':' 만나러 가요'))}
 follow.textContent=pool?'다음 튜브':'다음 친구'
 follow.onclick=()=>{if(!ride&&!done)visit(wanted())}
 if(pool)jump.onclick=()=>{if(ride||done)return;ride={path:slides[which++%2],time:0};dest=null;info.textContent='출발! 슈우웅~';tone(780)}
 function collect(a){
 if(a.seen||done||stage===3&&a!==wanted())return
 a.seen=true;num++;tone(470+num*66);message(labels[targets.indexOf(a)]+(pool?' 튜브 획득!':' 안녕!'))
 if(pool)a.p.visible=false
 else{let star=shape(a.p,'r',gold,0,2.7,0,.27);star.name='badge'}
 if(num===goal){
 done=true;stop();bonusGift();cheer(true)
 popup('<h2>'+title+' '+(stage===3?'모든 단계 성공!':stage+'단계 성공!')+'</h2>'+prize()+'<p>⭐ +3</p>')
 if(stage<3)pop.append(button('다음 난이도 ▶ '+(stage+1)+'단계 · '+tag[stage+1],()=>go(stage+1),'advance'))
 else pop.append(button('1단계부터 다시',()=>go(1),'advance'))
 row(pop,['동산으로','한 번 더'],i=>{pop.close();if(i)render();else home()},'')
 if(!pool)pop.append(button(jump.textContent,jump.onclick,'gold'))
 pop.oncancel=()=>home()
 }}
 const pad=$('#walkPad'),buttons=[...pad.children]
 let pointer=null,heldAt=0,tapped=-1
 const highlight=()=>buttons.forEach((b,i)=>b.classList.toggle('held',i===press||keys.has(arrows[i])))
 function stop(){pointer=null;press=-1;keys.clear();highlight()}
 function stepOnce(i){
 if(ride||done||i<0||pop.open)return
 dest={x:clamp(pos.x+[-1,0,0,1][i]*1.22,width),z:clamp(pos.z+[0,-1,1,0][i]*1.22,13)}
 }
 function steer(e){
 if(pointer!==e.pointerId)return
 const r=pad.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5
 let i=Math.max(Math.abs(x),Math.abs(y))<.095?-1:Math.abs(x)>Math.abs(y)?(x<0?0:3):(y<0?1:2)
 if(Math.max(Math.abs(x),Math.abs(y))>.73)i=-1
 if(i!==press)tapped=-1
 press=i;dest=null;highlight()
 }
 pad.onpointerdown=e=>{
 if(pointer!==null||ride||done||pop.open)return
 e.preventDefault();pointer=e.pointerId;pad.setPointerCapture(pointer);heldAt=performance.now();steer(e);tapped=press
 }
 pad.onpointermove=steer
 pad.onpointerup=e=>{
 if(pointer!==e.pointerId)return
 let i=press
 pointer=null;press=-1;highlight()
 if(i>=0&&tapped===i&&performance.now()-heldAt<190)stepOnce(i)
 }
 pad.onpointercancel=pad.onlostpointercapture=e=>{if(pointer===e.pointerId)stop()}
 pad.oncontextmenu=e=>e.preventDefault()
 buttons.forEach((b,i)=>b.onclick=e=>{if(e.detail===0)stepOnce(i)})
 const down=e=>{if(arrows.includes(e.key)&&!pop.open&&!ride&&!done){e.preventDefault();keys.add(e.key);dest=null;highlight()}},up=e=>{keys.delete(e.key);highlight()}
 window.addEventListener('keydown',down);window.addEventListener('keyup',up);window.addEventListener('blur',stop)
 canvas.onpointerdown=e=>{
 if(ride||done)return
 const rect=canvas.getBoundingClientRect()
 ray.setFromCamera({x:(e.clientX-rect.left)*2/rect.width-1,y:1-2*(e.clientY-rect.top)/rect.height},cam)
 let pick=targets.find(a=>!a.seen&&ray.intersectObject(a.p,true).length)
 if(pick){if(stage===3&&pick!==wanted()){tone(230);message();return}visit(pick);return}
 let v=ray.ray.intersectPlane(new T.Plane(new V(0,1,0),0),new V())
 if(v)dest={x:clamp(v.x,width),z:clamp(v.z,13)}
 }
 function resize(){
 let w=host.clientWidth,h=host.clientHeight;if(!w||!h)return
 let span=Math.max(6.75,5.4*w/h)
 cam.right=span;cam.left=-span;cam.top=span*h/w;cam.bottom=-cam.top;cam.updateProjectionMatrix();gl.setSize(w,h)
 }
 const ro=new ResizeObserver(resize);ro.observe(host);resize()
 function frame(now){
 raf=requestAnimationFrame(frame)
 if(document.hidden||pop.open){stop();return}if(now-last<30)return
 let dt=Math.min(.09,(now-last)/1000);last=now;elapsed+=dt
 const active=i=>Number((press===i&&(tapped<0||performance.now()-heldAt>=190))||keys.has(arrows[i]))
 let dx=active(3)-active(0),dz=active(2)-active(1)
 if(ride){
 ride.time+=dt;let u=Math.min(1,(ride.time/3.3)**1.55)
 pos.copy(ride.path.getPointAt(u));pos.y+=.49
 let tangent=ride.path.getTangentAt(u);avatar.rotation.y=Math.atan2(tangent.x,tangent.z)
 if(u===1){ride=null;tone(350);SiaTales.spark();message('풍덩!')}
 }else{
 if(dest){dx=dest.x-pos.x;dz=dest.z-pos.z}
 if(dest)dest.z=Math.max(pool?-9:-10,dest.z)
 let d=Math.hypot(dx,dz)
 if(d>.025){
 let step=Math.min(d,dt*5.3)/d
 pos.x=clamp(pos.x+dx*step,width);pos.z=Math.max(pool?-9:-10,clamp(pos.z+dz*step,13))
 avatar.rotation.y=Math.atan2(dx,dz)
 }else dest=null
 stroll(elapsed,d>.025,0,pool)
 pos.y=pool?.04*Math.sin(elapsed*3):0
 for(let a of targets)if(Math.hypot(pos.x-(pool?a.x:a.side*1.94),pos.z-a.z)<(pool?.97:1.03))collect(a)
 }
 shadow.position.set(pos.x,.023,pos.z);shadow.visible=!ride
 targets.forEach(({p,side,seen,x},i)=>{
 if(sea)p.position.x=x+.43*Math.sin(elapsed*1.06+i)
 p.position.y=(pool?.1:sea?1.42:.2)+Math.sin(elapsed*2+i)*(pool?.075:sea?.32:.045)
 p.rotation.y=-side*.63+Math.sin(elapsed*1.8+i)*.23
 if(seen&&!pool)p.getObjectByName('badge').rotation.y=elapsed*2
 })
 bubbles.forEach((v,i)=>v.position.y=(elapsed*.73+i*1.7)%5)
 marker.visible=stage===3&&!done&&!ride
 if(marker.visible){let a=wanted();marker.position.set(a.p.position.x,(pool?1.2:3.4)+Math.sin(elapsed*4)*.16,a.z)}
 const focus=pos.z-(ride?1.2:cam.top*.27),y=ride?pos.y:0
 cam.position.set(0,14+y,focus+15);cam.lookAt(0,y,focus)
 gl.render(scene,cam)
 }
 raf=requestAnimationFrame(frame)
 clean=()=>{cancelAnimationFrame(raf);ro.disconnect();window.removeEventListener('keydown',down);window.removeEventListener('keyup',up);window.removeEventListener('blur',stop);scene.traverse(o=>{o.geometry?.dispose();if(o.isInstancedMesh)o.dispose()});mats.forEach(m=>m.dispose());gl.dispose();gl.forceContextLoss()}
}

function siaDoll(parent,group,orb,tint=0xfc528c){
 const dark=0x462638,skin=0xffc598,cream=0xfff7ec,ink=0x26182f,yellow=0xffc239
 const body=group(parent),head=group(body,0,1.53,.01),arms=[],feet=[],tails=[],eyes=[]
 const oval=(p,c,x,y,z,a,b=a,d=a)=>orb(p,c,x,y,z,a,b,d)
 oval(body,tint,0,.79,0,.345,.4,.264)
 oval(body,tint,0,.585,0,.46,.18,.38)
 for(let j=0;j<12;j++){let a=j*Math.PI/6;oval(body,j%2?cream:0xffcfdb,.36*Math.cos(a),.504,.288*Math.sin(a),.11,.072,.102)}
 oval(body,cream,0,.94,.183,.245,.111,.1)
 oval(body,yellow,0,.855,.285,.066)
 oval(body,0x9b5ddd,0,.825,-.267,.27,.345,.146)
 oval(body,yellow,0,.818,-.401,.075)
 oval(head,dark,0,.035,-.09,.64,.624,.566)
 oval(head,skin,0,-.046,.069,.586,.547,.522)
 for(let s of [-1,1]){
 oval(head,skin,s*.562,-.106,.076,.1,.141,.08)
 oval(head,0xf38b84,s*.546,-.12,.125,.07,.084,.04)
 let eye=group(head,s*.217,-.086,.552)
 eyes.push(eye)
 oval(eye,ink,0,0,0,.097,.135,.05)
 oval(eye,0xa05b3f,0,-.044,.028,.082,.081,.035)
 oval(eye,ink,0,0,.044,.065,.09,.027)
 oval(eye,cream,-.028,.049,.066,.032)
 oval(eye,cream,.035,-.056,.067,.013)
 oval(head,0xff9182,s*.355,-.207,.431,.089,.043,.042).rotation.y=s*.5
 oval(head,dark,s*.225,.115,.54,.102,.019,.022).rotation.z=-s*.12
 let tail=group(head,s*.521,.22,-.15);tails.push(tail)
 oval(tail,dark,s*.134,-.157,-.066,.204,.361,.228).rotation.z=s*.34
 oval(tail,dark,s*.213,-.414,-.09,.161,.21,.16).rotation.z=-s*.4
 for(let q of [-1,1])oval(tail,tint,q*.099,.089,.165,.128,.109,.085).rotation.z=q*.54
 oval(tail,yellow,0,.09,.223,.066)
 let arm=group(body,s*.295,.932,0);arms.push(arm)
 oval(arm,cream,0,-.093,0,.142,.158,.134)
 oval(arm,skin,0,-.26,.01,.083,.164,.092)
 oval(arm,skin,0,-.396,.036,.098,.114,.103)
 let leg=group(body,s*.18,.55,0);feet.push(leg)
 oval(leg,skin,0,-.155,0,.102,.162,.104)
 oval(leg,cream,0,-.345,0,.112,.135,.115)
 oval(leg,tint,0,-.438,.045,.147,.106,.195)
 oval(leg,cream,0,-.505,.052,.148,.043,.184)
 oval(leg,yellow,0,-.381,.192,.04)
 }
 for(let j=-2;j<=2;j++)oval(head,dark,j*.201,.364-.024*j*j,.427-.043*j*j,.174,.245,.133).rotation.z=-.28+j*.08
 oval(head,0x812c46,0,-.276,.553,.087,.051,.022)
 oval(head,0xff7783,0,-.302,.571,.055,.021,.012)
 oval(head,skin,0,-.159,.59,.038,.03,.026)
 let stride=0
 return (t,walk,reach=0,sit=false)=>{
 stride+=((walk?1:0)-stride)*.27
 let f=Math.sin(t*11)*stride
 body.position.y=Math.abs(f)*.075+.014*Math.sin(t*3)
 head.rotation.set(-.17+.04*Math.sin(2*t),.09*Math.sin(1.6*t),f*.05)
 eyes.forEach(o=>o.scale.y=Math.max(.065,Math.min(1,Math.abs(t%3.45-1.5)*15)))
 feet.forEach((o,i)=>{let s=i?1:-1;o.rotation.x=sit?-1.33:f*.66*s;arms[i].rotation.set(-f*.54*s-.8*reach,0,s*(.29+reach*.92));tails[i].rotation.z=s*(.035+.117*Math.abs(f)+.048*Math.sin(t*3))})
 }}

let originalRoute=''
function enterRoom(){
 let hash=location.hash,key=hash.replace(/^#(?:(?:town|house|yeon)-)?/,'')
 let k=['color','numbers','hangul','hidden','diff','quiz'].indexOf(key)
 let j=['zoo-play','sea-play','pie','burger','juice','airport','drive','photo3'].indexOf(key)
 let n=/^day-[0-4]$/.test(key)?50+Number(key.at(-1)):/^heart-[0-5]$/.test(key)?44+Number(key.at(-1)):k>=0?k+20:j>=0?j+36:/^(?:[0-9]|[12][0-9]|3[0-5])$/.test(key)?Number(key):-1
 const legacy=originalRoute===hash
 originalRoute=''
 if(key==='bistro'){SiaBistro.shopView();return true}
 if(key==='donut'||n===28){hard=Bloom.level(28);if(n===28&&typeof recent==='function')recent(n);siaDessert(n===28);return true}
 if(n<0)return false
 if(n===10||n===38||n===39){hard=Bloom.level(n);if(n===10&&typeof recent==='function')recent(n);siaCook(n);return true}
 if(n===2||n===4){
 hard=Bloom.level(n)
 if(typeof recent==='function')recent(n)
 return false
 }
 if(legacy){
 if(n===43){location.hash='album';return true}
 if(n>=20&&n<=25){legacyStudy(n);return true}
 return false
 }
 id=n<36?n:-1;hard=Bloom.level(n)
 if(typeof recent==='function'&&id>=0)recent(n)
 toyRoom(n,()=>{originalRoute=hash;render()}).catch(e=>{console.error(e);if(location.hash===hash&&$('#say'))$('#say').textContent='원래 놀이로 이어갈 수 있어요'})
 return true
}

window.onhashchange=render;render()

