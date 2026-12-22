'use strict';
// Private data is keyed by dictionary ID. The spelling permits recovery after ID changes.
const notebook=(()=>{
  const key='hanzi-notebook',statuses=['Новое','Изучаю','Изучено'];
  const words=new Map(),groups=new Map();
  const now=()=>new Date().toISOString();
  const date=s=>typeof s==='string'&&Number.isFinite(Date.parse(s))?s:null;
  const str=v=>typeof v==='string'?v:'';
  const validId=id=>typeof id==='string'&&/^[a-zA-Z0-9_-]{1,128}$/.test(id);
  let warning='',blocked=false,previous=null;
  const make=(w,added=now())=>({id:w.id,hanzi:w.hanzi,reading:w.alternate?w.pinyinNumbered:null,added,modified:added,status:statuses[0],hard:false,note:''});
  function persist(){
    if(blocked)return false;
    try{
      if(localStorage.getItem(key)!==previous){
        blocked=true;
        warning='Словарь изменился в другой вкладке. Скачайте изменения и обновите страницу.';
        return false;
      }
      const json=JSON.stringify({version:1,words:[...words.values()],groups:[...groups.values()]});
      localStorage.setItem(key,json);
      previous=json;
      warning='';
      return true;
    }catch{
      warning='Не удалось сохранить изменения на устройстве. До закрытия вкладки скачайте словарь.';
      return false;
    }
  }
  function load(){
    try{
      previous=localStorage.getItem(key);
      if(previous===null){
        const old=JSON.parse(localStorage.getItem('hanzi-favorites')||'[]');
        if(Array.isArray(old))for(const key of old){
          const w=entries.get(key);
          if(w)words.set(w.id,make(w,null));
        }
        if(words.size)persist();
        else {localStorage.setItem('hanzi-notebook-test','1');localStorage.removeItem('hanzi-notebook-test');}
        return;
      }
      const data=JSON.parse(previous);
      if(data?.version!==1||!Array.isArray(data.words)||!Array.isArray(data.groups))throw Error();
      const aliases=new Map();
      for(const r of data.words){
        if(!validId(r?.id))continue;
        const current=entriesById.get(r.id);
        const w=(!r.hanzi||current?.hanzi===r.hanzi)?current:entries.get(r.hanzi);
        const id=w?.id||r.id;
        aliases.set(r.id,id);
        if(words.has(id))continue;
        words.set(id,{id,hanzi:w?.hanzi||str(r.hanzi),reading:str(r.reading)||null,added:date(r.added),modified:date(r.modified),
          status:statuses.includes(r.status)?r.status:statuses[0],hard:r.hard===true,note:str(r.note)});
      }
      for(const g of data.groups){
        if(!validId(g?.id)||!str(g.name).trim()||groups.has(g.id))continue;
        groups.set(g.id,{id:g.id,name:g.name,description:str(g.description),created:date(g.created),
          ids:[...new Set((Array.isArray(g.ids)?g.ids:[]).map(id=>aliases.get(id)).filter(Boolean))]});
      }
    }catch(e){
      blocked=true;
      warning=e instanceof SyntaxError||e.name==='Error'?'Не удалось прочитать словарь. Исходные данные защищены от перезаписи. Изменения доступны до закрытия вкладки.':'Хранилище недоступно. Скачайте словарь до закрытия вкладки.';
    }
  }
  load();
  function entry(r){
    const w=entriesById.get(r.id);
    if(w&&w.hanzi===r.hanzi){
      const alt=alternateEntries.get(w.hanzi);
      return alt&&alt.pinyinNumbered===r.reading?alt:w;
    }
    return {id:r.id,hanzi:r.hanzi||r.id,translation:'Статья больше недоступна',pinyin:'',pinyinPlain:'',pinyinNumbered:'',syllables:[],tones:[],additional:[],english:[],aliases:[],missing:true};
  }
  function ensure(w){
    if(!words.has(w.id))words.set(w.id,make(w));
    return words.get(w.id);
  }
  const memberships=id=>[...groups.values()].filter(g=>g.ids.includes(id));
  function assign(w,ids){
    const r=ensure(w);
    for(const g of groups.values()){
      g.ids=g.ids.filter(i=>i!==w.id);
      if(ids.includes(g.id))g.ids.push(w.id);
    }
    r.modified=now();
  }
  function remove(id){
    const record=words.get(id),links=memberships(id),order=[...words.keys()];
    words.delete(id);
    for(const g of links)g.ids=g.ids.filter(v=>v!==id);
    return ()=>{
      if(words.has(id))return;
      const latest=new Map(words);
      words.clear();
      for(const i of order)if(i===id||latest.has(i))words.set(i,i===id?record:latest.get(i));
      for(const [i,r] of latest)if(!words.has(i))words.set(i,r);
      for(const g of links)if(groups.has(g.id)&&!g.ids.includes(id))g.ids.push(id);
    };
  }
  function select(f={}){
    const q=parseQuery(f.query||''),key=foldText(f.query||'');
    const scope=groups.get(f.group);
    const selected=scope&&new Set(scope.ids);
    const result=[...words.values()].reverse().filter(r=>{
      if(selected&&!selected.has(r.id)||f.status&&r.status!==f.status||f.hard&&!r.hard||
        f.note&&Boolean(r.note.trim())!==(f.note==='yes'))return false;
      const w=entry(r);
      if(f.level&&String(w.hsk?.level??'-')!==f.level||f.part&&(w.partOfSpeech||'-')!==f.part)return false;
      if(!key||foldText(r.note).includes(key)||w.hanzi.includes(q.hanzi||key))return true;
      if(q.py&&w.pinyinPlain.includes(q.py)){
        if(q.marked===q.py||matchesTones(w,q.marked)||w.pinyinNumbered.includes(q.marked)||w.syllables.join('').includes(q.marked))return true;
      }
      return [w.translation,...w.additional,...w.english,...w.aliases].some(s=>foldText(s).includes(key));
    });
    if(f.sort==='old')result.reverse();
    if(f.sort==='py')result.sort((a,b)=>entry(a).pinyinPlain.localeCompare(entry(b).pinyinPlain,'en'));
    if(f.sort==='ru')result.sort((a,b)=>entry(a).translation.localeCompare(entry(b).translation,'ru'));
    if(f.sort==='level')result.sort((a,b)=>(entry(a).hsk?.level??99)-(entry(b).hsk?.level??99));
    return result;
  }
  function serialize(rows,format,notes,full=false){
    const items=rows.map(r=>{
      const w=entry(r);
      const item={...r,pinyin:w.pinyin,ru:[w.translation,...w.additional],en:w.english,hsk:w.hsk||null,
        part:w.partOfSpeech||'',groupIds:memberships(r.id).map(g=>g.id)};
      if(!notes)delete item.note;
      return item;
    });
    if(format==='json'){
      const ids=new Set(rows.map(r=>r.id));
      const lists=[...groups.values()].map(g=>({...g,ids:g.ids.filter(id=>ids.has(id))})).filter(g=>full||g.ids.length);
      return JSON.stringify({version:1,words:items,groups:lists},null,2);
    }
    const headers=['Слово','Пиньинь','Русский','Английский','HSK','Часть речи','Статус','Сложное',...(notes?['Заметка']:[]),'Подборки','Дата добавления'];
    const lines=items.map(i=>[i.hanzi,i.pinyin,i.ru.join(', '),i.en.join(', '),i.hsk?.level||'',i.part,i.status,i.hard?'Да':'Нет',...(notes?[i.note]:[]),i.groupIds.map(id=>groups.get(id).name).join(' · '),i.added||'']);
    if(format==='txt')return '\uFEFF'+lines.map(line=>line.map((s,i)=>headers[i]+': '+String(s).replace(/\r?\n/g,'\r\n  ')).join('\r\n')).join('\r\n\r\n');
    function quote(value){
      let s=String(value);
      if(/^\s*[=+\-@]|^[\t\r\n]/.test(s))s="'"+s;
      return '"'+s.replace(/"/g,'""')+'"';
    }
    return '\uFEFF'+[headers,...lines].map(line=>line.map(quote).join(',')).join('\r\n');
  }
  return {words,groups,statuses,entry,ensure,assign,memberships,remove,persist,select,serialize,now,get warning(){return warning;}};
})();
