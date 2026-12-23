import * as T from 'three'
import {scene,PI,TAU,sin,cos,canvas,texture,group,put,box,soft,cyl,rod,beam,hoop,shade,wood,rock,metal,lit,flat,ball,cone,tint} from './core.js'
import {sites} from './map.js'
import {roof,gable,windowFrame,masonry,oak,edge,dark,brass,iron} from './house.js'
import {door,planters} from './village.js'
import {churchDetails} from './ornaments.js'
import {schoolDetails} from './farm-school.js'

const plaster=0xffefcf,trim=0xe7b673,copper=0x37786b,slate=0x414844
export function sign(x,y,z,w,h,text,color,bg,turn=0){
 const ctx=canvas(768,Math.round(768*h/w))
 const height=ctx.canvas.height
 ctx.fillStyle=bg;ctx.fillRect(0,0,768,height)
 ctx.lineWidth=7;ctx.strokeStyle=color;ctx.strokeRect(7,7,754,height-14)
 ctx.fillStyle=color;ctx.textAlign='center';ctx.textBaseline='middle'
 ctx.font='bold '+Math.min(126,height*.73)+'px Georgia'
 ctx.fillText(text,384,height*.54,720)
 const face=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:texture(ctx)}))
 face.position.set(x,y,z);face.rotation.y=turn;scene.add(face)
}
// Arch outlines are built on the facade's local XY plane.
function arch(y,r,z,color,material){
 for(let i=0;i<16;i++){
  const a=PI*i/16,b=PI*(i+1)/16
  beam([r*cos(a),y+r*sin(a),z],[r*cos(b),y+r*sin(b),z],.126,color,material)
 }
}
function stainedGlass(){
 box(0,2.88,.038,1.08,2.12,.084,slate)
 cyl(0,3.94,.04,.54,.093,slate,flat,PI/2)
 for(let i=-1;i<=1;i++){
  const x=i*.309
  for(let j=0;j<5;j++)box(x,2.117+j*.407,.098,.26,.359,.04,
   [0x5099b2,0xffbc53,0xb34139,0xf5df9c][(j+Math.abs(i)*2)%4],lit)
 }
 cyl(0,4,.113,.397,.05,0xf7a53c,lit,PI/2)
 hoop(0,4,.15,.25,.049,slate)
 box(0,3.34,.182,.06,2.14,.051,slate);box(0,3.91,.182,.97,.073,.06,slate)
 for(const s of [-1,1])box(s*.586,2.88,.11,.14,2.17,.16,trim,rock)
 arch(3.96,.586,.11,trim,rock)
 box(0,1.77,.12,1.51,.19,.32,plaster,rock)
}
function clock(){
 cyl(0,0,0,.92,.123,slate,metal,PI/2)
 cyl(0,0,.071,.827,.054,0xfde5b1,lit,PI/2)
 hoop(0,0,.112,.856,.051,brass)
 for(let j=0;j<12;j++){
  const a=j*TAU/12
  box(.684*sin(a),.684*cos(a),.116,.055,j%3===0?.216:.137,.043,iron,metal,0,0,-a)
 }
 beam([-.345,.23,.153],[.09,-.06,.153],.083,iron,metal)
 beam([-.104,-.098,.16],[.451,.42,.16],.062,iron,metal)
 cyl(0,0,.194,.09,.08,brass,metal,PI/2)
}
function steeple(){
 box(0,5.51,0,3.53,11.06,3.53,plaster,rock)
 box(0,.35,0,3.76,.75,3.76,0xa59486,rock)
 for(const [h,w] of [[5.6,3.76],[8.65,3.83],[10.98,3.92],[11.19,4.08]]){
  box(0,h,0,w,.192,w,trim,rock)
 }
 for(let side=0;side<4;side++)group(0,0,0,side*PI/2,()=>{
  for(const s of [-1,1])box(s*1.52,5.76,1.783,.28,10.43,.107,trim,rock)
  group(0,9.82,1.799,0,clock)
  box(0,6.96,1.811,1.12,1.59,.131,iron)
  cyl(0,7.73,1.81,.56,.14,iron,flat,PI/2)
  arch(7.73,.63,1.871,trim,rock)
  for(const s of [-1,1])box(s*.62,6.94,1.87,.142,1.61,.14,trim,rock)
  for(let i=0;i<9;i++)box(0,6.31+i*.179,1.915,1.05,.094,.16,oak,wood,-.32)
 })
 // Turn a curved copper roof profile, then follow it with raised standing seams.
 const profile=[[2.32,11.27],[1.68,11.55],[1.3,11.84],[1.29,12.02],[1.83,12.61],
  [1.95,13.07],[1.88,13.54],[1.62,13.96],[1.14,14.32],[.55,14.76],[.24,15.17],[.12,15.64]]
 const points=new T.SplineCurve(profile.map(([r,y])=>new T.Vector2(r,y))).getPoints(40)
 const dome=new T.LatheGeometry(points,48)
 put(dome,metal,0,0,0,1,1,1,copper)
 for(let j=0;j<12;j++){
  const a=j*TAU/12
  const seam=points.map(({x,y})=>[(x+.012)*sin(a),y,(x+.012)*cos(a)])
  for(let i=1;i<seam.length;i++)rod(seam[i-1],seam[i],.028,0x235346,metal)
 }
 hoop(0,11.98,0,1.29,.073,brass,PI/2)
 put(ball,metal,0,15.72,0,.326,.34,.326,brass)
 rod([0,15.78,0],[0,17.33,0],.083,brass,metal)
 rod([-.51,16.76,0],[.51,16.76,0],.084,brass,metal)
}
export function church(){
 shade(0,.15,5.47,6.98,.96)
 box(0,2.97,-.46,6.32,6.01,8.52,plaster,rock)
 box(0,.36,-.46,6.56,.81,8.66,0xa59687,rock)
 box(0,5.66,-.46,6.6,.24,8.74,trim,rock)
 for(const s of [-1,1]){
  group(s*3.17,0,-.46,s*PI/2,()=>{
   for(const x of [-2.7,0,2.7])group(x,0,0,0,stainedGlass)
   for(const x of [-4.02,-1.36,1.36,4.02]){
    box(x,3.19,.043,.33,5.19,.24,trim,rock)
    box(x,.74,.09,.57,.53,.42,0xc3ac8e,rock)
   }
  })
  group(s*2.43,0,3.809,0,stainedGlass)
 }
 group(0,0,-.46,PI/2,()=>{
  gable(8.52,3.16,5.89,2.58)
  roof(9.26,3.67,5.62,3.04,13,24)
 })
 group(0,0,4.2,0,steeple)
 door(5,0,6.03,0x704126)
 arch(2.46,.86,6.096,trim,rock)
 put(new T.CircleGeometry(.79,24,0,PI),wood,0,2.46,6.078,1,1,1,dark)
 cyl(0,4.27,6.01,.53,.12,0xffbd50,lit,PI/2)
 hoop(0,4.27,6.1,.55,.084,brass)
 for(let i=0;i<4;i++)box(0,4.27,6.133,.06,1.04,.044,dark,wood,0,0,i*PI/4)
 for(const s of [-1,1]){
  group(s*3.26,0,6.55,0,()=>{
   for(let j=-2;j<=2;j++)masonry(j*.66,.32,0,.65,.66,.48)
   box(0,.69,0,3.47,.128,.61,0xbeb3a4,rock)
   planters(.1,.878,0)
  })
 }
 churchDetails()
}
export function school(){
 const tiles=[0xac4932,0xb7553d,0xc6613a,0x963c2b]
 shade(0,0,7.08,4.75,.97)
 box(0,2.58,0,9.81,5.25,5.24,0xffd692,rock)
 box(0,.4,0,9.95,.87,5.37,0x9b8a78,rock)
 for(const s of [-1,1]){
  group(0,0,s*2.64,s===1?0:PI,()=>{
   for(const x of [-4.78,-1.25,1.25,4.78])box(x,2.94,0,.2,4.45,.14,oak)
   for(const y of [.86,2.82,5.01])box(0,y,.034,10.11,.154,.212,dark)
   for(const x of [-3.88,-2.16,2.16,3.88]){
    windowFrame(x,1.82,.05,1.06,1.33,false)
    windowFrame(x,3.94,.05,1.06,1.38,false)
    if(s===1)planters(x,1.03,.31)
   }
   windowFrame(0,4.26,.04,1.12,.85,false)
  })
  group(s*4.92,0,0,s*PI/2,()=>{
   for(const y of [1.86,3.93])windowFrame(0,y,0,1.17,1.32,true)
  })
 }
 door(6,0,2.731,0x38625c)
 gable(9.83,2.64,5.14,2.01)
 roof(10.98,3.22,4.95,2.31,11,26,tiles)
 box(-3.31,6.92,-.94,.76,2.73,.73,0x9b4f37,rock)
 box(-3.31,8.26,-.94,.93,.25,.92,dark,rock)
 // An open bell cote above the entrance.
 box(0,7.31,0,1.62,.21,1.35,dark)
 for(const s of [-1,1])for(const k of [-1,1])box(s*.57,7.92,k*.49,.14,1.18,.14,oak)
 cyl(0,8.29,0,.047,.55,iron,metal)
 put(cone,metal,0,7.99,0,.33,.47,.33,brass)
 hoop(0,7.77,0,.351,.061,brass,PI/2)
 put(ball,metal,0,7.669,0,.082,.14,.082,iron)
 put(new T.ConeGeometry(1.34,.94,4),metal,0,8.94,0,1,1,1,copper,0,PI/4)
 for(const s of [-1,1]){
  const x=s*3.43
  shade(x,5.52,1.84,.77)
  for(const k of [-1,1])box(x+k*.93,.25,5.52,.17,.51,.51,dark)
  soft(x,.52,5.52,2.58,.15,.68,oak)
  box(x,.91,5.22,2.58,.34,.108,edge)
  for(let i=0;i<6;i++)box(s*5.38,.49,3.13+i*.83,.14,.98,.14,tint(oak))
  for(const y of [.29,.74])box(s*5.38,y,5.22,.11,.12,4.29,edge)
 }
 // Chalk hopscotch squares leave the centre of the path clear.
 for(let i=0;i<6;i++)for(const d of i===2||i===4?[-.31,.31]:[0]){
  const x=1.77+d,z=4.07+.62*i
  for(const s of [-1,1]){
   box(x+s*.296,.016,z,.032,.018,.59,0xffefd6,flat)
   box(x,.016,z+s*.296,.59,.018,.032,0xffefd6,flat)
  }
 }
 schoolDetails(tiles)
}
export function civicBuildings(){
 const parish=sites[5],schoolhouse=sites[6]
 group(parish.x,0,parish.z,0,church)
 group(schoolhouse.x,0,schoolhouse.z,0,school)
 sign(schoolhouse.x,3.27,schoolhouse.z+2.86,3.69,.75,'SCHULE','#ffedb9','#20433e')
}
