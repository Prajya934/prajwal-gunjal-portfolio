import {useEffect,useRef,useState} from 'react'
import {config} from './config'
import Work from './components/Work'
import Tech from './components/TechStackNew'
import Profile from './components/ProfileDetails'
import BehindCode from './Lab'
import './studio.css'
const base=import.meta.env.BASE_URL
const repo=config.projects[0].link
const mail='gunjalprajwal69@gmail.com'
const cv=<a className="pill" href={base+'resume.pdf?v=dbf77f9'}>Résumé ↗</a>
function Motion({name}:{name:string}){
 const ref=useRef<HTMLVideoElement>(null)
 useEffect(()=>{
  const v=ref.current!
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  function draw(){
   if(reduced.matches){v.pause();return}
   if(name==='mochi'&&!v.hasAttribute('src')){
    v.src=base+'video/mochi.mp4'
    return
   }
   const r=v.getBoundingClientRect()
   if(name==='mochi'){
    if(!Number.isFinite(v.duration)||v.readyState<1||r.top>innerHeight||r.bottom<0)return
    const progress=Math.max(0,Math.min(1,(innerHeight-r.top)/(innerHeight*.8+r.height*.25)))
    const t=progress*(v.duration-.06)
    if(Math.abs(v.currentTime-t)>.028)v.currentTime=t
   }else if(r.bottom>0&&r.top<innerHeight){if(v.paused)v.play().catch(()=>{})}else v.pause()
  }
  window.addEventListener('resize',draw)
  v.addEventListener('loadedmetadata',draw);window.addEventListener('scroll',draw,{passive:true});reduced.addEventListener('change',draw);draw()
  return ()=>{window.removeEventListener('resize',draw);window.removeEventListener('scroll',draw);v.removeEventListener('loadedmetadata',draw);reduced.removeEventListener('change',draw)}
 },[name])
 return <video ref={ref} muted loop={name!=='mochi'} playsInline style={name==='mochi'?{aspectRatio:'800 / 540'}:undefined} preload={name==='robot'?'metadata':'auto'} aria-hidden="true" poster={base+'video/'+name+'.webp'} src={name==='mochi'?undefined:base+'video/'+name+'.mp4'}/>
}
function Evidence(){
 const [latest,update]=useState('')
 useEffect(()=>{
  const c=new AbortController()
  fetch('https://api.github.com/repos/Prajya934/snapdeal-automation-framework/commits?per_page=1',{signal:c.signal}).then(r=>r.ok?r.json():[]).then(a=>{const m=a[0]?.commit?.message;if(m)update(m.split('\n')[0].slice(0,110))}).catch(()=>{})
  return ()=>c.abort()
 },[])
 return <section className="studio evidence"><div className="tag">SNAPDEAL / RECORDED TEST RUNS</div>
 <h2>Execution <em>report.</em></h2>
 <div className="stats">{['Jenkins smoke','Cucumber BDD','Grid · Chrome','Grid · Firefox'].map((label,i)=><article key={label}><span>{label}</span><strong>{[7,12,3,3][i]} / {[7,12,3,3][i]}</strong><div className="meter"><i/></div></article>)}</div>
 <p>These suites overlap. The wider regression run also flagged four search and sorting issues for review.</p>
 <a className="repo" href={repo+'/commits/main/'} target="_blank" rel="noreferrer">{latest?'Latest GitHub commit · '+latest:'View Snapdeal commit history'} ↗</a></section>
}
export default function Portfolio(){
 const dialog=useRef<HTMLDialogElement>(null)
 useEffect(()=>{
 const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('seen')}))
 document.querySelectorAll('.studio,.work-box,.profile-grid article').forEach(e=>io.observe(e))
 return ()=>io.disconnect()
 },[])
 return <div className="portfolio">
 <nav className="topbar"><a href="#home" className="brand">PG <span>PRAJWAL GUNJAL</span></a>
 <button onClick={()=>dialog.current?.showModal()}>Recruiter mode</button>
 <a href="#behind-code">Behind the Code</a><a href="#work">Work</a><a href="#education">Profile</a><a href="#contact">Contact</a></nav>
 <main id="home">
 <section className="studio hero">
 <div><div className="tag">HELLO, I’M</div><h1>Prajwal <br/>Gunjal</h1><p>Pune, Maharashtra, India</p></div>
 <a className="desk" href="#behind-code" aria-label="Explore Behind the Code"><Motion name="desk"/><span>How I work ↓</span></a>
 <div><div className="tag">QA &amp; AUTOMATION</div><h2>Quality <br/>Engineer</h2><div className="actions buddies">
<a className="pill friend lilac" href="#work">Explore My Work<b aria-hidden="true">→</b></a>
<a className="pill friend" href={base+"resume.pdf?v=dbf77f9"} download="Prajwal_Gunjal_QA_Automation_2027_Revised.pdf">Download Resume<b aria-hidden="true">↓</b></a>
<a className="pill friend" href="#contact">Let’s Connect<b aria-hidden="true">♡</b></a>
</div></div>
 </section>
 <section className="studio story" id="about"><div><div className="tag">01 / EXPERIENCE</div><h2>Testing at <em>Cognizant.</em></h2><h3>Quality Engineer Trainee</h3>
 <p>February – October 2026 · Pune</p><p>I automated delivery history checks with Selenium, Java and TestNG. I tested pagination and navigation, verified the results with SQL and reported defects with screenshots and logs.</p>
 <p>I set up Jenkins to run the suite with Maven and tested ShipExec Management Studio and Thin Client manually.</p></div><Motion name="mochi"/></section>
 <BehindCode/><Work/><Evidence/><Tech/><Profile/>
 <section className="studio story end" id="contact"><div><div className="tag">CONTACT / PUNE</div><h2>Get in <em>touch.</em></h2><a href={'mailto:'+mail}>{mail}</a><div className="actions">{cv}<a className="pill" href={config.contact.github}>GitHub ↗</a><a className="pill" href={config.contact.linkedin}>LinkedIn ↗</a></div></div><Motion name="robot"/></section>
 </main>
 <dialog className="brief" ref={dialog} aria-label="Recruiter mode"><button className="exit" aria-label="Close" onClick={()=>dialog.current?.close()}>×</button><div className="tag">RECRUITER MODE</div><h2>Prajwal Gunjal</h2><p>QA automation · Pune or remote</p>
 <h3>Cognizant · Feb – Oct 2026</h3><p>Automated delivery workflows with Java and Selenium, verified backend data with SQL and ran regression checks through Jenkins.</p>
 <h3>Snapdeal automation framework</h3><p>TestNG, Cucumber and Selenium Grid for shopping cart, search and sorting tests.</p>
 <p>B.Sc. Computer Science · 7.91/10</p>
 <div className="actions"><a className="pill lilac" href={base+'resume.pdf?v=dbf77f9'} onClick={()=>dialog.current?.close()}>View résumé ↗</a><a className="pill" href={repo}>Project ↗</a><a className="pill" href={'mailto:'+mail}>Email</a></div></dialog>
 </div>
}
