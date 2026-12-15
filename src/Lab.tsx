import {useState} from 'react'

const tabs=['Cart tests','Shipment API','Bug hunt']
const scenarios=[
 ['Quantity','2','Expected 2 items. The count is correct.'],
 ['Unit price','₹215','Expected ₹215 per item. The price is correct.'],
 ['Subtotal','₹215','2 × ₹215 should be ₹430. The displayed subtotal is stale.'],
 ['Delivery','Free','The order qualifies for free delivery.'],
 ['Order total','₹860','Free delivery means the total should be ₹430.'],
 ['Checkout','Disabled','A valid cart with two items should allow checkout.']
]
export default function Lab(){
 const [tab,select]=useState(0), [qty,setQty]=useState(2), [bug,setBug]=useState(true)
 const [report,show]=useState<boolean[]>([]), [id,setId]=useState('QA-204')
 const [hits,mark]=useState<number[]>([]), [feedback,hint]=useState('')
 const passed=report.filter(Boolean).length
 const actual=bug?215:215*qty
 const response=id.trim()==='QA-204'?200:id.trim()?404:400
 function reset(){show([]);hint('');mark([])}
 return <section id="lab" className="studio">
 <div className="tag">02 / INTERACTIVE LAB</div><h2>Interactive <em>Testing Demo</em></h2>
 <div className="switches">{tabs.map((t,i)=><button key={t} aria-pressed={tab===i} onClick={()=>{select(i);reset()}}>{t}</button>)}</div>
 <div className="console">
 <div><div className="tag">LOCAL SIMULATION</div>
 {tab===0?<><h3>Does the subtotal change?</h3><p>A customer changes the number of items. Check whether the cart still shows the old price.</p>
 <label>Quantity <select value={qty} onChange={e=>{setQty(+e.target.value);show([])}}>{[1,2,3,4].map(x=><option key={x}>{x}</option>)}</select></label>
 <p>₹215 each · Cart shows <b>₹{actual}</b></p>
 <button className="mint" onClick={()=>show([qty>0,actual===qty*215,actual===qty*215])}>Run checks ▶</button>
 <button onClick={()=>{setBug(!bug);show([])}}>{bug?'Apply fix':'Restore bug'}</button></>:
 tab===1?<><h3>Check a shipment</h3><p>Try QA-204, an unknown ID or an empty field. Inspect the simulated HTTP response.</p>
 <form onSubmit={e=>{e.preventDefault();show([response===200,response===200])}}><input aria-label="Shipment ID" value={id} maxLength={26} onChange={e=>{setId(e.target.value);show([])}}/><button className="mint">Send GET</button></form></>:
 <><h3>Spot the three bugs</h3><p>Two items at ₹215 each. Shipping is free and checkout should be available. Select the incorrect fields.</p><strong>{hits.length} / 3 found</strong><p aria-live="polite">{feedback}</p><button onClick={reset}>Reset</button></>}
 </div>
 <div className="terminal" aria-live="polite">
 {tab===2?scenarios.map(([k,v,why],i)=><button key={k} className="row" disabled={hits.includes(i)} onClick={()=>{hint(why);if([2,4,5].includes(i))mark([...hits,i])}}><span>{k}</span><b>{hits.includes(i)?'✓ Found':v}</b></button>):
 <><div className="tag">{tab?'GET /shipments/'+id:'RUN REPORT'}</div>
 {report.length===0?<><h3>Ready to run</h3><p>{tab?'Expected status 200 and a delivery record.':'Check quantity, subtotal and order total.'}</p></>:
 <div key={report.join()}><h3>{passed} / {report.length} passed</h3><div className="meter"><i style={{width:100*passed/report.length+'%'}}/></div>
 {(tab?['Status 200','Delivery record']:['Valid quantity','Subtotal','Order total']).map((x,i)=><div className="row" key={x}><span>{x}</span><b className={report[i]?'ok':'bad'}>{report[i]?'PASS':'FAIL'}</b></div>)}
 {tab?<pre>{response===200?'200 OK\n{ "status": "Delivered" }':response===404?'404 · Shipment not found':'400 · Missing ID'}</pre>:<p>Expected ₹{215*qty} · Received ₹{actual}</p>}</div>}</>}
 </div></div></section>
}
