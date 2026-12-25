(()=>{
if(globalThis.rollPingPanel?.isConnected)return
const host=globalThis.rollPingPanel=document.createElement('div')
host.style='position:fixed;top:8px;left:8px;z-index:2147483647'
document.documentElement.append(host)
const ui=host.attachShadow({mode:'closed'})
ui.innerHTML=`<style>
section{background:#10253a;color:white;padding:14px;border-radius:14px;width:268px;font:14px/1.45 system-ui;box-shadow:0 4px 24px #0004}
button,input{border:0;padding:7px;margin:3px 0;border-radius:6px;font:13px system-ui}
button{cursor:pointer;background:#dceaff;color:#123}input{width:94%}
#arm{background:#73ebbf}#stop{background:#ffc7ba}#status{color:#92efdb;margin-top:6px}
</style><section><button id="toggle" style="float:right">−</button><b>RollPing · 2.4</b>
<div id="body"><label>Your full name<input id="student" autocomplete="off" placeholder="Name as shown in captions"></label>
<label>Custom reply<input id="reply" autocomplete="off" placeholder="Type your attendance message"></label>
<input id="teacher" placeholder="Teacher’s exact meeting speaker label">
<button id="cap">1 · Pick teacher’s caption</button>
<button id="chat">2 · Pick empty chat box</button>
<button id="send">Optional · Pick Send</button><br>
<button id="test">Test only</button> <button id="arm">Start · 15 min</button>
</div><button id="stop">Off</button><div id="status">Off · Set up during class</div></section>`
const get=s=>ui.querySelector(s), say=s=>get('#status').textContent=s
const norm=s=>s.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu,' ').trim()
let call, msg
let tracking,cap,chat,send,mode='',end,last='',since,pick=''
const visible=e=>e?.isConnected&&e.getClientRects().length&&getComputedStyle(e).visibility==='visible'
const teacher=()=>norm(get('#teacher').value)
function words(e){
 const s=norm(e.innerText||''), t=teacher()
 return t&&s.startsWith(t+' ')?s.slice(t.length+1):''
}
// Remember the caption container independently of any one speaker's row.
function link(row){
 cap=row
 const parent=row.parentElement
 const region=row.closest('[aria-label*="caption" i],[aria-label*="subtitle" i]')
 const path=[]
 for(let el=parent;el&&el!==document.body;el=el.parentElement){
  path.unshift({node:el,tag:el.tagName,id:el.id,label:el.getAttribute('aria-label'),
    classes:[...el.classList],index:[...el.parentElement.children].indexOf(el)})
 }
 tracking={parent,path,tag:row.tagName,region,seen:new WeakMap(),updated:Date.now()}
}
function locate(){
 const t=tracking
 if(t.parent.isConnected&&visible(t.parent))return t.parent
 let root=document.body
 for(const step of t.path){
  if(step.node.isConnected&&visible(step.node)){root=step.node;continue}
  const options=[...root.children].filter(el=>el.tagName===step.tag&&
   (!step.label||el.getAttribute('aria-label')===step.label)&&
   (!step.classes.length||step.classes.some(c=>el.classList.contains(c))||el.id&&el.id===step.id))
  const next=options.find(el=>el.id&&el.id===step.id)||
   (options.length===1?options[0]:options.find(el=>el===root.children[step.index]))
  if(!next)return null
  root=next
 }
 if(root===document.body||!visible(root))return null
 if(t.region&&!root.closest('[aria-label*="caption" i],[aria-label*="subtitle" i]'))return null
 return t.parent=root
}
function readCaption(initial=false){
 const t=tracking, parent=locate()
 if(!parent)return null
 const rows=[...parent.children].filter(r=>r.tagName===t.tag&&visible(r))
 let changed
 for(const row of rows){
  const raw=row.innerText||''
  if(raw.trim()&&t.seen.get(row)!==raw)changed=row
  t.seen.set(row,raw)
 }
 if(changed&&!initial){cap=changed;t.updated=Date.now()}
 if(!rows.includes(cap)){if(initial&&rows.length)cap=rows.at(-1);else return null}
 return words(cap)
}
function matches(text){
 if(call.test(text))return true
 // Only consider a separate final sentence in a rolling teacher caption.
 const parts=cap.innerText.trim().split(/[.!?।]+\s+/u)
 return parts.length>1&&call.test(norm(parts.at(-1)))
}
let pending=0
function stop(msg){clearInterval(pending);pending=0;mode=pick='';say(msg)}
get('#toggle').onclick=()=>{get('#body').hidden=!get('#body').hidden}
get('#stop').onclick=()=>stop('Off')
get('#teacher').oninput=()=>{tracking=null;cap=null;stop('Off · Pick teacher’s caption')}
for(const id of ['cap','chat','send'])get('#'+id).onclick=()=>{
 stop('Click the selected meeting control · Esc cancels')
 if(id==='cap'&&!teacher())return say('Enter the speaker label first')
 pick=id
}
window.addEventListener('keydown',e=>{if(e.key==='Escape')stop('Off')},true)
window.addEventListener('click',e=>{
 if(!pick||e.target===host)return
 e.preventDefault();e.stopImmediatePropagation()
 let a=e.target, id=pick;pick=''
 if(id==='cap'){
  for(let i=0;i<7&&a&&a!==document.body;i++,a=a.parentElement){
   if(words(a)&&a.innerText.length<500){link(a)
    return say('Caption linked · '+words(a).slice(0,65))}
  }
  say('No teacher label found. Click spoken text while teacher speaks.')
 }else if(id==='chat'){
  chat=a.closest('textarea,input[type=text],[contenteditable=true],[contenteditable=plaintext-only]')
  send=null
  send=findSend()
  say(send?'Chat and Send linked':chat?'Chat linked · Will look for Send after typing':'Click inside the message field')
 }else{
  send=a.closest('button,[role=button]')
  say(isSend(send)?'Send linked':'No matching button · Will check after typing')
 }
},true)
const empty=()=>visible(chat)&&!chat.disabled&&!chat.readOnly&&!(chat.value??chat.innerText).trim()
function isSend(b){
 return visible(b)&&['aria-label','title','data-tooltip','data-tooltip-text'].map(k=>b.getAttribute(k)).concat(b.innerText)
 .some(label=>/^send(?: (?:a |the |chat )?message)?(?: to (?:everyone|all|the group))?(?:\s*\(.*\))?$/i.test(label?.trim()))
}
function findSend(){
 if(isSend(send))return send
 let group=chat?.parentElement
 for(let i=0;i<10&&group&&group!==document.body;i++,group=group.parentElement){
  if([...group.querySelectorAll('textarea,[contenteditable=true],input[type=text]')].some(el=>el!==chat&&visible(el)&&!chat.contains(el)))break
  const buttons=[...group.querySelectorAll('button,[role=button]')].filter(isSend)
  if(buttons.length)return buttons.length===1?buttons[0]:null
 }
}
function start(m){
 if(mode||pending)return
 pick=''
 const name=norm(get('#student').value)
 msg=get('#reply').value.trim()
 if(!name)return stop('Enter your full name')
 if(m==='Live'&&!msg)return stop('Enter a custom reply')
 // norm keeps only letters, marks, digits and spaces.
 call=new RegExp(String.raw`^(?:(?:next|now|roll number \d+) )?${name}(?: are you (?:here|there|present)| present| please respond)?$`,'u')
 if(!tracking||!teacher())return stop('Pick a visible teacher caption')
 if(m==='Live'&&!empty())return stop('Select an empty, editable chat box')
 mode=m;end=Date.now()+15*60*1000;last=readCaption(true)||'';since=0;tracking.updated=Date.now()
}
get('#test').onclick=()=>start('Test')
get('#arm').onclick=()=>start('Live')
for(const field of ['#student','#reply']){
 get(field).oninput=()=>stop('Off · Settings changed')
}
setInterval(()=>{
 if(!mode)return
 const now=Date.now()
 if(now>=end)return stop('Off · Time expired')
 const s=readCaption()
 const seconds=Math.ceil((end-now)/1000)
 const clock=mode+' · '+Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0')+' · '
 if(s===null){since=0;return say(clock+'Looking for captions · Re-pick if speech is visible')}
 if(s!==last){last=s;since=s&&matches(s)?now:0}
 const age=Math.floor((now-tracking.updated)/1000)
 say(clock+(age>=15?'No update for '+age+'s · Re-pick if frozen':s?s.slice(-65):'Waiting for teacher'))
 if(!since||now-since<1500)return
 if(mode==='Test')return stop('Test match · Nothing sent')
 if(!empty())return stop('Check chat · Reply manually')
 mode=''
 say('Check chat · Send manually if needed')
 chat.focus()
 if(document.activeElement!==chat||!empty())return
 document.execCommand('insertText',false,msg)
 const editor=chat
 const deadline=Date.now()+3000
 say('Drafting · Waiting for Send')
 pending=setInterval(()=>{
  if(Date.now()>=end||Date.now()>deadline+150)return stop('Off · Timeout · Check draft')
  if(chat!==editor||!visible(editor)||(editor.value??editor.innerText).trim()!==msg)
   return stop('Draft unavailable or changed · Check chat')
  const button=findSend()
  const ready=button&&!button.matches(':disabled')&&button.getAttribute('aria-disabled')!=='true'
  if(!ready){
   if(Date.now()>deadline)stop(button?'Send disabled · Check chat permissions':'Send missing · Review draft and press Enter')
   return
  }
  stop('Off · Check delivery before starting again')
  button.click()
 },100)
},200)
})()
