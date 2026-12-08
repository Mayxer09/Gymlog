/* GymLog — finished workout editor.
   All edits remain in a detached draft until explicitly saved.
   Uses the existing GymLogBridge state; no new database or remote service.
*/
(()=>{
'use strict';
const bridge=()=>window.GymLogBridge;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clone=x=>JSON.parse(JSON.stringify(x));
const uid=()=>bridge().uid();
let draft=null,originalJSON='',overlay=null,previousFocus=null;
const state=()=>bridge()?.getState?.();
const num=v=>Number(String(v??'').replace(',','.'));
const filled=v=>v!==''&&v!==undefined&&v!==null;
const categoryFor=e=>e.muscleGroup||window.GymExerciseMedia?.meta(e.name)?.group||'Sonstiges';
const workoutExercise=entry=>{
 const ex=state().exercises.find(e=>e.id===entry.exerciseId)||entry.exerciseSnapshot||{name:'Unbekannte Übung',type:'weight'};
 return {...ex,unilateral:entry.unilateral??ex.unilateral??false};
};
const available=()=>state().exercises.filter(e=>!e.archivedAlias).sort((a,b)=>a.name.localeCompare(b.name,'de'));
const getEntry=id=>draft.entries.find(e=>e.id===id);
const setFor=(e,id)=>e?.sets.find(s=>s.id===id);
const dateStr=iso=>new Date(iso).toLocaleDateString('de-CH',{day:'2-digit',month:'2-digit',year:'numeric'});
function minutesOriginal(w){
 const from=new Date(w.start).getTime(),to=new Date(w.end||w.start).getTime();
 return Number.isFinite(from)&&Number.isFinite(to)?Math.max(1,Math.round((to-from)/60000)):60;
}
const hasChanges=()=>Boolean(draft)&&JSON.stringify(draft)!==originalJSON;
function options(selectedId){
 const all=available();
 const selected=state().exercises.find(e=>e.id===selectedId);
 if(selected&&!all.some(e=>e.id===selectedId))all.push(selected);
 const groups=[...new Set(all.map(categoryFor))].sort((a,b)=>a.localeCompare(b,'de'));
 return groups.map(g=>'<optgroup label="'+esc(g)+'">'+all.filter(e=>categoryFor(e)===g).map(e=>
  '<option value="'+esc(e.id)+'" '+(e.id===selectedId?'selected':'')+'>'+esc(e.name)+'</option>').join('')+'</optgroup>').join('');
}
function rows(e){
 const x=workoutExercise(e),cardio=x.type==='cardio',side=!cardio&&x.unilateral;
 const fields=cardio?[['level','Stufe','0.1'],['minutes','Min.','1']]:
  side?[['w',x.type==='bodyweight'?'Zusatz kg':'kg','0.5'],['repsL','Links','1'],['repsR','Rechts','1']]:
       [['w',x.type==='bodyweight'?'Zusatz kg':'kg','0.5'],['reps','Wdh.','1']];
 return '<div class="gl-history-set-head"><span>Satz</span>'+fields.map(([,label])=>'<span>'+esc(label)+'</span>').join('')+'<span></span></div>'+
 (e.sets||[]).map((set,i)=>'<div class="gl-history-set '+(side?'side':cardio?'cardio':'')+'" data-set="'+esc(set.id)+'">'+
 '<span class="gl-history-set-num">'+(i+1)+'</span>'+
 fields.map(([key,label,step])=>'<input class="input" type="number" inputmode="decimal" step="'+step+'" '+(key==='w'&&x.type==='bodyweight'?'min="-400"':'min="0"')+
 ' data-value="'+key+'" aria-label="'+esc(label)+' Satz '+(i+1)+'" value="'+esc(set[key]??'')+'">').join('')+
 '<button class="gl-history-remove" type="button" data-remove-set aria-label="Satz '+(i+1)+' entfernen">×</button></div>').join('');
}
function renderEntry(e){
 const x=workoutExercise(e),cardio=x.type==='cardio';
 const photo=window.GymExerciseMedia?.picture(x.name)||window.GymExerciseCatalog?.svg(x.name)||'';
 return '<section class="gl-history-exercise" data-entry="'+esc(e.id)+'">'+
 '<div class="gl-history-ex-title"><div class="gl-history-image">'+photo+'</div><div class="gl-history-ex-name"><b>'+esc(x.name)+'</b><small>'+esc(categoryFor(x))+'</small></div>'+
 '<button class="gl-history-remove" type="button" data-remove-exercise aria-label="Übung entfernen">×</button></div>'+
 '<label class="gl-history-label">Übung austauschen<select class="input" data-exercise-select>'+options(e.exerciseId)+'</select></label>'+
 (!cardio?'<label class="gl-history-label">Ausführung<select class="input" data-side><option value="both" '+(!x.unilateral?'selected':'')+'>Beidseitig</option><option value="single" '+(x.unilateral?'selected':'')+'>Einseitig (links/rechts)</option></select></label>':'')+
 '<div class="gl-history-set-list">'+rows(e)+'</div>'+
 '<button class="gl-small gl-history-addset" type="button" data-add-set>＋ Satz hinzufügen</button>'+
 '<label class="gl-history-label">Sitzstufe / Gerätenotiz<textarea class="input" rows="2" maxlength="500" data-entry-note placeholder="z.B. Sitzstufe 4, Polster 3">'+esc(e.note||'')+'</textarea></label>'+
 '</section>';
}
function render(){
 if(!draft||!overlay)return;
 const body=overlay.querySelector('#gl-history-edit-body');
 const currentScroll=body.scrollTop;
 body.innerHTML='<div class="gl-history-summary">'+
 '<div class="gl-history-edit-date">'+dateStr(draft.start)+'</div>'+ 
 '<p class="small">Korrigiere die Werte. Erst «Änderungen speichern» aktualisiert den Verlauf und die Fortschrittsanzeige.</p>'+
 '<div class="gl-history-fields"><label class="gl-history-label">Trainingsdauer (Min.)<input id="gl-history-duration" type="number" min="1" max="600" step="1" class="input" value="'+esc(draft.durationMinutes??minutesOriginal(draft))+'"></label>'+
 '<button type="button" class="gl-small" id="gl-history-reset-duration">Gemessene Zeit</button></div>'+
 '<label class="gl-history-label">Trainingsnotiz<textarea id="gl-history-workout-note" class="input" rows="2" maxlength="1000">'+esc(draft.note||'')+'</textarea></label></div>'+
 (draft.entries||[]).map(renderEntry).join('')+
 '<div class="gl-history-add-exercise"><label class="gl-history-label">Übung nachtragen<select id="gl-history-add-choice" class="input"><option value="">Übung auswählen…</option>'+options(null)+'</select></label>'+
 '<button type="button" class="btn secondary full" id="gl-history-add">＋ Übung hinzufügen</button></div>'+ 
 '<p id="gl-history-edit-error" class="gl-history-edit-error" hidden></p>';
 body.scrollTop=currentScroll;
 // Input handlers use event delegation; text inputs do not rerender on each keystroke.
}
function open(id){
 const old=state()?.workouts?.find(w=>w.id===id);
 if(!old)return;
 if(overlay){if(hasChanges()&&!confirm('Ungespeicherte Änderungen verwerfen?'))return;close(true)}
 previousFocus=document.activeElement;
 draft=clone(old);
 draft.entries=Array.isArray(draft.entries)?draft.entries:[];
 for(const entry of draft.entries){
  if(!entry.id)entry.id=uid();
  entry.sets=Array.isArray(entry.sets)?entry.sets:[];
  for(const set of entry.sets)if(!set.id)set.id=uid();
 }
 originalJSON=JSON.stringify(draft);
 overlay=document.createElement('div');
 overlay.className='gl-history-overlay';
 overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');overlay.setAttribute('aria-labelledby','gl-history-edit-title');
 overlay.innerHTML='<div class="gl-history-sheet"><header class="gl-history-edit-header">'+
 '<div><small>VERLAUF KORRIGIEREN</small><h2 id="gl-history-edit-title">Training bearbeiten</h2></div>'+
 '<button class="gl-history-close" type="button" data-history-cancel aria-label="Schliessen">×</button></header>'+
 '<div class="gl-history-edit-scroll" id="gl-history-edit-body"></div>'+
 '<footer class="gl-history-edit-footer"><button type="button" class="btn ghost" data-history-cancel>Abbrechen</button>'+
 '<button type="button" class="btn primary" data-history-save>Änderungen speichern</button></footer></div>';
 document.body.append(overlay);
 overlay.addEventListener('click',click);
 overlay.addEventListener('input',input);
 overlay.addEventListener('change',change);
 render();
 overlay.querySelector('[data-history-cancel]').focus();
}
function close(force=false){
 if(!overlay)return;
 if(!force&&hasChanges()&&!confirm('Änderungen wirklich verwerfen?'))return;
 overlay.remove();overlay=null;draft=null;originalJSON='';
 previousFocus?.focus?.();
}
function toSetValues(e,set,key,value){
 set[key]=value;
 if(key==='w'||key==='reps'||key==='repsL'||key==='repsR')set.pr=false;
}
function input(event){
 const target=event.target;
 if(target.id==='gl-history-duration'){draft.durationMinutes=target.value;return;}
 if(target.id==='gl-history-workout-note'){draft.note=target.value.slice(0,1000);return;}
 const section=target.closest('[data-entry]');
 if(!section)return;
 const entry=getEntry(section.dataset.entry);if(!entry)return;
 if(target.matches('[data-entry-note]')){entry.note=target.value.slice(0,500);return;}
 if(target.matches('[data-value]')){
  const set=setFor(entry,target.closest('[data-set]')?.dataset.set);
  if(set)toSetValues(entry,set,target.dataset.value,target.value);
 }
}
function change(event){
 const target=event.target;
 const section=target.closest('[data-entry]');if(!section)return;
 const entry=getEntry(section.dataset.entry);if(!entry)return;
 if(target.matches('[data-exercise-select]')){
  const next=state().exercises.find(x=>x.id===target.value),current=workoutExercise(entry);
  if(!next||next.id===entry.exerciseId)return;
  if(next.type!==current.type&&entry.sets.some(s=>s.done||Object.values(s).some(v=>v!==''&&v!==false&&v!==null))){
   if(!confirm('Diese Übung hat eine andere Eingabeart (Cardio/Kraft). Die bisherigen Sätze würden in diesem Entwurf zurückgesetzt. Fortfahren?')){
    target.value=entry.exerciseId;return;
   }
   entry.sets=[blank()];
  }
  entry.exerciseId=next.id;entry.exerciseSnapshot=clone(next);
  entry.unilateral=!!next.unilateral;
  entry.sets.forEach(s=>s.pr=false);
  render();return;
 }
 if(target.matches('[data-side]')){
  const unilateral=target.value==='single',current=workoutExercise(entry);
  if(current.unilateral===unilateral)return;
  if(!confirm('Die Wiederholungen werden für die neue Ausführung umgerechnet. Danach bitte kontrollieren.')){target.value=current.unilateral?'single':'both';return;}
  entry.sets.forEach(set=>{
   if(unilateral){
    set.repsL=String(set.reps??'');set.repsR=String(set.reps??'');
   }else{
    set.reps=String(Math.min(num(set.repsL)||0,num(set.repsR)||0)||num(set.repsL)||num(set.repsR)||'');
   }
   set.pr=false;
  });
  entry.unilateral=unilateral;render();
 }
}
function blank(){
 return {id:uid(),w:'',reps:'',repsL:'',repsR:'',level:'',minutes:'',rir:'',done:true,pr:false};
}
function click(event){
 if(event.target===overlay){close();return;}
 const button=event.target.closest('button');
 if(!button||!overlay?.contains(button))return;
 if(button.matches('[data-history-cancel]')){close();return;}
 if(button.matches('[data-history-save]')){saveDraft();return;}
 if(button.id==='gl-history-reset-duration'){
  delete draft.durationMinutes;render();return;
 }
 if(button.id==='gl-history-add'){
  const select=overlay.querySelector('#gl-history-add-choice');
  const exercise=state().exercises.find(e=>e.id===select.value);
  if(!exercise){notify('Bitte zuerst eine Übung auswählen.');return;}
  draft.entries.push({id:uid(),exerciseId:exercise.id,exerciseSnapshot:clone(exercise),
   unilateral:!!exercise.unilateral,note:'',sets:[blank()]});
  render();return;
 }
 const section=button.closest('[data-entry]');
 if(!section)return;
 const entry=getEntry(section.dataset.entry);if(!entry)return;
 if(button.matches('[data-remove-exercise]')){
  if(!confirm('Übung aus diesem Training entfernen? Erst «Speichern» übernimmt das endgültig.'))return;
  draft.entries=draft.entries.filter(e=>e.id!==entry.id);render();return;
 }
 if(button.matches('[data-add-set]')){
  const last=entry.sets.at(-1),next=blank();
  const type=workoutExercise(entry).type;
  if(last){next.w=last.w??'';if(type==='cardio')next.level=last.level??'';}
  entry.sets.push(next);render();return;
 }
 if(button.matches('[data-remove-set]')){
  const id=button.closest('[data-set]')?.dataset.set;
  if(!confirm('Diesen Satz aus dem Training entfernen?'))return;
  entry.sets=entry.sets.filter(s=>s.id!==id);render();
 }
}
function notify(message){
 const el=overlay?.querySelector('#gl-history-edit-error');
 if(el){el.textContent=message;el.hidden=false;el.scrollIntoView({block:'nearest'});}
 else alert(message);
}
function validEntries(){
 const n=Number(draft.durationMinutes??minutesOriginal(draft));
 if(!Number.isInteger(n)||n<1||n>600)return 'Trainingsdauer: Bitte 1 bis 600 ganze Minuten eingeben.';
 if(!draft.entries.length)return 'Mindestens eine Übung im Training behalten.';
 for(const [i,e] of draft.entries.entries()){
  const ex=workoutExercise(e);
  if(!e.sets.length)return 'Übung '+(i+1)+' ('+ex.name+'): mindestens einen Satz erfassen.';
  for(const [j,s] of e.sets.entries()){
   const position=ex.name+', Satz '+(j+1)+': ';
   if(ex.type==='cardio'){
    if(!filled(s.level)||!filled(s.minutes)||!Number.isFinite(num(s.level))||num(s.level)<0||num(s.level)>30||!Number.isFinite(num(s.minutes))||num(s.minutes)<=0||num(s.minutes)>600)
     return position+'Stufe 0–30 und Minuten 1–600 ausfüllen.';
   }else{
    if(ex.type!=='bodyweight'&&(!filled(s.w)||!Number.isFinite(num(s.w))||num(s.w)<0||num(s.w)>9999))
     return position+'Gewicht gültig eintragen.';
    if(ex.type==='bodyweight'&&filled(s.w)&&(!Number.isFinite(num(s.w))||num(s.w)<-400||num(s.w)>9999))
     return position+'Zusatzgewicht prüfen.';
    const keys=ex.unilateral?['repsL','repsR']:['reps'];
    if(keys.some(k=>!filled(s[k])||!Number.isInteger(num(s[k]))||num(s[k])<1||num(s[k])>300))
     return position+'Wiederholungen 1–300 für jede Seite eingeben.';
   }
  }
 }
 return '';
}
async function saveDraft(){
 const error=validEntries();if(error){notify(error);return;}
 const current=state(),index=current.workouts.findIndex(w=>w.id===draft.id);
 if(index<0){notify('Training nicht mehr gefunden.');return;}
 const original=current.workouts[index];
 const beforePR=Number(current.totalPRs)||0;
 const preserved=minutesOriginal(original);
 const input=Number(draft.durationMinutes??preserved);
 // If the user requested measured duration, keep the original timestamps.
 if(draft.durationMinutes!=null)draft.durationMinutes=input;
 if(!hasChanges()){close(true);return;}
 if(!confirm('Korrigiertes Training speichern? Die Fortschrittsstatistik berücksichtigt die neuen Werte.'))return;
 draft.entries.forEach(entry=>entry.sets.forEach(set=>set.done=true));
 // Avoid stale PR badges on modified historic sets while keeping others untouched.
 const oldPR=original.entries.reduce((n,e)=>n+e.sets.filter(s=>s.pr).length,0);
 const newPR=draft.entries.reduce((n,e)=>n+e.sets.filter(s=>s.pr).length,0);
 current.workouts[index]=clone(draft);
 current.totalPRs=Math.max(0,(Number(current.totalPRs)||0)+newPR-oldPR);
 try{
  await bridge().save();
  bridge().renderAll();
  close(true);
  notifySuccess('Training aktualisiert');
 }catch(err){
  current.workouts[index]=original;
  current.totalPRs=beforePR;
  notify('Speichern fehlgeschlagen. Bitte JSON-Backup prüfen.');
 }
}
function notifySuccess(message){
 const t=document.querySelector('#toast');if(!t)return;
 t.textContent=message;t.classList.add('show');
 setTimeout(()=>t.classList.remove('show'),2000);
}
document.addEventListener('click',event=>{
 const button=event.target.closest('[data-history-edit]');
 if(!button)return;
 open(button.dataset.historyEdit);
});
window.GymHistoryEditor={open};
})();