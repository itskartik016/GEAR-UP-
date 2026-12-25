import {useEffect,useRef,useState} from 'react'
import {X,Check} from 'lucide-react'
import {add,pretty,diff,duration,time,repeatOther,stopRoutine,type Plan} from './plan'

export default function Routine({p,day,today,close,update}:{p:Plan,day:string,today:string,close:()=>void,update:(p:Plan)=>void}){
 const ref=useRef<HTMLDialogElement>(null)
 useEffect(()=>{const d=ref.current!;d.showModal();return ()=>d.close()},[])
 const others=Object.values({...p.edits,...p.done}).filter(t=>t.area===7&&!p.hidden[t.id])
 const originals=others.filter(t=>!t.routine)
 const dates=[...new Set(originals.map(t=>t.day))].sort().reverse()
 const [source,setSource]=useState(dates.includes(day)?day:dates.find(d=>d<=day)||dates[0]||day)
 const [excluded,setExcluded]=useState<string[]>([])
 const [days,setDays]=useState([1,2,3,4,5,6])
 const [start,setStart]=useState(day>today?day:today)
 const last=add(p.settings.start,p.settings.weeks*7-1)
 const [end,setEnd]=useState(last>=start?last:add(start,27))
 const [stop,setStop]=useState('')
 const choices=originals.filter(t=>t.day===source).sort((a,b)=>(a.startAt??1440)-(b.startAt??1440))
 const selected=choices.filter(t=>!excluded.includes(t.id))
 const active=others.filter(t=>t.routine&&t.day>=today&&!p.done[t.id])
 const preview=repeatOther(p,selected,start,end,days)
 return <dialog ref={ref} aria-label="Repeat Other tasks" onCancel={close} onClick={e=>{if(e.target===ref.current)close()}}><div className="modal routine">
 <div className="line"><h2>Repeat Other tasks</h2><button className="icon" aria-label="Close" onClick={close}><X/></button></div>
 {!!active.length&&<details><summary>Manage repeats ({new Set(active.map(t=>t.routine)).size})</summary>
 <small>Stopping removes unfinished copies from today onward. Original tasks and completed copies stay.</small>
 {[...new Set(active.map(t=>t.routine!))].map(group=>{
 const copies=active.filter(t=>t.routine===group)
 return <div className="line" key={group}><span>{copies[0].title} · {copies.length}</span>
 {stop===group?<><button className="link" onClick={()=>setStop('')}>Cancel</button><button className="link dangerText" onClick={()=>{update(stopRoutine(p,group,today));setStop('')}}>Confirm stop</button></>:<button className="link" onClick={()=>setStop(group)}>Stop</button>}</div>})}</details>}
 {!dates.length?<p>Add your personal tasks under Other first, then come back to repeat them.</p>:<>
 <label>Copy from<select value={source} onChange={e=>{setSource(e.target.value);setExcluded([])}}>{dates.map(d=><option value={d} key={d}>{pretty(d,{weekday:'short',day:'numeric',month:'short',year:'numeric'})}</option>)}</select></label>
 <div className="line"><b>Tasks ({selected.length})</b><button className="link" onClick={()=>setExcluded(excluded.length?[]:choices.map(t=>t.id))}>{excluded.length?'Select all':'Clear all'}</button></div>
 {choices.map(t=><label className="breakChoice" key={t.id}><input type="checkbox" checked={!excluded.includes(t.id)} onChange={()=>setExcluded(excluded.includes(t.id)?excluded.filter(id=>id!==t.id):[...excluded,t.id])}/>{t.title}<small>{t.startAt==null?'Auto':time(t.startAt)} · {duration(t.minutes)}</small></label>)}
 <fieldset><legend>Repeat on</legend><div className="picks">{['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map((label,i)=>{const n=(i+1)%7,on=days.includes(n);return <button key={n} aria-pressed={on} onClick={()=>setDays(on?days.filter(v=>v!==n):[...days,n])}>{on&&<Check size={14}/>}{label}</button>})}</div></fieldset>
 <div className="pair"><label>From<input type="date" min={today} value={start} onChange={e=>setStart(e.target.value)}/></label><label>Through<input type="date" min={start} max={add(start||today,55)} value={end} onChange={e=>setEnd(e.target.value)}/></label></div>
 <small>Fixed times stay fixed. Automatic times adapt each day. You can edit or skip a single copy.</small>
 <div className="hint">{!start||!end||start<today||end<start||diff(end,start)>55?'Choose up to 8 weeks starting today or later.':<>{preview.count} copies to add · {preview.duplicates} already scheduled or skipped · {preview.conflicts.length} conflicts skipped{preview.conflicts.slice(0,4).map((c,i)=><div key={i}>{c}</div>)}</>}</div>
 <div className="actions"><button className="outline" onClick={close}>Cancel</button><button className="primary" disabled={!preview.count||start<today} onClick={()=>{update({...p,edits:preview.edits});close()}}>Repeat tasks</button></div>
 </>}
 </div></dialog>
}
