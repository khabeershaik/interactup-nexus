import {listings, checked} from './hackathons-data.mjs';
export function openEvents(items,now=Date.now(),beginnerOnly=false){return items.filter(p=>Number.isFinite(Date.parse(p.deadline))&&Date.parse(p.deadline)>now&&(!beginnerOnly||p.beginner)).sort((a,b)=>Date.parse(a.deadline)-Date.parse(b.deadline))}
export function deadlineIST(raw){const d=new Date(raw);const date=new Intl.DateTimeFormat('en-IN',{day:'numeric',month:'short',year:'numeric',timeZone:'Asia/Kolkata'}).format(d);const time=new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',hourCycle:'h23',timeZone:'Asia/Kolkata'}).format(d);return date+' · '+time+' IST'+(time==='00:00'?' (start of day)':'')}
function mount(){
const $=id=>document.getElementById(id);
const items=$('items'), status=$('status');let filtered=false,last=null;
$('checked').textContent=checked;
function node(tag,text,cls){const e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;return e}
function fact(dl,label,value){const tr=node('div');tr.append(node('dt',label),node('dd',value));dl.append(tr)}
function action(label,href,main=false){const a=node('a',label,main?'btn primary':'btn');a.href=href;return a}
function show(force=false){
 const rows=openEvents(listings,Date.now(),filtered), key=String(filtered)+rows.map(x=>x.id).join(',');
 const changed=key!==last;
 if(changed||force){last=key;items.replaceChildren();
  if(!rows.length){const box=node('section',null,'panel');box.append(node('p','Curated listings','kicker'),node('h2',filtered?'No unexpired beginner-friendly listings':'No unexpired online hackathons in this directory'),node('p','Try another filter or check an official directory for more events.'),action('Browse MLH events ↗','https://www.mlh.com/seasons/2027/events'));items.append(box)}
  for(const p of rows){
   const card=node('article',null,'panel card'), facts=node('dl'), actions=node('div',null,'actions');
   card.append(node('p',p.beginner?'Organizer welcomes beginners':'Check experience expectations','kicker'),node('h2',p.title),node('p',p.host,'hint'));
   fact(facts,'Register by',deadlineIST(p.deadline));fact(facts,'Online format',p.formatLabel);fact(facts,'Eligibility',p.eligibility);fact(facts,'Cost',p.cost);card.append(facts,node('p',p.beginnerReason));
   const prepare=node('p',null,'example-banner');prepare.append(node('strong','First step: '),document.createTextNode(p.prep));card.append(prepare);
   actions.append(action('Check and register with organizer ↗',p.url,true));if(p.rules)actions.append(action('Organizer rules ↗',p.rules));card.append(actions);items.append(card);
  }
 }
 if(force||changed||status.textContent==='')status.textContent=rows.length+' '+(rows.length===1?'listing':'listings')+' with published deadlines still ahead. Availability can change.';
}
function filter(beginner){
 filtered=beginner;$('all').setAttribute('aria-pressed',String(!filtered));$('beginner').setAttribute('aria-pressed',String(filtered));show(true)
}
$('all').onclick=()=>filter(false);$('beginner').onclick=()=>filter(true);$('refresh').onclick=()=>show(true);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)show(true)});setInterval(()=>show(),30000);show(true);
}
if(typeof document!=='undefined')mount();

