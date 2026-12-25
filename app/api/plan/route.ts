import {getDb} from '../../../db'
import {plans} from '../../../db/schema'
import {and,eq} from 'drizzle-orm'
import {getChatGPTUser} from '../../chatgpt-auth'
export const dynamic='force-dynamic'
async function identity(){
 const user=await getChatGPTUser()
 return user?.userId || (process.env.NODE_ENV === 'development' ? 'preview-only' : '')
}
export async function GET(){
 const owner=await identity()
 if(!owner) return new Response(null,{status:401})
 const [row]=await getDb().select().from(plans).where(eq(plans.owner,owner))
 return Response.json({version:row?.version??0,data:row?JSON.parse(row.data):null},{headers:{'Cache-Control':'private, no-store'}})
}
export async function PUT(req:Request){
 const owner=await identity()
 if(!owner)return new Response(null,{status:401})
 if(req.headers.get('content-type')!=='application/json'|| req.headers.get('sec-fetch-site')==='cross-site')return new Response(null,{status:403})
 const {version,data}=await req.json() as {version:number,data:Record<string,unknown>}
 const payload=JSON.stringify(data)
 if(!Number.isInteger(version)||version<0|| !data?.settings||payload.length>1000000) return new Response(null,{status:400})
 const db=getDb()
 const values={owner,version:version+1,data:payload}
 const changed=version===0 ? await db.insert(plans).values(values).onConflictDoNothing().returning({v:plans.version}) :
 await db.update(plans).set(values).where(and(eq(plans.owner,owner),eq(plans.version,version))).returning({v:plans.version})
 return changed.length?Response.json({version:version+1}):new Response(null,{status:409})
}
