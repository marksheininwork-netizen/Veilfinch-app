const $=id=>document.getElementById(id)
const notice=t=>$('notice').textContent=t
function tab(photo){
 $('photoPane').hidden=!photo
 $('textPane').hidden=photo
 $('photoTab').setAttribute('aria-pressed',String(photo))
 $('textTab').setAttribute('aria-pressed',String(!photo))
 notice('')
}
$('textTab').onclick=()=>tab(false)
$('photoTab').onclick=()=>tab(true)
function review(){
 const original=$('input').value,term=$('term').value.trim()
 const custom=term&&original.includes(term)
 const {hits,clean}=inspectText(custom?original.replaceAll(term,'[Private]'):original)
 if(custom) hits.push('Custom phrase')
 $('count').textContent=!original?'Ready to check':hits.length?hits.length+' categories flagged':'No known matches'
 $('tags').textContent=hits.join(' · ')
 $('result').textContent=clean||'Your preview will appear here.'
 $('copy').disabled=!original
 notice('')
}
$('input').oninput=$('term').oninput=review
$('demo').onclick=()=>{
 $('input').value='Hi Alex Chen, please send the proposal to alex@example.org or call 212-555-0147.'
 $('term').value='Alex Chen'
 review()
}
$('copy').onclick=async()=>{
 try{await navigator.clipboard.writeText($('result').textContent);notice('Copied. Your clipboard may sync to other devices.')}
 catch{notice('Select the preview and copy it manually.')}
}
$('file').onchange=async e=>{
 const f=e.target.files[0]
 if(!f)return
 $('input').value='';review()
 if(f.size>250000||!/[.](txt|csv|md)$/i.test(f.name))return notice('Choose TXT, CSV or Markdown up to 250 KB.')
 try{const value=await f.text();if(e.target.files[0]===f){$('input').value=value;review()}}
 catch{notice('Unable to read file.')}
}
const c=$('canvas'),ctx=c.getContext('2d')
let img,boxes=[],start
function clearImage(){
 img?.close();img=null;boxes=[];start=null;c.width=c.height=0;c.hidden=true
 $('undo').disabled=$('save').disabled=true
}
function draw(extra){
 ctx.drawImage(img,0,0)
 ctx.fillStyle='#102644'
 for(const rect of extra?[...boxes,extra]:boxes)ctx.fillRect(...rect)
 $('undo').disabled=$('save').disabled=!boxes.length||!!start
}
$('photo').onchange=async e=>{
 const f=e.target.files[0]
 clearImage();notice('')
 if(!f)return
 if(f.size>10000000||!['image/png','image/jpeg'].includes(f.type))return notice('Use a PNG or JPEG under 10 MB.')
 try{
 const bitmap=await createImageBitmap(f)
 if(e.target.files[0]!==f){bitmap.close();return}
 if(bitmap.width*bitmap.height>16000000){bitmap.close();return notice('Use a smaller image under 16 megapixels.')}
 img=bitmap;c.width=img.width;c.height=img.height;c.hidden=false;draw()
 }catch{notice('Unable to open this image.')}
}
function pos(e){
 const b=c.getBoundingClientRect()
 return [(e.clientX-b.left)*c.width/b.width,(e.clientY-b.top)*c.height/b.height]
}
function rect(e){
 const [x,y]=pos(e),[a,b]=start
 return [Math.floor(Math.min(x,a)),Math.floor(Math.min(y,b)),Math.ceil(Math.abs(x-a))+1,Math.ceil(Math.abs(y-b))+1]
}
c.onpointerdown=e=>{if(e.isPrimary){c.setPointerCapture(e.pointerId);start=pos(e);draw()}}
c.onpointermove=e=>{if(start&&e.isPrimary)draw(rect(e))}
c.onpointerup=e=>{if(start&&e.isPrimary){const r=rect(e);if(r[2]>2&&r[3]>2)boxes.push(r);start=null;draw()}}
c.onpointercancel=()=>{start=null;if(img)draw()}
$('undo').onclick=()=>{boxes.pop();draw()}
$('save').onclick=()=>{
 if(!boxes.length||!confirm('Have you checked that every private detail is fully covered?'))return
 c.toBlob(blob=>{
 if(!blob)return notice('Export failed.')
 const a=document.createElement('a')
 a.href=URL.createObjectURL(blob);a.download='reviewed.png';a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 },'image/png')
}
$('reset').onclick=()=>{
 for(const id of ['input','term','file','photo'])$(id).value=''
 clearImage();review()
}
review()
