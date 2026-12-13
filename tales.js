window.SiaTales=(()=>{
 const chapters=[
 ['햇살 숲의 아침','숲에서 잠든 별이가 첫 햇살에 눈을 떴어요.',[3,6,12,13,17,19]],
 ['조개 등대의 편지','파도가 밀려오자 작은 유리병이 반짝였어요.',[7,8,16,18,23,25]],
 ['딸기 마을의 잔치','달콤한 냄새를 따라가니 딸기 마을이 나왔어요.',[5,10,2,28,32,30]],
 ['장난감의 비밀','시계가 세 번 울리자 장난감들이 깨어났어요.',[0,1,11,14,29,35]],
 ['무지개 도서관','책장을 넘기면 글자가 새처럼 날아올라요.',[20,21,22,24,33,34]],
 ['달빛 성의 무도회','구름 위 성에서 작은 음악 소리가 들려요.',[4,9,15,26,27,31]]
 ]
 const stories={"3": ["별이가 길을 잃었어. 알 속 친구를 깨워 길을 물어보자!", "알을 고르고 세 번 톡톡! 그다음엔 위에 적힌 일을 해 줘.", "아기 공룡이 쑥 자랐어. “저기 강아지가 절뚝거려!”", "알에서 누가 나왔지?", "아기 공룡", "고래"], "6": ["강아지가 발을 다쳤어. 같이 돌봐 줄래?", "체온을 재고 약을 바른 뒤 붕대를 감아 줘.", "강아지가 꼬리를 흔들며 나비가 앉은 꽃밭으로 달려갔어.", "약을 바른 다음엔?", "붕대를 감아", "신발을 씻어"], "12": ["꽃밭 너머에 길이 있대. 나비를 따라가자!", "위에 적힌 색을 찾아봐. 너무 빠르면 멈춤을 눌러 봐.", "나비가 사뿐 내려앉은 곳에 바짝 마른 밭이 있었어.", "나비가 내려앉은 곳은?", "마른 밭", "깊은 바다"], "13": ["밭에 새싹을 키워서 토끼를 불러 보자.", "씨앗이 싹트려면 무엇이 필요할까? 다 자라면 수확해.", "빨간 열매를 따자 울타리 너머에서 토끼가 손을 흔들었어.", "씨앗 다음에 필요한 건?", "물", "붕대"], "17": ["토끼가 지름길을 안대. 덤불을 피해 만나러 가자.", "바로 옆 빈칸으로 한 칸씩 움직여. 대각선은 건너갈 수 없어.", "토끼가 흙에 찍힌 커다란 발자국을 보여 줬어.", "길을 막은 건 뭐였지?", "덤불", "구름"], "19": ["발자국 아래에 뭐가 있을까? 흙을 살살 털어 봐.", "흙이 남아 있는 칸을 구석부터 한 줄씩 눌러 봐.", "공룡 뼈 옆에서 조개 등대 그림을 찾았어. 바다로 가자!", "어디로 가야 할까?", "조개 등대", "눈 덮인 산"], "7": ["등대지기가 물고기에게 편지를 맡겼대.", "같은 색 물고기를 찾아 톡! 멈춤을 누르면 더 잘 보여.", "물고기가 편지를 물고 왔어. “등대까지 길을 이어 주세요.”", "편지를 가져온 친구는?", "물고기", "토끼"], "8": ["등대에 갈 자동차 길이 끊겼어.", "자동차에서 출발해 하얀 선이 이어지도록 길을 돌려 봐.", "자동차가 도착하자 등대 창문에서 연기가 보였어!", "자동차가 갈 수 있었던 까닭은?", "길을 이었어", "풍선을 불었어"], "16": ["등대에서 친구들이 도움을 기다려. 소방관을 도와줘!", "놀이판에서 불꽃 네 개를 먼저 누르고 친구들을 눌러 봐.", "구조된 친구들이 고맙다며 숫자 풍선을 띄웠어.", "친구들이 띄운 것은?", "숫자 풍선", "종이배"], "18": ["풍선 속에 단서가 있대. 작은 수부터 찾아보자.", "1 다음은 2야. 방금 누른 수보다 하나 큰 수를 찾아.", "마지막 풍선에서 숲속에 숨은 물건 그림이 나왔어.", "3 다음 풍선은?", "4", "2"], "23": ["그림 속 물건을 찾으면 편지 뒷면이 보인대.", "왼쪽 물건의 생김새를 기억해. 오른쪽을 한 줄씩 살펴봐.", "편지를 뒤집으니 화성에 관한 수수께끼가 적혀 있었어.", "물건을 찾을 때 무엇을 비교했지?", "모양", "소리"], "25": ["화성 수수께끼를 풀면 잔치 초대장이 열린대.", "질문에 나온 장소나 동물을 떠올려 봐. 엉뚱한 답을 하나씩 빼 봐.", "초대장이 활짝 열렸어. “딸기 마을 잔치에 오세요!”", "잔치가 열리는 곳은?", "딸기 마을", "달나라"], "5": ["빈 장바구니를 들고 잔치 준비를 하러 가자.", "위에 나온 물건 이름을 듣고 아래 그림을 골라 봐.", "장바구니가 가득 찼어. 빵집에서 따끈한 피자 냄새가 나!", "산 물건은 어디에 담았지?", "장바구니", "우산"], "10": ["친구들이 배가 고프대. 피자 위를 꾸며 줘.", "아래 재료를 끌어 올려 봐. 숫자가 다 차면 완성을 눌러.", "피자를 나눠 먹은 친구들이 생일 노래를 부르기 시작했어.", "여럿이 먹으려면?", "조각을 나눠", "모두 숨겨"], "2": ["오늘은 별이의 생일이야. 케이크를 꾸며 줄래?", "장식을 누르거나 끌어 놓아 봐. 숫자가 다 차면 완성을 눌러.", "별이가 눈을 꼭 감고 빌었어. “친구들과 밤하늘을 날고 싶어.”", "별이가 빈 소원은?", "함께 날기", "혼자 숨기"], "28": ["별이에게 알록달록한 아이스크림도 선물하자.", "왼쪽 맨 아래 맛부터 차례대로 오른쪽에 쌓아 봐.", "아이스크림 꼭대기에서 보니 기차가 들어오고 있었어.", "먼저 올리는 건?", "맨 아래 맛", "맨 위 맛"], "32": ["기차 한 칸이 비었어. 되풀이되는 순서를 찾아 줘.", "처음 두세 칸을 소리 내어 말해 봐. 어디서 다시 시작하지?", "기차가 출발하자 땅속에서 톡톡 소리가 났어.", "사과, 꽃, 사과, 꽃 다음은?", "사과", "꽃"], "30": ["햄스터가 기차표를 놓쳤대. 얼굴이 보이면 불러 줘!", "빈 구멍 말고 얼굴이 보이는 곳을 눌러. 멈춰도 돼.", "햄스터가 기차표를 들고 올라탔어. 다음 역은 장난감 나라야.", "누가 기차에 탔지?", "햄스터", "고래"], "0": ["장난감 역의 얼굴 간판이 뒤섞였어.", "왼쪽 위부터 1, 2, 3 순서야. 서로 바꿀 두 조각을 눌러.", "간판 속 얼굴이 웃자 똑같이 생긴 친구들이 쏟아져 나왔어.", "첫 조각의 자리는?", "왼쪽 위", "오른쪽 아래"], "1": ["친구들이 짝을 잃었대. 둘씩 만나게 해 줘.", "두 장씩 열고 자리를 기억해. 달라도 잠깐 기다리면 다시 열 수 있어.", "짝을 찾은 친구들이 빈 장난감 집에 놀러 왔어.", "짝이 되려면?", "그림이 같아야 해", "색이 꼭 달라야 해"], "11": ["빈집에 친구들이 쉴 곳을 마련해 줘.", "가구를 끌어 놓고 다시 옮겨 봐. 다 놓으면 완성을 눌러.", "창밖을 보니 작은 로봇이 높은 선반 위에 갇혀 있었어.", "로봇은 어디 있었지?", "높은 선반", "바닷속"], "14": ["블록을 쌓아 로봇이 내려올 계단을 만들자.", "왼쪽 탑의 아래부터 색을 읽어 봐. 오른쪽에 같은 순서로 쌓아.", "로봇이 내려왔어. 그런데 집 열쇠를 가진 인형이 안 보여!", "블록을 쌓은 까닭은?", "로봇을 도우려고", "기차를 막으려고"], "29": ["열쇠를 가진 인형을 집게로 찾아 줘.", "왼쪽 인형의 귀와 눈을 보고 오른쪽에서 똑같은 친구를 눌러.", "인형이 로봇에게 열쇠를 건넸어. 이제 집으로 가자.", "인형이 건넨 것은?", "열쇠", "피자"], "35": ["집을 찾는 로봇에게 가는 길을 알려 줘.", "덤불을 피해 움직여. 도전에서는 화살표를 모으고 출발을 눌러.", "열쇠로 문을 열자 무지개 도서관으로 가는 비밀 통로가 나타났어.", "문 너머에는?", "도서관", "수영장"], "20": ["도서관 첫 책에서 공룡의 색이 사라졌어.", "아래 색을 고르고 서로 다른 부분을 칠해. 다 칠하면 완성을 눌러.", "색을 되찾은 공룡이 알이 가득한 책장을 열었어.", "공룡에게 돌려준 것은?", "색깔", "기차표"], "21": ["공룡이 알을 세다 깜빡했대. 같이 세어 줘.", "맨 위 왼쪽부터 하나씩 세어 봐. 두 줄이면 아랫줄도 더해.", "알마다 숫자가 반짝이더니 옆 책에서 낱말이 폴짝 튀어나왔어.", "두 개에 하나를 더하면?", "세 개", "한 개"], "22": ["그림 옆에서 낱말이 도망쳤어. 제자리로 돌려 줘.", "그림 이름을 천천히 말하고 첫 글자를 찾아 봐.", "낱말이 돌아오자 그림책 두 권이 나란히 펼쳐졌어.", "나비의 첫 글자는?", "나", "비"], "24": ["두 책이 닮았는데 한 곳이 다르대.", "왼쪽 위와 오른쪽 위처럼 같은 자리끼리 하나씩 비교해.", "서로 다른 그림 사이에서 까만 그림자가 빠져나왔어.", "어떤 곳끼리 비교했지?", "같은 자리", "아무 자리"], "33": ["그림자가 누구 것인지 찾아 줘.", "색은 잠깐 잊고 귀나 꼬리처럼 튀어나온 곳을 살펴봐.", "그림자가 주인을 만나자 작은 북이 둥둥 울렸어.", "그림자에서 보이는 단서는?", "바깥 모양", "속의 색깔"], "34": ["북소리를 따라 하면 달빛 성으로 가는 계단이 열린대.", "불이 다 꺼질 때까지 보고 같은 순서로 눌러. 다시 듣기도 있어.", "마지막 북소리에 은빛 계단이 펼쳐졌어. 무도회에 가자!", "북을 누르는 순서는?", "본 순서대로", "무조건 거꾸로"], "4": ["무도회에 갈 공주의 옷을 골라 줘.", "머리, 몸, 발에 하나씩 골라 줘. 세 곳을 채우고 완성을 눌러.", "공주가 피아노 앞에 앉아서 별이에게 함께 연주하자고 했어.", "신발은 어디에 신지?", "발", "머리"], "9": ["별이의 소원을 담은 노래를 들려줘.", "표시된 건반을 하나씩 눌러 봐. 같은 음이 또 나올 수도 있어.", "노래에 맞춰 마법 솥에 색깔 방울이 떠올랐어.", "같은 음이 두 번 나오면?", "같은 건반 두 번", "다른 건반 두 번"], "15": ["하늘로 갈 수 있게 마법 솥의 색을 맞춰 줘.", "가운데 솥과 같은 색 방울을 아래에서 골라 봐.", "마법 솥에서 별빛 레일이 쭉 뻗어 나왔어.", "방울을 고른 기준은?", "솥의 색", "방울의 위치"], "26": ["별빛 코스터를 타고 밤하늘로 올라가자!", "탑승한 다음 반짝이는 별을 눌러 봐. 빠르면 멈춰도 돼.", "코스터가 구름을 지나니 목마들이 빙글빙글 돌고 있었어.", "코스터에서 모은 것은?", "별", "사과"], "27": ["목마를 타고 로켓에 넣을 별빛을 모아 줘.", "탑승을 누르고 빛나는 별을 찾아. 멈춘 동안에도 모을 수 있어.", "별빛을 가득 받은 로켓이 친구들을 기다리고 있어.", "별빛이 필요한 건?", "로켓", "장바구니"], "31": ["이제 별이의 소원을 이뤄 줄 차례야. 친구들과 날아가자!", "별이 오는 길을 눌러 로켓과 별을 같은 줄에 놓아 봐.", "시아와 별이, 친구들이 손을 잡고 밤하늘을 날았어. 생일 소원이 이루어졌어!", "누구와 함께 날았지?", "친구들", "혼자"]},order=chapters.flatMap(c=>c[2]),lines=Array.from({length:36},(_,i)=>stories[i][2])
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
 let page=location.hash==='#book'?Math.max(0,order.findIndex(j=>!won[j])):Number(location.hash.split('-')[1])||0
 if(!Number.isInteger(page)||page<0||page>=36)page=0
 root.className='storybook'
 function show(){
 let part=Math.floor(page/6),[title,opening,ids]=chapters[part],i=ids[page%6],open=!!won[i]
 history.replaceState(null,'','#book-'+page)
 root.innerHTML=`<div class="bookBar"><button id="outBook">‹ 동산</button><h1>별이의 반짝 여행</h1><strong>⭐ ${total} / 36</strong></div>
 <div class="chapters">${chapters.map(([n],j)=>`<button aria-pressed="${part===j}">${j+1}장 · ${n}</button>`).join('')}</div>
 <article class="spread"><section class="artPage"><div class="legend">${title}</div>${emblem}<p>${open?stories[i][0]:opening}</p></section>
 <section class="textPage"><small>${page+1} / 36 쪽 · 💡 ${parkStore.get('taleIdeas',{})[i]?'생각 도장 획득':'생각 도전'}</small><h2>${names[i]}</h2>
 <p>${open?((page%6===5&&window.Bloom&&Bloom.passage(part))||lines[i]):stories[i][0]}</p>
 <div class="leaves">${ids.map((j,k)=>`<button aria-label="${names[j]}" aria-pressed="${k===page%6}">${won[j]?'⭐':k+1}</button>`).join('')}</div>
 <div class="bookActions"><button id="readTale">🔊 듣기</button><button class="hot" id="playTale">${open?'다시 놀기':'놀이 시작'}</button></div>
 </section></article>
 <div class="turnPage"><button id="earlier" ${page===0?'disabled':''}>‹ 앞쪽</button><button onclick="Bloom.paths()">🗺️ 나의 결말</button><button id="laterPage" ${page===35?'disabled':''}>다음 쪽 ›</button></div>`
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
 const openingLines=lines.map((_,i)=>stories[i][0])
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
 return {order,stories,cue,trail,emblem,book,scene,spark,reward,chapter,lines,chapters}
})()
