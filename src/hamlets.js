import {height,bank,brookBank,railClearance,track,crossing} from './map.js'
import {nearCastleRoad,shore,castle} from './castle-routes.js'
import {vacant} from './foehrenau-plan.js'
import {hypot,abs} from './math.js'

// Dry, open ground away from roads, rails, water and both castles.
export function meadowAt(x,z,gap=1){
 return bank(x,z)>gap&&brookBank(x,z)>gap&&railClearance(x,z)>gap&&track(x,z)>1.6+gap&&!nearCastleRoad(x,z)&&
  !(x>112&&x<264&&z>-22&&z<94&&shore(x,z)<1.12)&&!(abs(x-crossing.x)<6&&abs(z-crossing.z)<20)&&hypot(x-castle.x,z-castle.z)>34&&vacant(x,z,gap)
}
// Rise across a circle, used to keep farm buildings off steep slopes.
export function relief(x,z,radius){
 let low=Infinity,high=-Infinity
 for(let i=0;i<9;i++){const a=i*Math.PI/4,d=i===8?0:radius,y=height(x+d*Math.cos(a),z+d*Math.sin(a));low=Math.min(low,y);high=Math.max(high,y)}
 return high-low
}
const wishes=[
 ['alm',-60,168,6],['alm',52,150,6],['alm',-128,150,6],['alm',118,178,6],['alm',34,186,6],
 ['farm',74,58,8],['farm',-88,42,8],['farm',-96,-52,8],['farm',62,-84,8],
 ['barn',46,84,5],['barn',-58,86,5],['barn',94,-60,5],['barn',-132,-14,5],['barn',138,-62,5],['barn',-30,-92,5],
 ['poppies',92,78,7],['wheat',-104,66,7],['wheat',58,-60,7],['cabbages',-74,-44,7],['poppies',-120,20,7],['wheat',88,8,7],['cabbages',88,48,7],['poppies',-54,-100,7],
 ['sheep',-72,112,7],['sheep',72,120,7],['sheep',-46,62,7],['sheep',112,-92,7],['sheep',-150,60,7],
 ['cows',36,134,7],['cows',-112,128,7],['cows',-70,60,7],['cows',150,118,7],['cows',36,-110,7],
 ['hay',-30,146,6],['hay',62,92,6],['hay',-92,92,6],['hay',-120,-70,6],['hay',120,140,6],
 ['orchard',96,30,7],['orchard',-78,20,7],['orchard',-66,-74,7],['orchard',40,66,7],
 ['chapel',-44,130,4],['chapel',64,34,4],['chapel',-150,-46,4],
 ['stand',-58,40,2],['stand',84,-34,2],['stand',26,90,2],['stand',-100,166,2],['stand',148,-20,2],
 ['ruin',-140,100,7],['camp',22,160,4],['camp',-88,-100,4],['kiln',-104,0,4]
]
export const hamlets=[]
for(const [kind,wx,wz,radius] of wishes){
 let best,score=Infinity
 for(let d=0;d<=26;d+=2)for(let i=0;i<(d?14:1);i++){
  const x=wx+d*Math.cos(i*.449),z=wz+d*Math.sin(i*.449)
  if(hypot(x,z)<50||!meadowAt(x,z,radius)||hamlets.some(h=>hypot(h.x-x,h.z-z)<h.radius+radius+3))continue
  const s=relief(x,z,radius)*3+d*.12
  if(s<score){score=s;best={kind,x,z,radius}}
 }
 if(best&&relief(best.x,best.z,radius)<radius*.55)hamlets.push(best)
}
export const cultivated=(x,z)=>hamlets.some(h=>hypot(h.x-x,h.z-z)<h.radius+2.6)
