import * as T from 'three'
import {scene,C} from './core.js'
import {height,bank,brookBank,railClearance} from './map.js'
import {nearCastleRoad} from './castle-routes.js'
import {grassAmount} from './land.js'
import {pierce} from './craters.js'
import {sin,cos,smooth,hypot} from './math.js'

// Dense turf around the walker only. Tufts keep their place in the world while
// the patch follows along, and shrink towards its edge so none pop into view.
const step=.36,reach=36,count=(2*reach+1)**2
const hash=(i,j)=>{const s=Math.sin(i*127.1+j*311.7)*43758.5453;return s-Math.floor(s)}
function tuft(){
 const pos=[],colors=[],normals=[]
 for(let i=0;i<9;i++){
  const a=i*2.4,d=.03+.15*((i*7)%9)/9,x=d*cos(a),z=d*sin(a),h=.17+.17*((i*5)%7)/7,w=.011,b=a+1.2,lx=.09*cos(a),lz=.09*sin(a)
  const mid=[x+lx*.35,h*.6,z+lz*.35],p=[[x-w*cos(b),0,z-w*sin(b)],[x+w*cos(b),0,z+w*sin(b)],[mid[0]+w*.7*cos(b),mid[1],mid[2]+w*.7*sin(b)],[mid[0]-w*.7*cos(b),mid[1],mid[2]-w*.7*sin(b)],[x+lx,h,z+lz]]
  for(const k of [0,1,2,0,2,3,3,2,4]){pos.push(...p[k]);const l=.34+p[k][1]*2.9;colors.push(l,l,l*.9);normals.push(0,1,0)}
 }
 const g=new T.BufferGeometry()
 for(const [n,v] of [['position',pos],['color',colors],['normal',normals]])g.setAttribute(n,new T.Float32BufferAttribute(v,3))
 return g
}
export function meadow(world){
 const mesh=new T.InstancedMesh(tuft(),pierce(new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})),count)
 mesh.frustumCulled=false;mesh.receiveShadow=true;mesh.visible=false;scene.add(mesh)
 const greens=[0x7e9a35,0x93a746,0x66832c,0xb3a650,0x86a03c].map(c=>C(c)),cache=new Map(),m=new T.Matrix4(),q=new T.Quaternion(),up=new T.Vector3(0,1,0),p=new T.Vector3(),s=new T.Vector3()
 let ci=Infinity,cj=Infinity
 function cell(i,j){
  const k=i*65536+j
  let c=cache.get(k)
  if(c===undefined){
   const a=hash(i,j),b=hash(j+91,i-37),x=(i+a)*step,z=(j+b)*step
   const free=bank(x,z)>.25&&brookBank(x,z)>.25&&railClearance(x,z)>.3&&!nearCastleRoad(x,z)&&!world.filled(x,z)
   const g=free?grassAmount(x,z):0,y=g>.25?height(x,z):0
   c=g>.25&&y<34?{x,y:y-.02,z,size:(.55+.75*b)*smooth(g*1.1),a:a*6.28,c:Math.floor(hash(i+5,j)*5)}:null
   if(cache.size>60000)cache.clear()
   cache.set(k,c)
  }
  return c
 }
 return {
  hide(){mesh.visible=false},
  follow(x,z){
   mesh.visible=true
   const i0=Math.round(x/step),j0=Math.round(z/step)
   if(Math.abs(i0-ci)+Math.abs(j0-cj)<2)return
   ci=i0;cj=j0
   let n=0
   for(let i=-reach;i<=reach;i++)for(let j=-reach;j<=reach;j++){
    const d=hypot(i,j)/reach
    if(d>=1)continue
    const c=cell(i0+i,j0+j)
    if(!c)continue
    const k=c.size*smooth((1-d)*3.2)
    m.compose(p.set(c.x,c.y,c.z),q.setFromAxisAngle(up,c.a),s.set(k,k,k))
    mesh.setMatrixAt(n,m);mesh.setColorAt(n,greens[c.c]);n++
   }
   mesh.count=n;mesh.instanceMatrix.needsUpdate=true;if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true
  }
 }
}
