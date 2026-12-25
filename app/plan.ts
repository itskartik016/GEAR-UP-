export const studyAreas=['DSA','Web development','CS fundamentals','Aptitude','Projects','Communication','Applications']
export const areas=[...studyAreas,'Other']
export const colors=['#6475ff','#37bfe0','#9a74d9','#f1a43e','#37c7a0','#eb8296','#91a0b5','#e78655']
export const roles=['Software Engineer','Frontend Developer','Full Stack Developer','Data Analyst','Cloud Engineer','Technical Analyst']
export const jobs=['Interested','Applying','Applied','Assessment','Interview','Offer','Rejected','Withdrawn']
export const prep=['Not started','Researching','Preparing','Ready']
export const types=['Technical','HR','Coding','Aptitude','Project discussion']
export const phases=['Build the basics','Work with arrays','Learn common patterns','Connect the pieces','Practise under time limits','Strengthen weak topics','Rehearse full interviews','Prepare for placement day']
export const tracks=[
['Java basics & variables|Conditions & number checks|Loops & multiplication tables|Methods & return values|Digits, sums & reversal|FizzBuzz in Java',
'Array traversal & sum|Find the largest element|Count even numbers|Reverse an array|Find the second largest|Move zeroes to the end',
'Strings & character counts|Check a palindrome|Compare anagrams|HashMap frequencies|Find a duplicate|Two Sum with a map',
'Linear search|Binary search by hand|First & last occurrence|Selection sort|Bubble sort|Merge sorted arrays',
'Two pointers|Remove sorted duplicates|Pair sum in sorted input|Prefix sums|Maximum sum of k items|Best time to sell stock',
'Stack operations|Valid parentheses|Queue operations|Traverse a linked list|Reverse a linked list|Find the middle node',
'Recursion with factorial|Fibonacci call tree|Binary tree traversal|Tree height|Breadth-first traversal|Compare two trees',
'Timed array problem|Timed string problem|Redo a search problem|Redo a map problem|Explain time complexity|Two easy problems in 45 minutes'],
['HTML structure & semantics|Links, lists & images|Accessible HTML forms|CSS selectors & box model|Flexbox layout|Responsive profile page',
'CSS Grid|Mobile breakpoints|JavaScript variables|Functions & scope|Arrays & objects|Map, filter & reduce',
'DOM selectors|Click events|Form validation|Render a list|Local storage|Build a to-do list',
'Promises & async functions|Fetch JSON data|Error handling|React components|Props & lists|State & forms',
'React effects|Routing|REST endpoints|Node request handlers|Input validation|Read a SQL table',
'Create records|Update records|Delete records|Loading & error states|Test an endpoint|Connect the UI to the API',
'Accessibility audit|Browser debugging|Network panel|Optimize images|Deploy a demo|Fix a layout bug',
'HTML interview questions|CSS layout challenge|JavaScript output quiz|React state review|Explain an API call|Build a small form from memory'],
['DBMS basics & keys|Tables & relationships|SQL SELECT & WHERE|GROUP BY & HAVING|Inner & left joins|Normalization to 3NF',
'OOP classes & objects|Encapsulation|Inheritance|Polymorphism|Interfaces & abstraction|Java exceptions',
'Processes & threads|CPU scheduling|Context switching|Deadlocks|Paging & virtual memory|Synchronization',
'OSI & TCP/IP layers|TCP vs UDP|DNS lookup|HTTP methods|Status codes|Trace a browser request',
'ACID transactions|Indexes|SQL subqueries|Views|Window functions|Query a sales dataset',
'Java collections|Reference vs value|Heap vs stack|Garbage collection|Testing levels|Git branching',
'SQL joins drill|OOP design drill|OS short answers|Networks short answers|DBMS flashcards|Explain a system design',
'Mixed SQL quiz|Explain OOP in Java|OS rapid revision|Network rapid revision|Review weak answers|Final CS mock'],
['Percentages & fractions|Ratios & proportion|Averages|Profit & loss|Simple interest|Number series',
'Time & work|Speed & distance|Trains|Pipes & cisterns|Mixtures|Number systems',
'Directions|Blood relations|Coding and decoding|Syllogisms|Seating arrangements|Logical sequences',
'Tables & charts|Data sufficiency|Probability basics|Permutations|Combinations|Sets',
'Reading comprehension|Sentence correction|Fill in the blanks|Word analogies|Paragraph ordering|Verbal quiz',
'Mental arithmetic|Timed percentages|Ratio drill|Work rate drill|Reasoning sprint|Mixed questions',
'Quant mock|Review wrong answers|Verbal mock|Logic mock|Data interpretation mock|Mixed mock',
'Formula recall|Redo slow questions|Quant speed test|Verbal speed test|Logic speed test|Final aptitude test'],
['Define your portfolio project|Write three user stories|Sketch the main screen|Set up a Git repository|Build the page shell|Commit the first feature',
'Build the input form|Validate data|Display saved entries|Add search|Add filters|Test keyboard navigation',
'Design a data model|Plan API routes|Build the read endpoint|Save a record|Show useful errors|Connect project data',
'Add edit controls|Add delete confirmation|Handle empty states|Test on mobile|Fix the biggest bug|Record a demo',
'Test edge cases|Write setup instructions|Add screenshots|Create a live demo|Check links|Collect feedback',
'Apply feedback|Remove unused code|Test a fresh install|Improve the README|Document trade-offs|Rehearse the walkthrough',
'Draw the architecture|Describe one challenge|Explain data flow|Demonstrate a bug fix|Practise follow-up questions|Polish the demo',
'Retest the demo|Prepare an offline backup|Update project links|Review the README|Practise a two-minute pitch|Final project walkthrough'],
['60-second self-introduction|Explain your strengths|Describe a college challenge|Tell a teamwork story|Explain today’s code|Record an introduction',
'Why this role?|Describe a mistake|Explain a project|Practise a group discussion|Give a short summary|Record an HR response'],
['Review your resume|Shortlist campus roles|Match skills to a role|Update your project bullets|Check placement deadlines|Review pending applications',
'Check the placement portal|Tailor your resume|Review a job description|Practise a recruiter message|Check upcoming deadlines|Follow up on applications']
]
const guidance=[
'Write the steps in plain English, trace a small input on paper, then code in Java. Test a normal input, a boundary case and a repeated value. Explain your solution aloud.',
'Learn one concept, build a small working example, then recreate it without copying. Check it on a narrow screen.',
'Write a short definition and one real example. Close your notes and answer two “why” questions aloud.',
'Solve five questions before checking solutions. Record each mistake and retry it with a timer.',
'Use one portfolio project throughout the plan. Aim for one visible improvement, test it and commit your changes.',
'Record a concise answer. Listen for filler words, shorten long sentences and try once more.',
'Check your placement inbox and portal. Record the role, eligibility, preparation status and exact deadline in Applications.'
]
export const tips=['Declare int marks and double average. Calculate the average of 3 scores using 3.0 as the divisor. Try 60, 70, 80 and expect 70. Then test a fractional result.','Build an About Me page with a header, main section, project list and footer. Use a single h1 and meaningful headings.','Sketch Students and Courses tables. Pick a primary key for each and show how an enrolment row connects them.','Convert 1/2, 1/4 and 3/5 to percentages. Calculate a 15% discount on ₹800 and check that the price is ₹680.','Choose a project you can demo in two minutes. Write down who will use it, their main problem and one feature that solves it.','Start with your degree, name one project and explain what you contributed. Finish with the role you want.','Check your contact details, GitHub links and most relevant project. Keep a base resume ready for tailoring.']
export type Settings={fixedWeek?:boolean,paused?:number[],autoBreaks?:boolean,hours:number,load:number,role:number,priorities:number[],weeks:number,start:string,clock:string}
export type Task={slot?:string,routine?:string,id:string,area:number,title:string,minutes:number,notes:string,day:string,custom?:boolean,startAt?:number,pause?:number}
export type Entry={id:string,title:string,day:string,info:string,status:string,role:string,prep:string,score:string,time:string}
export type Plan={settings:Settings,history:Record<string,Settings>,done:Record<string,Task>,edits:Record<string,Task>,hidden:Record<string,boolean>,applications:Entry[],mocks:Entry[],reviews:Entry[]}
export const nowDay=()=>new Date(Date.now()+19800000).toISOString().slice(0,10)
export function initial(day:string):Plan{return {settings:{hours:9,load:0,role:0,priorities:[0],weeks:6,start:day,clock:'08:00'},history:{},done:{},edits:{},hidden:{},applications:[],mocks:[],reviews:[]}}
export const add=(day:string,n:number)=>new Date(Date.parse(day)+n*86400000).toISOString().slice(0,10)
export const diff=(day:string,start:string)=>Math.round((Date.parse(day)-Date.parse(start))/86400000)
export const pretty=(day:string,options:Intl.DateTimeFormatOptions={day:'numeric',month:'short'})=>new Date(day).toLocaleDateString('en-GB',{...options,timeZone:'UTC'})
export const duration=(m:number)=>m>=60?Math.floor(m/60)+'h'+(m%60?' '+m%60+'m':''):m+'m'
export function time(m:number){return ((Math.floor(m/60)%12)||12)+':'+String(m%60).padStart(2,'0')+(m%1440<720?' AM':' PM')+(m>=1440?' +1':'')}
export function settingsFor(p:Plan,day:string){const k=Object.keys(p.history).sort().reverse().find(k=>k<=day);return k?p.history[k]:p.settings}
export function budget(s:Settings,day:string){
 const n=diff(day,s.start)
 if(n<0||n>=s.weeks*7)return 0
 const weekday=[1,2,3,4,5].includes(new Date(day).getUTCDay())
 return Math.max(30,Math.round((s.hours-(weekday?s.load:0))*(n%7===6?2:4))*15)
}
const weights=[[4,3,2,2,3,1,1],[3,6,1,2,4,1,1],[3,5,2,1,5,1,1],[2,1,6,4,4,2,1],[2,2,5,2,5,2,1],[2,1,5,4,3,3,2]]
export function topic(a:number,w:number,i:number,s:Settings){
 const items=tracks[a],unit=items[w%items.length].split('|')[i]
 if(a===4&&s.role>=3)return ['SQL analytics','Cloud demo','Issue tracker'][s.role-3]+' · '+unit
 return unit
}
const drills=[
 ['','Classify -4, 0 and 7 as negative, zero or positive. Then test which numbers are even using the remainder operator.','Print the 7 times table from 1 to 10. Next, modify the loop to accept any number and limit.','Write a method maxOfThree. Inputs 2, 8, 5 should return 8. Include a tie and three negative values.','Reverse 1204 to get 4021, then find the digit sum, 7. Try 0 and 120.','Print 1 to 30. Replace multiples of 3 with Fizz, multiples of 5 with Buzz and multiples of both with FizzBuzz.'],
 ['Find the sum of [5, -1, 7, 2] using a loop. Expect 13. What should an empty array return?','Find the largest value in [-5, -7, -2]. Think about why starting at zero fails.','Count even values in [2, 0, -3, 8]. Expect 3.','Reverse [1, 2, 3, 4] in place with two indexes. Try an odd-length array too.','Find the second distinct largest in [5, 5, 2, 4]. Expect 4. How would you handle [7, 7]?','Move zeroes in [0, 1, 0, 3, 12] to the end without changing the order of other values.'],
 ['Count each character in banana. Check that a occurs three times.','Compare the ends of level and hello, moving inward until you can decide.','Check whether listen and silent have matching letter counts. Try adding one extra letter.','Build a frequency map for [1, 2, 1, 3, 2, 1]. Identify the most frequent value.','Return the first value seen twice in [4, 2, 3, 2, 4]. Expect 2.','Find two different indexes that sum to 9 in [2, 7, 11, 15]. Start with two loops and then use a map.'],
 ['Find 8 in [9, 2, 8, 5]. Return -1 if the value is missing.','Search [1, 3, 5, 7, 9] for 7. Write down low, high and mid at every step.','Find the start and end of 2 in [1, 2, 2, 2, 5]. Expect indexes 1 and 3.','Sort [5, 1, 4, 2] by choosing the smallest remaining item each time.','Sort [3, 2, 4, 1] by swapping adjacent values. Stop when a pass makes no swaps.','Merge [1, 3, 5] and [2, 4, 6] into a sorted array without calling sort.'],
 ['Find two values that sum to 10 in [1, 2, 4, 8, 11] by starting at opposite ends.','Compact [1, 1, 2, 2, 3] in place. Return the new length, 3.','How many distinct pairs sum to 8 in [1, 2, 3, 5, 6, 7]?','Build running totals for [2, 3, 6, 1]. Use them to find the sum from index 1 through 3.','For [2, 1, 5, 1, 3, 2], find the largest sum of three consecutive values. Expect 9.','Find the best single buy and later sale in [7, 1, 5, 3, 6, 4]. Expect a profit of 5.'],
 ['Push three numbers into an ArrayDeque, then pop them all. Predict the order first.','Check whether ([]) and ([)] are balanced using a stack.','Enqueue A, B and C. Remove one element, add D, then print the queue in order.','Create nodes 2, 4 and 6. Link them and print their values using a loop.','Reverse the links in a three-node list. Track previous, current and next on paper.','Find the middle of a five-node list using one slow and one fast pointer.']
]
const blocks:[string,number,number,number,number?][]=[
 ['Getting Ready',7,480,60],
 ['Java REVISION',0,540,180,10],
 ['LUNCH',7,730,110],
 ['COLLEGE PROJECT',4,840,180],
 ['GYM',7,1020,90],
 ['BREAK',7,1111,29],
 ['DINNER',7,1140,60],
 ['SQL MASTERY',2,1201,73],
 ['Aptitude',3,1275,60],
 ['60-second self-introduction',5,1336,44],
 ['Review your resume',6,1380,60]
]
export function fixedMode(s:Settings,day:string){
 return day>='2026-12-25'&&day>=s.start&&s.fixedWeek!==false
}
function defaultDay(p:Plan,day:string,s:Settings){
 const saved=Object.values({...p.edits,...p.done}).filter(t=>!p.hidden[t.id])
 const entries=saved.filter(t=>t.day===day)
 if(new Date(day).getUTCDay()===0)return entries
 const key=(v:string)=>v.toLowerCase().replace(/[^a-z0-9]/g,'')
 const used=new Set<string>()
 const rows:Task[]=[]
 blocks.forEach(([title,area,startAt,minutes,pause=0],i)=>{
  const slot='fixed_'+day+'_'+i
  const linked=saved.find(t=>t.slot===slot||t.id===slot)
  const matches=entries.filter(t=>!t.slot&&key(t.title)===key(title))
  for(const t of matches)used.add(t.id)
  const previous=linked??matches.find(t=>p.done[t.id])??matches[0]
  if(p.hidden[slot]||previous&&previous.day!==day)return
  if(previous)used.add(previous.id)
  if(previous&&(linked||p.done[previous.id])){rows.push({...previous,slot});return}
  if(s.paused?.includes(area))return
  rows.push({...previous,id:previous?.id??slot,slot,title,area,day,startAt,minutes,pause,custom:true,notes:previous?.notes??guidance[area]??''})
 })
 return rows.concat(entries.filter(t=>!used.has(t.id)&&(t.custom||t.slot||p.done[t.id])))
}
export function tasks(p:Plan,day:string):Task[]{
 const cfg=settingsFor(p,day)
 if(fixedMode(cfg,day))return defaultDay(p,day,cfg)
 const completed=Object.values(p.done).filter(t=>t.day===day)
 const original=allocate(p,day,p.edits)
 if(!completed.length)return original
 const same=completed.every(t=>original.some(r=>r.id===t.id&&r.minutes===t.minutes&&r.title===t.title&&r.area===t.area))
 return same?original.map(t=>p.done[t.id]??t):allocate(p,day,{...p.edits,...p.done})
}
// A pause stops lesson progression, while review days stay on the calendar.
function lessonIndex(p:Plan,a:number,n:number){
 const weekdays=a===5?5:6
 let index=Math.floor(n/7)*weekdays+n%7
 if(!Object.values(p.history).some(cfg=>cfg.paused?.includes(a)))return index
 for(let j=0;j<n;j++){
 if(j%7>=weekdays)continue
 const date=add(p.settings.start,j)
 if(settingsFor(p,date).paused?.includes(a)&&!p.done[date+'_'+a])index--
 }
 return Math.max(0,index)
}
function allocate(p:Plan,day:string,all:Record<string,Task>):Task[]{
 const s=settingsFor(p,day), n=diff(day,s.start), w=Math.floor(n/7),i=n%7
 const fixed=Object.values(all).filter(t=>t.day===day&&!p.hidden[t.id]&&(t.custom||p.done[t.id]||!s.paused?.includes(t.area)))
 const result=[...fixed],total=budget(s,day)
 let units=Math.floor((total-fixed.reduce((a,t)=>a+t.minutes,0))/15)
 if(total&&units>0){
 const order=weights[s.role].map((weight,a)=>({a,weight:weight*(s.priorities.includes(a)?1.65:1),units:1,id:day+'_'+a}))
 .filter(r=>!s.paused?.includes(r.a)&&!all[r.id]&&!p.hidden[r.id]&&(i!==6||[0,2,3,5].includes(r.a)))
 .sort((a,b)=>b.weight-a.weight||((a.a+n)%7)-((b.a+n)%7))
 if(units<14&&i<6){
 const rotating=[1,2,3,4,6,5][i]
 order.sort((a,b)=>+(b.a===rotating)-+(a.a===rotating))
 if(units<4&&n%2===0)order.sort((a,b)=>b.weight-a.weight)
 }
 if(i===5)order.sort((a,b)=>+(b.a===5)-+(a.a===5))
 const chosen=order.slice(0,Math.max(1,Math.floor(units/2)))
 for(let j=chosen.length;j<units&&chosen.length;j++){
 const r=chosen.reduce((best,v)=>v.weight/(v.units+.5)>best.weight/(best.units+.5)?v:best)
 r.units++
 }
 for(const {a,id,units:u} of chosen){
 const review=i===6, mock=i===5&&a===5
 const pos=lessonIndex(p,a,n),width=a===5?5:6
 const lessonWeek=Math.floor(pos/width),lessonDay=pos%width
 result.push({day,id,area:a,minutes:u*15,title:review?'Revise '+areas[a].toLowerCase()+' · Week '+(w+1):mock?'Weekly mock interview':topic(a,lessonWeek,lessonDay,s),
 notes:review?'Recall three ideas without notes. Redo one mistake, then set a reminder for anything that still feels difficult.':mock?'Practise your introduction, one Java question and one project question. Log a score and next step under Mock interviews.':(pos===0?tips[a]+'\n\n':a===0&&drills[lessonWeek]?.[lessonDay]?drills[lessonWeek][lessonDay]+'\n\n':'')+guidance[a]})
 }
 }
 return result.sort((a,b)=>Number(!!a.custom)-Number(!!b.custom)||a.area-b.area)
}
export const sum=(ts:Task[])=>ts.reduce((n,t)=>n+t.minutes,0)
export function minute(v:string){const [h,m]=v.split(':').map(Number);return h*60+m}
export function clockValue(v:number){return Number.isFinite(v)?String(Math.floor(v/60)%24).padStart(2,'0')+':'+String(v%60).padStart(2,'0'):''}
export const restFor=(t:Task)=>t.startAt!=null?t.pause??0:Math.max(0,Math.floor((t.minutes-1)/90)*10)
export function timings(ts:Task[],clock:string,autoBreaks=true){
 let at=minute(clock),work=0,lunch=false
 const locked=ts.filter(t=>t.startAt!=null).sort((a,b)=>a.startAt!-b.startAt!)
 return ts.map(t=>{
 const rest=autoBreaks||t.startAt!=null?restFor(t):0,span=t.minutes+rest
 let start=t.startAt??at
 if(t.startAt==null){
 for(const r of locked){
 const end=r.startAt!+r.minutes+restFor(r)
 if(start<end&&start+span>r.startAt!)start=end+(autoBreaks?10:0)
 }
 at=start+span;work+=t.minutes
 if(autoBreaks){if(work>=210&&!lunch){at+=50;lunch=true}else at+=10}
 }
 return {start,label:time(start)+' – '+time(start+span),rest}
 })
}
export const weekTasks=(p:Plan,start:string)=>Array.from({length:7},(_,i)=>tasks(p,add(start,i)))
export function streak(p:Plan,today:string){
 const active=new Set(Object.values(p.done).map(t=>t.day))
 let cursor=active.has(today)?today:add(today,-1),n=0
 while(active.has(cursor)){cursor=add(cursor,-1);n++}
 return n
}
export function blank(day:string):Entry{return {id:crypto.randomUUID(),day,title:'',status:'',role:'',prep:prep[0],score:'',time:'',info:''}}


// Each occurrence is a separate editable task with its own completion ID.
export function repeatOther(p:Plan,selected:Task[],start:string,end:string,days:number[]){
 const edits={...p.edits}
 let count=0,duplicates=0
 const conflicts:string[]=[]
 if(!start||!end||end<start||diff(end,start)>55)return {edits,count,duplicates,conflicts}
 for(let day=start;day<=end;day=add(day,1)){
  if(!days.includes(new Date(day).getUTCDay()))continue
  const reserved=Object.values({...edits,...p.done}).filter(t=>t.day===day&&!p.hidden[t.id])
  for(const source of selected){
   if(source.area!==7||day===source.day)continue
   const group=source.routine||source.id
   const id='repeat_'+group+'_'+day
   if(edits[id]||p.done[id]||p.hidden[id]||reserved.some(r=>r.area===7&&r.title.trim().toLowerCase()===source.title.trim().toLowerCase()&&(r.startAt===source.startAt||r.startAt==null||source.startAt==null))){
    duplicates++;continue
   }
   const from=source.startAt
   const clash=from!=null&&reserved.find(r=>r.startAt!=null&&r.startAt<from+source.minutes+restFor(source)&&r.startAt+r.minutes+restFor(r)>from)
   if(clash){conflicts.push(pretty(day)+' · '+source.title+' overlaps '+clash.title);continue}
   const copy={...source,slot:undefined,id,day,routine:group,custom:true}
   edits[id]=copy;reserved.push(copy);count++
  }
 }
 return {edits,count,duplicates,conflicts}
}
export function stopRoutine(p:Plan,group:string,today:string){
 const edits={...p.edits}
 for(const t of Object.values(edits))if(t.routine===group&&t.day>=today&&!p.done[t.id])delete edits[t.id]
 return {...p,edits}
}
