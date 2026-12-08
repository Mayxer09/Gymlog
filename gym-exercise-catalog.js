/* GymLog original, offline SVG exercise illustrations & muscle catalogue. No external images. */
(()=>{
'use strict';
const raw=[
['Laufband','Cardio','Beine, Herz-Kreislauf','Gesäss, Waden','Gehe aufrecht, ohne dich am Geländer festzuklammern.','walk','treadmill',''],
['Brustpresse','Brust','Grosser Brustmuskel','Trizeps, vordere Schulter','Sitz so einstellen, dass die Griffe etwa auf Brusthöhe stehen. Kontrolliert drücken.','seatpush','machine','Kurzhantel-Bankdrücken'],
['Kurzhantel-Bankdrücken','Brust','Grosser Brustmuskel','Trizeps, vordere Schulter','Schulterblätter stabil halten und beide Hanteln kontrolliert hochdrücken.','lying','dumbbell','Brustpresse'],
['Bankdrücken Langhantel','Brust','Grosser Brustmuskel','Trizeps, vordere Schulter','Mit sicherer Ablage oder einer Hilfsperson die Stange kontrolliert zur Brust und zurück bewegen.','benchbar','barbell','Brustpresse'],
['Schrägbankdrücken Kurzhanteln','Brust','Obere Brust','Trizeps, vordere Schulter','Bank leicht anstellen. Die Hanteln kontrolliert hochdrücken.','incline','dumbbell','Brustpresse'],
['Schrägbankdrücken Langhantel','Brust','Obere Brust','Trizeps, vordere Schulter','Schräg gestellte Bank, die Stange mit sicherer Ablage kontrolliert drücken.','inclinebar','barbell','Schrägbankdrücken Kurzhanteln'],
['Butterflymaschine','Brust','Grosser Brustmuskel','Vordere Schulter','Arme langsam vor der Brust zusammenführen.','seatpush','machine','Brustpresse'],
['Kabel-Flys','Brust','Grosser Brustmuskel','Vordere Schulter','Leicht gebeugte Arme vor dem Körper zusammenführen.','standpush','cable','Butterflymaschine'],
['Liegestütze','Brust','Grosser Brustmuskel','Trizeps, vordere Schulter','Körper stabil halten, kontrolliert zum Boden absenken.','pushup','body','Brustpresse'],
['Latzug','Rücken','Breiter Rückenmuskel (Latissimus)','Bizeps, oberer Rücken','Ellbogen Richtung Rippen ziehen, die Stange zur oberen Brust führen.','seatpull','cable','Rudern Maschine'],
['Rudern Maschine','Rücken','Latissimus, Rhomboiden','Bizeps, hintere Schulter','Brust stabil lassen und Ellbogen nach hinten führen. Einarmig oder beidseitig möglich.','seatpull','machine','Latzug'],
['Rudern am Kabel','Rücken','Mittlerer Rücken','Latissimus, Bizeps','Zuerst stabil sitzen, dann Griffe Richtung Bauch ziehen.','seatpull','cable','Rudern Maschine'],
['Rudern Kurzhantel','Rücken','Latissimus','Bizeps, hintere Schulter','Mit einer Hand abstützen, die Hantel zur Hüfte ziehen.','bendrow','dumbbell','Rudern Maschine'],
['Klimmzüge','Rücken','Latissimus','Bizeps, oberer Rücken','Langsam hängen lassen und kontrolliert hochziehen.','pullup','body','Latzug'],
['Reverse Butterfly','Schultern','Hintere Schulter','Rhomboiden, Trapezmuskel','Brust zum Polster, Arme kontrolliert nach hinten öffnen.','seatpull','machine','Face Pulls'],
['Seitenheben Kurzhanteln','Schultern','Seitliche Schulter','Oberer Trapezmuskel','Arme ohne Schwung bis etwa Schulterhöhe anheben.','lateral','dumbbell','Seitenhebmaschine'],
['Seitenhebmaschine','Schultern','Seitliche Schulter','Oberer Trapezmuskel','Arme seitlich heben, Schultern unten lassen.','lateral','machine','Seitenheben Kurzhanteln'],
['Schulterpresse Maschine','Schultern','Vordere und seitliche Schulter','Trizeps','Sitz einstellen, Griffe nach oben drücken ohne ins Hohlkreuz zu gehen.','overhead','machine','Schulterdrücken Kurzhanteln'],
['Schulterdrücken Kurzhanteln','Schultern','Vordere und seitliche Schulter','Trizeps','Kurzhanteln kontrolliert über den Kopf drücken.','overhead','dumbbell','Schulterpresse Maschine'],
['Face Pulls','Schultern','Hintere Schulter','Oberer Rücken','Seil zur Stirn ziehen, Ellbogen hoch und aussen.','standpull','cable','Reverse Butterfly'],
['Kabelzug Bizeps','Bizeps','Bizeps brachii','Brachialis','Ellbogen nahe am Körper, ohne Schwung curlen.','curl','cable','Hammercurls'],
['Bizepscurls Kurzhanteln','Bizeps','Bizeps brachii','Brachialis','Hanteln abwechselnd oder zusammen kontrolliert heben.','curl','dumbbell','Kabelzug Bizeps'],
['Hammercurls','Bizeps','Brachialis, Brachioradialis','Bizeps','Daumen zeigen nach oben; nicht mit dem Rücken schwingen.','curl','dumbbell','Kabelzug Bizeps'],
['Preacher Curl Maschine','Bizeps','Bizeps brachii','Brachialis','Oberarme am Polster halten; langsam absenken.','curl','machine','Kabelzug Bizeps'],
['Kabelzug Trizeps','Trizeps','Trizeps brachii','Unterarmstrecker','Ellbogen am Körper halten, Unterarme nach unten strecken.','pushdown','cable','Trizepsmaschine'],
['Trizepsmaschine','Trizeps','Trizeps brachii','Unterarmstrecker','Sitz und Polster einstellen; Ellenbogen ruhig halten.','pushdown','machine','Kabelzug Trizeps'],
['Überkopf-Trizepsstrecken','Trizeps','Langer Trizepskopf','Übriger Trizeps','Hantel hinter den Kopf absenken, Ellbogen möglichst ruhig halten.','overhead','dumbbell','Kabelzug Trizeps'],
['Skull Crushers','Trizeps','Trizeps brachii','Unterarmstrecker','Auf Bank liegend Ellenbogen beugen; Hanteln langsam neben den Kopf senken.','lying','dumbbell','Kabelzug Trizeps'],
['Trizeps Kickbacks','Trizeps','Trizeps brachii','Hintere Schulter','Oberarm stabil und den Ellbogen langsam strecken.','bendrow','dumbbell','Kabelzug Trizeps'],
['Beinpresse','Beine','Quadrizeps, Gesässmuskel','Hintere Oberschenkel','Knie folgen den Zehenspitzen. Becken am Sitz lassen.','legpress','machine','Beinstrecker'],
['Beinstrecker','Beine','Quadrizeps','—','Sitz einstellen, Knie kontrolliert strecken. Auch einseitig möglich.','legextension','machine','Beinpresse'],
['Beinbeuger','Beine','Hintere Oberschenkel','Waden','Beine langsam anwinkeln, kontrolliert zurückführen. Auch einseitig möglich.','legcurl','machine','Beinpresse'],
['Wadenheben Maschine','Beine','Wadenmuskel (Gastrocnemius)','Schollenmuskel','Fersen kontrolliert hoch und runter, nicht federn.','calf','machine','Beinpresse'],
['Abduktorenmaschine','Beine','Mittlerer Gesässmuskel','Kleiner Gesässmuskel','Beine kontrolliert nach aussen öffnen.','seated','machine','Beinpresse'],
['Adduktorenmaschine','Beine','Adduktoren (Innenschenkel)','—','Beine kontrolliert zusammenführen.','seated','machine','Beinpresse'],
['Glute Drive Maschine','Beine','Grosser Gesässmuskel','Hintere Oberschenkel','Becken kontrolliert strecken, Rücken neutral lassen.','legpress','machine','Beinpresse'],
['Hackenschmidt-Maschine','Beine','Quadrizeps','Gesässmuskel','Rücken am Polster, Knie folgen den Zehen.','legpress','machine','Beinpresse'],
['Bauchmuskelmaschine','Bauch','Gerader Bauchmuskel','Schräge Bauchmuskeln','Rippen kontrolliert Richtung Becken einrollen.','crunch','machine','Reverse Crunch'],
['Reverse Crunch','Bauch','Gerader Bauchmuskel','Hüftbeuger','Becken leicht anheben, ohne Schwung in den Beinen.','lying','body','Bauchmuskelmaschine'],
['Cable Crunch','Bauch','Gerader Bauchmuskel','Schräge Bauchmuskeln','Am Seil kniend die Rippen Richtung Becken bewegen.','crunch','cable','Bauchmuskelmaschine'],
['Plank','Bauch','Rumpfmuskulatur','Gesäss, Schulter','Bauch anspannen, Körper stabil halten, ruhig atmen.','pushup','body','Bauchmuskelmaschine'],
['Rückenstrecker','Rücken','Rückenstrecker','Gesäss, hintere Oberschenkel','Langsam aufrichten und nicht überstrecken.','bendrow','machine','Rudern Maschine'],
["Schrägbrustpresse Maschine","Brust","Obere Brust","Trizeps, vordere Schulter","Sitz passend einstellen und Griffe kontrolliert nach vorne drücken.","seatpush","machine","Schrägbankdrücken Kurzhanteln"],
["Brust-Dips Maschine","Brust","Unterer Brustmuskel","Trizeps","Griffe kontrolliert nach unten drücken, Schulter stabil.","dip","machine","Brustpresse"],
["Brustpresse am Kabel","Brust","Grosser Brustmuskel","Trizeps","Griffe auf Brusthöhe nach vorne drücken.","standpush","cable","Brustpresse"],
["Negativ-Bankdrücken Kurzhanteln","Brust","Unterer Brustmuskel","Trizeps","Nur an einer geeigneten Bank kontrolliert drücken.","lying","dumbbell","Brustpresse"],
["Latzug neutraler Griff","Rücken","Latissimus","Bizeps","Griff Richtung obere Brust ziehen.","pulldown","cable","Latzug"],
["Latzug Maschine","Rücken","Latissimus","Bizeps","Bewegung langsam und ohne Schwung.","pulldown","machine","Latzug"],
["Brustgestütztes Rudern","Rücken","Latissimus, Rhomboiden","Bizeps","Brust am Polster, Ellbogen zurückführen.","seatpull","machine","Rudern Maschine"],
["Pullover Maschine","Rücken","Latissimus","Trizeps langer Kopf","Arme kontrolliert nach unten führen.","pullover","machine","Latzug"],
["Shrugs Kurzhanteln","Schultern","Oberer Trapezmuskel","Schulterblattheber","Schultern kontrolliert hochziehen, nicht kreisen.","stand","dumbbell","Reverse Butterfly"],
["Kabel-Seitheben","Schultern","Seitliche Schulter","Trapezmuskel","Arm ohne Schwung bis Schulterhöhe anheben.","lateral","cable","Seitenheben Kurzhanteln"],
["Frontheben Kurzhanteln","Schultern","Vordere Schulter","Obere Brust","Hanteln ohne Schwung vor dem Körper anheben.","frontraise","dumbbell","Schulterpresse Maschine"],
["Reverse Flys am Kabel","Schultern","Hintere Schulter","Rhomboiden","Kabelzüge überkreuz greifen und Arme öffnen.","seatpull","cable","Reverse Butterfly"],
["Schrägbank-Curls","Bizeps","Bizeps brachii","Brachialis","Arme an der Bank ruhig halten, kontrolliert beugen.","curl","dumbbell","Hammercurls"],
["Konzentrationscurls","Bizeps","Bizeps brachii","Brachialis","Ellbogen am Oberschenkel abstützen.","curl","dumbbell","Bizepscurls Kurzhanteln"],
["Scott-Curls SZ-Stange","Bizeps","Bizeps brachii","Brachialis","Oberarme am Scottpolster lassen.","curl","barbell","Kabelzug Bizeps"],
["Bizepsmaschine","Bizeps","Bizeps brachii","Brachialis","Sitz und Oberarmpolster einstellen.","curl","machine","Kabelzug Bizeps"],
["Trizepsstrecken Kabel über Kopf","Trizeps","Langer Trizepskopf","Übriger Trizeps","Mit ruhigen Oberarmen die Ellbogen strecken.","overhead","cable","Überkopf-Trizepsstrecken"],
["Dips unterstützt","Trizeps","Trizeps brachii","Brust, vordere Schulter","Stützgewicht und Schulterposition einstellen.","dip","machine","Trizepsmaschine"],
["Enges Bankdrücken","Trizeps","Trizeps brachii","Brust","Handgelenke gerade und Ellbogen kontrolliert führen.","lying","barbell","Kabelzug Trizeps"],
["Liegender Beinbeuger","Beine","Hintere Oberschenkel","Waden","Becken am Polster halten, Unterschenkel anwinkeln.","legcurl","machine","Beinbeuger"],
["Beinpresse horizontal","Beine","Quadrizeps, Gesäss","Hintere Oberschenkel","Knie und Zehen in die gleiche Richtung führen.","legpress","machine","Beinpresse"],
["Pendulum Squat Maschine","Beine","Quadrizeps","Gesäss","Nur so tief wie angenehm bewegen.","squat","machine","Beinpresse"],
["Smith-Machine Kniebeuge","Beine","Quadrizeps","Gesäss","Knie folgen den Zehen, kontrolliert beugen.","squat","machine","Beinpresse"],
["Wadenheben sitzend","Beine","Schollenmuskel","Wadenmuskel","Fersen ruhig heben und senken.","calf","machine","Wadenheben Maschine"],
["Wadenheben stehend","Beine","Wadenmuskel","Schollenmuskel","Fersen ohne Federn heben und senken.","calf","machine","Wadenheben Maschine"],
["Glute Kickback Maschine","Beine","Grosser Gesässmuskel","Hintere Oberschenkel","Bein nach hinten führen, Becken ruhig lassen.","kickback","machine","Glute Drive Maschine"],
["Rotary Torso","Bauch","Schräge Bauchmuskeln","Gerader Bauchmuskel","Sitz einstellen, Rumpf kontrolliert und ohne Schwung drehen.","rotation","machine","Woodchopper Kabel"],
["Hängendes Knieheben","Bauch","Gerader Bauchmuskel","Hüftbeuger","Knie kontrolliert hochziehen, nicht schwingen.","kneeup","body","Reverse Crunch"],
["Woodchopper Kabel","Bauch","Schräge Bauchmuskeln","Rumpfstabilisatoren","Kabel langsam diagonal ziehen.","woodchop","cable","Cable Crunch"],
["Ab Wheel","Bauch","Rumpfmuskulatur","Schultern","Nur so weit ausrollen, wie Rücken stabil bleibt.","pushup","body","Plank"],
["Crosstrainer","Cardio","Beine, Herz-Kreislauf","Arme","Gleichmässig bewegen und ruhig atmen.","stepper","machine","Laufband"],
["Ergometer","Cardio","Beine, Herz-Kreislauf","Gesäss","Sitz so einstellen, dass das Knie unten leicht gebeugt ist.","bike","machine","Laufband"],
["Stepper","Cardio","Beine, Herz-Kreislauf","Gesäss, Waden","Gleichmässig treten ohne Abstützen.","stepper","machine","Laufband"]
];
const escape=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const normalize=n=>String(n||'').toLowerCase().replace(/[^a-z0-9äöüß]/g,'');
const aliases={
 "rudern":"Rudern Maschine",
 "rudern einarmig":"Rudern Maschine",
 "rudern einarmig maschine":"Rudern Maschine",
 "rudern an maschine":"Rudern Maschine",
 "rudern (einarmig)":"Rudern Maschine",
 "rudern (einseitig)":"Rudern Maschine",
 "rudern (maschine)":"Rudern Maschine",
 "rudern maschine einarmig":"Rudern Maschine",
 "butterfly":"Butterflymaschine",
 "butterfly (gestreckte arme)":"Butterflymaschine",
 "butterfly maschine":"Butterflymaschine",
 "butterfly (maschine)":"Butterflymaschine",
 "bizepscurls maschine":"Bizepsmaschine",
 "bizeps maschine":"Bizepsmaschine",
 "seitliche bauchmaschine":"Rotary Torso",
 "rotary torso maschine":"Rotary Torso",
 "schrägbankdrücken hanteln":"Schrägbankdrücken Kurzhanteln",
 "schrägbankdrücken kh":"Schrägbankdrücken Kurzhanteln",
 "schrägbankdrücken kurzhantel":"Schrägbankdrücken Kurzhanteln",
 "schrägbankdrücken mit kurzhanteln":"Schrägbankdrücken Kurzhanteln",
 "schraegbankdruecken hanteln":"Schrägbankdrücken Kurzhanteln",
 "bankdrücken kurzhanteln":"Kurzhantel-Bankdrücken",
 "bankdrücken lh":"Bankdrücken Langhantel",
 "bankdrücken mit langhantel":"Bankdrücken Langhantel",
 "laufband (stufe/minuten)":"Laufband",
 "laufband (stufe / minuten)":"Laufband",
 "laufband training":"Laufband",
 "laufband (cardio)":"Laufband",
 "seitenhebmaschine (einseitig)":"Seitenhebmaschine",
 "beinpresse einbeinig":"Beinpresse",
 "beinpresse (einseitig)":"Beinpresse",
 "beinstrecker einbeinig":"Beinstrecker",
 "beinstrecker (einseitig)":"Beinstrecker",
 "beinbeuger einbeinig":"Beinbeuger",
 "beinbeuger (einseitig)":"Beinbeuger",
 "wadenheben einseitig":"Wadenheben Maschine",
 "bizeps kabelzug":"Kabelzug Bizeps",
 "bizeps kabelzug curls":"Kabelzug Bizeps",
 "trizeps kabelzug":"Kabelzug Trizeps",
 "oberkopf trizepshanteln":"Überkopf-Trizepsstrecken",
 "oberkopf trizeps hanteln":"Überkopf-Trizepsstrecken",
 "schrägbankdrücken hanteln beidseitig":"Schrägbankdrücken Kurzhanteln"
};
const aliasMap=Object.fromEntries(Object.entries(aliases).map(([k,v])=>[normalize(k),v]));
function canonical(name){return aliasMap[normalize(name)]||String(name||'')}
const list=raw.map(([name,group,primary,secondary,tip,pose,equip,alternative])=>({name,group,primary,secondary,tip,pose,equip,alternative}));
const catalog=new Map(list.map(x=>[normalize(x.name),x]));
function find(name){const key=normalize(canonical(name));return catalog.get(key)||{name:String(name),group:'Individuell',primary:'Selbst definieren',secondary:'—',tip:'Kontrolliert trainieren und Einstellungen notieren.',pose:'stand',equip:'body',alternative:''}}
function svg(name){
 const e=find(name),group=e.group,pose=e.pose;
 const color='#ff536b',base='#dce1e7',equipment='#808995',line='#f6edf1';
 const sitting=['rotation','seated','seatpull','seatpush','legpress','legextension','legcurl','crunch','pulldown','pullover','bike','dip'].includes(pose);
 const lying=['lying','incline','pushup','benchbar','inclinebar'].includes(pose);
 const bend=pose==='bendrow';
 const head=sitting?'<circle cx="77" cy="44" r="11"/>':lying?'<circle cx="44" cy="80" r="10"/>':bend?'<circle cx="66" cy="45" r="10"/>':'<circle cx="76" cy="35" r="11"/>';
 let body='';
 if(sitting){
  body=pose==='rotation'?'<path d="M77 58L105 83L122 104L145 120M105 83L81 121M88 66L111 58L139 71M85 66L119 74L144 58"/>':pose==='legpress'?'<path d="M56 52L89 92L130 91L161 72M89 92L101 122M58 65L79 83L112 75"/>':pose==='legextension'?'<path d="M75 58L88 97L135 95L164 91M88 97L114 123M81 71L111 82L133 73"/>':pose==='legcurl'?'<path d="M75 58L90 100L125 103L132 75M90 100L109 121M80 67L105 83L127 68"/>':pose==='pulldown'?'<path d="M76 56L88 100L122 103L143 121M88 100L108 119M78 66L62 38L64 20M82 65L101 38L98 20"/>':pose==='seatpull'?'<path d="M75 58L88 100L123 101L142 119M88 100L111 119M77 69L109 77L134 60M81 69L117 91L141 85"/>':'<path d="M75 58L90 101L122 102L143 119M90 101L112 119M82 70L101 83L133 70M82 70L108 67L134 59"/>';
 }else if(lying){
  body=pose==='pushup'?'<path d="M52 83L104 77L152 96M90 78L111 116M63 82L63 115"/>':
  '<path d="M56 83L107 80L155 85M85 82L88 115M109 82L140 110M84 82L79 47L83 28"/>';
 }else if(bend){
  body='<path d="M76 56L111 88L134 110M110 88L86 124M88 64L112 75L148 65M89 64L107 103"/>';
 }else{
  const arms=pose==='lateral'?'<path d="M77 53L45 63L24 56M77 53L108 63L131 55"/>':
   pose==='overhead'?'<path d="M76 54L60 30L56 9M76 54L94 30L99 9"/>':
   pose==='curl'?'<path d="M76 54L54 81L65 59M76 54L99 81L89 59"/>':
   pose==='pushdown'?'<path d="M76 55L65 80L65 107M76 55L88 81L89 105"/>':
   '<path d="M76 53L51 83L38 102M76 53L99 82L113 105"/>';
  body='<path d="M76 48L77 91L54 131M77 91L102 131"/>'+arms;
 }
 const equip=e.equip==='machine'?'<path d="M151 22V120M162 22V120M151 22H162M143 120H172M148 52H167M148 70H167" />':
  e.equip==='cable'?'<path d="M157 22V122M145 22H169M145 122H169M157 31L117 64" />':
  e.equip==='treadmill'?'<path d="M96 129H169L186 120H120M142 95V55H169" />':
  e.equip==='dumbbell'?'<path d="M15 105h22m-18-9v18m14-18v18m85-40h24m-22-9v18m18-18v18" />':e.equip==='barbell'?'<path d="M24 45H174M33 36V54M42 36V54M158 36V54M166 36V54"/>':'';
 const bench=sitting?'<path d="M64 106H116M65 107V122M113 107V122"/>':lying&&pose!=='pushup'?'<path d="M28 96H165M48 96V118M140 96V118"/>':'';
 const focus=group==='Rücken'?'<path d="M78 61L91 93L79 91Z"/>':
   group==='Brust'?'<path d="M75 61L83 76L95 68L81 59Z"/>':
   group==='Schultern'?'<circle cx="75" cy="57" r="9"/>':
   group==='Bizeps'?'<path d="M52 71L60 80L67 67L59 60Z"/>':
   group==='Trizeps'?'<path d="M82 61L94 72L101 83L91 78Z"/>':
   group==='Beine'?'<path d="M82 101L112 102L132 120L121 124L105 111L89 119Z"/>':
   group==='Bauch'?'<path d="M78 69L88 83L80 95L72 86Z"/>':'';
 const motion=pose==='rotation'?'<path d="M103 32 Q133 31 142 48M135 41l7 7-2-9"/>':pose==='seatpull'?'<path d="M136 56l-17 0m6-5-6 5 6 5"/>':
  pose==='lateral'?'<path d="M33 36l-13-7m0 0 11 0m-11 0 5 11"/>':
  pose==='legpress'?'<path d="M164 87l14-15m-6 0h6v7"/>':
  pose==='overhead'?'<path d="M112 22v-14m-5 6 5-6 5 6"/>':
  '<path d="M157 134h13m-5-5 5 5-5 5"/>';
 return '<svg viewBox="0 0 200 146" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="'+escape(e.name)+' – schematische Übung">'
 +'<rect width="200" height="146" rx="15" fill="#15191f"/><rect x="7" y="7" width="186" height="132" rx="11" fill="#262c34" opacity=".8"/>'
 +'<g fill="none" stroke="'+equipment+'" stroke-linecap="round" stroke-width="4">'+equip+bench+'</g>'
 +'<g fill="none" stroke="'+base+'" stroke-linecap="round" stroke-linejoin="round" stroke-width="8">'+head+body+'</g>'
 +'<g fill="'+color+'" opacity=".92">'+focus+'</g>'
 +'<g fill="none" stroke="'+line+'" stroke-width="2.5" stroke-linecap="round">'+motion+'</g>'
 +'<text x="12" y="20" font-size="10" font-family="system-ui" font-weight="700" fill="#ffb0bd">'+escape(e.group)+'</text></svg>';
}
window.GymExerciseCatalog={list,find,canonical,svg,normalize};
})();