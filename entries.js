// Keep generated spellings in sync with the syllables of the original entry.
function plainPinyin(text) {
  return text.normalize('NFD').replace(/[\u0300\u0301\u0304\u030c]/g,'').normalize('NFC');
}
function prepareEntry(record) {
  const syllables=record.pinyin.toLowerCase().trim().split(/\s+/);
  const tones=record.tone.split(/\s*\+\s*/);
  const plain=syllables.map(plainPinyin);
  return {
    ...record,
    pinyinPlain:plain.join(''),
    pinyinNumbered:plain.map((s,i)=>s+tones[i]).join(''),
    syllables,tones
  };
}
const allEntries=dictionaryData.map(prepareEntry);
const entries=new Map(allEntries.map(word=>[word.hanzi,word]));
const entriesById=new Map(allEntries.map(word=>[word.id,word]));
const WORDS=allEntries.filter(word=>!word.component);

const alternateEntries=new Map(Object.entries(otherReadings).map(([z,data])=>{
  const base=entries.get(z);
  return [z,prepareEntry({...base,...data,hsk:null,alternate:true,meanings:[data.translation,...data.additional]})];
}));
const searchableEntries=[...allEntries,...alternateEntries.values()];
