'use strict';
// Stable article identifiers. Group definitions contain no copies of dictionary articles.
const catalogData=(()=>{
  const ids=sequence=>[...new Set(sequence.trim().split(/\s+/).map(z=>entries.get(z)?.id).filter(Boolean))];
  const topics=[
    ['greetings','Приветствия и общение','你好 你 我 好 再见 谢谢 不客气 对不起 没关系 请 喂 叫 名字 谁 认识 先生 小姐 说话 听'],
    ['family','Семья','家 爸爸 妈妈 爸 妈 儿子 女儿 姐 爱 我们'],
    ['people','Люди и профессии','人 他 她 我们 朋友 老师 医生 学生 同学 先生 小姐 岁 名字 工作 高 大 小 老 漂亮'],
    ['school','Школа и образование','学 习 学习 学生 老师 学校 同学 汉语 字 书 看 读 写 电脑 说 听 桌子 椅子'],
    ['numbers','Числа и счёт','零 一 二 两 三 四 五 六 七 八 九 十 个 本 块 几 多少 多 少 些 一点儿'],
    ['time','Время и даты','年 月 日 天 星期 今天 明天 昨天 现在 时候 点 分钟 上午 中午 下午 号 岁 几'],
    ['food','Еда и напитки','吃 喝 水 茶 杯子 饭 米饭 菜 水果 苹果 饭馆 做 买 热 冷'],
    ['home','Дом','家 住 里 桌子 椅子 杯子 电脑 电视 书 猫 狗 前面 后面 上 下'],
    ['clothes','Одежда','衣服 衣 漂亮 大 小 买 商店'],
    ['transport','Транспорт','车 飞机 出租车 火车 火车站 站 坐 开 去 回 来'],
    ['trips','Путешествия','中国 北京 飞机 火车站 出租车 坐 住 去 哪儿 回 来 前面 后面'],
    ['weather','Природа и погода','天气 下雨 雨 水 火 山 木 天 日 月 星 冷 热 怎么样'],
    ['animals','Животные','猫 狗 马'],
    ['shopping','Покупки','商店 买 钱 多少 块 东西 苹果 水果 衣服 这 那 些'],
    ['daily','Повседневные действия','吃 喝 工作 学习 睡觉 看 读 写 做 听 说话 坐 住 去 回 来 买 开 打电话 给 送'],
    ['feelings','Эмоции и чувства','爱 喜欢 高兴 想 很 太 好'],
    ['leisure','Свободное время','喜欢 电影 电视 看 书 读 听 朋友 打电话 电脑'],
    ['questions','Вопросы','吗 呢 什么 谁 哪 哪儿 几 多少 怎么 怎么样']
  ].map(([id,title,sequence])=>({id,title,description:sequence.split(' ').filter(z=>entries.has(z)).slice(0,4).join(' · '),ids:ids(sequence)})).filter(t=>t.ids.length);
  const source='#study/lessons';
  const lessons=[...syllabus.map(l=>[l.title,l.seq])
  ].map(([title,seq],i)=>({id:'hsk1-l'+(i+1),number:i+1,title,ids:ids(seq),total:seq.split(' ').length,ordered:true,source}));
  const books=[{id:'standard-1',title:'Курс Hanzi',author:'Hanzi',edition:'Перейти к урокам',level:'Начальный курс',
    url:source,parts:[{id:'one',title:'Уровни 1 и 2',sections:[{id:'main',title:'Лексика уроков',lessons}]}]}];
  function sections(book){
    return (book?.parts||[]).flatMap(p=>p.sections.map(s=>({...s,part:p.title})));
  }
  const topicIds=new Map();
  for(const t of topics)for(const id of t.ids){
    if(!topicIds.has(id))topicIds.set(id,[]);
    topicIds.get(id).push(t.id);
  }
  return {topics,books,sections,topicIds};
})();
