import * as T from 'three'
import {scene,C,V} from './core.js'
import {southLimit,roadEnd} from './map.js'
import {isStone} from './walks.js'
import {startNear} from './starts.js'
import {footing,solids} from './solids.js'
import {sin,cos,hypot,PI} from './math.js'

const eye=1.64,stride=.78
function skyDome(){
 const uniforms={day:{value:1},time:{value:0},haze:{value:C(0xd6e3ea)}}
 const sky=new T.Mesh(new T.SphereGeometry(1000,32,20),new T.ShaderMaterial({
  uniforms,side:T.BackSide,depthWrite:false,depthTest:false,fog:false,
  vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec3 d;uniform float day,time;uniform vec3 haze;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
void main(){vec3 n=normalize(d);float h=max(n.y,0.);
 vec3 c=mix(haze,mix(vec3(.004,.009,.032),vec3(.075,.24,.56),day),pow(smoothstep(0.,.75,h),.62));
 vec3 sun=normalize(vec3(-22.,38.5,19.25));float s=max(dot(n,sun),0.);
 c+=mix(vec3(.5,.6,.8)*(smoothstep(.9994,.9997,s)+.1*pow(s,90.)),vec3(1.,.78,.45)*(smoothstep(.9991,.9996,s)*2.+.24*pow(s,24.)),day);
 if(h>.015){vec2 p=n.xz/(h+.17)*1.6+time*.006;
  float f=noise(p)*.5+noise(p*2.1+7.)*.27+noise(p*4.3)*.15+noise(p*8.7)*.08;
  c=mix(c,mix(vec3(.03,.045,.08),vec3(.93,.93,.9),day),smoothstep(.5,.76,f)*smoothstep(.015,.2,h)*.8);
  vec2 g=n.xz/(1.+h)*150.;float star=step(.9965,hash(floor(g)))*smoothstep(.45,.05,length(fract(g)-.5));
  c+=star*(1.-day)*(1.-smoothstep(.45,.7,f))*smoothstep(.03,.25,h);}
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
}`}))
 sky.renderOrder=-1;sky.frustumCulled=false;sky.visible=false
 scene.add(sky)
 return {sky,uniforms}
}
// First-person walk. The overview camera stays untouched and resumes on exit.
export function stroll({view,sun,clearView,shadowsChanged,step,onLeave}){
 const camera=new T.PerspectiveCamera(66,1,.07,1300)
 camera.rotation.order='YXZ'
 const {sky,uniforms}=skyDome(),hint=document.getElementById('strollHint')
 const player={x:0,z:0,az:0,pitch:0,y:0},keys=new Set(),sunHome=sun.position.clone(),centre=V(0,0,0)
 let world,travelled=0,lastStep=0,drag=null,fog,sway=0
 scene.add(sun.target)
 function look(dx,dy){
  player.az-=dx*.0022
  player.pitch=clampTo(player.pitch-dy*.0022,1.45)
 }
 const clampTo=(v,m)=>Math.max(-m,Math.min(m,v))
 function lock(){
  if(!matchMedia('(pointer:fine)').matches)return
  // Browsers may refuse a new lock just after Escape. Dragging still works.
  try{view.requestPointerLock()?.catch?.(()=>{})}catch{}
 }
 const locked=()=>document.pointerLockElement===view
 function lightAround(){
  // Keep the detailed shadow map around the walker, moving in whole steps.
  const x=Math.round(player.x/6)*6,z=Math.round(player.z/6)*6
  if(centre.x===x&&centre.z===z)return
  centre.set(x,footing(x,z),z)
  sun.target.position.copy(centre);sun.position.copy(sunHome).add(centre)
  sun.target.updateMatrixWorld();shadowsChanged()
 }
 function enter(view){
  if(self.active)return
  clearView(null);world??=solids()
  const {building,x,z,az}=startNear(view,(x,z)=>!world.blocked(x,z))
  const y=footing(x,z)+eye
  // Look up towards a castle on its hill, almost level at a village house.
  const pitch=building.grand?clampTo(Math.atan2(building.y+6-y,hypot(x-building.x,z-building.z)),.6):.1
  Object.assign(player,{x,z,az,pitch,y})
  fog=[scene.fog.near,scene.fog.far];scene.fog.near=45;scene.fog.far=640
  self.active=true;sky.visible=true;keys.clear();sway=0
  document.body.classList.add('strolling');hint.hidden=false
  resize();lightAround();shadowsChanged();lock()
  document.activeElement?.blur?.()
 }
 function leave(){
  if(!self.active)return
  self.active=false;sky.visible=false;keys.clear();drag=null
  ;[scene.fog.near,scene.fog.far]=fog
  centre.set(0,0,0);sun.position.copy(sunHome);sun.target.position.set(0,0,0);sun.target.updateMatrixWorld()
  document.body.classList.remove('strolling');hint.hidden=true
  if(locked())document.exitPointerLock()
  shadowsChanged();onLeave()
 }
 function resize(){
  camera.aspect=innerWidth/innerHeight
  camera.fov=camera.aspect<1?80:66
  camera.updateProjectionMatrix()
 }
 function open(x,z){
  if(Math.abs(x)>roadEnd||z<-188||z>southLimit-8)return false
  // Escape from an obstacle is always allowed, for instance after a grid edge.
  return !world.blocked(x,z)||world.blocked(player.x,player.z)&&!world.filled(x,z)
 }
 function advance(dx,dz){
  const from=footing(player.x,player.z),n=Math.max(1,Math.ceil(hypot(dx,dz)/.12))
  for(let i=0;i<n;i++){
   const go=(u,v)=>{
    const x=player.x+u,z=player.z+v,d=hypot(u,v)
    if(d<1e-5||!open(x,z))return false
    // Rock faces are too steep to climb, though walking down is fine.
    const here=footing(player.x,player.z)
    if(footing(x+u/d*.5,z+v/d*.5)-here>.95)return false
    player.x=x;player.z=z;return true
   }
   const u=dx/n,v=dz/n
   if(!go(u,v)&&!(go(u,0)|go(0,v)))break
  }
  return from
 }
 function update(dt,time,light){
  uniforms.day.value=light;uniforms.time.value=time;uniforms.haze.value.copy(scene.fog.color)
  const down=(...codes)=>codes.some(c=>keys.has(c))?1:0
  const f=down('KeyW','ArrowUp')-down('KeyS','ArrowDown'),s=down('KeyD')-down('KeyA')
  player.az+=(down('ArrowLeft','KeyQ')-down('ArrowRight','KeyE'))*dt*1.9
  const running=down('ShiftLeft','ShiftRight'),size=hypot(f,s)
  let moved=0
  if(size){
   const d=(running?6.4:2.9)*dt/size,a=player.az,x=player.x,z=player.z
   advance((s*cos(a)-f*sin(a))*d,(-s*sin(a)-f*cos(a))*d)
   moved=hypot(player.x-x,player.z-z);travelled+=moved
   if(moved>1e-4)lightAround()
   const length=running?1.25:stride
   if(travelled-lastStep>length){lastStep=travelled;step(player.x,player.z,isStone(player.x,player.z),2)}
  }
  sway+=((moved>1e-4?1:0)-sway)*(1-Math.exp(-dt*9))
  const ground=footing(player.x,player.z)+eye
  player.y+=(ground-player.y)*(1-Math.exp(-dt*13))
  camera.position.set(player.x,player.y+sway*.028*sin(travelled*PI*2/stride),player.z)
  camera.rotation.set(player.pitch,player.az,0)
  sky.position.copy(camera.position)
 }
 view.addEventListener('pointerdown',e=>{
  if(!self.active)return
  drag=e;if(!locked()&&e.pointerType==='mouse')lock()
 })
 addEventListener('pointerup',()=>drag=null)
 addEventListener('pointercancel',()=>drag=null)
 addEventListener('pointermove',e=>{
  if(!self.active)return
  if(locked())look(e.movementX,e.movementY)
  else if(drag){look((e.clientX-drag.clientX)*1.8,(e.clientY-drag.clientY)*1.8);drag=e}
 })
 // Escape releases the pointer without a key event. Switching windows does
 // the same, but then the walk should wait where it is.
 document.addEventListener('pointerlockchange',()=>{
  if(self.active&&!locked()&&document.hasFocus()&&!document.hidden)leave()
 })
 addEventListener('blur',()=>keys.clear())
 addEventListener('keyup',e=>keys.delete(e.code))
 function key(e){
  if(e.code==='Escape'||e.code==='KeyG'&&!e.repeat){leave();return}
  if(e.code==='KeyN'&&!e.repeat)document.getElementById('light').click()
  if(/^(Key[WASDQE]|Arrow|Shift)/.test(e.code)){keys.add(e.code);e.preventDefault()}
 }
 const self={active:false,camera,player,enter,leave,resize,update,key}
 return self
}
