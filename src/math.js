export const PI=Math.PI, TAU=2*PI, {sin,cos,sqrt,abs,hypot}=Math
let seed=41727
export const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
export const r=(a,b)=>a+(b-a)*rand(),pick=a=>a[Math.floor(rand()*a.length)]
export const clamp=x=>Math.min(1,Math.max(0,x)), smooth=x=>(x=clamp(x),x*x*(3-2*x))
const values=Float32Array.from({length:65536},rand)
function sample(x,z){return values[(x&255)+((z&255)<<8)]}
export function noise(x,z){
 const i=Math.floor(x),j=Math.floor(z),u=smooth(x-i),v=smooth(z-j)
 return (sample(i,j)*(1-u)+sample(i+1,j)*u)*(1-v)+(sample(i,j+1)*(1-u)+sample(i+1,j+1)*u)*v
}
// Decorate without shifting the random sequence that lays out everything built later.
export function undisturbed(fn){
 const saved=seed
 fn();seed=saved
}
