import {build} from 'esbuild'
import {mkdirSync,copyFileSync} from 'node:fs'
const demo=process.argv[2]==='demo',out=demo?'docs':'dist'
mkdirSync(out,{recursive:true})
for(const file of ['index.html','globals.css','favicon.svg'])copyFileSync('src/'+file,out+'/'+file)
await build({entryPoints:['src/main.tsx'],outfile:out+'/app.js',minify:true,jsx:'automatic',bundle:true,define:{__DEMO__:String(demo),'process.env.NODE_ENV':'"production"'},legalComments:'inline'})
