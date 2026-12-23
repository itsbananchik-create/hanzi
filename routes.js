'use strict';
// Keep only dictionary identifiers in history. Rehydrate live entries on Back/Forward.
const routes=(()=>{
  history.scrollRestoration='manual';
  const byHash=new Map(searchableEntries.map(w=>[cardHash(w),w]));
  function pack(v){
    return {page:v.page,noteId:v.noteId,tab:v.tab,scroll:v.scroll,viewed:v.viewed,catalog:v.catalog,grammar:v.grammar,
      word:cardHash(v.word),result:v.result&&{kind:v.result.kind,ids:v.result.words.map(cardHash)}};
  }
  function unpack(v){
    return {...v,word:byHash.get(v.word),result:v.result&&{kind:v.result.kind,words:v.result.ids.map(id=>byHash.get(id)).filter(Boolean)}};
  }
  function hash(v){
    if(v.word)return cardHash(v.word);
    if(v.page==='about')return '#about';
    if(v.page==='settings')return '#settings';
    if(v.page==='history')return '#settings/history';
    if(v.page==='favorites')return '#notes'+(v.noteId?'/'+v.noteId:'');
    if(v.page==='study')return '#study/'+(v.tab||'lessons');
    if(v.page==='grammar'){
      const g=v.grammar||{tab:'all'};
      return '#grammar/'+(g.tab==='rule'?'rule/'+encodeURIComponent(g.id):g.tab);
    }
    if(v.page==='reader')return '#reader';
    if(v.page==='dictionary'){
      const {tab='all',topic,book,lesson}=v.catalog||{};
      return '#dictionary/'+[tab,topic,book,lesson].filter(Boolean).map(encodeURIComponent).join('/');
    }
    return '';
  }
  function update(replace=true,scroll=window.scrollY){
    const url=location.href.split('#')[0]+hash(state);
    const data={hanzi:1,view:pack({...state,scroll}),parents:stack.map(pack),query:isHiddenQuery(query.value)?'':query.value};
    history[replace?'replaceState':'pushState'](data,'',url);
  }
  function restore(){
    $('dialog[open]')?.close();setMenu(false);
    const data=history.state;
    if(data?.hanzi===1&&hash(unpack(data.view))===location.hash){
      if(isHiddenQuery(data.query)){stack=[];query.value='';cancelSearch();render({page:'home'});return;}
      query.value=data.query||'';cancelSearch();
      stack=data.parents.map(unpack);
      render(unpack(data.view));return;
    }
    if(location.hash==='#settings'||location.hash==='#settings/history'){
      stack=[];query.value='';cancelSearch();
      render({page:location.hash==='#settings'?'settings':'history'});return;
    }
    if(location.hash.startsWith('#notes')){stack=[];query.value='';cancelSearch();render({page:'favorites',noteId:location.hash.split('/')[1]});return;}
    if(location.hash.startsWith('#study')){stack=[];query.value='';cancelSearch();render({page:'study',tab:location.hash.split('/')[1]});return;}
    if(location.hash.startsWith('#grammar')){
      const [,tab='all',id]=location.hash.split('/');
      stack=[];query.value='';cancelSearch();render({page:'grammar',grammar:{tab,id}});return;
    }
    if(location.hash==='#about'){stack=[];query.value='';cancelSearch();render({page:'about'});return;}
    if(location.hash==='#reader'){stack=[];query.value='';cancelSearch();render({page:'reader'});return;}
    if(location.hash.startsWith('#dictionary')){
      const [,tab='all',a,b]=location.hash.split('/');
      stack=[];query.value='';cancelSearch();
      render({page:'dictionary',catalog:{tab,...(tab==='topics'?{topic:a}:{book:a,lesson:b})}});return;
    }
    openAddress();
  }
  let timer;
  addEventListener('scroll',()=>{
    clearTimeout(timer);
    timer=setTimeout(()=>{if(['reader','dictionary','grammar'].includes(state.page)&&hash(state)===location.hash)update();},135);
  },{passive:true});
  addEventListener('popstate',()=>{clearTimeout(timer);restore();});
  return {update,restore};
})();
