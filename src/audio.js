import {trainAudio} from './train-sound.js'
import church from '../audio/church.mp3'
import school from '../audio/school.mp3'
import creek from '../audio/creek.mp3'
import wheel from '../audio/wheel.mp3'
import axe from '../audio/axe.mp3'
import farm from '../audio/farm.mp3'
import forest from '../audio/forest.mp3'
import wind from '../audio/wind.mp3'
import inn from '../audio/inn.mp3'
import steps from '../audio/steps.mp3'
import stone from '../audio/stone.mp3'
import {mix,footfall} from './soundscape.js'

const tracks={church,school,creek,wheel,axe,farm,forest,wind,inn,steps,stone}
export function audioController(button){
 let ctx,output,loading,ready=false,enabled=false,previous=null
 const channels={},samples={},lastSample={}
 let limiter,listener,woodMix,railSound
 let rush=null
 let lastSite=-1,nextBell=0,nextName='church',ringing
 function indicate(message){
  const active=enabled&&ready
  button.setAttribute('aria-pressed',String(active))
  button.title=message||(active?'Ton ausschalten (M)':'Ton einschalten (M)')
  button.setAttribute('aria-label',button.title)
 }
 async function decode(){
  const buffers=await Promise.all(Object.entries(tracks).map(async ([name,encoded])=>{
   const bytes=Uint8Array.from(atob(encoded),c=>c.charCodeAt(0))
   return [name,await ctx.decodeAudioData(bytes.buffer)]
  }))
  limiter=ctx.createDynamicsCompressor()
  limiter.threshold.value=-12;limiter.knee.value=9;limiter.ratio.value=5
  limiter.attack.value=.005;limiter.release.value=.24
  output=ctx.createGain();output.gain.value=0
  limiter.connect(output).connect(ctx.destination)
  for(const [name,buffer] of buffers){
   if(name==='steps'||name==='stone'||name==='axe'){samples[name]=buffer;continue}
   const gain=ctx.createGain(),filter=ctx.createBiquadFilter(),pan=ctx.createStereoPanner()
   gain.gain.value=0
   filter.type='lowpass';filter.Q.value=-.8;filter.frequency.value=3500
   filter.connect(gain).connect(pan).connect(limiter)
   if(name==='church'||name==='school'){
    samples[name]={buffer,filter}
   }else{
    const player=ctx.createBufferSource()
    player.buffer=buffer;player.loop=true
    player.connect(filter);player.start(0)
   }
   channels[name]={gain:gain.gain,cutoff:filter.frequency,pan:pan.pan}
  }
  nextBell=ctx.currentTime+32
  railSound=trainAudio(ctx,limiter)
  ready=true
 }
 function volume(){
  if(!output)return
  output.gain.setTargetAtTime((enabled&&!document.hidden) ? .77 : 0,ctx.currentTime,.065)
 }
 async function setEnabled(on){
  enabled=on
  if(!on){speech?.cancel();volume();indicate();return}
  try{
   if(!ctx)ctx=new AudioContext()
   const playing=ctx.resume()
   if(!loading){indicate('Geräusche werden geladen …');loading=decode()}
   await Promise.all([playing,loading])
   volume();indicate()
  }catch(error){
   enabled=false;loading=null
   indicate('Ton konnte nicht starten. Erneut versuchen')
   console.warn('Audiowiedergabe',error)
  }
 }
 // Safari and other browsers require a user gesture for initial playback.
 function gesture(e){
  if(e.target.closest?.('#sound')||e.code==='KeyM'||e.metaKey||e.ctrlKey||e.altKey)return
  if(!ctx)setEnabled(true)
 }
 button.onclick=()=>setEnabled(!enabled)
 addEventListener('pointerdown',gesture)
 addEventListener('keydown',e=>{
  if(e.code==='KeyM'&&!e.repeat&&!e.metaKey&&!e.ctrlKey&&!e.altKey)setEnabled(!enabled)
  else gesture(e)
 })
 document.addEventListener('visibilitychange',volume)
 indicate()
 // Speech stays on this computer: voices that need a server are never used.
 const speech=globalThis.speechSynthesis
 // Browsers load their list of voices only after the first request.
 speech?.getVoices()
 function shout(who=0){
  if(!enabled||document.hidden||!speech)return
  const voices=speech.getVoices().filter(v=>v.localService&&/^de\b/i.test(v.lang))
  if(!voices.length)return
  const line=new SpeechSynthesisUtterance('Spinnst du?!')
  line.voice=voices[who%voices.length];line.lang=line.voice.lang
  line.pitch=.75+.13*(who*3%7);line.rate=1+.06*(who%4)
  speech.cancel();speech.speak(line)
 }
 function play(name,pitch,level,spatial){
  if(!ready||!enabled||document.hidden||!spatial)return
  const {gain,pan,cutoff}=spatial
  if(gain<.002)return
  const count=name==='steps'?12:8
  const index=((lastSample[name]??0)+1+Math.floor(Math.random()*(count-1)))%count
  lastSample[name]=index
  const source=ctx.createBufferSource(),volume=ctx.createGain(),panner=ctx.createStereoPanner(),filter=ctx.createBiquadFilter()
  source.buffer=samples[name]
  source.playbackRate.value=pitch*(.945+Math.random()*.11)
  volume.gain.value=gain*(.77+.23*Math.random())*level
  panner.pan.value=pan;filter.frequency.value=cutoff;filter.Q.value=-.8
  source.connect(filter).connect(volume).connect(panner).connect(limiter)
  // The files hold isolated 400 ms samples. Start once per impact.
  source.start(0,index*.4,.395)
  source.onended=()=>{source.disconnect();filter.disconnect();volume.disconnect();panner.disconnect()}
 }
 // Ring once on arrival and occasionally during the day. Keep these
 // one-shots on the same spatial mixer as the continuous outdoor sounds.
 function bells(site,day){
  let name
  if(site!==lastSite){
   lastSite=site
   if(site===5)name='church'
   if(site===6)name='school'
  }
  if(day<.6||document.hidden)return
  if(!name&&ctx.currentTime>=nextBell)name=nextName
  if(!name)return
  if(ringing){
   ringing.volume.gain.setTargetAtTime(0,ctx.currentTime,.045)
   ringing.source.stop(ctx.currentTime+.25)
  }
  const {buffer,filter}=samples[name]
  const source=ctx.createBufferSource(),volume=ctx.createGain()
  source.buffer=buffer
  source.connect(volume).connect(filter)
  ringing={source,volume}
  source.onended=()=>{
   source.disconnect();volume.disconnect()
   if(ringing?.source===source)ringing=null
  }
  source.start(ctx.currentTime+.24)
  nextName=name==='church'?'school':'church'
  nextBell=ctx.currentTime+85
 }
 function update(state,span,day,train,site){
  listener={...state,span}
  if(!ready||!enabled)return
  bells(site,day)
  if(train&&!document.hidden)railSound(state,span,train)
  if(previous&&Math.abs(day-previous.day)<.002&&span===previous.span&&
   ['x','z','az','zoom'].every(key=>Math.abs(previous[key]-state[key])<.0005))return
  previous={...state,span,day}
  const targets=mix(state,span,day)
  woodMix=targets.wood
  for(const [name,fields] of Object.entries(channels)){
   for(const [param,node] of Object.entries(fields)){
    node.setTargetAtTime(targets[name][param],ctx.currentTime,param==='gain' ? .11 : .075)
   }
  }
 }
 return {update,
  step:(x,z,paving,person)=>play(paving?'stone':'steps',[.96,1.08,1.01][person],paving?1.12:1,listener&&footfall(listener,x,z)),
  chop:()=>play('axe',1,1.65,woodMix),
  shout,
  // A hollow groan, placed in stereo like the footsteps of the villagers.
  groan(x,z,hurt=false){
   if(!ready||!enabled||document.hidden||!listener)return
   const {gain,pan}=footfall(listener,x,z),level=Math.max(gain,.035)*(hurt?1.5:1.15),t=ctx.currentTime,length=hurt?.7:1.5+Math.random()*.7
   const voice=ctx.createOscillator(),wobble=ctx.createOscillator(),depth=ctx.createGain(),volume=ctx.createGain(),panner=ctx.createStereoPanner(),base=66+Math.random()*30
   voice.type='sawtooth';voice.frequency.setValueAtTime(base*(hurt?1.7:.9),t);voice.frequency.linearRampToValueAtTime(base*1.25,t+length*.35);voice.frequency.linearRampToValueAtTime(base*.62,t+length)
   wobble.frequency.value=5+Math.random()*4;depth.gain.value=5;wobble.connect(depth).connect(voice.frequency)
   volume.gain.setValueAtTime(0,t);volume.gain.linearRampToValueAtTime(level,t+.16);volume.gain.setValueAtTime(level,t+length*.55);volume.gain.linearRampToValueAtTime(0,t+length)
   panner.pan.value=pan
   const mouths=[[430,5,1],[820,7,.6],[2300,8,.13]].map(([f,q,g])=>{
    const filter=ctx.createBiquadFilter(),part=ctx.createGain();filter.type='bandpass';filter.Q.value=q;part.gain.value=g*2.4
    filter.frequency.setValueAtTime(f*.75,t);filter.frequency.linearRampToValueAtTime(f*1.2,t+length*.4);filter.frequency.linearRampToValueAtTime(f*.7,t+length)
    voice.connect(filter).connect(part).connect(volume);return [filter,part]
   }).flat()
   volume.connect(panner).connect(limiter);voice.start(t);wobble.start(t);voice.stop(t+length);wobble.stop(t+length)
   voice.onended=()=>[voice,wobble,depth,volume,panner,...mouths].forEach(n=>n.disconnect())
  },
  // Rushing air around the glider, from 0 (silent) to 1.
  breeze(level){
   if(!ready)return
   if(!rush){
    if(!level)return
    const buffer=ctx.createBuffer(1,ctx.sampleRate*3,ctx.sampleRate),data=buffer.getChannelData(0)
    for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
    const source=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),volume=ctx.createGain()
    source.buffer=buffer;source.loop=true;filter.type='bandpass';filter.Q.value=.6;volume.gain.value=0
    source.connect(filter).connect(volume).connect(limiter);source.start();rush={filter,volume}
   }
   rush.volume.gain.setTargetAtTime(.17*level*level,ctx.currentTime,.25)
   rush.filter.frequency.setTargetAtTime(260+620*level,ctx.currentTime,.25)
  },
  bang(indoors){
   if(!ready||!enabled||document.hidden)return
   // Black powder: a sharp crack, a deep thump and an echo from the hills.
   const t=ctx.currentTime,length=indoors?.5:1.7,buffer=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*length),ctx.sampleRate),data=buffer.getChannelData(0)
   for(let i=0;i<data.length;i++){
    const s=i/ctx.sampleRate,echo=indoors?0:.13*Math.exp(-(((s-.42)/.09)**2))+.07*Math.exp(-(((s-.85)/.16)**2))
    data[i]=(Math.random()*2-1)*(Math.exp(-s*24)+echo)
   }
   const source=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),volume=ctx.createGain(),thump=ctx.createOscillator(),body=ctx.createGain()
   source.buffer=buffer;filter.type='lowpass';filter.frequency.setValueAtTime(7200,t);filter.frequency.exponentialRampToValueAtTime(650,t+.35)
   volume.gain.value=.8;thump.frequency.setValueAtTime(130,t);thump.frequency.exponentialRampToValueAtTime(38,t+.2)
   body.gain.setValueAtTime(.85,t);body.gain.exponentialRampToValueAtTime(.001,t+.3)
   source.connect(filter).connect(volume).connect(limiter);thump.connect(body).connect(limiter)
   source.start(t);thump.start(t);thump.stop(t+.32)
   source.onended=()=>{source.disconnect();filter.disconnect();volume.disconnect();thump.disconnect();body.disconnect()}
  }
 }
}
