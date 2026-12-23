'use strict';
function node(tag,cls='',text=''){
  const el=document.createElement(tag);
  el.className=cls;
  el.textContent=text;
  return el;
}
function zhLink(z){
  const w=entries.get(z);
  const el=node(w?'button':'span','zh-link',z);el.lang='zh';
  if(w)el.onclick=()=>push({page:state.page,word:w});
  return el;
}
function anatomy(box,c){
  box.replaceChildren();
  const info=characterInfo[c];if(!info)return;
  const add=(title,value)=>{
    const row=node('div','structure-line');
    row.append(node('span','',title),value);box.append(row);
  };
  if(info.radical){
    const [key,name]=info.radical;
    const group=node('span');group.append(zhLink(key),' '+name);
    add('Ключ',group);
  }
  if(info.layout){
    const [layout,parts]=info.layout;
    if(parts.length){
      const group=node('span');
      parts.forEach((c,i)=>{if(i)group.append(' + ');group.append(zhLink(c));});
      add('Части',group);
    }
    add('Структура',layout);
  }
  if(info.roles){
    add('Смысловая часть',zhLink(info.roles[0]));
    add('Фонетическая часть',zhLink(info.roles[1]));
  }
}
function section(title){
  const s=node('section','learn');
  s.append(node('h3','',title));return s;
}
function readingActions(word,data,meanings){
  const d=modal('Скопировать');
  const full=word.hanzi+' — '+formatWord(word)+'\n'+meanings.join('\n');
  const examples=data.examples.map(([z,py,ru])=>[z,formatSentence(py),ru].join('\n'));
  const choices=[['Китайское слово',word.hanzi],['Пиньинь',formatWord(word)],['Основной перевод',word.translation],['Все значения',meanings.join('\n')],
    ...examples.map((text,i)=>['Пример '+(i+1)+' · '+data.examples[i][0],text]),['Краткая карточка',[full,examples[0]].filter(Boolean).join('\n\n')]];
  for(const [label,text] of choices){
    const b=button(label,'copy',()=>copyText(text,d),'line-action share');b.append(label);d.append(b);
  }
  d.showModal();
}
function moreActions(w){
  const d=modal(w.hanzi+' · Действия');
  const option=(name,symbol,fn)=>{
    const b=button(name,symbol,()=>{d.close();fn();},'line-action share');b.append(name);d.append(b);
  };
  option('Добавить в заметки','note',()=>personal.membership(w));
  option('Источники и данные','book-open',()=>{
    const dialog=modal('О данных карточки');
    dialog.append(node('p','','Редакция Hanzi от 17 декабря 2026 года. Примеры и переводы составлены для начинающих. Уровень указан только для слов с отметкой в базе HSK 2.0.'),
      node('p','','Написание упрощённых знаков — Hanzi Writer Data и Make Me a Hanzi. Озвучивание синтетическое. Контуры тонов схематические.'));
    const link=node('a','source-link','Источники и лицензии');link.href='sources.txt';link.target='_blank';link.rel='noopener';
    dialog.append(link);dialog.showModal();
  });
  d.showModal();
}
function wordHeader(w,data,article){
  const toolbar=node('div','word-tools');
  const back=$('#content>.back')||button('К словарю','chevron-left',()=>navigate('dictionary'),'back');
  if(!back.textContent)back.append('Словарь');
  toolbar.append(back,personal.bookmark(w,true),button('Скопировать','copy',()=>readingActions(w,data,meanings)),
    button('Поделиться','share',()=>shareWord(w)),button('Другие действия','more',()=>moreActions(w),'icon nb-more'));
  article.append(toolbar);
  const summary=node('div','summary');
  const info=node('div','info');
  const title=node('h1','word-title',w.hanzi);title.lang='zh';info.append(title);
  if(data.traditional){
    const form=node('div','traditional','Трад. ');
    const z=node('span','',data.traditional);z.lang='zh';form.append(z);info.append(form);
  }
  if(alternateEntries.has(w.hanzi)){
    const line=node('div','variants');
    for(const v of [entries.get(w.hanzi),alternateEntries.get(w.hanzi)]){
      const b=node('button','',(prefs.visibility==='always'?formatWord(v)+' · ':'')+v.translation);
      b.setAttribute('aria-pressed',v===w);
      b.onclick=()=>{if(v!==w)render({...state,word:v});};line.append(b);
    }
    info.append(line);
  }
  const sound=node('div','pronunciation');
  const config={suffix:w.alternate?'-'+w.pinyinNumbered:''};
  const slow=audioButton(w.hanzi,'Замедленно',true,{...config,slow:true});slow.classList.add('slow');
  sound.append(readingNode(formatWord(w)),audioButton(w.hanzi,'Прослушать произношение',false,config),slow);
  info.append(sound);
  const meta=node('div','meta');
  if(w.partOfSpeech&&!data.senses?.some(s=>s[1]!==w.partOfSpeech))meta.append(node('span','',w.partOfSpeech));
  if(w.hsk)meta.append(node('span','',w.hsk.system+' · уровень '+w.hsk.level));
  if(meta.childElementCount)info.append(meta);
  const meanings=data.senses?.map(([ru,pos,context])=>ru+(context?' — '+context:''))||
    [w.translation,...w.additional,...w.meanings.slice(1).filter(()=>!['你','你好','我','中国'].includes(w.hanzi))];
  const list=node(meanings.length>1?'ol':'div','definitions');
  meanings.forEach((value,i)=>{
    const item=node(meanings.length>1?'li':'div');
    const sense=data.senses?.[i];
    item.append(node(i?'span':'h2','',sense?sense[0]:value[0].toUpperCase()+value.slice(1)));
    if(sense){
      const detail=[!meta.firstChild||sense[1]!==w.partOfSpeech?sense[1]:'',sense[2]].filter(Boolean).join(' · ');
      if(detail)item.append(node('small','',detail));
    }
    list.append(item);
  });
  info.append(list);
  if(w.english.length)info.append(node('p','english',w.english.join(' · ')));
  const tones=node('div','tone-list');
  const toneLabels=['','Высокий ровный','Восходящий','Нисходяще-восходящий в изоляции','Резко нисходящий','Краткий, без фиксированного контура'];
  const tonesInWord=w.hanzi==='不客气'?['4','4','5']:w.hanzi==='一点儿'?['1','3']:w.tones;
  tonesInWord.forEach((n,i)=>{
    const t=node('div','syllable');t.title=toneLabels[n];
    const py=i===0&&n!==w.tones[i]?(n==='1'?'yī':'bù'):w.syllables[i];
    const text=prefs.format==='numbers'?plainPinyin(py)+n:prefs.format==='plain'?plainPinyin(py):py;
    t.append(readingNode(text));
    t.insertAdjacentHTML('beforeend',toneChart(n));tones.append(t);
  });
  const details=node('details','tone-details');
  const cap=node('summary','','Словарные тоны');
  cap.insertAdjacentHTML('beforeend',icon('chevron-right'));details.append(cap);
  details.append(node('p','','Схемы показывают направление голоса в изолированном слоге, без акустических измерений.'));
  for(const n of new Set(tonesInWord))details.append(node('p','',(n==='5'?'Нейтральный':n+'-й')+' · '+toneLabels[n]));
  info.append(tones,details);
  const speech=data.speech;
  if(speech){
    const hint=node('p','speech');
    hint.append(node('strong','','В речи · '),theory.annotate(speech[0])+' ');
    if(speech[1])hint.append(readingNode(formatSentence(speech[1])));
    info.append(hint);
  }
  summary.append($('#writing').content.cloneNode(true),info);article.append(summary);
}
function renderEntry(word){
  const data=lessons.get(word),article=node('article','entry lesson');
  wordHeader(word,data,article);
  article.append(node('div','nb-card'));
  if(data.examples.length){
    const block=section('Примеры употребления');
    data.examples.forEach(([z,py,ru],i)=>{
      const row=node('div','sentence'),text=node('div','example');
      const phrase=node('p');phrase.lang='zh';
      z.split(word.hanzi).forEach((part,n)=>{
        if(n)phrase.append(node('em','',word.hanzi));phrase.append(part);
      });
      text.append(phrase,readingNode(formatSentence(py)),node('p','',ru));
      row.append(text,audioButton(z,'Прослушать пример '+(i+1),false,{local:!!otherReadings[word.hanzi]}),
        button('Скопировать пример '+(i+1),'copy',()=>copyText([z,formatSentence(py),ru].join('\n'))));
      row.append(button('Добавить пример в заметки','bookmark',()=>personal.sentence(z,py,ru)));
      block.append(row);
    });
    article.append(block);
  }
  if(data.usage){
    const block=section('Как употреблять');block.append(node('p','usage',theory.annotate(data.usage)));article.append(block);
  }
  if(data.classifiers){
    const block=section('Счётные слова');
    for(const [z,py,note,ex,expy] of data.classifiers){
      const line=node('div','pair'),head=node('div','inline-zh');
      head.append(zhLink(z),readingNode(formatSentence(py)),audioButton(z,'Прослушать '+z));
      const sample=node('div','inline-zh');sample.append(zhLink(ex),readingNode(formatSentence(expy)),audioButton(ex,'Прослушать '+ex));
      line.append(head,node('p','',theory.annotate(note)),sample);block.append(line);
    }
    article.append(block);
  }
  if(data.pairs.length){
    const block=section('Частые сочетания');
    for(const [z,py,ru] of data.pairs){
      const line=node('div','pair'),term=node('div','inline-zh');term.append(zhLink(z),audioButton(z,'Прослушать '+z));line.append(term,readingNode(formatSentence(py)),node('p','',ru));block.append(line);
    }
    article.append(block);
  }
  if(data.comparison){
    const block=section('В чём разница?'),compare=node('div','contrast');
    data.comparison.forEach(([id,note,ex,ru])=>{
      const w=entriesById.get(id),unit=node('div'),head=node('div','inline-zh');
      head.append(w.id===word.id?node('span','zh-link',w.hanzi):zhLink(w.hanzi),readingNode(formatWord(w)),w.translation,wordAudio(w));
      unit.append(head,node('p','usage',theory.annotate(note)),zhLink(ex),readingNode(theory.reading(ex)),audioButton(ex),node('p','',ru));compare.append(unit);
    });
    block.append(compare);article.append(block);
  }
  if(word.hanzi.length>1){
    const block=section('Состав слова');
    for(const c of new Set(word.hanzi)){
      const child=entries.get(c);if(!child)continue;
      const row=wordRow(child);
      row.append(wordAudio(child));
      block.append(row);
    }
    article.append(block);
  }
  if(data.related.length){
    const block=section('Связанные слова');
    for(const [id,topic] of data.related){
      const child=entriesById.get(id);
      if(!child||word.hanzi.includes(child.hanzi))continue;
      const row=wordRow(child);
      $('.labels',row).textContent=topic;row.append(wordAudio(child));block.append(row);
    }
    if(block.childElementCount>1)article.append(block);
  }
  grammarPage.related(word,article);
  content.append(article);
  personal.card(word);
  setupStrokes(article,word,prefs.autoplay);
}
