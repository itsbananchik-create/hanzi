'use strict';
const learning=(()=>{
 const T=training,{key,keys,skills,modes,grades}=T,nb=notebook;
 const el=(cls='',s='',tag='div')=>node(tag,'tr-'+cls,s),note=s=>el('note',s,'p'),title=s=>el('title',s,'h2');
 function btn(text,fn,style=''){const b=node('button','tr-btn '+style,text);b.onclick=fn;return b}
 function block(...items){const a=el('actions');a.append(...items);return a}
 function select(label,choices,value,fn){
   const l=el('field',label,'label'),s=node('select');for(const [id,name] of Object.entries(choices))s.add(new Option(name,id));
   s.value=value;s.onchange=()=>fn(s.value);l.append(s);return l
 }
 function tick(text,value,fn){
   const l=el('tick','','label'),b=node('input');b.type='checkbox';b.checked=value;b.onchange=()=>fn(b.checked);l.append(b,text);return l
 }
 const time=t=>new Date(t).toLocaleString('ru-RU',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
 const unique=a=>[...new Set(a)],personalIds=()=>[...nb.words.values()].map(r=>nb.entry(r)).filter(w=>!w.missing).map(key);
 const wordsOf=ids=>ids.map(id=>nb.words.has(id)?key(nb.entry(nb.words.get(id))):id).filter(k=>keys.has(k));
 function sources(){
   const d=T.db,p=personalIds(),all=WORDS.map(key),result={};
   function add(id,name,ids){result[id]={name,ids:unique(ids)}}
   if(d.selected.length)add('selected','Выбранные слова',d.selected);
   add('mine','Заметки',journal.pages.flatMap(d=>journal.refs(d).filter(x=>journal.lookup(x)).map(x=>x.key)));add('all','Основной словарь',all);
   nb.statuses.forEach((s,i)=>add('s'+i,s,p.filter(k=>nb.words.get(keys.get(k).id).status===s)));
   add('hard','Сложные',p.filter(k=>nb.words.get(keys.get(k).id).hard));
   add('errors','С ошибками',T.mistakes().map(e=>e.k));
   add('reader','Из разбора текста',p.filter(k=>d.reader.includes(k)));
   for(const d of journal.pages){const ids=journal.refs(d).filter(x=>journal.lookup(x)).map(x=>x.key);add('g'+(d.group||d.id),'Заметка · '+journal.name(d),ids)}
   for(const l of unique(allEntries.map(w=>w.hsk?.level).filter(Boolean)))add('h'+l,'HSK '+l+' · 2.0',allEntries.filter(w=>w.hsk?.level===l).map(key));
   for(const t of catalogData.topics)add('t'+t.id,t.title,t.ids);
   for(const b of catalogData.books){
     const lessons=catalogData.sections(b).flatMap(s=>s.lessons);
     add('b'+b.id,b.title,lessons.flatMap(l=>l.ids));
     for(const l of lessons)add('l'+l.id,'Урок '+l.number+' · '+l.title,l.ids);
   }
   return result
 }
 const go=tab=>state.page==='study'&&!state.word&&tab!=='run'?render({page:'study',tab},true):push({page:'study',tab}),again=()=>render({...state,scroll:window.scrollY}),home=()=>navigate('study');
 function from(words,mode){
   const ids=unique(words.map(key).filter(k=>keys.has(k)));if(!ids.length)return notify('Сначала выберите слова');
   T.db.selected=ids;T.db.opt.source='selected';if(mode)T.db.opt.mode=mode;
   T.save();go('train')
 }
 function begin(tasks,srs=false,lesson){
   tasks=tasks.filter(q=>q.skill!=='ear'||course.kind[q.mode]||course.canHear(q.k));
   if(!tasks.length)return notify('Нет доступных заданий. Для аудирования выберите слова с проверенной записью.');
   if(T.db.run&&!T.db.run.done&&!confirm('Заменить незавершённое занятие? Уже проверенные ответы сохранятся.'))return;
   T.start(tasks,srs,lesson);go('run')
 }
 function enrollment(ids,refresh){
   const all=ids.every(k=>T.db.cards[k]?.on);
   const b=btn(all?'Исключить из повторения':'Добавить в повторение',()=>{
     if(ids.length>1&&!confirm((all?'Исключить из расписания':'Включить в расписание')+' · '+ids.length+'?'))return;
     T.enroll(ids,!all);refresh();notify(all?'Расписание приостановлено':'Добавлено в повторение')
   });b.disabled=!ids.length;return b
 }
 function library(get,own=false){
   const box=el('tools'),bar=block(),ids=()=>get().filter(w=>w&&!w.missing).map(key);
   const pick=btn('Тренировать',()=>from(get()));
   bar.append(pick,btn('Самопроверка',()=>mask()));
   if(own)bar.append(btn('Выбрать слова',()=>{
     const d=modal('Слова для занятия'),set=new Set(),list=el('picker'),start=btn('Тренировать',()=>{d.close();from([...set])},'main'),schedule=btn('В расписание',()=>{T.enroll([...set].map(key),true);d.close();notify('Добавлено в расписание')});
     function draw(){schedule.disabled=start.disabled=!set.size;start.textContent='Тренировать · '+set.size}
     for(const w of get().filter(w=>!w.missing))list.append(tick(w.hanzi+' · '+w.translation,false,v=>{if(v)set.add(w);else set.delete(w);draw()}));
     draw();d.append(list,block(start,schedule));d.showModal()
   }),btn('Расписание',()=>{
     const selected=ids();if(!selected.length)return notify('Выберите слова');
     const d=modal('Повторение · '+selected.length);
     for(const on of [true,false])d.append(btn(on?'Добавить в повторение':'Исключить из повторения',()=>{T.enroll(selected,on);d.close();notify('Расписание обновлено')}));
     d.showModal();syncSettings()
   }));
   box.append(bar);return box
 }
 function mask(){
   const d=modal('Самопроверка'),opts={cn:'Иероглифы',ru:'Перевод',py:'Пиньинь',extra:'Другие значения',example:'Примеры'};
   function set(a){T.db.mask=a;T.save();paintMask();draw()}
   const body=el('body');function draw(){body.replaceChildren(note('Скрывать в списках. Нажмите на закрытый текст, чтобы открыть его.'));
     for(const [id,label] of Object.entries(opts))body.append(tick(label,T.db.mask.includes(id),v=>set(v?[...T.db.mask,id]:T.db.mask.filter(k=>k!==id))));
     body.append(block(btn('Показать всё',()=>set([])),btn('Скрыть всё',()=>set(Object.keys(opts))),btn('Скрыть перевод',()=>set(['ru'])),btn('Скрыть пиньинь',()=>set(['py']))))
   }
   draw();d.append(body);d.showModal()
 }
 function paintMask(){for(const id of ['cn','ru','py','extra','example'])document.documentElement.classList.toggle('hide-'+id,T.db.mask.includes(id));document.querySelectorAll('.unmasked').forEach(b=>b.classList.remove('unmasked'))}
 function maskRow(row,w){
   if(!w||w.missing)return;
   const det=el('details');
   det.hidden=true;
   const toggle=button('Значения и пример · '+w.hanzi,'chevron-right',()=>{
     det.hidden=!det.hidden;
     toggle.setAttribute('aria-expanded',String(!det.hidden))
   },'icon tr-expand');
   toggle.setAttribute('aria-expanded','false');
   $('.cat-actions',row).append(toggle);
   det.append(node('span','tr-extra',w.additional.join(' · ')||w.translation),node('span','tr-example',[w.exampleHanzi,w.examplePinyin&&formatSentence(w.examplePinyin),w.exampleRu].filter(Boolean).join(' · ')||'Нет примера'));
   row.append(det)
 }
 document.addEventListener('click',e=>{
   const x=e.target.closest('.tr-extra,.tr-example,.row strong,.row .reading,.row .definition,.nb-main strong,.nb-main .py,.nb-meaning');
   if(x&&getComputedStyle(x).filter!=='none'){e.preventDefault();e.stopImmediatePropagation();x.classList.add('unmasked')}
 },true);
 paintMask();
 function historyWord(w){
   const k=key(w),a=T.db.log.filter(e=>e.k===k),d=modal(w.hanzi+' · Обучение');
   const update=()=>{d.close();historyWord(w)};
   d.append(note(a.length+' попыток · '+a.filter(e=>e.g>1).length+' верно'),note(T.db.cards[k]?.on?(T.due(k)?'Повторить '+time(T.due(k)):'Новое в расписании'):'Вне расписания'),enrollment([k],update));
   const list=block();
   for(const m of ['card','choice','py','tone','ink','ear'])list.append(btn(modes[m],()=>{d.close();from([w],m)}));
   d.append(list);
   for(const e of a.slice().reverse())d.append(note(time(e.t)+' · '+skills[e.skill]+' · '+grades[e.g]+(e.hints?' · с подсказкой':'')));
   d.append(btn('Сбросить прогресс слова',()=>{if(confirm('Удалить расписание и результаты этого слова? Незавершённое занятие с ним будет закрыто.')){
     const db=T.db;delete db.cards[k];db.log=db.log.filter(e=>e.k!==k);if(db.run?.tasks.some(q=>q.k===k))db.run=null;T.save();d.close();again()
   }}));d.showModal()
 }
 function page(){
   const root=el('root'),d=T.db,tab=state.tab==='review'?'train':state.tab||'lessons',r=d.run;
   content.append(root);
   if(T.warning)root.append(note(T.warning));
   if(tab==='run'&&r){session(root,r);return}
   const tabs=el('tabs');root.append(block(node('h1','','Обучение'),btn('Статистика',()=>go('stats'),'link')),tabs);
   for(const [id,name] of Object.entries({lessons:'Уроки',train:'Мои тренировки'})){
     const b=btn(name,()=>go(id));b.setAttribute('aria-pressed',id===tab);tabs.append(b)
   }
   if(!['train','errors','stats'].includes(tab))return course.home(root,{el,btn,block,note,begin,go});
   if(r&&!r.done)root.append(block(btn('Продолжить · '+(r.i+1)+' из '+r.tasks.length,()=>go('run'),'link'),btn('Завершить досрочно',()=>{if(confirm('Завершить занятие и посмотреть результаты?')){r.done=true;T.save();go('run')}})));
   if(tab==='errors')return errors(root);
   if(tab==='stats')return stats(root);
   const q=T.queue(),n=T.mistakes(),count=unique(n.map(e=>e.k)).length;
   const hero=el('hero'),start=btn('Начать повторение',()=>begin(T.queue().list.map((k,i)=>{const task=T.make(k,i,'card');return task.skill==='ear'&&!course.canHear(k)?T.make(k,i,'card',{dir:'ru'}):task}),true),'main');
   start.disabled=!q.list.length;
   if(q.ids.length)hero.append(note('К повторению сейчас'),el('number',String(q.list.length)),block(start,btn('Ошибки · '+count,()=>go('errors'))));
   else if(count)hero.append(block(btn('Работа над ошибками',()=>go('errors'))));
   if(hero.childElementCount)root.append(hero);
   const nearest=Math.min(...q.ids.map(T.due).filter(t=>t>Date.now()));
   if(Number.isFinite(nearest)){
     const timer=setTimeout(()=>{if(root.isConnected)again()},Math.min(2147483647,Math.max(100,nearest-Date.now()+50)));
     controllers.add({cancel:()=>clearTimeout(timer)})
   }
   if(q.ids.length&&!q.list.length)root.append(note(q.fresh.length?'Увеличьте лимит новых слов.':'Всё повторено. Следующее занятие — '+time(Math.min(...q.ids.map(T.due)))));
   if(q.ids.length){const det=node('details');det.append(node('summary','','Расписание · '+q.ids.length));for(const k of q.ids.sort((a,b)=>T.due(a)-T.due(b)))det.append(btn(keys.get(k).hanzi+' · '+(T.due(k)?time(T.due(k)):'Новое'),()=>historyWord(keys.get(k))));root.append(det)}
   if(tab==='train'){
     const src=sources(),notes=Object.keys(src).filter(k=>k.startsWith('g'));
     if(notes.length)root.append(title('Из заметок'));

     for(const k of notes){
       const {name,ids}=src[k];
       root.append(block(btn(name.slice(10),()=>ids.length?begin(ids.map((id,i)=>T.make(id,i,i%3===2?'tone':'choice',{dir:i%3===2?'all':i%2?'zh':'ru'}))):notify('Добавьте слово из словарной карточки в эту заметку.'))))
     }
     const det=node('details');det.open=state.customOpen??(d.opt.source==='selected'||(!notes.length&&!q.ids.length));det.ontoggle=()=>{if(det.isConnected)state.customOpen=det.open};det.append(node('summary','','Настроить тренировку'));root.append(det);setup(det);
     const params=node('details');params.open=!!state.reviewOpen;params.ontoggle=()=>{if(params.isConnected)state.reviewOpen=params.open};
     params.append(node('summary','','Параметры повторения'),block(select('Новых за занятие',{0:'Без новых',5:5,10:10,20:20,30:30,9999:'Все'},d.opt.limit,v=>{d.opt.limit=v;T.save();again()}),select('Направление',T.directions,d.opt.dir,v=>{d.opt.dir=v;T.save()})));root.append(params);return
   }

 }
 function sourceSelect(src,refresh){
   const o=T.db.opt;if(!Object.hasOwn(src,o.source))o.source=src.mine.ids.length?'mine':'all';
   return select('Источник',Object.fromEntries(Object.entries(src).map(([k,v])=>[k,v.name])),o.source,v=>{o.source=v;T.save();refresh()})
 }
 function setup(root){
   const o=T.db.opt,src=sources(),grid=el('fields');
   const field=(k,l,a)=>select(l,a,o[k],v=>{o[k]=v;T.save();again()});
   grid.append(sourceSelect(src,again),field('mode','Тренировка',modes),field('count','Заданий',{5:5,10:10,20:20,30:30,0:'Все'}),field('order','Порядок',{shuffle:'Случайный',normal:'Последовательный'}));
   const mixed=o.mode==='mix',has=k=>o.mode===k||mixed&&o.mix.includes(k);
   if(has('card'))grid.append(field('dir','Направление',T.directions));
   if(has('choice')||has('input'))grid.append(field('back','Перевод',{ru:T.directions.ru,zh:T.directions.zh}));
   if(has('ear'))grid.append(field('listen','Аудирование',T.ears));
   if(has('ink'))grid.append(field('draw','Написание',T.ink));
   if(has('tone'))grid.append(field('tones','Тоны',{all:'Все слоги',one:'Один слог'}));
   root.append(grid);
   if(mixed)root.append(title('Чередовать задания'),block(...T.opts.mix.map(k=>tick(modes[k],has(k),v=>{o.mix=v?[...o.mix,k]:o.mix.filter(m=>m!==k);T.save();again()}))));
   const switches=block();for(const [k,l] of [['fresh','Новые слова'],['known','Изученные слова'],...(has('py')?[['strict','Проверять тоны']]:[])])switches.append(tick(l,o[k],v=>{o[k]=v;T.save();again()}));
   const ids=src[o.source].ids.filter(k=>{
     const s=nb.words.get(keys.get(k).id)?.status||nb.statuses[0];
     return (o.fresh||s!==nb.statuses[0])&&(o.known||s!==nb.statuses[2])
   });
   if(o.mode==='ear')for(let i=ids.length-1;i>=0;i--)if(!course.canHear(ids[i]))ids.splice(i,1);
   const n=Math.min(+o.count||ids.length,ids.length);
   const b=btn('Начать',()=>begin((o.order==='shuffle'?T.shuffle([...ids]):ids).slice(0,n).map((k,i)=>T.make(k,i))),'main');
   b.disabled=!n||mixed&&!o.mix.length;
   root.append(switches,note(!n?'Измените источник или фильтры.':mixed&&!o.mix.length?'Выберите типы заданий.':'Тренировка не меняет расписание. После ошибки задание повторится один раз в конце.'),block(b,enrollment(ids,again)));
   if(has('ear')||has('card'))root.append(note('Озвучивание синтетическое. При сбое звука можно пропустить задание без оценки.'));
 }
 function errors(root){
   const src=sources(),all=T.mistakes(),list=el('list');
   let skill='',group='';
   function draw(){
     const a=all.filter(e=>(!skill||skill===e.skill)&&(!group||src[group].ids.includes(e.k)));
     list.replaceChildren(note(a.length?'После верного ответа без подсказок задание исчезнет из списка.':'Нет ошибок по выбранным условиям.'));
     if(a.length)list.append(btn('Повторить ошибки · '+a.length,()=>begin(a.map(e=>course.repeat(e))),'main'));
     for(const e of a){const w=keys.get(e.k);list.append(block(btn(w.hanzi+' · '+skills[e.skill],()=>historyWord(w)),note(time(e.t)+' · Ошибок '+e.n),btn('Повторить',()=>begin([course.repeat(e)]))))}
   }
   root.append(block(select('Навык',{'':'Все навыки',...skills},'',v=>{skill=v;draw()}),select('Подборка',{'':'Все слова',...Object.fromEntries(Object.entries(src).map(([k,v])=>[k,v.name]))},'',v=>{group=v;draw()})),list);draw()
 }

 function stats(root){
   const d=T.db,q=T.queue(),a=d.log,p=[...nb.words.values()],good=a.filter(e=>e.g>1).length;
   function chart(name,values){
     root.append(title(name));const max=Math.max(1,...values.map(v=>v[1]));
     for(const [label,n,extra] of values){const row=el('bar'),bar=node('progress');bar.max=max;bar.value=n;bar.setAttribute('aria-label',label);row.append(note(label),bar,note(extra||String(n)));root.append(row)}
   }
   root.append(note('Слов в занятиях · '+unique(a.filter(x=>x.skill!=='grammar').map(x=>x.k)).length),btn('Работа над ошибками',()=>go('errors')));
   chart('Слова для обучения · '+p.length,[...nb.statuses.map(s=>[s,p.filter(r=>r.status===s).length]),['Сложные',p.filter(r=>r.hard).length]]);
   root.append(note('В расписании · '+q.ids.length+'   /   Предстоящих · '+(q.ids.length-q.list.length)+'   /   С ошибками · '+unique(T.mistakes().map(e=>e.k)).length));
   root.append(title('Навыки'),note('Без подсказок · '+a.filter(e=>!e.hints).length+'   /   С подсказками · '+a.filter(e=>e.hints).length),note('Ответов · '+a.length+'   /   Верно · '+good+'   /   Ошибок · '+(a.length-good)));
   for(const [k,label] of Object.entries(skills)){
     const results=a.filter(e=>e.skill===k),n=results.length,g=results.filter(e=>e.g>1).length;
     const row=el('bar'),bar=node('progress');bar.max=n||1;bar.value=g;bar.setAttribute('aria-label',label);
     row.append(note(label),bar,note(g+' / '+n+(n>=3?' · '+Math.round(100*g/n)+'%':' · мало данных')));root.append(row)
   }
   const days=Array.from({length:7},(_,i)=>{const t=new Date();t.setDate(t.getDate()+i);return T.date(t)});
   const past=Array.from({length:7},(_,i)=>{const t=new Date();t.setDate(t.getDate()+i-6);return T.date(t)});
   const short=s=>s.slice(5).split('-').reverse().join('.');
   if(a.length)chart('Повторения FSRS за неделю',past.map(t=>[short(t),a.filter(e=>e.srs&&T.date(e.t)===t).length]));
   if(q.ids.length)chart('Ближайшие повторения',days.map((t,i)=>[short(t)+(i?'':' и ранее'),q.ids.filter(k=>T.due(k)&&(i?T.date(T.due(k))===t:T.date(T.due(k))<=t)).length]));
   const trend=Object.entries(d.days).sort().slice(-7);
   if(trend.length>1)chart('Изучено на дату изменения',trend.map(([s,n])=>[short(s),n]));
   root.append(title('Учебные данные'),note('Данные хранятся только в этом браузере. При очистке они исчезнут. Копия обучения содержит ответы и расписание. Текст заметок экспортируется в разделе «Заметки».'));
   const file=node('input');file.type='file';file.accept='.json';file.hidden=true;
   file.onchange=async()=>{try{
     const data=T.decode(await file.files[0].text());
     if(confirm('Заменить учебный прогресс данными из копии?')){T.restore(data);paintMask();again()}
   }catch{notify('Несовместимая или повреждённая копия. Данные сохранены без изменений.')}file.value=''};
   root.append(file,block(btn('Скачать копию',()=>{
     const a=node('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(d)],{type:'application/json'}));a.download='Hanzi-study-'+T.date(Date.now())+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
   }),btn('Восстановить',()=>file.click()),btn('Очистить ошибки',()=>{if(confirm('Очистить список для повторения ошибок? Статистика останется.')){d.clear=Date.now();T.save();again()}}),btn('Сбросить статистику',()=>{if(confirm('Удалить результаты, ошибки и текущее занятие? Расписание и заметки останутся.')){d.completed={};d.log=[];d.run=null;d.days={};T.save();again()}})))
 }
 function summary(root,r){
   const a=r.tasks.filter(q=>q.g),bad=a.filter(q=>q.g===1),words=unique(a.map(q=>q.k)),times=words.filter(k=>T.db.cards[k]?.on&&T.due(k)).sort((a,b)=>T.due(a)-T.due(b));
   root.append(title(syllabus[r.lesson-1]?.title||'Занятие завершено'),note('Заданий · '+a.length+'   /   Верно · '+(a.length-bad.length)+'   /   Ошибок · '+bad.length+'   /   Слов · '+words.length));
   const supported=a.filter(q=>q.g>1&&q.hints.length);
   if(supported.length)root.append(note('Самостоятельно верно — '+(a.length-bad.length-supported.length)+'. С помощью — '+supported.length+'.'));
   const ids=syllabus[r.lesson-1]?.ids||words;
   root.append(title(r.lesson?'Слова урока':'Лексика занятия'),block(...ids.map(k=>btn(coach.gloss(keys.get(k)),()=>historyWord(keys.get(k))))));
   if(ids.length&&!r.srs)root.append(enrollment(ids,again));
   if(times.length)root.append(note('Следующее повторение · '+time(T.due(times[0]))));
   if(bad.length){
     root.append(title('Ошибки за занятие'),block(...unique(bad.map(q=>q.k)).map(k=>btn(coach.gloss(keys.get(k)),()=>historyWord(keys.get(k))))),btn('Повторить ошибки',()=>begin([...new Map(bad.map(q=>[q.k+q.skill+(q.rule||''),q])).values()].map(q=>course.repeat(q)))))
   }
   root.append(block(course.current()?btn('Продолжить обучение',()=>course.open(course.current(),begin),'main'):btn('К повторению',()=>go('review'),'main'),btn('Завершить занятие',home)))
 }
 function session(root,r){
   root.shortcuts=null;if(r.done)return summary(root,r);
   if(r.lesson&&r.tasks.some(t=>!t.g&&t.scaffold===undefined)){
     const lesson=syllabus[r.lesson-1];
     for(const t of r.tasks)if(!t.g&&t.scaffold===undefined){
       if(!t.answer&&!t.open)course.prepare(t,lesson);
       else t.scaffold=lesson.id<=6&&!t.retry&&!T.db.completed?.[lesson.id]
     }
     T.save()
   }
   const q=r.tasks[r.i],w=keys.get(q.k),{mode:m,dir:v}=q,card=m==='card',ear=q.skill==='ear',py=m==='py'||m==='ear'&&v==='py',tone=m==='tone'||m==='ear'&&v==='tone',show=q.open||q.g,reverse=v==='zh';
   const redraw=()=>{T.save();stopAudio();root.replaceChildren();if(T.warning)root.append(note(T.warning));session(root,r)};
   if(r.lesson&&!r.introduced){
     const l=syllabus[r.lesson-1],box=el('exercise');
     box.classList.add('th-page');
     const intro=block(btn('Выйти',home),note('Урок '+l.id+' · '+l.title));
     intro.classList.add('tr-top');box.append(intro);
     theory.render(l,box);
     box.append(block(btn('К заданиям',()=>{r.introduced=true;redraw();scrollTo(0,0)},'main')));
     root.append(box);return
   }
   const next=()=>{if(r.i+1<r.tasks.length)r.i++;else {r.done=true;if(r.lesson)(T.db.completed??={})[r.lesson]=Date.now()}redraw();scrollTo(0,0)};
   const rate=g=>{
     if(q.g||r.done||q!==r.tasks[r.i])return;
     if(!card&&m!=='pairs')answerFeedback.sound(g>1);
     T.mark(q,g);if(card)next();else redraw()};
   const finish=(ok,info)=>{q.open=true;q.info=info;if(ok==null)redraw();else rate(ok?3:1)};
   const check=()=>{if(!q.answer.trim())return notify('Сначала дайте ответ');finish(...T.check(q))};
   const bar=node('progress');bar.max=r.tasks.length;bar.value=r.i+Number(!!q.g);bar.setAttribute('aria-label','Ход занятия');
   const top=block(btn('Выйти',home),note((r.i+1)+' / '+r.tasks.length+' · '+(modes[m]||course.kind[m])+(q.retry?' · повтор':'')),btn('Вид',()=>{
     const d=modal('Отображение');d.append(segment('size','Размер',[['compact','Мелкий'],['standard','Средний'],['large','Крупный']]),segment('format','Пиньинь',[['marks','xué'],['numbers','xue2'],['plain','xue']]));d.addEventListener('close',()=>{if(root.isConnected)redraw()});d.showModal();syncSettings()
   }));
   if(r.lesson){
     const open=btn('Теория',()=>theory.show(syllabus[r.lesson-1]));
     top.lastChild.replaceWith(open)
   }
   top.classList.add('tr-top');root.append(top,bar);
   const box=el('exercise'),controls=block(),extra=block();root.append(box,controls,extra);
   const skip=()=>{if(T.db.run===r&&r.tasks[r.i]===q&&!q.g&&root.isConnected){q.skip=true;next()}};
   const sound=(slow=false)=>audioButton(w.hanzi,slow?'Медленнее':'Слушать',true,{slow,local:true,onFail:ear&&!show?skip:null,suffix:w.alternate?'-'+w.pinyinNumbered:''});
   const cn=z=>{const a=el('han',z);a.lang='zh';return a};
   const play=sound();
   const reveal=()=>{q.open=true;redraw()};
   const actions={};root.shortcuts=actions;
   if(course.kind[m])return course.exercise({q,box,controls,extra,el,btn,note,block,actions,finish,next,redraw,skip});
   if(!show){
     const prompt=card?T.directions[v]:m==='ink'?T.ink[v]:m==='ear'?T.ears[v]+' · на слух':py?(v==='plain'?'Введите пиньинь без тонов':'Введите пиньинь с тонами'):tone?(v==='one'?'Тон слога № '+(q.idx+1):'Выберите тоны по порядку'):T.directions[v];
     box.append(note(prompt));
     if(ear){
       box.append(block(play,sound(true)),note('Синтез речи · '+(tone||py?'учитывается изменение тонов':'можно слушать повторно')));

       extra.append(btn('Пропустить без оценки',()=>{q.skip=true;next()}))
     }else if(reverse||m==='ink'){
       box.append(el('meaning',w.translation),note(w.partOfSpeech||''));
       if(!r.lesson&&w.exampleHanzi?.includes(w.hanzi)&&m!=='ink')box.append(note(theory.annotate(w.exampleHanzi.replaceAll(w.hanzi,'＿'))));
       if(m==='ink')box.append(note(formatWord(w)),block(play))
     }else{box.append(cn(w.hanzi));if(card&&v==='ru')box.append(play);else if(q.scaffold&&v==='ru')box.append(el('reading',w.pinyin),play)}
     if(card||m==='ear'&&v==='say'){
       actions.primary=btn('Показать ответ',reveal,'main');controls.append(actions.primary)
     }else if(m==='ink'){
       const pen=el('pen');box.append(pen);penPractice.mount(pen,q,w,btn,finish,redraw)
     }else{
       const submit=actions.primary=btn('Проверить',check,'main');controls.append(submit);
       function sync(){submit.disabled=tone?q.answer.length!==(v==='one'?1:w.tones.length):!q.answer.trim();T.save()}
       if(q.options.length){
         const options=el('options');
         actions.nums=q.options.map((k,i)=>{
           const z=keys.get(k),b=btn((i+1)+'   '+(reverse||v==='spell'?z.hanzi:z.translation),()=>{q.answer=k;sync();for(const a of options.children)a.setAttribute('aria-pressed',a===b)});
           if(q.scaffold&&reverse)b.append(node('span','coach-py',z.pinyin));
           b.setAttribute('aria-pressed',k===q.answer);options.append(b);return b
         });box.append(options)
       }else if(tone){
         const row=block(),out=el('sequence');
         function draw(){out.textContent=(v==='one'?[w.syllables[q.idx]]:w.syllables).map((s,i)=>(ear?'':plainPinyin(s)+' ')+(q.answer[i]||'＿')).join('   /   ');sync()}
         actions.nums=['1','2','3','4','5'].map(t=>{
           const b=btn('',()=>{if(q.answer.length===(v==='one'?1:w.tones.length))q.answer='';q.answer+=t;draw()});b.innerHTML=toneChart(t);if(q.scaffold)b.append(node('span','coach-py',coach.glyph[t]));row.append(b);return b
         });
         if(!ear)box.append(block(play,sound(true)));
         if(q.scaffold)box.append(el('reading',w.syllables.join(' ')),note('Сопоставьте знак над гласной с движением линии. Для каждого слога выберите один тон.'));
         box.append(out,row,btn('Отменить тон',()=>{q.answer=q.answer.slice(0,-1);draw()}));draw()
       }else{
         const input=node('input','tr-answer');input.autocomplete='off';input.spellcheck=false;input.placeholder=py?'Пиньинь':reverse?'Иероглифы':'Перевод';input.setAttribute('aria-label',input.placeholder);input.value=q.answer;input.maxLength=160;
         input.oninput=()=>{q.answer=input.value;sync()};input.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing&&!e.repeat){e.preventDefault();submit.click()}};box.append(input);
         if(py){
           box.append(note(v==='plain'?'Введите латинские буквы без тонов.':'Можно ввести знаки или цифры после слогов. Например, māma = ma1ma5.'));const det=node('details','tr-pad');det.append(node('summary','','Буквы с тонами'));
           for(const row of ['āáǎàēéěè','īíǐìōóǒò','ūúǔùǖǘǚǜü'])det.append(block(...[...row].map(ch=>btn(ch,()=>{input.setRangeText(ch,input.selectionStart,input.selectionEnd,'end');input.oninput();input.focus()}))));
           box.append(det)
         }
       }sync()
     }
     if(m!=='ink'){
       coach.mount({box,extra,q,btn,redraw});
       if(!card&&v!=='say')extra.append(btn('Показать ответ',()=>{q.hints.push('Ответ');finish(false,'Ответ открыт для повторения.')}));
     }
   }else{
     const verdict=q.g?(card?grades[q.g]:(q.g===1?'Стоит повторить':'Верно')):(card?'Оцените, как вспомнили слово':'Самопроверка');
     if(q.g){
       if(q.options.length)answerFeedback.choices(box,q);
       let detail=q.info||'';
       if(q.g===1&&m==='input')detail='Сравните ответ с образцом. '+w.hanzi+' — '+w.translation+'.';
       if(q.answer&&!q.options.length)detail='Ваш ответ · '+q.answer+(detail?' — '+detail:'');
       answerFeedback.panel(box,q.g>1,verdict,detail)
     }else{
       box.append(note(verdict));
       if(q.answer)box.append(note('Ваш ответ · '+q.answer))
     }
     box.append(cn(w.hanzi),el('reading',w.syllables.join('')),block(play,sound(true)),el('meaning',unique([w.translation,...w.additional]).join(', ')),note(w.partOfSpeech||''));
     if(py||tone||ear){
       box.append(note('В статье · '+w.pinyin),block(...w.tones.map(t=>{const a=node('span');a.innerHTML=toneChart(t);return a})));
       if(T.spoken(w).join('')!==w.tones.join(''))box.append(note('В речи · '+T.spoken(w).join(' / ')+(w.tones.join('').includes('33')?' · перед третьим тоном третий обычно меняется на второй.':'')));
       if(w.hanzi.includes('不')||w.hanzi.includes('一'))box.append(note('Перед четвёртым тоном 一 (yī) и 不 (bù) обычно звучат как yí и bú. Перед первым, вторым и третьим 一 (yī) в сочетаниях обычно читается yì.'))
     }
     if(tone)box.append(note('1 — ровный · 2 — восходящий · 3 — вниз и вверх в изоляции · 4 — нисходящий · 5 — нейтральный'));
     if(!q.g&&q.info)box.append(note(theory.annotate(q.info)));
     if(q.hints.length&&q.g>1)box.append(note('Решено с помощью'));
     if(w.exampleHanzi)box.append(el('sample',w.exampleHanzi),el('reading',w.examplePinyin||''),note(w.exampleRu||''));
     if(!q.g){
       actions.nums=(card?[1,2,3,4]:[1,3]).map(g=>{
         const b=btn(card?grades[g]:g===1?'Нужно повторить':'Мой ответ верный',()=>rate(g),g===3?'main':'');
         if(r.srs&&T.db.cards[q.k]?.on)b.append(node('small','',time(T.next(q.k,g).due)));
         controls.append(b);return b
       });
       if(card)extra.append(btn('Скрыть ответ',()=>{q.open=false;redraw()}))
     }else{
       actions.primary=btn(r.i===r.tasks.length-1?'Итоги':'Продолжить',next,'main');controls.append(actions.primary)
     }
     extra.append(btn('Словарная карточка',()=>push({page:'study',word:w})),btn('Заметки',()=>{
       const d=modal(w.hanzi);d.append(note('Статус и сложность сохраняются отдельно от текста заметок.'));
       const rec=nb.words.get(w.id);
       const change=(prop,value)=>{const a=nb.ensure(w);a[prop]=value;a.modified=nb.now();personal.commit();T.snapshot();d.close()};
       d.append(select('Статус',{'':'Выбрать',...Object.fromEntries(nb.statuses.map(s=>[s,s]))},rec?.status||'',v=>{if(v)change('status',v)}),block(btn(rec?.hard?'Снять сложность':'Отметить сложным',()=>change('hard',!rec?.hard)),btn('Добавить в заметки',()=>{d.close();personal.membership(w)})));
       d.showModal()
     }))
   }
   if(r.i&&!r.lesson)extra.prepend(actions.prev=btn('Назад',()=>{r.i--;redraw()}));
   root.onkeydown=null;root.shortcuts=actions;
 }
 document.addEventListener('keydown',e=>{
   const a=document.querySelector('.tr-root')?.shortcuts;
   if(!a||!prefs.hotkeys||e.altKey||e.ctrlKey||e.metaKey||e.isComposing||e.repeat||e.defaultPrevented||document.querySelector('dialog[open]')||e.target.closest('input,select,textarea,[contenteditable]'))return;
   if(e.target.closest('button,summary')&&['Enter',' '].includes(e.key))return;
   const b=e.key==='ArrowLeft'?a.prev:e.key==='ArrowRight'&&T.db.run?.tasks[T.db.run.i]?.g?a.primary:e.key==='Enter'||e.key===' '&&a.primary?.textContent==='Показать ответ'?a.primary:a.nums?.[Number(e.key)-1];
   if(b){e.preventDefault();b.click()}
 });
 return {page,from,historyWord,library,maskRow}
})();
