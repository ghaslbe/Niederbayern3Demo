import {smooth,sin,cos} from './math.js'
import {northTrail} from './north.js'

// The same surveyed centre lines set the terrain, woodland clearance and paving.
export const castle={name:'Schloss Falkenstein',x:-68,z:365,y:63,az:-2.57,tilt:.63,size:62,key:'N'}
export const lake={name:'Schloss am See',x:187,z:36,y:9,az:-.38,tilt:.59,size:69,key:'J'}
export const approach=[[-14.9,185,1.06],[-23,185,1.3],[-32,185,1.6]]
export const valley=[[-47,185,1.6],[-56,185,3],[-71,184,6],[-86,188,9],[-97,196,11],[-105,209,12],[-108,225,13],[-107,239,14],[-106,252,15],[-112,267,17],[-112,279,18],[-105,296,18],[-103,305,18],[-103,312,18]]
export const stairs=[[-103,312,18],[-76,312,27],[-76,322,27],[-103,322,36],[-103,333,36],[-76,333,45],[-68,333,45],[-68,352,52],[-68,355,52]]
export const lakeRoad=[[90,-22.79,2.05],[98,-16,3.8],[105,-5,6],[110,10,7.5],[112,26,8],[115,41,7],[120,46,6],[124,46,6]]
export const islandRoad=[[166,46,6],[187,46,6],[187,34.5,6]]
export const roads=[approach,valley,lakeRoad,islandRoad,northTrail]
const grid=new Map()
for(const path of [...roads,stairs])for(let i=1;i<path.length;i++){
 const [x,z,y]=path[i-1],[u,v,h]=path[i],dx=u-x,dz=v-z,len=Math.hypot(dx,dz)
 const segment={x,z,y,dx,dz,len,dh:h-y,flight:(path===stairs||path===northTrail)&&h!==y}
 for(let a=Math.floor((Math.min(x,u)-10)/10);a<=Math.floor((Math.max(x,u)+10)/10);a++)
 for(let b=Math.floor((Math.min(z,v)-10)/10);b<=Math.floor((Math.max(z,v)+10)/10);b++){
  const k=a*1000+b
  if(!grid.has(k))grid.set(k,[])
  grid.get(k).push(segment)
 }
}
function nearest(x,z){
 const segments=grid.get(Math.floor(x/10)*1000+Math.floor(z/10))
 if(!segments)return
 let best=100,result,total=0,sum=0
 for(const s of segments){
  const a=x-s.x,b=z-s.z,t=Math.max(0,Math.min(1,(a*s.dx+b*s.dz)/(s.len*s.len)))
  const d=(a-t*s.dx)**2+(b-t*s.dz)**2
  if(d>=100)continue
  const f=s.flight?Math.max(0,Math.min(1,(t*s.len-2)/(s.len-4))):t
  const distance=Math.sqrt(d),level=s.y+s.dh*f
  const w=(1-smooth((distance-3)/6))**2/Math.max(.001,distance-3)**2
  total+=w
  sum+=w*level
  if(d<best){best=d;result={distance,level}}
 }
 if(result&&result.distance>3.1&&total)result.level=sum/total
 return result
}
export function shore(x,z){
 const a=(x-lake.x)/58,b=(z-lake.z)/40
 return Math.hypot(a,b)+.042*sin(b*6+a*2)+.034*cos(a*7-b*4)
}
export function nearCastleRoad(x,z){
 return (x>115&&x<260&&z> -18&&z<90&&shore(x,z)<1.07)||
  (x> -50&&x< -30&&Math.abs(z-185)<5)||(nearest(x,z)?.distance<5)
}
export function grade(x,z,y){
 if(x>115&&x<260&&z> -18&&z<90){
  const d=shore(x,z),island=Math.hypot((x-lake.x)/30,(z-lake.z)/22)
  const bed=6-4*smooth((island-.81)/.26)+4*smooth((d-.87)/.16)
  y+=(bed-y)*(1-smooth((d-1.04)/.16))
 }
 if(z>338&&z<395&&x< -35&&x> -103){
  const edge=Math.max(Math.abs(x+68)-21,Math.abs(z-365)-12)
  y+=(52-y)*(1-smooth(edge/11))
 }
 const road=nearest(x,z)
 if(road){
  const weight=1-smooth((road.distance-3.1)/5.8)
  y+=(road.level-y)*weight
 }
 return y
}
