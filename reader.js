'use strict';
const reader=(()=>{
  const limit=3000,draftKey='hanzi-reader-input',key='hanzi-reader-v1',han=/\p{Script=Han}/u;
  const tips={每天:'Каждый день',银行:'Банк',正在:'Как раз сейчас, в процессе',比:'По сравнению с',还:'Ещё, всё ещё',没有:'Нет, не иметь, не сделать',吃饭:'Есть, принимать пищу',因为:'Потому что',所以:'Поэтому',虽然:'Хотя',但是:'Но',如果:'Если',就:'Тогда, сразу',一边:'С одной стороны, одновременно',越:'Чем… тем…',星期五:'Пятница',音乐:'Музыка',快乐:'Радостный',长大:'Вырастать',重要:'Важный',重复:'Повторять',还书:'Возвращать книгу',了解:'Понимать, знать о чём-либо'};
  const tabs=['Слово','Перевод','Грамматика','Лексика'];
  let root,panel,body,toolbar,area,editor,field,status,submit,counter,editing,worker,task;
  let doc,draft,active,mode,format,marks,spoken,tab,opened,custom,ready,translationStatus='',focusRule;
  let selected=new Set(),filter='all',sort='first',shown=new Set(),nodes=[],sentenceNodes=[],matches,lexicon;
  const narrow=matchMedia('(max-width: 1000px)');
  const act=(label,fn,symbol,cls='rd-act')=>{
    const b=symbol?button(label,symbol,fn,cls):node('button',cls);
    b.append(label);b.onclick=fn;b.type='button';return b;
  };
  function select(label,choices,value,change){
    const s=node('select');s.setAttribute('aria-label',label);
    for(const [k,v] of Object.entries(choices))s.add(new Option(v,k));
    s.value=value;s.onchange=()=>change(s.value);return s;
  }
  const note=t=>node('p','rd-note',t);
  const word=w=>w?.entry?(w.alt?alternateEntries.get(w.z):entriesById.get(w.entry)):null;
  const hint=w=>w.z==='还'&&w.py?.[0]==='huán'?'Возвращать':tips[w.z];
  const current=()=>doc.tokens[active],sentence=()=>doc.sentences[current().sid];
  function pin(w,speech=spoken){
    const seq=speech?w.spoken:w.py;
    if(!seq?.length||seq.some(x=>!x))return '';
    return seq.map((sy,i)=>{
      const t=['āēīōūǖ','áéíóúǘ','ǎěǐǒǔǚ','àèìòùǜ'].findIndex(set=>[...sy.toLowerCase()].some(c=>set.includes(c)));
      const out=format==='marks'?sy:plainPinyin(sy)+(format==='numbers'?(t<0?5:t+1):'');
      return (i&&/^[aeo]/.test(plainPinyin(out))?"'":'')+out;
    }).join('');
  }
  function saveInput(){
    try{localStorage.setItem(draftKey,draft);}catch{notify('Недостаточно места для черновика.');}
  }
  function saveDraft(){
    try{
      saveInput();
      const result=doc&&{...doc,sentences:doc.sentences.map(({words,...s})=>s)};
      localStorage.setItem(key,JSON.stringify({doc:result,wholeText:true,translationVersion:3,custom,mode,format,spoken,marks,active,tab,opened,shown:[...shown],visibility:prefs.visibility,baseFormat:prefs.format}));
    }catch{notify('Не удалось сохранить черновик на устройстве.');}
  }
  function load(){
    const old=read('reader-v1',{})||{};
    const saved=old.doc;
    doc=saved&&Array.isArray(saved.tokens)&&Array.isArray(saved.sentences)&&Array.isArray(saved.rules)&&Array.isArray(saved.paragraphs)&&saved.tokens.some(w=>w?.zh)?saved:null;
    draft=doc?.raw||'';
    try{draft=localStorage.getItem(draftKey)??draft;}catch{}
    if(doc){
      for(const s of doc.sentences){s.words=[];if(old.translationVersion!==3)s.ru=null;if(!s.ru&&han.test(s.raw))s.ru=phrases.lookup(s.raw)}
      for(const w of doc.tokens)doc.sentences[w.sid].words.push(w);
    }
    mode=old.visibility===prefs.visibility&&['always','hidden','reveal','parallel'].includes(old.mode)?old.mode:prefs.visibility;
    format=old.baseFormat===prefs.format&&['marks','numbers','plain'].includes(old.format)?old.format:prefs.format;
    marks=!!old.marks;spoken=!!old.spoken;custom=old.custom||{};
    active=doc?.tokens[old.active]?.zh?old.active:doc?.tokens.find(w=>w.zh)?.id;
    tab=tabs[old.tab]?old.tab:0;opened=old.opened??!narrow.matches;
    if(doc&&!old.wholeText){tab=1;mode='parallel';opened=false}
    selected.clear();shown=new Set(Array.isArray(old.shown)?old.shown:[]);focusRule=null;filter='all';sort='first';translationStatus='';
  }
  function leave(){
    if(!root)return;
    worker?.terminate();worker=null;task?.abort();task=null;
    document.removeEventListener('keydown',escape);
    root=panel=body=toolbar=area=editor=field=status=submit=counter=editing=null;
    doc=null;nodes=[];sentenceNodes=[];lexicon=null;matches=null;
  }
  function escape(e){if(e.key==='Escape'&&!$('dialog[open]')&&opened&&doc)toggle(false);}
  function page(){
    try{load();}catch{doc=null;draft=typeof draft==='string'?draft:'';mode=prefs.visibility;format=prefs.format;custom={};}
    root=node('section','reader');content.append(root);
    document.addEventListener('keydown',escape);
    const local=root;ready='checking';
    readerMedia.available().then(value=>{
      if(root!==local)return;ready=value;
      if(doc){drawPanel();renderText();if(mode==='parallel')autoTranslate()}
    });
    try{layout();}catch{doc=null;layout();status.textContent='Сохранённый разбор повреждён. Повторите анализ.';}
  }
  function layout(){
    root.replaceChildren();root.classList.toggle('has-doc',!!doc);
    const header=node('header','rd-head'),h=node('h1','','Разбор текста');
    header.append(h);root.append(header);
    editor=node('div','rd-editor');root.append(editor);
    field=node('textarea');field.lang='zh';field.rows=7;field.spellcheck=false;
    field.placeholder='Введите или вставьте китайский текст…';field.setAttribute('aria-label','Китайский текст');field.value=draft;
    counter=node('span','rd-note');status=node('p','rd-note');status.setAttribute('role','status');
    const controls=node('div','rd-controls');
    submit=act(doc?'Обновить разбор':'Разобрать текст',()=>analyze(),null,'primary');
    const clear=act('Очистить',()=>{
      worker?.terminate();worker=null;stopAudio();task?.abort();task=null;
      try{localStorage.removeItem(key);localStorage.removeItem(draftKey);}catch{notify('Не удалось удалить локальную копию.');}
      doc=null;draft='';custom={};selected.clear();shown.clear();nodes=[];sentenceNodes=[];lexicon=null;matches=null;
      area=panel=body=toolbar=editing=null;layout();field.focus();
    },'trash-2');
    controls.append(counter,clear,submit);
    editor.append(field,controls,status);
    function validate(){
      const size=[...draft].length;
      const error=size>limit?'Сократите текст до '+limit+' символов.':draft.trim()&&!han.test(draft)?'Добавьте китайские иероглифы.':'';
      counter.textContent=size>=limit*.9?size+' / '+limit:'';
      status.textContent=error||(doc&&draft!==doc.raw?'Текст изменён. Обновите разбор, чтобы увидеть изменения.':'');
      submit.disabled=!!error||!draft.trim();clear.disabled=!draft&&!doc;
    }
    field.oninput=()=>{draft=field.value;validate();saveInput();};validate();
    if(!doc)return;
    editor.hidden=draft===doc.raw;
    editing=act('Изменить текст',()=>{
      editor.hidden=!editor.hidden;
      if(!editor.hidden){if(narrow.matches)toggle(false);field.focus();}
      else if(draft!==doc.raw){editor.hidden=false;status.textContent='Обновите разбор или верните исходный текст.';}
    },'edit');
    header.append(editing,act('Копировать',copyMenu,'copy'));
     editor.append(act('Вернуть исходный текст',()=>{draft=doc.raw;saveDraft();layout();}));
    toolbar=node('div','rd-toolbar');
    const grid=node('div','rd-grid');
    area=node('div','rd-area');panel=node('section','rd-panel');
    panel.setAttribute('aria-label','Информация о тексте');grid.append(area,panel);
    root.append(toolbar,grid);
    const foot=node('div','rd-foot');
    foot.append(note('Перевод выполняется на устройстве. При первом разборе может потребоваться загрузка около 62 МБ. Возможны ошибки.'));
    root.append(foot);
    prepare();drawTools();renderText();drawPanel();
  }
  function analyze(changes={},offset=null){
    if(worker)return;
    const raw=offset===null?draft:doc.raw;
    if(!raw.trim()||!han.test(raw)||[...raw].length>limit)return;
    stopAudio();task?.abort();task=null;
    const wait=node('div','rd-wait','Выполняется разбор…');
    root.prepend(wait);root.setAttribute('aria-busy','true');
    field.disabled=true;submit.disabled=true;
    function close(){
      clearTimeout(timer);
      for(const el of root.children)el.inert=false;
      worker?.terminate();worker=null;wait.remove();root.removeAttribute('aria-busy');field.disabled=false;submit.disabled=false;
    }
    for(const el of root.children)if(el!==wait)el.inert=true;
    wait.append(act('Отменить',close));wait.lastChild.focus();
    const data={raw,custom:changes,entries:allEntries.map(w=>[w.hanzi,{id:w.id,pos:w.partOfSpeech,py:w.syllables,alt:alternateEntries.get(w.hanzi)?.syllables}])};
    const complete=e=>{
        close();
        if(doc?.raw===raw)for(const line of e.data.sentences){
          const prior=doc.sentences[line.id];
          if(prior?.raw===line.raw&&prior.ru)line.ru=prior.ru;
        }
        doc=e.data;custom=changes;
        for(const line of doc.sentences)if(!line.ru&&han.test(line.raw))line.ru=phrases.lookup(line.raw);
        active=(doc.tokens.find(w=>w.zh&&offset!==null&&w.start<=offset&&w.end>offset)||doc.tokens.find(w=>w.zh)).id;
        if(offset===null)mode='parallel';
        tab=offset===null?1:0;opened=offset!==null;focusRule=null;translationStatus='';
        selected.clear();shown.clear();sort='first';filter='all';
        if(offset===null)window.scrollTo(0,0);
        layout();saveDraft();
        if(mode==='parallel')autoTranslate();
        if(offset!==null)nodes[active]?.scrollIntoView({block:'nearest'});
      };
    let instance,timer;
    function fallback(){
      if(instance&&instance!==worker)return;
      try{complete({data:parseHanziText(data)})}
      catch{close();status.textContent='Не удалось разобрать текст. Попробуйте разделить его на абзацы.';}
    }
    try{
      instance=worker=new Worker('reader-worker.js?v=3');
      timer=setTimeout(fallback,5000);
      instance.onmessage=e=>{clearTimeout(timer);if(worker===instance)complete(e)};
      instance.onerror=e=>{e.preventDefault?.();clearTimeout(timer);fallback()};
      instance.onmessageerror=fallback;
      instance.postMessage(data);
    }catch{fallback()}
  }
  function prepare(){
    for(const r of doc.rules){
      const rule=grammarPage.readerRule(r);
      if(rule&&!r.info){r.info=rule.info;r.title=rule.title;r.scheme=rule.form.join(' + ');}
    }
    matches=new Map();lexicon=new Map();
    doc.rules.forEach((r,i)=>r.ids.forEach(id=>{
      if(!matches.has(id))matches.set(id,[]);matches.get(id).push(i);
    }));
    for(const w of doc.tokens)if(w.zh){
      if(!lexicon.has(w.z))lexicon.set(w.z,{w,count:0});
      lexicon.get(w.z).count++;
    }
  }
  function drawTools(){
    toolbar.replaceChildren();
    const choice=select('Режим чтения',{always:'Текст и пиньинь',hidden:'Оригинал',reveal:'По нажатию',parallel:'Параллельный перевод'},mode,v=>{
      mode=v;if(v==='parallel'){tab=1;opened=true;autoTranslate();}
      shown.clear();refresh();
    });
    toolbar.append(choice);
    if(mode!=='hidden')toolbar.append(select('Формат пиньиня',{marks:'xuéxí',numbers:'xue2xi2',plain:'xuexi'},format,v=>{format=v;refresh();}),
      select('Произношение',{base:'Словарные тоны',speech:'В речи ≈'},spoken?'speech':'base',v=>{spoken=v==='speech';refresh();}));
    const grammar=act('Грамматика',()=>{marks=!marks;focusRule=null;refresh();},'languages');
    grammar.setAttribute('aria-pressed',marks);
    toolbar.append(grammar,readerMedia.listen(doc.sentences.filter(s=>han.test(s.raw)),'Слушать всё',highlight),act(opened?'Скрыть панель':'Перевод',()=>{if(!opened)tab=1;toggle(!opened)},'panel-left'));

    if(!opened||narrow.matches)toolbar.append(act('Лексика',()=>{tab=3;toggle(true);},'book-open'));
  }
  function highlight(sid){sentenceNodes.forEach((el,i)=>el.classList.toggle('playing',sid===i));}
  function refresh(){stopAudio();drawTools();renderText();drawPanel();saveDraft();}
  function toggle(v){opened=v;stopAudio();drawTools();drawPanel();saveDraft();}
  function renderText(){
    nodes=[];sentenceNodes=[];area.replaceChildren();
    for(const err of doc.issues)area.append(note(err));
    if(spoken)area.append(note('Приблизительные изменения тонов 一, 不 и соседних третьих тонов. В речи они зависят от пауз и группировки слов.'));
    if(mode==='parallel'&&translatable().some(s=>!s.ru)){
      if(translationStatus)area.append(note(translationStatus));
      if(task)area.append(act('Остановить перевод',()=>task.abort()));
      else if(ready==='available')area.append(act('Перевести весь текст',()=>translate(translatable().filter(s=>!s.ru))));
    }
    const paper=node('div','rd-paper');paper.lang='zh';
    for(const p of doc.paragraphs){
      const line=node('div','rd-paragraph');
      for(const id of p.ids){
        const s=doc.sentences[id],span=node('span','rd-sentence');sentenceNodes[id]=span;
        for(const w of s.words){
          if(!w.zh){span.append(w.raw);continue;}
          const el=act('',()=>choose(w.id,marks&&matches.has(w.id)?2:0),'','rd-token');
          nodes[w.id]=el;
          const ruby=node('ruby','',w.raw);
          if(mode!=='hidden'&&!(mode==='parallel'&&prefs.visibility==='hidden')){
            const rt=node('rt','',pin(w)+(w.uncertain?' ?':''));
            if((mode==='reveal'||mode==='parallel'&&prefs.visibility==='reveal')&&!shown.has(w.id))rt.style.visibility='hidden';
            ruby.append(rt);
          }
          el.append(ruby);el.setAttribute('aria-label',w.raw);
          if(marks&&matches.has(w.id))el.classList.add('marked');
          span.append(el);
        }
        line.append(span);
        if(mode==='parallel'&&han.test(s.raw)){
          const ru=node('div','rd-ru',s.ru||(task||ready==='checking'?'Переводим…':'Перевод пока недоступен'));ru.lang='ru';line.append(ru);
        }
      }
      paper.append(line);
    }
    area.append(paper);
    const missing=[...lexicon.values()].filter(x=>!word(x.w)).length;
    if(missing)area.append(act('Без статьи в Hanzi',()=>{filter='missing';tab=3;toggle(true);}));
    paint();
  }
  function paint(){
    const rule=doc.rules[focusRule];
    nodes.forEach((el,id)=>{
      el.classList.toggle('active',opened&&tab===0&&id===active);
      el.classList.toggle('in-rule',!!rule&&tab===2&&rule.ids.includes(id));
    });
  }
  function choose(id,t){
    stopAudio();active=id;tab=t;focusRule=null;opened=true;
    if(mode==='reveal'||mode==='parallel'&&prefs.visibility==='reveal'){shown.add(id);const rt=$('rt',nodes[id]);if(rt)rt.style.visibility='visible';}
    paint();drawTools();drawPanel();saveDraft();
    if(narrow.matches&&nodes[id].getBoundingClientRect().bottom>panel.getBoundingClientRect().top)nodes[id].scrollIntoView({block:'start'});
  }
  function drawPanel(){
    panel.hidden=!opened;root.classList.toggle('rd-fold',!opened);paint();
    if(!opened)return;
    const bar=node('div','rd-tabs');
    tabs.forEach((label,i)=>{
      const b=act(label,()=>{tab=i;focusRule=null;stopAudio();drawPanel();saveDraft();});
      b.setAttribute('aria-pressed',tab===i);bar.append(b);
    });
    bar.append(button('Закрыть панель','x',()=>toggle(false)));
    body=node('div','rd-body');panel.replaceChildren(bar,body);panel.scrollTop=0;
    [wordView,translationView,grammarView,vocabView][tab]();
    personal.syncMarks();
  }
  function wordView(){
    const w=current(),entry=word(w),s=sentence(),title=node('div','rd-title');
    const z=node('strong','',w.raw);z.lang='zh';title.append(z);
    if(entry){
      title.append(audioButton(entry.hanzi,'Прослушать слово',false,{suffix:w.alt?'-'+entry.pinyinNumbered:''}),personal.bookmark(entry));
    }else title.append(readerMedia.listen([{raw:w.raw}],'Слушать',highlight));
    body.append(title);
    if(mode!=='hidden'&&(mode!=='reveal'||shown.has(active)))body.append(node('div','rd-py',pin(w)||'Чтение не определено'));
    else body.append(act('Показать чтение',e=>{e.currentTarget.replaceWith(node('div','rd-py',pin(w)||'Чтение не определено'));}));
    if(w.uncertain)body.append(note('Чтение зависит от контекста.'+(w.options?.length?' Возможные варианты — '+w.options.join(', '):'')));
    if(entry){
      body.append(note([entry.partOfSpeech,entry.hsk?'HSK '+entry.hsk.level+' ('+entry.hsk.system+')':''].filter(Boolean).join(' · ')));
      const senses=lessons.sensesFor(entry).map(x=>x[0]);
      const gloss=[...new Set([entry.translation,...entry.additional,...senses].map(x=>x.toLocaleLowerCase('ru')))];
      const context=w.z==='看'&&doc.tokens[w.id+1]?.z==='书'?'Читать':w.z==='爱'&&doc.tokens[w.id+1]?.zh?'Любить':null;
      body.append(node('h3','',context||entry.translation));
      if(context)body.append(note('Возможное значение здесь'));
      const rest=gloss.filter(x=>x!==(context||entry.translation).toLowerCase());
      if(rest.length)body.append(node('p','rd-gloss',rest.join(' · ')));
      const go=act('Открыть карточку',()=>{saveDraft();push({page:'reader',word:entry});},'chevron-right','rd-go');
      body.append(go,node('div','nb-card'));personal.card(entry);
      body.append(act('Предложение в заметки',()=>saveSentence(s),'note'));
    }else{
      if(hint(w))body.append(node('h3','',hint(w)),note('Учебная подсказка Hanzi'));
      body.append(note(w.status==='unresolved'?'Не удалось уверенно распознать слово. Уточните границы.':'Это слово пока отсутствует в словаре Hanzi.'));
      body.append(act('Скопировать',()=>copyText(w.raw),'copy'),act('Предложить слово',suggestWord,'plus'));
    }
    const actions=node('div','rd-bottom');
    actions.append(readerMedia.listen([s],'Слушать предложение',highlight),act('В заметки',()=>saveSentence(s),'note'));
    const next=doc.tokens[w.id+1];
    if([...w.raw].length>1)actions.append(act('Разделить',()=>{
      const patch={...custom};let i=w.start;
      for(const ch of [...w.raw].slice(0,-1)){i+=ch.length;patch[i]=true;}
      analyze(patch,w.start);
    }));
    if(next?.zh&&[...w.raw+next.raw].length<=8)actions.append(act('Объединить с '+next.raw,()=>analyze({...custom,[w.end]:false},w.start)));
    if(Object.keys(custom).length)actions.append(act('Вернуть автоделение',()=>analyze({},w.start)));
    body.append(actions);
  }
  function grammarView(){
    const ids=matches.get(active)||[];
    body.append(note('Автоматические подсказки. Выберите фрагмент, чтобы увидеть его в тексте.'));
    if(!doc.rules.length){body.append(note('Знакомых конструкций не найдено. Можно продолжить разбор по словам.'));return;}
    const order=[...ids,...doc.rules.map((_,i)=>i).filter(i=>!ids.includes(i))];
    for(const i of order){
      const r=doc.rules[i],row=node('div','rd-rule');
      if(r.possible)row.append(note('Возможная конструкция'));
      const rule=grammarPage.readerRule(r);
      row.append(node('h3','',rule?.title||r.title),act(r.fragment,()=>{
        focusRule=i;paint();nodes[r.ids[0]]?.scrollIntoView({block:'center'});
      },null,'rd-fragment'),node('p','rd-pattern',r.scheme||rule?.form.join(' + ')),node('p','',r.info));
      if(rule)row.append(act('Правило',()=>grammarPage.open(rule.id),'book-open'),act('Практика',()=>grammarPage.runFor(rule.id)));
      body.append(row);
    }
  }
  const translatable=()=>doc.sentences.filter(s=>han.test(s.raw));
  function saveSentence(s){
    personal.sentence(s.raw,s.words.map((w,i)=>w.zh?((s.words[i-1]?.zh?' ':'')+(pin(w)||w.raw)):w.raw).join(''),s.ru||'')
  }
  function autoTranslate(){
    if(ready!=='available'||task)return;
    const lines=translatable().filter(s=>!s.ru);
    if(lines.length)translate(lines)
  }
  function wholeTranslation(){
    return doc.paragraphs.map(p=>p.ids.map(i=>{
      const s=doc.sentences[i];
      let ru=(s.ru||s.raw).trim();
      if(s.ru&&!/[.!?…]$/.test(ru)&&/[。！？!?]/.test(s.raw))ru+='.';
      return ru;
    }).join(' ')).join('\n');
  }
  function translationView(){
    const pending=translatable().filter(s=>!s.ru);
    if(translationStatus)body.append(note(translationStatus));
    if(task)body.append(act('Остановить перевод',()=>task.abort()));
    else if(pending.length&&ready!=='checking'){
      if(ready!=='available')body.append(note('Для перевода на устройстве может понадобиться загрузка языковой модели.'));
      body.append(act('Перевести весь текст',()=>translate(pending)))
    }
    if(!pending.length&&translatable().length>1){
      const translation=wholeTranslation();
      body.append(node('p','rd-whole',translation),act('Скопировать перевод',()=>copyText(translation),'copy'));
    }
    body.append(act(mode==='parallel'?'Скрыть перевод':'Показать рядом',()=>{mode=mode==='parallel'?'always':'parallel';refresh()}));
    for(const s of translatable()){
      const item=node('div','rd-translated');
      item.append(node('p','rd-cn',s.raw),node('p','rd-gloss',s.ru||(task?'Переводим…':'Перевод пока недоступен')),
        readerMedia.listen([s],'Слушать предложение',highlight),act('В заметки',()=>saveSentence(s),'note'));
      if(!s.ru&&!task&&pending.length>1&&!['checking','unavailable'].includes(ready))item.append(act('Перевести предложение',()=>translate([s])));
      body.append(item)
    }
  }
  async function translate(lines){
    if(task||!lines.length)return;
    mode='parallel';drawTools();
    const controller=task=new AbortController();
    const timer=setTimeout(()=>controller.abort(),120000);
    translationStatus=readerMedia.usesModel()?'Перевод на устройстве… При первом запуске загружается около 62 МБ.':'Переводим…';drawPanel();renderText();
    try{
      await readerMedia.translate(lines,controller.signal,(line,ru)=>{if(task!==controller||!ru.trim())return;
        line.ru=ru.trim();
        const view=sentenceNodes[line.id]?.nextElementSibling;
        if(view?.classList.contains('rd-ru'))view.textContent=line.ru;
      });
      if(task===controller){translationStatus='';ready='available'}
    }catch{
      if(task===controller&&!controller.signal.aborted)for(const s of lines)if(!s.ru)s.ru=phrases.lookup(s.raw);
      if(task===controller)translationStatus=lines.every(s=>s.ru)?'':controller.signal.aborted?'Перевод остановлен.':'Модель недоступна. Проверьте подключение и повторите попытку.';
    }finally{
      clearTimeout(timer);
      if(task===controller){task=null;renderText();drawPanel();saveDraft();}
    }
  }
  function vocabView(){
    const savedIds=journal.wordIds();
    const choices={all:'Все слова',known:'В словаре Hanzi',new:'Несохранённые',saved:'Сохранённые',hard:'Сложные',missing:'Без статьи'};
    const controls=node('div','rd-pair');
    controls.append(select('Фильтр лексики',choices,filter,v=>{filter=v;drawPanel();}),select('Порядок',{first:'По тексту',freq:'По частоте',py:'По пиньиню'},sort,v=>{sort=v;drawPanel();}));
    const list=[...lexicon.values()].filter(({w})=>{
      const rec=notebook.words.get(w.entry);
      return {all:true,known:!!word(w),new:!!word(w)&&!savedIds.has(w.entry),saved:savedIds.has(w.entry),hard:rec?.hard,missing:!word(w)}[filter];
    });
    if(sort==='freq')list.sort((a,b)=>b.count-a.count);
    if(sort==='py')list.sort((a,b)=>plainPinyin((a.w.py||[]).join('')).localeCompare(plainPinyin((b.w.py||[]).join('')),'en'));
    body.append(controls);
    const bar=node('div','rd-batch');
    const pick=onlyNew=>{
      selected=new Set(list.map(x=>word(x.w)?.id).filter(id=>id&&(!onlyNew||!savedIds.has(id))));
      drawPanel();
    };
    const save=act('Добавить · '+selected.size,bulk,'plus','rd-go');
    save.disabled=!selected.size;
    bar.append(act('Все доступные',()=>pick(false)),act('Несохранённые',()=>pick(true)),act('Снять выбор',()=>{selected.clear();drawPanel();}),save);
    body.append(bar);
    if(!list.length)body.append(note('Нет слов. Выберите другой фильтр.'));
    for(const {w,count} of list){
      const item=node('div','rd-vocab'),entry=word(w);
      if(entry){
        const check=node('input');check.type='checkbox';check.setAttribute('aria-label','Выбрать '+w.raw);check.checked=selected.has(w.entry);
        check.onchange=()=>{
          if(check.checked)selected.add(w.entry);else selected.delete(w.entry);
          save.textContent='Добавить · '+selected.size;save.disabled=!selected.size;save.setAttribute('aria-label',save.textContent);
        };
        item.append(check);
      }
      const open=act('',()=>{choose(w.id,0);nodes[w.id].scrollIntoView({block:'center'});},null,'rd-lex');
      open.append(node('strong','',w.raw),node('small','',mode==='hidden'||mode==='reveal'&&!shown.has(w.id)?'':pin(w)),
        note([entry?.translation||hint(w)||'Без статьи',entry?.hsk?'HSK '+entry.hsk.level:'',sort==='freq'?'× '+count:''].filter(Boolean).join(' · ')));
      item.append(open,entry?wordAudio(entry):audioButton(w.raw,'Прослушать слово'));
      if(entry)item.append(personal.bookmark(entry));
      body.append(item);
    }
  }
  function bulk(){
    const words=[...lexicon.values()].filter(x=>selected.has(x.w.entry)).map(x=>word(x.w));
    personal.addMany(words,()=>{selected.clear();sync()});
  }
  function copyMenu(){
    const d=modal('Копировать');
    const add=(label,get)=>d.append(act(label,()=>copyText(get(),d),'copy','line-action share'));
    const blocks=(fn,sep='')=>doc.paragraphs.map(p=>p.ids.map(id=>fn(doc.sentences[id])).join(sep)).join('\n');
    const py=s=>s.words.map((w,i)=>w.zh?((s.words[i-1]?.zh?' ':'')+(pin(w)||w.raw)):w.raw).join('');
    add('Исходный текст',()=>doc.raw);
    add('Пиньинь',()=>blocks(py));
    add('Текст и пиньинь',()=>blocks(s=>s.raw+'\n'+py(s)+'\n'));
    if(translatable().every(s=>s.ru)){
      add('Русский перевод',wholeTranslation);
      add('Текст и перевод',()=>blocks(s=>s.raw+'\n'+(s.ru||'')+'\n'));
    }else if(sentence().ru)add('Перевод предложения',()=>sentence().ru);
    add('Лексика',()=>[...lexicon.values()].map(({w})=>[w.raw,pin(w),word(w)?.translation||hint(w)].filter(Boolean).join(' — ')).join('\n'));
    if(doc.rules.length)add('Грамматические пояснения',()=>doc.rules.map(r=>[r.fragment,(r.possible?'Возможно · ':'')+r.title,r.scheme,r.info].join('\n')).join('\n\n'));
    d.showModal();
  }
  function suggestWord(){
    const d=modal('Предложить слово');
    const text=node('textarea');text.rows=4;text.placeholder='Комментарий к слову (необязательно)';text.setAttribute('aria-label','Комментарий');
    const fragment=current().raw;
    d.append(node('p','rd-cn',fragment),text,note('Скачайте файл и передайте его автору Hanzi. Автоматической отправки нет.'),act('Скачать сообщение',()=>{
      exportReport({category:'Добавление слова',fragment,description:text.value.trim()});d.close();
    },'download','primary'));
    d.showModal();
  }
  function sync(){if(doc&&opened){stopAudio();const top=panel.scrollTop;drawPanel();panel.scrollTop=top;}}
  return {page,leave,sync};
})();
