import {useState,useEffect,useRef,type ReactNode} from 'react'
import {X,Check,Plus,Trash2,CalendarPlus,BookOpenCheck} from 'lucide-react'
import {minute,clockValue,studyAreas,restFor,areas,roles,jobs,prep,types,add,diff,duration,pretty,settingsFor,tasks,timings,budget,blank,type Task,type Plan,type Entry} from './plan'
export type Category='reviews'|'applications'|'mocks'
export type DialogState={kind:'settings'}|{kind:'alerts'}|{kind:'add',day:string}|{kind:'task',task:Task,editTime?:boolean}|{kind:'record',cat:Category,entry:Entry}
type Props={modal:DialogState,plan:Plan,show:(v:DialogState|null)=>void,update:(p:Plan)=>void,today:string,openEntry:(c:Category,e?:Entry)=>void,reminders:(all:boolean)=>ReactNode,go:(i:number)=>void,jump:(day:string)=>void}
function choices(items:string[]){return items.map(o=><option key={o}>{o}</option>)}
export default function Forms({modal,plan:p,show,update,today,openEntry,reminders,go,jump}:Props){
 const [s,setS]=useState(p.settings),[confirm,setConfirm]=useState(false)
 const [t,setT]=useState<Task>(()=>modal.kind==='task'?modal.task:{area:0,day:modal.kind==='add'?modal.day:today,minutes:30,title:'',notes:'',id:crypto.randomUUID(),custom:true})
 const [e,setE]=useState<Entry>(()=>modal.kind==='record'?modal.entry:blank(today))
 const cat=modal.kind==='record'?modal.cat:'reviews',exists=p[cat].some(r=>r.id===e.id)||e.id.startsWith('weekly-'),job=cat==='applications',mock=cat==='mocks'
 const done=!!p.done[t.id],task=modal.kind==='task',edit=modal.kind==='record'
 const [editing,setEditing]=useState(!task||!!modal.editTime)
 const ref=useRef<HTMLDialogElement>(null)
 useEffect(()=>{const node=ref.current!;node.showModal();return ()=>node.close()},[])
 const close=()=>show(null)
 const times=task&&t.day?tasks(p,t.day):[],at=timings(times,settingsFor(p,t.day).clock,settingsFor(p,t.day).autoBreaks)[times.findIndex(v=>v.id===t.id)]
 const [start,setStart]=useState(()=>t.startAt!=null||task&&modal.editTime?clockValue(t.startAt??at?.start):'')
 const [pause,setPause]=useState(t.pause??at?.rest??0)
 const [end,setEnd]=useState(()=>start?clockValue(minute(start)+t.minutes+pause):'')
 const from=minute(start),to=end==="00:00"&&from>0?1440:minute(end)
 const conflict=start&&end&&t.day?tasks(p,t.day).find(r=>r.id!==t.id&&r.startAt!=null&&from<r.startAt+r.minutes+restFor(r)&&to>r.startAt):null
 const warning=start&&end&&(to<=from?'End time must be later on the same day.':to-from>720+pause?'Choose a session of up to 12 study hours.':conflict?'This overlaps with '+conflict.title+'. Choose another time.':'')
 const title=modal.kind==='settings'?'Adjust plan':modal.kind==='alerts'?'Reminders':edit?(exists?'Edit ':'Add ')+(job?'application':mock?'mock interview':'revision reminder'):task?editing?'Edit task':'Study session':'Add task'
 function saveEntry(){
 const entry={...e,title:e.title.trim(),role:e.role.trim(),time:e.day?e.time:'',score:mock&&e.status==='Completed'?e.score:''}
 if(!entry.title||job&&!entry.role)return
 update({...p,[cat]:[...p[cat].filter(r=>r.id!==e.id),entry]})
 close()
 }
 function saveTask(mark=false){
 if(!t.title.trim()||(!mark&&warning))return
 const d={...p.done},edits={...p.edits},item={...t,title:t.title.trim()}
 if(!mark){item.startAt=start?from:undefined;item.pause=start?pause:undefined}
 if(mark){if(!done)d[t.id]=item;else delete d[t.id]}
 else{edits[t.id]=item;if(done)d[t.id]=item}
 update({...p,done:d,edits})
 close();if(!task)jump(t.day)
 }
 function remove(){
 if(edit)update({...p,[cat]:p[cat].filter(r=>r.id!==e.id),hidden:e.id.startsWith('weekly-')?{...p.hidden,[e.id]:true}:p.hidden})
 else{
 const d={...p.done},edits={...p.edits};delete d[t.id];delete edits[t.id]
 update({...p,done:d,edits,hidden:{...p.hidden,[t.id]:true,...(t.slot?{[t.slot]:true}:{})}})
 }
 close()
 }
 function submit(){
 if(edit)saveEntry()
 else if(modal.kind==='settings'){
 const history={...p.history}
 if(!Object.keys(history).length)history[p.settings.start]=p.settings
 history[today]=s
 update({...p,settings:s,history});close()
 }
 else if(modal.kind==='task'||modal.kind==='add')saveTask()
 }
 const paused=s.paused??[]
 function toggleSubject(i:number){
 setS({...s,paused:paused.includes(i)?paused.filter(a=>a!==i):[...paused,i]})
 }
 const short=duration(Math.max(30,(s.hours-s.load)*60))
 const review=(task:Task)=>openEntry('reviews',{...blank(add(today,1)),title:task.title,info:'Recall the key idea and redo one example without notes.',status:'Scheduled'})
 return <dialog ref={ref} onCancel={close} onClick={ev=>{if(ev.target===ref.current)close()}} aria-label={title}><div className="modal">
 <div className="line"><h2>{confirm?'Delete this item?':title}</h2><button aria-label="Close" className="icon" onClick={close}><X size={21}/></button></div>
 {confirm?<><p>This will remove {edit?e.title:t.title} and its progress.</p><div className="actions"><button className="outline" onClick={()=>setConfirm(false)}>Cancel</button><button className="primary danger" onClick={remove}>Delete</button></div></>:
 modal.kind==='alerts'?<><div className="line"><h3>Upcoming and overdue</h3><button className="link" onClick={()=>openEntry('reviews')}><Plus size={16}/>Add revision</button></div>{reminders(true)}
 {p.reviews.some(r=>r.status==='Completed')&&<><h3>Completed revisions</h3>{p.reviews.filter(r=>r.status==='Completed').map(r=><button key={r.id} className="history" onClick={()=>openEntry('reviews',r)}>{r.title}<span>{pretty(r.day)}</span></button>)}</>}
 <p className="hint">The bell highlights items due today or overdue. Add deadlines in Applications or schedule a mock interview to see it here.</p></>:
 task&&!editing?<><div className="session"><span className="tag">{areas[t.area]}</span><h2>{t.title}</h2><p>{pretty(t.day)} · {at?.label} · {duration(t.minutes)}</p></div><p className="copy">{t.notes||'No notes yet.'}</p>
 {!!at?.rest&&<p className="hint">This block includes {at.rest} extra minutes for breaks. Pause for 10 minutes after every 90 minutes of study.</p>}
 <div className="minor"><button className="link" onClick={()=>review(t)}><BookOpenCheck size={18}/>Set revision reminder</button>{t.area===6&&<button className="link" onClick={()=>{close();go(2)}}>Applications</button>}{t.title==='Weekly mock interview'&&<button className="link" onClick={()=>{close();go(3)}}>Mock interviews</button>}</div>
 <div className="actions">{t.routine&&!done&&<button className="link" onClick={remove}>Skip this day</button>}<button className="outline" onClick={()=>setEditing(true)}>Edit task</button><button className="primary" disabled={t.day>today} onClick={()=>saveTask(true)}>{done?'Undo completion':t.day>today?'Available '+pretty(t.day):'Mark complete'}</button></div></>:
 <form onSubmit={ev=>{ev.preventDefault();submit()}}>
 {modal.kind==='settings'?<>
 <label className="breakChoice"><input type="checkbox" checked={s.fixedWeek!==false} onChange={e=>setS({...s,fixedWeek:e.target.checked})}/>Fixed Monday–Saturday schedule</label>
 {s.fixedWeek!==false&&<small>8 AM to midnight. Sunday has no default sessions. Turn this off to use automatic hours, priorities and breaks.</small>}
 <fieldset><legend>Pause subjects</legend>
 <small>Pause automatic sessions from today. Fixed sessions keep their times. Completed tasks and tasks you added yourself stay in place.</small>
 <div className="picks pauseSubjects">{studyAreas.map((name,i)=><button key={i} type="button" aria-pressed={paused.includes(i)} onClick={()=>toggleSubject(i)}>{paused.includes(i)?'⏸ '+name+' · Paused':name}</button>)}</div>
 {paused.length>0&&<small>Select a paused subject again to resume its lessons.</small>}</fieldset>
 <label>Target role<select value={s.role} onChange={ev=>setS({...s,role:+ev.target.value})}>{roles.map((r,i)=><option value={i} key={i}>{r}</option>)}</select></label>
 {s.fixedWeek===false&&<> <label><span className="line">Daily hours including personal tasks <b>{s.hours}h</b></span><input type="range" min="1" max="24" step="0.5" value={s.hours} onChange={ev=>setS({...s,hours:+ev.target.value})}/></label>
 <div className="hourEnds"><span>1 hour</span><span>24 hours</span></div>
 <label className="breakChoice"><input type="checkbox" checked={s.autoBreaks!==false} onChange={ev=>setS({...s,autoBreaks:ev.target.checked})}/>Add automatic lunch and short breaks</label>
 <small>Include study and Other tasks in your total. Turn off automatic breaks if you plan them yourself. Extra breaks can extend your schedule past midnight.</small>
 <label>College workload<select value={s.load} onChange={ev=>setS({...s,load:+ev.target.value})}>{['Light · no reduction','Moderate · subtract 2 hours','Heavy · subtract 4 hours'].map((l,i)=><option key={i} value={i*2}>{l}</option>)}</select></label>
 </>}<div className="pair"><label>Daily start (IST)<input required type="time" value={s.clock} onChange={ev=>setS({...s,clock:ev.target.value})}/></label><label>Plan length<select value={s.weeks} onChange={ev=>setS({...s,weeks:+ev.target.value})}>{[4,5,6,7,8].map(v=><option key={v} value={v}>{v} weeks</option>)}</select></label></div>
 {s.fixedWeek===false&&<> <fieldset><legend>Give more time to</legend><div className="picks">{studyAreas.map((v,i)=><button type="button" key={i} disabled={paused.includes(i)} aria-pressed={s.priorities.includes(i)} onClick={()=>setS({...s,priorities:s.priorities.includes(i)?s.priorities.filter(a=>a!==i):[...s.priorities,i]})}>{s.priorities.includes(i)&&<Check size={15}/>}{v}</button>)}</div></fieldset>
 <p className="hint">Up to {short} on weekdays and {s.hours}h on weekends, with a lighter review every seventh day. Short days focus on fewer subjects. Completed tasks and manual edits stay in place.</p></>}
 </>:edit?<>
 <label>{job?'Company':mock?'Session name':'Topic to revise'}<input required pattern=".*\S.*" maxLength={110} placeholder={job?'Company name':mock?'e.g. Java mock with a friend':'e.g. SQL joins'} value={e.title} onChange={ev=>setE({...e,title:ev.target.value})}/></label>
 {job&&<label>Role<input required pattern=".*\S.*" maxLength={110} value={e.role} onChange={ev=>setE({...e,role:ev.target.value})}/></label>}
 {mock&&<label>Interview type<select value={e.role} onChange={ev=>setE({...e,role:ev.target.value})}>{choices(types)}</select></label>}
 <div className="pair"><label>{job?['Assessment','Interview'].includes(e.status)?'Next round date':'Apply by (optional)':'Date'}<input type="date" min="2000-01-01" max="2100-12-31" required={!job} value={e.day} onChange={ev=>setE({...e,day:ev.target.value})}/></label><label>Time (IST)<input type="time" disabled={!e.day} value={e.time} onChange={ev=>setE({...e,time:ev.target.value})}/></label></div>
 <div className="pair"><label>Status<select value={e.status} onChange={ev=>setE({...e,status:ev.target.value})}>{choices(job?jobs:['Scheduled','Completed'])}</select></label>
 {job&&<label>Preparation<select value={e.prep} onChange={ev=>setE({...e,prep:ev.target.value})}>{choices(prep)}</select></label>}
 {mock&&e.status==='Completed'&&<label>Score out of 10<input type="number" min="0" max="10" step="0.5" value={e.score} onChange={ev=>setE({...e,score:ev.target.value})}/></label>}</div>
 <label>{mock?'Feedback & next steps':job?'Notes & next steps':'Revision notes'}<textarea rows={3} maxLength={1200} value={e.info} onChange={ev=>setE({...e,info:ev.target.value})}/></label>
 </>:<>
 <label>Task name<input required pattern=".*\S.*" maxLength={110} value={t.title} onChange={ev=>setT({...t,title:ev.target.value})}/></label>
 <label>Subject<select value={t.area} onChange={ev=>setT({...t,area:+ev.target.value})}>{areas.map((a,i)=><option value={i} key={i}>{a}</option>)}</select></label>
 <div className="pair"><label>Date<input required type="date" min="2000-01-01" max={done?today:'2100-12-31'} value={t.day} onChange={ev=>setT({...t,day:ev.target.value})}/></label>
 <label>Study minutes<input type="number" required min={1} step={1} max={720} value={t.minutes||''} onChange={ev=>{const m=+ev.target.value;setT({...t,minutes:m});setPause(0);if(start)setEnd(clockValue(from+m))}}/></label></div>
 <div className="pair">
 <label>Start time (IST)<input type="time" value={start} onChange={ev=>{const v=ev.target.value;setStart(v);setEnd(v?clockValue(minute(v)+t.minutes+pause):'')}}/></label>
 <label>End time (IST)<input type="time" required={!!start} disabled={!start} value={end} onChange={ev=>{const v=ev.target.value;setEnd(v);const finish=v==='00:00'?1440:minute(v);if(v&&finish>from){setPause(0);setT({...t,minutes:finish-from})}}}/></label>
 </div>
 {warning&&<p role="alert" className="urgent">{warning}</p>}
 {start?<button type="button" className="link" onClick={()=>{setStart('');setEnd('');setPause(0)}}>Use automatic scheduling</button>:<p className="muted">Automatic timing{at?' · '+at.label:''}. Choose a start time to fix this session in place.</p>}
 <label>Notes<textarea rows={4} maxLength={1200} value={t.notes} onChange={ev=>setT({...t,notes:ev.target.value})}/></label>
 <p className="hint">{start?'Automatic sessions move around your chosen time. '+(pause?pause+' minutes of break time included.':'The full time slot counts as study time.'):'Other sessions adjust automatically.'}</p>
 </>}
 <div className="actions">{(task||edit&&exists)&&<button type="button" className="icon dangerText" aria-label="Delete" onClick={()=>setConfirm(true)}><Trash2 size={20}/></button>}<button type="button" className="outline" onClick={close}>Cancel</button><button type="submit" className="primary">{modal.kind==='settings'?'Update schedule':edit?exists?'Save changes':job?'Save application':mock?'Save mock':'Set reminder':task?'Save changes':'Add task'}</button></div>
 </form>}
 </div></dialog>
}
