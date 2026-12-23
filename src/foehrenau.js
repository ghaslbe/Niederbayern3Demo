import * as T from 'three'
import {scene,PI,sin,cos,abs,smooth,noise,r,canvas,texture,undisturbed,group,replica,shadeOnto,flush} from './core.js'
import {height} from './map.js'
import {angle,level,halt,plots,toWorld,lanes,border,mainLane,crossLane} from './foehrenau-plan.js'
import {grassAmount,closeUp} from './land.js'
import {pierce} from './craters.js'
import {house} from './house.js'
import {timberHome,farm,inn,mill,sails,wheat} from './village.js'
import {church,school,sign} from './church-school.js'
import {stationHouse,nameBoard} from './railway.js'
import {hut,platform,signpost,parkBench,lamppost,well} from './wayside.js'
import {pasture} from './cattle.js'
import {haystack,flowerBox} from './farm-school.js'

export const trees=[[-26,1],[-9,9.5],[9,2.5],[26,2],[40,1],[-41,2],[-41,17],[-22,34],[-24,20.5],[-9,21],[7.5,21.5],[24,20.5],[24,33],[40,17],[41,34],[-4.5,42],[17,44],[-30,34],[-40,31],[21,38]].map(p=>toWorld(...p))

// Lanes and yards as one see-through sheet lying on the terrain tiles. Its
// vertices coincide with theirs, so that it never floats or sinks.
const west=104,east=210,north=-96,south=-16,density=14
function lanePaint(){
 const w=(east-west)*density,h=(south-north)*density,ctx=canvas(w,h),image=ctx.createImageData(w,h)
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){
  const x=west+(i+.5)/density,z=north+(j+.5)/density,edge=border(x,z)
  if(edge>12)continue
  const t=lanes(x,z),bare=(1-grassAmount(x,z,t))*(1-smooth((edge-5)/7))
  if(bare<=.01)continue
  const medium=noise(x*2,z*2),fine=noise(x*7,z*7)
  const rut=1-smooth((abs(t-.64)+.087*medium-.06)/.215)
  const m=56*(noise(x*.45,z*.45)-.5)+39*(medium-.5)+39*(fine-.5)+r(-17,17)+20*(1-smooth(t/1.7))-rut*47,k=(i+j*w)*4
  image.data[k]=168+m;image.data[k+1]=119+m;image.data[k+2]=76+m*.8;image.data[k+3]=255*bare
 }
 ctx.putImageData(image,0,0)
 ctx.scale(density,density);ctx.translate(-west,-north)
 return ctx
}
function laneSheet(ctx){
 const w=east-west,d=south-north
 const geo=new T.PlaneGeometry(w,d,w,d).rotateX(-PI/2).translate((east+west)/2,0,(south+north)/2),pos=geo.attributes.position
 for(let i=0;i<pos.count;i++)pos.setY(i,height(pos.getX(i),pos.getZ(i))-.008)
 geo.computeVertexNormals()
 const material=new T.MeshLambertMaterial({map:texture(ctx),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1.5,polygonOffsetUnits:-1.5})
 const sheet=new T.Mesh(geo,pierce(closeUp(material,w)))
 sheet.receiveShadow=true;scene.add(sheet)
}
const builders=[()=>{house();hut()},farm,mill,()=>inn('Bahnhofswirt'),null,church,school]
export function foehrenau(){
 let wings
 undisturbed(()=>{
  flush()
  const paint=lanePaint()
  shadeOnto(paint,()=>{
   group(halt.x,level,halt.z,angle,()=>{
    stationHouse();platform()
    plots.forEach(({kind,plain,u,v,a},i)=>group(u,0,v,a,()=>replica(100+i,()=>{
     if(plain){timberHome(false);for(const s of [-1,1])flowerBox(s*2.2,2.75,2.75,1.3)}
     else builders[kind]()
    })))
    wheat(28,41)
    // Life around the crossing and along both lanes.
    group(3.6,0,21,0,well)
    group(-2.6,0,14,.4,()=>signpost(['Bahnhof','Waldweiler','Kirche','Mühle']))
    for(const [u,v,a] of [[-3.2,20.6,2.4],[2.5,9.3,-PI/2],[-26,19.6,PI],[9.5,19.4,PI]])group(u,0,v,a,parkBench)
    for(const [u,v] of [[-35,1],[-12,1],[12,-1],[27,1],[34,-1]])group(u,0,crossLane(u)+2*v,v>0?PI:0,lamppost)
    for(const v of [8,26,38])group(mainLane(v)+2,0,v,-PI/2,lamppost)
    pasture(-27.6,.1,2.35,1.2,2);group(-31,0,2,0,()=>haystack(1));group(24,0,42,.4,()=>haystack(.85))
   })
   flush()
   const {x,z,turn}=plots[2]
   nameBoard('FÖHRENAU',halt)
   sign(x+2.86*sin(turn),level+3.27,z+2.86*cos(turn),3.69,.75,'SCHULE','#ffedb9','#20433e',turn)
   wings=sails(plots[4],level)
  })
  laneSheet(paint)
 })
 return wings
}
