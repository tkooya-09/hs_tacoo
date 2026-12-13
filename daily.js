window.SiaDay=(()=>{
const labels=['말하는 동물 숲','스스로 척척','안전한 횡단보도','다정한 말 한마디','아빠랑 보물 찾기']
const cards=[
[
[1,'토끼가 좋아할 빨간 열매는?','사과','자동차','빨간 사과를 아삭아삭!','나무에서 자라는 열매야.',7,14],
[4,'하늘에서 반짝이는 건 뭘까?','별','집','반짝이는 별이 길을 밝혀 줬어.','밤하늘을 올려다봐.',11,15],
[2,'꽃을 따라 팔랑팔랑 날아다니는 친구는?','나비','물고기','나비가 꽃에 앉았어!','날개가 두 쌍이야.',10,9],
[5,'연못에서 헤엄치는 친구는?','물고기','사자','물고기가 꼬리를 흔들었어.','물에서 사는 친구야.',9,0],
[0,'귀가 길고 깡충 뛰는 친구는?','토끼','판다','토끼가 깡충 뛰어왔어!','머리 위 긴 귀를 찾아봐.',1,5],
[3,'바퀴가 있고 도로를 달리는 건?','자동차','꽃','부릉부릉, 자동차가 출발했어.','바퀴를 찾아봐.',14,8]
],[
[1,'밖에서 놀고 돌아왔어. 간식 먹기 전에?','손 씻기','바로 먹기','비누로 손가락 사이까지 씻었어.','손에 묻은 흙을 어떻게 없앨까?',8,7],
[5,'놀이가 끝났어. 바닥에 장난감이 가득해.','정리하기','그대로 두기','장난감이 제자리를 찾았어!','다음에 쉽게 찾으려면?',12,14],
[2,'잠잘 시간이야. 이를 깨끗하게 하려면?','양치하기','사탕 먹기','치카치카, 이제 잘 준비가 됐어.','칫솔로 무엇을 할까?',11,7],
[4,'잠옷으로 갈아입었어. 벗은 양말은 어디로?','빨래통','식탁','빨래통에 쏙! 내일도 해 보자.','빨 옷을 모아 두는 곳이야.',15,7],
[3,'책을 다 읽었어. 어디에 꽂을까?','책장','바닥','다음에 읽을 책도 쉽게 찾겠어.','책들이 나란히 서 있는 곳이야.',15,14]
],[
[1,'보호자와 횡단보도 앞에 왔어. 빨간불이야.','멈춰요','뛰어요','보도 안쪽에 멈춰서 초록불을 기다렸어.','빨간불에는 건너지 않아.',0,0],
[1,'초록불이야. 차가 아직 움직여.','살펴봐요','바로 건너요','보호자와 기다리며 양쪽 차가 멈췄는지 확인했어.','초록불에도 차가 멈출 때까지 기다려.',1,0],
[1,'초록불에 양쪽 차가 멈췄어. 보호자 손을 잡고?','걸어요','달려요','차를 계속 살피며 천천히 건넜어.','차를 살피며 한 걸음씩 가자.',2,0]
],[
[2,'아침에 선생님을 만났어.','안녕하세요','잘 자요','반갑게 인사하니 선생님도 웃으셨어.','만나서 반가운 마음을 표현해 봐.',8,11],
[4,'친구가 떨어진 장난감을 주워 줬어.','고마워','내놔','친구에게 고마운 마음이 전해졌어.','도움을 받았을 때 하는 말이야.',12,11],
[5,'실수로 친구 발을 밟았어.','미안해','네 탓이야','미안해. 발은 괜찮아? 하고 물어봤어.','내가 한 실수를 인정해 보자.',1,8],
[3,'친구의 장난감을 써 보고 싶어.','빌려줄래','그냥 가져가','물어보고 대답을 기다렸어.','친구가 괜찮은지 먼저 물어봐.',14,12],
[1,'밥을 차려 주셨어. 먹기 전에 할 말은?','잘 먹겠습니다','빨리 줘요','감사한 마음으로 맛있게 먹었어.','밥을 차려 주신 분께 감사해 봐.',7,8]
]]
const clues=[['사과',7,'나무에서 자라고 아삭아삭해.'],['별',11,'밤하늘에서 반짝반짝 빛나.'],['토끼',1,'귀가 길고 깡충깡충 뛰어.'],['물고기',9,'물속에서 꼬리를 흔들며 헤엄쳐.'],['자동차',14,'바퀴가 네 개고 부릉부릉 달려.'],['꽃',8,'꽃잎이 활짝 피고 향기가 나.'],['나비',10,'날개를 팔랑이며 꽃에 앉아.'],['풍선',13,'바람을 넣으면 둥글게 커져.']]
function dayNum(now=new Date()){return Math.floor(Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())/86400000)}
function daily(n=dayNum()){
 const state=get('siaDaily2',{})
 return state.n===n?state:{n,marks:[],paid:false}
}
function plan(n=dayNum()){return [n%4,(n+1)%4,4]}
function list(j,n){
 if(j===4)return seq(4).map((_,i)=>clues[(n+3*i)%clues.length])
 const a=cards[j];return seq(3).map((_,i)=>a[(i+(j===2?0:n))%a.length])
}
function menu(){
 const d=daily(),targets=plan()
 popup('<h2>🌤️ 오늘의 모험</h2><p>오늘의 미션 '+targets.filter(i=>d.marks.includes(i)).length+' / 3 · '+(d.paid?'선물 받았어!':'모두 마치면 별 5개 더!')+'</p>')
 for(let j of [...targets,...seq(4).filter(i=>!targets.includes(i))]){
 if(!targets.includes(j)&&j===seq(4).find(i=>!targets.includes(i)))pop.insertAdjacentHTML('beforeend','<p>자유 놀이</p>')
 let b=button(['🎤','🧼','🚦','💌','🗝️'][j]+' '+labels[j]+(d.marks.includes(j)?' ✓':''),()=>{pop.close();location.hash='day-'+j},j===4?'hot':'')
 b.style.cssText='width:94%;margin:5px auto;min-height:48px;font-size:clamp(16px,3vmin,22px)';pop.append(b)
 }
 pop.insertAdjacentHTML('beforeend','<p style="font-size:15px">두 명이 한 화면에서 번갈아 놀아요. 말하기 대신 손으로 골라도 돼요.</p>')
 pop.append(button('동산으로',()=>{pop.close();home()}));pop.oncancel=()=>home();pop.scrollTop=0
}
function done(j,n){
 const d=daily(),now=d.n===n,targets=plan()
 let bonus=0
 if(now){
 if(!d.marks.includes(j))d.marks.push(j)
 if(!d.paid&&targets.every(i=>d.marks.includes(i))){d.paid=true;bonus=5}
 set('siaDaily2',d)
 }
 bonusGift()
 if(bonus){let w=wallet();w.stars+=bonus;set('wallet',w)}
 cheer(true)
 popup('<h2>'+(j===4?'보물 상자를 함께 열었어!':labels[j]+' 성공!')+'</h2><p>⭐ +3'+(bonus?' · 오늘의 선물 ⭐ +5':'')+'</p><p>'+(now?'오늘의 미션 '+targets.filter(i=>d.marks.includes(i)).length+' / 3':'새날이 됐어! 오늘의 모험을 다시 열어 봐.')+'</p>')
 const next=targets.find(i=>!d.marks.includes(i))
 if(next!==undefined)pop.append(button('다음 미션 · '+labels[next],()=>{pop.close();if(j===next)render();else location.hash='day-'+next},'hot'))
 pop.append(button('오늘의 모험',()=>{pop.close();location.hash='day'}),button('동산으로',()=>{pop.close();home()}));pop.oncancel=()=>home()
}
function resolve(s,opts){
 const norm=v=>v.replace(/[^가-힣0-9]/g,'')
 const x=norm(s)
 if(/^(1|일|첫|하나)(번|번째)?$/.test(x))return opts[0]
 if(/^(2|이|두|둘)(번|번째)?$/.test(x))return opts[1]
 if(/아니|말고|않/.test(x))return
 let match=opts.filter(v=>x.includes(norm(v)))
 if(match.length===1)return match[0]
}
let active=null
function stop(){const f=active;active=null;f?.()}
function speak(opts,answer,show,button){
 if(active){stop();return}
 window.speechSynthesis?.cancel()
 let closed=false,rec,stream,ctx,timer,raf
 const buttons=[...button.parentNode.children].slice(0,2)
 const end=()=>{if(closed)return;closed=true;buttons.forEach(b=>b.style.outline='');clearTimeout(timer);cancelAnimationFrame(raf);try{rec?.abort()}catch{};stream?.getTracks().forEach(t=>t.stop());ctx?.close().catch(()=>{});button.textContent='🎤 말하기';active=null}
 active=end;button.textContent='■ 그만';show('기기에서 마이크를 준비해요.')
 const fail=()=>{if(!closed){end();show('목소리를 못 들었어. 다시 말하거나 눌러 줘.')}};timer=setTimeout(fail,13000)
 ;(async()=>{
 const R=window.SpeechRecognition||window.webkitSpeechRecognition
 let ready=false
 if(R&&R.available&&'processLocally' in R.prototype)try{ready=await R.available({langs:['ko-KR'],processLocally:true})==='available'}catch{}
 if(closed)return
 if(ready){
 rec=new R();rec.lang='ko-KR';rec.processLocally=true;rec.continuous=false
 rec.onresult=e=>{if(closed)return;const a=resolve(e.results[0][0].transcript,opts);end();if(a)answer(a);else show('보기의 말이나 일 번, 이 번으로 대답해 줘.')}
 rec.onerror=rec.onend=fail
 rec.start();show('듣고 있어! 답이나 번호를 말해 줘.');return
 }
 if(!navigator.mediaDevices?.getUserMedia||!window.AudioContext){end();show('이 기기에서는 보기를 톡 눌러 줘.');return}
 ctx=new AudioContext();await ctx.resume();if(closed)return
 stream=await navigator.mediaDevices.getUserMedia({audio:true})
 if(closed){stream.getTracks().forEach(t=>t.stop());return}
 const analyser=ctx.createAnalyser();ctx.createMediaStreamSource(stream).connect(analyser)
 const samples=new Float32Array(1024),start=performance.now()
 let highlight=-1,since=null,base=.007
 show('노란 테두리가 답에 오면 “네!” 해 줘.')
 const tick=()=>{
 if(closed)return
 const now=performance.now(),elapsed=now-start
 analyser.getFloatTimeDomainData(samples)
 let rms=Math.sqrt(samples.reduce((s,x)=>s+x*x,0)/samples.length)
 if(elapsed<750)base=base*.85+rms*.15
 else{
 const k=Math.floor((elapsed-750)/2400)%2
 if(highlight!==k&&since===null){
 highlight=k;buttons.forEach((b,i)=>b.style.outline=i===k?'5px solid #ffb600':'')
 show('“'+opts[k]+'”라면 지금 “네!”')
 }
 if(rms>Math.max(.022,base*2.1))since??=now
 else since=null
 if(since!==null&&now-since>=105){
 let chosen=opts[highlight];end();answer(chosen);return
 }
 }
 raf=requestAnimationFrame(tick)}
 tick()
 })().catch(fail)
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
window.addEventListener('pagehide',stop)
return {menu,labels,plan,daily,dayNum,list,done,speak,stop,resolve,clues}
})()
