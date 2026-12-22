dictionaryData.push(...[{"id":"hz-4e24","hanzi":"两","pinyin":"liǎng","tone":"3","translation":"Два","additional":["две","оба"],"english":["two","both"],"aliases":[],"partOfSpeech":"числительное","hsk":null,"component":false,"meanings":["Два"],"exampleHanzi":"我有两本书。","examplePinyin":"Wǒ yǒu liǎng běn shū.","exampleRu":"У меня две книги."},{"id":"hz-884c","hanzi":"行","pinyin":"xíng","tone":"2","translation":"Годиться","additional":["можно","идти"],"english":["OK","to go","to walk"],"aliases":[],"partOfSpeech":"глагол","hsk":null,"component":false,"meanings":["Годиться"],"exampleHanzi":"明天去，行吗？","examplePinyin":"Míngtiān qù, xíng ma?","exampleRu":"Завтра пойдём, можно?"}]);
const otherReadings={"行":{"pinyin":"háng","tone":"2","translation":"Ряд","additional":["строка","отрасль"],"english":["row","line","profession"],"partOfSpeech":"существительное","aliases":[]},"好":{"pinyin":"hào","tone":"4","translation":"Любить","additional":["увлекаться"],"english":["to be fond of"],"partOfSpeech":"глагол","aliases":[]},"看":{"pinyin":"kān","tone":"1","translation":"Присматривать","additional":["сторожить"],"english":["to guard"],"partOfSpeech":"глагол","aliases":[]}};
// HSK 2.0, Level 2 — https://xuetang.app/hsk/2.0/level-2
for(const item of dictionaryData){
  if(!item.hsk&&['两','给','送','号','出','高','再'].includes(item.hanzi))item.hsk={system:'HSK 2.0',level:2};
  if(item.hanzi==='对')item.partOfSpeech='прилагательное';
  if(['给','对','和'].includes(item.hanzi))item.parts=[item.partOfSpeech,'предлог'];
  if(item.hanzi==='站')item.parts=['существительное','глагол'];
}
