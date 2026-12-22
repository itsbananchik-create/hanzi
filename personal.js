'use strict';
const personal=(()=>{
 const J=journal,db=notebook,small=matchMedia('(max-width:760px)');
 const n=node,b=(text,fn,c='nt-action')=>{const x=n('button',c,text);x.onclick=fn;return x};
 const ico=(label,id,fn)=>button(label,id,fn,'icon nt-icon');
 const nowrap=x=>J.wrap('div',x);
 let hideList=false,mask=new Set(),filter='',toastTimer;
 function toast(msg,undo){
   document.querySelector('.nt-toast')?.remove();clearTimeout(toastTimer);
   const box=n('div','nt-toast',msg);box.role='status';
   if(undo)box.append(b('Отменить',()=>{box.remove();undo()}));
   document.body.append(box);toastTimer=setTimeout(()=>box.remove(),5500)
 }
 function pop(title){
   const d=modal(title);d.classList.add('nt-pop');return d
 }
 function commit(msg){
   const ok=db.persist();syncMarks();if(msg||!ok)notify(ok?msg:db.warning)
 }
 function syncMarks(){
   const ids=new Set(J.pages.flatMap(d=>J.refs(d).filter(x=>x.type==='word').map(x=>x.key)));
   for(const el of $$('[data-mark]')){
     const w=training.keys.get(el.dataset.mark);if(!w)continue;
     const marked=ids.has(el.dataset.mark);el.setAttribute('aria-pressed',marked);
     el.title=(marked?'В заметках · Добавить ещё · ':'Добавить в заметки · ')+w.hanzi;el.setAttribute('aria-label',el.title)
   }
 }
 function picker(items,done){
   const d=pop('Добавить в заметки'),recent=J.pages.slice().sort((a,b)=>b.modified-a.modified),list=n('div','nt-pick');
   function put(dest){
     const fresh=!J.pages.includes(dest),before=structuredClone(dest);
     const used=J.refs(dest),add=items.filter(x=>!used.some(y=>J.same(x,y)));
     if(!add.length)return;
     dest.items.push(...add.map(nowrap));d.close();
     if(!J.change(dest)){toast(J.warning);return}
     const words=add.map(J.lookup).filter(Boolean);
     if(words.length){words.forEach(w=>db.ensure(w));if(state.page==='reader')training.rememberReader(words);commit()}
     syncMarks();done?.();
     const stamp=dest.modified;
     toast((add.length===1&&words.length?'Слово добавлено':'Добавлено')+' в «'+J.name(dest)+'»',()=>{
       if(dest.modified!==stamp||!J.pages.includes(dest))return toast('Заметка уже изменилась');
       if(fresh)J.remove(dest);else{Object.assign(dest,before);J.change(dest)}
       syncMarks();if(state.page==='favorites'&&!state.word)render(state);
       if(J.warning)toast(J.warning)
     })
   }
   if(!recent.length)list.append(b('Новые слова',()=>put(J.create('Новые слова'))));
   recent.forEach((dest,i)=>{
     if(i===0||i===3)list.append(n('small','',i?'Остальные заметки':'Недавние'));
     const action=b(J.name(dest),()=>put(dest)),refs=J.refs(dest);
     if(items.every(x=>refs.some(y=>J.same(x,y)))){action.disabled=true;action.append(n('small','','Уже добавлено'))}
     list.append(action)
   });
   const create=b('Создать заметку',()=>{
     const input=n('input');input.placeholder='Название';input.setAttribute('aria-label','Название заметки');
     const finish=b('Добавить',()=>put(J.create(input.value.trim())));
     input.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)finish.click()};
     create.replaceWith(input,finish);input.focus()
   },'nt-action nt-red');
   d.append(list,create);d.showModal()
 }
 function membership(w){picker([J.word(w)])}
 function bookmark(w,main=false){
   const a=button('Добавить в заметки','bookmark',()=>membership(w),'icon nb-mark'+(main?' favorite':''));
   a.dataset.mark=training.key(w);return a
 }
 const sentence=(z,py,ru)=>picker([{type:'sentence',z,py,ru}]);
 const addMany=(words,done)=>picker(words.map(J.word),done);
 const grammar=r=>picker([{type:'rule',id:r.id}]);
 function card(w){
   const a=$('.nb-card');if(!a)return;
   a.replaceChildren(b('Обучение',()=>learning.historyWord(w),'nb-link'));
   const rec=db.words.get(w.id);
   if(rec){
     const show=b('Статус слова',()=>{
       const d=pop(w.hanzi);
       for(const s of db.statuses)d.append(b((s===rec.status?'✓  ':'')+s,()=>{rec.status=s;rec.modified=db.now();commit();training.snapshot();d.close()}));
       d.append(b(rec.hard?'Снять отметку сложности':'Отметить сложным',()=>{rec.hard=!rec.hard;commit();d.close()}));d.showModal()
     },'nb-link');a.append(show)
   }
 }
 function wordPanel(w){
   const d=pop(w.hanzi+' · '+formatWord(w));
   d.append(n('p','',[...new Set([w.translation,...w.additional])].join(', ')),audioButton(w.hanzi,'Прослушать',true,{suffix:w.alternate?'-'+w.pinyinNumbered:''}),b('Открыть карточку',()=>{d.close();stopAudio();push({page:'favorites',word:w})}),b('Скопировать иероглифы',()=>copyText(w.hanzi,d)));
   d.addEventListener('close',stopAudio);d.showModal()
 }

 function page(){
   const root=n('div','nt'),left=n('section','nt-left'),head=n('header','nt-head'),list=n('div','nt-list'),search=n('input','nt-search'),right=n('section','nt-right');
   const warn=n('div','nt-warning');
   const showWarning=()=>{warn.hidden=!J.warning;warn.replaceChildren(J.warning,b('Скачать JSON',()=>J.download(null,true)))};
   showWarning();content.append(warn,root);root.append(left,right);
   let selected=J.pages.find(d=>d.id===state.noteId);
   const draw=()=>{
     list.replaceChildren();
     for(const d of J.ordered()){
       const snippet=J.snippet(d,search.value);if(snippet===null)continue;
       const row=b('',()=>open(d),'nt-row'),h=n('span','nt-name',J.name(d));
       if(d.pin){const pin=n('span','nt-pin');pin.innerHTML=icon('pin');pin.title='Закреплено';h.prepend(pin)}
       const dt=new Date(d.modified);
       row.append(h,n('span','nt-preview',snippet));row.title=dt.toLocaleString('ru');
       row.setAttribute('aria-current',d===selected?'true':'false');list.append(row)
     }
     if(!list.children.length)list.append(n('p','nt-empty',search.value?'Ничего не найдено':'Здесь появятся ваши записи и сохранённые слова.'))
   };
   function open(d,fresh=false){
     const mobilePush=small.matches&&!state.noteId;
     selected=d;state.noteId=d.id;state.draft=fresh;routes.update(!mobilePush);draw();edit(d,fresh);scrollTo(0,0)
   }
   function back(){state.noteId=null;state.draft=false;selected=null;hideList=false;routes.update();right.replaceChildren();root.className='nt';draw();scrollTo(0,0)}
   head.append(n('h1','','Заметки'),ico('Создать заметку','compose',()=>{filter=search.value='';open(J.create(),true)}));
   search.type='search';search.placeholder='Поиск по заметкам';search.setAttribute('aria-label',search.placeholder);search.value=filter;
   search.oninput=()=>{filter=search.value;draw()};left.append(head,search,list);
   function edit(d,fresh=false){
     right.replaceChildren();root.classList.add('editing');root.classList.toggle('solo',hideList);
     const bar=n('header','nt-head'),heading=n('input','nt-heading'),body=n('div','nt-body'),saved=n('small','nt-saved');
     heading.placeholder='Название';heading.setAttribute('aria-label','Название заметки');heading.value=d.title;
     body.contentEditable='true';body.role='textbox';body.setAttribute('aria-multiline','true');body.setAttribute('aria-label','Текст заметки');body.dataset.placeholder='Начните писать…';
     saved.role='status';
     const refs=new Map();
     function atom(x){
       const el=n('span','nt-unit');el.contentEditable='false';el.tabIndex=0;el.role='button';el.dataset.ref=crypto.randomUUID();refs.set(el.dataset.ref,x);
       fill(el,x);return el
     }
     function fill(el,x){
       el.replaceChildren();const w=J.lookup(x),r=J.rule(x);
       if(w){
         el.className='nt-unit nt-word';
         for(const [id,text] of [['zh',w.hanzi],['py',formatWord(w)],['ru','— '+[...new Set([w.translation,...w.additional])].slice(0,2).join(', ')]]){
           const s=n('span','nt-'+id,text);if(id==='zh')s.lang='zh';
           if(mask.has(id)||id==='py'&&prefs.visibility!=='always'){s.classList.add('covered');s.dataset.hidden=id;s.tabIndex=0;s.setAttribute('aria-label','Показать ответ')}
           el.append(s,' ')
         }
       }else if(r){el.className='nt-unit nt-rule';el.append(n('strong','',r.title),n('span','',r.form.join(' + ')),n('span','',r.info),n('small','','Открыть правило'))}
       else if(x.type==='sentence'){el.className='nt-unit nt-sentence';el.append(n('span','nt-zh',x.z),n('span','nt-py',x.py||''),n('span','',x.ru||'Перевод недоступен'))}
       else el.textContent=J.label(x)
     }
     function load(items,parent){
       for(const x of items){
         if(typeof x==='string')parent.append(x);
         else if(J.ref(x))parent.append(atom(x));
         else{const el=n(x.tag);load(x.items,el);parent.append(el)}
       }
     }
     load(d.items,body);
     if(body.lastChild===body.lastElementChild&&body.lastElementChild?.querySelector('.nt-unit')||body.lastElementChild?.classList.contains('nt-unit'))body.append(n('div','','\u200b'));
     function read(el){
       return Array.from(el.childNodes).flatMap(a=>{
         if(a.nodeType===3)return [a.data];
         if(a.nodeType!==1)return [];
         if(refs.has(a.dataset.ref))return [refs.get(a.dataset.ref)];
         const tag=a.localName,sub=read(a);
         return J.tags.has(tag)?[{tag,items:sub}]:sub
       })
     }
     function change(){
       d.title=heading.value;d.items=read(body);
       if(!d.title.trim()&&!J.plain(d.items).replaceAll('\u200b','').trim()&&!J.pages.includes(d))return;
       saved.textContent=J.change(d)?'':'Не сохранено';showWarning();draw()
     }
     function activate(e){
       const s=e.target.closest('.covered');
       if(s){s.classList.remove('covered');s.removeAttribute('aria-label');return}
       const el=e.target.closest('.nt-unit');if(!el)return;
       const x=refs.get(el.dataset.ref);if(!x)return;
       const w=J.lookup(x);
       if(w)wordPanel(w);
       else if(J.rule(x))push({page:'grammar',grammar:{tab:'rule',id:x.id}});
       else if(x.type==='sentence'){const dlg=pop('Предложение');dlg.append(n('p','',J.label(x)),audioButton(x.z,'Прослушать',true,{private:true}),b('Скопировать',()=>copyText(J.label(x),dlg)));dlg.showModal()}
     }
     body.onclick=activate;body.onkeydown=e=>{if(e.key==='Enter'&&e.target!==body){e.preventDefault();activate(e)}};
     heading.oninput=body.oninput=change;
     heading.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();body.focus()}};
     body.onpaste=e=>{e.preventDefault();document.execCommand('insertText',false,e.clipboardData.getData('text/plain'))};
     body.ondrop=e=>e.preventDefault();
     let range;
     function remember(){const s=getSelection();if(s.rangeCount&&body.contains(s.anchorNode)&&body.contains(s.focusNode))range=s.getRangeAt(0).cloneRange()}

     body.oninput=()=>{change();remember()};body.onkeyup=body.onmouseup=body.onblur=remember;
     function command(cmd,value=null){
       body.focus();
       if(!range||!body.contains(range.startContainer)){range=document.createRange();range.selectNodeContents(body);range.collapse(false)}
       const s=getSelection();s.removeAllRanges();s.addRange(range);document.execCommand(cmd,false,value);remember();change()
     }
     function insertWord(){
       remember();const dialog=pop('Вставить слово'),input=n('input'),results=n('div','nt-pick');
       input.placeholder='Иероглифы, пиньинь или перевод';input.setAttribute('aria-label',input.placeholder);
       input.oninput=()=>{
         results.replaceChildren();
         const found=input.value.trim()?dictionarySearch.find(input.value,true).words:WORDS;
         for(const w of found.slice(0,40))results.append(b(w.hanzi+'   '+formatWord(w)+' — '+w.translation,()=>{
           dialog.close();const x=J.word(w),el=atom(x);
           command('insertHTML',el.outerHTML+'&#8203;');db.ensure(w);commit()
         }));
         if(!found.length)results.append(n('p','nt-empty','Нет совпадений'))
       };
       dialog.append(input,results);input.oninput();dialog.showModal();input.focus()
     }
     function format(){
       remember();const dlg=pop('Форматирование');
       for(const [name,cmd,v] of [['Заголовок','formatBlock','h2'],['Обычный текст','formatBlock','p'],['Полужирный','bold'],['Курсив','italic'],['Маркированный список','insertUnorderedList'],['Нумерованный список','insertOrderedList'],['Отменить','undo'],['Повторить','redo']]){
         dlg.append(b(name,()=>{dlg.close();command(cmd,v)}))
       }
       dlg.showModal()
     }
     function menu(){
       const dlg=pop('Заметка'),action=(label,fn)=>dlg.append(b(label,()=>{dlg.close();fn()}));
       action(d.pin?'Открепить':'Закрепить',()=>{if(!J.pages.includes(d))return heading.focus();d.pin=!d.pin;change()});
       action('Переименовать',()=>{heading.focus();heading.select()});
       action('Создать копию',()=>{if(!J.pages.includes(d))return;const copy=J.create(J.name(d)+' · копия',structuredClone(d.items));J.change(copy);showWarning();open(copy)});
       action('Самопроверка',()=>{
         const a=pop('Самопроверка');
         const update=()=>{body.querySelectorAll('.nt-unit').forEach(el=>{const x=refs.get(el.dataset.ref);if(x?.type==='word')fill(el,x)})};
         for(const [k,label] of [['ru','Перевод'],['py','Пиньинь'],['zh','Иероглифы']]){
           const t=n('label','nt-action'),c=n('input');c.type='checkbox';c.checked=mask.has(k);c.onchange=()=>{if(c.checked)mask.add(k);else mask.delete(k);update()};t.append(c,'Скрыть · '+label);a.append(t)
         }
         a.append(b('Показать всё',()=>{mask.clear();update();body.querySelectorAll('.covered').forEach(e=>{e.classList.remove('covered');e.removeAttribute('aria-label')});a.close()}));a.showModal()
       });
       action('Экспортировать текст',()=>J.download(d,false));action('Экспортировать JSON',()=>J.download(d,true));action('Копия всех заметок · JSON',()=>J.download(null,true));
       action('Удалить',()=>{if(!confirm('Удалить заметку «'+J.name(d)+'»? Учебный прогресс сохранится.'))return;J.remove(d);showWarning();back();syncMarks()});
       dlg.showModal()
     }
     const toggle=ico(small.matches?'К заметкам':hideList?'Показать список':'Скрыть список',small.matches?'chevron-left':'panel-left',()=>{
       if(small.matches)return back();hideList=!hideList;root.classList.toggle('solo',hideList);toggle.title=hideList?'Показать список':'Скрыть список';toggle.setAttribute('aria-label',toggle.title)
     });
     const fmt=b('Aa',format,'icon nt-icon');fmt.setAttribute('aria-label','Форматирование');fmt.title='Форматирование';
     bar.append(toggle,saved,fmt,ico('Вставить слово','book-open',insertWord),ico('Действия с заметкой','more',menu));
     right.append(bar,heading,body);
     if(fresh)body.focus()
   }
   draw();
   if(selected)edit(selected);
   else if(!small.matches&&J.pages.length){selected=J.ordered()[0];state.noteId=selected.id;edit(selected);draw()}
 }
 return {bookmark,addMany,sentence,grammar,membership,card,commit,syncMarks,page,note:membership}
})();
