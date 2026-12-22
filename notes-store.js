'use strict';
// Store only text, safe formatting tags and typed references. Never load stored HTML.
const journal=(()=>{
 const key='hanzi-pages-v1',backup='hanzi-notebook-before-pages',nb=notebook;
 const uid=()=>crypto.randomUUID(),tags=new Set('p div br h2 h3 b strong em i ul ol li'.split(' '));
 const word=w=>({type:'word',key:w.missing?w.id:training.key(w),z:w.hanzi});
 const lookup=x=>training.keys.get(x.key);
 const rule=x=>grammarStudy.map.get(x.id);
 const ref=x=>x&&['word','sentence','rule'].includes(x.type);
 const wrap=(tag,...items)=>({tag,items});
 const walk=items=>items.flatMap(x=>x?.items?walk(x.items):[x]);
 const refs=d=>walk(d.items).filter(ref);
 const create=(title='',items=[])=>({id:uid(),title,items,modified:Date.now(),pin:false});
 const same=(x,y)=>x.type===y.type&&(x.type==='word'?x.key===y.key:x.type==='rule'?x.id===y.id:x.z===y.z);
 function label(x,exporting=false){
   if(x.type==='word'){
     const w=lookup(x);return w?w.hanzi+' '+formatWord(w,'marks')+' — '+[...new Set([w.translation,...w.additional])].slice(0,3).join(', '):x.z
   }
   if(x.type==='rule'){
     const r=rule(x);return r?[r.title,r.form.join(' + '),r.info,exporting?location.href.split('#')[0]+'#grammar/rule/'+r.id:''].filter(Boolean).join('\n'):'Правило недоступно'
   }
   return [x.z,x.py,x.ru].filter(Boolean).join('\n')
 }
 function plain(items,exp=false){
   return items.map((x,i)=>typeof x==='string'?x:ref(x)?(i?'\n':'')+label(x,exp)+'\n':(x.tag==='li'?'• ':'')+plain(x.items,exp)+(['b','strong','i','em'].includes(x.tag)?'':'\n')).join('').replace(/\n{3,}/g,'\n\n').replaceAll('\u200b','').trimEnd()
 }
 const name=d=>d.title.trim()||plain(d.items).trim().split('\n')[0].slice(0,100)||'Без названия';
 const valid=a=>Array.isArray(a)&&a.every(x=>typeof x==='string'||x&&(ref(x)?x.type==='rule'?typeof x.id==='string':typeof x.z==='string':tags.has(x.tag)&&valid(x.items)));
 let pages=[],previous=null,warning='',blocked=false;
 function save(){
   try{
     if(blocked||previous!==localStorage.getItem(key)){blocked=true;throw Error()}
     const s=JSON.stringify({version:1,pages});localStorage.setItem(key,s);
     if(localStorage.getItem(key)!==s)throw Error();
     previous=s;warning='';return true
   }catch{
     warning=blocked?'Хранилище недоступно или изменено в другой вкладке. Скачайте копию перед обновлением.':'Не удалось записать заметки. Скачайте копию до закрытия страницы.';return false
   }
 }
 function migrate(){
   const raw=localStorage.getItem('hanzi-notebook'),old=localStorage.getItem('hanzi-favorites');
   if(nb.warning)throw Error();
   if(raw||old){
     if(localStorage.getItem(backup)===null){
       const copy=JSON.stringify({raw,old});localStorage.setItem(backup,copy);
       if(localStorage.getItem(backup)!==copy)throw Error()
     }
   }
   function make(title,records,description='',id){
     const items=description?[wrap('p',description)]:[];
     for(const r of records){items.push(wrap('div',word(nb.entry(r))));if(r.note)items.push(wrap('p',r.note))}
     const d=create(title,items);d.modified=Math.max(0,...records.map(r=>Date.parse(r.modified||r.added)||0))||Date.now();
     if(id)d.group=id;
     pages.push(d)
   }
   if(nb.words.size)make('Новые слова',[...nb.words.values()]);
   for(const g of nb.groups.values())make(g.name,g.ids.map(id=>nb.words.get(id)).filter(Boolean),g.description,g.id);
   save()
 }
 try{
   previous=localStorage.getItem(key);
   if(previous===null)migrate();
   else{
     const o=JSON.parse(previous);
     if(o.version!==1||!Array.isArray(o.pages)||!o.pages.every(d=>typeof d.id==='string'&&typeof d.title==='string'&&Number.isFinite(d.modified)&&valid(d.items)))throw Error();
     pages=o.pages
   }
 }catch{blocked=true;warning='Исходные данные защищены от перезаписи. Для сохранения используйте экспорт.'}
 const ordered=()=>pages.slice().sort((a,b)=>Number(b.pin)-Number(a.pin)||b.modified-a.modified);
 function change(d){
   if(!pages.includes(d))pages.push(d);
   d.modified=Date.now();return save()
 }
 function remove(d){const i=pages.indexOf(d);if(i>=0)pages.splice(i,1);return save()}
 function snippet(d,q){
   const body=plain(d.items),raw=(d.title+'\n'+body).trim(),query=foldText(q);
   if(!query)return body.trim().split('\n').slice(d.title.trim()?0:1).join(' · ').slice(0,155);
   const line=raw.split('\n').find(s=>foldText(s).includes(query));
   if(line){const i=Math.max(0,foldText(line).indexOf(query)-24);return (i?'…':'')+line.slice(i,i+135)}
   const py=parseQuery(query).py;
   const match=refs(d).find(x=>{
     const w=lookup(x);
     return w&&(py&&w.pinyinPlain.includes(py)||training.mean(w).some(s=>foldText(s).includes(query)))||x.py&&py&&plainPinyin(foldText(x.py)).replace(/[^a-zü]/g,'').includes(py)
   });
   return match?label(match).replaceAll('\n',' · '):null
 }
 function download(d,json){
   const a=node('a');a.download=(d?name(d).slice(0,55):'Hanzi-Notes').replace(/[\\/:*?"<>|]/g,'-')+(json?'.json':'.txt');
   a.href=URL.createObjectURL(new Blob([json?JSON.stringify({version:1,pages:d?[d]:pages},null,2):[d.title,plain(d.items,true)].join('\n\n')],{type:json?'application/json':'text/plain;charset=utf-8'}));
   a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
 }
 const wordIds=()=>new Set(pages.flatMap(d=>refs(d).map(lookup).filter(Boolean).map(w=>w.id)));
 return {wordIds,pages,ordered,create,change,remove,refs,ref,wrap,lookup,label,word,rule,plain,name,same,tags,snippet,download,get warning(){return warning}}
})();
