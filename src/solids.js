import * as T from 'three'
import {scene,ball,flat,bark,cube,rounded} from './core.js'
import {bank,brookBank,crossing,stream,station,height} from './map.js'
import {groundAt} from './walks.js'
import {abs,hypot} from './math.js'

const cell=.2,half=4096,key=(i,j)=>(i+half)*8192+j+half
const bridgeDeck=u=>.1275+.42*(1-(u/4.25)**2)

function deckAt(x,z){
 for(const b of [-5.1,25.31]){
  const u=x-stream(b)
  if(abs(z-b)<1.42&&abs(u)<4.25)return bridgeDeck(u)
 }
 const d=z-crossing.z
 if(abs(x-crossing.x)<2.2&&abs(d)<crossing.span/2)return .175+1.6*(1-(2*d/crossing.span)**2)
 if(abs(x-station.x)<14.5&&abs(z-station.z+4.13)<2.13)return .41
 return null
}
// Walking surface, including the bridges, doorsteps and railway platform.
export function footing(x,z){
 return Math.max(deckAt(x,z)??-Infinity,groundAt(x,z))
}
export function wet(x,z){
 return deckAt(x,z)===null&&Math.min(bank(x,z),brookBank(x,z))<-.12
}
// Rasterise every static piece that crosses the height of a walking person.
// Moving assemblies live in their own groups and are therefore left out.
export function solids(){
 const cells=new Set(),shapes=/^(Box|RoundedBox|Icosahedron|Dodecahedron|Cylinder|Cone)Geometry$/
 const m=new T.Matrix4(),inv=new T.Matrix4(),low=.45,high=1.65
 for(const mesh of scene.children){
  const {geometry:geo,material}=mesh
  if(!mesh.isInstancedMesh||material.transparent||geo===ball&&material===flat)continue
  if(geo!==cube&&geo!==rounded&&!shapes.test(geo.type))continue
  geo.computeBoundingBox()
  const {min,max}=geo.boundingBox,boxy=geo===cube||geo===rounded
  const cx=(min.x+max.x)/2,cy=(min.y+max.y)/2,cz=(min.z+max.z)/2
  const ex=(max.x-min.x)/2,ey=(max.y-min.y)/2,ez=(max.z-min.z)/2
  // Drooping branches surround each trunk, so keep a little distance there.
  const margin=material===bark||geo.parameters?.radialSegments===5?.3:.09
  for(let n=0;n<mesh.count;n++){
   m.fromArray(mesh.instanceMatrix.array,n*16)
   const e=m.elements
   const hy=abs(e[1])*ex+abs(e[5])*ey+abs(e[9])*ez
   const hx=abs(e[0])*ex+abs(e[4])*ey+abs(e[8])*ez+margin,hz=abs(e[2])*ex+abs(e[6])*ey+abs(e[10])*ez+margin
   const X=e[0]*cx+e[4]*cy+e[8]*cz+e[12],Y=e[1]*cx+e[5]*cy+e[9]*cz+e[13],Z=e[2]*cx+e[6]*cy+e[10]*cz+e[14]
   const wide=hx>1.6||hz>1.6,ground=footing(X,Z)
   if(!wide&&(Y+hy<ground+low||Y-hy>ground+high))continue
   if(Math.abs(m.determinant())<1e-12)continue
   inv.copy(m).invert()
   const q=inv.elements
   const sx=ex+margin/hypot(e[0],e[1],e[2]),sy=ey,sz=ez+margin/hypot(e[8],e[9],e[10])
   const lying=ey+margin/hypot(e[4],e[5],e[6])
   for(let i=Math.floor((X-hx)/cell);i<=Math.floor((X+hx)/cell);i++)for(let j=Math.floor((Z-hz)/cell);j<=Math.floor((Z+hz)/cell);j++){
    const k=key(i,j)
    if(cells.has(k))continue
    const x=(i+.5)*cell,z=(j+.5)*cell,g=wide?footing(x,z):ground
    // Clip a vertical line through this cell against the piece in its own axes.
    let a=g+low,b=g+high
    for(const [row,s,c] of [[0,sx,cx],[1,abs(q[5])>.02?sy:lying,cy],[2,sz,cz]]){
     const base=q[row]*x+q[row+8]*z+q[row+12]-c,d=q[row+4]
     if(abs(d)<1e-6){if(abs(base)>s)b=-Infinity;continue}
     const u=(-s-base)/d,v=(s-base)/d
     a=Math.max(a,Math.min(u,v));b=Math.min(b,Math.max(u,v))
    }
    if(a>b)continue
    if(!boxy){
     const y=(a+b)/2,u=(q[0]*x+q[4]*y+q[8]*z+q[12]-cx)/sx,v=(q[2]*x+q[6]*y+q[10]*z+q[14]-cz)/sz
     if(u*u+v*v>1)continue
    }
    cells.add(k)
   }
  }
 }
 const ring=Array.from({length:8},(_,i)=>[.24*Math.cos(i*Math.PI/4),.24*Math.sin(i*Math.PI/4)])
 const filled=(x,z)=>cells.has(key(Math.floor(x/cell),Math.floor(z/cell)))
 return {filled,size:cells.size,
  blocked:(x,z)=>wet(x,z)||filled(x,z)||ring.some(([u,v])=>filled(x+u,z+v))}
}
