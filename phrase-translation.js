'use strict';
// Whole-sentence matches first. Never store a partial dictionary gloss as a translation.
const phrases=(()=>{
  const examples=new Map(),simplify=OpenCC.Converter({from:'t',to:'cn'});
  const key=s=>simplify(s.normalize('NFKC')).replace(/\s+/g,'').replace(/[。.!?…]+$/u,'');
  const add=(zh,ru)=>{if(zh&&ru)examples.set(key(zh),ru.trim())};
  for(const w of allEntries)add(w.exampleHanzi,w.exampleRu);
  for(const list of [...Object.values(wordPairs),...Object.values(moreExamples)])
    for(const [zh,,ru] of list)add(zh,ru);
  for(const r of grammarData)for(const e of r.examples)add(e.text,e.ru);
  for(const [zh,ru] of Object.entries({
    '你好':'Привет!','你好，世界':'Привет, мир!','你好，我喜欢学习汉语':'Привет! Я люблю изучать китайский язык.',
    '我想去中国':'Я хочу поехать в Китай.','你好你叫什么名字':'Привет! Как тебя зовут?',
    '我是中国人':'Я из Китая.','我是俄罗斯人':'Я из России.','我来自俄罗斯':'Я из России.',
    '今天天气真好':'Сегодня отличная погода!','我很高兴认识你':'Я рад знакомству с тобой.',
    '我喜欢吃苹果':'Я люблю есть яблоки.','我喜欢看书':'Я люблю читать книги.',
    '你在学校吗':'Ты в школе?','我想学习中文':'Я хочу изучать китайский язык.','大家好':'Всем привет!','你好吗':'Как ты?','你怎么样':'Как у тебя дела?',
    '你叫什么名字':'Как тебя зовут?','很高兴认识你':'Рад познакомиться!','我很好':'У меня всё хорошо.',
    '谢谢你':'Спасибо тебе!','再见':'До свидания!','早上好':'Доброе утро!','晚上好':'Добрый вечер!',
    '今天天气怎么样':'Какая сегодня погода?','今天天气很好':'Сегодня хорошая погода.',
    '今天是星期几':'Какой сегодня день недели?','现在几点':'Который сейчас час?',
    '你在做什么':'Что ты делаешь?','你在干什么':'Чем ты занимаешься?','你去哪儿':'Куда ты идёшь?',
    '我爱你':'Я тебя люблю.','你是哪里人':'Откуда ты?','你多大了':'Сколько тебе лет?',
    '你几岁了':'Сколько тебе лет?','我叫小明':'Меня зовут Сяомин.','我叫马大为':'Меня зовут Ма Давэй.',
    '这是什么':'Что это?','多少钱':'Сколько стоит?','对不起':'Извините.','没关系':'Ничего страшного.',
    '请问':'Скажите, пожалуйста','我每天学习汉语':'Я каждый день изучаю китайский язык.'
  }))add(zh,ru);
  const subjects={'我':['я',0],'你':['ты',1],'他':['он',2],'她':['она',2],'我们':['мы',3],'你们':['вы',4],'您':['вы',4],'他们':['они',5],'她们':['они',5]};
  const verbs={
    学习:'изучаю изучаешь изучает изучаем изучаете изучают изучать',学:'учу учишь учит учим учите учат учить',
    说:'говорю говоришь говорит говорим говорите говорят говорить',喝:'пью пьёшь пьёт пьём пьёте пьют пить',
    吃:'ем ешь ест едим едите едят есть',读:'читаю читаешь читает читаем читаете читают читать',
    看:'смотрю смотришь смотрит смотрим смотрите смотрят смотреть',去:'иду идёшь идёт идём идёте идут идти',
    买:'покупаю покупаешь покупает покупаем покупаете покупают покупать',写:'пишу пишешь пишет пишем пишете пишут писать',
    听:'слушаю слушаешь слушает слушаем слушаете слушают слушать',爱:'люблю любишь любит любим любите любят любить',
    喜欢:'люблю любишь любит любим любите любят любить',想:'хочу хочешь хочет хотим хотите хотят хотеть',
    会:'умею умеешь умеет умеем умеете умеют уметь',工作:'работаю работаешь работает работаем работаете работают работать',
    住:'живу живёшь живёт живём живёте живут жить'
  };
  const objects={汉语:'китайский язык',中文:'китайский язык',英语:'английский язык',俄语:'русский язык',汉字:'иероглифы',字:'иероглифы',书:'книгу',水:'воду',茶:'чай',咖啡:'кофе',牛奶:'молоко',苹果:'яблоко',米饭:'рис',饭:'еду',水果:'фрукты',音乐:'музыку',电影:'фильм',电视:'телевизор',中国:'Китай',北京:'Пекин',你:'тебя',他:'его',她:'её',我:'меня',妈妈:'маму',爸爸:'папу',猫:'кошек',狗:'собак',篮球:'баскетбол',足球:'футбол',作业:'домашнее задание',什么:'что'};
  const places={家:'дома',学校:'в школе',中国:'в Китае',北京:'в Пекине',商店:'в магазине',医院:'в больнице',图书馆:'в библиотеке',俄罗斯:'в России'};
  const to={家:'домой',学校:'в школу',中国:'в Китай',北京:'в Пекин',商店:'в магазин',医院:'в больницу',图书馆:'в библиотеку',俄罗斯:'в Россию'};
  const times={每天:'каждый день',今天:'сегодня',现在:'сейчас',明天:'завтра',早上:'утром',晚上:'вечером',下午:'после обеда'};
  const roles={学生:['ученик','ученики'],老师:['учитель','учителя'],医生:['врач','врачи'],中国人:['китаец','китайцы'],俄罗斯人:['россиянин','россияне'],朋友:['друг','друзья']};
  function compose(s){
    const m=s.match(/^(每天|今天|现在|明天|早上|晚上|下午)?(我们|你们|他们|她们|我|你|他|她|您)(每天|今天|现在|明天|早上|晚上|下午)?(也)?(不)?(.*?)(吗)?$/);
    if(!m||m[1]&&m[3])return '';
    const [,before,who,after,also,neg,body,question]=m,[subject,i]=subjects[who];
    const parts=[times[before],subject,times[after],also&&'тоже',neg&&'не'];
    let rest=body;
    if(rest==='很喜欢')return '';
    if(rest.startsWith('很喜欢')){parts.push('очень');rest=rest.slice(1)}
    if(rest.startsWith('是')&&roles[rest.slice(1)]){
      const role=rest.slice(1);
      parts.push(!neg&&'—',who==='她'&&role==='学生'?'ученица':who==='她'&&role==='老师'?'учительница':roles[role][+(i>=3&&who!=='您')]);
    }else{
      const loc=rest.match(/^在(家|学校|中国|北京|商店|医院|图书馆|俄罗斯)/);
      if(loc){parts.push(places[loc[1]]);rest=rest.slice(loc[0].length)}
      if(rest){
        if(rest.startsWith('正在')){parts.push('сейчас');rest=rest.slice(2)}
        const prefix=rest.match(/^(喜欢|想|会)(?=学习|学|说|喝|吃|读|看|去|买|写|听|工作|住)/);
        if(prefix){parts.push(verbs[prefix[1]].split(' ')[i]);rest=rest.slice(prefix[1].length)}
        let verb=Object.keys(verbs).find(v=>rest.startsWith(v));if(!verb)return '';
        const obj=rest.slice(verb.length);
        if(verb==='看'&&obj==='书')verb='读';
        let noun=objects[obj];
        if(verb==='去')noun=to[obj];
        if(prefix&&obj==='苹果'&&verb==='吃')noun='яблоки';
        if(prefix&&obj==='书'&&verb==='读')noun='книги';
        if(verb==='住'&&obj.startsWith('在'))noun=places[obj.slice(1)];
        if(verb==='说')noun=({汉语:'по-китайски',中文:'по-китайски',英语:'по-английски',俄语:'по-русски'})[obj]||noun;
        if(obj&&!noun)return '';
        if(obj==='什么')parts.unshift('что');
        parts.push(verbs[verb].split(' ')[prefix?6:i],obj!=='什么'&&noun);
      }else if(!loc)return '';
    }
    return parts.filter(Boolean).join(' ')+(question||s.endsWith('什么')?'?':'.')
  }
  function lookup(raw){
    const s=key(raw);
    if(!s)return '';
    let result=examples.get(s)||compose(s);
    if(!result&&s.includes(',')){
      const clauses=s.split(',').map(part=>lookup(part));
      if(clauses.every(Boolean))result=clauses.map((x,i)=>i===clauses.length-1||/[.!?]$/.test(x)?x:x+'.').join(' ');
    }
    if(!result)result=entries.get(s)?.translation||'';
    if(!result)return '';
    if(/[?？]\s*$/.test(raw))result=result.replace(/[.!?]$/,'')+'?';
    return result[0].toUpperCase()+result.slice(1);
  }
  const exact=raw=>examples.has(key(raw))?lookup(raw):entries.get(key(raw))?.translation||'';
  return {lookup,exact}
})();
