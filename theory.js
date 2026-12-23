'use strict';
// Each lesson models an utterance distinct from its practice prompts.
const theory = (()=>{
 const lessons={
 ne:['Как задать встречный вопрос','Сначала ответьте о себе. Чтобы спросить о собеседнике, назовите его и добавьте 呢. Повторять вопрос целиком не нужно.','我|wǒ|я 很|hěn|очень 好|hǎo|хорошо ，你|nǐ|ты 呢|ne|а…?','У меня всё хорошо. А у тебя?','В вопросе 你呢 частица 呢 звучит коротко и без ударения.'],
 shi:['Как представиться','Сначала назовите человека, затем поставьте 是 и скажите, кто он. По этой схеме можно назвать профессию или роль в классе.','她|tā|она 是|shì|связка 老师|lǎoshī|учитель','Она учительница.','В русском переводе связку 是 обычно опускают. В китайском она нужна.'],
 who:['Как выяснить, кто перед вами','Вместо имени поставьте 谁. Порядок остальных слов останется прежним.','她|tā|она 是|shì|связка 谁|shéi|кто','Кто она?','Вопрос уже задаёт 谁. Частицу 吗 добавлять не нужно. 他 и 她 звучат одинаково.'],
 order:['Кто, что делает и с чем','Начните с того, кто действует. Затем назовите действие и его объект.','我|wǒ|я 学习|xuéxí|изучаю 汉语|Hànyǔ|китайский','Я изучаю китайский язык.','Чтобы сказать «каждый день», вставьте 每天 перед 学习.'],
 zai:['Как сказать, где вы','Поставьте 在 между человеком и местом. Отдельного глагола «находиться» в такой фразе не требуется.','我|wǒ|я 在|zài|в 学校|xuéxiào|школе','Я в школе.','Замените 学校 на 家 и получите 我在家 — «Я дома».'],
 how:['Как спросить о способе','Слово 怎么 ставят перед действием. Так можно спросить, как собеседник добирается до места.','你|nǐ|ты 怎么|zěnme|как 去|qù|едешь 北京|Běijīng|Пекин','Как ты добираешься до Пекина?','В ответе вместо 怎么 назовите транспорт. 坐飞机 значит «лететь на самолёте».'],
 own:['Как сказать, чей это предмет','Сначала назовите владельца, затем поставьте 的 и добавьте предмет.','这|zhè|это 是|shì|связка 妈妈|māma|мама 的|de|чей? 书|shū|книга','Это мамина книга.','В сочетании 妈妈的书 частица 的 связывает маму и книгу.'],
 count:['Как считать книги','Укажите число, затем счётное слово 本 и предмет. 本 подходит для книг и тетрадей.','我|wǒ|я 有|yǒu|имею 两|liǎng|две 本|běn|счётное 书|shū|книги','У меня две книги.','Перед 本 для двух книг обычно используют 两. В счёте по порядку звучит 二.'],
 howmany:['Как спросить о количестве','Если ожидаете небольшое число, поставьте 几 на место числа. Счётное слово оставьте.','你|nǐ|ты 家|jiā|семья 有|yǒu|есть 几|jǐ|сколько 个|gè|счётное 人|rén|человек','Сколько человек в твоей семье?','В ответе замените 几 на число. 三个人 значит «три человека».'],
 what:['Как спросить «что?»','Поставьте 什么 туда, где обычно стоит название предмета. В ответе замените это слово названием напитка.','你|nǐ|ты 想|xiǎng|хочешь 喝|hē|пить 什么|shénme|что','Что ты хочешь выпить?','Например, 我想喝茶 — «Я хочу выпить чаю».'],
 ma:['Как задать вопрос с ответом «да» или «нет»','Возьмите готовое утверждение и добавьте 吗 в конце. Порядок слов сохраняется.','你|nǐ|ты 喜欢|xǐhuan|любишь 吃|chī|есть 苹果|píngguǒ|яблоки 吗|ma|вопрос','Ты любишь есть яблоки?','Короткие ответы — 喜欢 «люблю» и 不喜欢 «не люблю».'],
 mei:['Как сказать, что чего-то нет','Чтобы сказать «у меня нет», поставьте 没 перед 有, затем назовите предмет.','我|wǒ|я 没有|méiyǒu|нет 杯子|bēizi|чашка','У меня нет чашки.','Если действие не произошло, перед глаголом часто достаточно 没. Например, 没买 — «не купил».'],
 time:['Когда происходит действие','Назовите время перед действием. Сам глагол остаётся в той же форме.','我|wǒ|я 明天|míngtiān|завтра 去|qù|пойду 学校|xuéxiào|школа','Завтра я пойду в школу.','Можно начать и со времени. 明天我去学校 передаёт тот же смысл.'],
 early:['Как подчеркнуть, что это рано','Сначала укажите время. Поставьте 就 перед действием, чтобы показать, что оно произошло раньше ожидаемого.','她|tā|она 六点|liùdiǎn|в~шесть 就|jiù|уже 来|lái|пришла 了|le|частица','Она пришла уже в шесть.','Сравните 就 «уже» и 才 «только». Выбор зависит от того, когда вы ожидали её прихода.'],
 ongoing:['Как рассказать, что происходит сейчас','Поставьте 正在 прямо перед действием, которое уже началось и ещё продолжается.','我|wǒ|я 正在|zhèngzài|сейчас 看|kàn|смотрю 电视|diànshì|телевизор','Я сейчас смотрю телевизор.','В разговоре 正在 можно сократить до 在, если дальше идёт действие.'],
 hui:['Как рассказать, что вы умеете','Поставьте 会 перед действием, которому вы научились.','我|wǒ|я 会|huì|умею 写|xiě|писать 汉字|Hànzì|иероглифы','Я умею писать китайские иероглифы.','Для отрицания поставьте 不 перед 会. 不会写 значит «не умею писать».'],
 guo:['Как рассказать о прошлом опыте','Поставьте 过 сразу после глагола, чтобы сказать, что вы когда-то уже это делали.','我|wǒ|я 去|qù|ездил 过|guo|опыт 中国|Zhōngguó|Китай','Я бывал в Китае.','Для отрицания опыта поставьте 没 перед глаголом. 没去过 значит «никогда не бывал».'],
 cause:['Как объяснить причину','Начните с 因为 и назовите причину. Затем поставьте 所以 и скажите, что из этого следует.','因为|yīnwèi|потому~что 下雨|xiàyǔ|идёт~дождь ，所以|suǒyǐ|поэтому 我|wǒ|я 在|zài|в 家|jiā|дома','Из-за дождя я дома.','В русском переводе часто достаточно одного союза. В китайском здесь используются оба.']
 };
 const parsed=new Map();
 for(const [rule,[title,why,line,ru,tip]] of Object.entries(lessons)){
   const parts=line.split(' ').map(s=>{
     const [z,py,label]=s.split('|');return {z:z.replace('，',''),comma:z.startsWith('，'),py,label:label.replaceAll('~',' ')}
   });
   const text=parts.map(p=>(p.comma?'，':'')+p.z).join('')+(['ne','who','how','howmany','what','ma'].includes(rule)?'？':'。');
   parsed.set(rule,{title,why,parts,ru,tip,text})
 }
 const readings=new Map();
 for(const r of grammarData)for(const ex of r.examples){
   readings.set(ex.text.replace(/[，。？！]/gu,''),ex.tokens.map(t=>t.py.join('')).join(' '));
   for(const t of ex.tokens)if(!readings.has(t.z))readings.set(t.z,t.py.join(''))
 }
 for(const w of entries.values())readings.set(w.hanzi,w.syllables.join(''));
 for(const l of parsed.values())for(const x of l.parts)readings.set(x.z,x.py);
 for(const [z,py] of Object.entries({地:'de',得:'de',的:'de',了:'le',着:'zhe',过:'guo',谁:'shéi',因为:'yīnwèi',所以:'suǒyǐ',你呢:'nǐ ne',我在家:'wǒ zài jiā',妈妈的书:'māma de shū',不会写:'bù huì xiě',我想喝茶:'wǒ xiǎng hē chá',没去过:'méi qù guo',不喜欢:'bù xǐhuan',明天我去学校:'míngtiān wǒ qù xuéxiào'}))readings.set(z,py);
 function reading(z){
   return readings.get(z)||pinyinPro.pinyin(z,{toneSandhi:false});
 }
 function annotate(text){
   return String(text||'').replace(/[\p{Script=Han}]+/gu,z=>z+' ('+reading(z)+')')
 }
 function render(l,box){
   const t=parsed.get(l.rule),rule=grammarStudy.map.get(l.rule);
   const title=node('h2','th-title',t.title),intro=node('p','th-intro',annotate(t.why));
   const phrase=node('div','th-phrase'),line=node('div','th-line');
   for(const {z,py,label,comma} of t.parts){
     if(comma)line.append(node('span','th-comma','，'));
     const cell=node('div','th-cell'),cn=node('span','th-zh',z);
     cn.lang='zh-CN';
     if(rule.keys.includes(z))cell.classList.add('key');
     cell.append(node('span','th-py',py),cn,node('span','th-label',label));line.append(cell)
   }
   line.append(node('span','th-comma',t.text.slice(-1)));
   const translation=node('div','th-translation');
   translation.append(node('span','',t.ru),audioButton(t.text,'Прослушать фразу'));
   phrase.append(line,translation);
   if(l.id===1)box.append(node('p','coach-start','Начните с фразы. Сверху показано, как звучит каждое слово, снизу — что оно значит. Нажмите на динамик и повторите вслух.'));
   box.append(title,intro,phrase,node('p','th-tip',annotate(t.tip)));
   const words=node('div','th-list');
   for(const id of l.ids){
     const w=entriesById.get(id),row=node('div','th-word');
     row.append(node('strong','',w.hanzi),node('span','th-py',w.syllables.join('')),node('span','',w.translation),audioButton(w.hanzi,'Прослушать '+w.hanzi));words.append(row)
   }
   box.append(node('h3','th-heading','Слова урока'),words);
   if(l.id<=3){
     const guide=node('details','coach-guide');
     guide.append(node('summary','','Как читать пиньинь и тоны'),node('p','',coach.guide));
     for(let i=1;i<=5;i++)guide.append(node('div','',coach.glyph[i]+'   ·   '+i+' — '+coach.tone[i]));
     guide.append(node('p','','В словаре 你好 (nǐ hǎo) записывают с двумя третьими тонами. При встрече вы услышите ní hǎo. Первый тон в этой паре меняется на второй.'),audioButton('你好','Послушать приветствие',true));
     box.append(guide)
   }
 }
 function show(l){
   stopAudio();
   const d=modal(l.title);d.classList.add('th-dialog');
   render(l,d);
   d.addEventListener('close',stopAudio,{once:true});
   d.showModal()
 }
 return {parsed,render,show,annotate,reading}
})();
