export async function planRequest(options:RequestInit){
 if(!__DEMO__)return fetch('/api/plan',options)
 const key='gear-up-demo-v1'
 const current=JSON.parse(localStorage.getItem(key) || '{"version":0,"data":null}')
 if(options.method!=='PUT')return Response.json(current)
 const {version,data}=JSON.parse(String(options.body))
 if(current.version!==version)return new Response(null,{status:409})
 localStorage.setItem(key,JSON.stringify({version:version+1,data}))
 return Response.json({version:version+1})
}
