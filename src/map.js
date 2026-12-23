import {grade} from './castle-routes.js'
import {northPeak} from './north.js'
import {lanes,yards,plateau,endLane,toWorld} from './foehrenau-plan.js'
import {abs,hypot,sin,cos,smooth,noise} from './math.js'
export const sites=[
 {name:'Holzfällerhütte',x:0,z:0,turn:0,az:-.444,y:2.2,radius:5},
 {name:'Bauernhof',x:-23,z:-7,turn:.42,az:-.1,y:2.3,radius:4.7},
 {name:'Windmühle',x:21,z:-10,turn:-.5,az:-.89,y:3.7,radius:3.7},
 {name:'Wirtshaus',x:11,z:18,turn:-.87,az:-1.37,y:2.7,radius:4.3},
 {name:'Wassermühle',x:-24,z:19,turn:0,az:-.88,y:2.8,radius:5},
 {name:'Dorfkirche',x:-1,z:-19.5,turn:0,az:-.64,y:6.4,radius:5.7,key:'K',size:23,tilt:.368},
 {name:'Schulhaus',x:11.2,z:-20.25,turn:0,az:-.34,y:2.7,radius:5.2,key:'L',size:16,tilt:.505}
]
export {castle} from './castle-routes.js'
export const crags=[[-14.6,-7.84,2.57],[-16.3,7.8,2.43],[10.61,-4.95,1.26],[-3.9,16.51,2.08],[17.31,9.52,2.89],[25.5,4.7,2.21],[-20,12,2.9],[-7,26,2.54],[-21,35,3.8],[-46,12,4],[-48,38,3.1],[30,25,4.1],[39,13,2.6],[48,29,4.8],[29,-30,3.8],[15,-37,4.4],[-18,-27,4.65],[-51,-22,4.3],[-32,-40,4.9],[5,46,3.85],[8,37,2.81],[43,-17,4.2],[-9,-72,3.4],[-49,49,4.4]]
// Positive Z is south. The same stepped profile drives bed, banks and water.
export const crossing={x:4,z:112,span:28}
export const falls=[{z:214,rise:18,run:4},{z:241,rise:25,run:5}]
export const source=falls[1].z+38
export const trailEnd=falls[0].z-7
export function waterLevel(z){
 let y=-.202
 for(const f of falls)y+=f.rise*smooth((z-f.z)/f.run)
 return y
}
export function stream(z){
 if(z>74){
  const u=z-falls[0].z
  const alpine=-30+5*sin((u+4)*.079)+2*sin((u+112)*.154)+6*sin(u*.048)*smooth(-u/36)
  if(z>=94)return alpine
  return stream(74)+(alpine-stream(74))*smooth((z-74)/20)
 }
 const bend=smooth((Math.abs(z-19)-3)/16)
 return -30.29+bend*(5.72*sin((z-19)*.103)+1.62*sin((z-19)*.37))
}
export function width(z){
 const channel=2.26+.32*sin((z-19)*.35)+.17*sin((z-19)*.69)
 if(z<falls[0].z-24)return channel
 const pool=(centre,span)=>smooth(1-abs(z-centre)/span)
 return (channel+1.1*smooth((z-falls[0].z+24)/16)+5*pool(trailEnd,12)+3*pool(falls[1].z-6,9)+10*pool(source-15,15))*smooth((source-z)/6)
}
export function riverAxis(x){
 const d=x-crossing.x
 return crossing.z+smooth(abs(d)/37)*(8*sin(d*.039)+3.6*sin(d*.086))
}
export const riverWidth=x=>10.5+1.6*sin((x-4)*.068)+1.2*sin((x-4)*.15)
export const riverBank=(x,z)=>abs(z-riverAxis(x))-riverWidth(x)
export const bank=(x,z)=>Math.min(abs(x-stream(z))-width(z),riverBank(x,z))
export function southLane(z){
 const inn=3.45+2.49*cos((z-9)*.271)+.026*(z-18)
 if(z<47)return inn
 const approach=crossing.x+7*sin((z-49)*.081)*smooth((93-z)/15)
 if(z<crossing.z)return inn+(approach-inn)*smooth((z-47)/13)
 const t=(z-crossing.z-crossing.span/2)/(trailEnd-crossing.z-crossing.span/2)
 return crossing.x-25*smooth(t)+6*sin(t*9)*smooth(t*5)*smooth((1-t)*5)
}
export const roadEnd=208
export function millLane(x){
 const lane=25.31+1.53*sin((x+30)*.26)*smooth(abs(x+30)/8)
 return lane+(westLane(x)-lane)*smooth((-x-49)/36)
}
export function eastLane(x){
 const bend=smooth((x-29)/34)
 return 3.36+1.17*sin(x*.28)*(1-bend)+bend*(13*sin(.047*x)-.32*(x-50)+4*sin(.11*x))
}
// The lane from Föhrenau ends where it meets the trading road.
for(let v=20;v<70;v+=.1){const [x,z]=toWorld(0,v);if(z>=eastLane(x)){endLane(v);break}}
export function westLane(x){
 // Skirt the farm's vegetable beds before descending to the bridge.
 const lane=-1.55-.87*sin((x+15)*.59)+.135*(x+14)
 if(x<-42){
  const d=-x-42
  return -5.1+smooth(d/29)*(14*sin(d*.058)-.39*d+5*sin(d*.13))
 }
 if(x>=-24.8)return lane+(1.32-lane)*smooth((-x-17.8)/7)
 return 1.32-6.42*smooth((-x-24.8)/5.65)
}
export const northLane=z=>-7.86+1.76*sin(z*.42-2.63)+.17*Math.max(z,-47)-2.84*smooth(1-abs(z+4)/6)
export const schoolLane=x=>-11.31+.39*sin(x*.37)
// Distance to each lane is measured across its local slope, to keep both wheel tracks parallel.
export function track(x,z){
 const a=z*.42-2.63
 const dx=(x-northLane(z))/Math.sqrt(1+(.74*cos(a)+.17)**2)
 const fork=(z-8.28+.84*sin(x*.52))/Math.sqrt(1+.19*cos(x*.52)**2)
 const west=(z-westLane(x))/Math.sqrt(1+((westLane(x+.25)-westLane(x-.25))*2)**2)
 const east=(x-14.86+3.09*sin(.28*z)+.181*z)/Math.sqrt(1+(.865*cos(.28*z)+.181)**2)
 const inn=(x-southLane(z))/1.08
 const mill=abs(z-millLane(x))+Math.max(0,x+14.28)
 const bend=abs(x+10.06+.335*(z-10)+1.47*sin((z-9)*.36))+Math.max(0,5.87-z,z-26.32)
 const square=z< -8&&z> -21?Math.min(
  abs(z-schoolLane(x))+Math.max(0,-11-x,x-sites[6].x),
  abs(x-sites[5].x)+Math.max(0,z+11,-14-z),
  abs(x-sites[6].x)+Math.max(0,z+11,-18.3-z)):Infinity
 return Math.min(square,lanes(x,z),abs(dx)+Math.max(0,z-9),
  abs(fork)+Math.max(0,-x-5.55,x-11.94),
  abs(west)+Math.max(0,x+8.46),
  abs(east)+Math.max(0,z-8.56,-z-6.7),
  abs(inn)+Math.max(0,7.88-z,z-trailEnd),mill,bend,
  abs(z+28)+Math.max(0,-x-15,x-1),
  abs(z-7.5)+Math.max(0,-x-10.28,x+5.88),
  abs(z-eastLane(x))/Math.sqrt(1+((eastLane(x+.25)-eastLane(x-.25))*2)**2)+Math.max(0,12.57-x))
}
function innPath(x,z){
 return abs((x-11)*.645+(z-18)*.764)*1.58+Math.max(0,x-8.67,1.93-x)-.86
}
export function yard(x,z){
 const hut=Math.max(abs(x+1.05)*.81-6.1,abs(z-2.5)-3.08,hypot((x+1.12)*.66,z-2.28)-4.21)
 return Math.min(hut,yards(x,z),
  Math.max(abs(x+1)-2.4,abs(z+13)-1.74),
  Math.max(abs(x-11.2)-4.96,abs(z+15.3)-2.68),Math.abs(x+1.54)*1.61+Math.max(0,5.6-z,z-8.8)-.63,innPath(x,z),hypot((x+23.12)*.74,z-21.62)-3.99,hypot((x+22)*.76,z+5.46)-3.92,
  hypot((x-20)*.78,z+8.25)-3.78,hypot(x-9.95,(z-19.15)*.91)-4.77)
}
export function clearing(x,z){
 return Math.min(Math.max(abs(x+1)-5.25,abs(z+18.6)-7.4),
  Math.max(abs(x-11.2)-6.3,abs(z+18.65)-6.55),innPath(x,z)-1.12,hypot(x+24,z-19)-7.43,Math.max(abs(x)-7,abs(z-1.58)-5.9),
  hypot(x+23,z+7)-7.52,hypot(x-21,z+10)-7.45,
  hypot(x-11,z-18)-7.97,Math.max(abs(x-24.8)-4.88,abs(z+5.22)-3.15))
}
// Each spur has its own bearing and length. Stagger the peaks in depth
// and leave the saddles open between the three massifs.
export const southLimit=505
const summits=[
 // x, z, altitude, slope across the ridge, slope along it, bearing
 [-210,260,55,1.08,.68,-.58],[-82,254,63,1.36,.79,.55],
 [18,284,72,1.26,.89,-.32],[122,247,57,1.18,.74,.72],[224,305,74,1.17,.73,-.24],
 [-181,337,89,1.16,.83,.44],[-52,322,81,1.34,.83,-.46],
 [86,363,94,1.25,.78,.26],[185,390,68,1.12,.84,-.32],
 [-225,465,99,1.2,.82,-.7],[-111,411,109,1.3,.89,.45],[-78,435,81,1.05,.94,-.44],
 [7,479,115,1.28,.94,-.31],[52,458,78,1.18,.95,.8],[148,447,100,1.24,.94,-.35],[247,489,105,1.32,.82,.39]
].map(([x,z,h,across,along,a])=>({x,z,h,across,along,c:cos(a),s:sin(a)}))
function alps(x,z){
 const u=x+18*(noise(x*.032,z*.028)-.5)+5*(noise(x*.108,z*.1)-.5)
 const v=z+23*(noise(x*.022,z*.033)-.5)+6*(noise(x*.075,z*.088)-.5)
 let ridge=0
 for(const p of summits){
  const a=u-p.x,b=v-p.z
  if(abs(a)>145||abs(b)>145)continue
  const side=(a*p.c-b*p.s)*p.across,along=(a*p.s+b*p.c)*p.along
  ridge=Math.max(ridge,p.h-Math.sqrt(side*side+along*along))
 }
 const floor=12+15*noise(u*.013,v*.018)+6*noise(u*.034,v*.028)
 const rock=1-abs(2*noise(.061*u,.037*v)-1)
 const scree=noise(x*.26,z*.23)-.5
 return Math.max(ridge,floor)+smooth((ridge-12)/32)*(12*rock+5*scree+1.8*(noise(x*.65,z*.58)-.5))
}

// Run the smaller streams down the gaps between spurs. The renderer and
// the channel cut use the same centre line, water level and bank width.
export const tributaries=[
 {x:-134,end:318,drift:15,phase:1.9,size:1.8},
 {x:62,end:335,drift:-16,phase:.4,size:2.1},
 {x:159,end:302,drift:34,phase:4.7,size:1.65}
].map(b=>({...b,start:riverAxis(b.x)}))
export function brookX(b,z){
 const d=z-b.start
 return b.x+b.drift*smooth(d/(b.end-b.start))+smooth(d/26)*(9*sin(d*.054+b.phase)+3.6*sin(d*.138+b.phase)+1.2*sin(d*.241))
}
export function brookWidth(b,z){
 return (b.size+.31*sin(z*.23+b.phase)+.26*cos(z*.11)+1.8*smooth((z-b.end+13)/9))*smooth((b.end-z)/5)
}
export function brookLevel(b,z){
 const d=z-b.start
 return -.202+3*smooth((d-12)/66)+10*smooth((d-56)/84)+6*smooth((z-b.end+60)/47)
}
function cutBrooks(x,z,y){
 for(const b of tributaries){
  if(z<b.start||z>b.end+9||abs(x-b.x)>abs(b.drift)+42)continue
  const d=abs(x-brookX(b,z))-brookWidth(b,z)
  if(d>=24)continue
  const level=brookLevel(b,z)
  const bed=level-.68+.97*smooth((d+.97)/1.27)
  const side=smooth((d-.3)/23)
  const blend=smooth((z-b.start)/6)*smooth((b.end+9-z)/9)
  const carved=bed+(y-bed)*side
  y+=(carved-y)*blend*(carved>y?smooth(riverBank(x,z)/3):1)
 }
 return y
}
export function brookBank(x,z){
 let nearest=Infinity
 for(const b of tributaries){
  if(z>=b.start&&z<=b.end)nearest=Math.min(nearest,abs(x-brookX(b,z))-brookWidth(b,z))
 }
 return nearest
}
function countryside(x,z,shore){
 const path=z<45&&abs(x)>30
 const lane=path?(x<0?westLane(x):eastLane(x)):0
 const verge=path?abs(z-lane):100
 const pasture=3+14*noise(x*.016,z*.017)+7*noise(x*.032,z*.034)+3*noise(x*.063,z*.081)
 const roadway=3.6+3.1*sin(x*.064)+2.4*sin(x*.105)**2
 const cut=(1-smooth((verge-2)/23))*smooth((abs(x)-30)/15)
 let y=pasture+(roadway-pasture)*cut
 // The floodplain is low on both banks. Fold the meadows into gently
 // rolling foothills before bringing in the sharper alpine ridges.
 const south=z-crossing.z
 const foothills=z-falls[0].z
 if(south>-74){
  const meadow=1.6+5*noise(x*.022,z*.026)+2*noise(x*.056,z*.04)
  y+=(meadow-y)*smooth((south+74)/46)
  const rise=smooth((south-23)/93)
  y+=rise*(6+12*noise(x*.016,z*.02)+4*noise(x*.045,z*.038))
  if(foothills> -39){
   const rock=alps(x,z)
   const spurs=10*sin(x*.067)+6*sin(x*.13)
   const ridge=smooth((foothills+23+spurs)/75)
   y+=(rock-y)*ridge
   y*=1-smooth((z-southLimit)/75)
   y-=.55*Math.max(0,z-southLimit)*smooth((z-southLimit)/40)
  }
 }
 if(z>40&&z<trailEnd+9){
  const approach=(1-smooth((abs(x-southLane(z))-2.3)/14))*smooth((z-40)/16)*(1-smooth((z-trailEnd)/9))
  y+=(1.2+.65*sin(z*.12)-y)*approach
 }
 const bankRise=waterLevel(z)+.202
 // The upper terraces have to meet the lip of each waterfall.
 if(bankRise>0&&z<source+20){
  const shelf=1-smooth((shore-3)/26)
  y+=Math.max(0,bankRise+2-y)*shelf*smooth((source+20-z)/16)
 }
 const valley=smooth((shore-.2)/(23-8*smooth((foothills+34)/24)))
 const channel=bankRise+(y-bankRise)*valley
 return channel+(y-channel)*smooth((z-source)/18)-.91*smooth((.19-shore)/.91)*(1-smooth((z-source)/2))
}
export const station={x:1,z:-32}
export function railZ(x){
 const d=Math.max(0,abs(x)-45)
 return -40-.39*d*smooth(d/58)
}
export function railHeight(x){
 return 5.2*smooth((abs(x)-52)/73)
}
export function railClearance(x,z){
 return Math.min(abs(z-railZ(x))-2.3,Math.max(abs(x-station.x)-15,abs(z-station.z)-4.5))
}
// Keep the near embankment low enough to see the rolling stock.
export function railTreeGap(x,z){
 const d=railZ(x)-z
 return railClearance(x,z)<2.9||(d>=0&&d<25+4*sin(x*.13))
}
export function height(x,z){
 if(z> -25&&(x>78&&x<265&&z<92||x<0&&x> -130&&z>174&&z<396))return grade(x,z,terrain(x,z))
 if(z> -20)return terrain(x,z)
 const clearance=railClearance(x,z)
 const bed=x>60?plateau(x,z,terrain(x,z)):terrain(x,z)
 let y=bed
 if(clearance<=36&&bank(x,z)>=.2){
  const blend=smooth((clearance-.7)/(z<railZ(x)?35:13))
  y+=(railHeight(x)-bed)*(1-blend)*smooth((bank(x,z)-.2)/2.3)
 }
 return z< -91&&x< -38&&x> -208?grade(x,z,northPeak(x,z,y)):y
}
function terrain(x,z){
 const shore=bank(x,z)
 if(shore<.19&&z<=source){
  const bed=waterLevel(z)+.202-.91*smooth((.19-shore)/.91)
  return z>90&&z<135?cutBrooks(x,z,bed):bed
 }
 const distance=hypot(x,z)
 const outer=smooth((distance-34)/47)
 if(outer===1){
  const y=countryside(x,z,shore)
  return z>90&&z<350?cutBrooks(x,z,y):y
 }
 const far=smooth((distance-28)/28)
 const hills=smooth(clearing(x,z)/4.3)*smooth((shore-.19)/2.6)*(1+far*2.35)
 const local=hills*(.115+1.7*noise(x*.2,z*.2)+.18*noise(x*.77,z*.77))*smooth((track(x,z)-.48)/2.85)
 return outer===0?local:local+(countryside(x,z,shore)-local)*outer
}
