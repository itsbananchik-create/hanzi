'use strict';
const grammarStudy=(()=>{
 const types={choice:'Выбор варианта',gap:'Пропуски',order:'Порядок слов',fix:'Исправление',compare:'Сравнение',translate:'Перевод'};
 const pairs=[
 ['bu mei','Привычка или несостоявшееся событие','Я не пью чай вообще. Как отрицать привычку?','不','没'],
 ['attr di deg','Определение перед предметом, обстоятельство перед действием или оценка после него','Выберите частицу перед существительным в 漂亮＿衣服.','的','地','得'],
 ['le guo','Событие или опыт','Как подчеркнуть опыт поездки, без указания конкретного случая? 我去＿北京。','过','了'],
 ['hui neng keyi','Навык, обстоятельства или разрешение','Как прямо обозначить освоенное умение плавать? 我＿游泳。','会','能','可以'],
 ['xiang yao','Желание или более решительное намерение','Как мягко сказать «я не хочу идти», избегая значения запрета? 我不＿去。','想','要'],
 ['zai ongoing','Место или процесс','Что поставить перед названием места в 他＿学校 («Он в школе»)?','在','正在'],
 ['early late','Раньше или позже ожидания','Он пришёл только в десять, позже ожидаемого. 他十点＿来。','才','就'],
 ['again repeat','Состоявшийся повтор или просьба о нём','Попросите повторить. 请＿说一遍。','再','又'],
 ['choice or','Вопрос о выборе или перечисление возможностей','Спросите, какой из двух напитков взять. 茶＿咖啡？','还是','或者'],
 ['two count','Число перед счётным словом или номер','Как назвать вторник? 星期＿。','二','两'],
 ['you shi','Наличие или идентификация','Как сообщить о наличии книги? 我＿书。','有','是'],
 ['ba bei','Действующее лицо или объект на первом месте','Дверь закрыта им. 门＿他关上了。','被','把']
 ].map(([keys,title,question,...options])=>({ids:keys.split(' '),title,question,options}));
 const variants={order:['每天我学习汉语'],time:['明天我学习汉语'],yao:['明天我要去北京'],neng:['今天我能来'],where:['你在哪儿'],mei:['我没钱'],own:['我的书'],place:['在家我看书'],early:['七点他就来了'],late:['十点他才来'],choice:['你喝咖啡还是茶'],or:['你可以喝咖啡或者茶']};
 const map=new Map(grammarData.map(r=>[r.id,r])),tasks=new Map();
 function rotate(a,n){return [...a.slice(n),...a.slice(0,n)];}
 grammarData.forEach((r,i)=>{
   const [a,b,c]=r.examples;
   r.exercises=[];
   const create=(type,prompt,answers,extra={})=>{
     const id=r.id+'-'+type;
     tasks.set(id,{id,type,rule:r.id,level:r.level,prompt,answers,explain:r.info,review:r.review,...extra});
     r.exercises.push(id);
   };
   const order=a.groups.map(x=>x.replace(/，/g,''));
   const bad=r.bad+a.end,answers=[...new Set([a.text,...variants[r.id]||[]])];
   // Use a contrast in meaning for the choice, rather than inventing a Chinese distractor.
   const distract=grammarData[(i+7)%grammarData.length].examples[1].ru;
   create('choice','Какой перевод подходит к примеру?', [b.ru],{line:b.text,options:rotate([b.ru,distract,grammarData[(i+16)%grammarData.length].examples[2].ru],(i+1)%3)});
   const missing=b.tokens.filter(w=>w.gap).map(w=>w.z);
   const options=[...new Set([...missing,...(r.id==='ongoing'?['吗','过','的']:r.id==='shi'?['有','在','比']:['吗','在','是','的','本','都']).filter(x=>!b.text.includes(x))])].slice(0,missing.length+3);
   create('gap','Заполните пропуски по смыслу. '+b.ru,[b.text],{tokens:b.tokens,options:rotate(options,(i+2)%options.length),end:b.end});
   create('order','Соберите фразу с нейтральным порядком слов. '+a.ru,answers,{pieces:rotate(order,1+i%(order.length-1))});
   create('fix','Исправьте фразу для указанного смысла. '+a.ru,answers,{line:bad});
   create('translate','Переведите на китайский язык. '+c.ru,[c.text],{self:true,explain:r.usage});
 });
 for(const [i,p] of pairs.entries()){
   const r=map.get(p.ids[0]),id=r.id+'-compare';
   tasks.set(id,{id,type:'compare',rule:r.id,links:p.ids,level:r.level,prompt:p.question,options:rotate(p.options,(i+1)%p.options.length),answers:[p.options[0]],explain:p.ids.map(id=>map.get(id).info).join(' '),review:r.review});
   for(const k of p.ids)map.get(k).exercises.push(id);
 }
 const convert=OpenCC.Converter({from:'t',to:'cn'});
 const normalize=s=>convert(s.normalize('NFKC').replace(/[\s。！？.,，?!、；;“”「」]/gu,''));
 function accepted(t,value){
   if(t.options&&t.type!=='gap')return t.answers.includes(value);
   return t.answers.some(a=>normalize(a)===normalize(value));
 }
 return {types,pairs,map,tasks,accepted};
})();
