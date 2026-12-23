import {railway} from './railway.js'
import {highlands,cliffDetails} from './highlands.js'
import * as T from 'three'
import {scene,V,C,PI,TAU,sin,cos,r,canvas,texture,flush} from './core.js'
import {castle,lake} from './castle-routes.js'
import {mountainCastles} from './castles.js'
import {civicBuildings} from './church-school.js'
import {village} from './village.js'
import {sites,height,crossing,roadEnd,falls,southLimit,station} from './map.js'
import {residents} from './people.js'
import {audioController} from './audio.js'
import {stroll} from './stroll.js'
import {wayside,wildlife} from './wayside.js'
import {countryside,undergrowth} from './countryside.js'
import {cattle} from './cattle.js'
import {hamlets} from './hamlets.js'
import {northPad} from './north.js'
import {river} from './river.js'
import {foehrenau} from './foehrenau.js'
import {halt,level,toWorld,plots} from './foehrenau-plan.js'
import {house} from './house.js'
import {yard} from './yard.js'
import {details,forest} from './land.js'

const el=id=>document.getElementById(id)
function start(){
 const renderer=new T.WebGLRenderer({antialias:true,alpha:false,powerPreference:'high-performance'})
 const view=renderer.domElement
 view.setAttribute('aria-label','Dorf im Wald, drehbar mit Maus oder Pfeiltasten')
 document.body.prepend(view)
 renderer.shadowMap.enabled=true
 renderer.shadowMap.type=T.PCFShadowMap
 renderer.shadowMap.autoUpdate=false
 renderer.shadowMap.needsUpdate=true
 const camera=new T.OrthographicCamera(-1,1,1,-1,1,1250)
 const sky=new T.HemisphereLight(0xfff9f1,0x998493,1.52)
 const sun=new T.DirectionalLight(0xffe1ad,2.38)
 sun.position.set(-22,38.5,19.25)
 sun.castShadow=true
 Object.assign(sun.shadow.camera,{left:-33,right:33,top:33,bottom:-33,near:.25,far:99})
 sun.shadow.camera.updateProjectionMatrix()
 sun.shadow.mapSize.set(3072,3072)
 sun.shadow.bias=-.00019;sun.shadow.normalBias=.018;sun.shadow.radius=2
 scene.background=C(0xd6e3ea)
 scene.fog=new T.Fog(0xd6e3ea,630,962)
 scene.add(sky,sun)
 house();yard();civicBuildings()
 const rotor=village(),animateRiver=river(),{clearView,farGeo,spruceMat}=forest()
 wayside();details();mountainCastles();countryside();undergrowth();cliffDetails();flush()
 const rotors=[rotor,foehrenau()]
 const animateLife=wildlife()
 const soft=canvas(128),halo=soft.createRadialGradient(64,64,0,64,64,64)
 halo.addColorStop(0,'#fff');halo.addColorStop(.26,'#ffffff8a');halo.addColorStop(1,'#ffffff00')
 soft.fillStyle=halo;soft.fillRect(0,0,128,128)
 const map=texture(soft),graze=cattle(map)
 function sprite(x,y,z,size,color,opacity,add=false){
  const item=new T.Sprite(new T.SpriteMaterial({map,color,transparent:true,opacity,depthWrite:false,blending:add?T.AdditiveBlending:T.NormalBlending}))
  item.position.set(x,y,z);item.scale.setScalar(size);scene.add(item);return item
 }
 const runTrain=railway(sprite)
 highlands(farGeo,spruceMat)
 const lights=[]
 for(let [x,y,z] of [[.72,2,2.94],[-2.87,1.63,3.54],[-4.97,1.67,0],[-2.72,1.6,-2.52],[1.35,1.6,-2.52]]){
  const light=new T.PointLight(0xff8a26,1,4.7,1.8)
  light.position.set(x,y,z);scene.add(light)
  const glow=sprite(x,y,z,1.94,0xff9b28,.35,true)
  lights.push({light,glow})
 }
 // Lanterns at the inn terrace and church door share one soft pool of light each.
 for(const [i,d,y] of [[3,4.7,2.3],[5,7,2.5]]){
  const {x,z,turn}=sites[i],light=new T.PointLight(0xff9a3c,1,8.5,1.5)
  light.position.set(x+d*sin(turn),y,z+d*cos(turn));scene.add(light)
  lights.push({light,strength:1.5})
 }
 const chimneys=[[sites[6].x-3.31,8.36,sites[6].z-.94],[-1.64,5.94,-.57],[-22.14,7.24,18.2]]
 for(const i of [1,3]){
  const {x,z,turn:a}=sites[i],u=i===1?2.08:2.58
  chimneys.push([x+u*cos(a)-.85*sin(a),i===1?6.48:8.2,z-u*sin(a)-.85*cos(a)])
 }
 for(const [i,u,v,h] of [[0,2.58,-.85,8.2],[1,2.08,-.85,6.48],[2,-3.31,-.94,8.36],[5,-1.64,-.57,5.94],[8,2.08,-.85,6.48]]){
  const {x,z,turn:a}=plots[i];chimneys.push([x+u*cos(a)+v*sin(a),level+h,z-u*sin(a)+v*cos(a)])
 }
 const smoke=chimneys.map(()=>Array.from({length:15},()=>sprite(0,0,0,1,0xeee7d7,.1)))
 const dust=Array.from({length:56},()=>sprite(r(-11,11),r(.3,4),r(-8,9),r(.04,.115),0xffde80,.5,true))
 const initial={az:-.444,tilt:.69,zoom:.90,x:-.88,z:1.55}
 const target={...initial},state={...initial}
 let day=true,lightness=1,span=14,overviewZoom=.42,selected=0,isOverview=false
 const depot={name:'Bahnhof',x:station.x,z:station.z-5,y:2.26,az:PI-.25,tilt:.53,size:23}
 const [villageX,villageZ]=toWorld(0,19)
 const neighbour={name:'Föhrenau',x:villageX,z:villageZ,y:level+1.5,az:halt.turn-.32,tilt:.72,size:64}
 const engine={name:'Dampflok',x:0,z:0,y:2,az:PI-.32,tilt:.57,size:14}
 let train=runTrain(0)
 const field=hamlets.find(h=>h.kind==='cows')
 const pasture={name:'Kuhweide',x:field.x,z:field.z,y:height(field.x,field.z)+.9,az:PI-.25,tilt:.47,size:8.8}
 const summit={name:'Nordberg',x:northPad.x,z:northPad.front,y:39,az:-.62,tilt:.49,size:97}
 const views=[
  {name:'Alpenblick',x:-14,z:218,y:31,az:PI-.115,tilt:.29,size:347},
  {name:'Holzbrücke',...crossing,y:1.55,az:2.22,tilt:.49,size:26},
  {name:'Wasserfälle',x:-29,z:falls[0].z+9,y:22,az:PI+.12,tilt:.45,size:77},
  {name:'Bergtäler',x:-16,z:309,y:42,az:-2.41,tilt:.83,size:278},
  castle,lake,
  depot,engine,
  {name:'Handelsweg',x:-119,z:-40,y:8,az:-1.93,tilt:.49,size:102},
  {name:'Falkensteintreppe',x:-87,z:330,y:38,az:-2.42,tilt:.84,size:78},
  {name:'Talweg nach Falkenstein',x:-94,z:250,y:17,az:-1.6,tilt:.94,size:154},
  neighbour,pasture,summit
 ]
 let landscape=null
 const viewZoom=site=>span/site.size*Math.min(1,innerWidth/innerHeight/(site===views[0] ? .66 : 1.26))
 function resize(){
  const aspect=innerWidth/innerHeight
  span=Math.max(13.55,20.8/aspect)
  if(aspect<.92)span=Math.min(24,16.3/aspect)
  overviewZoom=Math.min(span/61,span*aspect/75)
  if(isOverview)target.zoom=overviewZoom
  if(landscape)target.zoom=viewZoom(landscape)
  else if(!isOverview&&sites[selected]?.size)target.zoom=viewZoom(sites[selected])
  Object.assign(camera,{left:-span*aspect/2,right:span*aspect/2,top:span/2,bottom:-span/2})
  renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.65,2240/innerWidth))
  renderer.setSize(innerWidth,innerHeight)
  camera.updateProjectionMatrix()
 }
 resize();addEventListener('resize',resize)
 const limit=T.MathUtils.clamp
 const zoom=factor=>{
  isOverview=false
  target.zoom=limit(target.zoom*factor,Math.min(viewZoom(views[0]),span/330),3.8)
 }
 const nearestAngle=az=>az+Math.round((state.az-az)/TAU)*TAU
 function label(name){
  landscape=null
  el('title').textContent=name
  el('places').hidden=true
  el('choose').setAttribute('aria-expanded','false')
 }
 let following=null
 const marker=new T.Mesh(new T.RingGeometry(.481,.514,48),new T.MeshBasicMaterial({color:0xffdd85,transparent:true,opacity:.83,depthWrite:false}))
 marker.rotation.x=-PI/2;marker.visible=false;scene.add(marker)
 function release(){
  following=null;marker.visible=false;el('release').hidden=true
 }
 function follow(actor){
  following=actor;selected=-1;isOverview=false
  label(actor.name);marker.visible=true;el('release').hidden=false
  target.zoom=Math.max(1.65,target.zoom)
  target.tilt=.54
 }
 function focus(index){
  release()
  selected=index;isOverview=false
  const site=sites[index]
  label(site.name)
  const {turn,x,z,az}=site
  if(site.size){
   Object.assign(target,{x,z:z+2,tilt:site.tilt,zoom:viewZoom(site),az:nearestAngle(az)})
   return
  }
  Object.assign(target,index===0?initial:{
   x:x+1.35*sin(turn)-(index===4?1.86:0),z:z+1.35*cos(turn),tilt:index===4 ? .555 : .627,zoom:(index===2||index===4) ? .8 : .895
  },{az:nearestAngle(az)})
 }
 function overview(){
  release()
  label('Dorfansicht');isOverview=true;selected=-1
  Object.assign(target,{az:nearestAngle(-.185),tilt:.869,zoom:overviewZoom,x:-2.35,z:-1.12})
 }
 const reset=()=>focus(0)
 const menu=el('places')
 for(const [i,name] of ['Dorfansicht',...sites.map(site=>site.key?site.name+' ('+site.key+')':site.name)].entries()){
  const button=document.createElement('button')
  button.textContent=name;button.onclick=()=>i===0?overview():focus(i-1)
  menu.append(button)
 }
 function vista(site){
  if(site===engine&&!train.visible)site=depot
  release();isOverview=false;selected=-1
  label(site.name);landscape=site
  Object.assign(target,{x:site.x,z:site.z,tilt:site.tilt,az:nearestAngle(site.az),zoom:viewZoom(site)})
 }
 views.forEach((site,i)=>{
  const button=document.createElement('button')
  button.textContent=site.name+([' (7)',' (8)',' (9)',' (B)',' (N)',' (J)',' (H)',' (T)','','','',' (V)',' (C)',' (I)'][i])
  button.onclick=()=>vista(site)
  menu.append(button)
 })
 el('mountains').onclick=()=>vista(views[0])
 el('choose').onclick=()=>{
  menu.hidden=!menu.hidden
  el('choose').setAttribute('aria-expanded',String(!menu.hidden))
 }
 vista(views[0])
 Object.assign(state,target)
 const rotate=(a,b)=>{target.az+=a;target.tilt=limit(target.tilt+b,.235,1.53)}
 const keys=new Set()
 let moving=false
 const free=()=>{
  if(landscape||isOverview||selected!==-1||following)label('Freie Kamera')
  if(following)release()
  isOverview=false;selected=-1
 }
 function move(side,forward){
  const a=state.az
  target.x=limit(target.x+side*cos(a)-forward*sin(a),-roadEnd,roadEnd)
  target.z=limit(target.z-side*sin(a)-forward*cos(a),-188,southLimit)
 }
 function pan(x,y){
  free()
  const u=span/innerHeight/state.zoom
  move(-x*u,y*u/sin(state.tilt))
 }
 function keysDown(dt){
  const down=code=>keys.has(code)?1:0
  const forward=down('KeyW')-down('KeyS'),side=down('KeyD')-down('KeyA')
  const speed=(keys.has('ShiftLeft')||keys.has('ShiftRight')?2.45:1)*dt
  if(side||forward){
   const distance=limit(span/state.zoom*.76,4,98)*speed/Math.hypot(side,forward)
   free();move(side*distance,forward*distance)
  }
  rotate((down('KeyQ')-down('KeyE'))*speed*1.6,(down('KeyR')-down('KeyF'))*speed*.88)
 }
 el('move').onclick=()=>{
  moving=!moving
  el('move').setAttribute('aria-pressed',String(moving))
  el('dragHint').textContent=moving?'Ziehen zum Verschieben':'Ziehen zum Drehen'
 }
 el('overview').onclick=overview
 el('minus').onclick=()=>zoom(.8)
 el('plus').onclick=()=>zoom(1.25)
 el('home').onclick=reset
 el('north').onclick=()=>target.az=Math.round(state.az/TAU)*TAU
 el('light').onclick=()=>{
  day=!day;document.body.classList.toggle('night',!day)
  el('light').title=day?'Nachtansicht':'Tagansicht'
  el('light').setAttribute('aria-label',el('light').title)
 }
 const sound=audioController(el('sound'))
 const walk=residents(sound.step,sound.chop)
 el('release').onclick=free
 const promenade=stroll({view,sun,clearView,step:sound.step,bang:sound.bang,shout:sound.shout,breeze:sound.breeze,groan:sound.groan,people:()=>walk.actors,shadowsChanged:()=>shadowDirty=true,onLeave:overview})
 function goForAWalk(ramp=false){
  sunAway=null
  release();isOverview=false;selected=-1
  label('Spaziergang')
  promenade.enter(state,ramp)
 }
 el('stroll').onclick=()=>goForAWalk(landscape===summit?'north':false)
 addEventListener('resize',()=>promenade.resize())
 const traveller=walk.traveller
 const onRoad=()=>traveller.root.visible
 const findCart=document.createElement('button')
 findCart.textContent='Reisender mit Karre (6)'
 findCart.onclick=()=>{if(onRoad())follow(traveller)}
 menu.append(findCart)
 const jump=document.createElement('button')
 jump.textContent='Gleitflug vom Falkenstein (P)'
 jump.onclick=()=>goForAWalk(true)
 const jumpEast=document.createElement('button')
 jumpEast.textContent='Gleitflug von der Burgterrasse (O)'
 jumpEast.onclick=()=>goForAWalk('rear')
 const jumpNorth=document.createElement('button')
 jumpNorth.textContent='Gleitflug vom Nordberg (U)'
 jumpNorth.onclick=()=>goForAWalk('north')
 if(matchMedia('(pointer:fine)').matches)menu.append(jump,jumpEast,jumpNorth)
 // Distance to a projected head-to-boots segment. Keep a minimum target for touch.
 function pickPerson(event){
  const px=innerHeight*camera.zoom/span
  let best=Infinity,hit=null
  for(const actor of walk.actors){
   if(!actor.root.visible||actor===traveller&&!onRoad())continue
   const p=actor.root.position.clone().project(camera)
   if(actor.cart){
    const c=actor.cart.getWorldPosition(V()).project(camera)
    const d=Math.hypot(event.clientX-(1+c.x)*innerWidth/2,event.clientY-(1-c.y)*innerHeight/2+.73*px*cos(state.tilt))
    if(d<best&&d<Math.max(13,.84*px)){best=d;hit=actor}
   }
   const dx=event.clientX-(1+p.x)*innerWidth/2
   const dy=(1-p.y)*innerHeight/2-event.clientY
   const distance=Math.hypot(dx,dy-limit(dy,.18*px*cos(state.tilt),1.71*px*cos(state.tilt)))
   if(distance<best&&distance<Math.max(event.pointerType==='touch'?18:11,.41*px)){
    best=distance;hit=actor
   }
  }
  return hit
 }
 const fingers=new Map()
 let tap=null,candidate=null
 function pickSite(event){
  const u=event.clientX/innerWidth*2-1,v=1-event.clientY/innerHeight*2
  let nearest=Infinity,index=-1
  sites.forEach((site,i)=>{
   const p=V(site.x,site.y,site.z).project(camera)
   const d=Math.hypot((u-p.x)*innerWidth,(v-p.y)*innerHeight)*.5
   if(d<nearest&&d<site.radius*innerHeight*state.zoom/span){nearest=d;index=i}
  })
  return index
 }
 view.oncontextmenu=e=>e.preventDefault()
 view.onpointerdown=e=>{
  if(promenade.active)return
  menu.hidden=true;el('choose').setAttribute('aria-expanded','false')
  tap=!fingers.size&&e.button===0?e:null
  candidate=tap&&pickPerson(e)
  view.setPointerCapture(e.pointerId)
  fingers.set(e.pointerId,e)
 }
 view.onlostpointercapture=view.onpointercancel=e=>fingers.delete(e.pointerId)
 view.onpointerup=e=>{
  if(promenade.active)return
  fingers.delete(e.pointerId)
  if(tap&&tap.pointerId===e.pointerId){
   const actor=candidate?.root.visible?candidate:pickPerson(e)
   if(actor){follow(actor);tap=null;return}
   const index=pickSite(e)
   if(index>=0&&(index!==selected||isOverview||target.zoom<.69))focus(index)
  }
  tap=null
 }
 view.onpointermove=e=>{
  if(promenade.active)return
  const last=fingers.get(e.pointerId)
  if(!last){
   const i=pickSite(e)
   view.style.cursor=pickPerson(e)||i>=0&&(isOverview||i!==selected||target.zoom<.69)?'pointer':'grab'
   return
  }
  if(tap&&Math.hypot(tap.clientX-e.clientX,tap.clientY-e.clientY)>5)tap=null
  view.style.cursor='grabbing' 
  fingers.set(e.pointerId,e)
  const dx=e.clientX-last.clientX,dy=e.clientY-last.clientY
  if(fingers.size>1){
   const other=[...fingers.values()].find(p=>p.pointerId!==e.pointerId)
   const distance=p=>Math.max(1,Math.hypot(p.clientX-other.clientX,p.clientY-other.clientY))
   zoom(distance(e)/distance(last));if(!following)pan(dx/2,dy/2)
  }else if(e.buttons===2||e.buttons===4||e.shiftKey||moving)pan(dx,dy)
  else rotate(-dx*.006,dy*.0034)
 }
 view.addEventListener('wheel',e=>{
  e.preventDefault()
  if(promenade.active)return
  const old=target.zoom
  zoom(Math.exp(-limit(e.deltaY*(e.deltaMode?18:1),-270,270)*(e.ctrlKey ? .009 : .0022)))
  if(!following&&landscape!==engine&&target.zoom>old){
   free()
   const diff=(1/old-1/target.zoom)*span/innerHeight
   move((e.clientX-innerWidth*.5)*diff,(innerHeight*.5-e.clientY)*diff/sin(state.tilt))
  }
 },{passive:false})
 addEventListener('blur',()=>keys.clear())
 addEventListener('keyup',e=>keys.delete(e.code))
 addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey)return
  if(promenade.active){promenade.key(e);return}
  if(e.code==='KeyG'){goForAWalk(landscape===summit?'north':false);return}
  if(e.code==='KeyU'){goForAWalk('north');return}
  if(e.code==='KeyI'){vista(summit);return}
  if(e.code==='KeyO'){goForAWalk('rear');return}
  if(e.code==='KeyP'){goForAWalk(true);return}
  if(/^(Key[WASDQERF]|ShiftLeft|ShiftRight)$/.test(e.code)){keys.add(e.code);return}
  if(e.key===' '&&document.activeElement.tagName==='BUTTON')return
  const landmark=sites.findIndex(site=>site.key&&e.code==='Key'+site.key)
  if(landmark!==-1){focus(landmark);return}
  if(e.code==='KeyH'){vista(depot);return}
  if(e.code==='KeyT'){vista(engine);return}
  if(e.code==='KeyN'){vista(views[4]);return}
  if(e.code==='KeyJ'){vista(views[5]);return}
  if(e.code==='KeyV'){vista(neighbour);return}
  if(e.code==='KeyC'){vista(pasture);return}
  if(e.code==='KeyB'){vista(views[3]);return}
  const actions={Escape:overview,'7':()=>vista(views[0]),'8':()=>vista(views[1]),'9':()=>vista(views[2]),'6':findCart.onclick,'1':()=>focus(0),'2':()=>focus(1),'3':()=>focus(2),'4':()=>focus(3),'5':()=>focus(4),'+':()=>zoom(1.16),'=':()=>zoom(1.16),'-':()=>zoom(.86),' ':reset,'0':reset,
   ArrowLeft:()=>rotate(.13,0),ArrowRight:()=>rotate(-.13,0),ArrowUp:()=>rotate(0,.09),ArrowDown:()=>rotate(0,-.09)}
  if(Object.hasOwn(actions,e.key)){e.preventDefault();actions[e.key]()}
 })
 let cameraHeight=landscape.y,last=0,shadowDirty=true,shadowTime=-1,sunAway=false
 function animate(ms){
  const t=ms*.001,dt=limit(t-last,0,.09);last=t
  train=runTrain(dt)
  if(landscape===engine){
   if(!train.visible)vista(depot)
   else{
    target.x=train.x-1.6;target.z=train.z
    engine.y=train.y+2.31
   }
  }
  const timetable=el('timetable')
  timetable.hidden=landscape!==depot&&landscape!==engine&&landscape!==neighbour
  if(!timetable.hidden){
   const board=landscape===depot?train.boards[0]:landscape===neighbour?train.boards[1]:train
   const line=(board.stopped?'Abfahrt':'Ankunft')+' in '+Math.ceil(board.remaining)+' s'
   if(timetable.textContent!==line)timetable.textContent=line
  }
  walk(dt,lightness)
  const available=onRoad()
  if(findCart.hidden===available)findCart.hidden=!available
  if(following){
   if(!following.root.visible||following===traveller&&!available)free()
   else{
    const p=following.root.position
    target.x=p.x;target.z=p.z
    marker.position.copy(p);marker.position.y+=.04
   }
  }
  keysDown(dt)
  for(const key in state)state[key]+=(target[key]-state[key])*(1-Math.exp(-dt*15))
  const {az,tilt,x,z,zoom}=state
  if(promenade.active)promenade.update(dt,t,lightness)
  else{
   if(clearView(state))shadowDirty=true
   // One detailed shadow map serves whichever village is in view.
   const away=Math.hypot(state.x-villageX,state.z-villageZ)<70
   if(away!==sunAway){
    sunAway=away;shadowDirty=true
    sun.target.position.set(away?villageX:0,away?level:0,away?villageZ:0)
    sun.position.set(-22,38.5,19.25).add(sun.target.position);sun.target.updateMatrixWorld()
   }
  }
  if(shadowDirty&&t-shadowTime>.25){
   renderer.shadowMap.needsUpdate=true
   shadowDirty=false;shadowTime=t
  }
  animateRiver(t);animateLife(t,lightness);graze(dt)
  rotors.forEach((wings,i)=>wings.rotation.z=.53+i+t*(.23-.03*i))
  const landmark=!isOverview&&sites[selected]?.size?sites[selected]:null
  const aim=(landscape||landmark)?.y??(following?following.root.position.y+.97:
   1.12+Math.max(0,height(x,z))+Math.max(0,1-Math.hypot(x-sites[2].x,z-sites[2].z)/7)*1.46)
  cameraHeight+=(aim-cameraHeight)*(1-Math.exp(-dt*11))
  const center=V(x,cameraHeight,z)
  // Raise the viewing angle at close range if an intervening ridge hides the target.
  let pitch=tilt
  if(!landscape&&span/zoom<80){
   for(let d=3;d<=500;d*=1.24){
    const ridge=height(x+sin(az)*d,z+cos(az)*d)
    pitch=Math.max(pitch,Math.atan2(ridge-cameraHeight+.65,d))
   }
  }
  camera.position.copy(center).addScaledVector(V(sin(az)*cos(pitch),sin(pitch),cos(az)*cos(pitch)),580)
  camera.lookAt(center);camera.zoom=zoom;camera.updateProjectionMatrix()
  const walking=promenade.active,{player}=promenade,ear=promenade.ear()
  el('rose').setAttribute('transform','rotate('+((walking?player.az:az)*180/PI)+')')
  lightness+=((day?1:0)-lightness)*(1-Math.exp(-dt*3.1))
  const l=lightness
  // On foot the ears are at the player, as close as the nearest zoom.
  sound.update(walking?{...ear,tilt,zoom:ear.near*span/14}:state,span,l,train,selected)
  sky.color.set(0x7390cf).lerp(C(0xfff9f1),l)
  sky.groundColor.set(0x584671).lerp(C(0x998493),l)
  sky.intensity=.93+.59*l
  sun.color.set(0x789de8).lerp(C(0xffe1ad),l);sun.intensity=.94+1.44*l
  scene.fog.color.set(0x2a3c58).lerp(C(0xd6e3ea),l)
  scene.background.copy(scene.fog.color)
  lights.forEach(({light,glow,strength},i)=>{
   const p=1+.046*sin(t*4+i)+.022*cos(t*13+i)
   // Lanterns stay subtle by day and take over after dark.
   light.intensity=strength?strength*p*(5-4.8*l):(i===0?1.4:.38)*p*(6-5*l)
   if(glow)glow.material.opacity=(.95-l*.62)*p
  })
  smoke.forEach((plume,j)=>plume.forEach((s,i)=>{
   const [cx,cy,cz]=chimneys[j]
   const u=(t*.215+i/plume.length+j*.28)%1
   s.position.set(cx+u*u*1.52+sin(i*17+t)*.19*u,cy+u*3.9,cz+u*.36*cos(t+i))
   s.scale.setScalar(.54+u*1.63);s.material.opacity=.245*sin(PI*Math.sqrt(u))*(.36+.64*l)
  }))
  dust.forEach((s,i)=>{
   s.position.y+=dt*.15*cos(t*.85+i);s.position.x+=dt*.19*sin(.58*t+i)
   s.material.opacity=(.5+.5*cos(t*1.4+i))*(.97-.49*l)
  })
  renderer.render(promenade.scene??scene,walking?promenade.camera:camera)
  const held=promenade.overlay
  if(held){
   // Draw the rifle on top, so that it never pokes into a wall.
   renderer.autoClear=false;renderer.clearDepth();renderer.render(held.scene,held.camera);renderer.autoClear=true
  }
  el('loading').hidden=true
  requestAnimationFrame(animate)
 }
 animate(performance.now())
}
try{start()}catch(error){el('loading').textContent='Die 3D-Ansicht konnte nicht starten. '+error.message;console.error(error)}
