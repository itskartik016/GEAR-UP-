import test from 'node:test'
import assert from 'node:assert/strict'
import {initial,tasks,sum,add,timings,streak} from './src/plan.ts'
import worker from './worker.js'
const day='2026-12-23'
test('default plan uses nine hours',()=>assert.equal(sum(tasks(initial(day),day)),540))
test('fixed personal session fits without overlaps',()=>{
 const p=initial(day)
 p.edits.gym={id:'gym',area:7,title:'Gym',minutes:60,custom:true,startAt:600,day}
 const ts=tasks(p,day)
 assert.equal(sum(ts),540)
 timings(ts,'08:00').forEach(({start,rest},i)=>{
  if(ts[i].id==='gym')assert.equal(start,600)
  else assert.ok(start>=660||start+rest+ts[i].minutes<=600)
 })
})
test('pause preserves lessons and history',()=>{
 const p=initial(day),tomorrow=add(day,1),resume=add(day,9)
 const web=d=>tasks(p,d).find(t=>t.area===1)
 const lesson=web(tomorrow).title
 p.history[day]=p.settings
 p.history[tomorrow]={...p.settings,paused:[1]}
 p.history[resume]=p.settings
 assert.equal(web(tomorrow),undefined)
 assert.equal(web(resume).title,lesson)
 assert.ok(web(day))
})
test('streak counts one day for several sessions',()=>{
 const p=initial(day)
 for(const t of tasks(p,day))p.done[t.id]=t
 assert.equal(streak(p,day),1)
})
test('unconfigured private host fails closed',async()=>{
 assert.equal((await worker.fetch(new Request('https://example.org/'),{})).status,503)
})
