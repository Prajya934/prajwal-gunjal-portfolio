import {useEffect,useState} from 'react'
import './behind.css'

const stages=[
 ['Requirements','What should happen?','I start with the shopper’s goal. If one item costs ₹215, adding a second should update the total immediately.','2 × ₹215','Expected: ₹430','What should change?'],
 ['Test design','Where could it break?','I try one item, two items and removing the last one. For each action, I write down what the shopper should see.','1 → 2 → 0','3 scenarios','What if the cart is empty?'],
 ['Automation','Can I catch the bug?','I use Selenium to change the quantity and read the new total. In this example, the cart still shows ₹215 for two items.','₹215 ≠ ₹430','Stale total','Found the bug!'],
 ['Reporting','Did the fix work?','I share the steps, a screenshot and both totals. After the fix, I rerun the same check and confirm the cart shows ₹430.','₹430 = ₹430','Retest passed','That adds up!']
]

export default function BehindCode(){
 const [step,setStep]=useState(0)
 const [pose,setPose]=useState('typing')
 const [tick,setTick]=useState(0)
 function play(next:string){
  setPose(next)
  setTick(t=>t+1)
 }
 useEffect(()=>{
  if(pose==='sleep')return
  const timer=window.setTimeout(()=>setPose(pose==='typing'?'sleep':'typing'),pose==='typing'?30000:2300)
  return ()=>window.clearTimeout(timer)
 },[pose,tick])
 const s=stages[step]
 const bubble=pose==='wave'?'Hey, I’m Prajwal!':pose==='sip'?'Coffee break!':pose==='sleep'?'Z z z …':s[5]
 return <section id="behind-code" className="studio backstage" aria-labelledby="behind-title">
 <span id="lab" aria-hidden="true"/>
 <div className="tag">02 / HOW I WORK</div>
 <h2 id="behind-title">Behind the <em>Code</em></h2>
 <div className="bc-grid">
 <div className="bc-art">
 <button type="button" className={'bc-stage '+pose} aria-label="Say hello to Prajwal" onPointerEnter={e=>{if(e.pointerType==='mouse')play('wave')}} onClick={()=>play('wave')}>
 <svg viewBox="0 0 500 320" aria-hidden="true">
 <defs>
 <linearGradient id="hood" x2=".7" y2="1"><stop stopColor="#decaff"/><stop offset="1" stopColor="#7853cd"/></linearGradient>
 <radialGradient id="skin" cx=".6" cy=".36" r=".72"><stop stopColor="#ffc28f"/><stop offset="1" stopColor="#b76445"/></radialGradient>
 <linearGradient id="hair" x2=".25" y2="1"><stop stopColor="#53405d"/><stop offset=".8" stopColor="#201928"/></linearGradient>
 </defs>
 <g fill="#d6bbff"><path d="M55 79l3 9 9 3-9 3-3 9-3-9-9-3 9-3M400 41l3 8 8 3-8 3-3 8-3-8-8-3 8-3"/><circle cx="342" cy="86" r="2"/><circle cx="90" cy="47" r="2"/></g>
 <rect x="92" y="117" width="146" height="158" rx="45" fill="#15101f" stroke="#654b8d" strokeWidth="4"/>
 <path fill="url(#hood)" d="M101 269Q96 184 166 183Q239 181 237 269Z"/>
 <path d="M142 208l21 18 28-20m-37 13v24m21-24v24" stroke="#efe3ff" strokeWidth="4" strokeLinecap="round" fill="none"/>
 <g className="bc-head">
 <g fill="url(#skin)"><circle cx="99" cy="153" r="15"/><circle cx="238" cy="153" r="15"/><rect x="103" y="83" width="133" height="126" rx="54"/></g>
 <path fill="url(#hair)" d="M105 160Q79 118 97 100L84 101Q96 72 122 72L110 59Q133 52 150 62Q216 40 242 91L251 85Q254 112 237 115L232 154L218 112Q185 131 154 111L163 123Q134 120 122 110Z"/>
 <path d="M122 83q31-20 57-13" stroke="#79658c" strokeWidth="6" strokeLinecap="round" fill="none"/>
 <g fill="none" stroke="#342335" strokeWidth="5" strokeLinecap="round"><path d="M134 136q9-5 17-2m38 0q9-3 17 2M158 180q12 12 25 0"/>
 {pose==='sleep'?<path d="M134 154q9 7 18 0m36 0q9 7 18 0"/>:<g className="bc-eyes"><path d="M144 150v8m53-8v8" strokeWidth="10"/><path d="M145 150h1m52 0h1" stroke="white" strokeWidth="3"/></g>}</g>
 <path d="M123 167h12m70 0h12" stroke="#e97f72" strokeWidth="7" strokeLinecap="round"/>
 <path d="M97 142Q87 53 173 53Q249 53 241 145" fill="none" stroke="#b59aea" strokeWidth="8"/>
 <g fill="url(#hood)" stroke="#463458" strokeWidth="4"><rect x="82" y="130" width="25" height="47" rx="12"/><rect x="231" y="130" width="24" height="47" rx="12"/></g>
 </g>
 <rect x="23" y="262" width="454" height="23" rx="10" fill="#58416d"/><rect x="23" y="257" width="454" height="16" rx="8" fill="#b7a0d5"/>
 <path d="M134 254h115l12 12H119Z" fill="#282031" stroke="#e9daff" strokeWidth="3"/>
 <g className="bc-arm"><path d="M114 226Q96 250 146 250" stroke="url(#hood)" strokeWidth="28" fill="none" strokeLinecap="round"/><rect x="133" y="239" width="33" height="22" rx="11" fill="url(#skin)"/></g>
 <g className="bc-right"><path d="M217 227l-9 21" stroke="#a080eb" strokeWidth="30" strokeLinecap="round"/><rect x="184" y="238" width="34" height="22" rx="11" fill="url(#skin)"/></g>
 <g className="bc-cup"><circle cx="51" cy="244" r="10" fill="none" stroke="#89e4cd" strokeWidth="5"/><rect x="53" y="227" width="36" height="35" rx="9" fill="#97f1db"/><ellipse cx="71" cy="230" rx="16" ry="4" fill="#583934"/></g>
 <path d="M355 223v37m-36 0h72" stroke="#433158" strokeWidth="13" strokeLinecap="round"/>
 <rect x="264" y="114" width="184" height="121" rx="13" fill="#151122" stroke="#9982ba" strokeWidth="6"/>
 <g textAnchor="middle" fontFamily="Arial,sans-serif"><text x="356" y="143" fill="#c5aedf" fontSize="12" letterSpacing="2">CART / 0{step+1}</text>
 <text x="356" y="178" fill="white" fontSize="23" fontWeight="bold">{s[3]}</text>
 <text x="356" y="207" fill={step===2?'#ff9fae':'#92efd7'} fontSize="17">{s[4]}</text>
 <rect x="234" y="10" width="238" height="42" rx="21" fill="#f4eaff"/><path d="M255 46l-9 19 30-17" fill="#f4eaff"/>
 <text x="353" y="37" fill="#291b39" fontSize="17" fontWeight="bold">{bubble}</text></g>
 </svg></button>
 <div className="bc-tools"><button onClick={()=>play('wave')}>Say hello</button><button onClick={()=>play('sip')}>Coffee break</button></div>
 </div>
 <div className="bc-copy"><div className="tag">EXAMPLE / SHOPPING CART</div>
 <div className="bc-tabs" role="group" aria-label="How I work">{stages.map(([label],i)=><button key={label} aria-pressed={step===i} onClick={()=>{setStep(i);play('typing')}}>{label}</button>)}</div>
 <div aria-live="polite" aria-atomic="true"><h3>{s[1]}</h3><p>{s[2]}</p></div>
 <button className="bc-next" onClick={()=>{setStep((step+1)%4);play('typing')}}>{step===3?'Start again ↺':'Next: '+stages[step+1][0]+' →'}</button>
 </div></div></section>
}