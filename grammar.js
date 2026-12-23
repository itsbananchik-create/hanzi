'use strict';
const grammarPage=(()=>{
 const {map,tasks,pairs,types,accepted}=grammarStudy;
 const cats={структура:'Структура предложения',утверждение:'Утверждение',отрицание:'Отрицание',вопросы:'Вопросы',частицы:'Частицы',время:'Время',аспект:'Аспект действия',модальные:'Модальные глаголы',счёт:'Счётные конструкции',сравнение:'Сравнение',место:'Местоположение',дополнения:'Дополнения',сложные:'Сложные предложения',специальные:'Специальные конструкции',наречия:'Наречия'};
 const levels={1:'Порядок слов, вопросы и простые высказывания',2:'Процесс, опыт, сравнения и связь между событиями',3:'Условия, изменения, акцент на объекте и результате'};
 const roles={Кто:'Подлежащее. Назовите участника существительным или местоимением.',Время:'Когда происходит действие. Дату или период можно также вынести в начало.',Действие:'Сказуемое. В этой позиции подходит глагол или группа с глаголом.',Объект:'Предмет действия или обладания. Подходит существительное или группа слов.',Роль:'Именная часть сказуемого. Подходит название профессии или категории.',Место:'Название места или сочетание предмета с указанием положения.',Тема:'То, о чём спрашивают. Подойдёт имя, предмет или местоимение.',Цель:'Пункт назначения. Можно назвать город, здание или организацию.',Мера:'Счётное слово или единица измерения. Выбор зависит от предмета и смысла.',Предмет:'Главное существительное. Назовите человека, предмет или понятие.',Владелец:'Кому принадлежит предмет. Подойдёт имя или местоимение.',Описание:'Определение. Подходит признак или целая фраза о предмете.',Число:'Количество предметов. Перед счётным словом для двух обычно берут 两.',Признак:'Качество предмета. Подберите подходящее прилагательное.',Группа:'Люди или предметы, на которые распространяется утверждение.',A:'Участник, которого сравнивают. Поставьте его перед 比.',B:'Ориентир сравнения. Назовите его после 比.',Причина:'Событие, объясняющее вторую часть.',Итог:'Результат или вывод. Подойдёт действие или целое сообщение.',Условие:'Ситуация, при которой возможен результат.',Уступка:'Факт, вопреки которому происходит следующее событие.',Образ:'Как выполняется действие. Здесь подходит характеристика способа.',Оценка:'Дополнение степени. Охарактеризуйте действие после 得.',Результат:'Чем закончилось действие. Можно назвать итог или новое положение предмета.',Просьба:'Вежливое начало. Можно опустить в знакомой обстановке.',Вариант:'Одна из альтернатив. Выбирайте сопоставимые предметы или действия.'};
 const matchKey={locationAction:'place',是:'shi',有:'you',在:'ongoing',place:'zai',正在:'ongoing',的:'own',吗:'ma',呢:'ne',了:'le',不:'bu',没:'mei',没有:'mei',比:'bi',measure:'count',因为:'cause',虽然:'although',如果:'if',一边:'parallel',越:'more'};
 const readerRule=r=>map.get(r.key==='的'&&!/^[我你他她您]/.test(r.fragment)?'attr':matchKey[r.key]||r.key);
 const status=['Не изучено','Изучаю','Изучено'];
 const blank=()=>({stats:{},miss:[],last:'',run:null,filters:{},results:[]});
 let progress=blank(),warning=false,root,view;
 try{
   const saved=JSON.parse(localStorage.getItem('hanzi-grammar-v1'));
   if(saved?.stats&&Array.isArray(saved.miss)&&saved.filters&&Array.isArray(saved.results)){
     progress=saved;progress.miss=progress.miss.filter(id=>tasks.has(id));
     if(!progress.run?.ids?.length||!progress.run.ids.every(id=>tasks.has(id)))progress.run=null;
   }
 }catch{warning=true;}
 function persist(){
   try{localStorage.setItem('hanzi-grammar-v1',JSON.stringify(progress));}
   catch{warning=true;notify('Прогресс доступен только до закрытия страницы. Проверьте хранилище.');}
 }
 const stats=r=>progress.stats[r.id]??={status:0,total:0,ok:0};
 const n=node;
 const p=text=>n('p','',text);
 const muted=text=>n('p','gm-muted',text);
 function btn(text,fn,cls='gm-action'){
   const b=n('button',cls,text);b.onclick=fn;return b;
 }
 function select(title,opts,value,fn){
   const s=n('select');s.setAttribute('aria-label',title);
   for(const [k,v] of opts)s.add(new Option(v,k));s.value=value;s.onchange=()=>fn(s.value);return s;
 }
 const cn=text=>{const el=n('span','gm-cn',text);el.lang='zh';return el;};
 const go=(tab,opts={})=>push({page:'grammar',grammar:{tab,...opts}});
 const open=id=>go('rule',{id});
 const runFor=id=>go('practice',{ids:[id]});
 const link=r=>btn(r.title,()=>open(r.id),'gm-anchor');
 const level=r=>'HSK '+r.level;
 const syllables=w=>w.py.map((sy,i)=>{
   const t=['āēīōūǖ','áéíóúǘ','ǎěǐǒǔǚ','àèìòùǜ'].findIndex(set=>[...sy].some(ch=>set.includes(ch)));
   return (i&&/^[aeo]/.test(plainPinyin(sy))?"'":'')+(prefs.format==='marks'?sy:plainPinyin(sy)+(prefs.format==='numbers'?(t===-1?5:t+1):''));
 }).join('');
 const wordKeys=r=>[...new Set(r.keys.map(k=>entries.get(k)?.id).filter(Boolean))];
 const category=r=>r.cats.map(k=>cats[k]).join(' · ');
 const index=grammarData.map(r=>{
   const aliases={two:'èr',where:'nǎ',howmany:'duōshao',mei:'méi',order:'yǔxù',time:'shíjiān',count:'liàngcí',cause:'yīnwèisuǒyǐ',if:'rúguǒjiù',although:'suīrándànshì',parallel:'yībiānyībiān',more:'yuèyuè'};
   const parts=r.examples.flatMap(e=>e.tokens.filter(t=>r.keys.includes(t.z))).map(t=>t.py.join(''));
   if(aliases[r.id])parts.push(aliases[r.id]);
   const terms=[...r.form.map(x=>({Кто:'подлежащее',Действие:'глагол сказуемое',Объект:'дополнение',Признак:'прилагательное',Предмет:'существительное',Мера:'счётное слово',Роль:'именная часть сказуемого'}[x]||'')),r.title,r.sign,...r.keys,category(r),...r.form,r.id==='ma'?'вопросительное предложение частица':'',r.id==='le'?'завершённое действие аспект':'',r.id==='order'?'подлежащее сказуемое глагол дополнение svo':'',...pairs.filter(x=>x.ids.includes(r.id)).map(x=>x.title)];
   return {r,label:foldText(terms.join(' ')),py:parts.map(s=>plainPinyin(s)),more:foldText(r.info+' '+r.usage)};
 });
 function search(term){
   const q=foldText(term).replace(/[+…？?]/g,' ').trim(),keys=q.split(/\s+/);
   const py=parseQuery(q).py;
   return index.map(x=>({...x,score:!q?1:x.r.sign===q?5:py&&x.py.includes(py)?4:keys.every(k=>x.label.includes(k))?3:keys.every(k=>x.more.includes(k)||x.label.includes(k))?1:0}))
    .filter(x=>x.score).sort((a,b)=>b.score-a.score).map(x=>x.r);
 }
 function source(parent,l){
   const a=n('a','','Манчестерский университет · HSK '+l);
   a.href='https://hummedia.manchester.ac.uk/schools/salc/centres/confucius/hsk/grammarlists/hsk-'+l+'-grammar-points-list.pdf';a.target='_blank';a.rel='noopener';parent.append(a);
 }
 function page(){
   view=state.grammar={tab:'all',...state.grammar};
   root=n('section','gm');content.append(root);
   if(warning)root.append(muted('Локальные данные недоступны. Разрешите хранение в браузере.'));
   if(!grammarData.length){root.append(p('Правила пока недоступны.'),btn('Обновить',()=>location.reload()));return;}
   if(view.tab==='rule'&&map.has(view.id))return article(map.get(view.id));
   if(view.tab==='session'&&progress.run)return session();
   if(view.tab==='rule')root.append(muted('Правило недоступно. Выберите другую тему.'));
   if(!['all','levels','categories','practice'].includes(view.tab))view.tab='all';
   const head=n('h1','','Грамматика');
   head.append(btn(view.tab==='practice'?'Все правила':'Практика',()=>go(view.tab==='practice'?'all':'practice')));
   root.append(head);
   if(view.tab==='levels'||view.tab==='categories'){
     const byLevel=view.tab==='levels';
     for(const [k,v] of Object.entries(byLevel?levels:cats)){
       const items=grammarData.filter(r=>byLevel?r.level===k:r.cats.includes(k));if(!items.length)continue;
       const d=n('details'),summary=n('summary','',byLevel?'HSK '+k:v);
       d.append(summary);
       d.open=view.expanded?.includes(k)||false;
       d.ontoggle=()=>{if(root.contains(d)&&d.isConnected){view.expanded=[...new Set([...(view.expanded||[]).filter(x=>x!==k),...d.open?[k]:[]])];routes.update();}};
       if(byLevel){d.append(p(v));source(d,k);}
       d.append(btn('Практика по теме',()=>go('practice',{ids:items.map(r=>r.id)})));
       items.forEach(r=>d.append(row(r)));root.append(d);
     }
     return;
   }
   catalog(view.tab==='practice');
 }
 function row(r){
   const b=btn('',()=>open(r.id),'gm-row'),text=n('span');
   text.append(n('strong','',r.title));
   const tag=n('small','',level(r));if(stats(r).status)tag.append(n('span','',status[stats(r).status]));
   b.append(cn(r.sign),text,tag);return b;
 }
 function catalog(practice){
   const f=view.filters??={q:'',level:'',cat:'',type:'',...(!practice?progress.filters:{})};
   const selection=new Set(view.ids||[]);
   const tools=n('div','gm-tools'),input=n('input'),list=n('div','gm-list'),bar=n('div','gm-bar');
   input.type='search';input.placeholder='Найти правило или конструкцию';input.setAttribute('aria-label','Поиск правил');input.value=f.q;
   function update(){
     if(!practice){progress.filters={...f};persist();}
     draw();routes.update();
   }
   input.oninput=()=>{f.q=input.value;update();};
   const picker=(name,key,opts)=>select(name,[['',name],...Object.entries(opts)],f[key],v=>{f[key]=v;update();});
   tools.append(input,picker('Все уровни','level',{1:'HSK 1',2:'HSK 2',3:'HSK 3'}),picker('Все категории','cat',cats));
   if(practice){
     const run=progress.run;
     const resume=n('div','gm-bar');
     if(run&&!run.done)resume.append(btn('Продолжить · '+(run.at+1)+' из '+run.ids.length,()=>go('session'),'primary'));
     if(progress.miss.length)resume.append(btn('Повторить ошибки · '+progress.miss.length,()=>start([...progress.miss])));
     resume.append(btn('Сбросить прогресс',reset));
     root.append(resume);
     root.append(n('h3','','Новое занятие'),p('Отметьте нужные правила. Без отметок в занятие войдут все темы по фильтрам.'),picker('Все типы заданий','type',types));
   }
   if(!practice){
     const more=n('details','gm-more'),filters=n('summary','','Темы');
     more.append(filters);while(tools.children.length>1)more.append(tools.children[1]);
     more.append(btn('По уровням',()=>go('levels')),btn('По категориям',()=>go('categories')));
     more.open=!!(f.level||f.cat);tools.append(more);tools.classList.add('gm-simple');
   }
   root.append(tools,bar,list);
   function draw(){
     const result=search(f.q).filter(r=>(!f.level||r.level===f.level)&&(!f.cat||r.cats.includes(f.cat)));
     for(const id of selection)if(!result.some(r=>r.id===id))selection.delete(id);
     view.ids=[...selection];
     bar.replaceChildren();
     if(f.q||f.level||f.cat||f.type)bar.append(btn('Сбросить фильтры',()=>{view.filters={q:'',cat:'',level:'',type:''};if(!practice){progress.filters={};persist();}render(state);}));
     if(practice){
       const ids=[...new Set(result.filter(r=>!selection.size||selection.has(r.id)).flatMap(r=>r.exercises))].filter(id=>!f.type||tasks.get(id).type===f.type);
       const begin=btn('Начать',()=>start(ids),'primary');begin.disabled=!ids.length;bar.append(begin);
       if(!ids.length)bar.append(muted('Нет заданий. Измените фильтры.'));
     }else if(map.has(progress.last)&&!f.q)bar.append(btn('Продолжить · '+map.get(progress.last).title,()=>open(progress.last)));
     list.replaceChildren();
     if(!result.length)list.append(p('Ничего не найдено. Измените запрос или снимите фильтры.'));
     for(const r of result){
       if(!practice){list.append(row(r));continue;}
       const label=n('label','gm-check'),check=n('input');check.type='checkbox';check.checked=selection.has(r.id);
       check.onchange=()=>{if(check.checked)selection.add(r.id);else selection.delete(r.id);update();list.querySelectorAll('input')[result.indexOf(r)].focus({preventScroll:true});};
       label.append(check,r.title,cn(r.sign),muted(level(r)));list.append(label);
     }
   }
   draw();
 }
 function reset(){
   const d=modal('Очистить прогресс по грамматике?');
   d.append(p('Удалятся статусы, результаты, ошибки и текущее занятие. Заметки и тексты сохранятся.'));
   const b=n('footer');b.append(btn('Отмена',()=>d.close()),btn('Очистить',()=>{progress=blank();persist();d.close();render(state);},'primary'));d.append(b);d.showModal();
 }
 function article(r){
   const st=stats(r);st.date=Date.now();progress.last=r.id;persist();
   document.title=r.title+' · Hanzi';
   if(!stack.length)root.append(btn('Все правила',()=>go('all')));
   const layout=n('div','gm-layout'),toc=n('details','gm-toc'),main=n('article'),rail=n('div','gm-rail');
   toc.open=false;toc.append(n('summary','','Содержание'));
   layout.append(main,rail);root.append(layout);
   function section(title,parent=main){
     const box=n('section','gm-section'),head=n('h2','',title);head.tabIndex=-1;box.append(head);parent.append(box);
     toc.append(btn(title,()=>{head.focus({preventScroll:true});head.scrollIntoView({block:'start'});},'gm-anchor'));
     return box;
   }
   const top=n('div','gm-bar');
   top.append(muted(level(r)+' · рекомендовано · '+category(r)),select('Статус правила',status.map((v,i)=>[String(i),v]),String(st.status),v=>{st.status=Number(v);persist();}));
   top.append(button('Сохранить правило в заметки','bookmark',()=>personal.grammar(r)));
   main.append(top,n('h1','',r.title),p(theory.annotate(r.info)),toc);
   const structure=section('Как устроена фраза'),formula=n('div','gm-form'),detail=n('div','gm-detail');
   const ex=r.examples[0];
   const labels={是:'Связка',有:'Наличие',在:'Место',不:'Отрицание',没有:'Отрицание',吗:'Вопрос',呢:'Вопрос',什么:'Предмет',谁:'Человек',哪里:'Где',怎么:'Способ',几:'Сколько',的:'Связь',两:'Число',很:'Степень',也:'Тоже',都:'Все',会:'Навык',能:'Возможность',可以:'Разрешение',想:'Желание',要:'Намерение',正在:'Процесс',了:'Аспект',比:'Сравнение',因为:'Причина',所以:'Вывод',虽然:'Уступка',但是:'Контраст',如果:'Условие',就:'Связь',一边:'Одновременно',越:'Изменение',过:'Опыт',地:'Связь',得:'Связь',把:'Объект',被:'Пассив',才:'Позже',又:'Повтор',再:'Повтор',还是:'Выбор',或者:'Варианты',Кто:'Подлежащее',Действие:'Сказуемое',Объект:'Дополнение',Мера:'Счётное слово',Владелец:'Владелец',Описание:'Определение',Число:'Числительное'};
   function choose(i){
     const code=r.form[i],label=code.replace(/[[\]]/g,'');
     [...formula.children].forEach((b,k)=>b.setAttribute('aria-pressed',i===k));
     const note=(roles[label]||r.info)+' '+(i===0?'В этой схеме открывает фразу.':'Следует за «'+ex.groups[i-1]+'».')+(i<r.form.length-1?' Дальше идёт «'+ex.groups[i+1]+'».':'');
     detail.replaceChildren(n('strong','',theory.annotate(ex.groups[i].replace('，',''))+' · '+(labels[label]||label)),p(theory.annotate(note)));
     detail.append(audioButton(ex.groups[i],'Прослушать фрагмент'));
     if(r.id==='order')detail.append(muted(['Я','Каждый день','Изучаю','Китайский язык'][i]));
   }
   r.form.forEach((code,i)=>{
     const b=btn('',()=>choose(i),'gm-unit');b.append(cn(ex.groups[i]),n('small','',theory.reading(ex.groups[i].replace('，',''))),n('small','',labels[code]||code));
     if(code.startsWith('[')){b.classList.add('optional');b.append(n('small','','Необязательно'));}
     if(!roles[code]&&!code.startsWith('['))b.classList.add('fixed');
     formula.append(b);
   });
   detail.setAttribute('aria-live','polite');choose(0);
   detail.hidden=true;formula.addEventListener('click',()=>detail.hidden=false);
   structure.append(formula,p(ex.ru),audioButton(ex.text,'Слушать фразу',true),detail);
   const examples=section('Примеры');
   for(const e of r.examples)examples.append(example(e,r));
   section('Употребление').append(p(theory.annotate(r.usage)));
   const errors=n('details','gm-fold');errors.append(n('summary','','Типичные ошибки'));main.append(errors);
   errors.append(muted('Не подходит для этого смысла'),cn(r.bad+ex.end),muted(theory.reading(r.bad)),muted('Рекомендуемый вариант'),cn(ex.text),muted(ex.tokens.map(t=>t.py.join('')).join(' ')),p(ex.ru),p(theory.annotate(r.info)));
   const group=pairs.filter(x=>x.ids.includes(r.id)||r.id==='own'&&x.ids.includes('attr'));
   if(group.length){
     const compare=n('details','gm-fold');compare.append(n('summary','','Сравнение'));main.append(compare);
     for(const pair of group){
       compare.append(n('h3','',pair.title));
       for(const id of pair.ids){
         const item=map.get(id),box=n('div','gm-compare');
         box.append(id===r.id?n('strong','',item.title):link(item),p(item.form.map(c=>labels[c]||c).join(' + ')),p(theory.annotate(item.info)),cn(item.examples[0].text),muted(item.examples[0].tokens.map(t=>t.py.join('')).join(' ')),p(item.examples[0].ru),muted(theory.annotate(item.usage)));
         box.append(audioButton(item.examples[0].text,'Слушать пример',true));compare.append(box);
       }
     }
   }
   const more=section('Связанные правила',rail);
   if(r.id!=='order'&&!r.related.includes('order'))more.append(btn('Основа · порядок слов',()=>open('order'),'gm-anchor'));
   for(const k of r.related)if(map.has(k))more.append(link(map.get(k)));
   const keys=wordKeys(r);
   if(keys.length){
     const words=section('В словаре',rail);
     for(const k of keys){const w=entriesById.get(k);words.append(btn(w.hanzi+' · '+w.translation,()=>push({page:'grammar',word:w}),'gm-anchor'));}
   }
   const practice=section('Практика');
   if(r.exercises.length)practice.append(btn('Начать практику',()=>start(r.exercises.slice()),'primary'));
   else practice.append(muted('Для этой темы пока нет заданий.'),btn('Другие темы',()=>go('practice')));
   const missed=r.exercises.filter(id=>progress.miss.includes(id));
   if(missed.length)practice.append(btn('Повторить ошибки · '+missed.length,()=>start(missed)));
   const refs=n('details','gm-source');refs.append(n('summary','','Источники и уровень'),p('HSK 2.0 · Уровень рекомендован Hanzi с опорой на перечни HSK 1–3. Примеры и задания составлены для Hanzi.'));
   for(const l of [1,2,3])source(refs,l);
   const other=n('a','','Справочник и сведения об озвучивании');other.href='sources.txt';other.target='_blank';refs.append(other,muted(r.review+' · '+r.updated));main.append(refs);
 }
 function example(e,r){
   const box=n('div','gm-ex'),line=n('div','gm-line'),words=n('div','gm-words'),detail=n('div','gm-lookup');
   for(const t of e.tokens){
     const b=btn(t.z,()=>{
       const w=entries.get(t.z);
       detail.replaceChildren(cn(t.z),readingNode(syllables(t)));
       if(w){
         detail.append(n('span','',w.translation),audioButton(w.hanzi,'Прослушать '+t.z),personal.bookmark(w),btn('Карточка',()=>push({page:'grammar',word:w})));
         personal.syncMarks();
       }else detail.append(audioButton(t.z,'Прослушать '+t.z),muted('В Hanzi пока нет отдельной статьи.'));
       detail.append(button('Закрыть','x',()=>detail.replaceChildren()));
     },'gm-word');
     b.lang='zh';
     if(t.gap||r.keys.includes(t.z)||r.id==='order'||r.form.includes(t.z))b.classList.add('focus');
     words.append(b);if(t.comma)words.append('，');
   }
   words.append(e.end);line.append(words,audioButton(e.text,'Прослушать пример'),button('Сохранить пример в заметки','bookmark',()=>personal.sentence(e.text,e.tokens.map(t=>t.py.join('')+(t.comma?',':'')).join(' '),e.ru)));
   const py=e.tokens.map(t=>syllables(t)+(t.comma?',':'')).join(' ');
   box.append(line,readingNode(py[0].toUpperCase()+py.slice(1)+(e.end==='？'?'?':'.')),p(e.ru),detail);return box;
 }
 function related(w,parent){
   const items=grammarData.filter(r=>wordKeys(r).includes(w.id));
   if(!items.length)return;
   const box=n('section','gm-related');box.append(n('h3','','Связанные грамматические правила'));
   for(const r of items)box.append(link(r));parent.append(box);
 }
 function start(ids){
   if(!ids.length)return;
   function begin(){
     progress.run={ids,at:0,marks:{},answer:'',picked:[],gaps:[],hint:false};
     persist();go('session');
   }
   if(!progress.run||progress.run.done)return begin();
   const d=modal('Есть незавершённая практика');
   d.append(p('Новое занятие заменит текущее. Проверенные ответы останутся в статистике.'));
   const bar=n('footer');bar.append(btn('Отмена',()=>d.close()),btn('Продолжить',()=>{d.close();go('session');}),btn('Начать заново',()=>{d.close();begin();},'primary'));d.append(bar);d.showModal();
 }
 function session(){
   const s=progress.run;
   const box=n('div','gm-session');root.replaceChildren(box);
   const redraw=()=>{persist();session();};
   const clear=()=>Object.assign(s,{hint:false,answer:'',picked:[],gaps:[],review:false,checked:false});
   const score=()=>Object.values(s.marks).filter(Boolean).length;
   if(s.done){
     const missed=s.ids.filter(id=>!s.marks[id]);
     box.append(n('h1','','Занятие завершено'),p('Выполнено · '+s.ids.length+'   /   Верно · '+score()));
     if(missed.length){
       box.append(n('h3','','Стоит повторить'));
       for(const id of new Set(missed.map(id=>tasks.get(id).rule)))box.append(link(map.get(id)));
       box.append(btn('Повторить ошибки · '+missed.length,()=>start(missed),'primary'));
     }else box.append(muted('Все задания выполнены верно.'));
     box.append(btn('К практике',()=>go('practice')));return;
   }
   const t=tasks.get(s.ids[s.at]);
   if(!t){box.append(btn('К практике',()=>go('practice')));return;}
   const r=map.get(t.rule);
   box.append(muted('Задание '+(s.at+1)+' из '+s.ids.length),n('h1','',types[t.type]),p(t.prompt));
   if(t.line)box.append(cn(t.line));
   const solve=n('div','gm-solve'),bar=n('div','gm-bar');
   box.append(solve,bar);
   const frozen=s.checked||s.review;
   function mark(ok){
     if(s.checked)return;
     stopAudio();answerFeedback.sound(ok);
     s.checked=true;s.marks[t.id]=ok;
     const st=stats(r);st.total++;if(ok)st.ok++;st.date=Date.now();
     progress.miss=progress.miss.filter(id=>id!==t.id);
     if(!ok)progress.miss.push(t.id);
     redraw();
   }
   const check=btn('Проверить',()=>{
     if(!s.answer.trim())return;
     if(t.self||t.type==='fix'&&!accepted(t,s.answer)&&!accepted({...t,answers:[t.line]},s.answer)){s.review=true;redraw();}
     else mark(accepted(t,s.answer));
   },'primary');
   function change(v){s.answer=v;check.disabled=!v.trim();persist();}
   check.disabled=!s.answer.trim();
   if(t.type==='order'){
     const built=n('div','gm-built'),bank=n('div','gm-bank');
     function arrange(){
       built.replaceChildren();bank.replaceChildren();
       s.picked.forEach((k,i)=>{const b=btn(t.pieces[k],()=>{s.picked.splice(i,1);arrange();},'gm-piece');b.disabled=frozen;b.title='Вернуть слово';built.append(b);});
       t.pieces.forEach((v,i)=>{if(!s.picked.includes(i)){const b=btn(v,()=>{s.picked.push(i);arrange();},'gm-piece');b.disabled=frozen;bank.append(b);}});
       change(s.picked.map(k=>t.pieces[k]).join(''));check.disabled=s.picked.length!==t.pieces.length;
     }
     solve.append(muted('Нажмите на слово, чтобы добавить или вернуть его.'),built,bank);arrange();
     if(!frozen)solve.append(btn('Очистить',()=>{s.picked=[];arrange();}));
   }else if(t.type==='gap'){
     const bank=[...t.options];
     const needs=t.tokens.filter(x=>x.gap).map(x=>x.z);
     for(const [i,v] of needs.entries())if(needs.indexOf(v)!==i)bank.push(v);
     const used=new Set(),initial=s.gaps.map(v=>{
       const i=bank.findIndex((z,j)=>z===v&&!used.has(j));used.add(i);return i
     });
     wordBoard(solve,{task:t,bank,initial,frozen,onChange(answer,slots){
       s.gaps=slots.map(i=>bank[i]||'');change(answer)
     }});
   }else if(t.options){
     for(const opt of t.options){
       const b=btn(opt,()=>{change(opt);for(const item of solve.children)item.setAttribute('aria-pressed',item===b);},'gm-option');
       b.setAttribute('aria-pressed',s.answer===opt);b.disabled=frozen;solve.append(b);
     }
   }else{
     const input=n('textarea');input.rows=2;input.value=s.answer;input.placeholder='Ответ на китайском';input.setAttribute('aria-label',input.placeholder);input.disabled=frozen;
     input.oninput=()=>change(input.value);solve.append(input);
     if(t.self)solve.append(muted('Сравните свой перевод с образцом и оцените его самостоятельно.'));
   }
   if(!frozen){
     bar.append(check);
     const stage=Number(s.hint)||0;
     if(stage<2)bar.append(btn(stage?'Показать пример':'Подсказка',()=>{s.hint=stage+1;redraw()}));
     if(stage){
       const panel=n('div','coach-help');
       panel.setAttribute('role','status');
       const ex=r.examples[t.type==='order'||t.type==='fix'?1:0];
       const tips=t.type==='compare'?t.links.map(id=>map.get(id).info).join(' '):
         t.type==='gap'?coach.sentence({mode:'gap',rule:r.id},t)[0]:
         t.type==='order'?r.info+' '+r.form.join(' → '):r.info;
       panel.append(p(theory.annotate(tips)));
       if(stage>1)panel.append(cn(ex.text),muted(ex.tokens.map(x=>x.py.join('')).join(' ')),p(ex.ru),audioButton(ex.text,'Слушать пример',true));
       box.append(panel)
     }
   }else{
     const ok=s.marks[t.id],feedback=n('div','gm-feedback');
     feedback.setAttribute('role','status');
     if(s.checked){
       answerFeedback.mark(feedback,ok);
       if(t.type==='gap'){
         const expected=t.tokens.filter(x=>x.gap);
         solve.querySelectorAll('.wb-slot').forEach((el,i)=>answerFeedback.mark(el,s.gaps[i]===expected[i].z))
       }else if(t.options){
         solve.querySelectorAll('.gm-option').forEach((el,i)=>{
           const option=t.options[i];
           if(option===s.answer||t.answers.includes(option))answerFeedback.mark(el,t.answers.includes(option))
         })
       }else if(t.type==='order'){
         solve.querySelectorAll('.gm-built .gm-piece').forEach((el,i)=>answerFeedback.mark(el,ok||el.textContent===r.examples[0].groups[i].replace(/，/g,'')))
       }else answerFeedback.mark(solve.querySelector('textarea'),ok)
     }
     feedback.append(n('h3','',!s.checked?'Самопроверка':ok?'✓  Верно':'×  Стоит повторить'),p(theory.annotate(t.answers.join(' / '))),p(theory.annotate(s.checked&&!ok?answerFeedback.explain(t,s.answer):t.explain)));
     if(/\p{Script=Han}/u.test(t.answers[0]))feedback.append(audioButton(t.answers[0],'Слушать ответ',true));
     if(!s.checked)feedback.append(muted('Другие формулировки возможны. Проверьте смысл и порядок слов.'),btn('Мой ответ верный',()=>mark(true),'primary'),btn('Нужно повторить',()=>mark(false)));
     else feedback.append(btn(s.at+1===s.ids.length?'Завершить':'Далее',()=>{
       clear();if(++s.at>=s.ids.length){s.done=true;progress.results.push({date:Date.now(),ok:score(),total:s.ids.length,answers:{...s.marks}});}
       redraw();window.scrollTo(0,0);
     },'primary'),btn('Попробовать ещё',()=>{clear();redraw();}));
     box.append(feedback);
   }
   box.append(btn(frozen?'К правилу · '+r.title:'Посмотреть теорию',()=>open(r.id),'gm-anchor'),btn('К выбору заданий',()=>go('practice'),'gm-anchor'));
 }
 return {page,related,readerRule,open,runFor,search};
})();
