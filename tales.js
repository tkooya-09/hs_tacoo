window.SiaTales=(()=>{
 const chapters=[
 ['햇살 숲의 아침','숲에서 잠든 별이가 첫 햇살에 눈을 떴어요.',[3,6,12,13,17,19]],
 ['조개 등대의 편지','파도가 밀려오자 작은 유리병이 반짝였어요.',[7,8,16,18,23,25]],
 ['딸기 마을의 잔치','달콤한 냄새를 따라가니 딸기 마을이 나왔어요.',[5,10,2,28,32,30]],
 ['장난감의 비밀','시계가 세 번 울리자 장난감들이 깨어났어요.',[0,1,11,14,29,35]],
 ['무지개 도서관','책장을 넘기면 글자가 새처럼 날아올라요.',[20,21,22,24,33,34]],
 ['달빛 성의 무도회','구름 위 성에서 작은 음악 소리가 들려요.',[4,9,15,26,27,31]]
 ]
 const lines=[
 '흩어진 조각을 맞추자 장난감 나라의 지도가 나타났어요.',
 '꼭 닮은 쌍둥이 인형이 별이에게 비밀 문을 열어 줬어요.',
 '딸기 위에 초를 켜자 친구들이 소원을 빌었어요.',
 '톡톡! 알에서 나온 아기 공룡이 별이의 첫 친구가 됐어요.',
 '별빛 옷을 차려입은 공주가 별이에게 손을 내밀었어요.',
 '바구니에 담은 과일에서 달콤한 햇살 냄새가 났어요.',
 '튼튼해진 강아지가 꼬리를 흔들며 꽃밭으로 달려갔어요.',
 '고래가 유리병을 톡 밀자 안에서 마을 지도가 나왔어요.',
 '끊긴 길이 이어지자 꼬마 자동차가 바닷가 마을에 도착했어요.',
 '건반을 누를 때마다 작은 별들이 창문에 하나씩 켜졌어요.',
 '갓 구운 피자 한 조각을 이웃집 할머니와 나눠 먹었어요.',
 '새로 꾸민 방에 인형들이 옹기종기 모여 앉았어요.',
 '꽃가루를 묻힌 나비들이 밭으로 가는 길을 알려 줬어요.',
 '쑥 뽑은 당근 끝에 토끼가 보낸 쪽지가 매달려 있었어요.',
 '알록달록 블록 탑 꼭대기에서 누군가 손을 흔들었어요.',
 '물약 한 방울이 구름 위에 반짝이는 은빛 레일을 그렸어요.',
 '불이 꺼지자 동물 친구들이 별이의 품으로 뛰어들었어요.',
 '길을 찾은 토끼가 커다란 발자국을 가리켰어요.',
 '풍선이 팡팡 터지자 조개껍데기가 모래 위로 쏟아졌어요.',
 '흙 속에서 깨어난 공룡이 등대까지 별이를 태워 주었어요.',
 '별이가 칠한 무지개가 도서관 천장까지 둥실 떠올랐어요.',
 '책에서 튀어나온 숫자들이 줄을 서서 계단이 됐어요.',
 '계단 끝에서 글자들이 모여 ‘친구’라는 말을 만들었어요.',
 '꼭꼭 숨었던 보물들이 모여 작은 나침반이 됐어요.',
 '두 그림의 다른 곳을 찾자 종이 뒤에서 그림자가 나왔어요.',
 '마을 수수께끼를 푼 별이가 딸기 잔치 초대장을 받았어요.',
 '별빛 기차가 밤하늘을 가르며 무도회장으로 달렸어요.',
 '빙글빙글 춤추던 목마가 별이에게 하늘을 나는 법을 알려 줬어요.',
 '아이스크림을 높이 쌓자 꼭 작은 무지개 같았어요.',
 '상자에서 나온 인형이 고맙다며 황금 열쇠를 건넸어요.',
 '볼이 빵빵한 햄스터가 장난감 가게로 별이를 데려갔어요.',
 '별이가 하늘로 날아오르자 친구들의 창문마다 별빛이 번졌어요.',
 '과일 기차가 잔치에 늦은 친구들을 싣고 왔어요.',
 '주인을 만난 그림자들이 신나게 춤을 추기 시작했어요.',
 '북소리에 맞춰 구름 계단이 달빛 성까지 이어졌어요.',
 '로봇이 집에 돌아와 열쇠로 무지개 도서관의 문을 열었어요.'
 ]
 const chapter=i=>chapters.findIndex(c=>c[2].includes(i))
 const world=i=>[4,2,0,3,3,1][chapter(i)]
 const emblem=`<svg class="lumi" viewBox="0 0 110 105" aria-hidden="true"><path fill="#ffbb2e" stroke="#fff7cc" stroke-width="4" d="M47 11Q55 -1 63 11L75 32 99 36Q110 39 102 50L85 68 88 92Q87 103 76 98L55 87 32 98Q20 102 22 89L25 68 8 50Q0 37 14 35L36 32Z"/><ellipse cx="55" cy="55" rx="31" ry="27" fill="#ffdb51"/><g fill="#543048"><ellipse cx="42" cy="52" rx="3.8" ry="6"/><ellipse cx="68" cy="52" rx="3.8" ry="6"/><path d="M48 62Q55 66 62 62Q55 77 48 62"/></g><g fill="#ff8b61"><ellipse cx="34" cy="62" rx="6" ry="3"/><ellipse cx="76" cy="62" rx="6" ry="3"/></g></svg>`
 const scene=(e,i)=>{
 e.dataset.land=world(i)
 let bg=e.querySelector(':scope > .taleBg')
 if(!bg){bg=document.createElement('div');bg.setAttribute('aria-hidden','true');bg.className='taleBg';e.prepend(bg)}
 bg.innerHTML=Array.from({length:14},(_,k)=>`<span style="left:${(k*39+4)%98}%;top:${(k*73+13)%97}%;animation-delay:-${k*.83}s">${['✦','✧','✦','•','✧'][world(i)]}</span>`).join('')
 }
 function spark(){
 let fx=document.createElement('div');fx.className='pageSpark';fx.innerHTML=emblem+'<b>✦</b><b>✦</b>';fx.setAttribute('aria-hidden','true');document.body.append(fx);setTimeout(()=>fx.remove(),770)
 }
 function reward(i){return `<div class="talePrize">${emblem}<div><small>${chapters[chapter(i)][0]}</small><p>${lines[i]}</p></div></div>`}
 function book(root,names,start){
 const won=parkStore.wallet().won,total=lines.filter((_,j)=>won[j]).length
 let page=Number(location.hash.split('-')[1])||0
 if(!Number.isInteger(page)||page<0||page>=36)page=0
 root.className='storybook'
 function show(){
 let part=Math.floor(page/6),[title,opening,ids]=chapters[part],i=ids[page%6],open=!!won[i]
 history.replaceState(null,'','#book-'+page)
 root.innerHTML=`<div class="bookBar"><button id="outBook">‹ 동산</button><h1>별이의 반짝 여행</h1><strong>⭐ ${total} / 36</strong></div>
 <div class="chapters">${chapters.map(([n],j)=>`<button aria-pressed="${part===j}">${j+1}장 · ${n}</button>`).join('')}</div>
 <article class="spread"><section class="artPage"><div class="legend">${title}</div>${emblem}<p>${opening}</p></section>
 <section class="textPage"><small>${page+1} / 36 쪽</small><h2>${names[i]}</h2>
 <p>${open?lines[i]:'놀이를 마치면 이 쪽에 별이의 이야기가 나타나요.'}</p>
 <div class="leaves">${ids.map((j,k)=>`<button aria-label="${names[j]}" aria-pressed="${k===page%6}">${won[j]?'⭐':k+1}</button>`).join('')}</div>
 <div class="bookActions"><button id="readTale">🔊 듣기</button><button class="hot" id="playTale">${open?'다시 놀기':'놀이 시작'}</button></div>
 </section></article>
 <div class="turnPage"><button id="earlier" ${page===0?'disabled':''}>‹ 앞쪽</button><button id="laterPage" ${page===35?'disabled':''}>다음 쪽 ›</button></div>`
 scene(root.querySelector('.artPage'),i)
 const el=s=>root.querySelector(s)
 function change(k){window.speechSynthesis?.cancel();page=k;show()}
 el('#outBook').onclick=()=>location.hash=''
 root.querySelectorAll('.chapters button').forEach((b,j)=>b.onclick=()=>change(j*6))
 root.querySelectorAll('.leaves button').forEach((b,j)=>b.onclick=()=>change(part*6+j))
 el('#earlier').onclick=()=>change(page-1);el('#laterPage').onclick=()=>change(page+1)
 el('#playTale').onclick=()=>start(i)
 let speak=el('#readTale')
 speak.hidden=!window.speechSynthesis
 speak.onclick=()=>{speechSynthesis.cancel();let u=new SpeechSynthesisUtterance((page%6===0?opening+' ':'')+el('.textPage p').textContent);u.lang='ko-KR';u.rate=.9;speechSynthesis.speak(u)}
 }
 show()
 }
 const openingLines=[
 '흩어진 지도 조각을 찾아줘!','쌍둥이 인형들이 숨어 있어.','잔치에 쓸 케이크가 필요해!','알 속에서 톡톡 소리가 나.','무도회에 입을 옷을 골라줘.','잔치에 친구들을 초대했어.','강아지의 발이 아프대.','바닷속 편지를 찾아줘.','꼬마 자동차가 길을 잃었어.','별을 깨우는 노래를 들려줘.','이웃과 나눠 먹을 피자를 만들자.','인형들이 쉴 방을 꾸며줘.','나비가 길을 안내해 줄 거야.','토끼에게 줄 당근을 키워줘.','탑 위에 누가 있을까?','구름 기차를 불러 볼까?','동물 친구들이 기다려!','토끼에게 가는 길을 찾아줘.','모래밭의 비밀을 찾아보자.','이 커다란 발자국은 누구 걸까?','','','','','','',
 '구름 사이로 달려 보자!','목마와 함께 하늘을 날아 봐.','일곱 빛깔 간식을 만들어 보자.','열쇠를 가진 인형을 찾아줘.','누가 땅속에서 부르나 봐!','내가 하늘로 돌아가게 도와줘.','기차에 탈 손님이 누구지?','그림자가 주인을 잃어버렸어.','구름 계단을 열어 보자.','로봇이 집에 가는 길을 알려줘.'
 ]
 function cue(i){
 const el=document.createElement('button')
 el.className='storyCue';el.innerHTML=emblem+'<span><small>'+chapters[chapter(i)][0]+'</small>'+openingLines[i]+'</span>'
 el.title='동화책 보기'
 el.onclick=()=>{location.hash='book-'+chapters.flatMap(c=>c[2]).indexOf(i)}
 document.querySelector('#play').prepend(el)
 }
 function trail(b,text){
 if(!b||matchMedia('(prefers-reduced-motion:reduce)').matches)return
 let r=b.getBoundingClientRect(),e=document.createElement('div')
 e.textContent=text;e.setAttribute('aria-hidden','true')
 e.style.cssText='position:fixed;z-index:888;pointer-events:none;font-size:clamp(25px,6vmin,63px);color:#8f31cc;text-shadow:0 2px white;left:'+(r.left+r.width/2)+'px;top:'+r.top+'px'
 document.body.append(e)
 e.animate([{transform:'translate(-50%,0)'},{transform:'translate(-20%,-10vh) rotate(20deg)',opacity:0}],{duration:800,fill:'forwards'});setTimeout(()=>e.remove(),840)
 }
 return {cue,trail,emblem,book,scene,spark,reward,chapter,lines,chapters}
})()
