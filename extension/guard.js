// Only synchronous decisions, before page-level event handlers run.
for(const type of ['paste','drop','input','change','dragover']){
 window.addEventListener(type,e=>{
 const picker=e.target instanceof HTMLInputElement && e.target.type==='file' && ['change','input'].includes(type)
 const data=e.clipboardData||e.dataTransfer
 const files=picker?e.target.files:data?.files
 if(type==='dragover'){
   if(data?.types.includes('Files')) e.preventDefault()
   return
 }
 const stop=()=>{e.stopImmediatePropagation();e.preventDefault();if(picker)e.target.value=''}
 if(files?.length){
   if(type==='change' && approved.has(e.target)){approved.delete(e.target);return}
   if(!confirm('Veilfinch • '+location.hostname+'\nShare '+files.length+' file(s)? Images and documents may contain private information. Contents have NOT been scanned. OK allows immediate access. Cancel to keep private.'))stop()
   else if(picker && type==='input'){approved.add(e.target);setTimeout(()=>approved.delete(e.target),0)}
 }else if(data){
   const {hits}=inspectText(data.getData('text/plain'))
   if(hits.length&&!confirm('Veilfinch • '+location.hostname+'\nPossible sensitive data: '+hits.join(', ')+'. Share original text?'))stop()
 }
 },true)
}
const approved=new WeakSet()
