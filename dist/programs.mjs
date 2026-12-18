import {programs, topics, official, filterPrograms, storedPlan} from './programs-data.mjs';
const $=id=>document.getElementById(id), key='interactup-nexus-program-plan-v1';
const chooser=$('program-filters'), search=$('program-search'), results=$('program-list'), plan=$('program-plan'), status=$('program-status');
let topic='all', selected=null, saved=null;
try{saved=storedPlan(localStorage.getItem(key))}catch{}
function make(tag,text,cls){const node=document.createElement(tag);if(text)node.textContent=text;if(cls)node.className=cls;return node}
function jump(){const title=$('program-name');title.focus();title.scrollIntoView({block:'center'})}
function draw(){
 const found=filterPrograms(topic,search.value);results.replaceChildren();
 status.textContent=found.length+(found.length===1?' program':' programs');
 for(const p of found){
  const box=make('article',null,'program-card');const button=make('button','Make a visit plan','btn');button.type='button';
  button.setAttribute('aria-label','Make a visit plan for '+p.name);
  button.onclick=()=>open(p);
  box.append(make('p',topics[p.topic],'kicker'),make('h3',p.name),make('p',p.intro),button);results.append(box)
 }
 if(!found.length)results.append(make('p','No programs match that search. Try a shorter word or choose All.','program-empty'));
}
function updateSaved(){
 $('program-open-saved').hidden=!saved; $('program-remove').hidden=!selected||saved!==selected.id;$('program-save').hidden=selected?.id===saved;
}
function open(p){
 if(!p)return;selected=p;plan.hidden=false;$('program-name').textContent=p.name;$('program-expect').textContent=p.expect;$('program-prepare').textContent=p.prepare;$('program-official').textContent=p.action;$('program-official-link').href=official;$('program-save-status').textContent='';$('program-mic').hidden=p.topic!=='speaking';updateSaved();jump();
}
for(const b of chooser.querySelectorAll('[data-topic]'))b.onclick=()=>{topic=b.dataset.topic;for(const c of chooser.querySelectorAll('[data-topic]'))c.setAttribute('aria-pressed',String(c===b));draw()};
search.addEventListener('input',draw);
$('program-open-saved').onclick=()=>open(programs.find(p=>p.id===saved));
$('program-save').onclick=()=>{try{localStorage.setItem(key,JSON.stringify(selected.id));saved=selected.id;updateSaved();$('program-remove').focus();$('program-save-status').textContent='Saved on this device.'}catch{$('program-save-status').textContent='This browser could not save the plan.'}};
$('program-remove').onclick=()=>{try{localStorage.removeItem(key);saved=null;updateSaved();$('program-save').focus();$('program-save-status').textContent='Saved plan removed.'}catch{$('program-save-status').textContent='This browser could not remove the plan.'}};
$('program-close').onclick=()=>{plan.hidden=true;selected=null;chooser.querySelector('[aria-pressed="true"]').focus()};
updateSaved();draw();

