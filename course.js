'use strict';
const course=(()=>{
 const T=training, word=k=>T.keys.get(k), G=grammarStudy;
 const kind={pairs:'Сопоставление',gap:'Пропуски',order:'Конструктор',dictation:'Диктант',fix:'Исправление',pyPick:'Чтение',pyFix:'Исправьте пиньинь',pyMissing:'Слог'};
 const text=q=>q.mode==='gap'&&q.alt?alternate(q.rule):G.tasks.get(q.rule+'-'+(q.mode==='dictation'?'order':q.mode));
 const second={ne:'呢',shi:'是',who:'谁',order:'来',zai:'在',how:'怎么',own:'的',count:'杯',howmany:'多少',what:'什么',ma:'吗',mei:'没有',time:'明天',early:'就',ongoing:'在',hui:'会',guo:'过',cause:'因为 所以'};
 function alternate(rule){
   const ex=G.map.get(rule).examples[2],missing=second[rule].split(' ');
   const tokens=ex.tokens.map(t=>({...t,gap:missing.includes(t.z)}));
   const options=[...missing,...['吗','也','的','本','是','在'].filter(x=>!ex.text.includes(x)).slice(0,3)];
   return {...G.tasks.get(rule+'-gap'),prompt:'Заполните пропуски по смыслу. '+ex.ru,tokens,end:ex.end,answers:[ex.text],options}
 }
 const excluded=new Set(["你好", "东西", "多少", "个", "后面", "看见", "朋友", "前面", "谁", "水果", "喂", "小姐", "哪儿", "一点儿", "子", "识", "觉", "欢"]);
 const canHear=k=>!excluded.has(word(k).hanzi)&&hasRecording(word(k).hanzi,word(k).alternate?'-'+word(k).pinyinNumbered:'');
 function create(k,mode,dir,rule,group,alt=false){
   const q=T.make(k,0,'card',{dir:'ru'});
   Object.assign(q,{mode,dir,rule,group,options:[],skill:mode.startsWith('py')?'py':mode==='dictation'||dir.startsWith('sound')?'ear':mode==='pairs'?'match':'grammar'});
   if(mode==='pairs'){q.right=T.shuffle([...group]);if(q.right.every((k,i)=>k===group[i]))q.right.push(q.right.shift())}
   if(mode==='pyPick')q.bank=T.make(k,0,'choice').options;
   if(['order','dictation','fix'].includes(mode)){
     const t=G.tasks.get(rule+'-order');q.bank=T.shuffle([...t.pieces]);
     if(G.accepted(t,q.bank.join('')))q.bank.reverse()
   }
   if(mode==='gap'){q.alt=alt;q.bank=T.shuffle([...text(q).options])}
   return q
 }
 function repeat(q,change=false){
   if(change&&q.mode==='choice')return {...T.make(q.k,0,'choice',{dir:q.dir==='ru'?'zh':'ru'}),resolves:q.skill};
   
   if(change&&q.mode==='pyPick')return T.make(q.k,0,'py',{dir:'strict'});
   return kind[q.mode]?create(q.k,q.mode,q.dir,q.rule,q.group,q.alt):T.make(q.k,0,q.mode,q)
 }
 function tasks(l){
   const {ids,rule,id}=l;
   // Shift the skill assigned to each word when revisiting a lesson.
   const last=T.db.log.findLast(e=>e.rule===rule&&e.mode==='gap');
   const alt=!!last&&!last.alt;
   const previous=T.db.run?.lesson===id?T.db.run.tasks[0].k:null;
   const shuffled=T.shuffle([...ids]);
   if(shuffled[0]===previous)shuffled.push(shuffled.shift());
   const [a,b,c,d]=shuffled;
   const multi=shuffled.find(k=>word(k).tones.length>1);
   const pair=new Set(ids.map(k=>word(k).pinyinNumbered)).size<4?'ru':['ru','py','soundZh','soundRu'][(id-1+Number(alt))%4];
   const py=alt?'pyPick':id%3===2?'pyFix':multi&&id%3===0?'pyMissing':'pyPick';
   const example=G.map.get(rule).examples[0].text;
   const anchor=ids.find(k=>example.includes(word(k).hanzi))||ids[0];
   const list=[T.make(a,0,'choice',{dir:alt?'zh':'ru'}),
     create(anchor,'gap','grammar',rule,undefined,alt),
     T.make(b,0,'tone',{dir:'all'}),
     T.make(c,0,'choice',{dir:alt?'ru':'zh'}),
     create(a,'pairs',pair.startsWith('sound')&&!ids.every(canHear)?'ru':pair,undefined,shuffled),
     create(py==='pyMissing'?multi:d,py,'strict')];
   const dictation=(id+Number(alt))%3===0&&hasRecording(example);
   const heard=[c,b,d,a].find(canHear);
   if(!dictation&&heard)list.push(T.make(heard,0,'ear',{dir:['hear','spell','py','tone'][(id+Number(alt))%4]}));
   if(id>1){
     const past=syllabus[id-2].ids;
     list.push(T.make(past[(id+Number(alt))%4],0,'choice',{dir:'zh'}))
   }
   // Dictation and the sentence builder share a source. Show it only once.
   const fix=['count','howmany','shi','how','own','hui','ongoing','time','mei'].includes(rule);
   list.push(create(anchor,dictation?'dictation':fix&&!alt?'fix':'order',dictation?'sound':'grammar',rule));
   const simple=shuffled.find(k=>word(k).hanzi.length===1);
   if(id%2===0&&simple)list.push(T.make(simple,0,'ink',{dir:id<7?'trace':'memory'}));
   else list.push(T.make(a,0,'py',{dir:'strict'}));
   return list
 }
 function current(){return syllabus.find(l=>!T.db.completed?.[l.id])}
 function open(l,begin){begin(tasks(l),false,l.id)}
 function home(root,{el,btn,block,note,begin,go}){
   const d=T.db,r=d.run,active=r&&!r.done,cur=active?syllabus[r.lesson-1]:current();
   const hero=el('launch'),info=el('intro');
   info.append(
     el('welcome',cur?.title||(active?'Незавершённое занятие':'Все уроки пройдены'),'h2'));
   hero.append(info,btn(!cur&&!active?'К повторению':active||d.completed&&Object.keys(d.completed).length?'Продолжить обучение':'Начать обучение',()=>active?go('run'):cur?open(cur,begin):go('review'),'main'));
   root.append(hero);
   chapters.forEach(([name,desc],i)=>{
     const section=el('chapter'),rows=syllabus.filter(l=>l.c===i),n=rows.filter(l=>d.completed?.[l.id]).length;
     const head=el('head'),p=node('progress');p.max=rows.length;p.value=n;p.setAttribute('aria-label',name);
     head.append(el('cap','Глава '+String(i+1).padStart(2,'0')),p);
     section.append(head,el('welcome',name,'h2'));section.setAttribute('aria-description',desc);
     for(const l of rows){
       const resume=active&&r.lesson===l.id,done=d.completed?.[l.id];
       const row=btn('',()=>resume?go('run'):open(l,begin),'lesson');
       row.append(el('index',String(l.id).padStart(2,'0')),el('topic',l.title),el('lex',l.seq),el('state',resume?'Продолжить':done?'✓ Пройдено':cur===l?'Начать →':'→'));
       if(done&&!resume)row.classList.add('completed');
       if(l===cur)row.classList.add('current');section.append(row)
     }
     root.append(section)
   })
 }
 function exercise(ctx){
   const {q,box,controls,extra,el,btn,note,block,actions,finish,next,redraw,skip}=ctx,m=q.mode,w=word(q.k),t=text(q);
   const sound=(s,label='Слушать')=>audioButton(s,label,true,{local:true,onFail:skip});
   const han=s=>el('phrase',s);
   const button=(label,fn)=>{const b=btn(label,fn,'main');actions.primary=b;controls.append(b);return b};
   if(!q.g&&q.dir.startsWith('sound'))extra.append(btn('Нет звука · пропустить',skip));
   if(q.g){
     if(m==='pyPick')answerFeedback.choices(box,q);
     if(m==='gap')wordBoard(box,{task:t,bank:q.bank,initial:q.slots||q.picked,frozen:true});
     const detail=t?(q.g===1?answerFeedback.explain(t,q.answer):t.explain):q.info;
     answerFeedback.panel(box,q.g>1,q.g===1?'Стоит повторить':'Верно',detail);
     if(t){
       const ex=G.map.get(q.rule).examples[m==='gap'?(q.alt?2:1):0];
       box.append(han(t.answers[0]),el('reading',ex.tokens.map(t=>t.py.join('')+(t.comma?',':'')).join(' ')),note(ex.ru),block(audioButton(t.answers[0],'Слушать',true),btn('Открыть правило',()=>push({page:'grammar',grammar:{tab:'rule',id:q.rule}}))));
     }else if(m==='pairs'){
       for(const k of q.group){const z=word(k);box.append(block(z.hanzi+' · '+z.pinyin+' — '+z.translation,audioButton(z.hanzi)))}
     }else box.append(han(w.hanzi),el('reading',w.pinyin),note(w.translation),audioButton(w.hanzi,'Слушать',true));
     if(t&&m!=='gap'&&q.g===1)box.append(note('Ваш вариант · '+theory.annotate(q.answer)));
     button('Продолжить',next);return
   }
   if(m==='pairs'){
     const audio=q.dir.startsWith('sound'),grid=el('pairs'),matched=q.matched??=[];
     const ok=button('Проверить',()=>finish(!q.missed,q.missed?'Проверьте пары, в которых возникли трудности.':'Все пары совпали.'));
     const msg=note('');msg.role='status';
     box.append(note('Соедините пары'),grid,msg);
     const buttons=[[],[]];
     function paint(){
       buttons.forEach((a,i)=>a.forEach(([b,k])=>{b.disabled=matched.includes(k);b.setAttribute('aria-pressed',q['side'+i]===k);b.classList.toggle('matched',b.disabled);if(b.disabled)answerFeedback.mark(b,true)}));
       ok.disabled=matched.length!==q.group.length;T.save()
     }
     function choose(i,k){
       delete msg.dataset.result;
       for(const [button,id] of buttons.flat())if(!matched.includes(id))delete button.dataset.result;
       q['side'+i]=k;msg.textContent='';
       if(q.side0&&q.side1){
         const same=q.side0===q.side1;
         answerFeedback.mark(msg,same);
         buttons.forEach((col,i)=>answerFeedback.mark(col.find(([,id])=>id===q['side'+i])[0],same));
         if(!audio||i===1)answerFeedback.sound(same);
         if(same){matched.push(q.side0);msg.textContent='Верно · '+matched.length+' из '+q.group.length}
         else{q.missed=true;q.k=q.side0;const z=word(q.side0);msg.textContent='Проверьте пару. '+z.hanzi+' · '+z.pinyin+' — '+z.translation+'.'}
         q.side0=q.side1=null
       }
       paint()
     }
     for(const [i,ids] of [q.group,q.right].entries()){
       const col=el('column');grid.append(col);
       ids.forEach((k,j)=>{
         const z=word(k),b=i===0&&audio?sound(z.hanzi,'Звук '+(j+1)):btn(i===0||q.dir==='soundZh'?z.hanzi:q.dir==='py'?z.pinyin:z.translation,()=>choose(i,k));
         if(i===0&&audio)b.addEventListener('click',()=>choose(i,k));
         buttons[i].push([b,k]);col.append(b)
       })
     }
     paint();return
   }
   if(m==='pyPick'){
     box.append(note('Выберите пиньинь'),han(w.hanzi));
     const b=button('Проверить',()=>finish(q.answer===q.k,q.answer===q.k?'':word(q.answer).pinyin+' — чтение '+word(q.answer).hanzi));
     b.disabled=!q.answer;
     box.append(block(...q.bank.map(k=>{const a=btn(word(k).pinyin,()=>{q.answer=k;redraw()});a.setAttribute('aria-pressed',q.answer===k);return a})));return
   }
   if(m==='pyFix'||m==='pyMissing'){
     const missing=m==='pyMissing',prefix=w.syllables.slice(0,-1).join(' ');
     box.append(note(missing?'Введите последний слог с тоном':'Исправьте ошибку в тоне'),han(w.hanzi),el('reading',missing?prefix+' ___':w.pinyinNumbered.replace(/[1-5]/,x=>x==='1'?'4':'1')));
     const input=node('input','tr-answer');input.value=q.answer;input.placeholder='Пиньинь с тонами';input.setAttribute('aria-label',input.placeholder);input.maxLength=80;input.autocomplete='off';
     const b=button('Проверить',()=>finish(...T.check({...q,answer:(missing?prefix+' ':'')+q.answer})));
     input.oninput=()=>{q.answer=input.value;b.disabled=!q.answer.trim();T.save()};input.oninput();
     input.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)b.click()};box.append(input);return
   }
   const gap=m==='gap',listen=m==='dictation';
   if(listen)box.append(note('Соберите услышанное предложение'),sound(t.answers[0]));
   else box.append(note(gap?'Вставьте пропущенные слова':m==='fix'?'Исправьте предложение':'Соберите предложение'),el('sentence',G.map.get(q.rule).examples[gap?(q.alt?2:1):0].ru));
   if(m==='fix')box.append(han(t.line));
   const check=button('Проверить',()=>finish(G.accepted(t,q.answer),''));
   const clear=btn('Очистить',()=>board.clear());
   const board=wordBoard(box,{task:t,bank:q.bank,initial:q.slots||q.picked,onChange(answer,slots){
     q.answer=answer;q.slots=slots;check.disabled=!answer;clear.disabled=slots.every(i=>i<0);T.save()
   }});
   actions.nums=board.tiles;
   extra.append(clear);
   const update=fn=>()=>{fn();redraw()};
   if(!listen)extra.append(btn('Подсказка',update(()=>{q.hints=['Правило']})));
   if(q.hints.length)box.append(note(theory.annotate(t.explain)))
 }
 return {kind,home,open,repeat,current,exercise,tasks,canHear}
})();
