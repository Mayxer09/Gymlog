(()=>{
'use strict';
const G=()=>window.GymLogBridge, $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>G().uid(),norm=v=>String(v||'').toLowerCase().replace(/[^a-z0-9äöüß]/g,'');
const catalog=window.GymExerciseCatalog;
const library=catalog?.list.map(x=>[x.name,x.primary,x.tip,x.alternative])||[];
const presets=[
{name:'Plan A – Brust & Arme',items:[
['Kurzhantel-Bankdrücken',3,'8–12','8–12 kg je Hand'],['Latzug',3,'8–12','59–61 kg'],['Beinpresse',3,'10–15','leicht testen'],['Beinbeuger',2,'10–15','leicht testen'],['Seitenheben Kurzhanteln',2,'12–15','3–5 kg je Hand'],['Kabelzug Bizeps',3,'8–12','22–27 kg'],['Kabelzug Trizeps',3,'10–15','27–32 kg'],['Bauchmuskelmaschine',2,'10–15','75–80 kg']]},
{name:'Plan B – Rücken & Arme',items:[
['Rudern Maschine',3,'8–12','59–66 kg'],['Schrägbankdrücken Kurzhanteln',3,'8–12','8–12 kg je Hand'],['Beinstrecker',3,'10–15','leicht testen'],['Beinbeuger',2,'10–15','leicht testen'],['Reverse Butterfly',2,'12–15','leicht testen'],['Hammercurls',3,'10–12','5–7 kg je Hand'],['Kabelzug Trizeps',3,'10–15','27–32 kg'],['Wadenheben Maschine',2,'12–15','leicht testen']]},
{name:'Plan C – Oberkörper & Bauch',items:[
['Brustpresse',3,'8–12','59–61 kg'],['Latzug',3,'8–12','59–61 kg'],['Beinpresse',3,'10–15','leicht testen'],['Beinbeuger',2,'10–15','leicht testen'],['Seitenhebmaschine (einseitig)',2,'10–15','75–80 kg'],['Kabelzug Bizeps',3,'8–12','22–27 kg'],['Kabelzug Trizeps',3,'10–15','27–32 kg'],['Bauchmuskelmaschine',2,'10–15','75–80 kg']]}
];
let selected='',metric='weight',modeFilter='all';
const isTreadmill=name=>norm(name).startsWith('laufband');
const isCardioName=name=>isTreadmill(name)||catalog?.find(name)?.group==='Cardio';
const treadmillItem=(name='Laufband')=>({name,sets:1,reps:'10 Minuten',hint:'Stufe 5,5 · 10 Minuten',level:5.5,minutes:10});
function state(){
 const s=G().getState();let changed=false;
 s.exercises=Array.isArray(s.exercises)?s.exercises:[];
 s.workouts=Array.isArray(s.workouts)?s.workouts:[];
 if(!Array.isArray(s.plans)){s.plans=presets.map(p=>({id:uid(),name:p.name,items:p.items.map(a=>({name:a[0],sets:a[1],reps:a[2],hint:a[3]}))}));changed=true;}
 s.settings=s.settings||{};
 if(!s.settings.treadmillWarmupV1){
  const used=s.exercises.find(e=>norm(e.name)==='laufband'&&e.type!=='cardio');
  const hasOld=used&&s.workouts.some(w=>w.entries?.some(x=>x.exerciseId===used.id));
  const treadmillName=hasOld?'Laufband (Stufe/Minuten)':'Laufband';
  for(const p of s.plans)if(Array.isArray(p.items)&&!p.items.some(a=>isTreadmill(a.name)))p.items.unshift(treadmillItem(treadmillName));
  if(!s.exercises.some(e=>e.type==='cardio'&&isTreadmill(e.name))){
   if(used&&!hasOld){used.type='cardio';used.unilateral=false;}
   else s.exercises.push({id:uid(),name:treadmillName,type:'cardio',repMin:1,repMax:30,unilateral:false});
  }
  s.settings.treadmillWarmupV1=true;changed=true;
 }
 if(!s.settings.exerciseLibraryV2&&catalog){
  for(const item of catalog.list){
   let ex=s.exercises.find(e=>norm(e.name)===norm(item.name));
   if(!ex){
    ex={id:uid(),name:item.name,type:item.group==='Cardio'?'cardio':'weight',repMin:8,repMax:12,unilateral:false};
    s.exercises.push(ex);
   }
   ex.muscleGroup=ex.muscleGroup||item.group;
   ex.primaryMuscles=ex.primaryMuscles||item.primary;
   ex.secondaryMuscles=ex.secondaryMuscles||item.secondary;
  }
  // Never remove old exercises or rewrite their recorded sets. Duplicate aliases are archived only for new selection.
  for(const ex of s.exercises){
   const canonical=catalog.canonical(ex.name);
   if(norm(ex.name)!==norm(canonical)&&s.exercises.some(e=>norm(e.name)===norm(canonical)))ex.archivedAlias=true;
  }
  for(const p of s.plans)for(const item of (p.items||[])){
   const canonical=catalog.canonical(item.name);
   if(norm(item.name)!==norm(canonical)){
    if(/einarmig|einseitig|einbeinig/i.test(item.name))item.unilateral=true;
    item.name=canonical;
   }
  }
  s.settings.exerciseLibraryV2=true;changed=true;
 }
 if(!s.settings.exerciseLibraryV3&&catalog){
  for(const item of catalog.list){
   let ex=s.exercises.find(e=>norm(e.name)===norm(item.name));
   if(!ex){
    ex={id:uid(),name:item.name,type:item.group==='Cardio'?'cardio':'weight',repMin:8,repMax:12,unilateral:false,muscleGroup:item.group,primaryMuscles:item.primary,secondaryMuscles:item.secondary};
    s.exercises.push(ex);
   }else{
    ex.muscleGroup=ex.muscleGroup||item.group;
    ex.primaryMuscles=ex.primaryMuscles||item.primary;
    ex.secondaryMuscles=ex.secondaryMuscles||item.secondary;
   }
  }
  s.settings.exerciseLibraryV3=true;changed=true;
 }
 if(!s.settings.exerciseLibraryV4&&catalog){
  const usage=id=>s.workouts.reduce((n,w)=>n+(w.entries||[]).filter(e=>e.exerciseId===id).length,0)
    +(s.activeWorkout?.entries||[]).filter(e=>e.exerciseId===id).length;
  for(const item of catalog.list){
   const desiredType=item.group==='Cardio'?'cardio':null;
   const matches=s.exercises.filter(e=>norm(catalog.canonical(e.name))===norm(item.name));
   const compatible=matches.filter(e=>!desiredType||e.type===desiredType);
   compatible.sort((a,b)=>usage(b.id)-usage(a.id)
     ||Number(norm(b.name)===norm(item.name))-Number(norm(a.name)===norm(item.name)));
   let primary=compatible[0];
   if(!primary){
    primary={id:uid(),name:item.name,type:desiredType||'weight',repMin:8,repMax:12,unilateral:false};
    s.exercises.push(primary);
   }
   primary.name=item.name;
   primary.archivedAlias=false;
   primary.muscleGroup=item.group;
   primary.primaryMuscles=primary.primaryMuscles||item.primary;
   primary.secondaryMuscles=primary.secondaryMuscles||item.secondary;
   // Keep photos, custom tips and image URLs if they were attached to an old alias.
   for(const duplicate of compatible){
    if(duplicate.id===primary.id)continue;
    if(!primary.imageData&&duplicate.imageData)primary.imageData=duplicate.imageData;
    if(!primary.exerciseTip&&duplicate.exerciseTip)primary.exerciseTip=duplicate.exerciseTip;
   }
   if(s.exerciseImages){
    for(const oldName of Object.keys(s.exerciseImages)){
     if(norm(catalog.canonical(oldName))===norm(item.name)&&!s.exerciseImages[item.name])
      s.exerciseImages[item.name]=s.exerciseImages[oldName];
    }
   }
   for(const duplicate of matches)if(duplicate.id!==primary.id)duplicate.archivedAlias=true;
  }
  for(const plan of s.plans){
   if(!Array.isArray(plan.items))plan.items=[];
   const seen=new Set(),out=[];
   for(const entry of plan.items){
    const old=entry.name||'',canonical=catalog.canonical(old);
    if(/einarmig|einseitig|einbeinig/i.test(old))entry.unilateral=true;
    entry.name=canonical;
    const key=norm(canonical);
    if(seen.has(key))continue;
    seen.add(key);out.push(entry);
   }
   plan.items=out;
   const planLetter=/^Plan ([ABC])\b/i.exec(plan.name||'')?.[1]?.toUpperCase();
   const preset=presets.find(p=>p.name.startsWith('Plan '+planLetter+' '));
   if(preset){
    for(const row of preset.items){
     const name=catalog.canonical(row[0]),key=norm(name);
     if(seen.has(key))continue;
     plan.items.push({name,sets:row[1],reps:row[2],hint:row[3],
      unilateral:planLetter==='B'&&name==='Rudern Maschine'});
     seen.add(key);
    }
   }
   let treadmill=plan.items.find(e=>isTreadmill(e.name));
   if(!treadmill)treadmill=treadmillItem();
   treadmill.name='Laufband';treadmill.sets=1;
   if(!Number.isFinite(+treadmill.level))treadmill.level=5.5;
   if(!Number.isFinite(+treadmill.minutes)||+treadmill.minutes<=0)treadmill.minutes=10;
   plan.items=[treadmill,...plan.items.filter(e=>!isTreadmill(e.name))];
   if(planLetter==='B'){
    const row=plan.items.find(e=>e.name==='Rudern Maschine');
    if(row&&row.unilateral==null)row.unilateral=true;
   }
  }
  s.settings.exerciseLibraryV4=true;changed=true;
 }
 if(changed)G().save();
 return s;
}
function ensure(name){
 const s=state();
 if(catalog)name=catalog.canonical(name);
 let ex=s.exercises.find(e=>!e.archivedAlias&&norm(e.name)===norm(name));
 if(ex&&isTreadmill(name)&&ex.type!=='cardio'){
  const used=s.workouts.some(w=>w.entries?.some(x=>x.exerciseId===ex.id));
  if(used){name='Laufband (Stufe/Minuten)';ex=s.exercises.find(x=>norm(x.name)===norm(name));}
  else ex.type='cardio';
 }
 if(!ex){
  const meta=window.GymExerciseMedia?.meta(name);
  ex={id:uid(),name,type:isCardioName(name)?'cardio':'weight',repMin:8,repMax:12,unilateral:false,muscleGroup:meta?.group||'Individuell',primaryMuscles:meta?.primary||''};
  s.exercises.push(ex);
 }
 return ex;
}
function illustration(name){return window.GymExerciseMedia?.picture(name)||catalog?.svg(name)||'';}
function guide(name){
 const details=window.GymExerciseMedia?.meta(name)||{group:'Sonstiges',primary:'Individuell',secondary:'—',tip:'Kontrolliert trainieren.'};
 const modal=document.createElement('div');modal.className='gl-overlay';
 modal.innerHTML=`<div class="gl-modal">
 <button class="gl-close" aria-label="Schliessen">×</button><h2>${esc(name)}</h2>
 <div class="gl-illustration">${illustration(name)}</div>
 <p><b>Kategorie:</b> ${esc(details.group)}</p>
 <p><b>Hauptmuskeln:</b> ${esc(details.primary)}</p>
 <p><b>Weitere Muskeln:</b> ${esc(details.secondary)}</p>
 <p><b>Ausführung:</b> ${esc(details.tip)}</p>
 <p class="small">Die einheitlichen Illustrationen sind schematisch und ersetzen keine persönliche Anleitung.</p>
 <div class="field"><label>Eigenes Foto hochladen (iPhone Kamera oder Fotomediathek)</label>
 <input class="input" type="file" accept="image/*" id="gl-imgfile"></div>
 <div class="field"><label>Oder bestehender HTTPS-Bildlink</label>
 <input class="input" id="gl-imgurl" placeholder="https://..." value="${esc(state().exerciseImages?.[name]||'')}"></div>
 <div class="gl-actions"><button class="btn secondary smallbtn" id="gl-imgsave">Link speichern</button>
 <button class="btn ghost smallbtn" id="gl-imgremove">Eigenes Bild entfernen</button></div>
 </div>`;
 document.body.append(modal);
 const close=()=>modal.remove();
 modal.onclick=e=>{if(e.target===modal||e.target.classList.contains('gl-close'))close();};
 modal.querySelector('#gl-imgfile').onchange=async e=>{
  const file=e.target.files?.[0];if(!file)return;
  const input=e.target;input.disabled=true;
  try{
   const data=await window.GymExerciseMedia.compressFile(file);
   const ex=ensure(name);ex.imageData=data;
   await G().save();close();guide(name);
  }catch(err){alert('Bild konnte nicht gespeichert werden: '+err.message);}
  finally{input.disabled=false;}
 };
 modal.querySelector('#gl-imgsave').onclick=async()=>{
  const url=modal.querySelector('#gl-imgurl').value.trim();
  if(url&&!url.startsWith('https://')){alert('Nur HTTPS-Bildlinks erlaubt.');return;}
  const s=state();s.exerciseImages=s.exerciseImages||{};
  if(url)s.exerciseImages[name]=url;else delete s.exerciseImages[name];
  await G().save();close();guide(name);
 };
 modal.querySelector('#gl-imgremove').onclick=async()=>{
  const s=state(),ex=s.exercises.find(e=>norm(e.name)===norm(name));
  if(ex)delete ex.imageData;
  if(s.exerciseImages)delete s.exerciseImages[name];
  await G().save();close();guide(name);
 };
}
function download(name,data){const blob=new Blob([data],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
function galleryCard(ex){
 const m=window.GymExerciseMedia?.meta(ex.name);
 return '<button class="gl-guidecard" data-guide="'+esc(ex.name)+'" data-category="'+esc(m?.group||'Sonstiges')+'" data-name="'+esc(ex.name)+'">'+illustration(ex.name)+'<span>'+esc(ex.name)+'</span><small>'+esc(m?.primary||'Individuell')+'</small></button>';
}
function show(){const s=state(),p=s.plans.find(x=>x.id===selected)||s.plans[0],root=$('#gl-plans-content');if(!p){root.textContent='Neuen Plan erstellen.';return}selected=p.id;
root.innerHTML='<label>Trainingsplan<select id="gl-select" class="input">'+s.plans.map(x=>'<option value="'+esc(x.id)+'" '+(p.id===x.id?'selected':'')+'>'+esc(x.name)+'</option>').join('')+'</select></label><div class="card"><h3>'+esc(p.name)+'</h3>'+p.items.map((a,i)=>'<div class="gl-item"><div><b>'+(i+1)+'. '+esc(a.name)+'</b><small>'+(isCardioName(a.name)?'Stufe '+esc(a.level??5.5)+' · '+esc(a.minutes??10)+' Minuten':esc(a.sets)+' Sätze · '+esc(a.reps)+' Wdh. · '+esc(a.hint)+(a.unilateral?' · Links/rechts':''))+'</small></div><div class="gl-actions"><button class="gl-small" data-guide="'+esc(a.name)+'">ⓘ</button><button class="gl-small" title="Einseitig/Beidseitig für den Plan" data-plan-side="'+i+'">'+(a.unilateral?'L/R':'Beide')+'</button><button class="gl-small" data-alt="'+i+'">⇄</button><button class="gl-small" data-edit="'+i+'">✎</button><button class="gl-small" data-del="'+i+'">×</button></div></div>').join('')+'<div class="gl-actions"><button class="btn secondary smallbtn" id="gl-add">＋ Übung</button><button class="btn secondary smallbtn" id="gl-copy">Kopieren</button><button class="btn ghost smallbtn" id="gl-delete">Löschen</button></div><button class="btn primary full" id="gl-start">Mit diesem Plan trainieren</button></div><div class="card"><h3>Übungsbibliothek</h3><p class="small">Alle Übungen im gleichen Strichfiguren-Stil. Wähle «Alle» oder tippe auf eine Muskelgruppe.</p><div class="gl-guide-filters"><select id="gl-guide-category" class="input"><option value="Alle">Alle Muskelgruppen</option><option>Brust</option><option>Rücken</option><option>Schultern</option><option>Bizeps</option><option>Trizeps</option><option>Beine</option><option>Bauch</option><option>Cardio</option><option>Sonstiges</option></select><input type="search" class="input" id="gl-guide-search" placeholder="Übung suchen"></div><div class="gl-category-tabs" id="gl-guide-tabs" aria-label="Muskelgruppen"></div><div class="gl-guidegrid" id="gl-guidegrid">'+s.exercises.filter(e=>!e.archivedAlias).sort((a,b)=>a.name.localeCompare(b.name,'de')).map(galleryCard).join('')+'</div></div>';
$('#gl-select').onchange=e=>{selected=e.target.value;show()};
root.querySelectorAll('[data-guide]').forEach(b=>b.onclick=()=>guide(b.dataset.guide));
const filterGallery=()=>{
 const category=root.querySelector('#gl-guide-category').value,term=root.querySelector('#gl-guide-search').value.toLocaleLowerCase('de-CH').trim();
 root.querySelectorAll('.gl-guidecard').forEach(card=>{
  const matchCat=category==='Alle'||card.dataset.category===category;
  const matchTerm=!term||card.dataset.name.toLocaleLowerCase('de-CH').includes(term);
  card.hidden=!(matchCat&&matchTerm);
 });
};
const guideTabs=root.querySelector('#gl-guide-tabs');
const categorySelect=root.querySelector('#gl-guide-category');
const drawTabs=()=>{
 const groups=['Alle','Brust','Rücken','Schultern','Bizeps','Trizeps','Beine','Bauch','Cardio','Sonstiges'];
 guideTabs.innerHTML=groups.map(group=>'<button type="button" class="gl-category-tab '+(group===categorySelect.value?'active':'')+'" data-group="'+esc(group)+'" aria-pressed="'+(group===categorySelect.value)+'">'+esc(group)+'</button>').join('');
 guideTabs.querySelectorAll('[data-group]').forEach(button=>button.onclick=()=>{
  categorySelect.value=button.dataset.group;filterGallery();drawTabs();
 });
};
categorySelect.onchange=()=>{filterGallery();drawTabs()};
root.querySelector('#gl-guide-search').oninput=filterGallery;
drawTabs();
root.querySelectorAll('[data-plan-side]').forEach(b=>b.onclick=async()=>{const item=p.items[+b.dataset.planSide];if(isCardioName(item.name))return;item.unilateral=!item.unilateral;await G().save();show()});
root.querySelectorAll('[data-alt]').forEach(b=>b.onclick=async()=>{const a=p.items[+b.dataset.alt],alt=library.find(x=>norm(x[0])===norm(a.name))?.[3]||'';const value=prompt('Ersatzübung eingeben (empfohlen: '+alt+'). Planvorlage wird verändert:',alt);if(!value?.trim())return;a.name=catalog?.canonical(value.trim())||value.trim();a.unilateral=/einarmig|einbeinig|einseitig/i.test(value);a.hint='Gewicht neu testen';await G().save();show()});
root.querySelectorAll('[data-edit]').forEach(b=>b.onclick=async()=>{const a=p.items[+b.dataset.edit];if(isCardioName(a.name)){const level=prompt('Laufband-Stufe:',String(a.level??5.5));if(level===null)return;const minutes=prompt('Laufband-Minuten:',String(a.minutes??10));if(minutes===null)return;const l=Number(level.replace(',','.')),m=Number(minutes.replace(',','.'));if(!Number.isFinite(l)||l<0||l>30||!Number.isFinite(m)||m<=0||m>600)return alert('Stufe und Minuten prüfen.');a.sets=1;a.level=l;a.minutes=m;a.reps=m+' Minuten';a.hint='Stufe '+l+' · '+m+' Minuten';}else{const rep=prompt('Sätze:',a.sets);if(rep===null)return;const n=Number(rep);if(!Number.isInteger(n)||n<1||n>12)return alert('Sätze: 1–12');a.sets=n;a.reps=prompt('Wiederholungen:',a.reps)||a.reps;a.hint=prompt('Startgewicht:',a.hint)||a.hint}await G().save();show()});
root.querySelectorAll('[data-del]').forEach(b=>b.onclick=async()=>{p.items.splice(+b.dataset.del,1);await G().save();show()});
$('#gl-add').onclick=async()=>{const name=prompt('Übungsname (eigene Namen möglich):');if(!name?.trim())return;p.items.push(isCardioName(name)?treadmillItem(name.trim()):{name:catalog?.canonical(name.trim())||name.trim(),sets:3,reps:'8–12',hint:'Gewicht testen',unilateral:/einarmig|einbeinig|einseitig/i.test(name)});await G().save();show()};
$('#gl-copy').onclick=async()=>{const copy=JSON.parse(JSON.stringify(p));copy.id=uid();copy.name+=' (Kopie)';s.plans.push(copy);selected=copy.id;await G().save();show()};
$('#gl-delete').onclick=async()=>{if(!confirm('Plan löschen? Trainingshistorie bleibt erhalten.'))return;s.plans=s.plans.filter(x=>x.id!==p.id);selected='';await G().save();show()};
$('#gl-start').onclick=async()=>{if(s.activeWorkout){alert('Du hast bereits ein laufendes Training. Es wird nichts überschrieben.');G().nav('workout');return;}s.activeWorkout={id:uid(),start:new Date().toISOString(),entries:p.items.map(a=>{const e=ensure(a.name);return{id:uid(),exerciseId:e.id,exerciseSnapshot:{...e},unilateral:!!(a.unilateral??e.unilateral),sets:Array.from({length:e.type==='cardio'?1:Math.max(1,Math.min(12,a.sets))},()=>{const row=G().blankSet();if(e.type==='cardio'){row.level=a.level??5.5;row.minutes=a.minutes??10;}return row})}}),note:'Plan: '+p.name};await G().save();G().renderWorkout();G().nav('workout')};
}
function open(){document.querySelectorAll('.screen').forEach(x=>x.classList.toggle('active',x.id==='gl-plans'));document.querySelectorAll('.navbtn').forEach(x=>x.classList.toggle('active',x.dataset.nav==='gl-plans'));show()}
function swap(id){const s=state(),entry=s.activeWorkout?.entries.find(e=>e.id===id);if(!entry)return;const name=entry.exerciseSnapshot?.name||s.exercises.find(x=>x.id===entry.exerciseId)?.name,alt=library.find(x=>norm(x[0])===norm(name))?.[3]||'';const chosen=prompt('Gerät besetzt? Ersatzübung nur für dieses Training (Vorschlag: '+alt+'):',alt);if(!chosen?.trim())return;const e=ensure(chosen.trim());if(entry.sets.some(x=>x.done)){alert('Für diese Übung sind schon Sätze abgeschlossen. Füge die Alternative über „Übung hinzufügen“ hinzu, damit die Daten nicht verloren gehen.');return;}entry.exerciseId=e.id;entry.exerciseSnapshot={...e};entry.unilateral=!!e.unilateral;entry.sets=entry.sets.map(()=>G().blankSet());G().save();G().renderWorkoutEntries()}
function live(){
 document.querySelectorAll('#workoutExercises [data-entry]').forEach(c=>{
  if(c.querySelector('.gl-livebuttons'))return;
  const entry=state().activeWorkout?.entries.find(e=>e.id===c.dataset.entry);
  if(!entry)return;
  const name=state().exercises.find(e=>e.id===entry.exerciseId)?.name||entry.exerciseSnapshot?.name||'';
  const meta=catalog?.find(name);
  const preview=document.createElement('div');preview.className='gl-live-preview';
  preview.innerHTML='<div class="gl-live-art">'+illustration(name)+'</div><div><b>Trainierte Muskeln</b><p>'+esc(meta?.primary||'Individuell')+'</p><small>Weitere: '+esc(meta?.secondary||'—')+'</small></div>';
  const heading=c.querySelector('.row.between');if(heading)heading.after(preview);
  const actions=document.createElement('div');actions.className='gl-livebuttons';
  actions.innerHTML='<button class="gl-small" data-guide="'+esc(name)+'">ⓘ Ausführung</button><button class="gl-small" data-swap="'+esc(c.dataset.entry)+'">⇄ Gerät besetzt</button>';
  c.append(actions);
  actions.querySelector('[data-guide]').onclick=()=>guide(name);
  actions.querySelector('[data-swap]').onclick=()=>swap(c.dataset.entry);
 });
}
function graph(){
 const box=$('#gl-graph');if(!box)return;
 const s=state(),id=$('#progressExercise')?.value,ex=s.exercises.find(e=>e.id===id);
 if(!ex){box.textContent='Keine Trainingsdaten für diese Übung.';return;}
 const cardio=ex.type==='cardio',points=[];
 const canonical=id=>catalog?.canonical(s.exercises.find(e=>e.id===id)?.name||'')||'';
 const family=catalog?.canonical(ex.name)||ex.name;
 for(const w of s.workouts){
  const entry=w.entries?.find(e=>e.exerciseId===id||
  (canonical(e.exerciseId)===family&&(s.exercises.find(x=>x.id===e.exerciseId)?.type||ex.type)===ex.type)),date=new Date(w.start).getTime();
  if(!Number.isFinite(date)||!entry)continue;
  const origin=s.exercises.find(e=>e.id===entry.exerciseId)||entry.exerciseSnapshot||ex;
  const unilateral=entry.unilateral??origin.unilateral??ex.unilateral;const reps=x=>unilateral?Math.min(+x.repsL||0,+x.repsR||0):+x.reps||0;
  const sets=(entry.sets||[]).filter(x=>x.done&&(cardio?(x.level!==''&&x.level!=null&&+x.level>=0&&+x.minutes>0):(+x.w>0&&reps(x)>0)));
  if(!sets.length)continue;
  if(cardio){
   const best=[...sets].sort((a,b)=>(+b.minutes)-(+a.minutes)||(+b.level)-(+a.level))[0];
   points.push({date,level:+best.level,minutes:+best.minutes});
  }else{
   const best=[...sets].sort((a,b)=>(+b.w)-(+a.w)||reps(b)-reps(a))[0];
   points.push({date,unilateral,weight:+best.w,reps:reps(best),volume:sets.reduce((n,x)=>n+(+x.w)*(unilateral?(+x.repsL||0)+(+x.repsR||0):reps(x)),0),e1rm:Math.max(0,...sets.filter(x=>reps(x)<=12).map(x=>(+x.w)*(1+reps(x)/30)))});
  }
 }
 points.sort((a,b)=>a.date-b.date);
 const labels=cardio?{level:'Stufe',minutes:'Dauer (Min.)'}:{weight:'Trainingsgewicht',reps:'Wiederholungen',volume:'Trainingsvolumen',e1rm:'e1RM-Schätzung'};
 if(!Object.keys(labels).includes(metric))metric=cardio?'level':'weight';
 box.innerHTML=(cardio?'':'<label class="field"><span class="small">Ausführung vergleichen</span><select class="input" id="gl-mode-filter"><option value="all" '+(modeFilter==='all'?'selected':'')+'>Alle (nicht direkt vergleichbar)</option><option value="both" '+(modeFilter==='both'?'selected':'')+'>Beidseitig</option><option value="single" '+(modeFilter==='single'?'selected':'')+'>Einseitig (links/rechts)</option></select></label>')+'<div class="gl-actions">'+Object.keys(labels).map(k=>'<button class="gl-small '+(metric===k?'active':'')+'" data-chart="'+k+'">'+labels[k]+'</button>').join('')+'</div>'+(cardio?'':'<button class="gl-small" id="gl-e1help">Was ist e1RM?</button>')+'<div id="gl-graphcanvas"></div><p class="small">Zeitachse mit tatsächlichen Tagen. '+(cardio?'Die Stufe ist nur auf vergleichbaren Laufbändern aussagekräftig.':'Maschinengewichte nur an derselben Maschine vergleichen.')+'</p>';
 box.querySelectorAll('[data-chart]').forEach(b=>b.onclick=()=>{metric=b.dataset.chart;graph()});const modeSelect=$('#gl-mode-filter');if(modeSelect)modeSelect.onchange=e=>{modeFilter=e.target.value;graph()};
 if(!cardio)$('#gl-e1help').onclick=()=>alert('e1RM = geschätztes Maximum für 1 Wiederholung nach Epley: Gewicht × (1 + Wdh./30). Beispiel: 60 kg × 10 = 80 kg Schätzwert. Keine tatsächlich gemessene Maximalleistung.');
 const data=points.filter(p=>(cardio||modeFilter==='all'||(p.unilateral?'single':'both')===modeFilter)&&(metric!=='e1rm'||p.e1rm>0));
 if(!data.length){$('#gl-graphcanvas').textContent='Noch keine Daten';return;}
 const W=600,H=270,L=58,T=20,R=17,B=46,from=data[0].date,to=data.at(-1).date;
 const max=Math.max(1,...data.map(p=>p[metric]))*1.1;
 const x=p=>from===to?W/2:L+(p.date-from)/(to-from)*(W-L-R);
 const y=p=>H-B-p[metric]/max*(H-T-B);
 let grid='',path='',dots='';
 for(let i=0;i<=4;i++){
  const v=max*i/4,yy=H-B-v/max*(H-T-B),label=metric==='level'?v.toFixed(1):Math.round(v);
  grid+='<path d="M'+L+' '+yy+' H'+(W-R)+'" stroke="#3e4651"/><text x="'+(L-8)+'" y="'+(yy+4)+'" fill="#b4bdc8" font-size="12" text-anchor="end">'+label+'</text>';
 }
 data.forEach((p,i)=>{path+=(i?' L':'M')+x(p)+' '+y(p);dots+='<circle cx="'+x(p)+'" cy="'+y(p)+'" r="5" fill="#f23852"><title>'+new Date(p.date).toLocaleDateString('de-CH')+': '+p[metric].toFixed(1)+'</title></circle>'});
 const ticks=[data[0],data.at(-1)].filter((p,i)=>i===0||p.date!==data[0].date).map(p=>'<text x="'+x(p)+'" y="'+(H-11)+'" text-anchor="middle" fill="#b4bdc8" font-size="12">'+new Date(p.date).toLocaleDateString('de-CH',{day:'2-digit',month:'2-digit'})+'</text>').join('');
 $('#gl-graphcanvas').innerHTML='<div class="gl-chart"><svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Verlauf der gewählten Übung">'+grid+'<path d="'+path+'" fill="none" stroke="#f23852" stroke-width="4" stroke-linejoin="round"/>'+dots+ticks+'</svg></div>';
}
function boot(){if(!G()?.ready)return;state();const panel=document.createElement('main');panel.className='screen';panel.id='gl-plans';panel.innerHTML='<div class="section-title"><h2>Trainingspläne</h2></div><div class="gl-actions"><button class="btn secondary smallbtn" id="gl-new">＋ Neuer Plan</button><button class="btn ghost smallbtn" id="gl-export">Export</button><button class="btn ghost smallbtn" id="gl-import">Import</button><input type="file" accept=".json,application/json" id="gl-planfile" hidden></div><div id="gl-plans-content"></div>';$('.app').insertBefore(panel,$('#settings'));const nav=$('#bottomnav'),button=document.createElement('button');button.className='navbtn';button.dataset.nav='gl-plans';button.innerHTML='<span class="ico">▤</span>Pläne';nav.insertBefore(button,nav.querySelector('[data-nav="settings"]'));nav.style.gridTemplateColumns='repeat(5,1fr)';button.onclick=open;const hero=document.createElement('button');hero.className='btn secondary full';hero.textContent='▤ Plan A / B / C auswählen';hero.style.marginTop='9px';$('#startBtn').after(hero);hero.onclick=open;$('#gl-new').onclick=async()=>{const name=prompt('Neuer Planname:');if(!name?.trim())return;const s=state(),p={id:uid(),name:name.trim(),items:[treadmillItem()]};s.plans.push(p);selected=p.id;await G().save();show()};$('#gl-export').onclick=()=>download('gymlog-plaene.json',JSON.stringify({plans:state().plans},null,2));$('#gl-import').onclick=()=>$('#gl-planfile').click();$('#gl-planfile').onchange=async e=>{const file=e.target.files?.[0];if(!file)return;try{const obj=JSON.parse(await file.text());if(!Array.isArray(obj.plans)||obj.plans.length>100)throw Error('Ungültiges Format');const s=state();for(const p of obj.plans)if(p?.name&&Array.isArray(p.items)&&p.items.length<=80)s.plans.push({id:uid(),name:String(p.name),items:p.items.map(a=>({name:catalog?.canonical(String(a.name||''))||String(a.name||''),unilateral:!!a.unilateral||/einarmig|einbeinig|einseitig/i.test(a.name),sets:isCardioName(a.name)?1:Math.max(1,Math.min(12,+a.sets||3)),reps:String(a.reps||'8–12'),hint:String(a.hint||''),...(isCardioName(a.name)?{level:Number.isFinite(+a.level)?+a.level:5.5,minutes:Number.isFinite(+a.minutes)?+a.minutes:10}:{})}))});for(const p of s.plans){if(Array.isArray(p.items)&&!p.items.some(a=>isTreadmill(a.name)))p.items.unshift(treadmillItem());}await G().save();show();alert('Trainingspläne importiert.')}catch(err){alert('Planimport fehlgeschlagen: '+err.message)}e.target.value=''};const graphBox=document.createElement('div');graphBox.id='gl-graph';$('#progress').querySelector('.chart-wrap').after(graphBox);$('#progress').querySelector('.chart-wrap').style.display='none';$('#progress .seg').style.display='none';$('#progressExercise').addEventListener('change',()=>setTimeout(graph,30));document.querySelector('[data-nav="progress"]').addEventListener('click',()=>setTimeout(graph,50));new MutationObserver(live).observe($('#workoutExercises'),{childList:true});live();show();}
document.addEventListener('gymlog-ready',boot,{once:true});if(G()?.ready)boot();
})();