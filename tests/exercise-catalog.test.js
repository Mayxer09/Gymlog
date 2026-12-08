// Run: node tests/exercise-catalog.test.js (no dependencies)
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const path=require('node:path'),root=path.resolve(__dirname,'..');
const read=name=>fs.readFileSync(path.join(root,name),'utf8');
const browser={};
vm.runInNewContext(read('gym-exercise-catalog.js'),{window:browser});
const cat=browser.GymExerciseCatalog;
assert.equal(cat.list.length,41);
assert.equal(cat.canonical('Rudern einarmig'),'Rudern');
assert.equal(cat.canonical('Beinstrecker einbeinig'),'Beinstrecker');
assert.notEqual(cat.svg('Rudern'),cat.svg('Beinpresse'));
assert.match(cat.svg('Hammercurls'),/<svg/);
const oldWorkout={id:'history',entries:[{exerciseId:'old-side',note:'Sitzhöhe 4',sets:[{w:66,reps:8,done:true}]}]};
const state={settings:{treadmillWarmupV1:true},exercises:[
{id:'old-main',name:'Rudern',type:'weight',repMin:8,repMax:12,unilateral:false},
{id:'old-side',name:'Rudern einarmig',type:'weight',repMin:8,repMax:12,unilateral:false}
],workouts:[oldWorkout],plans:[{id:'planB',name:'Plan B',items:[{name:'Rudern einarmig',sets:3,reps:'8–12',hint:'66 kg'}]}]};
let count=0;
browser.GymLogBridge={ready:false,getState:()=>state,uid:()=>String(++count),save:()=>{}};
const source=read('gym-enhancements.js').replace(
 "document.addEventListener('gymlog-ready',boot,{once:true});if(G()?.ready)boot();",
 'window.__test={state,ensure};'
);
vm.runInNewContext(source,{window:browser,document:{addEventListener(){}}});
browser.__test.state();
assert.equal(state.exercises.find(e=>e.id==='old-side').archivedAlias,true);
assert.equal(state.workouts[0].entries[0].sets[0].w,66);
assert.equal(state.workouts[0].entries[0].note,'Sitzhöhe 4');
assert.equal(state.plans[0].items[0].name,'Rudern');
assert.equal(state.plans[0].items[0].unilateral,true);
assert.equal(browser.__test.ensure('Rudern einarmig').id,'old-main');
const size=state.exercises.length;
browser.__test.state();
assert.equal(state.exercises.length,size);
const html=read('index.html'),main=html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
assert(main,'Inline script found');
new Function(main);
assert.match(main,/data-entry-note/);
assert.match(main,/data-side-mode/);
assert.doesNotMatch(main,/data-k="rir"/);
assert.match(html,/gym-exercise-catalog\.js/);
assert.match(read('sw.js'),/gym-exercise-catalog\.js/);
console.log('GymLog smoke tests passed. Historical exercises and notes preserved.');
