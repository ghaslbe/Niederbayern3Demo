import {PI,TAU,sin,cos,r,tint,undisturbed,box,soft,cyl,beam,rod,hoop,put,group,metal,wood,lit,flat,cone} from './core.js'
import {brass,iron,oak,dark,edge} from './house.js'
import {panel,lettering} from './ornaments.js'
import {orbAt} from './furniture.js'

const black=0x202126,red=0xb32c20,green=0x164537,ivory=0xffdf9a,steel=0x9aa1a5
function buffers(x,s){for(const k of [-1,1]){cyl(x,1.02,k*.76,.09,.42,steel,metal,0,0,PI/2);cyl(x+s*.2,1.02,k*.76,.21,.05,steel,metal,0,0,PI/2)}hoop(x+s*.08,.93,0,.09,.022,steel,0,0,0);hoop(x+s*.18,.82,0,.09,.022,steel,0,PI/2);hoop(x+s*.12,.7,0,.09,.022,steel)}
function plate(x,y,z,w,h,text,bg='#7b2018',font='bold 150px Georgia'){for(const s of [-1,1])group(x,y,0,s>0?0:PI,()=>{box(0,0,z-.012,w+.06,h+.06,.02,brass,metal);panel(0,0,z+.004,w,h,lettering(text,'#ffdf9a',bg,font))})}
export function engineDetails(){
 undisturbed(()=>{
  buffers(3.83,1)
  for(const s of [-1,1]){
   // Lower head lamps, cylinders and the exposed valve gear.
   box(3.62,1.62,s*.78,.24,.34,.26,black,metal);cyl(3.76,1.62,s*.78,.115,.05,ivory,lit,0,0,PI/2);hoop(3.78,1.62,s*.78,.12,.02,brass,0,PI/2)
   for(const x of [1.98,2.96])cyl(x,.96,s*.99,.285,.07,brass,metal,0,0,PI/2);for(let i=0;i<6;i++)cyl(3.03,.96+.2*sin(i*TAU/6),s*.99+.2*cos(i*TAU/6),.022,.05,steel,metal,0,0,PI/2)
   rod([1.95,.96,s*1.03],[1.1,.92,s*1.03],.04,steel,metal);box(1.18,.93,s*1.04,.2,.2,.13,steel,metal);rod([2.5,1.28,s*1.04],[.4,1.2,s*1.06],.028,steel,metal);beam([.55,1.4,s*1.1],[.35,.85,s*1.1],.07,steel,metal)
   // Steam pipes, sandpipes, steps, rivets and the running-board edge.
   rod([2.62,2.6,s*.72],[2.62,1.2,s*.96],.075,black,metal);rod([.57,2.88,s*.3],[1.35,.45,s*.86],.024,brass,metal);rod([-.89,2.8,s*.3],[-1.35,2.3,s*.9],.02,brass,metal)
   for(const y of [.62,.95])box(-2.6,y,s*1.16,.5,.05,.22,iron,metal);for(const x of [-2.82,-2.38])box(x,.82,s*1.14,.04,.55,.04,iron,metal)
   box(.28,1.27,s*1.15,6.4,.07,.03,red,metal);for(let i=0;i<22;i++)cyl(-2.7+i*.29,1.18,s*1.12,.018,.02,brass,metal,PI/2)
   for(let i=0;i<14;i++)for(const y of [1.42,2.38])cyl(-3.45+i*.137,y,s*1.17,.016,.015,brass,metal,PI/2)
   for(let i=0;i<6;i++){const x=-1.3+i*.9;rod([x,2.25,s*.88],[x,2.1,s*.86],.022,brass,metal)}
   // Driver and fireman lean out of the cab.
   const x=s>0?-2.15:-2.95;orbAt(x,2.72,s*1.12,.2,.25,.17,s>0?0x24365c:0x7b3b2a);orbAt(x,3.06,s*1.18,.135,.15,.13,0xf0b083);orbAt(x+.13,3.05,s*1.18,.035,.03,.035,0xe59868);cyl(x,3.17,s*1.18,.145,.075,0x1c2330,flat);box(x+.13,3.14,s*1.18,.12,.02,.18,0x1c2330,flat);rod([x+.1,2.8,s*1.2],[x+.38,2.5,s*1.24],.05,0xffe6bf,flat);orbAt(x+.4,2.49,s*1.24,.055,.05,.055,0xf0b083)
   box(3.45,2.55,s*.95,.5,1,.05,black,metal);beam([3.2,3.05,s*.95],[3.7,3.05,s*.95],.04,brass,metal)
  }
  // Smokebox door, number, whistle, safety valves and generator.
  hoop(3.55,2.11,0,.6,.035,steel,0,PI/2);for(let i=0;i<8;i++){const a=i*TAU/8;box(3.57,2.11+.6*sin(a),.6*cos(a),.05,.13,.09,steel,metal,-a)}for(const y of [1.86,2.36])box(3.57,y,.36,.04,.07,.5,steel,metal);rod([3.62,2.11,0],[3.62,1.9,.16],.022,steel,metal)
  group(3.605,2.6,0,PI/2,()=>{box(0,0,0,.62,.22,.03,brass,metal);panel(0,0,.02,.56,.17,lettering('1742','#ffdf9a','#7b2018','bold 200px Georgia'))})
  cyl(-1.42,3.18,.2,.045,.34,brass,metal);cyl(-1.42,3.38,.2,.075,.09,brass,metal);for(const z of [-.12,.12]){cyl(-.2,3.08,z,.06,.28,brass,metal);cyl(-.2,3.25,z,.08,.05,steel,metal)}
  put(cone,metal,2.45,3.78,0,.46,.2,.46,black,PI);hoop(2.45,3.4,0,.32,.035,brass,PI/2);cyl(1.55,3.1,-.35,.16,.4,steel,metal,0,0,PI/2)
  for(const x of [-3.2,-2.5,-1.9])box(x,3.78,0,.06,.05,2.5,iron,metal);soft(-2.54,3.83,0,.7,.1,.8,iron,metal);box(-1.51,2.95,.5,.03,.5,.5,0x9fc0cc,metal);box(-1.51,2.95,-.5,.03,.5,.5,0x9fc0cc,metal)
  plate(-2.55,1.96,1.235,.66,.29,'S 1742')
  plate(.95,2.02,.905,1.9,.23,'WALDWEILER','#164537','bold 80px Georgia')
  // Red cowcatcher bars and brake hose.
  for(let i=-4;i<=4;i++)beam([3.8,.78,i*.22],[4.12,.24,i*.17],.045,red,metal);beam([4.12,.24,-.72],[4.12,.24,.72],.06,red,metal);rod([3.86,1.05,.35],[3.98,.7,.38],.03,0x17120f,flat)
 })
}
export function tenderDetails(){
 undisturbed(()=>{
  buffers(-1.82,-1)
  for(const s of [-1,1]){
   box(0,1.78,s*1.125,3.3,1,.02,brass,metal);box(0,1.78,s*1.137,3.2,.9,.02,green,metal);for(let i=0;i<17;i++)for(const y of [1.17,2.34])cyl(-1.68+i*.21,y,s*1.13,.017,.02,brass,metal,PI/2)
   for(const y of [.55,.85])box(-1.45,y,s*1.13,.42,.05,.2,iron,metal);rod([-1.75,1.2,s*1.2],[-1.75,2.4,s*1.2],.022,brass,metal);box(1.2,1.03,s*1.13,.7,.34,.2,black,metal)
   for(const x of [-1.16,1.16]){box(x,.62,s*.98,.5,.2,.14,iron,metal);for(let i=0;i<4;i++)box(x,.76+i*.045,s*.98,.72-i*.13,.035,.12,steel,metal)}
  }
  plate(0,1.8,1.152,1.6,.42,'K. Bay. Sts. B.','#164537','bold 88px Georgia')
  for(const z of [-.35,.35])rod([-1.9,1.15,z],[-1.9,2.5,z],.02,iron,metal);for(let i=0;i<5;i++)rod([-1.9,1.3+i*.25,-.35],[-1.9,1.3+i*.25,.35],.018,iron,metal)
  cyl(-1.35,2.66,.5,.22,.16,iron,metal);rod([1.1,2.6,-.5],[.25,3,-.3],.025,edge);box(1.3,2.52,-.55,.34,.04,.26,steel,metal,0,.2,.3);rod([-1.3,2.85,-.8],[1.3,2.85,-.8],.025,iron,metal)
 })
}
export function coachDetails(color,number){
 undisturbed(()=>{
  buffers(4.02,1);buffers(-4.02,-1)
  for(const s of [-1,1]){
   for(let j=-3;j<=3;j++){
    const x=j*1.04
    // Curtains, travellers and door hardware for every compartment.
    for(const k of [-1,1])box(x+k*.29,2.66,s*1.305,.12,.82,.02,tint(number%2?0x9b2f2c:0x2f6b4f,.95,1.08),flat);box(x,3.02,s*1.307,.7,.09,.02,number%2?0x9b2f2c:0x2f6b4f,flat)
    if((j*5+number*3+(s>0?1:0))%4){orbAt(x+.03*j,2.36,s*1.292,.17,.17,.02,[0x35618e,0x693459,0x5e7339,0x954324][(j+3+number)%4]);orbAt(x+.03*j,2.62,s*1.295,.105,.13,.022,0xe5a77b);orbAt(x+.03*j,2.72,s*1.302,.12,.07,.022,[0x4b2c1c,0x8e491c,0x27303a][(j+4)%3])}
    box(x+.52,1.78,s*1.175,.035,.62,.03,dark);cyl(x+.42,1.8,s*1.19,.028,.05,brass,metal,PI/2);rod([x+.47,2.12,s*1.23],[x+.47,2.6,s*1.27],.014,brass,metal)
   }
   for(const y of [.62,.95])box(0,y,s*1.24,7.4,.05,.2,oak);for(let i=0;i<9;i++)box(-3.6+i*.9,.8,s*1.17,.045,.5,.045,iron,metal)
   rod([-2.2,.72,s*.9],[-1.2,.42,s*.9],.03,iron,metal);rod([-1.2,.42,s*.9],[1.2,.42,s*.9],.03,iron,metal);rod([1.2,.42,s*.9],[2.2,.72,s*.9],.03,iron,metal)
   box(0,3.38,s*1.27,7.75,.05,.08,brass,metal)
   // Red tail lamps, gangway rails and end steps.
   for(const k of [-1,1])rod([s*3.98,1.35,k*.62],[s*3.98,3.1,k*.62],.025,brass,metal);box(s*3.9,3,0,.12,.24,.24,black,metal);cyl(s*3.97,3,0,.08,.03,number%2?0xff4a34:ivory,lit,0,0,PI/2);for(let i=0;i<5;i++)rod([s*3.98,1.3+i*.36,.82],[s*3.98,1.3+i*.36,1.06],.015,iron,metal)
  }
  plate(0,1.74,1.19,1.5,.22,'WALDWEILER – PASSAU',number%2?'#742f26':'#164537','bold 66px Georgia')
  plate(-3.12,1.74,1.19,.24,.26,number%2?'3':'2','#e0b25d','bold 420px Georgia')
  box(0,.72,0,1.5,.36,.7,black,metal);for(const x of [-1.5,1.6])cyl(x,.72,.2,.2,.9,black,metal,0,0,PI/2)
  for(let i=0;i<9;i++)box(-3.6+i*.9,3.62,0,.05,.03,2.72,iron,metal);for(const x of [-3,-1,1,3]){cyl(x,3.86,.0,.1,.22,brass,metal);put(cone,metal,x,4.01,0,.17,.1,.17,black)}
  for(const [x,w,c] of [[-2.55,.6,0x8a4a26],[-.45,.7,0x35618e],[2.35,.55,0x7b3b2a]])if(number%2){soft(x,3.9,.62,w,.28,.42,c,flat);for(const s of [-1,1])box(x+s*w*.28,3.9,.62,.045,.3,.44,brass,metal)}
 })
}
