/* GymLog exercise image utility (no external service; locally stored in existing IndexedDB app state). */
(()=>{
'use strict';
const groups=['Alle','Brust','Rücken','Schultern','Bizeps','Trizeps','Beine','Bauch','Cardio','Sonstiges'];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const normal=s=>String(s||'').toLocaleLowerCase('de-CH').trim();
function exerciseFor(name){
 const state=window.GymLogBridge?.getState?.();
 return state?.exercises?.find(e=>normal(e.name)===normal(name)&&!e.archivedAlias)
  ||state?.exercises?.find(e=>normal(e.name)===normal(name))
  ||null;
}
function meta(name){
 const own=exerciseFor(name),standard=window.GymExerciseCatalog?.find(name);
 const isKnown=window.GymExerciseCatalog?.list?.some(x=>normal(x.name)===normal(name));
 return {
  group:own?.muscleGroup|| (isKnown?standard?.group:'Sonstiges')||'Sonstiges',
  primary:own?.primaryMuscles||(isKnown?standard?.primary:'Noch keine Muskeln hinterlegt')||'Noch keine Muskeln hinterlegt',
  secondary:own?.secondaryMuscles||(isKnown?standard?.secondary:'—')||'—',
  tip:own?.exerciseTip||(isKnown?standard?.tip:'Kontrolliert und schmerzfrei trainieren; Geräteeinstellungen notieren.')||'Kontrolliert trainieren.',
  alternative:standard?.alternative||''
 };
}
function validImage(source){
 if(typeof source!=='string')return false;
 if(/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(source))return source.length<1_400_000;
 try{const uri=new URL(source);return uri.protocol==='https:'&&uri.username===''&&uri.password==='';}catch{return false}
}
function storedImage(name){
 const exercise=exerciseFor(name),state=window.GymLogBridge?.getState?.();
 const candidate=exercise?.imageData||state?.exerciseImages?.[name]||'';
 return validImage(candidate)?candidate:'';
}
function picture(name){
 const src=storedImage(name);
 if(src)return '<img class="gl-user-exercise-photo" src="'+esc(src)+'" alt="'+esc(name)+' – eigenes Übungsbild" loading="lazy">';
 return window.GymExerciseCatalog?.svg(name)||'<div class="gl-image-empty">Noch kein Bild</div>';
}
async function compressFile(file){
 if(!file||!String(file.type).startsWith('image/'))throw Error('Bitte ein Foto oder Bild auswählen.');
 if(file.size>12*1024*1024)throw Error('Das Foto darf höchstens 12 MB gross sein.');
 let source,revokable='';
 try{
  if(typeof createImageBitmap==='function')source=await createImageBitmap(file);
  else{
   revokable=URL.createObjectURL(file);
   source=await new Promise((resolve,reject)=>{const img=new Image();img.onload=()=>resolve(img);img.onerror=()=>reject(Error('Das Bildformat wird nicht unterstützt.'));img.src=revokable});
  }
  const w=source.width||source.naturalWidth,h=source.height||source.naturalHeight;
  if(!w||!h)throw Error('Das Foto konnte nicht gelesen werden.');
  const scale=Math.min(1,900/Math.max(w,h));
  const canvas=document.createElement('canvas');
  canvas.width=Math.max(1,Math.round(w*scale));
  canvas.height=Math.max(1,Math.round(h*scale));
  canvas.getContext('2d').drawImage(source,0,0,canvas.width,canvas.height);
  const data=canvas.toDataURL('image/jpeg',0.73);
  if(!validImage(data))throw Error('Das Bild ist nach der Komprimierung zu gross.');
  return data;
 }finally{
  if(source?.close)source.close();
  if(revokable)URL.revokeObjectURL(revokable);
 }
}
window.GymExerciseMedia={groups,meta,picture,storedImage,validImage,compressFile,esc,exerciseFor};
})();