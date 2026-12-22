'use strict';
const catalog=(()=>{
  const tabs={all:'Все слова',topics:'Подборки',books:'Курс Hanzi'};
  const categories={'существительное':'Существительные','глагол':'Глаголы','прилагательное':'Прилагательные','наречие':'Наречия','местоимение':'Местоимения','числительное':'Числительные','счётное слово':'Счётные слова','предлог':'Предлоги','союз':'Союзы','частица':'Частицы','междометие':'Междометия','выражение':'Устойчивые выражения','имя собственное':'Имена собственные','морфема':'Морфемы'};
  const parts=new Map(searchableEntries.map(w=>{
    const values=new Set([w.partOfSpeech,...w.parts||[],...lessons.sensesFor(w).map(x=>x[1])].filter(Boolean));
    if(values.has('имя собственное'))values.add('существительное');
    if(values.has('модальный глагол'))values.add('глагол');
    return [w,[...values]];
  }));
  const systems=[...new Set(allEntries.map(w=>w.hsk?.system).filter(Boolean))];
  const level=(w,system)=>w.hsk?.system===system&&w.hsk?.level?String(w.hsk.level):w.hskStatus==='outside'?'outside':'unknown';
  const russian=new Intl.Collator('ru',{sensitivity:'base'});
  const latin=new Intl.Collator('en');
  const py=(a,b)=>latin.compare(a.pinyinPlain,b.pinyinPlain)||latin.compare(a.pinyinNumbered,b.pinyinNumbered)||a.id.localeCompare(b.id);
  function results(f,scope,order){
    const match=w=>(!f.pos.length||parts.get(w).some(p=>f.pos.includes(p)))&&
      (!f.levels.length||f.levels.includes(level(w,f.system)));
    const searched=!!cleanQuery(f.term);
    const found=searched?dictionarySearch.find(f.term,true,match).words:scope;
    const list=[];
    for(let w of found){
      if(!order.has(w.id))continue;
      if(!match(w)){
        if(searched||!f.pos.length)continue;
        w=alternateEntries.get(w.hanzi);
        if(!w||!match(w))continue;
      }

      list.push(w);
    }
    const rank=w=>Number(level(w,f.system))|| (level(w,f.system)==='outside'?999:1000);
    const comparators={py,reverse:(a,b)=>py(b,a),ru:(a,b)=>russian.compare(a.translation,b.translation),
      desc:(a,b)=>russian.compare(b.translation,a.translation),hsk:(a,b)=>rank(a)-rank(b),
      length:(a,b)=>[...a.hanzi].length-[...b.hanzi].length,lesson:(a,b)=>order.get(a.id)-order.get(b.id),
      date:(a,b)=>(Date.parse(b.addedAt)||0)-(Date.parse(a.addedAt)||0)};
    return list.sort((a,b)=>(comparators[f.sort]||py)(a,b)||py(a,b));
  }
  function action(text,fn,cls='cat-btn',symbol){
    const b=symbol?button(text,symbol,fn,cls):node('button',cls);
    b.append(text);b.onclick=fn;return b;
  }
  const go=catalog=>push({page:'dictionary',catalog});
  function line(title,fn,lead=''){
    const b=action('',fn,'cat-line');
    if(lead)b.append(node('span','cat-lead',lead));
    b.append(node('span','cat-name',title));
    b.insertAdjacentHTML('beforeend',icon('chevron-right'));return b;
  }
  function link(label,url){
    const a=node('a','',label);a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a;
  }
  function page(){
    const root=node('div','catalog');
    content.append(root);
    try{build(root);}catch(error){
      console.error(error);
      root.replaceChildren(node('p','','Не удалось загрузить словарь.'),action('Повторить',()=>location.reload()));
    }
  }
  function build(root){
    const f=state.catalog={tab:'all',term:'',levels:[],pos:[],system:systems[0]||'HSK 2.0',sort:'py',limit:50,selected:[],selecting:false,...state.catalog};
    if(!Object.hasOwn(tabs,f.tab))f.tab='all';
    const {topics,books,sections}=catalogData;
    const book=books.find(b=>b.id===f.book);
    const groups=sections(book);
    const lesson=groups.flatMap(s=>s.lessons).find(l=>l.id===f.lesson);
    const topic=topics.find(t=>t.id===f.topic);
    const group=topic||lesson;
    const scope=group?group.ids.map(id=>entriesById.get(id)).filter(Boolean):allEntries;
    const title=lesson?'Урок '+lesson.number+' · '+lesson.title:topic?.title||book?.title||'Словарь';
    if(f.book||f.topic){
      const parent={tab:f.tab,...(lesson?{book:f.book}:{})};
      const prev=stack.at(-1)?.catalog;
      root.append(action(lesson?book.title:tabs[f.tab],()=>{
        if(prev&&prev.tab===parent.tab&&prev.book===parent.book&&!prev.topic&&!prev.lesson)history.back();
        else go(parent);
      },'back','chevron-left'));
    }
    const h=node('h1','',title);
    root.append(h);
    document.title=title+' · Hanzi';
    if(!group&&!book){
      const bar=node('nav','cat-tabs');bar.setAttribute('aria-label','Разделы словаря');
      for(const [id,text] of Object.entries(tabs)){
        const b=action(text,()=>{if(f.tab!==id||f.book||f.topic)go({tab:id});},'cat-tab');
        if(id===f.tab)b.setAttribute('aria-current','page');
        bar.append(b);
      }
      root.append(bar);
    }
    const empty=text=>root.append(node('p','cat-note',text),action(allEntries.length?'Все слова':'Повторить',()=>allEntries.length?go({tab:'all'}):location.reload()));
    if(!allEntries.length)return empty('В словаре пока нет статей.');
    if(f.topic&&!topic||f.book&&!book||f.lesson&&!lesson)return empty('Подборка или урок недоступны. Вернитесь к списку.');
    if(f.tab==='topics'&&!topic){
      if(!topics.length)return empty('Для тематических подборок пока нет слов.');
      const grid=node('div','cat-topics');
      for(const t of topics){
        const item=line(t.title,()=>go({tab:'topics',topic:t.id}),entriesById.get(t.ids[0]).hanzi);
        item.title=t.description;grid.append(item);
      }
      root.append(grid);return;
    }
    if(f.tab==='books'&&!book){
      if(!books.length)return empty('Проверенные списки слов по учебникам пока недоступны.');
      for(const b of books){
        const row=line(b.title,()=>go({tab:'books',book:b.id}));
        root.append(row);
      }
      return;
    }
    if(book&&!lesson){
      const meta=node('p','cat-note','');
      meta.append(link(book.edition,book.url));
      root.append(meta);
      if(!groups.length)return empty('Для этого издания пока нет проверенных уроков.');
      for(const s of groups){
        root.append(node('h3','cat-section',s.part+' · '+s.title));
        for(const l of s.lessons)root.append(line(l.title,()=>go({tab:'books',book:f.book,lesson:l.id}),'Урок '+l.number));
      }
      return;
    }
    if(lesson){
      const note=node('p','cat-note','');
      note.append(link('Программа Hanzi',lesson.source));root.append(note);
    }
    if(!scope.length)return empty('В этом списке пока нет доступных слов.');
    browse(root,f,scope,group);
  }
  function browse(root,f,scope,group){
    const order=new Map(scope.map((w,i)=>[w.id,i]));
    const tools=node('div','cat-tools'),box=node('div','cat-search'),input=node('input');
    input.placeholder=group?'Поиск в списке':'Поиск в словаре';
    input.setAttribute('aria-label',input.placeholder);input.maxLength=120;input.value=f.term;
    const clear=button('Очистить поиск','x',()=>{input.value='';input.oninput();input.focus();});
    box.innerHTML=icon('search');box.append(input,clear);
    const panel=node('div','cat-panel');
    const filters=action('Фильтры',()=>{f.open=!f.open;expand();routes.update();},'cat-btn','filter');
    function expand(){panel.hidden=!f.open;filters.setAttribute('aria-expanded',!!f.open);}
    expand();
    const sort=node('select');sort.setAttribute('aria-label','Сортировка');
    const sorts={py:'Пиньинь · A–Z',reverse:'Пиньинь · Z–A',ru:'Перевод · А–Я',desc:'Перевод · Я–А',hsk:'Уровень HSK',length:'Число иероглифов'};
    if(group?.ordered)sorts.lesson='Порядок урока';
    if(scope.some(w=>w.addedAt))sorts.date='Сначала новые';
    for(const [id,label] of Object.entries(sorts))sort.add(new Option(label,id));
    sort.value=f.sort;sort.onchange=()=>{f.sort=sort.value;draw();};
    input.oninput=()=>{f.term=input.value;draw();};
    tools.append(box,filters,sort);
    const chips=node('div','cat-chips'),bar=node('div','cat-bar');
    const rows=node('div','rows'),more=action('Показать ещё',loadMore,'secondary cat-more');
    const select=action('Выбрать',toggleSelection,'cat-link');
    const save=action('Сохранить',()=>{
      const chosen=new Set(f.selected);
      personal.addMany(f.selecting?list.filter(w=>chosen.has(w.id)):scope,()=>{
        f.selecting=false;f.selected=[];draw(false);routes.update();
      });
    },'cat-link');
    bar.append(select,save);
    root.append(tools,panel,chips,learning.library(()=>f.selecting?list.filter(w=>f.selected.includes(w.id)):list),bar,rows,more);
    let list=[];
    const fields=[];
    const available=new Set([...parts.values()].flat());
    const options={pos:Object.fromEntries([...available].map(id=>[id,categories[id]||id]).sort((a,b)=>a[1].localeCompare(b[1],'ru'))),levels:{}};
    if(systems.length>1){
      const system=node('select');system.setAttribute('aria-label','Версия HSK');
      systems.forEach(s=>system.add(new Option(s,s)));
      system.value=f.system;system.onchange=()=>{f.system=system.value;f.levels=[];pageRefresh();routes.update();};
      panel.append(system);
    }
    function pageRefresh(){root.replaceChildren();build(root);}
    for(const l of [...new Set(allEntries.map(w=>level(w,f.system)))].filter(Number).sort((a,b)=>a-b))options.levels[l]='HSK '+l;
    Object.assign(options.levels,{outside:'Вне HSK',unknown:'Уровень неизвестен'});
    function toggle(key,id){
      f[key]=f[key].includes(id)?f[key].filter(x=>x!==id):[...f[key],id];draw();
    }
    for(const key of ['levels','pos']){
      const block=node('div','cat-options');
      block.append(node('strong','',key==='levels'?f.system:'Части речи'));
      for(const [id,label] of Object.entries(options[key])){
        const b=action(label,()=>toggle(key,id),'cat-option');
        block.append(b);fields.push({b,key,id});
      }
      panel.append(block);
    }
    function reset(){f.pos=[];f.levels=[];draw();}
    function selection(){
      select.textContent=f.selecting?'Отмена':'Выбрать';
      save.hidden=!group&&!f.selecting;
      save.disabled=f.selecting&&!f.selected.length;
      save.textContent=f.selecting?'Сохранить · '+f.selected.length:'Сохранить все';
      bar.classList.toggle('selecting',f.selecting);
    }
    function rowFor(w){
      const row=wordRow(w),open=$('.open-entry',row);
      $('.labels',row).remove();
      const actions=node('div','cat-actions');
      if(f.selecting){
        const mark=node('span','cat-box');mark.innerHTML=icon('check');actions.append(mark);
        $('.nb-mark',row).remove();
        open.setAttribute('aria-label','Выбрать · '+w.hanzi);
        function paint(){
          const checked=f.selected.includes(w.id);
          open.setAttribute('aria-pressed',checked);row.classList.toggle('chosen',checked);
        }
        open.onclick=()=>{
          f.selected=f.selected.includes(w.id)?f.selected.filter(id=>id!==w.id):[...f.selected,w.id];
          paint();selection();routes.update();
        };
        paint();
      }else actions.append(audioButton(w.hanzi,'Прослушать '+w.hanzi,false,{suffix:w.alternate?'-'+w.pinyinNumbered:''}),
        $('.nb-mark',row));
      row.append(actions);if(!f.selecting)learning.maskRow(row,w);return row;
    }
    function draw(resetLimit=true){
      stopAudio();
      if(resetLimit)f.limit=50;
      clear.hidden=!input.value;
      chips.replaceChildren();
      for(const {b,key,id} of fields){
        const active=f[key].includes(id);
        b.setAttribute('aria-pressed',active);
        if(active){
          const label=options[key][id],chip=action(label,()=>toggle(key,id),'cat-chip','x');
          chip.setAttribute('aria-label','Убрать · '+label);chips.append(chip);
        }
      }
      if(chips.childElementCount)chips.append(action('Сбросить фильтры',reset,'cat-link'));
      list=results(f,scope,order);
      const ids=new Set(list.map(w=>w.id));
      f.selected=f.selected.filter(id=>ids.has(id));
      selection();
      rows.replaceChildren(...list.slice(0,f.limit).map(rowFor));
      if(!list.length){
        const msg=node('div','cat-empty','Совпадений нет. Измените запрос или снимите фильтры.');
        msg.append(action('Показать все слова',()=>{f.term=input.value='';reset();},'cat-link'));rows.append(msg);
      }
      more.hidden=list.length<=f.limit;
      personal.syncMarks();
      if(resetLimit)routes.update();
    }
    function loadMore(){const index=f.limit;f.limit+=50;draw(false);routes.update();rows.children[index]?.querySelector('.open-entry')?.focus({preventScroll:true});};
    function toggleSelection(){f.selecting=!f.selecting;f.selected=[];draw(false);routes.update();};
    draw(false);
  }
  return {page,results};
})();
