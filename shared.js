(()=>{
let tmp={}
function get(k,d){try{return JSON.parse(localStorage.getItem('siaPark_'+k))??d}catch{return tmp[k]??d}}
function set(k,v){tmp[k]=v;try{localStorage.setItem('siaPark_'+k,JSON.stringify(v))}catch{}}
const today=()=>new Date(Date.now()+32400000).toISOString().slice(0,10)
function wallet(){return get('wallet',{stars:0,won:{},items:[],hat:''})}
function reward(k){let w=wallet();w.stars+=3;w.won[k]=(w.won[k]||0)+1;set('wallet',w)}
window.parkStore={get,set,wallet,reward,today}
let last=Date.now()
function check(){
 let now=Date.now(),limit=get('limit',0),date=today(),elapsed=get(date,0)
 if(!document.hidden&&limit){elapsed+=Math.min(2000,now-last);set(date,elapsed)}
 last=now
 let d=document.getElementById('parkBreak')
 if(limit&&elapsed>=limit*60000){
 if(!d){d=document.createElement('dialog');d.id='parkBreak';d.style='border:0;border-radius:24px;color:#293653;text-align:center;padding:30px;max-width:85vw';d.innerHTML='<h2>🌱 잠깐 쉬어요</h2><p>오늘 약속한 놀이 시간이 끝났어요.</p><button style="padding:14px;border-radius:16px">부모님과 10분 더 놀기</button>';d.oncancel=e=>e.preventDefault();d.querySelector('button').onclick=()=>{if(confirm('보호자님, 10분 더 허용할까요?')){set(date,Math.max(0,elapsed-600000));d.close()}};document.body.append(d)}
 if(!d.open)d.showModal()
 }else if(d?.open)d.close()
}
setInterval(check,1000);document.addEventListener('visibilitychange',()=>last=Date.now())
})()
