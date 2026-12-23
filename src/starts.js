import {sites,station,track} from './map.js'
import {plots,halt} from './foehrenau-plan.js'
import {castle,lake,roads,stairs} from './castle-routes.js'
import {sin,cos,hypot} from './math.js'

// Buildings a walk can start from. The radius keeps large castles from
// losing against a small house whose centre happens to be closer. Tall or
// wide buildings need more room to come into view: near, or reach by road.
const buildings=[
 ...sites.map(({name,x,z,turn})=>({name,x,z,turn,radius:4,near:name==='Dorfkirche'?10.5:7})),
 {name:'Bahnhof',...station,turn:0,radius:6,near:10},{...halt,radius:6,near:10},
 ...plots.map(({kind,name,x,z,turn})=>({name,x,z,turn,radius:4,near:kind===5?10.5:7})),
 {...castle,radius:24,reach:30,grand:true},{...lake,radius:28,reach:63,grand:true}
]
export function nearestBuilding({x,z}){
 const distance=b=>hypot(b.x-x,b.z-z)-b.radius
 return buildings.reduce((a,b)=>distance(b)<distance(a)?b:a)
}
// Prefer the lane straight ahead of the door, then look further to each side.
function villageLane({x,z,turn,near=7},free){
 for(let i=0;i<32;i++){
  const a=turn+(i%2?1:-1)*Math.ceil(i/2)*.2
  for(let d=near+3;d>=near;d-=.25){
   const p=[x+sin(a)*d,z+cos(a)*d]
   if(track(...p)<.7&&free(...p))return p
  }
 }
}
function castleRoad(b,free){
 let best=Infinity,found
 for(const road of [...roads,stairs])for(let i=1;i<road.length;i++){
  const [x,z]=road[i-1],[u,v]=road[i],n=Math.ceil(hypot(u-x,v-z))
  for(let k=0;k<=n;k++){
   const p=[x+(u-x)*k/n,z+(v-z)*k/n],miss=Math.abs(hypot(p[0]-b.x,p[1]-b.z)-b.reach)
   if(miss<best&&free(...p)){best=miss;found=p}
  }
 }
 return found
}
// Start on a path beside the building nearest to the camera, facing it.
export function startNear(view,free=()=>true){
 const building=nearestBuilding(view)
 const [x,z]=(building.grand?castleRoad:villageLane)(building,free)??villageLane(sites[3],free)
 return {building,x,z,az:Math.atan2(x-building.x,z-building.z)}
}
// Closest spot on any lane, castle road or stair, looking along it and as far
// as possible in the direction of travel.
export function nearestPath(x,z,az=0,free=()=>true){
 let best=Infinity,found=null
 const roadside=[]
 for(const road of [...roads,stairs])for(let i=1;i<road.length;i++){
  const [a,b]=road[i-1],[c,d]=road[i],n=Math.ceil(hypot(c-a,d-b))
  for(let k=0;k<=n;k++)roadside.push([a+(c-a)*k/n,b+(d-b)*k/n])
 }
 for(const [u,v] of roadside){const d=hypot(u-x,v-z);if(d<best&&free(u,v)){best=d;found=[u,v]}}
 search:for(let d=0;d<Math.min(best,420);d+=1)for(let i=0,n=Math.max(1,Math.round(d*4));i<n;i++){
  const a=i*2*Math.PI/n,u=x+d*sin(a),v=z+d*cos(a)
  if(track(u,v)<.6&&free(u,v)){found=[u,v];break search}
 }
 if(!found)return null
 const [u,v]=found,on=(p,q)=>free(p,q)&&(track(p,q)<1.1||roadside.some(([a,b])=>hypot(a-p,b-q)<1.1))
 let view=az,score=-Infinity
 for(let i=0;i<24;i++){
  const a=i*Math.PI/12;let d=0
  while(d<9&&on(u-sin(a)*(d+1),v-cos(a)*(d+1)))d++
  const s=d+1.5*cos(a-az);if(s>score){score=s;view=a}
 }
 return {x:u,z:v,az:view}
}
