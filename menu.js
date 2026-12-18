const menu=document.querySelector('#menu'),navigation=document.querySelector('#navigation')
function toggleMenu(open){
 menu.setAttribute('aria-expanded',String(open))
 navigation.classList.toggle('open',open)
 menu.textContent=open?'Close':'Menu'
}
menu.onclick=()=>toggleMenu(menu.getAttribute('aria-expanded')!=='true')
document.addEventListener('keydown',event=>{
 if(event.key==='Escape'&&navigation.classList.contains('open')){toggleMenu(false);menu.focus()}
})
document.addEventListener('click',e=>{if(!e.target.closest('header'))toggleMenu(false)})
