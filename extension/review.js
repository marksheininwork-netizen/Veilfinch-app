const el=id=>document.getElementById(id),draft=el('draft'),msg=el('statusLine')
function review(){
 const {hits}=inspectText(draft.value)
 msg.textContent=hits.length?'Review • '+hits.join(', '):draft.value?'No known patterns found. Check manually.':'Ready for text'
}
draft.oninput=review
el('mask').onclick=()=>{draft.value=inspectText(draft.value).clean;review();draft.select()}
el('clear').onclick=()=>{draft.value='';el('file').value='';review()}
el('sample').onclick=()=>{draft.value='Contact demo@example.org about account 000-00-0000.';review()}
el('file').onchange=async e=>{
 const f=e.target.files[0]
 if(!f)return
 draft.value=''
 if(f.size>250000||!/\.(txt|csv|md)$/i.test(f.name)){msg.textContent='Unscanned • Choose text up to 250 KB.';return}
 try{const value=await f.text();if(e.target.files[0]===f){draft.value=value;review()}}
 catch{msg.textContent='Unreadable • Review manually.'}
}
review()
