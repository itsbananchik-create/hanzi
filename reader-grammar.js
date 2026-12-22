'use strict';
// Match complete tokens within a sentence. Ranges refer to the original UTF-16 string.
self.grammar=s=>{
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
