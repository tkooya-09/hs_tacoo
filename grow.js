window.Bloom=(()=>{
const scenes=[
 ['배려','비 오는 날',1,8,'토끼가 우산 없이 서 있어.','같이 쓸래?','그냥 뛰어가!','먼저 물어보면 토끼가 고를 수 있어.','토끼가 같이 쓰고 싶대.','옆으로 자리를 내줘','혼자 가운데 서','우산 아래에 두 친구가 쏙 들어갔어.'],
 ['배려','혼자 남은 친구',4,11,'햄스터가 놀이를 바라보고 있어.','같이 놀고 싶니?','넌 꼭 놀아야 해!','같이 놀지 말지는 햄스터가 골라도 돼.','지금은 구경만 하고 싶대.','그래, 편할 때 와','손을 잡고 끌어와','기다려 주니 햄스터가 편안하게 웃었어.'],
 ['양보','하나뿐인 자동차',0,14,'사자도 내 자동차를 타고 싶대.','한 바퀴씩 탈까?','내가 계속 탈래','둘 다 탈 수 있는 방법을 찾아보자.','내가 한 바퀴를 다 탔어.','이제 네 차례야','또 내가 탈게','약속을 지키니 사자도 차례를 지켰어.'],
 ['양보','꽃 두 송이',5,8,'꽃 두 송이를 판다와 나누고 싶어.','하나씩 갖자','내가 둘 다 가질게','둘이서 하나씩 가지면 꽃이 몇 송이 필요할까?','판다가 분홍 꽃을 원해. 나도 좋아해.','서로 바꿔 보며 볼까?','말없이 뺏을래','번갈아 보니 두 꽃의 향기가 달랐어.'],
 ['감정 표현','무너진 탑',2,12,'공룡이 실수로 내 탑을 무너뜨렸어.','속상하다고 말해','공룡을 밀어','속상해도 괜찮아. 말로 내 마음을 알려 줘.','공룡이 미안하대. 다시 쌓고 싶어.','같이 쌓아 줄래?','네 탑도 무너뜨릴래','둘이 힘을 모아 더 튼튼한 탑을 쌓았어.'],
 ['감정 표현','풍선이 무서워',3,13,'풍선이 터질까 봐 마음이 콩콩 뛰어.','조금 무서워','괜찮은 척 참아','무서울 때도 솔직하게 말할 수 있어.','강아지가 어떻게 도와줄지 물어봐.','조금 멀리 가 줄래?','말없이 소리 질러','거리를 두고 천천히 숨을 쉬니 마음이 편해졌어.']
]
const forks=[
 ['숲에서 만난 아기 공룡이 길을 기억하고 싶대.','꽃잎으로 길을 표시해','공룡의 손을 잡아','꽃잎 길을 따라 등대까지 달렸어.','작은 손을 잡으니 어두운 길도 든든했어.'],
 ['등대에 불이 켜졌어. 누구에게 소식을 보낼까?','먼 섬에 빛을 비춰','친구에게 편지를 써','먼 섬에서 반짝이는 답장이 왔어.','친구들이 편지를 읽고 잔치에 모였어.'],
 ['생일 잔치에서 무엇을 남길까?','하늘 지도를 그려','다 함께 노래해','지도에서 작은 별 하나를 발견했어.','노랫소리에 장난감들도 눈을 떴어.'],
 ['로봇이 선물을 만들어 준대.','망원경을 부탁해','친구들 배지를 부탁해','망원경으로 구름 너머의 성을 봤어.','가슴에 배지를 달자 모두 한 팀이 됐어.'],
 ['도서관에서 한 권을 골라 봐.','별자리 탐험책','친구들의 그림일기','책에서 별자리 길이 떠올랐어.','일기 속에 친구들의 꿈이 가득했어.'],
 ['친구들과 하늘을 날고 있어. 마지막 별빛은 어디에 둘까?','새로운 행성에','우리 마을 광장에','낯선 행성에 작은 등불을 켰어.','마을 광장에 별빛이 소복이 내렸어.']
]
const finales=[['🔭 별길 탐험대','시아가 길잡이가 됐어. 별이와 친구들은 처음 보는 행성에 씨앗을 심었어. 다음 봄에는 어떤 꽃이 필까?'],['🌈 무지개 다리','시아가 먼 별과 마을을 잇는 다리를 놓았어. 아침에는 모험을 떠나고 저녁에는 친구들과 이야기를 나눴지.'],['🎵 별빛 마을 축제','시아가 친구들을 불러 모았어. 공룡은 북을 치고 토끼는 노래했어. 이제 밤마다 다 같이 별빛 축제를 연대.']]
const read=()=>parkStore.get('bloom1',{events:[],votes:{},ends:[],levels:{},social:{}})
const save=d=>parkStore.set('bloom1',d)
const auto=()=>parkStore.get('autoBloom',true)
const flexible=[0,1,2,5,7,10,12,14,15,16,17,18,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35]
const label=g=>g>=50?SiaDay.labels[g-50]:g>=44?scenes[g-44][1]:names[g]
const level=g=>auto()&&flexible.includes(g)?(read().levels[g]??get('challenge',false)):get('challenge',false)
function log(g,h,errors,helps,total,first){
 if(g>=36&&g<44)return
 let d=read(),events=d.events
 let prev=events.slice().reverse().find(e=>e.g===g)
 if(auto()&&flexible.includes(g)){
 let up=!h&&!errors&&!helps&&prev&&!prev.h&&!prev.errors&&!prev.helps
 d.levels[g]=h?errors<3&&helps<2:!!up
 }
 events.push({g,h,errors,helps,total,first,date:new Date().toLocaleDateString('sv-SE'),next:levelText(d,g,h)})
 d.events=events.slice(-120)
 if(g>=44&&g<50)d.social[g-44]=true
 save(d)
}
function levelText(d,g,h){return !flexible.includes(g)?'기본':(auto()?(d.levels[g]??h):h)?'도전':'쉬움'}
function listen(t,force=false){
 if(!window.speechSynthesis||(!force&&!sound)||(familyMode&&quiet))return
 speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(t);u.lang='ko-KR';u.rate=.87;speechSynthesis.speak(u)
}
function report(){
 const d=read(),all=d.events,items=all.slice(-10),sum=k=>items.reduce((s,e)=>s+(e[k]||0),0),solo=items.filter(e=>!e.errors&&!e.helps).length
 const grouped=Array.from(new Set(items.slice().reverse().map(e=>e.g)))
 const helpGame=[...items].reverse().find(e=>e.errors>=2||e.helps)
 const suggestion=helpGame?'다음에는 '+label(helpGame.g)+'에서 “어떤 단서를 먼저 봤어?”라고 물어보고 함께 한 번 더 해 보세요.':items.length?'가장 기억나는 놀이를 아이가 직접 설명해 보게 해 주세요.':'놀이를 한 판 마치면 이곳에 첫 기록이 생겨요.'
 popup('<h2>🌱 성장 보고서</h2><div style="text-align:left;word-break:keep-all;line-height:1.55"><b>최근 '+items.length+'판 · 3D 놀이</b><p>다시 시도하거나 도움을 누르지 않고 완료한 놀이 '+solo+'판<br>다시 시도 '+sum('errors')+'회 · 도움 버튼 '+sum('helps')+'회</p><p>'+ (sum('total')?'퀴즈·미션 첫 시도 정답 '+sum('first')+' / '+sum('total')+'문항':'퀴즈·미션 첫 시도 기록은 아직 없어요.')+'</p><p>오늘 미션 '+SiaDay.plan().filter(i=>SiaDay.daily().marks.includes(i)).length+'/3 · 마음 놀이 '+Object.keys(d.social).length+'/6 · 생각 도장 '+Object.keys(get('taleIdeas',{})).length+'/36 · 결말 '+d.ends.length+'/3</p><div style="background:#e1f6ed;padding:12px;border-radius:16px">'+suggestion+'</div></div>')
 const table=document.createElement('div')
 for(let g of grouped){
 let a=items.filter(e=>e.g===g),last=a.at(-1),r=document.createElement('p')
 r.style.cssText='text-align:left;border-bottom:1px solid #bed9de;padding:6px 0;font-size:16px'
 r.textContent=label(g)+' · '+a.length+'판 · 다음 '+(flexible.includes(g)?level(g)?'도전':'쉬움':'기본')
 const sub=document.createElement('small');sub.style.display='block';sub.textContent=last.date+' 마지막 판 · 다시 시도 '+last.errors+'회 · 도움 '+last.helps+'회';r.append(sub);if(last.total)sub.append(' · 첫 정답 '+last.first+'/'+last.total);table.append(r)
 }
 pop.append(button('자동 난이도 '+(auto()?'켜짐':'꺼짐'),()=>{set('autoBloom',!auto());report()},'hot'))
 pop.insertAdjacentHTML('beforeend','<p style="font-size:15px">난이도가 바뀌는 놀이는 쉬움에서 두 판 연속 재시도와 도움 없이 마치면 도전으로 올라가요. 도전에서 한 판에 재시도 3회 또는 도움 2회면 다음 판은 쉬움이에요. 동산에서 직접 난이도를 고르면 자동이 꺼져요.</p>')
 pop.append(table)
 pop.insertAdjacentHTML('beforeend','<small>이 브라우저에서 업데이트 후 마친 기본 놀이 36개, 마음 놀이 6개, 오늘의 모험 5개의 최근 120판을 보관해요. 위 집계는 최근 10판이며 성장이나 발달을 평가하는 점수는 아니에요.</small><br>')
 pop.append(button('닫기',()=>{pop.close();if(location.hash==='#growth')home();else if(!location.hash)render()}))
 if(location.hash==='#growth')pop.oncancel=()=>home();pop.scrollTop=0
}
function openFork(j,done){
 let data=read(),[q,a,b,x,y]=forks[j]
 popup('<h2>'+ (j+1)+'장 · 내가 고르는 이야기</h2><p>'+q+'</p><small>어느 쪽을 골라도 좋아!</small><br>')
 ;[a,b].forEach((w,v)=>pop.append(button((v?'🤝 ':'🌟 ')+w,()=>{
 data.votes[j]=v;save(data);if(location.hash.startsWith('#book-')){let page=Number(location.hash.split('-')[1]);if(page%6===5){let output=document.querySelector('.textPage p');if(output)output.textContent=passage(Math.floor(page/6))||SiaTales.lines[SiaTales.order[page]]}}tone(820);SiaTales.spark()
 popup('<h2>'+w+'</h2><p>'+(v?y:x)+'</p>')
 listen(v?y:x)
 if(Object.keys(data.votes).length===6)ending()
 pop.append(button('계속하기',()=>{pop.close();done()},'hot'))
 pop.oncancel=done
 })))
 pop.append(button('🔊 듣기',()=>listen(q+'. '+a+'. '+b,true)),button('나중에',()=>{pop.close();done()}))
 pop.oncancel=done
 listen(q+'. '+a+'. '+b)
}
function passage(j){
 const d=read(),v=d.votes[j]
 if(v===undefined)return ''
 const score=Object.values(d.votes).reduce((a,b)=>a+b,0)
 if(j===5&&Object.keys(d.votes).length===6)return finales[score<3?0:score===3?1:2].join(' · ')
 return forks[j][3+v]||''
}
function ending(){
 const d=read(),score=Object.values(d.votes).reduce((a,b)=>a+b,0),k=score<3?0:score===3?1:2,[name,text]=finales[k]
 if(!d.ends.includes(k)){d.ends.push(k);save(d)}
 pop.insertAdjacentHTML('beforeend','<section style="background:#fff1ce;padding:14px;border-radius:18px;margin:12px auto"><h2>'+name+'</h2><p>'+text+'</p><b>모은 결말 '+d.ends.length+' / 3</b></section>')
 pop.append(button('🔊 결말 듣기',()=>listen(text,true)))
}
function paths(){
 const d=read(),w=wallet().won
 popup('<h2>📚 나의 결말</h2><p>한 장의 놀이 6개를 마치면 선택이 열려. 여섯 번 고르면 결말이 나타나!</p>')
 for(let j=0;j<6;j++){
 const [name,,ids]=SiaTales.chapters[j],left=ids.find(i=>!w[i]),v=d.votes[j]
 const b=button((j+1)+'장 · '+name+'<br><small>'+(left!==undefined?'이어 놀기 · '+names[left]:v===undefined?'선택하기':forks[j][v+1]+' · 다시 고르기')+'</small>',()=>{
 if(left!==undefined){pop.close();start(left)}else openFork(j,paths)
 });b.style.cssText='width:95%;margin:5px;font-size:17px';pop.append(b)
 }
 if(Object.keys(d.votes).length===6){
 ending()
 pop.insertAdjacentHTML('beforeend','<p>탐험 🌟과 우정 🤝 중 더 많이 고른 쪽으로 이야기가 이어져. 반반이면 무슨 일이 생길까?</p>')
 for(const k of d.ends)pop.append(button(finales[k][0],()=>{popup('<h2>'+finales[k][0]+'</h2><p>'+finales[k][1]+'</p>');pop.append(button('결말 목록',paths))}))
 }
 pop.append(button('닫기',()=>pop.close(),'hot'))
}
function decorate(i,go){
 const j=SiaTales.chapter(i),d=read(),ids=SiaTales.chapters[j][2],w=wallet().won
 if(!ids.every(k=>w[k]))return
 let next=go.onclick
 if(d.votes[j]===undefined){go.textContent='✨ 이야기 선택하기';go.onclick=()=>openFork(j,()=>{busy=false;if(Object.keys(read().votes).length===6){location.hash='book-35';return}next(go)})}
 else go.after(button('나의 결말',paths))
}
function menu(){
 let d=read()
 popup('<h2>💕 마음 놀이터</h2><p>친구가 하는 말을 듣고 내 마음을 전해 봐.</p>')
 scenes.forEach(([kind,title],j)=>{let b=button(['☂️','🌷','🚙','🌸','🧱','🎈'][j]+' '+title+'<br><small>'+kind+(d.social[j]?' · 완료 ✓':'')+'</small>',()=>{pop.close();location.hash='heart-'+j},d.social[j]?'':'hot');b.style.cssText='width:46%;min-height:79px;margin:4px;padding:5px;font-size:clamp(14px,3vw,18px)';pop.append(b)})
 pop.append(document.createElement('br'),button('동산으로',()=>{pop.close();home()}))
 pop.oncancel=()=>home()
}
return {passage,menu,scenes,decorate,paths,report,level,auto,log,listen,flexible,read}
})()
