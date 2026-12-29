import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'
import {resolve,sep} from 'node:path'

const root = fileURLToPath(new URL('../dist/',import.meta.url))
const port = Number(process.argv[2] || 4189)
const base = '/ui-design-skills/'
const types = {html:'text/html; charset=utf-8',css:'text/css',js:'text/javascript',json:'application/json',png:'image/png',zip:'application/zip',svg:'image/svg+xml'}
createServer(async (req,res)=>{
  try {
    const url = new URL(req.url,'http://localhost')
    if (!['GET','HEAD'].includes(req.method)) return res.writeHead(405).end()
    if (url.pathname===base.slice(0,-1)) return res.writeHead(308,{Location:base}).end()
    const name = decodeURIComponent(url.pathname.slice(url.pathname.startsWith(base)?base.length:1)) || 'index.html'
    const file = resolve(root,name)
    if (!file.startsWith(resolve(root)+sep) || name.includes('\\') || name.includes(':')) throw Error()
    const bytes = await readFile(file)
    res.writeHead(200,{'Content-Type':types[file.split('.').at(-1)]||'application/octet-stream',
      'Cache-Control':'no-store','Content-Length':bytes.length,'X-Content-Type-Options':'nosniff'})
    res.end(req.method==='HEAD'?undefined:bytes)
  } catch {
    res.writeHead(404).end()
  }
}).listen(port,'127.0.0.1',()=>console.log(`http://127.0.0.1:${port}${base}`))
