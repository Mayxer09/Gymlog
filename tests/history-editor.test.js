// Run: node tests/history-editor.test.js
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const read=file=>fs.readFileSync(path.join(__dirname,'..',file),'utf8');
const raw=read('gym-history-editor.js');
assert.match(raw,/const clone=x=>JSON\.parse\(JSON\.stringify\(x\)\)/);
const data={exercises:[
 {id:'row',name:'Rudern Maschine',type:'weight',unilateral:false,muscleGroup:'Rücken'},
 {id:'single',name:'Beinpresse',type:'weight',unilateral:true,muscleGroup:'Beine'},
 {id:'run',name:'Laufband',type:'cardio',unilateral:false,muscleGroup:'Cardio'},
 {id:'pull',name:'Klimmzüge',type:'bodyweight',unilateral:false,muscleGroup:'Rücken'}
],workouts:[],totalPRs:1};
const root={};
let seq=0,saved=0,redrawn=0;
root.GymLogBridge={getState:()=>data,uid:()=>String(++seq),save:async()=>{saved++},renderAll:()=>{redrawn++}};
const injected=raw.replace(
 'window.GymHistoryEditor={open};',
 'window.GymHistoryEditor={open,test:{check:value=>{draft=value;return validEntries()},clone,blank,toSetValues,rows,commit:async()=>{overlay={remove(){}};originalJSON=JSON.stringify(data.workouts[0]);return await saveDraft()},duration:minutesOriginal}};'
);
assert.notEqual(injected,raw);
const context={window:root,document:{addEventListener(){},querySelector(){return null}},confirm:()=>true,setTimeout:()=>{}};
vm.runInNewContext(injected,context);
const editor=root.GymHistoryEditor.test;
const w={id:'w1',start:'2026-12-08T18:30:00+01:00',end:'2026-12-08T21:35:00+01:00',note:'',entries:[
 {id:'row-entry',exerciseId:'row',unilateral:false,sets:[{id:'s1',w:66,reps:8,done:true,pr:true}]},
 {id:'single-entry',exerciseId:'single',unilateral:true,note:'Sitzstufe 4',sets:[{id:'s2',w:40,repsL:10,repsR:9,done:true,pr:false}]},
 {id:'cardio-entry',exerciseId:'run',sets:[{id:'s3',level:6.2,minutes:10,done:true,pr:false}]}
]};
data.workouts.push(editor.clone(w));
let draft=editor.clone(w);
assert.equal(editor.check(draft),'');
assert.equal(editor.duration(w),185);
assert.match(editor.rows(draft.entries[1]),/repsL/);
assert.match(editor.rows(draft.entries[2]),/Min\./);
const old=JSON.stringify(data.workouts[0]);
editor.toSetValues(draft.entries[0],draft.entries[0].sets[0],'w','61.3');
assert.equal(draft.entries[0].sets[0].pr,false);
assert.equal(JSON.stringify(data.workouts[0]),old,'Changing draft must not mutate saved workout');
assert.equal(editor.check(draft),'');
draft.entries[0].sets[0].reps='';
assert.match(editor.check(draft),/Wiederholungen/);
draft.entries[0].sets[0].reps=9;
draft.entries[2].sets[0].minutes=0;
assert.match(editor.check(draft),/Minuten/);
draft.entries[2].sets[0].minutes=12;
draft.durationMinutes=90;
assert.equal(editor.check(draft),'');
const stored=editor.clone(draft);
const cloned=editor.clone(w);
cloned.entries[0].sets[0].w=12;
assert.equal(w.entries[0].sets[0].w,66,'Clone must be detached');
const app=read('index.html');
assert.match(app,/data-history-edit/);
assert.match(app,/gym-history-editor\.js/);
assert.doesNotMatch(app,/data-edit-duration=/);
const main=app.match(/<script>\s*([\s\S]*?)<\/script>/)?.[1];assert(main);
new Function(main);new Function(raw);
assert.match(read('gym-theme-performance-red.css'),/gl-history-sheet/);
assert.match(read('sw.js'),/gym-history-editor\.js/);
console.log('History editor unit tests passed: draft isolation, bilateral/unilateral reps, cardio, corrections and app integration.');
