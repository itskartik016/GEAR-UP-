export default function Orbit(){
 return <svg className="orbit" viewBox="0 0 500 200" aria-hidden="true">
 <defs>
 <radialGradient id="sphere" cx=".24" cy=".08" r=".95"><stop stopColor="#bcefff"/><stop offset=".22" stopColor="#799dff"/><stop offset=".59" stopColor="#514dee"/><stop offset=".9" stopColor="#252372"/><stop offset="1" stopColor="#3334ac"/></radialGradient>
 <linearGradient id="dust"><stop stopColor="#6b80ff"/><stop offset=".52" stopColor="#c5faff"/><stop offset="1" stopColor="#8e79ff"/></linearGradient>
 <path id="spark" d="M0-9Q1 0 8 0Q1 1 0 9Q-1 1-8 0Q-1 0 0-9" fill="#e2f6ff"/>
 </defs>
 {Array.from({length:58},(_,i)=><circle key={i} cx={i*157%499} cy={i*i*37%199} r={i%3*.42+.45} fill="white" opacity={.24+i%5*.13}/>)}
 <g transform="translate(283 100) rotate(-19)">
 {[190,161,133,118].map((r,i)=><ellipse key={r} rx={r} ry={r*.23} stroke="url(#dust)" fill="none" opacity={.32+i*.14}/>)}
 <circle r="72" fill="url(#sphere)"/>
 {Array.from({length:11},(_,i)=><ellipse key={i} rx={Math.sqrt(72**2-((i-5)*12)**2)} ry="7" cy={(i-5)*12} fill="none" stroke="#cbe4ff" opacity=".15" style={{strokeWidth:1}}/>)}
 {[118,123,133,161,190].map((r,i)=><path key={r} d={`M-${r} 0a${r} ${r*.23} 0 0 0 ${r*2} 0`} stroke="url(#dust)" fill="none" opacity={1-i*.14} style={{strokeWidth:i===1?5:1.3}}/>)}
 <circle cx="-158" cy="7" r="10" fill="url(#sphere)"/><circle cx="141" cy="-18" r="6" fill="#ffcb79"/></g>
 <use href="#spark" x="142" y="51"/><use href="#spark" x="393" y="140"/><use href="#spark" x="62" y="123"/>
 </svg>
}
