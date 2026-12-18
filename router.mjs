export default {fetch(req){
 const path=new URL(req.url).pathname.slice(1)||'index.html'
 const file=path.includes('.')?path:path+'.html'
 const ok=Object.hasOwn(files,file)
 const mime=file.endsWith('.css')?'text/css':file.endsWith('.js')?'text/javascript':'text/html'
 return new Response(ok?files[file]:'<a href="/">Page missing — back to Veilfinch</a>',{status:ok?200:404,headers:{
 'Content-Type':mime+'; charset=utf-8','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer',
 'Content-Security-Policy':"default-src 'self'; connect-src 'none'; img-src 'self' blob:; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'",
 'Cache-Control':'no-store'}})
}}