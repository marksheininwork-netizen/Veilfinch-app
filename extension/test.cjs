const fs=require('fs'),vm=require('vm'),assert=require('assert')
const events={}
class Input{type='file';files=[{}];value='demo'}
const ctx=vm.createContext({atob,TextDecoder,window:{addEventListener:(key,fn)=>events[key]=fn},HTMLInputElement:Input,location:{hostname:'example.org'},setTimeout,confirm:()=>false})
for(const file of ['scan.js','guard.js'])vm.runInContext(fs.readFileSync(file,'utf8'),ctx)
for(const s of ['test@example.org','password=foo','555-555-5555','000-00-0000','4111111111111111','sk-12345678901234'])assert(!ctx.inspectText(s).clean.includes(s))
for(const allow of [false,true]){
 ctx.confirm=()=>allow
 for(const type of ['input','paste','drop']){
 let stopped=false
 const e={target:new Input(),clipboardData:{files:[],getData:()=> 'demo@example.org'},stopImmediatePropagation(){stopped=true},preventDefault(){}}
 if(type==='drop')e.clipboardData.files=[{}]
 events[type](e)
 assert.equal(stopped,!allow)
 if(type==='input')assert.equal(e.target.value,allow?'demo':'')
 }}
console.log('PASS simulated cancel/allow and six redaction checks')
const mail=ctx.reviewEmail('From: Test <demo@example.org>\r\nContent-Type: multipart/mixed; boundary="abc"\r\n\r\n--abc\r\nContent-Type: text/plain\r\n\r\n000-00-0000\r\n--abc--')
assert(mail.incomplete && mail.hits.includes('Email') && mail.hits.includes('US ID'))
assert(ctx.reviewEmail('Subject: example\nContent-Transfer-Encoding: base64\n\n'+btoa('demo@example.org')).hits.includes('Email'))
assert(ctx.reviewEmail('Subject: example\nContent-Transfer-Encoding: quoted-printable\n\ndemo=40example.org').hits.includes('Email'))
console.log('PASS multipart, base64 and quoted printable email')
