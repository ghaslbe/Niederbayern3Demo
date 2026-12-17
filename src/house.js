import {doorLeaf,PI,TAU,r,pick,tint,cos,sin,hypot,group,put,soft,box,cyl,lump,rod,beam,hoop,log,shade,wood,metal,rock,lit,bark,tile,flat,cone,cube} from './core.js'
const oak=0x875030, dark=0x512d1d, edge=0xb4703b, iron=0x393336, brass=0xe6a43e
const shingle=[0xa45837,0x90412b,0x9c5035,0xb56542,0x884331,0xc3784a,0x834533,0xa65c42]
function roof(length,run,eave,rise,rows,cols,palette=shingle){
 const angle=Math.atan2(run,rise),len=hypot(run,rise),w=length/cols,h=len/rows
 for(const s of [-1,1])group(0,0,0,s===1?0:PI,()=>{
  box(0,eave+rise/2,run/2,length,len,.14,dark,wood,-angle)
  for(let i=0;i<rows;i++){
   let x=-length/2
   for(let j=0;j<cols+(i%2);j++){
    const width=i%2&&(j===0||j===cols)?w*.5:w
    const t=(i+.44)/rows
    const y=eave+rise*t+.12+r(0,.028),z=run*(1-t)+.075
    soft(x+width/2,y,z+r(-.026,.026),width-.006,h*1.25,.098,tint(pick(palette)),tile,-angle-.135,r(-.03,.03),r(-.025,.025))
    if(r(0,1)<.084)for(let k=0;k<6;k++)
      lump(x+r(.03,width),y+.078+r(0,.05),z+r(-.08,.06),r(.04,.115),.044,.076,tint(0x869034))
    x+=width
   }
  }
  beam([-length/2,eave-.08,run],[length/2,eave-.08,run],.17,oak)
  for(let j=0;j<2;j++){
   const x=(j-.5)*length
   beam([x,eave-.14,run+.09],[x,eave+rise+.12,0],.17,edge)
   cyl(x+.093,eave-.06,run-.02,.046,.03,iron,metal,0,0,PI/2)
  }
 })
 for(let j=0;j<cols;j++){
  const x=(j+.5)*w-length/2
  soft(x,eave+rise+.175,0,w-.008,.21,.42,tint(palette===shingle ? 0xc67646 : palette[0]),tile,0,0,r(-.03,.03))
 }
}
function windowFrame(x,y,z,width=1.12,height=1.06,shutters=true){
 group(x,y,z,0,()=>{
  box(0,0,0,width+.2,height+.2,.08,0x301b15)
  box(0,0,.063,width,height,.07,0xffbb4a,lit)
  for(const s of [-1,1]){
   box(s*(width/2+.037),0,.12,.095,height+.16,.14,dark)
   beam([-width/2-.16,s*height/2,.13],[width/2+.16,s*height/2,.13],.13,edge,wood,.21)
   box(s*width/6,0,.12,.043,height,.055,dark)
   if(shutters)group(s*(width/2+.38),0,.07,s*.13,()=>{
    for(let i=-1;i<=1;i++)soft(i*.168,0,0,.166,height+.06,.083,tint(0x587673))
    for(const k of [-1,1]){
     box(0,k*height*.34,.06,.52,.085,.05,0x39504c)
     box(-s*.18,k*height*.34,.1,.24,.048,.03,iron,metal)
    }
   })
  }
  box(0,0,.124,width,.052,.054,dark)
 })
}
function masonry(x,y,z,w,h,d){
 soft(x,y,z,w,h,d,tint(pick([0x998883,0x817570,0xb39e89,0x776b66])),rock,0,r(-.045,.045),r(-.032,.032))
}
function gable(length,half,y,dy){
 for(let side of [-1,1])group(side*length*.5,0,0,side*PI/2,()=>{
  for(let j=0;j<9;j++){
   const v=(j+.5)/9
   box(0,y+v*dy,0,half*2*(1-v)+.14,dy/9+.005,.13,tint(oak))
  }
  for(const s of [-1,1])beam([s*half,y,.13],[0,y+dy,.13],.145,dark)
  beam([-half,y,.12],[half,y,.12],.19,edge)
  box(0,y+dy*.46,.14,.17,dy*.96,.17,dark)
 })
}
function banner(){
 group(-1.18,-.055,3.44,0,()=>{
  rod([-.51,2.49,0],[.51,2.49,0],.046,brass,metal)
  for(let s of [-1,1]){
   lump(.52*s,2.49,0,.078,.078,.078,brass,metal)
   rod([s*.31,2.49,0],[s*.31,2.49,-1.23],.035,iron)
  }
  for(let i=-14;i<=14;i++){
   const x=i*.025, h=1.37-Math.abs(x)*.63,z=.05*cos(x*18)
   const silk=Math.abs(i)>=13?0xfac25e:0x155395
   box(x,2.49-h/2,z,.026,h,.04,silk,flat)
   box(x,2.49-h+.024,z+.024,.026,.046,.024,brass)
   if(Math.abs(i)<10)box(x,1.88,z+.027,.026,.67*(1-Math.abs(i)/10),.018,0xffce61,flat)
  }
 })
}
export function house(){
 shade(0,0,7.3,4.2,.98);shade(0,1.86,5.7,1.35,.96)
 box(-1.91,1.54,0,5.14,2.97,3.98,0x402419)
 for(let s of [-1,1])group(0,0,s*2,s===1?0:PI,()=>{
  const length=s===1?5.2:9,start=-4.5,count=Math.round(length/.29)
  for(let i=0;i<count;i++){
   const x=start+(i+.5)*length/count
   soft(x,1.63,0,length/count-.004,2.54,r(.14,.21),tint(0xb67544,.7,1.24))
  }
  for(let i=0;i<length/.68;i++)masonry(start+.32+.68*i,.205,.01,.675,.41,.42)
  beam([start,.47,.12],[start+length,.47,.12],.17,dark)
  beam([-4.63,2.76,.11],[4.63,2.76,.11],.27,dark)
  for(let x of [-4.45,4.45,s*.74,-s*1.27]){
   soft(x,1.57,.14,.27,2.83,.3,oak)
   masonry(x,.25,.16,.46,.49,.5)
   for(let y of [.61,2.51]){
    box(x,y,.14,.306,.122,.33,iron,metal)
    cyl(x,y,.317,.033,.025,brass,metal,PI/2)
   }
  }
  for(let i=-6;i<=6;i++)box(i*.72,2.93,.19,.15,.18,.89,oak,wood,.54)
  if(s<0){windowFrame(2.72,1.62,.12);windowFrame(-1.35,1.58,.12)}
 })
 group(-4.51,0,0,-PI/2,()=>{
  for(let j=-6;j<=6;j++)box(j*.305,1.66,0,.30,2.62,.15,tint(0xaa663c))
  for(let j=-3;j<=3;j++)masonry(j*.59,.23,0,.58,.46,.48)
  for(let s of [-1,1])beam([s*1.85,.54,.12],[s*1.13,1.41,.12],.14,dark)
  windowFrame(0,1.69,.13)
 })
 gable(9,2.15,2.87,1.56)
 roof(10,2.58,2.79,1.89,10,27)
 // Projecting window bay
 group(-2.87,0,2.44,PI/2,()=>{
  box(0,1.44,0,1.12,2.77,2.85,dark)
  for(let i=-5;i<=5;i++)soft(-.57,1.57,i*.25,.16,2.38,.246,tint(0xac6c41))
  for(const s of [-1,1]){
   box(-.6,1.57,s*1.35,.27,2.48,.24,oak)
   box(-.04,1.55,s*1.36,1.04,2.42,.09,oak)
   masonry(-.6,.24,s*1.35,.4,.48,.42)
   beam([-.76,2.27,1.31*s],[-.76,2.82,.82*s],.12,dark)
  }
  gable(1.37,1.48,2.72,1.16)
  roof(2.49,1.76,2.53,1.38,7,8)
 })
 for(let i=-2;i<=2;i++)masonry(-2.87+i*.54,.235,3.03,.53,.46,.39)
 windowFrame(-2.87,1.62,3.1,1.26,1.05)
 box(-2.87,.86,3.37,1.65,.28,.35,dark)
 for(let i=-1;i<=1;i++)box(-2.87+i*.68,.87,3.557,.055,.32,.052,iron,metal)
 for(let i=0;i<44;i++){
  const x=r(-3.64,-2.1),y=r(.99,1.16)
  lump(x,y,3.37,.13,.105,.15,tint(0x638432))
  lump(x,y+.105,r(3.23,3.51),.052,.064,.055,pick([0xff5221,0xffdd85,0xf93218]),flat)
 }
 group(-.27,0,2.18,0,()=>{
  box(0,1.39,0,1.58,2.3,.14,0x271812)
  for(const s of [-1,1])box(.71*s,1.39,.12,.14,2.31,.2,edge)
  doorLeaf(0,-.63,.085,()=>{
  for(let i=-3;i<=3;i++)soft(i*.18,1.39,.085,.176,2.12,.1,tint(0x77412a))
  for(const s of [-1,1]){
   box(-.29,1.43+s*.67,.17,.72,.093,.063,iron,metal)
   for(let x of [-.54,-.27,.02])cyl(x,1.43+s*.67,.21,.024,.021,brass,metal,PI/2)
  }
  hoop(.39,1.39,.236,.087,.019,brass);box(.39,1.48,.19,.08,.19,.055,iron)
  })
  for(let i=0;i<2;i++)soft(0,.086+i*.163,.81-i*.38,1.73,.182,.49,tint(0x90796a),rock)
  shade(0,.6,1.55,1)
  group(.98,1.99,.53,0,()=>{
   rod([0,.66,-.48],[0,.66,0],.04,iron);hoop(0,.47,0,.115,.021,iron);box(0,.56,0,.04,.22,.04,iron)
   put(cone,metal,0,.296,0,.215,.15,.215,iron)
   box(0,.02,0,.265,.4,.265,0xffde76,lit)
   for(let s of [-1,1])for(let t of [-1,1])box(s*.14,.021,t*.14,.029,.44,.029,iron,metal)
   box(0,-.207,0,.36,.065,.36,iron,metal)
  })
 })
 banner()
 for(let s of [-1,1])beam([2.57+1.82*s,1.93,2.09],[2.57+1.12*s,2.72,2.09],.176,oak)
 for(let row=0;row<3;row++)for(let i=0;i<5-row%2;i++){
  const x=1.22+i*.68+(row%2)*.34,y=.497+.6*row
  log([x,y,-1.89],[x,y,r(1.64,1.98)],r(.32,.346))
  shade(x,1.5,.87,1.2)
 }
 for(let j=0;j<5;j++)box(4.44,.52+j*.39,0,.12,.31,4,oak)
 group(-1.64,0,-.57,0,()=>{
  for(let j=0;j<7;j++){
   for(let s of [-1,1]){
    masonry(s*.22,4.14+j*.235,0,.45,.232,.83)
   }
  }
  for(let s of [-1,1]){
   masonry(0,5.81,s*.406,1.07,.24,.24);masonry(s*.418,5.81,0,.23,.24,.6)
  }
  box(0,5.76,0,.65,.1,.67,0x1d1415)
 })
}
export {roof,windowFrame,gable,masonry,oak,dark,edge,iron,brass}
