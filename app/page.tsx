"use client"
import Routine from "./Routine"
import {Repeat2} from "lucide-react"
import {useState,useEffect,useRef} from 'react'
import {ListTodo,Sun,Moon,LayoutDashboard,Map,BriefcaseBusiness,Mic,ChartNoAxesColumn,SlidersHorizontal,CalendarDays,Flame,Target,Plus,ChevronLeft,ChevronRight,ChevronDown,Clock3,CodeXml,PanelsTopLeft,Database,Calculator,FolderKanban,MessagesSquare,Check,Bell,BookOpenCheck,CheckCheck,RotateCcw,CalendarCheck2,CheckCircle2,Timer,CalendarRange,GraduationCap} from 'lucide-react'
import Orbit from './Orbit'
import {areas,colors,roles,initial,nowDay,add,diff,pretty,duration,time,settingsFor,fixedMode,budget,topic,tasks,sum,timings,streak,weekTasks,phases,blank,type Task,type Plan,type Entry} from './plan'
import Forms,{type DialogState,type Category} from './Forms'
const nav=['Dashboard','Roadmap','Applications','Mock interviews','Progress']
const icons=[LayoutDashboard,Map,BriefcaseBusiness,Mic,ChartNoAxesColumn]
const symbols=[CodeXml,PanelsTopLeft,Database,Calculator,FolderKanban,MessagesSquare,BriefcaseBusiness,ListTodo]
const totalDone=(p:Plan,ts:Task[])=>ts.filter(t=>p.done[t.id])
const pct=(n:number,d:number)=>d?Math.round(100*n/d):0
const fullDate=(day:string)=>pretty(day,{weekday:'long',day:'numeric',month:'long',year:'numeric'})
function Ring({list}:{list:Task[]}){
 const mins=sum(list)
 let offset=0
 return <div className="chart"><svg viewBox="0 0 160 160" aria-hidden="true"><circle cx="80" cy="80" r="69" stroke="var(--track)" strokeWidth="16" fill="none"/>
 {areas.map((a,i)=>{const v=sum(list.filter(t=>t.area===i)),size=mins?100*v/mins:0,start=offset;offset+=size
 return v>0&&<circle key={i} cx="80" cy="80" r="69" pathLength="100" stroke={colors[i]} strokeWidth="16" fill="none" transform="rotate(-90 80 80)" strokeDasharray={Math.max(0.1,size-(size<100?.55:0))+' 100'} strokeDashoffset={-start}><title>{a} {duration(v)}</title></circle>})}</svg>
 <div><strong>{duration(mins)}</strong><small>Planned</small></div></div>
}
function Breakdown({list,week}:{list:Task[],week:boolean}){
 return <section className="card breakdown"><h2>Time breakdown</h2><div className="chartLayout"><Ring list={list}/><div className="legend">{areas.map((a,i)=>{
 const v=sum(list.filter(t=>t.area===i))
 return <div key={i}><i style={{background:colors[i]}}/>{a}<b>{duration(v)}</b></div>})}</div></div>
 <p className="summary"><CalendarRange size={17}/>{week?'Weekly allocation':'Daily allocation'}<b>{duration(sum(list))}</b></p></section>
}
function Meter({n,d}:{n:number,d:number}){return <div role="progressbar" aria-label="Completion" aria-valuenow={pct(n,d)} aria-valuemin={0} aria-valuemax={100} className="meter"><div style={{width:pct(n,d)+'%'}}/></div>}

export default function Page(){
 const [dark,setDark]=useState(true)
 useEffect(()=>{try{setDark(localStorage.getItem('prep-theme')!=='light')}catch{}},[])
 function toggleTheme(){
 const value=!dark
 setDark(value)
 try{localStorage.setItem('prep-theme',value?'dark':'light')}catch{}
 }
 const [routine,setRoutine]=useState(false)
 const [plan,setPlan]=useState<Plan|null>(null),[today,setToday]=useState(''),[day,setDay]=useState(''),[page,setPage]=useState(0),[week,setWeek]=useState(false),[modal,show]=useState<DialogState|null>(null),[error,setError]=useState(''),[saving,setSaving]=useState(false),[search,setSearch]=useState('')
 const rev=useRef(0),pending=useRef<Plan|null>(null),writing=useRef(false),latest=useRef<Plan|null>(null)
 async function save(){
 if(writing.current)return
 writing.current=true;setSaving(true);setError('')
 try{while(pending.current){
 const value:Plan=pending.current
 const r=await fetch('/api/plan',{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({version:rev.current,data:value}),keepalive:JSON.stringify(value).length<30000})
 if(!r.ok){setError(r.status===409?'Another tab changed your plan. Reload to see saved changes.':'Changes are waiting to save.');break}
 rev.current=(await r.json() as {version:number}).version
 if(pending.current===value)pending.current=null
 }}catch{setError('Could not save. Check your connection.')}
 finally{writing.current=false;setSaving(false)}
 }
 function update(p:Plan){setPlan(p);latest.current=p;pending.current=p;save()}
 useEffect(()=>{
 let alive=true
 async function read(){
 const d=nowDay()
 try{
 const r=await fetch('/api/plan',{cache:'no-store'})
 if(!r.ok)throw new Error()
 const json=await r.json() as {version:number,data:Plan|null}
 if(!alive)return
 rev.current=json.version;setToday(d);setDay(d)
 if(json.data){setPlan(json.data);latest.current=json.data}
 else update(initial(d))
 }catch{if(alive)setError('Your plan could not load. Please refresh to reconnect.')}
 }
 read()
 const timer=setInterval(()=>{const d=nowDay();setToday(old=>{if(old&&old!==d)setDay(x=>x===old?d:x);return d})},30000)
 function warn(e:BeforeUnloadEvent){if(pending.current){e.preventDefault();e.returnValue=true}}
 window.addEventListener('beforeunload',warn)
 return ()=>{alive=false;clearInterval(timer);window.removeEventListener('beforeunload',warn)}
 },[])
 if(!plan||!today)return <main className="loading"><img src="/favicon.svg" width="50" alt=""/>{error?<><p>{error}</p><button className="primary" onClick={()=>location.reload()}>Reload</button></>:'Loading your plan…'}</main>
 const p=plan,s=p.settings,n=diff(today,s.start),w=Math.floor(n/7),monday=add(day,-((new Date(day).getUTCDay()+6)%7)),days=Array.from({length:7},(_,i)=>add(monday,i))
 const sets=weekTasks(p,monday),list=week?sets.flat():tasks(p,day),done=totalDone(p,list)
 const streakDays=streak(p,today)
 const alerts: {cat:Category,item:Entry}[]=[]
 for(const cat of ['applications','mocks','reviews'] as Category[]) for(const item of p[cat]){
 if(item.day&&!(cat==='applications'?['Applied','Offer','Rejected','Withdrawn']:['Completed']).includes(item.status))alerts.push({cat,item})
 }
 for(let weekIndex=Math.max(0,w);weekIndex<s.weeks;weekIndex++){
 const date=add(s.start,weekIndex*7+6),id='weekly-'+date
 const due=tasks(p,date).filter(t=>!p.done[t.id]&&t.title.startsWith('Revise '))
 if(due.length&&!p.reviews.some(r=>r.id===id)&&!p.hidden[id])alerts.push({cat:'reviews',item:{id,day:date,title:'Week '+(weekIndex+1)+' revision',info:'Revisit '+due.map(t=>areas[t.area]).join(', ')+'. Redo one missed question per subject without looking at notes.',status:'Scheduled',prep:'',score:'',role:'',time:''}})
 }
 alerts.sort((a,b)=>(a.item.day+a.item.time).localeCompare(b.item.day+b.item.time))
 function go(i:number){setPage(i);setSearch('');window.scrollTo(0,0)}
 function jump(date:string){setDay(date);setWeek(false);go(0)}
 function openEntry(cat:Category,entry?:Entry){show({kind:'record',cat,entry:entry||{...blank(cat==='reviews'?add(today,1):cat==='applications'?'':today),status:cat==='applications'?'Interested':'Scheduled',role:cat==='mocks'?'Technical':''}})}
 function check(t:Task){
 const d={...p.done}
 if(d[t.id])delete d[t.id];else if(t.day>today){show({kind:'task',task:t});return}else d[t.id]=t
 update({...p,done:d})
 }
 function taskRow(t:Task,at:{label:string,rest:number}){
 const Symbol=symbols[t.area],c=colors[t.area],ok=!!p.done[t.id]
 return <div key={t.id} className={'task '+(ok?'done':'')}>
 <button aria-label={(ok?'Undo ':'Complete ')+t.title} role="checkbox" aria-checked={ok} className="checkbox" disabled={t.day>today} title={t.day>today?'Available on '+pretty(t.day):ok?'Mark incomplete':'Mark complete'} onClick={()=>check(t)}>{ok&&<Check size={15} strokeWidth={3}/>}</button>
 <button className="rowMain" onClick={()=>show({kind:'task',task:t})}>
 <span className="symbol" style={{background:c+'1c',color:'color-mix(in srgb, '+c+' 75%, var(--ink))'}}><Symbol size={23}/></span>
 <span className="taskText"><b>{t.title}</b><small><span style={{color:'color-mix(in srgb, '+c+' 65%, var(--ink))'}}>{areas[t.area]}{t.routine?" · Repeats":""}</span><i/>{at.label}</small></span>
 <span className="length"><Clock3 size={16}/>{duration(t.minutes)}</span></button><button className="editTime" aria-label={'Edit time for '+t.title} onClick={()=>show({kind:'task',task:t,editTime:true})}>Edit time</button></div>
 }
 function taskList(ts:Task[],date:string){
 const cfg=settingsFor(p,date),times=timings(ts,cfg.clock,cfg.autoBreaks),over=fixedMode(cfg,date)?0:sum(ts)-budget(cfg,date)
 return <>{over>0&&<div className="notice">Saved tasks exceed the daily budget by {duration(over)}.</div>}
 {ts.map((t,j)=>({t,at:times[j]})).sort((a,b)=>a.at.start-b.at.start).map(({t,at})=>taskRow(t,at))}
 {!ts.length&&<div className="empty compact">{fixedMode(cfg,date)&&new Date(date).getUTCDay()===0?'Sunday · No default tasks':diff(date,s.start)<0?'Your plan starts on '+pretty(s.start):diff(date,s.start)>=s.weeks*7?'Outside your current plan. Adjust the plan or add a task.':'No tasks planned.'}</div>}</>
 }
 function reminders(all=false){
 return <div className="alertList">{alerts.slice(0,all?undefined:3).map(({cat,item})=>{
 const Icon=cat==='applications'?BriefcaseBusiness:cat==='mocks'?Mic:BookOpenCheck
 return <button key={item.id} onClick={()=>openEntry(cat,item)}><Icon size={19}/><span><b>{item.title}</b><small className={item.day<=today?'urgent':''}>{cat==='applications'?item.status==='Assessment'||item.status==='Interview'?item.status:'Application':cat==='mocks'?'Mock':'Revision'} · {item.day<today?'Overdue · ':''}{item.day===today?'Today':pretty(item.day)} {item.time}</small></span><ChevronRight size={17}/></button>})}
 {!alerts.length&&<p className="muted">No upcoming reminders. Add a topic to revisit or record a deadline.</p>}
 </div>
 }
 const weeklySince=week?pretty(monday)+' – '+pretty(days[6]):day===today?'Today’s schedule':pretty(day,{weekday:'short',day:'numeric',month:'short'})
 const category:Category=page===2?'applications':'mocks',records=p[category].slice().sort((a,b)=>(a.day||'9999').localeCompare(b.day||'9999'))
 const allDays=Array.from({length:s.weeks*7},(_,i)=>add(s.start,i)),allTasks=allDays.flatMap(d=>tasks(p,d)),allDone=Object.values(p.done)
 const displayed=allTasks.concat(allDone.filter(t=>!allDays.includes(t.day)))
 return <div className="workspace" data-theme={dark?"dark":"light"}>
 <header><div className="bar wrap"><button className="brand" onClick={()=>jump(today)}><img src="/favicon.svg" alt=""/>Prepdesk</button>
 <nav>{nav.map((label,i)=>{const Icon=icons[i];return <button key={label} className={page===i?'active':''} onClick={()=>go(i)}><Icon size={18}/>{label}</button>})}</nav>
 <div className="tools"><button className="mode" aria-label={dark?'Switch to light mode':'Switch to dark mode'} title={dark?'Light mode':'Dark mode'} onClick={toggleTheme}>{dark?<Sun size={19}/>:<Moon size={19}/>}<span>{dark?'Light mode':'Dark mode'}</span></button><button aria-label="Adjust plan" className="outline" onClick={()=>show({kind:'settings'})}><SlidersHorizontal size={17}/>Adjust plan</button>
 <button className="bell icon" aria-label="Reminders" onClick={()=>show({kind:'alerts'})}><Bell size={20}/><span>Reminders</span>{alerts.some(a=>a.item.day<=today)&&<i/>}</button><button className="avatar" aria-label="Plan settings for Kartik" onClick={()=>show({kind:'settings'})}><strong>KJ</strong><span>Kartik Jadhav</span></button></div>
 </div></header>
 {error&&<div role="alert" className="error">{error}<button onClick={()=>error.includes('Reload')?location.reload():save()}>{error.includes('Reload')?'Reload':'Retry'}</button></div>}
 <main className="wrap">
 {page===0?<><section className="hero"><Orbit/><div className="intro"><div className="date"><CalendarDays size={17}/>{fullDate(today)}</div><h1>Welcome back, Kartik</h1>
 <div className="heroStats"><span><CalendarRange/>{n>=s.weeks*7?'Plan complete':n<0?'Starts '+pretty(s.start):'Week '+(w+1)+' of '+s.weeks}</span><span><Flame color="#e47b26" fill="#ffb454"/>{streakDays} day streak</span><span><Target/>{roles[s.role]}</span></div></div></section>
 {!!s.paused?.length&&<button className="pausedBar" onClick={()=>show({kind:'settings'})}><span>Paused · {s.paused.map(a=>areas[a]).join(', ')}</span><b>Manage subjects</b></button>}
 <div className="columns"><div className="card schedule"><div className="scheduleHead"><h2>{weeklySince}</h2><div className="switch"><button className={!week?'active':''} onClick={()=>setWeek(false)}>Day</button><button className={week?'active':''} onClick={()=>setWeek(true)}>Week</button></div>
 <button className="primary" onClick={()=>show({kind:'add',day})}><Plus size={19}/>Add task</button></div>
 <div className="routineLink"><button className="link" onClick={()=>setRoutine(true)}><Repeat2 size={17}/>Repeat Other tasks</button></div>
 <div className="strip"><button className="icon" aria-label="Previous week" onClick={()=>setDay(add(day,-7))}><ChevronLeft/></button>{days.map((d,i)=><button key={d} onClick={()=>{setDay(d);setWeek(false)}} className={(day===d&&!week?'selected ':'')+(today===d?'today ':'')+(week?'week':'')}><small>{pretty(d,{weekday:'short'})}</small><b>{Number(d.slice(-2))}</b></button>)}<button aria-label="Next week" className="icon" onClick={()=>setDay(add(day,7))}><ChevronRight/></button></div>
 <div className="progressrow"><CheckCircle2 size={17}/><b>{done.length} of {list.length} tasks</b><Meter n={done.length} d={list.length}/><span>{pct(done.length,list.length)}%</span>{(day!==today||week)&&<button className="link" onClick={()=>jump(today)}>Today</button>}</div>
 {week?sets.map((ts,i)=><details key={days[i]} open={days[i]===day} className="weekRow"><summary><b>{pretty(days[i],{weekday:'long',day:'numeric',month:'short'})}</b><span>{totalDone(p,ts).length}/{ts.length} tasks · {duration(sum(ts))}</span><ChevronDown size={18}/></summary>{taskList(ts,days[i])}<button className="link pad" onClick={()=>jump(days[i])}>Open day</button></details>):taskList(list,day)}
 <div className="footnote"><Timer size={18}/>Times in IST. +1 means the next day. Change your schedule in Adjust plan.</div></div>
 <aside><Breakdown list={list} week={week}/><section className="card padded"><div className="line"><h2>Reminders</h2><button aria-label="Add revision reminder" className="icon" onClick={()=>openEntry('reviews')}><Plus/></button></div>{reminders()}<button className="link" onClick={()=>show({kind:'alerts'})}>Manage reminders</button></section></aside></div></>:
 page===1?<><div className="pageTitle"><div><h1>Study roadmap</h1><p>{roles[s.role]} · {pretty(s.start)} – {pretty(add(s.start,s.weeks*7-1))}</p></div><button className="primary" onClick={()=>show({kind:'settings'})}><SlidersHorizontal size={18}/>Adjust plan</button></div>
 <div className="road">{Array.from({length:s.weeks},(_,i)=>{
 const start=add(s.start,i*7),ts=weekTasks(p,start).flat()
 return <details key={i} open={i===Math.max(0,Math.min(w,s.weeks-1))} className="card"><summary><span className="tag">Week {i+1}</span><b>{phases[i]}</b><span>{pretty(start)} – {pretty(add(start,6))}</span><ChevronDown/></summary>
 <div className="roadInner"><p className="muted">{totalDone(p,ts).length} of {ts.length} tasks complete · {duration(sum(ts))} planned</p><Meter n={totalDone(p,ts).length} d={ts.length}/>{Array.from({length:7},(_,j)=>{
 const date=add(start,j),items=ts.filter(t=>t.day===date)
 return <button key={j} onClick={()=>jump(date)}><b>{pretty(date,{weekday:'short',day:'numeric',month:'short'})}</b><span>{items.map(t=>t.title).join(' · ')||'No tasks'}</span><ChevronRight/></button>})}</div></details>})}</div></>:
 page===2||page===3?<><div className="pageTitle"><div><h1>{nav[page]}</h1><p>{page===2?'Track roles, deadlines and preparation.':'Plan a session, record your score and note what to improve.'}</p></div><button className="primary" onClick={()=>openEntry(category)}><Plus size={18}/>{page===2?'Add application':'Add mock'}</button></div>
 <div className="stats">{(page===2?[['Total roles',records.length],['In progress',records.filter(r=>['Applied','Assessment','Interview'].includes(r.status)).length],['Offers',records.filter(r=>r.status==='Offer').length]]:[['Scheduled',records.filter(r=>r.status==='Scheduled').length],['Completed',records.filter(r=>r.status==='Completed').length],['Average score',records.some(r=>r.score&&r.status==='Completed')?(records.filter(r=>r.score&&r.status==='Completed').reduce((a,b)=>a+Number(b.score),0)/records.filter(r=>r.score&&r.status==='Completed').length).toFixed(1)+'/10':'—']]).map(([label,v])=><div className="card" key={label}>{label}<strong>{v}</strong></div>)}</div>
 <section className="card padded records"><div className="line"><h2>{page===2?'Application tracker':'Interview log'}</h2>{records.length>0&&<input aria-label="Filter records" placeholder="Search" value={search} onChange={e=>setSearch(e.target.value)}/>}</div>
 {records.length?records.filter(r=>(r.title+' '+r.role+' '+r.status+' '+r.prep).toLowerCase().includes(search.trim().toLowerCase())).map(r=><button key={r.id} className="record" onClick={()=>openEntry(category,r)}><span><b>{r.title}</b><small>{r.role}</small></span><span className="tag">{r.status}</span><span>{page===2?r.prep:r.score?r.score+'/10':'Unscored'}</span><span className={r.day&&r.day<today&&alerts.some(a=>a.item.id===r.id)?'urgent':''}>{r.day?pretty(r.day,{day:'numeric',month:'short',year:'numeric'})+' '+r.time:'No deadline'}</span><ChevronRight/></button>):<div className="empty">{page===2?<BriefcaseBusiness/>:<Mic/>}<h2>{page===2?'No applications yet':'No mock interviews yet'}</h2><p>{page===2?'Start with a campus role you’re considering.':'Try a 20-minute technical round this week.'}</p><button className="outline" onClick={()=>openEntry(category)}>{page===2?'Add your first role':'Schedule a mock'}</button></div>}
 {records.length>0&&!records.some(r=>(r.title+' '+r.role+' '+r.status+' '+r.prep).toLowerCase().includes(search.trim().toLowerCase()))&&<p>No matches</p>}</section></>:
 <><div className="pageTitle"><div><h1>Your progress</h1><p>A study day counts toward your streak when you finish at least one task.</p></div></div>
 <div className="stats"><div className="card">Current streak<strong>{streakDays} days</strong></div><div className="card">Study time completed<strong>{duration(sum(allDone))}</strong></div><div className="card">Tasks completed<strong>{allDone.length}</strong></div></div>
 <div className="columns"><section className="card padded"><h2>Plan progress by subject</h2>{areas.map((a,i)=>{const ts=displayed.filter(t=>t.area===i),d=totalDone(p,ts);return <div className="track" key={i}><div className="line"><b>{a}</b>{d.length} / {ts.length} tasks · {duration(sum(d))}</div><Meter n={d.length} d={ts.length}/></div>})}</section>
 <aside><section className="card padded"><h2>Last 7 days</h2>{Array.from({length:7},(_,i)=>{const date=add(today,-i),ts=tasks(p,date),d=totalDone(p,ts);return <button className="history" key={i} onClick={()=>jump(date)}>{i===0?'Today':pretty(date)}<span>{d.length}/{ts.length} · {duration(sum(d))}</span><ChevronRight size={17}/></button>})}</section></aside></div></>}
 <footer>{saving?'Saving changes…':error?'Unsaved changes':'Private workspace · Times in IST'}</footer>
 </main>
 {routine&&<Routine p={p} day={day} today={today} update={update} close={()=>setRoutine(false)}/> }
 {modal&&<Forms key={modal.kind} {...{modal,show,plan:p,update,today,openEntry,reminders,go,jump}}/>}
 </div>
}

