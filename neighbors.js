// Model coordinates: ground y=0, entrance faces +Z.
export const buildings=['경찰서','우체국','도서관','마트','교회']
export const colors=['#2754a3','#bd3348','#8051a7','#167b64','#b45533']
export function build(i,g,{obj,box,ball,pole,group,roof,door,pane,disk}){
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
