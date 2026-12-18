function inspectText(input){
 const hits=[]
 const patterns=[
 ['Credential',/\b(?:password|api[_ -]?key|token|secret)\s*[:=]\s*[^\r\n]+/gi],
 ['API key',/\b(?:sk-|ghp_)[\w-]{12,}/g],
 ['Email',/[\w.+-]+@[\w.-]+\.[a-z]{2,}/gi],
 ['US ID',/\b\d{3}-\d{2}-\d{4}\b/g],
 ['Long number',/\b(?:\d[ -]?){12,18}\d\b/g],
 ['Phone',/(?:\+?1[ .-]?)?\(?\d{3}\)?[ .-]?\d{3}[ .-]?\d{4}\b/g]]
 let clean=input
 for(const [tag,re] of patterns) clean=clean.replace(re,()=>{hits.push(tag);return '['+tag+']'})
 return {clean,hits:[...new Set(hits)]}
}
