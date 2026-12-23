import * as T from 'three'
import {scene,C,V} from './core.js'
import {southLimit,roadEnd} from './map.js'
import {isStone} from './walks.js'
import {startNear,nearestPath} from './starts.js'
import {outdoors,soaked,solids} from './solids.js'
import {doorAhead,doorways,interior} from './interiors.js'
import {meadow} from './meadow.js'
import {rifle,targets} from './rifle.js'
import {glider} from './glider.js'
import {zombies} from './zombies.js'
import {pad,rear,takeOffAt,launch,glide,touchdown,brink,slope,escapes} from './flight.js'
import {northPad} from './north.js'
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
export function stroll({view,sun,clearView,shadowsChanged,step,onLeave,bang,shout,people,breeze,groan}){
 const camera=new T.PerspectiveCamera(66,1,.07,1300)
 camera.rotation.order='YXZ'
 const {sky,uniforms}=skyDome(),hint=document.getElementById('strollHint')
 const player={x:0,z:0,az:0,pitch:0,y:0},keys=new Set(),sunHome=sun.position.clone(),centre=V(0,0,0)
 const curtain=document.getElementById('curtain'),title=document.getElementById('title')
 let outside,turf,world,footing=outdoors,room=null,doorway=null,busy=false,travelled=0,lastStep=0,drag=null,fog,sway=0
 const sight=document.getElementById('sight'),walkHint=hint.textContent
 let gun=null,pressed=null,wings=null,obstacle=null,flight=null,settle=0,idle=0,brinkHint=false,raised=0,ended=-1e9,undead=null,haunted=true,felled=0,shove=0
 const tally=document.getElementById('tally'),push={x:0,z:0}
 const orbit={az:0,pitch:0},from=V(0,0,0),turned=new T.Quaternion(),chase=V(0,0,0),aimed=V(0,0,0)
 scene.add(sun.target)
 function look(dx,dy){
  if(flight){
   // In the air the mouse circles the camera around the pilot.
   orbit.az-=dx*.0032;orbit.pitch=clampTo(orbit.pitch+dy*.0025,.85);idle=0;return
  }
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
 function enter(view,ramp=false){
  if(self.active)return
  clearView(null);world=outside??=solids();turf??=meadow(outside)
  const start=ramp==='north'?{x:northPad.x,z:northPad.back+1.8,az:northPad.az}:
   ramp==='rear'?{x:rear.back+1.8,z:rear.z,az:rear.az}:{x:pad.x,z:pad.south-1.8,az:0}
  const {building,x,z,az}=ramp?{building:{},...start}:startNear(view,(x,z)=>!world.blocked(x,z))
  const y=footing(x,z)+eye
  // Look up towards a castle on its hill, almost level at a village house.
  const pitch=ramp==='north'?-.21:building.grand?clampTo(Math.atan2(building.y+6-y,hypot(x-building.x,z-building.z)),.6):.1
  if(ramp==='north'){
   title.textContent='Nordberg'
   hint.textContent='W bis zur Kante gehen · In der Luft W loslassen · Mit A/D der türkisfarbenen Spur nach Falkenstein folgen'
  }
  Object.assign(player,{x,z,az,pitch,y})
  fog=[scene.fog.near,scene.fog.far];scene.fog.near=45;scene.fog.far=640
  self.active=true;sky.visible=true;keys.clear();sway=0
  document.body.classList.add('strolling');hint.hidden=false
  resize();lightAround();shadowsChanged();lock()
  document.activeElement?.blur?.()
 }
 const count=()=>{tally.hidden=!felled||!self.active;tally.textContent=felled+(felled===1?' Zombie':' Zombies')+' erledigt'}
 function haunt(on){
  haunted=on;if(!on)undead?.hide()
 }
 // Shoved aside by cold hands: a fright, but no harm done.
 function roam(dt,time){
  if(!haunted)return
  undead??=zombies({ground:outdoors,free})
  for(const e of undead.update(dt,time,player)){
   if(e.kind==='grab'){push.x=e.x;push.z=e.z2;shove=.4}
   groan?.(e.z.x,e.z.z,e.kind==='grab')
  }
  if(shove>0){shove-=dt;advance(push.x*dt*5.5,push.z*dt*5.5);player.pitch=clampTo(player.pitch+dt*.35*(shove>.2?1:-1),1.45);lightAround()}
 }
 // The rifle is assembled the first time somebody asks for it.
 function arm(on){
  if(on)gun??=rifle(scene,{bang,thud:(x,z,hard)=>step(x,z,hard,2),shout,people,shadowsChanged,undead:()=>haunted&&undead?undead.actors:[],felled:(i,p)=>{if(undead.hit(i)){felled++;count();groan?.(p.x,p.z,true)}}})
  if(on&&flight)return
  gun?.toggle(on,room?.scene??scene,room?.root??scene)
  sight.hidden=!on
  brinkHint=false
  hint.textContent=on?'Klick oder Leertaste schießen · G Büchse wegstecken · WASD gehen · Esc beenden':walkHint
 }
 function takeOff(){
  arm(false)
  wings??=glider(scene);obstacle??=targets(scene.children)
  flight=launch(player.x-sin(player.az)*.6,footing(player.x,player.z)+.7,player.z-cos(player.az)*.6,player.az)
  from.copy(camera.position);turned.copy(camera.quaternion);settle=1;raised=orbit.az=orbit.pitch=0;idle=9
  wings.show(true);turf.hide();scene.fog.near=110
  flight.north=player.z< -100
  title.textContent=flight.north?'Flug nach Falkenstein':'Gleitflug'
  const route=flight.north?'Türkise Spur zum Schloss · W loslassen':player.x>-60&&player.z>360?'Geradeaus ins Tal, dann links hinaus zu den Dörfern':'Links durchs Tal zum Dorf'
  hint.textContent=route+' · A/D lenken · W schneller · S bremsen · Maus umsehen · Esc landen'
 }
 // Escape in the air sets the walker down on the closest path.
 function endFlight(){
  if(busy)return
  ended=performance.now()
  pass(()=>{
   const s=flight;if(!s)return
   const spot=nearestPath(s.x,s.z,s.az,free)
   if(!spot){touchDown();return}
   Object.assign(player,spot,{pitch:0,y:footing(spot.x,spot.z)+eye});ground()
  })
 }
 function ground(){
  flight=null;settle=0;wings.show(false);breeze?.(0);scene.fog.near=45;keys.clear();sway=0
  title.textContent='Spaziergang';hint.textContent=walkHint;centre.x=Infinity;lightAround()
 }
 const stop=()=>{if(flight)endFlight();else if(performance.now()-ended>400)leave()}
 const free=(x,z)=>Math.abs(x)<roadEnd-1&&z>-187&&z<southLimit-9&&!world.blocked(x,z)
 function touchDown(){
  const spot=touchdown(flight.x,flight.z,(x,z)=>free(x,z)&&hypot(...slope(x,z,outdoors))<.9&&escapes(x,z,free,outdoors)),wet=soaked(flight.x,flight.z)
  Object.assign(player,{x:spot.x,z:spot.z,az:flight.az,pitch:0});player.y=footing(player.x,player.z)+eye
  // On a steep face look out over the valley, not into the rock.
  const gx=outdoors(spot.x+1,spot.z)-outdoors(spot.x-1,spot.z),gz=outdoors(spot.x,spot.z+1)-outdoors(spot.x,spot.z-1)
  if(hypot(gx,gz)>1.5)player.az=Math.atan2(gx,gz)
  flight=null;wings.show(false);breeze?.(0);scene.fog.near=45;keys.clear()
  from.copy(camera.position);turned.copy(camera.quaternion);settle=1
  title.textContent='Spaziergang';hint.textContent=wet?'Platsch! Zum Glück ist das Ufer nah. · '+walkHint:walkHint
  step(player.x,player.z,false,2);centre.x=Infinity;lightAround()
 }
 const chest=V(0,0,0),heading=V(0,0,0)
 function ahead(s,far){
  chest.set(s.x,s.y+1.1,s.z);heading.set(-sin(s.az)*s.speed,s.vy,-cos(s.az)*s.speed).normalize()
  return obstacle(chest,heading,far)
 }
 function fly(dt,time,light,turn,dive){
  // Beyond the mapped valley the wind gently turns the glider back.
  const s=flight,out=Math.abs(s.x)>roadEnd-14||s.z<-172||s.z>southLimit-24
  if(out){const home=Math.atan2(s.x,s.z-100),d=Math.atan2(sin(home-s.az),cos(home-s.az));turn=clampTo(d*2,1)}
  glide(s,dt,{turn,dive},outdoors,ahead)
  s.x=clampTo(s.x,roadEnd-1);s.z=Math.max(-187,Math.min(southLimit-9,s.z))
  player.x=s.x;player.z=s.z;player.az=s.az;player.y=s.y+eye
  lightAround();wings.pose(s,time,dt,outdoors);breeze?.(Math.min(1,s.speed/19))
  idle+=dt;if(idle>1.4){const k=Math.exp(-dt*1.8);orbit.az*=k;orbit.pitch*=k}
  const a=s.az+orbit.az-s.bank*.25,p=.2+orbit.pitch,d=9.2+.12*(s.speed-11)
  aimed.set(s.x,s.y+2.35,s.z)
  chase.set(s.x+sin(a)*cos(p)*d,s.y+2.35+sin(p)*d,s.z+cos(a)*cos(p)*d)
  // Lift the camera wherever rock would come between it and the pilot.
  let need=0
  for(const t of [.3,.5,.7,.85,1]){
   const x=s.x+(chase.x-s.x)*t,z=s.z+(chase.z-s.z)*t
   need=Math.max(need,(outdoors(x,z)+.8-aimed.y-(chase.y-aimed.y)*t)/t)
  }
  raised+=(Math.min(need,14)-raised)*(1-Math.exp(-dt*(need>raised?9:2)))
  chase.y=Math.max(chase.y+raised,outdoors(chase.x,chase.z)+.7)
  camera.position.copy(chase);camera.up.set(0,1,0);camera.lookAt(aimed);camera.rotateZ(s.bank*.16)
  ease(dt);sky.position.copy(camera.position);camera.updateMatrixWorld();gun?.update(dt,light,0,0)
  if(s.landed)touchDown()
 }
 // Glide between the view from the eyes and the one behind the pilot.
 function ease(dt){
  if(settle<=0)return
  settle=Math.max(0,settle-dt*1.25)
  const k=settle*settle*(3-2*settle)
  camera.position.lerp(from,k);camera.quaternion.slerp(turned,k)
 }
 const fire=()=>{if(gun?.active&&!busy)gun.fire(camera,room?.scene??scene,room?.root??scene,!!room)}
 function leave(){
  if(!self.active)return
  arm(false)
  if(flight){flight=null;wings.show(false);breeze?.(0)}
  settle=shove=0;undead?.hide()
  self.active=false;felled=0;count();sky.visible=false;keys.clear();drag=null
  room=doorway=null;footing=outdoors;busy=false;curtain.classList.remove('shut');turf.hide()
  ;[scene.fog.near,scene.fog.far]=fog
  centre.set(0,0,0);sun.position.copy(sunHome);sun.target.position.set(0,0,0);sun.target.updateMatrixWorld()
  document.body.classList.remove('strolling');hint.hidden=true
  if(locked())document.exitPointerLock()
  shadowsChanged();onLeave()
 }
 // Fade through black while the scene behind the door changes over.
 function pass(change){
  busy=true;curtain.classList.add('shut')
  setTimeout(()=>{
   if(!self.active)return
   change();shadowsChanged()
   setTimeout(()=>{busy=false;curtain.classList.remove('shut')},90)
  },190)
 }
 function goInside(id){
  pass(()=>{
   doorway=doorways[id];room=interior(doorway.room??id);world=room.world;footing=room.footing
   const at=doorway.rear?{...room.back,az:PI}:{x:0,z:room.start,az:0}
   Object.assign(player,at,{pitch:0,y:footing(at.x,at.z)+eye})
   title.textContent=doorway.name
  })
 }
 function goOutside(rear=false){
  pass(()=>{
   if(!!doorway.rear!==rear)doorway=doorways.find(d=>d.site===doorway.site&&!!d.rear===rear)
   const {x,z,turn}=doorway
   room=doorway=null;world=outside;footing=outdoors
   Object.assign(player,{x:x+1.15*sin(turn),z:z+1.15*cos(turn),az:turn+PI,pitch:0})
   player.y=footing(player.x,player.z)+eye
   title.textContent='Spaziergang';centre.x=Infinity;lightAround()
  })
 }
 function resize(){
  camera.aspect=innerWidth/innerHeight
  camera.fov=camera.aspect<1?80:66
  camera.updateProjectionMatrix();gun?.resize()
 }
 function open(x,z){
  if(!room&&(Math.abs(x)>roadEnd||z<-188||z>southLimit-8))return false
  // Escape from an obstacle is always allowed, for instance after a grid edge.
  return !world.blocked(x,z)||world.blocked(player.x,player.z)&&!world.filled(x,z)
 }
 // Nobody stays trapped: with rock on all sides climbing out is allowed.
 const boxedIn=here=>!room&&[0,1,2,3,4,5,6,7].every(i=>{const u=sin(i*PI/4)*.5,v=cos(i*PI/4)*.5;return footing(player.x+u,player.z+v)-here>.95||!open(player.x+u,player.z+v)})
 function advance(dx,dz){
  const from=footing(player.x,player.z),n=Math.max(1,Math.ceil(hypot(dx,dz)/.12))
  for(let i=0;i<n;i++){
   const go=(u,v)=>{
    const x=player.x+u,z=player.z+v,d=hypot(u,v)
    if(d<1e-5||!open(x,z))return false
    // Rock faces are too steep to climb, though walking down is fine.
    const here=footing(player.x,player.z)
    if(footing(x+u/d*.5,z+v/d*.5)-here>.95&&!boxedIn(here))return false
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
  if(flight){fly(dt,time,light,down('KeyA','ArrowLeft','KeyQ')-down('KeyD','ArrowRight','KeyE'),f);return}
  const running=down('ShiftLeft','ShiftRight'),size=hypot(f,s)
  let moved=0
  if(size&&!busy){
   const d=(running?6.4:2.9)*dt/size,a=player.az,x=player.x,z=player.z
   const dx=(s*cos(a)-f*sin(a))*d,dz=(-s*sin(a)-f*cos(a))*d
   advance(dx,dz)
   const off=room?null:takeOffAt(x,z,player.x,player.z)
   if(off!==null){player.az=off;takeOff();return}
   if(room){if(dz>.5*d&&Math.abs(player.x)<.75&&player.z>room.start+.35)goOutside();else if(room.back&&dz<-.5*d&&Math.abs(player.x-room.back.x)<.75&&player.z<room.back.z-.35)goOutside(true)}
   else{const id=doorAhead(player.x,player.z,dx,dz);if(id>=0)goInside(id)}
   moved=hypot(player.x-x,player.z-z);travelled+=moved
   if(moved>1e-4&&!room)lightAround()
   const length=running?1.25:stride
   if(travelled-lastStep>length){lastStep=travelled;const ear=self.ear();step(ear.x,ear.z,room?!!room.stone:isStone(player.x,player.z),2)}
  }
  sway+=((moved>1e-4?1:0)-sway)*(1-Math.exp(-dt*9))
  const ground=footing(player.x,player.z)+eye
  player.y+=(ground-player.y)*(1-Math.exp(-dt*13))
  camera.position.set(player.x,player.y+sway*.028*sin(travelled*PI*2/stride),player.z)
  camera.rotation.set(player.pitch,player.az,0)
  ease(dt)
  const edge=!room&&!gun?.active&&brink(player.x,player.z,player.az,outdoors)
  if(edge!==brinkHint&&!gun?.active){brinkHint=edge;hint.textContent=edge?'F Gleitschirm öffnen und abspringen · '+walkHint:walkHint}
  camera.updateMatrixWorld()
  gun?.update(dt,light,sway,travelled)
  sky.position.copy(camera.position)
  if(room)room.update(time,dt,light)
  else{turf.follow(player.x,player.z);if(!busy)roam(dt,time)}
 }
 view.addEventListener('pointerdown',e=>{
  if(!self.active)return
  if(locked()){if(e.button===0)fire();return}
  drag=pressed=e;if(e.pointerType==='mouse')lock()
 })
 addEventListener('pointerup',e=>{
  // Without a captured pointer a click fires and a drag still looks around.
  if(self.active&&pressed&&!locked()&&e.button===0&&hypot(e.clientX-pressed.clientX,e.clientY-pressed.clientY)<5)fire()
  drag=pressed=null
 })
 addEventListener('pointercancel',()=>drag=null)
 addEventListener('pointermove',e=>{
  if(!self.active)return
  if(locked())look(e.movementX,e.movementY)
  else if(drag){look((e.clientX-drag.clientX)*1.8,(e.clientY-drag.clientY)*1.8);drag=e}
 })
 // Escape releases the pointer without a key event. Switching windows does
 // the same, but then the walk should wait where it is.
 document.addEventListener('pointerlockchange',()=>{
  if(self.active&&!locked()&&document.hasFocus()&&!document.hidden)stop()
 })
 addEventListener('blur',()=>keys.clear())
 addEventListener('keyup',e=>keys.delete(e.code))
 function key(e){
  if(e.code==='Escape'){if(!e.repeat)stop();return}
  if(e.code==='KeyF'&&!e.repeat&&!flight&&!room&&!busy&&brink(player.x,player.z,player.az,outdoors)){takeOff();return}
  if(e.code==='KeyG'&&!e.repeat&&!flight)arm(!gun?.active)
  if(e.code==='Space'){e.preventDefault();if(!e.repeat)fire()}
  if(e.code==='KeyZ'&&!e.repeat)haunt(!haunted)
  if(e.code==='KeyN'&&!e.repeat)document.getElementById('light').click()
  if(/^(Key[WASDQE]|Arrow|Shift)/.test(e.code)){keys.add(e.code);e.preventDefault()}
 }
 const self={active:false,camera,player,enter,leave,resize,update,key,
  get scene(){return room?.scene},
  get overlay(){return self.active&&gun?.active?gun:null},
  // Walls muffle the village, except for the lively sounds of the inn itself.
  ear:()=>room?{x:doorway.site.x,z:doorway.site.z,az:player.az,near:room.inn?1.9:.6}:{x:player.x,z:player.z,az:player.az,near:flight?1.9/(1+Math.max(0,flight.y-outdoors(flight.x,flight.z))/14):1.9}}
 return self
}
