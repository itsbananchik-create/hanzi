'use strict';
const training=(()=>{
 const keys=new Map(),key=w=>w.id+(w.alternate?'~'+w.pinyinNumbered:'');
 for(const w of searchableEntries)keys.set(key(w),w);
 const skills={grammar:'Грамматика',match:'Пары',ru:'Значение',zh:'Воспроизведение',py:'Пиньинь',tone:'Тоны',ear:'Аудирование',ink:'Написание'};
 const modes={card:'Карточки',choice:'Выбор перевода',input:'Ввод перевода',py:'Пиньинь',tone:'Тоны',ear:'На слух',ink:'Написание',mix:'Смешанная'};
 const directions={ru:'Китайский → русский',zh:'Русский → китайский',py:'Китайский → пиньинь',hear:'Аудио → значение',spell:'Аудио → написание',mix:'Чередовать'};
 const ears={hear:'Выбрать перевод',spell:'Выбрать слово',py:'Ввести пиньинь',tone:'Определить тоны',say:'Повторить вслух'};
 const ink={guide:'Изучение',trace:'По образцу',memory:'По памяти'};
 const opts={mode:'card',count:'10',order:'shuffle',dir:'ru',back:'ru',tones:'all',strict:true,listen:'hear',draw:'trace',fresh:true,known:true,limit:'5',mix:['choice','py','tone','ear','ink']};
 const fsrs=FSRS.fsrs({enable_fuzz:false}),storage='hanzi-study',uid=()=>crypto.randomUUID();
 const init=()=>({v:2,opt:{...opts},cards:{},log:[],reader:[],mask:[],days:{},clear:0,run:null,selected:[]});
 let db=init(),raw=null,warning='',locked=false;
 const date=t=>new Date(t).toLocaleDateString('sv-SE');
 const grades=['','Не помню','Сложно','Хорошо','Легко'];
 const next=(k,g,t=Date.now())=>fsrs.next(db.cards[k]?.card||FSRS.createEmptyCard(new Date(t)),new Date(t),g).card;
 const due=k=>+new Date(db.cards[k]?.card?.due||0);
 function queue(now=Date.now()){
   const ids=Object.keys(db.cards).filter(k=>db.cards[k].on);
   const ready=ids.filter(k=>due(k)&&due(k)<=now).sort((a,b)=>due(a)-due(b)),fresh=ids.filter(k=>!due(k));
   return {ids,ready,fresh,list:[...ready,...fresh.slice(0,+db.opt.limit)]};
 }
 const valid=q=>q&&keys.has(q.k)&&(Object.hasOwn(modes,q.mode)||['order','gap','dictation','fix','pyPick','pyMissing','pyFix','pairs'].includes(q.mode))&&Object.hasOwn(skills,q.skill)&&typeof q.dir==='string';
 function decode(s){
   const o=JSON.parse(s);
   if(o?.v===1){o.v=2;o.mask??=[];o.selected??=[];o.days??={};o.clear??=0}
   const ids=a=>Array.isArray(a)&&a.every(k=>keys.has(k)),isObj=x=>x&&typeof x==='object'&&!Array.isArray(x);
   if(o?.v!==2||!ids(o.reader)||!ids(o.selected)||!isObj(o.cards)||!isObj(o.days)||!Array.isArray(o.mask)||!isObj(o.opt)||!Array.isArray(o.log)||!Number.isFinite(o.clear))throw Error();
   for(const [k,c] of Object.entries(o.cards)){
     if(!keys.has(k)||typeof c.on!=='boolean'||c.card&&(!Number.isFinite(Date.parse(c.card.due))||!Number.isFinite(Date.parse(c.card.last_review))||![0,1,2,3].includes(c.card.state)||!['stability','difficulty','reps','lapses','scheduled_days','learning_steps'].every(f=>Number.isFinite(c.card[f]))))throw Error();
   }
   if(Object.values(o.days).some(x=>!Number.isInteger(x)||x<0)||o.mask.some(x=>!['cn','ru','py','example','extra'].includes(x)))throw Error();
   if(o.log.some(e=>!valid(e)||!grades[e.g]||!Number.isFinite(e.t)||typeof e.id!=='string')||new Set(o.log.map(e=>e.id)).size!==o.log.length)throw Error();
   const r=o.run;
   if(r&&(!Array.isArray(r.tasks)||!r.tasks[r.i]||!Number.isInteger(r.i)||r.tasks.some(q=>!valid(q)||!Array.isArray(q.hints)||!ids(q.options)||typeof q.answer!=='string'||q.g&&!grades[q.g]||q.pen&&(!Array.isArray(q.pen.lines)||!Number.isInteger(q.pen.idx)))))throw Error();
   if(r&&(typeof r.id!=='string'||new Set(r.tasks.map(q=>q.id)).size!==r.tasks.length||r.tasks.some(q=>typeof q.id!=='string'||q.options.length&&(!q.options.includes(q.k)||q.answer&&!q.options.includes(q.answer))||q.pen&&(q.pen.idx<0||q.pen.idx>=[...keys.get(q.k).hanzi].length||q.pen.lines.length>64)||q.hints.some(h=>typeof h!=='string'))))throw Error();
   if(o.completed!=null&&(!isObj(o.completed)||Object.entries(o.completed).some(([k,t])=>!/^\d+$/.test(k)||!Number.isFinite(t))))throw Error();
   if(r?.lesson!=null&&(!Number.isInteger(r.lesson)||!syllabus[r.lesson-1]))throw Error();
   for(const q of [...o.log,...(r?.tasks||[])]){
     if(q.mode==='pairs'&&(!ids(q.group)||new Set(q.group).size!==4||q.group.length!==4||!q.group.includes(q.k)))throw Error();
     if(['order','gap','fix','dictation'].includes(q.mode)&&!grammarStudy.map.has(q.rule))throw Error()
   }
   for(const q of r?.tasks||[]){
     if(q.mode==='pairs'&&(!ids(q.right)||q.right.length!==4||new Set(q.right).size!==4||q.right.some(k=>!q.group.includes(k))||q.matched&&!ids(q.matched)))throw Error();
     if(q.mode==='pyPick'&&(!ids(q.bank)||!q.bank.includes(q.k)||q.answer&&!q.bank.includes(q.answer)))throw Error();
     if(q.slots&&(!Array.isArray(q.slots)||q.slots.some(i=>!Number.isInteger(i)||i< -1||i>=q.bank.length)))throw Error();
     if(q.rule&&(!Array.isArray(q.bank)||q.bank.some(x=>typeof x!=='string')||q.picked&&(!Array.isArray(q.picked)||q.picked.some(i=>!Number.isInteger(i)||!q.bank[i]))))throw Error()
   }
   const limits={mode:modes,dir:directions,back:{zh:1,ru:1},listen:ears,draw:ink,order:{shuffle:1,normal:1},tones:{all:1,one:1},count:{5:1,10:1,20:1,30:1,0:1},limit:{0:1,5:1,10:1,20:1,30:1,9999:1}};
   for(const [k,v] of Object.entries(opts))if(typeof o.opt[k]!==typeof v||limits[k]&&!Object.hasOwn(limits[k],o.opt[k]))o.opt[k]=v;
   if(!Array.isArray(o.opt.mix)||o.opt.mix.some(m=>!opts.mix.includes(m)))o.opt.mix=[...opts.mix];
   return o;
 }
 try{raw=localStorage.getItem(storage);if(raw)db=decode(raw);else{localStorage.setItem(storage+'-probe','1');localStorage.removeItem(storage+'-probe')}}catch{locked=true;warning='Хранилище недоступно или данные повреждены. Работаем в памяти. Скачайте копию до закрытия страницы.'}
 function save(){
   if(locked)return;
   try{
     if(localStorage.getItem(storage)!==raw){locked=true;throw Error()}
     if(raw&&!db.backedUp&&!localStorage.getItem(storage+'-before-course')){
       localStorage.setItem(storage+'-before-course',raw);
       if(localStorage.getItem(storage+'-before-course')!==raw)throw Error()
     }
     db.backedUp=true;const s=JSON.stringify(db);localStorage.setItem(storage,s);raw=s;warning='';
   }catch{warning='Не удалось сохранить прогресс. Скачайте копию и проверьте свободное место и другие вкладки.';notify(warning)}
 }
 function rememberReader(list){db.reader=[...new Set([...db.reader,...list.map(key).filter(k=>keys.has(k))])];save()}
 function snapshot(){db.days[date(Date.now())]=[...notebook.words.values()].filter(r=>r.status==='Изучено').length;save()}
 function restore(data){db=data;locked=false;try{raw=localStorage.getItem(storage)}catch{}save()}
 function enroll(ids,on){
   for(const k of ids)db.cards[k]={since:Date.now(),...db.cards[k],on};
   save()
 }
 function mistakes(){
   const m=new Map();
   for(const e of db.log)if(e.t>db.clear){
     const id=e.k+':'+e.skill+':'+(e.rule||'');
     if(e.g===1)m.set(id,{...e,n:(m.get(id)?.n||0)+1});else if(!e.hints){m.delete(id);if(e.resolves)m.delete(e.k+':'+e.resolves+':')}
   }
   return [...m.values()].reverse()
 }
 const mean=w=>[w.translation,...w.additional||[],...(w.aliases||[]).filter(x=>/[а-яё]/i.test(x))];
 const norm=s=>foldText(s).replace(/[\p{P}\s]+/gu,' ').trim();
 const meanings=w=>mean(w).flatMap(x=>[x,...x.split(/[,;/]/)]).map(norm).filter(Boolean);
 const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 const co=OpenCC.Converter({from:'t',to:'cn'});
 function choices(w){
   const a=[w],seen=new Set(meanings(w));
   for(const b of shuffle([...WORDS])){
     if(b.hanzi===w.hanzi||a.some(x=>x.pinyinNumbered===b.pinyinNumbered)||meanings(b).some(x=>seen.has(x)))continue;
     a.push(b);meanings(b).forEach(x=>seen.add(x));if(a.length===4)break
   }
   return shuffle(a.map(key))
 }
 function make(k,i,mode=db.opt.mode,old){
   const o=db.opt,w=keys.get(k);
   if(mode==='mix')mode=o.mix[i%o.mix.length];
   let dir=old?.dir||(mode==='card'?(o.dir==='mix'?Object.keys(directions)[i%5]:o.dir):mode==='ear'?o.listen:mode==='ink'?o.draw:mode==='tone'?o.tones:mode==='py'?(o.strict?'strict':'plain'):o.back);
   const skill=mode==='card'?(['hear','spell'].includes(dir)?'ear':dir):['input','choice'].includes(mode)?dir:mode;
   return {id:uid(),k,mode,dir,skill,hints:[],answer:'',idx:old?.idx??i%w.tones.length,options:mode==='choice'||mode==='ear'&&['hear','spell'].includes(dir)?choices(w):[]}
 }
 function start(tasks,srs=false,lesson){db.run={lesson,id:uid(),tasks,i:0,srs,started:Date.now()};save()}
 function mark(q,g){
   const r=db.run;if(q.g||r.done||db.log.some(e=>e.id===q.id))return;
   const t=Date.now(),srs=!!(r.srs&&db.cards[q.k]?.on);
   if(srs)db.cards[q.k].card=next(q.k,g,t);
   q.g=g;
   const {k,skill,mode,dir,id,idx,answer}=q;
   db.log.push({resolves:q.resolves,alt:q.alt,rule:q.rule,group:q.group,k,skill,mode,dir,id,idx,answer,t,g,srs,session:r.id,hints:q.hints.length});
   const assisted=r.lesson&&q.hints.length&&g>1&&q.mode!=='ink'&&r.tasks.filter(x=>x.assistedRetry).length<2;
   if((g===1||assisted)&&!q.retry&&!r.srs&&r.tasks.slice(r.i+1).some(t=>!t.retry)&&!r.tasks.some(t=>t.retry&&t.k===q.k&&t.skill===q.skill)){
     const again={...(typeof course==='undefined'?make(k,0,mode,q):course.repeat(q,q.mode!=='pyPick'||!r.lesson||r.lesson>3)),retry:true,assistedRetry:!!assisted};
     if(r.lesson)course.prepare(again,syllabus[r.lesson-1]);
     r.tasks.push(again)
   }
   save()
 }
 const spoken=w=>w.tones.map((x,i)=>x==='3'&&w.tones[i+1]==='3'?'2':w.hanzi[i]==='不'&&w.tones[i+1]==='4'?'2':w.hanzi[i]==='一'&&/[1234]/.test(w.tones[i+1])?(w.tones[i+1]==='4'?'2':'4'):x);
 function check(q){
   const w=keys.get(q.k),a=q.answer.trim(),ear=q.mode==='ear',diff=(i,t)=>'Слог '+(i+1)+' · '+w.syllables[i]+'. '+(t==='5'?'Нейтральный тон.':'Тон '+t+' — '+coach.tone[t]+'.');
   if(q.options.length){const chosen=keys.get(a);return [a===q.k,a===q.k?'':chosen.hanzi+' — '+chosen.translation+'. Здесь подходит '+w.hanzi+' — '+w.translation+'.']}
   if(q.mode==='input'){
     const ok=q.dir==='ru'?meanings(w).includes(norm(a)):co(norm(a).replaceAll(' ',''))===w.hanzi;
     return [ok?true:null,'Сверьте свой вариант со значением и контекстом.']
   }
   const tones=ear?spoken(w):w.tones;
   if(q.mode==='tone'||ear&&q.dir==='tone'){
     const single=q.dir==='one',i=single?q.idx:tones.findIndex((t,j)=>a[j]!==t);
     if(a===(single?tones[i]:tones.join(''))||ear&&a===w.tones.join(''))return [true,''];
     return [false,diff(Math.max(i,0),tones[Math.max(0,i)])]
   }
   const p=parseQuery(a);
   if(p.py!==w.pinyinPlain)return [false,'Проверьте состав слогов. '+w.syllables.map(plainPinyin).join(' · ')];
   if(q.dir==='plain')return [true,'Проверен только состав слогов.'];
   let s=p.marked;
   for(const [i,z] of w.syllables.entries()){
     const v=s.slice(0,z.length);s=s.slice(z.length);
     const digit=/^[1-5]/.test(s)?s[0]:'';
     if(digit)s=s.slice(1);
     const marks=[...v.normalize('NFD')].map(x=>['','̄','́','̌','̀'].indexOf(x)).filter(x=>x>0);
     const t=String(marks[0]||digit||5);
     if(marks.length>1||digit&&marks.length&&digit!==t||t!==tones[i]&&(!ear||t!==w.tones[i]))return [false,diff(i,tones[i])];
     if(t===w.tones[i]&&marks.length&&v!==z)return [false,'Поставьте знак тона так — '+z];
   }
   return [!s,'']
 }
 return {rememberReader,keys,key,skills,modes,directions,ears,ink,opts,grades,queue,next,due,make,start,mark,mistakes,check,enroll,decode,restore,snapshot,save,shuffle,mean,date,spoken,get db(){return db},get warning(){return warning}}
})();
