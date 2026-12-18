import {sin,cos,TAU,smooth} from './math.js'

// Make short mono samples once, then play them at the actual wheel cadence.
// The whistle combines three pipes with a small pressure drop at release.
export function trainSamples(rate){
 let seed=341
 const noise=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/2147483648-1)
 function make(length,fn){
  return Float32Array.from({length:Math.ceil(length*rate)},(_,i)=>fn(i/rate))
 }
 let low=0,mid=0
 const puff=make(.32,t=>{
  low+=.032*(noise()-low)
  mid+=.18*(noise()-mid)
  return smooth(t/.019)*Math.exp(-t*14)*(mid+2.2*low+.17*sin(TAU*74*t))
 })
 const roll=make(.39,t=>{
  const strike=u=>u<0?0:Math.exp(-u*27)*(.34*sin(TAU*103*u)+.24*sin(TAU*237*u)+.14*noise())
  return strike(t)+.81*strike(t-.115)
 })
 const whistle=make(1.74,t=>{
  const pressure=smooth(t/.12)*smooth((1.74-t)/.32)
  const time=t-.004*sin(t*12)*Math.exp(-t*9)-.014*Math.max(0,t-1.42)**2
  return pressure*(.31*sin(TAU*369*time)+.18*sin(TAU*464*time)+.13*sin(TAU*550*time)+.07*sin(TAU*738*time)+.037*noise())
 })
 return {puff,roll,whistle}
}
export function trainMix({x,z,az,zoom},span,train){
 const dx=train.x-x,dz=train.z-z,d=Math.hypot(dx,dz)
 const gain=(.19+.81*Math.min(1,zoom*24/span))*(1-smooth((d-16)/96))/(1+(d/27)**2)
 return {gain,pan:.84*Math.tanh((dx*cos(az)-dz*sin(az))/17),cutoff:800+6100/(1+d/25)}
}
export function trainAudio(ctx,output){
 const buffers={}
 for(const [name,data] of Object.entries(trainSamples(ctx.sampleRate))){
  const buffer=ctx.createBuffer(1,data.length,ctx.sampleRate)
  buffer.copyToChannel(data,0);buffers[name]=buffer
 }
 const filter=ctx.createBiquadFilter(),gain=ctx.createGain(),pan=ctx.createStereoPanner()
 filter.type='lowpass';gain.gain.value=0
 filter.connect(gain).connect(pan).connect(output)
 function play(name,level,pitch=1){
  const source=ctx.createBufferSource(),volume=ctx.createGain()
  source.buffer=buffers[name];volume.gain.value=level;source.playbackRate.value=pitch
  source.connect(volume).connect(filter)
  source.onended=()=>{source.disconnect();volume.disconnect()}
  source.start()
 }
 let previous
 return (state,span,train)=>{
  const mix=trainMix(state,span,train)
  gain.gain.setTargetAtTime(train.visible?mix.gain:0,ctx.currentTime,.07)
  pan.pan.setTargetAtTime(mix.pan,ctx.currentTime,.06)
  filter.frequency.setTargetAtTime(mix.cutoff,ctx.currentTime,.09)
  if(previous&&train.visible&&mix.gain>.002){
   if(train.stopped&&previous.remaining>2&&train.remaining<=2)play('whistle',.34)
   if(train.x>=-42&&previous.x< -42)play('whistle',.23,.975)
   const crossed=spacing=>Math.floor(previous.x/spacing)!==Math.floor(train.x/spacing)
   if(train.speed>0&&crossed(1.08))play('puff',.49,.83+.02*train.speed)
   if(train.speed>0&&crossed(4.8))play('roll',.38)
  }
  previous=train
 }
}
