import * as T from 'three'
import {scene,PI,sin,cos,box,cyl,rod,flush,canvas,texture,flat,metal} from './core.js'
import {orbAt} from './furniture.js'
import {horde,rising,falling} from './undead.js'
import {smooth} from './math.js'

const looks=[
 {skin:0x8fb36a,vest:0x4b5d50,cloth:0xcfc9ad,hose:0x4d3a2c,hat:0x3c4a3c},
 {skin:0x7fa58a,vest:0x6b3b34,cloth:0xb9b6a2,hose:0x3d3a38,hat:0},
 {skin:0xa3b06a,vest:0x4a4f6b,cloth:0xc6bda0,hose:0x55432f,hat:0x5a4a34},
 {skin:0x86ab72,vest:0x5b5a3a,cloth:0xbfc2b0,hose:0x443129,hat:0},
 {skin:0x95a98c,vest:0x5a3f5e,cloth:0xcbc3ac,hose:0x3f3427,hat:0x2f3a40}
]
// Torn costume, crooked head and glowing eyes. The figure looks towards -Z.
function figure({skin,vest,cloth,hose,hat},index){
 const root=new T.Group(),body=new T.Group(),head=new T.Group(),limb=()=>new T.Group()
 const arms=[limb(),limb()],legs=[limb(),limb()]
 orbAt(0,1.16,0,.225,.31,.16,vest);cyl(0,.9,0,.19,.14,hose,flat);cyl(0,.97,0,.198,.045,0x241a12,flat);box(0,.97,-.19,.08,.07,.03,0x9c8a52,metal)
 // Ribs show through one tear, a patch covers another.
 for(let i=0;i<3;i++)box(.09,1.12+i*.075,-.15+i*.008,.13,.026,.03,0xe8e2c8,flat);box(-.1,1.2,-.148,.11,.12,.02,0xa4823f,flat,0,0,.3)
 for(const s of [-1,1])rod([s*.11,1.42,-.08],[s*.09,.99,-.165],.018,0x5e3a26,flat)
 flush(body)
 orbAt(0,.17,0,.165,.195,.16,skin);box(0,.075,-.125,.13,.05,.06,0x2a1512,flat);for(const x of [-.035,.03])box(x,.095,-.152,.026,.03,.02,0xf1ead0,flat)
 for(const s of [-1,1]){orbAt(s*.062,.2,-.13,.046,.05,.035,0x2b2f20);orbAt(s*.062,.2,-.157,.024,.026,.016,s>0?0xfff27a:0xff9a4a,new T.MeshBasicMaterial());orbAt(s*.165,.17,0,.028,.05,.035,skin)}
 orbAt(0,.15,-.17,.026,.035,.03,skin);for(let i=0;i<6;i++)rod([-.1+i*.04,.33,.02],[-.13+i*.052,.42+.03*(i%2),.05],.014,0x3b3a2a,flat)
 if(hat){cyl(.02,.32,.01,.26,.03,hat,flat,.12,0,-.16);cyl(.035,.4,.02,.15,.15,hat,flat,.12,0,-.16)}
 flush(head);head.position.set(.02,1.48,-.03);head.rotation.z=index%2?.28:-.24
 arms.forEach((arm,i)=>{
  rod([0,0,0],[0,-.27,0],.066,cloth,flat);rod([0,-.27,0],[0,-.55,-.02],i===index%2?.04:.052,i===index%2?skin:cloth,flat);orbAt(0,-.6,-.02,.055,.07,.05,skin)
  for(let k=-1;k<=1;k++)rod([k*.028,-.63,-.02],[k*.036,-.71,-.05],.013,skin,flat)
  flush(arm);arm.position.set(i?.25:-.25,1.38,0);body.add(arm)
 })
 legs.forEach((leg,i)=>{
  rod([0,0,0],[0,-.38,0],.1,hose,flat);rod([0,-.36,0],[0,-.78,.02],i?.055:.068,i?skin:cloth,flat);orbAt(0,-.83,-.06,.075,.06,.15,i?skin:0x2c2018)
  flush(leg);leg.position.set(i?.105:-.105,.89,0);root.add(leg)
 })
 body.add(head);root.add(body);root.rotation.order='YXZ'
 return {root,body,head,arms,legs}
}
export function zombies({ground,free}){
 const c=canvas(64),g=c.createRadialGradient(32,32,2,32,32,32);g.addColorStop(0,'#fff');g.addColorStop(1,'#ffffff00');c.fillStyle=g;c.fillRect(0,0,64,64)
 const map=texture(c),pack=horde({ground,free})
 const figures=pack.all.map((_,i)=>{
  const f=figure(looks[i%looks.length],i);f.root.visible=false;scene.add(f.root)
  f.shade=new T.Mesh(new T.CircleGeometry(.62,20).rotateX(-PI/2),new T.MeshBasicMaterial({map,color:0x140d08,transparent:true,opacity:.5,depthWrite:false}))
  f.shade.visible=false;scene.add(f.shade);return f
 })
 return {
  // Same shape as the list of villagers, so the rifle can aim at both.
  actors:figures,
  hit:i=>figures[i].down=pack.hit(i)||figures[i].down,
  hide(){pack.clear();for(const f of figures)f.root.visible=f.shade.visible=false},
  update(dt,t,player){
   const events=pack.update(dt,player)
   pack.all.forEach((z,i)=>{
    const {root,body,head,arms,legs,shade}=figures[i],on=z.state!=='gone'
    root.visible=shade.visible=on
    figures[i].down=z.state==='fall'
    if(!on)return
    const up=z.state==='rise'?smooth(z.time/rising):1,down=z.state==='fall'?z.time:0
    const drop=smooth(down/.55),sink=smooth((down-1.5)/(falling-1.5)),walk=t*(2.6+2.2*z.pace)+i*2,near=z.pace>1
    root.position.set(z.x,z.y-1.95*(1-up)-.75*sink,z.z);root.rotation.set(drop*1.5,z.az,.07*sin(walk*.5)*(1-drop))
    if(drop)root.position.y+=.12*drop
    body.rotation.x=-.16-.05*sin(walk);body.rotation.z=.08*sin(walk)
    legs.forEach((leg,k)=>{leg.rotation.x=(k?1:-1)*sin(walk)*.42*Math.min(1,z.pace*1.3)*(k?.55:1)})
    const lift=z.state==='rise'?2.7:near?1.5:.45
    arms.forEach((arm,k)=>{arm.rotation.x+=((drop?2.4:lift+(k?.13:-.1)+.1*sin(t*2.1+k*2+i))-arm.rotation.x)*(1-Math.exp(-dt*6));arm.rotation.z=(k?1:-1)*(.08+.9*drop)})
    head.rotation.x=.12*sin(t*1.3+i);head.rotation.y=.25*sin(t*.7+i*2)
    shade.position.set(z.x,ground(z.x,z.z)+.05,z.z);shade.material.opacity=.5*up*(1-sink)
   })
   return events
  }
 }
}
