// Single-owner deployment. Require credentials before serving the app or data.
export default {
 async fetch(request,env){
  if(!env.GEAR_UP_PASSWORD)return new Response('Set the GEAR_UP_PASSWORD secret first.',{status:503})
  const hash=value=>crypto.subtle.digest('SHA-256',new TextEncoder().encode(value))
  const actual=await hash(request.headers.get('Authorization')||'')
  const expected=await hash('Basic '+btoa('owner:'+env.GEAR_UP_PASSWORD))
  if(!crypto.subtle.timingSafeEqual(actual,expected))
   return new Response('Sign in',{status:401,headers:{'WWW-Authenticate':'Basic realm="GEAR UP"'}})
  const url=new URL(request.url)
  if(url.pathname!='/api/plan')return env.ASSETS.fetch(request)
  const json=data=>Response.json(data,{headers:{'Cache-Control':'no-store'}})
  if(request.method==='GET'){
   const row=await env.DB.prepare('SELECT version,data FROM plan WHERE id=1').first()
   return json(row?{version:row.version,data:JSON.parse(row.data)}:{version:0,data:null})
  }
  if(request.method!=='PUT'||request.headers.get('Origin')!==url.origin||request.headers.get('Content-Type')!=='application/json')return new Response(null,{status:403})
  const input=await request.json().catch(()=>null)
  if(!input?.data?.settings||!Number.isSafeInteger(input.version)||input.version<0)return new Response(null,{status:400})
  const data=JSON.stringify(input.data),version=input.version
  if(new TextEncoder().encode(data).length>1000000)return new Response(null,{status:413})
  const saved=version===0?await env.DB.prepare('INSERT OR IGNORE INTO plan VALUES(1,1,?)').bind(data).run():
   await env.DB.prepare('UPDATE plan SET data=?,version=version+1 WHERE id=1 AND version=?').bind(data,version).run()
  return saved.meta.changes===1?json({version:version+1}):new Response(null,{status:409})
 }
}
