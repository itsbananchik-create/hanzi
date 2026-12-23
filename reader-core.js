'use strict';
const parseHanziText=(()=>{
const simplify=globalThis.OpenCC?OpenCC.Converter({from:'t',to:'cn'}):s=>s;
const han=/\p{Script=Han}/u;
const units=new Set('个本张只杯块位件条台辆岁次名双支把家口匹瓶碗朵间'.split(''));
const number=/^[一二两三四五六七八九十百千万亿零〇\d]+$/;
const phrases=new Set('每天 每年 每月 每次 比较 星期一 星期二 星期三 星期四 星期五 星期六 星期日 星期天 正在 没有 因为 所以 虽然 但是 如果 一边 越来越 银行 行长 行业 行走 行人 自行车 不行 长大 长城 校长 家长 重复 重要 重新 音乐 快乐 乐器 还有 还是 还给 还书 还钱 觉得 得到 了解 为了 睡着 看着 穿着 吃饭 非常 可能 已经 可以 现在 今天 明天 明年 一起 一样 一直 一点儿 上海 学习 汉语 北京大学 中国人'.split(' '));
let segmenter;
try{segmenter=new Intl.Segmenter('zh-Hans',{granularity:'word'})}catch{
  segmenter={*segment(text){let index=0;for(const segment of text){yield {index,segment};index+=segment.length}}};
}
function refine(text,db){
  if(db.has(text)||phrases.has(text)||[...text].length<2||number.test(text))return [text];
  if(/^[了过着][一二两三四五六七八九十百千万亿零〇]/u.test(text))
    return [text[0],...refine(text.slice(1),db)];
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
  const context=globalThis.pinyinPro?pinyinPro.pinyin(text,{type:'all',toneSandhi:false}).filter(x=>han.test(x.origin)):[];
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
'use strict';
// Match complete tokens within a sentence. Ranges refer to the original UTF-16 string.
const matchGrammar=s=>{
  const out=[],words=s.words.filter(w=>w.zh||/[\p{N}\p{L}，,；;]/u.test(w.raw));
  const pairs={
    因为:['所以','причина и следствие','Первая часть объясняет причину, вторая показывает результат.'],
    虽然:['但是','уступка','Первая часть задаёт ожидание, вторая ему противоречит.'],
    如果:['就','условие','Первая часть задаёт условие, после 就 идёт результат.'],
    一边:['一边','одновременные действия','Оба действия происходят одновременно.'],
    越:['越','зависимость','Когда меняется первый признак, меняется и второй. По-русски часто говорят «чем …, тем …».']
  };
  const verb=w=>w&&(w.pos==='глагол'||/^(吃饭|走|跑|唱歌|出去|进来|上课|游泳|聊天|下雨|运动|等|起床)$/.test(w.z));
  const nominal=w=>w&&(['существительное','местоимение','имя собственное'].includes(w.pos)||/^(银行|上海|北京大学|星期.|中国人|中文|家里|教室)$/.test(w.z));
  const liked=new Set();
  words.forEach((w,i)=>{
    const a=words[i-1],b=words[i+1],c=words[i+2],z=w.z;
    const end=!b||/^[，,；;]$/.test(b.raw);
    function hit(key,title,scheme,info,from=i,to=i,possible=false){
      const range=words.slice(from,to+1);
      if(!range.length)return;
      const start=range[0].start,finish=range.at(-1).end;
      out.push({key,title,scheme,info,sid:s.id,start,end:finish,fragment:s.raw.slice(start-s.start,finish-s.start),ids:range.filter(t=>t.zh).map(t=>t.id),possible});
    }
    const modal={会:'hui',能:'neng',可以:'keyi',想:'xiang',要:'yao'};
    const question={什么:'what',谁:'who',哪里:'where',哪儿:'where',哪:'where',几:'howmany',多少:'howmany',怎么:'how'};
    const adverb={都:'dou',也:'ye',又:'again',再:'repeat'};
    const suggest=(key,start,finish)=>hit(key,z,'','',Math.max(0,start),finish,true);
    if(modal[z]&&verb(b))suggest(modal[z],i,i+1);
    if(question[z]&&/[？?]/.test(s.raw))suggest(question[z],i-1,i+1);
    if(adverb[z]&&(verb(b)||b?.pos==='прилагательное'))suggest(adverb[z],i,i+1);
    if(z==='很'&&b?.pos==='прилагательное')suggest('hen',i,i+1);
    if(z==='过'&&verb(a))suggest('guo',i-1,i);
    if(z==='两'&&units.has(b?.z))suggest('two',i,i+1);
    if(z==='在'&&nominal(b)&&verb(c))suggest('locationAction',i,i+2);
    if(z==='还是'&&a?.zh&&b?.zh&&/[？?]/.test(s.raw))suggest('choice',i-1,i+1);
    if(z==='或者'&&a?.zh&&b?.zh)suggest('or',i-1,i+1);
    if((z==='被'||z==='把')&&a?.zh&&b?.zh&&c?.zh)suggest(z==='被'?'bei':'ba',i-1,i+2);
    if(['昨天','明天','今天','每天'].includes(z)&&verb(b))suggest('time',i-1,i+1);
    if(pairs[z]&&!liked.has(i)){
      const [second,title,info]=pairs[z];
      const j=words.findIndex((t,k)=>k>i+1&&t.z===second);
      if(j>0&&b?.zh&&words[j+1]?.zh){
        liked.add(j);hit(z,z+'…'+second+' · '+title,z+' A，'+second+' B',info,i,Math.min(j+3,words.length-1),z==='越'||z==='一边'&&!verb(b));
      }
    }
    if(z==='是'&&a?.zh&&b?.zh&&a.z!=='还'&&(nominal(b)||number.test(b.z)||b.z==='一'))
      hit(z,'是 · связка','A + 是 + B','После 是 сказано, кто или что такое «'+a.raw+'». В русском переводе связку часто опускают.',i-1,c?.z==='的'&&words[i+3]?i+3:i+1);
    if(z==='有'&&b?.zh&&a?.z!=='没'&&(nominal(b)||number.test(b.z)))hit(z,'有 · наличие','Кто / где + 有 + что','有 показывает, что у кого-то что-то есть или что предмет находится в указанном месте.',a?.zh?i-1:i,number.test(b.z)?i+3:i+1);
    if(z==='正在'&&b?.zh||z==='在'&&verb(b)&&!nominal(b))
      hit(z,z+' · действие в процессе',z+' + глагол','Действие «'+b.raw+'» происходит в описываемый момент.',i,i+1,!verb(b));
    else if(z==='在'&&nominal(b))hit('place','在 · место','在 + место','«'+b.raw+'» может указывать, где находится предмет или происходит действие.',i,i+1,!/学校|北京|家|银行|医院|中国|商店|教室/.test(b.z));
    if(z==='的'&&a?.zh&&b?.zh&&b.z!=='是')hit(z,'的 · определение','Определение + 的 + слово','Часть перед 的 уточняет, о ком или о чём идёт речь.'+(a.pos==='местоимение'?' Здесь «'+a.raw+'的» указывает на принадлежность.':''),i-1,i+1,!nominal(b));
    if((z==='吗'||z==='呢')&&end&&a?.zh)hit(z,z+' · частица',z==='吗'?'Утверждение + 吗？':'Тема или вопрос + 呢？',z==='吗'?'Частица в конце превращает высказывание в вопрос, на который можно ответить «да» или «нет».':'В конце вопроса 呢 может возвращать разговор к теме или задавать встречный вопрос.',i-1,i,z==='呢');
    if(z==='了'&&a?.zh&&w.py?.[0]==='le'&&(end||verb(a)))hit(z,'了 · '+(end?'изменение ситуации':'действие'),end?'Высказывание + 了':'Глагол + 了 + дополнение',end?'В конце высказывания 了 может указывать на новую ситуацию. После глагола возможен и смысл завершённости.':'После «'+a.raw+'» частица представляет действие как целое. Время определяется по контексту.',i-1,end?i:i+1,end);
    if(z==='不'&&b?.zh&&b.z!=='了')hit(z,'不 · отрицание','不 + действие или признак','Отрицается то, что выражено словом «'+b.raw+'».',i,i+1,!verb(b)&&b.pos!=='прилагательное');
    if((z==='没'||z==='没有')&&b?.zh)hit(z,z+' · отрицание',z+' + '+(verb(b)?'глагол':'предмет'),verb(b)?'Действие «'+b.raw+'» не произошло.'+(a?.z==='还'?' Вместе с 还 получается «ещё не».':''):'Может обозначать отсутствие того, что названо дальше.',a?.z==='还'?i-1:i,i+1,!verb(b)&&!nominal(b));
    if(z==='比'&&a?.zh&&b?.zh&&c?.zh)hit(z,'比 · сравнение','A + 比 + B + признак','«'+a.raw+'» сравнивают с «'+b.raw+'». Признак стоит после второго участника.',i-1,i+2,c.pos!=='прилагательное');
    if(number.test(w.z||w.raw)&&units.has(b?.z)&&c?.zh)hit('measure','Счётное слово '+b.raw,'Число + '+b.raw+' + предмет','Между числом и «'+c.raw+'» стоит счётное слово '+b.raw+'.',i,i+2,!nominal(c));
  });
  return out;
};

return ({raw,entries,custom={}})=>{
  const issues=[];

  const db=new Map(entries),sentences=[],paragraphs=[],tokens=[],rules=[];
  let start=0;
  for(const part of raw.split('\n')){
    const paragraph={start,end:start+part.length,ids:[]};paragraphs.push(paragraph);
    for(const m of part.matchAll(/[^。！？!?…]+(?:[。！？!?…]+[”’」』）"]*)?|[。！？!?…]+/gu)){
      const s={id:sentences.length,start:start+m.index,raw:m[0]};
      s.end=s.start+s.raw.length;s.words=splitSentence(s,db,custom);
      for(const w of s.words){w.id=tokens.length;w.sid=s.id;tokens.push(w);}
      try{readings(s,db);}catch{issues.push('Не удалось определить часть чтений.');}
      try{rules.push(...matchGrammar(s));}catch{issues.push('Не удалось обработать часть грамматики.');}
      paragraph.ids.push(s.id);sentences.push(s);
    }
    start+=part.length+1;
  }
  return ({raw,paragraphs,sentences,tokens,rules,issues:[...new Set(issues)]});
};
})();
