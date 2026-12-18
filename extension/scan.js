function inspectText(input){
 const hits=[]
 const patterns=[
 ['Credential',/\b(?:password|api[_ -]?key|token|secret)\s*[:=]\s*[^\r\n]+/gi],
 ['API key',/\b(?:sk-|ghp_)[\w-]{12,}/g],
 ['Email',/\b[\w.+-]{1,100}@[\w.-]+\.[a-z]{2,}/gi],
 ['US ID',/\b\d{3}-\d{2}-\d{4}\b/g],
 ['Long number',/\b(?:\d[ -]?){12,18}\d\b/g],
 ['Phone',/(?:\+?1[ .-]?)?\(?\d{3}\)?[ .-]?\d{3}[ .-]?\d{4}\b/g]]
 let clean=input
 for(const [tag,re] of patterns) clean=clean.replace(re,()=>{hits.push(tag);return '['+tag+']'})
 return {clean,hits:[...new Set(hits)]}
}

function reviewEmail(raw){
 const src=raw.replace(/\r\n/g,'\n')
 const split=src.indexOf('\n\n')
 if(split<0||!/^From:|^Subject:|^To:/im.test(src.slice(0,split)))throw Error('Bad message')
 const header=src.slice(0,split).replace(/\n[ \t]+/g,' ')
 const shown=header.split('\n').filter(x=>/^(from|to|cc|bcc|subject|reply-to):/i.test(x)).join('\n')
 let incomplete=/=\?[^?]+\?[bq]\?/i.test(shown)
 const chunks=[shown]
 function read(h,body,depth){
  if(depth>5||/^Content-Disposition:\s*attachment/im.test(h)){incomplete=true;return}
  const type=h.match(/^Content-Type:\s*([^;\n]+)/im)?.[1].trim().toLowerCase()||'text/plain'
  if(type.startsWith('multipart/')){
   incomplete=true
   const boundary=h.match(/boundary\s*=\s*"?([^";\s]+)/i)?.[1]
   if(!boundary)return
   for(const part of body.split('--'+boundary).slice(1,51)){
    if(part.startsWith('--'))break
    const k=part.indexOf('\n\n')
    if(k>0)read(part.slice(0,k),part.slice(k+2),depth+1)
   }
   return
  }
  if(type!=='text/plain'){incomplete=true;return}
  try{
   if(/^Content-Transfer-Encoding:\s*base64/im.test(h))body=new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(atob(body),ch=>ch.charCodeAt(0)))
   else if(/^Content-Transfer-Encoding:\s*quoted-printable/im.test(h))body=decodeURIComponent(body.replace(/=\n/g,'').replace(/%/g,'%25').replace(/=([A-F\d]{2})/gi,'%$1'))
   chunks.push(body)
  }catch{incomplete=true}
 }
 read(header,src.slice(split+2),0)
 return {...inspectText(chunks.join('\n\n')),incomplete}
}
