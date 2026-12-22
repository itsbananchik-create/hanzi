'use strict';
const themes=[['light','Светлая','sun'],['dark','Тёмная','moon'],['system','Системная','monitor']];
function updatePrefs(changes,reset=false){
  const before=prefs;
  prefs=validatePrefs(reset?{}:{...prefs,...changes});
  if(before.rate!==prefs.rate) stopAudio();
  applyAppearance();
  if(before.compact!==prefs.compact) updatePanel();
  syncSettings();
  try{localStorage.setItem('hanzi-settings',JSON.stringify({version:1,...prefs}));}
  catch{notify('Сохранение недоступно. Настройки действуют до перезагрузки.');return;}
  if(reset) notify('Стандартные настройки восстановлены');
}
function segment(key,label,items,iconsOnly=false){
  const div=document.createElement('div');
  div.className='switch';
  div.setAttribute('role','group');
  div.setAttribute('aria-label',label);
  for(const [value,name,symbol] of items){
    const b=button(name+(key==='theme'?' тема':''),symbol,()=>updatePrefs({[key]:value}),'theme-choice');
    b.dataset.setting=key;
    b.value=value;
    if(!symbol)b.replaceChildren();
    if(!iconsOnly)b.append(name);
    div.append(b);
  }
  return div;
}
function syncSettings(){
  $$('[data-setting]').forEach(node=>{
    const value=prefs[node.dataset.setting];
    if(node.tagName==='BUTTON')node.setAttribute('aria-pressed',String(value)===node.value);
    else if(node.type==='checkbox')node.checked=value;
    else node.value=value;
  });
  const sample=$('#sample');
  if(sample)sample.replaceChildren(readingNode(formatWord(entries.get('学习'))));
}
function settingsPage(){
  content.insertAdjacentHTML('beforeend',`
    <div class="preferences">
      <section class="history-setting">
        <button id="search-history" class="line-action">${icon('history')} История поиска ${icon('chevron-right')}</button>
      </section>
      <section><h2>Внешний вид</h2>
        <div class="preview"><strong lang="zh">学习</strong><div><div id="sample"></div>Учиться</div></div>
        <div class="setting" id="sizes">Размер иероглифов</div>
      </section>
      <section><h2>Китайский язык</h2>
        <label class="setting">Формат пиньиня<select data-setting="format"><option value="marks">Со знаками · xuéxí</option><option value="numbers">С цифрами · xue2xi2</option><option value="plain">Без тонов · xuexi</option></select></label>
        <label class="setting">Показывать пиньинь<select data-setting="visibility"><option value="always">Всегда</option><option value="reveal">По нажатию</option><option value="hidden">Никогда</option></select></label>
        <div class="setting" id="speeds">Скорость произношения</div>
        <div class="setting test"><span lang="zh">你好，我喜欢学习汉语。</span></div>
        <label class="setting">Автоматически показывать порядок черт<input type="checkbox" data-setting="autoplay" role="switch"></label>
      </section>
      <section><h2>Управление</h2>
        <label class="setting">Звуки проверки ответов<input type="checkbox" role="switch" data-setting="answerSound"></label>
        <label class="setting">Горячие клавиши<input type="checkbox" role="switch" data-setting="hotkeys"></label>
        <button id="help" class="line-action">Справочник сочетаний клавиш ${icon('chevron-right')}</button>
      </section>
      <section><h2>Сброс настроек</h2><p>Заметки и история поиска сохранятся.</p>
        <button class="soft" id="reset">Восстановить настройки по умолчанию</button>
      </section>
      <details><summary>Правовая информация ${icon('chevron-right')}</summary>
      <article class="story"><h2>Политика конфиденциальности</h2>
      <p>Запросы, заметки, настройки, учебные ответы и резервная копия прогресса хранятся в браузере. Очистка данных сайта удаляет их. На общем устройстве используйте отдельный профиль. Экспортированные файлы остаются у вас.</p>
      <p>Сайт загружает файлы с сервера Hanzi. Хостинг может обрабатывать адрес IP и пути запросов, включая номера звуковых файлов и знаков. Для речи используются локальные голоса и готовые записи. Встроенному переводчику браузера может потребоваться загрузка модели. Аналитику и рекламу приложение не подключает.</p>
      <h2>Условия использования</h2><p>Учебная версия для самостоятельных занятий. Проверяйте важные переводы. Синтез речи может ошибаться в тонах. Условия сторонних материалов приведены по ссылкам ниже.</p>
      <h2>Источники и лицензии</h2><p><a href="sources.txt" target="_blank" rel="noopener">Перечень источников</a> · <a href="learning-report.html#licenses" target="_blank" rel="noopener">Тексты лицензий</a></p>
      <p>Данные черт © 1999 Arphic Technology Co., Ltd. Без гарантий. Распространение по <a href="ARPHICPL.TXT">Arphic Public License</a>.</p>
      <h2>Обращения правообладателей</h2><p>Контакт владельца пока не опубликован. Укажите ссылку на материал и основание обращения в сообщении владельцу проекта.</p></article></details>
    </div>`);
  $('#search-history').onclick=()=>push({page:'history'});
  $('#sizes').append(segment('size','Размер иероглифов',[['compact','Компактный'],['standard','Стандартный'],['large','Крупный']]));
  $('#speeds').append(segment('rate','Скорость произношения',[.5,.75,1,1.25].map(n=>[n,String(n).replace('.',',')+'×'])));
  $('.test').append(audioButton('你好，我喜欢学习汉语。','Проверить произношение',true));
  $$('select[data-setting],input[data-setting]').forEach(el=>el.onchange=()=>updatePrefs({[el.dataset.setting]:el.type==='checkbox'?el.checked:el.value}));
  $('#help').onclick=shortcutHelp;
  $('#reset').onclick=()=>updatePrefs({},true);
  $('details').append($('#about').content.cloneNode(true));
  syncSettings();
}

function formatWord(word,format=prefs.format){
  if(format==='numbers')return word.pinyinNumbered;
  return word.syllables.map((s,i)=>(i&&/^[aeo]/.test(plainPinyin(s))?"'":"")+(format==='plain'?plainPinyin(s):s)).join('');
}
function formatSentence(text){
  if(prefs.format==='marks')return text;
  if(prefs.format==='plain')return plainPinyin(text);
  return text.replace(/[\p{L}\p{M}]+/gu,s=>{
    const numbered=exampleReadings[s.toLowerCase()];
    if(!numbered)return s;
    return s[0]===s[0].toLowerCase()?numbered:numbered[0].toUpperCase()+numbered.slice(1);
  });
}
function readingNode(text){
  const reveal=prefs.visibility==='reveal';
  const el=document.createElement(reveal?'button':'span');
  el.className='py';
  if(reveal){
    const show=visible=>{
      el.textContent=visible?text:'Пиньинь';
      el.setAttribute('aria-expanded',visible);
      el.setAttribute('aria-label',visible?text+' · скрыть пиньинь':'Показать пиньинь');
    };
    show(false);
    el.onclick=()=>show(el.getAttribute('aria-expanded')==='false');
  }else if(prefs.visibility==='always') el.textContent=text;
  else el.hidden=true;
  return el;
}
function bindEntry(el,word){
  const open=document.createElement('button');
  open.className='open-entry';
  open.setAttribute('aria-label',word.hanzi+' · '+word.translation);
  open.onclick=()=>push({page:state.page,word});
  el.append(open);
  $('.reading',el).prepend(readingNode(formatWord(word)));
}
let playback=null;
function stopAudio(){
  const old=playback;
  playback=null;
  if(!old)return;
  old.media?.pause();
  if(old.voice)window.speechSynthesis?.cancel();
  old.restore();
}
function localMandarin(synth){
  const list=synth?.getVoices().filter(v=>v.localService&&/^zh[-_]CN($|[-_])/i.test(v.lang))||[];
  return list.find(v=>/premium|enhanced|natural|neural|高品质/i.test(v.name))||list[0]
}
function audioButton(text,label='Прослушать произношение',withText=false,opts={}){

  const b=button(label,'volume-2',toggle,'icon sound'+(withText?' demo':''));
  function paint(active){
    b.title=active?'Остановить':label;
    b.setAttribute('aria-label',b.title);
    b.innerHTML=icon(active?'stop':'volume-2');
    if(withText)b.append(b.title);
    b.setAttribute('aria-pressed',active);
  }
  paint(false);
  function toggle(){
    const rate=opts.slow?Math.max(.4,prefs.rate*.65):prefs.rate;
    const same=playback?.button===b;
    stopAudio();
    if(same)return;
    const current=playback={button:b,restore:()=>paint(false)};
    paint(true);
    const finish=()=>{if(playback===current)stopAudio();};
    function fallback(){
      if(playback!==current||current.media)return;
      const file=[...text].map(c=>c.codePointAt(0)).join('-')+(opts.suffix||'');
      if(opts.private||!recordings.has(file)){finish();notify('Локальный звук недоступен');opts.onFail?.();return}
      const a=current.media=new Audio('audio/'+file+'.mp3?v=melov1');
      a.playbackRate=rate; a.preservesPitch=true;
      a.onended=finish;
      a.play().catch(e=>{
        if(playback!==current)return;
        finish();if(e.name!=='NotAllowedError')opts.onFail?.();notify('Китайская озвучка недоступна на этом устройстве.');
      });
    }
    try{
      if((!opts.private&&hasRecording(text,opts.suffix||""))||opts.local||otherReadings[text]||text==='两')return fallback();
      const synth=window.speechSynthesis;
      const voice=localMandarin(synth);
      if(!voice||!window.SpeechSynthesisUtterance)return fallback();
      const u=current.voice=new SpeechSynthesisUtterance(text);
      Object.assign(u,{voice,lang:'zh-CN',rate,onend:finish,onerror:fallback});
      synth.speak(u);
    }catch{fallback();}
  }
  return b;
}

function modal(title){
  const d=document.createElement('dialog');
  const titleId='modal-'+crypto.randomUUID();
  d.setAttribute('aria-labelledby',titleId);
  d.innerHTML='<header><h2 ></h2></header>';
  $('h2',d).id=titleId;
  $('h2',d).textContent=title;
  $('header',d).append(button('Закрыть','x',()=>d.dismiss()));
  d.dismiss=()=>{
    if(d.classList.contains('closing'))return;
    d.classList.add('closing');
    if(matchMedia('(prefers-reduced-motion: reduce)').matches)d.close();
    else setTimeout(()=>d.close(),155);
  };
  d.onclose=()=>d.remove();
  d.oncancel=e=>{e.preventDefault();d.dismiss();};
  d.onclick=e=>{
    const r=d.getBoundingClientRect();
    if(e.target===d&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))d.dismiss();
  };
  document.body.append(d);
  return d;
}
const shortcuts=[
  ['Ctrl / ⌘ + K','Перейти к поиску',()=>{if(home.hidden)navigate('home');query.focus();query.select();}],
  ['Esc','Закрыть окно или меню'],
  ['Alt + 1','Главная',()=>navigate('home')],
  ['Alt + 2','Словарь',()=>navigate('dictionary')],
  ['Alt + 3','Заметки',()=>navigate('favorites')],
  ['Alt + P','Произнести слово или остановить',()=>$('.pronunciation .sound')?.click()],
  ['Alt + T','Переключить тему',()=>updatePrefs({theme:html.dataset.theme==='light'?'dark':'light'})],
  ['Alt + B','Добавить слово в заметки',()=>$('.favorite')?.click()],
  ['Alt + H','Открыть справку',shortcutHelp]
];
function shortcutHelp(){
  const d=modal('Горячие клавиши');
  for(const [key,desc] of shortcuts)d.insertAdjacentHTML('beforeend','<div class="key-row">'+desc+'<kbd>'+key+'</kbd></div>');
  d.showModal();
}
document.addEventListener('keydown',e=>{
  if(!prefs.hotkeys||e.isComposing||e.repeat||e.defaultPrevented||$('dialog[open]'))return;
  const focus=(e.metaKey!==e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.code==='KeyK';
  if(!focus&&e.target.closest('input:not([type=checkbox]),select,textarea,[contenteditable]'))return;
  const alt=e.altKey&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey;
  const action=focus?shortcuts[0]:alt&&shortcuts.find(([key])=>key==='Alt + '+e.code.replace(/^(Key|Digit)/,''));
  if(!action||(!state.word&&['KeyP','KeyB'].includes(e.code)))return;
  e.preventDefault();
  if(!$('#scrim').hidden)setMenu(false);
  action[2]();
});
const cardHash=word=>word?'#word/'+encodeURIComponent(word.id)+(word.alternate?'/'+word.pinyinNumbered:''):'';
const cardUrl=word=>location.href.split('#')[0]+cardHash(word);
function syncAddress(word){
  if(location.hash!==cardHash(word))history.replaceState(null,'',cardUrl(word));
}
function openAddress(){
  const word=searchableEntries.find(w=>cardHash(w)===location.hash);
  $('dialog[open]')?.close();
  setMenu(false);
  stack=[];
  query.value=word?.hanzi||'';
  cancelSearch();
  render({page:'home',word});
}
async function copyText(text,dialog){
  let ok=false;
  try{await navigator.clipboard.writeText(text);ok=true;}
  catch{
    const area=document.createElement('textarea');
    area.value=text;
    (dialog||document.body).append(area);
    area.select();
    try{ok=document.execCommand('copy');}catch{}
    area.remove();
  }
  if(dialog?.open)dialog.close();
  notify(ok?'Скопировано':'Не удалось скопировать. Проверьте доступ к буферу обмена.');
}
function shareWord(word){
  const d=modal('Поделиться');
  const url=cardUrl(word);
  const text=word.hanzi+' — '+formatWord(word,'marks')+'\n'+[word.translation,...word.additional].join(', ').replace(/\.$/,'')+'.\n\nHanzi — учебный словарь китайского языка.';
  const intro=document.createElement('p');
  intro.lang='zh';
  intro.textContent=word.hanzi;
  d.append(intro);
  function option(label,symbol,run){
    const b=button(label,symbol,run,'line-action share');
    b.append(label);d.append(b);
  }
  option('Скопировать ссылку','link',()=>copyText(url,d));
  option('Скопировать слово, пиньинь и перевод','copy',()=>copyText(text,d));
  if(navigator.share&&(!navigator.canShare||navigator.canShare({url}))){
    option('Поделиться через устройство','share',async()=>{
      try{await navigator.share({title:word.hanzi+' · Hanzi',url});d.close();}
      catch(e){if(e.name!=='AbortError'){d.close();notify('Меню отправки недоступно. Скопируйте ссылку.');}}
    });
  }
  d.showModal();
}
function exportReport(report){
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([JSON.stringify(report,null,2)],{type:'application/json;charset=utf-8'}));
  a.download='Hanzi-'+(report.entryId||'feedback')+'.json';
  document.body.append(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href),30000);
}
