'use strict';
const $ = (selector, root=document) => root.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const html = document.documentElement;
const mobile = matchMedia('(max-width: 760px)');
const controllers = new Set();
const query = $('#query');
const content = $('#content');
const home = $('#home');
const pages = {
  home:['Главная','house'], dictionary:['Словарь','book-open'],
  reader:['Разбор текста','reader'], favorites:['Заметки','note'], history:['История поиска','history'],
  study:['Обучение','graduation-cap'], grammar:['Грамматика','languages'], about:['О проекте','info'], settings:['Настройки','settings']
};
const icon = name => `<svg aria-hidden="true"><use href="#i-${name}"/></svg>`;
function read(key, fallback) {
  try { return JSON.parse(localStorage.getItem('hanzi-'+key)) ?? fallback; }
  catch { return fallback; }
}
function save(key, value) {
  try { localStorage.setItem('hanzi-'+key, JSON.stringify(value)); } catch {}
}
function isHiddenQuery(value){
  return typeof value==='string'&&cleanQuery(value).toLowerCase()==='тузик';
}
const historyData=read('history',[]);
const historyKeys=new Set();
const validHistory=Array.isArray(historyData)?historyData:[];
let recent=validHistory.filter(item=>{
  if(isHiddenQuery(item?.query)||typeof item?.query!=='string' || !Number.isFinite(item.at) || !cleanQuery(item.query)) return false;
  const key=dictionarySearch.historyKey(item.query);
  if(historyKeys.has(key)) return false;
  historyKeys.add(key);
  return true;
});
if(validHistory.some(item=>isHiddenQuery(item?.query)))save('history',recent);
const viewedData=read('viewed',[]);
let viewed=Array.isArray(viewedData)?[...new Set(viewedData)].filter(id=>entriesById.has(id)):[];
let state = {page:'home'};
let stack = [];
let toastTimer;
function notify(text) {
  const box=$('#notice');
  box.textContent=text;
  box.hidden=false;
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>box.hidden=true,3200);
}
function button(label, name, onClick, className='icon') {
  const b=document.createElement('button');
  b.className=className;
  b.setAttribute('aria-label',label);
  b.title=label;
  b.innerHTML=icon(name);
  b.onclick=onClick;
  return b;
}
function setMenu(open) {
  $('#sidebar').classList.toggle('open',open);
  $('#scrim').hidden=!open;
  $('#open').setAttribute('aria-expanded',open);
  $('#sidebar').inert=mobile.matches && !open;
  $('main').inert=open;
  $('#mobile').inert=open;
  if (open) $('#collapse').focus();
}
function updatePanel() {
  const compact=html.classList.contains('compact') && !mobile.matches;
  $('#collapse').innerHTML=icon(mobile.matches?'x':'panel-left');
  const label=mobile.matches?'Закрыть меню':compact?'Развернуть меню':'Свернуть меню';
  $('#collapse').setAttribute('aria-label',label);
  $('#collapse').title=label;
  setMenu(false);
}
$('#open').onclick=()=>setMenu(true);
$('#scrim').onclick=()=>setMenu(false);
$('#collapse').onclick=()=>{
  if (!mobile.matches) updatePrefs({compact:!prefs.compact});
  updatePanel();
};
mobile.addEventListener('change',updatePanel);
updatePanel();
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && !$('#scrim').hidden) {setMenu(false);$('#open').focus();}
});
for (const [page,[label,symbol]] of Object.entries(pages)) {
  if(page==='history') continue;
  const b=button(label,symbol,()=>navigate(page),'nav');
  b.dataset.page=page;
  b.removeAttribute('title');
  b.innerHTML+=`<span>${label}</span>`;
  $(page==='settings'?'#settings-link':'nav').append(b);
}
$$('.brand').forEach(b=>b.onclick=()=>navigate('home'));
$('#theme').append(segment('theme','Тема',themes,true));
syncSettings();
function clearView() {
  reader.leave();
  controllers.forEach(c=>c.cancel());
  controllers.clear();
  stopAudio();
  content.replaceChildren();
  $('#message').textContent='';
  $('#notice').hidden=true;
}
function navigate(page, value='') {
  routes.update();
  stack=[];
  query.value=value;
  cancelSearch();
  setMenu(false);
  render({page},true);
  if (value) query.focus();
}
function push(next) {
  routes.update();
  stack.push({...state,scroll:window.scrollY});
  render(next,true);
}
function render(next,newRoute=false) {
  clearView();
  state=next;

  const {page,word,result}=state;
  const search=page==='home';
  home.hidden=!search&&!word;
  const landed=search&&!word&&!result&&!next.portrait;
  home.classList.toggle('landing',landed);
  content.hidden=landed;
  $$('.nav').forEach(b=>b.setAttribute('aria-current',b.dataset.page===(page==='history'?'settings':page)?'page':'false'));
  document.title=(word?.hanzi || pages[page][0])+' · Hanzi';
  if(page==='history'&&!word&&!stack.length){
    const back=button('Назад · Настройки','chevron-left',()=>navigate('settings'),'back');
    back.append('Настройки');
    content.append(back);
  }else if(stack.length&&(word||page!=='dictionary')) {
    const prev=stack.at(-1);
    const title=prev.word?.hanzi || (prev.result?'Результаты':pages[prev.page][0]);
    const back=button('Назад · '+title,'chevron-left',()=>history.back(),'back');
    back.append(title);
    content.append(back);
  }
  if(word) {remember(word);renderEntry(word);}
  else if(next.portrait) renderPortrait();
  else if(result) renderResults(result);
  else if(!search) renderPage(page);
  personal.syncMarks();
  routes.update(!newRoute,next.scroll||0);
  window.scrollTo(0,next.scroll||0);
}
const searchButton=$('#search-button');
let pendingSearch;
function syncQuery() {
  $('#clear').hidden=!query.value;
  searchButton.disabled=!!pendingSearch || !cleanQuery(query.value);
  searchButton.setAttribute('aria-busy',String(!!pendingSearch));
}
function cancelSearch() {
  if(pendingSearch) cancelAnimationFrame(pendingSearch);
  pendingSearch=undefined;
  syncQuery();
}
query.oninput=()=>{
  cancelSearch();
  $('#message').textContent='';
  if (state.word||state.result||state.portrait) {
    stack=[];
    clearView();
    syncAddress();
    state={page:'home'};
    document.title='Поиск · Hanzi';
    content.hidden=true;
  }
};
$('#clear').onclick=()=>{navigate('home');query.focus();};
function showSearch(value) {
  const text=cleanQuery(value);
  if(!text) return;
  const oldTop=home.hidden?null:$('.search-box').getBoundingClientRect().top;
  content.getAnimations().forEach(animation=>animation.cancel());
  query.value=text;
  syncQuery();
  if(isHiddenQuery(text)){
    stack=[];
    render({page:'home',portrait:true});
    return;
  }
  const result=dictionarySearch.find(text);
  const next=result.kind==='exact' && result.words.length===1
    ? {page:'home',word:result.words[0]} : {page:'home',result};
  stack=[];
  render(next);
  const key=dictionarySearch.historyKey(text);
  recent=[{query:text,at:Date.now()},...recent.filter(item=>dictionarySearch.historyKey(item.query)!==key)].slice(0,100);
  save('history',recent);
  if(oldTop===null || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const delta=oldTop-$('.search-box').getBoundingClientRect().top;
  if(Math.abs(delta)>20) {
    content.animate([{opacity:0},{opacity:0,offset:.68},{opacity:1}],{duration:320});
    $('.search-box').animate([{transform:'translateY('+delta+'px)'},{transform:'translateY(0)'}],{duration:310,easing:'cubic-bezier(.2,.8,.2,1)'});
  }
}
searchButton.onclick=event=>{
  if(pendingSearch || !cleanQuery(query.value)) return;
  pendingSearch=requestAnimationFrame(()=>{
    pendingSearch=undefined;
    try {
      showSearch(query.value);
      if(event.detail===0) content.focus({preventScroll:true});
    }
    finally { syncQuery(); }
  });
  syncQuery();
};
syncQuery();

function renderPortrait(){
  const page=document.createElement('article');
  page.className='imperial-portrait';
  const image=document.createElement('img');
  image.src='portrait-74f9.png';
  image.alt='Пёс в золотой короне и красной мантии рядом с совой и глобусом';
  const copy=document.createElement('div');
  const title=document.createElement('h1');
  title.textContent='Великий Тузик Бобик';
  const line=document.createElement('p');
  line.textContent='Дима тузик боткин алехин тузище бом бом дима димка димон у в руке хуняма хуха харитоныч леопольд хунямыч бобик сдох натянуть сову на глобус гусик блин горелый';
  copy.append(title,line);
  page.append(copy,image);
  content.append(page);
}
function renderResults({kind,words}) {
  if(kind==='missing') {
    heading('Ничего не найдено');
    const message=document.createElement('p');
    message.className='miss';
    message.textContent='В словаре нет записи для «'+cleanQuery(query.value)+'». Проверьте написание или попробуйте другой перевод.';
    content.append(message);
    if(words.length) {
      content.insertAdjacentHTML('beforeend','<h3>Похожие слова</h3>');
      list(words);
    }
    return;
  }
  const titles={exact:'Результаты',partial:'Частичные совпадения',tones:'Другие варианты тона'};
  list(words,titles[kind]);
}
function remember(word) {
  viewed=[word.id,...viewed.filter(id=>id!==word.id)].slice(0,100);
  save('viewed',viewed);
}
function renderHistory(h) {
  h.classList.add('history-title');
  if(!recent.length && !viewed.length) {
    content.insertAdjacentHTML('beforeend','<p>Здесь появятся ваши запросы и просмотренные слова.</p>');
    return;
  }
  const clear=button('Очистить историю','trash-2',()=>{
    recent=[];
    viewed=[];
    save('history',recent);
    save('viewed',viewed);
    render(state);
  },'secondary');
  clear.append('Очистить');
  h.append(clear);
  const tabs=document.createElement('div');
  tabs.className='history-tabs';
  const isViewed=!!state.viewed;
  for(const [label,mode] of [['Запросы',false],['Просмотренные слова',true]]) {
    const b=document.createElement('button');
    b.textContent=label;
    b.setAttribute('aria-pressed',mode===isViewed);
    b.onclick=()=>{
      if(mode===isViewed) return;
      render({page:'history',viewed:mode});
      $('.history-tabs [aria-pressed=true]').focus({preventScroll:true});
    };
    tabs.append(b);
  }
  content.append(tabs);
  const items=isViewed?viewed:recent;
  if(!items.length) {
    const empty=document.createElement('p');
    empty.textContent=isViewed?'Вы пока не открывали карточки.':'Список запросов пуст.';
    content.append(empty);
  }
  items.forEach((item,index)=>{
    const row=document.createElement('div');
    row.className='history-line';
    const word=isViewed?entriesById.get(item):null;
    const label=word?word.hanzi:item.query;
    const open=word?wordRow(word):button(label,'clock-3',()=>showSearch(item.query),'history');
    if(!word) {
      const text=document.createElement('span');
      text.textContent=label;
      const date=document.createElement('time');
      date.textContent=new Date(item.at).toLocaleDateString('ru',{month:'short',day:'numeric'});
      open.append(text);open.title=label+' · '+date.textContent;
    }
    const remove=button('Удалить «'+label+'»','x',()=>{
      if(isViewed) {
        viewed=viewed.filter(id=>id!==item);
        save('viewed',viewed);
      } else {
        recent=recent.filter(record=>record!==item);
        save('history',recent);
      }
      render({...state,scroll:window.scrollY});
      const buttons=$$('.history-line .icon');
      const focus=buttons[index] || buttons.at(-1) || $('.history-tabs button');
      focus?.focus({preventScroll:true});
    });
    row.append(open,remove);
    content.append(row);
  });
}
function heading(text) {
  const h=document.createElement('h1');
  h.textContent=text;
  content.append(h);
  return h;
}
function levelLabel(word) {
  if(!word.hsk) return '';
  return `<span title="${word.hsk.system} · уровень ${word.hsk.level}">HSK ${word.hsk.level}</span>`;
}
function wordRow(word) {
  const b=document.createElement('div');
  b.className='row';
  b.innerHTML=`<strong lang="zh">${word.hanzi}</strong>
    <span class="reading"></span>
    <span class="definition">${word.translation}</span>
    <span class="labels"><span>${word.partOfSpeech||''}</span>${levelLabel(word)}</span>
    ${icon('chevron-right')}`;
  $('svg',b).replaceWith(personal.bookmark(word));
  bindEntry(b,word);
  return b;
}
function list(words,title) {
  if(title) heading(title);
  if(!words.length) {
    content.insertAdjacentHTML('beforeend','<p>Пока нет слов.</p>');
    return;
  }
  const rows=document.createElement('div');
  rows.className='rows';
  for(const word of words){
    const row=wordRow(word);
    const actions=document.createElement('div');actions.className='search-audio';
    actions.append(wordAudio(word),$('.nb-mark',row));row.append(actions);rows.append(row);
  }
  content.append(rows);
}
function renderPage(page) {
  const title=pages[page][0];
  if(page==='study')return learning.page();
  if(page==='grammar')return grammarPage.page();
  if(page==='reader')return reader.page();
  if(page==='dictionary') return catalog.page();
  if(page==='favorites') return personal.page();
  const h=heading(title);
  if(page==='history') return renderHistory(h);

  if(page==='about')return content.append($('#about').content.cloneNode(true));
  if(page==='settings')settingsPage();
}
function toneChart(tone) {
  const paths=['','M3 5H43','M3 18Q20 19 43 4','M3 18Q21 39 43 9','M3 4L43 27','M20 17h4'];
  const label=tone==='5'?'Нейтральный тон':tone+'-й тон';
  return `<span class="tone"><svg viewBox="0 0 46 32" aria-hidden="true"><path class="lines" d="M0 5H46M0 16H46M0 27H46"/><path d="${paths[tone]}"/></svg>${label}</span>`;
}
routes.restore();
