'use strict';

function cleanQuery(text) {
  return text.normalize('NFKC').trim().replace(/\s+/g,' ');
}
function foldText(text) {
  return cleanQuery(text).toLowerCase().replace(/ё/g,'е').replace(/[’‘]/g,"'");
}
function parseQuery(text) {
  const key=foldText(text);
  if (/\p{Script=Han}/u.test(key) && !/[\p{Script=Latin}\p{Script=Cyrillic}]/u.test(key)) return {hanzi:key.replace(/\s+/g,'')};
  if (/\p{Script=Cyrillic}/u.test(key)) return {ru:key};
  if (!key) return {};
  const formats={en:key};
  if (/^[a-züāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜńňǹḿ0-5:'·\s-]+$/u.test(key)) {
    const marked=key.replace(/u:|v/g,'ü').replace(/['·\s-]/g,'').replace(/0/g,'5');
    if (/^[^0-9:]+(?:[1-5][^0-9:]*)*$/.test(marked)) {
      formats.marked=marked;
      formats.py=plainPinyin(marked).replace(/[1-5]/g,'');
    }
  }
  return formats;
}

// Validate numeric, accented or mixed tones against each candidate's syllable boundaries.
function matchesTones(word,marked) {
  let rest=marked;
  for(const [i,syllable] of word.syllables.entries()) {
    const chunk=rest.slice(0,syllable.length);
    if (chunk!==syllable && chunk!==plainPinyin(syllable)) return false;
    rest=rest.slice(syllable.length);
    if (/^[1-5]/.test(rest)) {
      if (rest[0]!==word.tones[i]) return false;
      rest=rest.slice(1);
    }
  }
  return !rest;
}

// Bounded edit distance with adjacent transpositions, used only for near misses.
function distance(a,b,limit) {
  if (Math.abs(a.length-b.length)>limit) return limit+1;
  let previous=Array.from({length:b.length+1},(_,i)=>i);
  let older;
  for(let i=1;i<=a.length;i++) {
    const row=[i];
    let minimum=i;
    for(let j=1;j<=b.length;j++) {
      const substitution=previous[j-1]+Number(a[i-1]!==b[j-1]);
      row[j]=Math.min(previous[j]+1,row[j-1]+1,substitution);
      if(i>1 && j>1 && a[i-1]===b[j-2] && a[i-2]===b[j-1]) {
        row[j]=Math.min(row[j],older[j-2]+1);
      }
      minimum=Math.min(minimum,row[j]);
    }
    if(minimum>limit) return limit+1;
    older=previous;
    previous=row;
  }
  return previous[b.length];
}

function createSearch(words) {
  const indices={hanzi:new Map(),py:new Map(),ru:new Map(),en:new Map()};
  function index(language,key,word,rank) {
    if (!key) return;
    const terms=indices[language];
    if (!terms.has(key)) terms.set(key,[]);
    terms.get(key).push({word,rank});
  }
  for (const word of words) {
    index('hanzi',word.hanzi,word,0);
    index('py',word.pinyinPlain,word,2);
    index('ru',foldText(word.translation),word,3);
    word.english.forEach((s,i)=>index('en',foldText(s),word,i===0?3:4));
    for(const value of [...word.additional,...word.aliases]) {
      const key=foldText(value);
      const lang=/\p{Script=Cyrillic}/u.test(key)?'ru':/\p{Script=Han}/u.test(key)?'hanzi':'en';
      index(lang,key,word,4);
    }
  }
  function historyKey(text) {
    const q=parseQuery(text);
    if(q.hanzi) return q.hanzi;
    if(q.ru) return q.ru;
    const choices=indices.py.get(q.py);
    if (!choices) return q.en;
    if (q.marked===q.py) return q.py;
    const hit=choices.find(({word})=>matchesTones(word,q.marked));
    return hit?.word.pinyinNumbered || q.marked;
  }
  function find(text,browse=false,accept=null) {
    const q=parseQuery(text);
    const hits=new Map();
    function offer(word,rank,penalty=0) {
      if(accept&&!accept(word))return;
      const existing=hits.get(word.id);
      if(!existing || rank<existing.rank || (rank===existing.rank && penalty<existing.penalty)) {
        hits.set(word.id,{word,rank,penalty});
      }
    }
    function sorted() {
      return [...hits.values()].sort((a,b)=>a.rank-b.rank || a.penalty-b.penalty ||
        Number(a.word.component)-Number(b.word.component) || a.word.hanzi.length-b.word.hanzi.length)
        .map(hit=>hit.word);
    }
    const channels=Object.keys(indices).filter(lang=>q[lang]);
    const explicit=q.marked && q.marked!==q.py;
    for(const lang of channels) {
      for(const {word,rank} of indices[lang].get(q[lang])||[]) {
        if(lang==='py' && explicit) {
          if (matchesTones(word,q.marked)) offer(word,1);
        } else offer(word,rank);
      }
    }
    if(!browse&&hits.size) return {kind:'exact',words:sorted()};
    if(!browse&&explicit && indices.py.has(q.py)) {
      for(const {word} of indices.py.get(q.py)) offer(word,2);
      return {kind:'tones',words:sorted()};
    }
    for(const lang of channels) {
      const key=q[lang];
      if (!browse && key.length<2 && lang!=='hanzi') continue;
      for(const [term,values] of indices[lang]) {
        const offset=term.indexOf(key);
        if(offset<0) continue;
        for(const {word} of values) {
          if(explicit&&lang==='py'&&!word.syllables.some((_,i)=>word.syllables.slice(i).some((_,j)=>
            matchesTones({syllables:word.syllables.slice(i,i+j+1),tones:word.tones.slice(i)},q.marked))))continue;
          offer(word,5,(offset?100:0)+term.length-key.length);
        }
      }
    }
    if(browse||hits.size) return {kind:'partial',words:sorted()};
    for(const lang of channels) {
      const key=q[lang];
      if(key.length<3 || key.length>48 || lang==='hanzi') continue;
      const limit=key.length>=7?2:1;
      for(const [term,values] of indices[lang]) {
        if(term.length<3 || Math.abs(term.length-key.length)>limit) continue;
        const edits=distance(term,key,limit);
        if(edits>limit) continue;
        for(const {word,rank} of values) offer(word,6,edits*10+rank);
      }
    }
    return {kind:'missing',words:sorted().slice(0,5)};
  }
  return {find,historyKey};
}
const dictionarySearch=createSearch(searchableEntries);
