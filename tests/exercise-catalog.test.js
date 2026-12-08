// Run: node tests/exercise-catalog.test.js (no dependencies)
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm'),path=require('node:path');
const read=name=>fs.readFileSync(path.join(__dirname,'..',name),'utf8');
const browser={};
vm.runInNewContext(read('gym-exercise-catalog.js'),{window:browser});
const cat=browser.GymExerciseCatalog;
assert.equal(cat.list.length,75);
assert.equal(new Set(cat.list.map(e=>cat.normalize(e.name))).size,cat.list.length);
for(const name of ['Rudern Maschine','Butterflymaschine','Bizepsmaschine','Rotary Torso','Bankdrücken Langhantel','Schrägbankdrücken Kurzhanteln','Schrägbankdrücken Langhantel','Laufband']){
 assert(cat.list.some(e=>e.name===name),'Missing '+name);
 assert.match(cat.svg(name),/<svg/);
 assert.match(cat.svg(name),/#[a-fA-F0-9]{6}/);
}
for(const [alias,correct] of [
 ['Rudern','Rudern Maschine'],['Rudern einarmig','Rudern Maschine'],
 ['Butterfly','Butterflymaschine'],['Butterfly (gestreckte Arme)','Butterflymaschine'],
 ['Bizepscurls Maschine','Bizepsmaschine'],['Seitliche Bauchmaschine','Rotary Torso'],
 ['Schrägbankdrücken Hanteln','Schrägbankdrücken Kurzhanteln'],
 ['Laufband (Stufe/Minuten)','Laufband'],
 ['Beinpresse einbeinig','Beinpresse']
])assert.equal(cat.canonical(alias),correct);
assert.notEqual(cat.svg('Beinpresse'),cat.svg('Beinbeuger'));
assert.notEqual(cat.svg('Bankdrücken Langhantel'),cat.svg('Kurzhantel-Bankdrücken'));
const history={id:'history',start:'2026-12-08',entries:[
 {id:'s1',exerciseId:'r1',note:'Sitzstufe 4',sets:[{w:66,reps:8,done:true}]},
 {id:'s2',exerciseId:'l1',sets:[{level:6.2,minutes:10,done:true}]}
]};
const oldState={settings:{treadmillWarmupV1:true,exerciseLibraryV2:true,exerciseLibraryV3:true},
 exercises:[
 {id:'r0',name:'Rudern',type:'weight',unilateral:false,repMin:8,repMax:12},
 {id:'r1',name:'Rudern einarmig',type:'weight',unilateral:true,repMin:8,repMax:12},
 {id:'l0',name:'Laufband',type:'weight',unilateral:false,repMin:8,repMax:12},
 {id:'l1',name:'Laufband (Stufe/Minuten)',type:'cardio',unilateral:false},
 {id:'b0',name:'Butterfly',type:'weight'},
 {id:'b1',name:'Butterfly (gestreckte Arme)',type:'weight'},
 {id:'i0',name:'Schrägbankdrücken Hanteln',type:'weight'}],
 workouts:[history],
 plans:[
  {id:'a',name:'Plan A – Brust & Arme',items:[{name:'Laufband'},{name:'Laufband (Stufe/Minuten)'},{name:'Butterfly'},{name:'Schrägbankdrücken Hanteln'}]},
  {id:'b',name:'Plan B – Rücken & Arme',items:[{name:'Rudern einarmig',unilateral:true}]},
  {id:'c',name:'Plan C – Oberkörper & Bauch',items:[]}]
};
let serial=0,saves=0;
browser.GymLogBridge={getState:()=>oldState,uid:()=>String(++serial),save:()=>saves++,ready:false};
const enhanced=read('gym-enhancements.js').replace(
 "document.addEventListener('gymlog-ready',boot,{once:true});if(G()?.ready)boot();",
 "window.testApi={state,ensure};");
assert.notEqual(enhanced,read('gym-enhancements.js'));
vm.runInNewContext(enhanced,{window:browser,document:{addEventListener(){}}});
vm.runInNewContext(read('gym-exercise-media.js'),{window:browser,URL});
browser.testApi.state();
assert.equal(oldState.settings.exerciseLibraryV4,true);
assert.equal(oldState.workouts[0].entries[0].sets[0].w,66);
assert.equal(oldState.workouts[0].entries[0].note,'Sitzstufe 4');
assert.equal(oldState.workouts[0].entries[1].sets[0].minutes,10);
assert.equal(oldState.exercises.filter(e=>!e.archivedAlias&&e.name==='Laufband').length,1);
assert.equal(oldState.exercises.find(e=>!e.archivedAlias&&e.name==='Laufband').type,'cardio');
for(const name of ['Rudern Maschine','Butterflymaschine','Bizepsmaschine','Schrägbankdrücken Kurzhanteln']){
 assert.equal(oldState.exercises.filter(e=>!e.archivedAlias&&e.name===name).length,1,name);
}
assert.equal(oldState.exercises.find(e=>e.id==='r1').name,'Rudern Maschine');
assert.equal(browser.testApi.ensure('Rudern einarmig').id,'r1');
for(const p of oldState.plans){
 assert.equal(p.items[0].name,'Laufband');
 assert.equal(p.items.filter(i=>i.name==='Laufband').length,1);
 assert.equal(new Set(p.items.map(i=>i.name)).size,p.items.length);
}
for(const name of ['Kurzhantel-Bankdrücken','Latzug','Beinpresse','Beinbeuger','Seitenheben Kurzhanteln','Kabelzug Bizeps','Kabelzug Trizeps','Bauchmuskelmaschine'])
 assert(oldState.plans[0].items.some(i=>i.name===name),'Plan A missing '+name);
assert.equal(oldState.plans[1].items.find(i=>i.name==='Rudern Maschine').unilateral,true);
assert(oldState.plans[1].items.some(i=>i.name==='Schrägbankdrücken Kurzhanteln'));
assert(oldState.plans[2].items.some(i=>i.name==='Seitenhebmaschine'));
const count=oldState.exercises.length;
browser.testApi.state();
assert.equal(oldState.exercises.length,count);
assert.equal(browser.testApi.ensure('Laufband (Stufe/Minuten)').name,'Laufband');
const own={id:'own',name:'Mein Trizepsgerät',type:'weight',muscleGroup:'Trizeps',imageData:'data:image/jpeg;base64,AAAA'};
oldState.exercises.push(own);
assert.equal(browser.GymExerciseMedia.meta(own.name).group,'Trizeps');
assert(browser.GymExerciseMedia.picture(own.name).includes('<img'));
assert.equal(JSON.parse(JSON.stringify(oldState)).exercises.at(-1).imageData,own.imageData);
const html=read('index.html'),main=html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
assert(main);
new Function(main);
assert.match(main,/exercisePickerTabs/);
assert.match(main,/manageExerciseTabs/);
assert.match(enhanced,/gl-guide-tabs/);
assert.match(main,/exerciseImageFile/);
assert.match(main,/data-side-mode/);
assert.doesNotMatch(main,/data-k="rir"/);
assert.match(read('sw.js'),/gymlog-performance-red-v10/);
console.log('GymLog catalogue tests passed: 75 consistent SVG exercises, aliases consolidated, original A/B/C plans complete, historical records preserved.');
