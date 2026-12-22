'use strict';
const issues=[];
for(const file of ['vendor/opencc.js','vendor/pinyin.js','reader-grammar.js']){
  try{importScripts(file);}catch{issues.push('Модуль '+file+' недоступен. Проверьте подключение и повторите разбор.');}
}
const simplify=self.OpenCC?OpenCC.Converter({from:'t',to:'cn'}):s=>s;
const han=/\p{Script=Han}/u;
const units=new Set('个本张只杯块位件条台辆岁次名双支把家口匹瓶碗朵间'.split(''));
const number=/^[一二两三四五六七八九十百千万亿零〇\d]+$/;
const phrases=new Set('每天 每年 每月 每次 比较 星期一 星期二 星期三 星期四 星期五 星期六 星期日 星期天 正在 没有 因为 所以 虽然 但是 如果 一边 越来越 银行 行长 行业 行走 行人 自行车 不行 长大 长城 校长 家长 重复 重要 重新 音乐 快乐 乐器 还有 还是 还给 还书 还钱 觉得 得到 了解 为了 睡着 看着 穿着 吃饭 非常 可能 已经 可以 现在 今天 明天 明年 一起 一样 一直 一点儿 上海 学习 汉语 北京大学 中国人'.split(' '));
const segmenter=new Intl.Segmenter('zh-Hans',{granularity:'word'});
function refine(text,db){
  if(db.has(text)||phrases.has(text)||[...text].length<2||number.test(text))return [text];
  const pieces=text.match(/^([一二两三四五六七八九十百千万亿零〇\d]+)(.)(.*)$/u);
  if(pieces&&units.has(pieces[2]))return [pieces[1],pieces[2],...pieces[3]?refine(pieces[3],db):[]];
  // ICU also recognizes phrases such as 我想去. Split only grammatical boundaries.
  const m=text.match(/^(我们|你们|他们|她们|今天|明天|昨天|现在|因为|所以|正在|虽然|但是|如果|一边|没有|[我你他她您不没是有这那在很想还比就也都越])(.+)$/u);
  if(m&&!/^(有名|有趣|有关|有时|有些|有点|不但|不错|不要紧|不如|不好意思|不仅|现在|想法|想象|还是|还有|这里|那里|这样|那么|这么|这是个例外的词$)/.test(text))
    return [m[1],...refine(m[2],db)];
  if(/^[跑看写说听学唱读玩吃做长]得$|^[走吃看买来去喝读写做]了$|^看得懂$/.test(text))return [...text];
  const tail=text.match(/^(.+)([了吗呢的着是])$/u);
  if(tail&&(db.has(tail[1])||phrases.has(tail[1])))return [...refine(tail[1],db),tail[2]];
  if(/^(看书|喝茶|喝水|学汉语|去学校|吃苹果|看电视|看电影|买书|学中文|去银行|读书|上课|写字|听音乐|看得懂)$/.test(text))
    return [text[0],...refine(text.slice(1),db)];
  return [text];
}
function splitSentence(s,db,custom){
  const words=[];
  for(const run of s.raw.matchAll(/\p{Script=Han}+|[\p{Script=Latin}\p{Script=Cyrillic}\p{M}\p{N}]+(?:[.'’\-][\p{Script=Latin}\p{Script=Cyrillic}\p{M}\p{N}]+)*|\s+|./gu)){
    const raw=run[0],start=s.start+run.index;
    if(!han.test(raw)){words.push({start,end:start+raw.length,raw,zh:false});continue;}
    const normalized=simplify(raw);
    let bounds=new Set([0,raw.length]);
    if(normalized.length===raw.length){
      const pieces=[];
      for(const {segment} of segmenter.segment(normalized))pieces.push(...refine(segment,db));
      let k=0;
      for(let i=0;i<pieces.length;i++){
        let z=pieces[i];
        // Recover multi-syllable words split across ICU boundaries.
        for(let j=Math.min(i+3,pieces.length-1);j>i;j--){
          const candidate=pieces.slice(i,j+1).join('');
          if((phrases.has(candidate)||db.has(candidate))&&candidate!=='我有'){
            z=candidate;i=j;break;
          }
        }
        k+=z.length;bounds.add(k);
      }
    }else for(const {index} of segmenter.segment(raw))bounds.add(index);
    let offset=0;
    for(const ch of raw){
      if(offset&&custom[start+offset]===true)bounds.add(offset);
      if(offset&&custom[start+offset]===false)bounds.delete(offset);
      offset+=ch.length;
    }
    let a=0;
    for(const b of [...bounds].sort((a,b)=>a-b).slice(1)){
      const part=raw.slice(a,b),z=simplify(part);
      words.push({start:start+a,end:start+b,raw:part,z,zh:true});a=b;
    }
  }
  return words;
}
const tones=['','āēīōūǖ','áéíóúǘ','ǎěǐǒǔǚ','àèìòùǜ'];
const tone=py=>tones.findIndex(row=>[...py.toLowerCase()].some(c=>row.includes(c)));
function readings(s,db){
  const text=s.words.map(w=>w.zh?w.z:w.raw).join('');
  const context=self.pinyinPro?pinyinPro.pinyin(text,{type:'all',toneSandhi:false}).filter(x=>han.test(x.origin)):[];
  let cursor=0;
  const line=[];
  for(const w of s.words){
    if(!w.zh){if(!/^\s+$/.test(w.raw))line.push(null);continue;}
    const chars=[...w.z],chunk=context.slice(cursor,cursor+chars.length);
    cursor+=chars.length;
    let reading=chars.map((ch,i)=>chunk[i]?.origin===ch&&chunk[i].isZh?chunk[i].pinyin:'');
    const left=text.slice(0,w.start-s.start),right=text.slice(w.end-s.start);
    if(['还书','还钱','还给'].includes(w.z))reading[0]='huán';
    if(w.z==='还')reading=[/^(书|钱|给|债|我钱)/.test(right)?'huán':'hái'];
    if(w.z==='行'&&/[银一两这]$/.test(left.slice(-1)))reading=['háng'];
    if(w.z==='长'&&/^(大|高|得)/.test(right))reading=['zhǎng'];
    if(w.z==='重'&&/^(新|复|来)/.test(right))reading=['chóng'];
    if(w.z==='得'&&/^(去|走|要|做|回)/.test(right))reading=['děi'];
    if(w.z==='得'&&/[看说跑写听做唱学读玩吃长]$/.test(left)&&right)reading=['de'];
    if(w.z==='着'&&/[看站坐躺穿拿走]$/.test(left))reading=['zhe'];
    const rec=db.get(w.z);
    if(w.z==='了'&&(!han.test(left)||!right||/^[，。？！]/.test(right))&&!right.startsWith('解'))reading=['le'];
    const alternate=rec?.alt&&rec.alt.join('')===reading.join('');
    if(rec&&!alternate&&rec.py.length===chars.length&&(!/^[行长重乐还得了着]$/.test(w.z)||!reading[0]||rec.py[0]===reading[0]))reading=rec.py.slice();
    w.alt=!!alternate;w.entry=rec?.id;w.pos=rec?.pos;
    w.uncertain=/^[行长重乐还得了着]$/.test(w.z)&&(!han.test(left)&&!han.test(right)||!rec&&!/^(还|得|着)$/.test(w.z));
    w.options=w.uncertain?chunk[0]?.polyphonic:undefined;
    if(w.uncertain&&!w.options?.length)w.options=undefined;
    w.py=reading;w.spoken=reading.slice();
    w.status=rec?'entry':reading.every(Boolean)?'missing':'unresolved';
    chars.forEach((ch,i)=>line.push({ch,w,i,sy:reading[i],t:tone(reading[i])}));
  }
  for(const [i,x] of line.entries()){
    const next=line[i+1];if(!x||!next)continue;
    if(x.ch==='不'&&next.t===4)x.w.spoken[x.i]='bú';
    else if(x.ch==='一'&&line[i-1]?.ch!=='第'&&!number.test(next.ch)&&next.t>0)x.w.spoken[x.i]=next.t===4?'yí':'yì';
    else if(x.t===3&&next.t===3)x.w.spoken[x.i]=[...x.sy].map(c=>tones[2][tones[3].indexOf(c)]||c).join('');
  }
}
onmessage=({data:{raw,entries,custom}})=>{
  const db=new Map(entries),sentences=[],paragraphs=[],tokens=[],rules=[];
  let start=0;
  for(const part of raw.split('\n')){
    const paragraph={start,end:start+part.length,ids:[]};paragraphs.push(paragraph);
    for(const m of part.matchAll(/[^。！？!?…]+(?:[。！？!?…]+[”’」』）"]*)?|[。！？!?…]+/gu)){
      const s={id:sentences.length,start:start+m.index,raw:m[0]};
      s.end=s.start+s.raw.length;s.words=splitSentence(s,db,custom);
      for(const w of s.words){w.id=tokens.length;w.sid=s.id;tokens.push(w);}
      try{readings(s,db);}catch{issues.push('Не удалось определить часть чтений.');}
      try{if(self.grammar)rules.push(...self.grammar(s));}catch{issues.push('Не удалось обработать часть грамматики.');}
      paragraph.ids.push(s.id);sentences.push(s);
    }
    start+=part.length+1;
  }
  postMessage({raw,paragraphs,sentences,tokens,rules,issues:[...new Set(issues)]});
};
