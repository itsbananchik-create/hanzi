'use strict';
const grammarData=[
 {
  "id": "order",
  "level": "1",
  "cats": [
   "структура"
  ],
  "title": "Основной порядок слов",
  "sign": "主语 + 谓语",
  "form": [
   "Кто",
   "Время",
   "Действие",
   "Объект"
  ],
  "examples": [
   {
    "text": "我每天学习汉语。",
    "ru": "Я каждый день изучаю китайский язык.",
    "tokens": [
     {
      "z": "我",
      "py": [
       "wǒ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "每天",
      "py": [
       "měi",
       "tiān"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "学习",
      "py": [
       "xué",
       "xí"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "汉语",
      "py": [
       "hàn",
       "yǔ"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [
     "我",
     "每天",
     "学习",
     "汉语"
    ],
    "end": "。"
   },
   {
    "text": "她喝茶。",
    "ru": "Она пьёт чай.",
    "tokens": [
     {
      "z": "她",
      "py": [
       "tā"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "喝",
      "py": [
       "hē"
      ],
      "gap": true,
      "comma": false
     },
     {
      "z": "茶",
      "py": [
       "chá"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   },
   {
    "text": "他来了。",
    "ru": "Он пришёл.",
    "tokens": [
     {
      "z": "他",
      "py": [
       "tā"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "来",
      "py": [
       "lái"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "了",
      "py": [
       "le"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   }
  ],
  "bad": "我每天汉语学习",
  "info": "В нейтральном сообщении назовите деятеля, затем действие и его объект.",
  "usage": "Время можно вынести в начало. Если объект уже известен, его часто опускают. В теме беседы объект иногда ставят первым.",
  "related": [
   "time",
   "place"
  ],
  "keys": [
   "学习",
   "每天"
  ],
  "updated": "2026-12-20",
  "review": "Редакция Hanzi"
 },
 {
  "id": "shi",
  "level": "1",
  "cats": [
   "утверждение",
   "структура"
  ],
  "title": "Утверждение с 是",
  "sign": "是",
  "form": [
   "Кто",
   "是",
   "Роль"
  ],
  "examples": [
   {
    "text": "我是学生。",
    "ru": "Я ученик.",
    "tokens": [
     {
      "z": "我",
      "py": [
       "wǒ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "是",
      "py": [
       "shì"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "学生",
      "py": [
       "xué",
       "sheng"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [
     "我",
     "是",
     "学生"
    ],
    "end": "。"
   },
   {
    "text": "她是老师。",
    "ru": "Она учительница.",
    "tokens": [
     {
      "z": "她",
      "py": [
       "tā"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "是",
      "py": [
       "shì"
      ],
      "gap": true,
      "comma": false
     },
     {
      "z": "老师",
      "py": [
       "lǎo",
       "shī"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   },
   {
    "text": "他是我的朋友。",
    "ru": "Он мой друг.",
    "tokens": [
     {
      "z": "他",
      "py": [
       "tā"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "是",
      "py": [
       "shì"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "我",
      "py": [
       "wǒ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "的",
      "py": [
       "de"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "朋友",
      "py": [
       "péng",
       "you"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   }
  ],
  "bad": "我是是学生",
  "info": "Связка 是 соединяет предмет с его названием, профессией или классом. Достаточно одной связки.",
  "usage": "Для нейтрального описания качества используйте 我很高. Перед прилагательным 是 возможно при особом акценте. Отрицание — 不是.",
  "related": [
   "you",
   "hen",
   "bu",
   "ma"
  ],
  "keys": [
   "是"
  ],
  "updated": "2026-12-20",
  "review": "Редакция Hanzi"
 },
 {
  "id": "you",
  "level": "1",
  "cats": [
   "утверждение"
  ],
  "title": "Наличие и обладание",
  "sign": "有",
  "form": [
   "Кто",
   "有",
   "Объект"
  ],
  "examples": [
   {
    "text": "我有书。",
    "ru": "У меня есть книги.",
    "tokens": [
     {
      "z": "我",
      "py": [
       "wǒ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "有",
      "py": [
       "yǒu"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "书",
      "py": [
       "shū"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [
     "我",
     "有",
     "书"
    ],
    "end": "。"
   },
   {
    "text": "他有一个女儿。",
    "ru": "У него есть дочь.",
    "tokens": [
     {
      "z": "他",
      "py": [
       "tā"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "有",
      "py": [
       "yǒu"
      ],
      "gap": true,
      "comma": false
     },
     {
      "z": "一",
      "py": [
       "yī"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "个",
      "py": [
       "ge"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "女儿",
      "py": [
       "nǚ",
       "ér"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   },
   {
    "text": "桌子上有水。",
    "ru": "На столе есть вода.",
    "tokens": [
     {
      "z": "桌子",
      "py": [
       "zhuō",
       "zi"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "上",
      "py": [
       "shàng"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "有",
      "py": [
       "yǒu"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "水",
      "py": [
       "shuǐ"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   }
  ],
  "bad": "我是书",
  "info": "有 сообщает о наличии. Перед ним назовите владельца или место, после него — то, что есть.",
  "usage": "是 отождествляет человека с предметом. Для отрицания наличия используйте 没有.",
  "related": [
   "shi",
   "mei",
   "zai"
  ],
  "keys": [
   "有"
  ],
  "updated": "2026-12-20",
  "review": "Редакция Hanzi"
 },
 {
  "id": "zai",
  "level": "1",
  "cats": [
   "место",
   "утверждение"
  ],
  "title": "Где находится предмет",
  "sign": "在",
  "form": [
   "Кто",
   "在",
   "Место"
  ],
  "examples": [
   {
    "text": "他在学校。",
    "ru": "Он в школе.",
    "tokens": [
     {
      "z": "他",
      "py": [
       "tā"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "在",
      "py": [
       "zài"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "学校",
      "py": [
       "xué",
       "xiào"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [
     "他",
     "在",
     "学校"
    ],
    "end": "。"
   },
   {
    "text": "我在家。",
    "ru": "Я дома.",
    "tokens": [
     {
      "z": "我",
      "py": [
       "wǒ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "在",
      "py": [
       "zài"
      ],
      "gap": true,
      "comma": false
     },
     {
      "z": "家",
      "py": [
       "jiā"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   },
   {
    "text": "书在桌子上。",
    "ru": "Книга на столе.",
    "tokens": [
     {
      "z": "书",
      "py": [
       "shū"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "在",
      "py": [
       "zài"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "桌子",
      "py": [
       "zhuō",
       "zi"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "上",
      "py": [
       "shàng"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   }
  ],
  "bad": "他是学校",
  "info": "В ответе на вопрос «где?» 在 связывает предмет с местом. 是 здесь означало бы отождествление.",
  "usage": "К названию предмета часто добавляют 上, 里 или 下. С названиями городов такое уточнение обычно не нужно.",
  "related": [
   "place",
   "ongoing",
   "you"
  ],
  "keys": [
   "在",
   "上",
   "里"
  ],
  "updated": "2026-12-20",
  "review": "Редакция Hanzi"
 },
 {
  "id": "bu",
  "level": "1",
  "cats": [
   "отрицание",
   "наречия"
  ],
  "title": "Отрицание с 不",
  "sign": "不",
  "form": [
   "Кто",
   "不",
   "Действие",
   "Объект"
  ],
  "examples": [
   {
    "text": "我不喝茶。",
    "ru": "Я не пью чай.",
    "tokens": [
     {
      "z": "我",
      "py": [
       "wǒ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "不",
      "py": [
       "bù"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "喝",
      "py": [
       "hē"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "茶",
      "py": [
       "chá"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [
     "我",
     "不",
     "喝",
     "茶"
    ],
    "end": "。"
   },
   {
    "text": "他不是医生。",
    "ru": "Он не врач.",
    "tokens": [
     {
      "z": "他",
      "py": [
       "tā"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "不",
      "py": [
       "bù"
      ],
      "gap": true,
      "comma": false
     },
     {
      "z": "是",
      "py": [
       "shì"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "医生",
      "py": [
       "yī",
       "shēng"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   },
   {
    "text": "我明天不去。",
    "ru": "Я завтра не пойду.",
    "tokens": [
     {
      "z": "我",
      "py": [
       "wǒ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "明天",
      "py": [
       "míng",
       "tiān"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "不",
      "py": [
       "bù"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "去",
      "py": [
       "qù"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   }
  ],
  "bad": "我喝不茶",
  "info": "Для отрицания привычки поставьте 不 перед действием, которое отрицаете.",
  "usage": "不 подходит также для намерений и качеств. Для несостоявшегося события обычно нужно 没. Перед четвёртым тоном 不 звучит как bú.",
  "related": [
   "mei",
   "shi",
   "ma"
  ],
  "keys": [
   "不"
  ],
  "updated": "2026-12-20",
  "review": "Редакция Hanzi"
 },
 {
  "id": "mei",
  "level": "1",
  "cats": [
   "отрицание",
   "наречия"
  ],
  "title": "Отрицание с 没 и 没有",
  "sign": "没 / 没有",
  "form": [
   "Кто",
   "没有",
   "Объект"
  ],
  "examples": [
   {
    "text": "我没有钱。",
    "ru": "У меня нет денег.",
    "tokens": [
     {
      "z": "我",
      "py": [
       "wǒ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "没有",
      "py": [
       "méi",
       "yǒu"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "钱",
      "py": [
       "qián"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [
     "我",
     "没有",
     "钱"
    ],
    "end": "。"
   },
   {
    "text": "她昨天没来。",
    "ru": "Она вчера не пришла.",
    "tokens": [
     {
      "z": "她",
      "py": [
       "tā"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "昨天",
      "py": [
       "zuó",
       "tiān"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "没",
      "py": [
       "méi"
      ],
      "gap": true,
      "comma": false
     },
     {
      "z": "来",
      "py": [
       "lái"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   },
   {
    "text": "我还没有吃饭。",
    "ru": "Я ещё не ел.",
    "tokens": [
     {
      "z": "我",
      "py": [
       "wǒ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "还",
      "py": [
       "hái"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "没有",
      "py": [
       "méi",
       "yǒu"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "吃饭",
      "py": [
       "chī",
       "fàn"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   }
  ],
  "bad": "我不有钱",
  "info": "Чтобы отрицать наличие, используйте 没有. В коротком ответе можно сказать 没有 без существительного.",
  "usage": "Перед глаголом 没 и 没有 могут отрицать факт действия. При таком отрицании показатель завершённости 了 обычно снимают.",
  "related": [
   "bu",
   "you",
   "le"
  ],
  "keys": [
   "没",
   "没有"
  ],
  "updated": "2026-12-20",
  "review": "Редакция Hanzi"
 },
 {
  "id": "ma",
  "level": "1",
  "cats": [
   "вопросы",
   "частицы"
  ],
  "title": "Общий вопрос с 吗",
  "sign": "吗",
  "form": [
   "Кто",
   "Действие",
   "Объект",
   "吗"
  ],
  "examples": [
   {
    "text": "你喜欢喝茶吗？",
    "ru": "Ты любишь пить чай?",
    "tokens": [
     {
      "z": "你",
      "py": [
       "nǐ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "喜欢",
      "py": [
       "xǐ",
       "huan"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "喝",
      "py": [
       "hē"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "茶",
      "py": [
       "chá"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "吗",
      "py": [
       "ma"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [
     "你",
     "喜欢",
     "喝茶",
     "吗"
    ],
    "end": "？"
   },
   {
    "text": "你是学生吗？",
    "ru": "Ты ученик?",
    "tokens": [
     {
      "z": "你",
      "py": [
       "nǐ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "是",
      "py": [
       "shì"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "学生",
      "py": [
       "xué",
       "sheng"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "吗",
      "py": [
       "ma"
      ],
      "gap": true,
      "comma": false
     }
    ],
    "groups": [],
    "end": "？"
   },
   {
    "text": "他在家吗？",
    "ru": "Он дома?",
    "tokens": [
     {
      "z": "他",
      "py": [
       "tā"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "在",
      "py": [
       "zài"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "家",
      "py": [
       "jiā"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "吗",
      "py": [
       "ma"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "？"
   }
  ],
  "bad": "你吗喜欢喝茶",
  "info": "Поставьте 吗 в конец готового утверждения, чтобы спросить, верно ли оно.",
  "usage": "Сохраните порядок слов. Для запроса конкретной информации с 谁 или 什么 обычно не нужно 吗. Ещё один способ задать общий вопрос — 你去不去？",
  "related": [
   "ne",
   "what",
   "who"
  ],
  "keys": [
   "吗",
   "不"
  ],
  "updated": "2026-12-20",
  "review": "Редакция Hanzi"
 },
 {
  "id": "ne",
  "level": "1",
  "cats": [
   "вопросы",
   "частицы"
  ],
  "title": "Встречный вопрос с 呢",
  "sign": "呢",
  "form": [
   "Тема",
   "呢"
  ],
  "examples": [
   {
    "text": "你呢？",
    "ru": "А ты?",
    "tokens": [
     {
      "z": "你",
      "py": [
       "nǐ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "呢",
      "py": [
       "ne"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [
     "你",
     "呢"
    ],
    "end": "？"
   },
   {
    "text": "他呢？",
    "ru": "А он?",
    "tokens": [
     {
      "z": "他",
      "py": [
       "tā"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "呢",
      "py": [
       "ne"
      ],
      "gap": true,
      "comma": false
     }
    ],
    "groups": [],
    "end": "？"
   },
   {
    "text": "你的书呢？",
    "ru": "А где твоя книга?",
    "tokens": [
     {
      "z": "你",
      "py": [
       "nǐ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "的",
      "py": [
       "de"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "书",
      "py": [
       "shū"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "呢",
      "py": [
       "ne"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "？"
   }
  ],
  "bad": "呢你",
  "info": "Сначала назовите тему, затем поставьте 呢. Собеседник восстанавливает вопрос по предыдущей реплике.",
  "usage": "После 我很好 фраза 你呢 означает «А ты как?». Без контекста с предметом часто спрашивают, где он находится.",
  "related": [
   "ma",
   "where"
  ],
  "keys": [
   "呢"
  ],
  "updated": "2026-12-20",
  "review": "Редакция Hanzi"
 },
 {
  "id": "what",
  "level": "1",
  "cats": [
   "вопросы"
  ],
  "title": "Вопрос о предмете с 什么",
  "sign": "什么",
  "form": [
   "Кто",
   "Действие",
   "什么"
  ],
  "examples": [
   {
    "text": "你喝什么？",
    "ru": "Что ты пьёшь?",
    "tokens": [
     {
      "z": "你",
      "py": [
       "nǐ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "喝",
      "py": [
       "hē"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "什么",
      "py": [
       "shén",
       "me"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [
     "你",
     "喝",
     "什么"
    ],
    "end": "？"
   },
   {
    "text": "这是什么？",
    "ru": "Что это?",
    "tokens": [
     {
      "z": "这",
      "py": [
       "zhè"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "是",
      "py": [
       "shì"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "什么",
      "py": [
       "shén",
       "me"
      ],
      "gap": true,
      "comma": false
     }
    ],
    "groups": [],
    "end": "？"
   },
   {
    "text": "你喜欢什么书？",
    "ru": "Какие книги тебе нравятся?",
    "tokens": [
     {
      "z": "你",
      "py": [
       "nǐ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "喜欢",
      "py": [
       "xǐ",
       "huan"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "什么",
      "py": [
       "shén",
       "me"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "书",
      "py": [
       "shū"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "？"
   }
  ],
  "bad": "你喝什么吗",
  "info": "В прямом вопросе о предмете 什么 занимает место неизвестного ответа.",
  "usage": "Перед существительным 什么 уточняет вид предмета. В обычном открытом вопросе не добавляйте 吗.",
  "related": [
   "who",
   "where",
   "ma"
  ],
  "keys": [
   "什么"
  ],
  "updated": "2026-12-20",
  "review": "Редакция Hanzi"
 },
 {
  "id": "who",
  "level": "1",
  "cats": [
   "вопросы"
  ],
  "title": "Вопрос о человеке с 谁",
  "sign": "谁",
  "form": [
   "谁",
   "是",
   "Роль"
  ],
  "examples": [
   {
    "text": "谁是老师？",
    "ru": "Кто учитель?",
    "tokens": [
     {
      "z": "谁",
      "py": [
       "shéi"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "是",
      "py": [
       "shì"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "老师",
      "py": [
       "lǎo",
       "shī"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [
     "谁",
     "是",
     "老师"
    ],
    "end": "？"
   },
   {
    "text": "他是谁？",
    "ru": "Кто он?",
    "tokens": [
     {
      "z": "他",
      "py": [
       "tā"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "是",
      "py": [
       "shì"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "谁",
      "py": [
       "shéi"
      ],
      "gap": true,
      "comma": false
     }
    ],
    "groups": [],
    "end": "？"
   },
   {
    "text": "你认识谁？",
    "ru": "Кого ты знаешь?",
    "tokens": [
     {
      "z": "你",
      "py": [
       "nǐ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "认识",
      "py": [
       "rèn",
       "shi"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "谁",
      "py": [
       "shéi"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "？"
   }
  ],
  "bad": "谁是老师吗",
  "info": "Поставьте 谁 на место человека, о котором спрашиваете. Для простого вопроса «кто?» уберите 吗.",
  "usage": "谁 бывает и подлежащим, и дополнением. Наряду с shéi встречается чтение shuí.",
  "related": [
   "what",
   "ma"
  ],
  "keys": [
   "谁"
  ],
  "updated": "2026-12-20",
  "review": "Редакция Hanzi"
 },
 {
  "id": "where",
  "level": "1",
  "cats": [
   "вопросы",
   "место"
  ],
  "title": "Выбор и место с 哪 и 哪里",
  "sign": "哪 / 哪里",
  "form": [
   "Кто",
   "在",
   "哪里"
  ],
  "examples": [
   {
    "text": "你在哪里？",
    "ru": "Ты где?",
    "tokens": [
     {
      "z": "你",
      "py": [
       "nǐ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "在",
      "py": [
       "zài"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "哪里",
      "py": [
       "nǎ",
       "lǐ"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [
     "你",
     "在",
     "哪里"
    ],
    "end": "？"
   },
   {
    "text": "你去哪里？",
    "ru": "Куда ты идёшь?",
    "tokens": [
     {
      "z": "你",
      "py": [
       "nǐ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "去",
      "py": [
       "qù"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "哪里",
      "py": [
       "nǎ",
       "lǐ"
      ],
      "gap": true,
      "comma": false
     }
    ],
    "groups": [],
    "end": "？"
   },
   {
    "text": "你要哪本书？",
    "ru": "Какую книгу ты хочешь?",
    "tokens": [
     {
      "z": "你",
      "py": [
       "nǐ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "要",
      "py": [
       "yào"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "哪",
      "py": [
       "nǎ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "本",
      "py": [
       "běn"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "书",
      "py": [
       "shū"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "？"
   }
  ],
  "bad": "你在哪里吗",
  "info": "Для вопроса о месте замените название места на 哪里 или 哪儿. В открытом вопросе 吗 лишняя.",
  "usage": "Для выбора из нескольких предметов подходит 哪 + счётное слово + предмет. В разговоре название предмета иногда опускают.",
  "related": [
   "zai",
   "count",
   "what"
  ],
  "keys": [
   "哪",
   "哪里",
   "哪儿"
  ],
  "updated": "2026-12-20",
  "review": "Редакция Hanzi"
 },
 {
  "id": "how",
  "level": "1",
  "cats": [
   "вопросы"
  ],
  "title": "Способ действия с 怎么",
  "sign": "怎么",
  "form": [
   "Кто",
   "怎么",
   "Действие",
   "Цель"
  ],
  "examples": [
   {
    "text": "你怎么去学校？",
    "ru": "Как ты добираешься до школы?",
    "tokens": [
     {
      "z": "你",
      "py": [
       "nǐ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "怎么",
      "py": [
       "zěn",
       "me"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "去",
      "py": [
       "qù"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "学校",
      "py": [
       "xué",
       "xiào"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [
     "你",
     "怎么",
     "去",
     "学校"
    ],
    "end": "？"
   },
   {
    "text": "这个字怎么读？",
    "ru": "Как читается этот иероглиф?",
    "tokens": [
     {
      "z": "这",
      "py": [
       "zhè"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "个",
      "py": [
       "ge"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "字",
      "py": [
       "zì"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "怎么",
      "py": [
       "zěn",
       "me"
      ],
      "gap": true,
      "comma": false
     },
     {
      "z": "读",
      "py": [
       "dú"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "？"
   },
   {
    "text": "你怎么来的？",
    "ru": "Как ты сюда добрался?",
    "tokens": [
     {
      "z": "你",
      "py": [
       "nǐ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "怎么",
      "py": [
       "zěn",
       "me"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "来",
      "py": [
       "lái"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "的",
      "py": [
       "de"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "？"
   }
  ],
  "bad": "你去怎么学校",
  "info": "Чтобы спросить о способе, поместите 怎么 перед глаголом действия.",
  "usage": "В некоторых контекстах 怎么 выражает удивление и значит «почему». Для общей оценки используйте 怎么样.",
  "related": [
   "where",
   "what"
  ],
  "keys": [
   "怎么",
   "怎么样"
  ],
  "updated": "2026-12-20",
  "review": "Редакция Hanzi"
 },
 {
  "id": "howmany",
  "level": "1",
  "cats": [
   "вопросы",
   "счёт"
  ],
  "title": "Количество с 几 и 多少",
  "sign": "几 / 多少",
  "form": [
   "Кто",
   "有",
   "几",
   "Мера",
   "Предмет"
  ],
  "examples": [
   {
    "text": "你有几本书？",
    "ru": "Сколько у тебя книг?",
    "tokens": [
     {
      "z": "你",
      "py": [
       "nǐ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "有",
      "py": [
       "yǒu"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "几",
      "py": [
       "jǐ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "本",
      "py": [
       "běn"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "书",
      "py": [
       "shū"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [
     "你",
     "有",
     "几",
     "本",
     "书"
    ],
    "end": "？"
   },
   {
    "text": "你有几个朋友？",
    "ru": "Сколько у тебя друзей?",
    "tokens": [
     {
      "z": "你",
      "py": [
       "nǐ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "有",
      "py": [
       "yǒu"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "几",
      "py": [
       "jǐ"
      ],
      "gap": true,
      "comma": false
     },
     {
      "z": "个",
      "py": [
       "ge"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "朋友",
      "py": [
       "péng",
       "you"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "？"
   },
   {
    "text": "这个多少钱？",
    "ru": "Сколько это стоит?",
    "tokens": [
     {
      "z": "这",
      "py": [
       "zhè"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "个",
      "py": [
       "ge"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "多少",
      "py": [
       "duō",
       "shao"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "钱",
      "py": [
       "qián"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "？"
   }
  ],
  "bad": "你有几书",
  "info": "После 几 перед названием считаемого предмета поставьте счётное слово. Для книг подходит 本.",
  "usage": "几 часто предполагает небольшое количество. У 多少 нет такого ожидания, а счётное слово нередко можно опустить.",
  "related": [
   "count",
   "two"
  ],
  "keys": [
   "几",
   "多少",
   "本"
  ],
  "updated": "2026-12-20",
  "review": "Редакция Hanzi"
 },
 {
  "id": "own",
  "level": "1",
  "cats": [
   "частицы",
   "структура"
  ],
  "title": "Принадлежность с 的",
  "sign": "的",
  "form": [
   "Владелец",
   "的",
   "Предмет"
  ],
  "examples": [
   {
    "text": "我的书。",
    "ru": "Моя книга.",
    "tokens": [
     {
      "z": "我",
      "py": [
       "wǒ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "的",
      "py": [
       "de"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "书",
      "py": [
       "shū"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [
     "我",
     "的",
     "书"
    ],
    "end": "。"
   },
   {
    "text": "这是她的电脑。",
    "ru": "Это её компьютер.",
    "tokens": [
     {
      "z": "这",
      "py": [
       "zhè"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "是",
      "py": [
       "shì"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "她",
      "py": [
       "tā"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "的",
      "py": [
       "de"
      ],
      "gap": true,
      "comma": false
     },
     {
      "z": "电脑",
      "py": [
       "diàn",
       "nǎo"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   },
   {
    "text": "他是我的老师。",
    "ru": "Он мой учитель.",
    "tokens": [
     {
      "z": "他",
      "py": [
       "tā"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "是",
      "py": [
       "shì"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "我",
      "py": [
       "wǒ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "的",
      "py": [
       "de"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "老师",
      "py": [
       "lǎo",
       "shī"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   }
  ],
  "bad": "我的的书",
  "info": "Поставьте одно 的 между владельцем и предметом. В первом примере показана именная группа.",
  "usage": "Со словами о близких людях 的 часто опускают, например 我妈妈. Когда предмет ясен, достаточно 我的.",
  "related": [
   "attr",
   "shi"
  ],
  "keys": [
   "的"
  ],
  "updated": "2026-12-20",
  "review": "Редакция Hanzi"
 },
 {
  "id": "attr",
  "level": "2",
  "cats": [
   "частицы",
   "структура"
  ],
  "title": "Определение с 的",
  "sign": "的",
  "form": [
   "Описание",
   "的",
   "Предмет"
  ],
  "examples": [
   {
    "text": "很漂亮的衣服。",
    "ru": "Красивая одежда.",
    "tokens": [
     {
      "z": "很",
      "py": [
       "hěn"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "漂亮",
      "py": [
       "piào",
       "liang"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "的",
      "py": [
       "de"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "衣服",
      "py": [
       "yī",
       "fu"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [
     "很漂亮",
     "的",
     "衣服"
    ],
    "end": "。"
   },
   {
    "text": "我喜欢你写的书。",
    "ru": "Мне нравится книга, которую ты написал.",
    "tokens": [
     {
      "z": "我",
      "py": [
       "wǒ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "喜欢",
      "py": [
       "xǐ",
       "huan"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "你",
      "py": [
       "nǐ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "写",
      "py": [
       "xiě"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "的",
      "py": [
       "de"
      ],
      "gap": true,
      "comma": false
     },
     {
      "z": "书",
      "py": [
       "shū"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   },
   {
    "text": "这是我买的茶。",
    "ru": "Это чай, который я купил.",
    "tokens": [
     {
      "z": "这",
      "py": [
       "zhè"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "是",
      "py": [
       "shì"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "我",
      "py": [
       "wǒ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "买",
      "py": [
       "mǎi"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "的",
      "py": [
       "de"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "茶",
      "py": [
       "chá"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   }
  ],
  "bad": "很漂亮地衣服",
  "info": "Развёрнутое описание ставится перед существительным и связывается с ним при помощи 的.",
  "usage": "Это может быть целая группа с глаголом. У простых устойчивых сочетаний вроде 好朋友 частица часто не нужна.",
  "related": [
   "own",
   "di",
   "deg"
  ],
  "keys": [
   "的"
  ],
  "updated": "2026-12-20",
  "review": "Редакция Hanzi"
 },
 {
  "id": "count",
  "level": "1",
  "cats": [
   "счёт",
   "структура"
  ],
  "title": "Числительные и счётные слова",
  "sign": "数词 + 量词",
  "form": [
   "Кто",
   "有",
   "Число",
   "Мера",
   "Предмет"
  ],
  "examples": [
   {
    "text": "我有三本书。",
    "ru": "У меня три книги.",
    "tokens": [
     {
      "z": "我",
      "py": [
       "wǒ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "有",
      "py": [
       "yǒu"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "三",
      "py": [
       "sān"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "本",
      "py": [
       "běn"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "书",
      "py": [
       "shū"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [
     "我",
     "有",
     "三",
     "本",
     "书"
    ],
    "end": "。"
   },
   {
    "text": "她买了两本书。",
    "ru": "Она купила две книги.",
    "tokens": [
     {
      "z": "她",
      "py": [
       "tā"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "买",
      "py": [
       "mǎi"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "了",
      "py": [
       "le"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "两",
      "py": [
       "liǎng"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "本",
      "py": [
       "běn"
      ],
      "gap": true,
      "comma": false
     },
     {
      "z": "书",
      "py": [
       "shū"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   },
   {
    "text": "我要一杯茶。",
    "ru": "Я хочу чашку чая.",
    "tokens": [
     {
      "z": "我",
      "py": [
       "wǒ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "要",
      "py": [
       "yào"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "一",
      "py": [
       "yī"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "杯",
      "py": [
       "bēi"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "茶",
      "py": [
       "chá"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   }
  ],
  "bad": "我有三书",
  "info": "Между числом и названием считаемого предмета поставьте подходящее счётное слово. Для книг это 本.",
  "usage": "个 распространено, но не универсально. Для порции напитка в чашке подойдёт 杯. В разговоре 一 иногда опускается.",
  "related": [
   "two",
   "howmany"
  ],
  "keys": [
   "本",
   "个",
   "杯"
  ],
  "updated": "2026-12-20",
  "review": "Редакция Hanzi"
 },
 {
  "id": "two",
  "level": "2",
  "cats": [
   "счёт"
  ],
  "title": "Когда говорить 二 и 两",
  "sign": "二 / 两",
  "form": [
   "Кто",
   "有",
   "两",
   "Мера",
   "Предмет"
  ],
  "examples": [
   {
    "text": "我有两个朋友。",
    "ru": "У меня два друга.",
    "tokens": [
     {
      "z": "我",
      "py": [
       "wǒ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "有",
      "py": [
       "yǒu"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "两",
      "py": [
       "liǎng"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "个",
      "py": [
       "ge"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "朋友",
      "py": [
       "péng",
       "you"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [
     "我",
     "有",
     "两",
     "个",
     "朋友"
    ],
    "end": "。"
   },
   {
    "text": "她有两本书。",
    "ru": "У неё две книги.",
    "tokens": [
     {
      "z": "她",
      "py": [
       "tā"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "有",
      "py": [
       "yǒu"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "两",
      "py": [
       "liǎng"
      ],
      "gap": true,
      "comma": false
     },
     {
      "z": "本",
      "py": [
       "běn"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "书",
      "py": [
       "shū"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   },
   {
    "text": "今天是星期二。",
    "ru": "Сегодня вторник.",
    "tokens": [
     {
      "z": "今天",
      "py": [
       "jīn",
       "tiān"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "是",
      "py": [
       "shì"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "星期二",
      "py": [
       "xīng",
       "qī",
       "èr"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   }
  ],
  "bad": "我有二个朋友",
  "info": "В обычной разговорной речи для двух предметов перед 个 или 本 естественнее 两.",
  "usage": "Для номера, счёта по порядку и разряда десятков используйте 二, например 二十. Перед 百 возможны оба варианта.",
  "related": [
   "count",
   "howmany"
  ],
  "keys": [
   "二",
   "两"
  ],
  "updated": "2026-12-20",
  "review": "Редакция Hanzi"
 },
 {
  "id": "hen",
  "level": "1",
  "cats": [
   "утверждение",
   "наречия"
  ],
  "title": "Качество с 很",
  "sign": "很",
  "form": [
   "Кто",
   "很",
   "Признак"
  ],
  "examples": [
   {
    "text": "我很高。",
    "ru": "Я высокого роста.",
    "tokens": [
     {
      "z": "我",
      "py": [
       "wǒ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "很",
      "py": [
       "hěn"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "高",
      "py": [
       "gāo"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [
     "我",
     "很",
     "高"
    ],
    "end": "。"
   },
   {
    "text": "她很高兴。",
    "ru": "Она рада.",
    "tokens": [
     {
      "z": "她",
      "py": [
       "tā"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "很",
      "py": [
       "hěn"
      ],
      "gap": true,
      "comma": false
     },
     {
      "z": "高兴",
      "py": [
       "gāo",
       "xìng"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   },
   {
    "text": "今天很冷。",
    "ru": "Сегодня холодно.",
    "tokens": [
     {
      "z": "今天",
      "py": [
       "jīn",
       "tiān"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "很",
      "py": [
       "hěn"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "冷",
      "py": [
       "lěng"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   }
  ],
  "bad": "我是很高",
  "info": "В нейтральном описании прилагательное само служит сказуемым. Перед ним часто ставят 很 без 是.",
  "usage": "Без ударения 很 не всегда означает «очень». Сравнение или противопоставление позволяет убрать 很. 是 возможно при подчёркнутом согласии.",
  "related": [
   "shi",
   "bi"
  ],
  "keys": [
   "很",
   "高"
  ],
  "updated": "2026-12-20",
  "review": "Редакция Hanzi"
 },
 {
  "id": "ye",
  "level": "2",
  "cats": [
   "наречия"
  ],
  "title": "Добавление с 也",
  "sign": "也",
  "form": [
   "Кто",
   "也",
   "Действие",
   "Объект"
  ],
  "examples": [
   {
    "text": "我也喜欢茶。",
    "ru": "Мне тоже нравится чай.",
    "tokens": [
     {
      "z": "我",
      "py": [
       "wǒ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "也",
      "py": [
       "yě"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "喜欢",
      "py": [
       "xǐ",
       "huan"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "茶",
      "py": [
       "chá"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [
     "我",
     "也",
     "喜欢",
     "茶"
    ],
    "end": "。"
   },
   {
    "text": "她也是老师。",
    "ru": "Она тоже учительница.",
    "tokens": [
     {
      "z": "她",
      "py": [
       "tā"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "也",
      "py": [
       "yě"
      ],
      "gap": true,
      "comma": false
     },
     {
      "z": "是",
      "py": [
       "shì"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "老师",
      "py": [
       "lǎo",
       "shī"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   },
   {
    "text": "他也不去。",
    "ru": "Он тоже не идёт.",
    "tokens": [
     {
      "z": "他",
      "py": [
       "tā"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "也",
      "py": [
       "yě"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "不",
      "py": [
       "bù"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "去",
      "py": [
       "qù"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   }
  ],
  "bad": "也我喜欢茶",
  "info": "Сначала назовите нового участника, затем поставьте 也 перед сказуемым.",
  "usage": "В 也不去 отрицается действие, а 也 связывает эту реплику с предыдущей. Позиция относительно 都 меняет смысл.",
  "related": [
   "dou",
   "bu"
  ],
  "keys": [
   "也"
  ],
  "updated": "2026-12-20",
  "review": "Редакция Hanzi"
 },
 {
  "id": "dou",
  "level": "1",
  "cats": [
   "наречия"
  ],
  "title": "Охват группы с 都",
  "sign": "都",
  "form": [
   "Группа",
   "都",
   "是",
   "Роль"
  ],
  "examples": [
   {
    "text": "我们都是学生。",
    "ru": "Мы все ученики.",
    "tokens": [
     {
      "z": "我们",
      "py": [
       "wǒ",
       "men"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "都",
      "py": [
       "dōu"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "是",
      "py": [
       "shì"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "学生",
      "py": [
       "xué",
       "sheng"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [
     "我们",
     "都",
     "是",
     "学生"
    ],
    "end": "。"
   },
   {
    "text": "他们都喜欢茶。",
    "ru": "Они все любят чай.",
    "tokens": [
     {
      "z": "他们",
      "py": [
       "tā",
       "men"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "都",
      "py": [
       "dōu"
      ],
      "gap": true,
      "comma": false
     },
     {
      "z": "喜欢",
      "py": [
       "xǐ",
       "huan"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "茶",
      "py": [
       "chá"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   },
   {
    "text": "我们都不去。",
    "ru": "Никто из нас не идёт.",
    "tokens": [
     {
      "z": "我们",
      "py": [
       "wǒ",
       "men"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "都",
      "py": [
       "dōu"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "不",
      "py": [
       "bù"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "去",
      "py": [
       "qù"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   }
  ],
  "bad": "都我们是学生",
  "info": "都 стоит после обозначения группы и перед сказуемым. Здесь признак относится к каждому участнику.",
  "usage": "都不 значит «никто не», а 不都 значит «не все». Сначала определите, какая часть высказывания отрицается.",
  "related": [
   "ye",
   "bu"
  ],
  "keys": [
   "都",
   "我们"
  ],
  "updated": "2026-12-20",
  "review": "Редакция Hanzi"
 },
 {
  "id": "time",
  "level": "1",
  "cats": [
   "время",
   "структура"
  ],
  "title": "Время действия",
  "sign": "时间",
  "form": [
   "Кто",
   "Время",
   "Действие",
   "Объект"
  ],
  "examples": [
   {
    "text": "我明天学习汉语。",
    "ru": "Завтра я буду изучать китайский язык.",
    "tokens": [
     {
      "z": "我",
      "py": [
       "wǒ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "明天",
      "py": [
       "míng",
       "tiān"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "学习",
      "py": [
       "xué",
       "xí"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "汉语",
      "py": [
       "hàn",
       "yǔ"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [
     "我",
     "明天",
     "学习",
     "汉语"
    ],
    "end": "。"
   },
   {
    "text": "他今天去学校。",
    "ru": "Сегодня он идёт в школу.",
    "tokens": [
     {
      "z": "他",
      "py": [
       "tā"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "今天",
      "py": [
       "jīn",
       "tiān"
      ],
      "gap": true,
      "comma": false
     },
     {
      "z": "去",
      "py": [
       "qù"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "学校",
      "py": [
       "xué",
       "xiào"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   },
   {
    "text": "明天我去北京。",
    "ru": "Завтра я поеду в Пекин.",
    "tokens": [
     {
      "z": "明天",
      "py": [
       "míng",
       "tiān"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "我",
      "py": [
       "wǒ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "去",
      "py": [
       "qù"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "北京",
      "py": [
       "běi",
       "jīng"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   }
  ],
  "bad": "我学习明天汉语",
  "info": "Время действия обычно располагается до глагола. Не разрывайте им глагол и его объект.",
  "usage": "Время перед подлежащим задаёт рамку для сообщения. Длительность действия может стоять после глагола, это другая схема.",
  "related": [
   "order",
   "place"
  ],
  "keys": [
   "今天",
   "明天",
   "昨天"
  ],
  "updated": "2026-12-20",
  "review": "Редакция Hanzi"
 },
 {
  "id": "place",
  "level": "1",
  "cats": [
   "место",
   "структура"
  ],
  "title": "Место действия с 在",
  "sign": "在…",
  "form": [
   "Кто",
   "在",
   "Место",
   "Действие",
   "Объект"
  ],
  "examples": [
   {
    "text": "我在家看书。",
    "ru": "Я читаю дома.",
    "tokens": [
     {
      "z": "我",
      "py": [
       "wǒ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "在",
      "py": [
       "zài"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "家",
      "py": [
       "jiā"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "看",
      "py": [
       "kàn"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "书",
      "py": [
       "shū"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [
     "我",
     "在",
     "家",
     "看",
     "书"
    ],
    "end": "。"
   },
   {
    "text": "她在学校学习。",
    "ru": "Она учится в школе.",
    "tokens": [
     {
      "z": "她",
      "py": [
       "tā"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "在",
      "py": [
       "zài"
      ],
      "gap": true,
      "comma": false
     },
     {
      "z": "学校",
      "py": [
       "xué",
       "xiào"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "学习",
      "py": [
       "xué",
       "xí"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   },
   {
    "text": "他在北京工作。",
    "ru": "Он работает в Пекине.",
    "tokens": [
     {
      "z": "他",
      "py": [
       "tā"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "在",
      "py": [
       "zài"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "北京",
      "py": [
       "běi",
       "jīng"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "工作",
      "py": [
       "gōng",
       "zuò"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   }
  ],
  "bad": "我在看家书",
  "info": "Сочетание 在家 обозначает место чтения и целиком ставится перед 看书.",
  "usage": "В ошибочном варианте 家书 читается как «письмо из дома». С глаголами положения возможны другие модели, например 住在北京.",
  "related": [
   "zai",
   "ongoing",
   "time"
  ],
  "keys": [
   "在",
   "家"
  ],
  "updated": "2026-12-20",
  "review": "Редакция Hanzi"
 },
 {
  "id": "hui",
  "level": "1",
  "cats": [
   "модальные"
  ],
  "title": "Приобретённое умение с 会",
  "sign": "会",
  "form": [
   "Кто",
   "会",
   "Действие",
   "Объект"
  ],
  "examples": [
   {
    "text": "我会说汉语。",
    "ru": "Я умею говорить по-китайски.",
    "tokens": [
     {
      "z": "我",
      "py": [
       "wǒ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "会",
      "py": [
       "huì"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "说",
      "py": [
       "shuō"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "汉语",
      "py": [
       "hàn",
       "yǔ"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [
     "我",
     "会",
     "说",
     "汉语"
    ],
    "end": "。"
   },
   {
    "text": "她会写汉字。",
    "ru": "Она умеет писать иероглифы.",
    "tokens": [
     {
      "z": "她",
      "py": [
       "tā"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "会",
      "py": [
       "huì"
      ],
      "gap": true,
      "comma": false
     },
     {
      "z": "写",
      "py": [
       "xiě"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "汉字",
      "py": [
       "hàn",
       "zì"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   },
   {
    "text": "你会做饭吗？",
    "ru": "Ты умеешь готовить?",
    "tokens": [
     {
      "z": "你",
      "py": [
       "nǐ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "会",
      "py": [
       "huì"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "做饭",
      "py": [
       "zuò",
       "fàn"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "吗",
      "py": [
       "ma"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "？"
   }
  ],
  "bad": "我说会汉语",
  "info": "Для навыка поставьте 会 перед тем, что человек научился делать.",
  "usage": "不会 указывает на отсутствие навыка. В прогнозе 会 может выражать вероятность будущего события.",
  "related": [
   "neng",
   "keyi"
  ],
  "keys": [
   "会"
  ],
  "updated": "2026-12-20",
  "review": "Редакция Hanzi"
 },
 {
  "id": "neng",
  "level": "1",
  "cats": [
   "модальные"
  ],
  "title": "Возможность с 能",
  "sign": "能",
  "form": [
   "Кто",
   "Время",
   "能",
   "Действие"
  ],
  "examples": [
   {
    "text": "我今天能来。",
    "ru": "Я сегодня могу прийти.",
    "tokens": [
     {
      "z": "我",
      "py": [
       "wǒ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "今天",
      "py": [
       "jīn",
       "tiān"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "能",
      "py": [
       "néng"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "来",
      "py": [
       "lái"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [
     "我",
     "今天",
     "能",
     "来"
    ],
    "end": "。"
   },
   {
    "text": "你明天能来吗？",
    "ru": "Ты завтра сможешь прийти?",
    "tokens": [
     {
      "z": "你",
      "py": [
       "nǐ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "明天",
      "py": [
       "míng",
       "tiān"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "能",
      "py": [
       "néng"
      ],
      "gap": true,
      "comma": false
     },
     {
      "z": "来",
      "py": [
       "lái"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "吗",
      "py": [
       "ma"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "？"
   },
   {
    "text": "他不能去。",
    "ru": "Он не может пойти.",
    "tokens": [
     {
      "z": "他",
      "py": [
       "tā"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "不",
      "py": [
       "bù"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "能",
      "py": [
       "néng"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "去",
      "py": [
       "qù"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   }
  ],
  "bad": "我今天来能",
  "info": "能 ставится перед действием и выражает возможность с учётом обстоятельств или способностей.",
  "usage": "В просьбах 能 может пересекаться с 可以. Если важно подчеркнуть приобретённый навык, чаще выбирают 会.",
  "related": [
   "hui",
   "keyi"
  ],
  "keys": [
   "能"
  ],
  "updated": "2026-12-20",
  "review": "Редакция Hanzi"
 },
 {
  "id": "keyi",
  "level": "2",
  "cats": [
   "модальные",
   "вопросы"
  ],
  "title": "Разрешение с 可以",
  "sign": "可以",
  "form": [
   "Кто",
   "可以",
   "Действие",
   "Место",
   "吗"
  ],
  "examples": [
   {
    "text": "我可以坐这里吗？",
    "ru": "Можно мне сесть здесь?",
    "tokens": [
     {
      "z": "我",
      "py": [
       "wǒ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "可以",
      "py": [
       "kě",
       "yǐ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "坐",
      "py": [
       "zuò"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "这里",
      "py": [
       "zhè",
       "lǐ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "吗",
      "py": [
       "ma"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [
     "我",
     "可以",
     "坐",
     "这里",
     "吗"
    ],
    "end": "？"
   },
   {
    "text": "你可以进来。",
    "ru": "Ты можешь войти.",
    "tokens": [
     {
      "z": "你",
      "py": [
       "nǐ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "可以",
      "py": [
       "kě",
       "yǐ"
      ],
      "gap": true,
      "comma": false
     },
     {
      "z": "进来",
      "py": [
       "jìn",
       "lái"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   },
   {
    "text": "这里不可以吸烟。",
    "ru": "Здесь нельзя курить.",
    "tokens": [
     {
      "z": "这里",
      "py": [
       "zhè",
       "lǐ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "不",
      "py": [
       "bù"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "可以",
      "py": [
       "kě",
       "yǐ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "吸烟",
      "py": [
       "xī",
       "yān"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   }
  ],
  "bad": "我坐可以这里吗",
  "info": "Чтобы спросить разрешения, поставьте 可以 перед действием и 吗 в конце.",
  "usage": "В ответе можно сказать 可以 без повтора действия. В просьбах также встречается 能. Для запрета часто используют 不可以.",
  "related": [
   "hui",
   "neng",
   "ma"
  ],
  "keys": [
   "可以"
  ],
  "updated": "2026-12-20",
  "review": "Редакция Hanzi"
 },
 {
  "id": "xiang",
  "level": "1",
  "cats": [
   "модальные"
  ],
  "title": "Желание с 想",
  "sign": "想",
  "form": [
   "Кто",
   "想",
   "Действие",
   "Объект"
  ],
  "examples": [
   {
    "text": "我想喝茶。",
    "ru": "Я хочу выпить чаю.",
    "tokens": [
     {
      "z": "我",
      "py": [
       "wǒ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "想",
      "py": [
       "xiǎng"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "喝",
      "py": [
       "hē"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "茶",
      "py": [
       "chá"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [
     "我",
     "想",
     "喝",
     "茶"
    ],
    "end": "。"
   },
   {
    "text": "他想去中国。",
    "ru": "Он хочет поехать в Китай.",
    "tokens": [
     {
      "z": "他",
      "py": [
       "tā"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "想",
      "py": [
       "xiǎng"
      ],
      "gap": true,
      "comma": false
     },
     {
      "z": "去",
      "py": [
       "qù"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "中国",
      "py": [
       "zhōng",
       "guó"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   },
   {
    "text": "你想吃什么？",
    "ru": "Что ты хочешь съесть?",
    "tokens": [
     {
      "z": "你",
      "py": [
       "nǐ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "想",
      "py": [
       "xiǎng"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "吃",
      "py": [
       "chī"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "什么",
      "py": [
       "shén",
       "me"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "？"
   }
  ],
  "bad": "我喝想茶",
  "info": "想 перед глаголом выражает желание выполнить действие.",
  "usage": "С именем человека 想 может означать «скучать». Для мягкого отказа от действия подходит 不想.",
  "related": [
   "yao",
   "neng"
  ],
  "keys": [
   "想"
  ],
  "updated": "2026-12-20",
  "review": "Редакция Hanzi"
 },
 {
  "id": "yao",
  "level": "2",
  "cats": [
   "модальные"
  ],
  "title": "Намерение с 要",
  "sign": "要",
  "form": [
   "Кто",
   "Время",
   "要",
   "Действие",
   "Цель"
  ],
  "examples": [
   {
    "text": "我明天要去北京。",
    "ru": "Завтра я собираюсь поехать в Пекин.",
    "tokens": [
     {
      "z": "我",
      "py": [
       "wǒ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "明天",
      "py": [
       "míng",
       "tiān"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "要",
      "py": [
       "yào"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "去",
      "py": [
       "qù"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "北京",
      "py": [
       "běi",
       "jīng"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [
     "我",
     "明天",
     "要",
     "去",
     "北京"
    ],
    "end": "。"
   },
   {
    "text": "她要买书。",
    "ru": "Она собирается купить книги.",
    "tokens": [
     {
      "z": "她",
      "py": [
       "tā"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "要",
      "py": [
       "yào"
      ],
      "gap": true,
      "comma": false
     },
     {
      "z": "买",
      "py": [
       "mǎi"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "书",
      "py": [
       "shū"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   },
   {
    "text": "我要一杯水。",
    "ru": "Я хочу стакан воды.",
    "tokens": [
     {
      "z": "我",
      "py": [
       "wǒ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "要",
      "py": [
       "yào"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "一",
      "py": [
       "yī"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "杯",
      "py": [
       "bēi"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "水",
      "py": [
       "shuǐ"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   }
  ],
  "bad": "我明天去要北京",
  "info": "При намерении 要 ставят перед действием. Перед существительным 要 может обозначать заказ или желание получить предмет.",
  "usage": "要 также выражает необходимость. 不要 перед действием часто звучит как запрет, поэтому «не хочу» обычно передают через 不想.",
  "related": [
   "xiang",
   "keyi"
  ],
  "keys": [
   "要"
  ],
  "updated": "2026-12-20",
  "review": "Редакция Hanzi"
 },
 {
  "id": "ongoing",
  "level": "2",
  "cats": [
   "аспект",
   "время"
  ],
  "title": "Действие в процессе",
  "sign": "正在",
  "form": [
   "Кто",
   "正在",
   "Действие",
   "Объект"
  ],
  "examples": [
   {
    "text": "我正在看书。",
    "ru": "Я сейчас читаю книгу.",
    "tokens": [
     {
      "z": "我",
      "py": [
       "wǒ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "正在",
      "py": [
       "zhèng",
       "zài"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "看",
      "py": [
       "kàn"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "书",
      "py": [
       "shū"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [
     "我",
     "正在",
     "看",
     "书"
    ],
    "end": "。"
   },
   {
    "text": "她正在喝茶。",
    "ru": "Она сейчас пьёт чай.",
    "tokens": [
     {
      "z": "她",
      "py": [
       "tā"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "正在",
      "py": [
       "zhèng",
       "zài"
      ],
      "gap": true,
      "comma": false
     },
     {
      "z": "喝",
      "py": [
       "hē"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "茶",
      "py": [
       "chá"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   },
   {
    "text": "他们在吃饭。",
    "ru": "Они сейчас едят.",
    "tokens": [
     {
      "z": "他们",
      "py": [
       "tā",
       "men"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "在",
      "py": [
       "zài"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "吃饭",
      "py": [
       "chī",
       "fàn"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   }
  ],
  "bad": "我看正在书",
  "info": "正在 ставят непосредственно перед действием, которое разворачивается в описываемый момент.",
  "usage": "Для процесса часто достаточно 在. Проверяйте, следует ли за ним действие или название места. В конце возможна частица 呢.",
  "related": [
   "zai",
   "place",
   "le"
  ],
  "keys": [
   "正在",
   "在",
   "呢"
  ],
  "updated": "2026-12-20",
  "review": "Редакция Hanzi"
 },
 {
  "id": "le",
  "level": "2",
  "cats": [
   "частицы",
   "аспект"
  ],
  "title": "Частица 了 и завершённое действие",
  "sign": "了",
  "form": [
   "Кто",
   "Действие",
   "了",
   "Число",
   "Мера",
   "Предмет"
  ],
  "examples": [
   {
    "text": "我买了一本书。",
    "ru": "Я купил книгу.",
    "tokens": [
     {
      "z": "我",
      "py": [
       "wǒ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "买",
      "py": [
       "mǎi"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "了",
      "py": [
       "le"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "一",
      "py": [
       "yī"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "本",
      "py": [
       "běn"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "书",
      "py": [
       "shū"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [
     "我",
     "买",
     "了",
     "一",
     "本",
     "书"
    ],
    "end": "。"
   },
   {
    "text": "她喝了一杯茶。",
    "ru": "Она выпила чашку чая.",
    "tokens": [
     {
      "z": "她",
      "py": [
       "tā"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "喝",
      "py": [
       "hē"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "了",
      "py": [
       "le"
      ],
      "gap": true,
      "comma": false
     },
     {
      "z": "一",
      "py": [
       "yī"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "杯",
      "py": [
       "bēi"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "茶",
      "py": [
       "chá"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   },
   {
    "text": "下雨了。",
    "ru": "Начался дождь.",
    "tokens": [
     {
      "z": "下雨",
      "py": [
       "xià",
       "yǔ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "了",
      "py": [
       "le"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   }
  ],
  "bad": "我了买一本书",
  "info": "В этом значении 了 ставится после глагола и представляет действие как целое.",
  "usage": "В конце предложения 了 может отмечать новую ситуацию, например начало дождя. Это не универсальный показатель прошлого времени. При отрицании события обычно выбирают 没 без аспектуального 了.",
  "related": [
   "guo",
   "mei",
   "ongoing"
  ],
  "keys": [
   "了"
  ],
  "updated": "2026-12-20",
  "review": "Редакция Hanzi"
 },
 {
  "id": "bi",
  "level": "2",
  "cats": [
   "сравнение"
  ],
  "title": "Сравнение с 比",
  "sign": "比",
  "form": [
   "A",
   "比",
   "B",
   "Признак"
  ],
  "examples": [
   {
    "text": "他比我高。",
    "ru": "Он выше меня.",
    "tokens": [
     {
      "z": "他",
      "py": [
       "tā"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "比",
      "py": [
       "bǐ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "我",
      "py": [
       "wǒ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "高",
      "py": [
       "gāo"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [
     "他",
     "比",
     "我",
     "高"
    ],
    "end": "。"
   },
   {
    "text": "今天比昨天冷。",
    "ru": "Сегодня холоднее, чем вчера.",
    "tokens": [
     {
      "z": "今天",
      "py": [
       "jīn",
       "tiān"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "比",
      "py": [
       "bǐ"
      ],
      "gap": true,
      "comma": false
     },
     {
      "z": "昨天",
      "py": [
       "zuó",
       "tiān"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "冷",
      "py": [
       "lěng"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   },
   {
    "text": "姐姐比我大三岁。",
    "ru": "Старшая сестра на три года старше меня.",
    "tokens": [
     {
      "z": "姐姐",
      "py": [
       "jiě",
       "jie"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "比",
      "py": [
       "bǐ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "我",
      "py": [
       "wǒ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "大",
      "py": [
       "dà"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "三",
      "py": [
       "sān"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "岁",
      "py": [
       "suì"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   }
  ],
  "bad": "他比我很高",
  "info": "После 比 укажите ориентир сравнения, затем признак. В нейтральном сравнении перед признаком не ставят 很.",
  "usage": "Меру разницы ставят после признака, например 大三岁. Для усиления подходят 更 или …得多. 不比 и 没有 передают разные оттенки.",
  "related": [
   "hen",
   "mei"
  ],
  "keys": [
   "比",
   "高",
   "大"
  ],
  "updated": "2026-12-20",
  "review": "Редакция Hanzi"
 },
 {
  "id": "cause",
  "level": "2",
  "cats": [
   "сложные"
  ],
  "title": "Причина и следствие",
  "sign": "因为…所以…",
  "form": [
   "因为",
   "Причина",
   "所以",
   "Итог"
  ],
  "examples": [
   {
    "text": "因为下雨，所以我不去学校。",
    "ru": "Из-за дождя я не иду в школу.",
    "tokens": [
     {
      "z": "因为",
      "py": [
       "yīn",
       "wèi"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "下雨",
      "py": [
       "xià",
       "yǔ"
      ],
      "gap": false,
      "comma": true
     },
     {
      "z": "所以",
      "py": [
       "suǒ",
       "yǐ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "我",
      "py": [
       "wǒ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "不",
      "py": [
       "bù"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "去",
      "py": [
       "qù"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "学校",
      "py": [
       "xué",
       "xiào"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [
     "因为",
     "下雨，",
     "所以",
     "我不去学校"
    ],
    "end": "。"
   },
   {
    "text": "因为很冷，所以我不去。",
    "ru": "Поскольку холодно, я не иду.",
    "tokens": [
     {
      "z": "因为",
      "py": [
       "yīn",
       "wèi"
      ],
      "gap": true,
      "comma": false
     },
     {
      "z": "很",
      "py": [
       "hěn"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "冷",
      "py": [
       "lěng"
      ],
      "gap": false,
      "comma": true
     },
     {
      "z": "所以",
      "py": [
       "suǒ",
       "yǐ"
      ],
      "gap": true,
      "comma": false
     },
     {
      "z": "我",
      "py": [
       "wǒ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "不",
      "py": [
       "bù"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "去",
      "py": [
       "qù"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   },
   {
    "text": "因为他很忙，所以他没来。",
    "ru": "Он не пришёл, потому что был занят.",
    "tokens": [
     {
      "z": "因为",
      "py": [
       "yīn",
       "wèi"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "他",
      "py": [
       "tā"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "很",
      "py": [
       "hěn"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "忙",
      "py": [
       "máng"
      ],
      "gap": false,
      "comma": true
     },
     {
      "z": "所以",
      "py": [
       "suǒ",
       "yǐ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "他",
      "py": [
       "tā"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "没",
      "py": [
       "méi"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "来",
      "py": [
       "lái"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   }
  ],
  "bad": "所以下雨，因为我不去学校",
  "info": "因为 вводит причину, 所以 — её следствие. Для заданного смысла дождь должен быть причиной.",
  "usage": "Если связь ясна, один союз часто опускают. При обратном порядке можно сначала назвать результат, а затем объяснить его через 因为.",
  "related": [
   "if",
   "although"
  ],
  "keys": [
   "因为",
   "所以",
   "下雨"
  ],
  "updated": "2026-12-20",
  "review": "Редакция Hanzi"
 },
 {
  "id": "although",
  "level": "2",
  "cats": [
   "сложные"
  ],
  "title": "Уступка и противопоставление",
  "sign": "虽然…但是…",
  "form": [
   "虽然",
   "Уступка",
   "但是",
   "Итог"
  ],
  "examples": [
   {
    "text": "虽然很冷，但是我想去。",
    "ru": "Хотя холодно, я хочу пойти.",
    "tokens": [
     {
      "z": "虽然",
      "py": [
       "suī",
       "rán"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "很",
      "py": [
       "hěn"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "冷",
      "py": [
       "lěng"
      ],
      "gap": false,
      "comma": true
     },
     {
      "z": "但是",
      "py": [
       "dàn",
       "shì"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "我",
      "py": [
       "wǒ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "想",
      "py": [
       "xiǎng"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "去",
      "py": [
       "qù"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [
     "虽然",
     "很冷，",
     "但是",
     "我想去"
    ],
    "end": "。"
   },
   {
    "text": "虽然他很忙，但是他来了。",
    "ru": "Хотя он занят, он пришёл.",
    "tokens": [
     {
      "z": "虽然",
      "py": [
       "suī",
       "rán"
      ],
      "gap": true,
      "comma": false
     },
     {
      "z": "他",
      "py": [
       "tā"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "很",
      "py": [
       "hěn"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "忙",
      "py": [
       "máng"
      ],
      "gap": false,
      "comma": true
     },
     {
      "z": "但是",
      "py": [
       "dàn",
       "shì"
      ],
      "gap": true,
      "comma": false
     },
     {
      "z": "他",
      "py": [
       "tā"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "来",
      "py": [
       "lái"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "了",
      "py": [
       "le"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   },
   {
    "text": "虽然下雨，我们还是去了。",
    "ru": "Несмотря на дождь, мы всё же пошли.",
    "tokens": [
     {
      "z": "虽然",
      "py": [
       "suī",
       "rán"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "下雨",
      "py": [
       "xià",
       "yǔ"
      ],
      "gap": false,
      "comma": true
     },
     {
      "z": "我们",
      "py": [
       "wǒ",
       "men"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "还是",
      "py": [
       "hái",
       "shi"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "去",
      "py": [
       "qù"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "了",
      "py": [
       "le"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   }
  ],
  "bad": "虽然很冷，所以我想去",
  "info": "虽然 вводит факт, который мог помешать результату. Во второй части нужен контраст, а 所以 обозначает следствие.",
  "usage": "Вместо 但是 возможны 可是 или более короткое 但. 还是 во второй части может значить «всё же».",
  "related": [
   "cause",
   "if"
  ],
  "keys": [
   "虽然",
   "但是"
  ],
  "updated": "2026-12-20",
  "review": "Редакция Hanzi"
 },
 {
  "id": "if",
  "level": "3",
  "cats": [
   "сложные"
  ],
  "title": "Условие и результат",
  "sign": "如果…就…",
  "form": [
   "如果",
   "Условие",
   "Кто",
   "就",
   "Итог"
  ],
  "examples": [
   {
    "text": "如果下雨，我就不去。",
    "ru": "Если пойдёт дождь, я не пойду.",
    "tokens": [
     {
      "z": "如果",
      "py": [
       "rú",
       "guǒ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "下雨",
      "py": [
       "xià",
       "yǔ"
      ],
      "gap": false,
      "comma": true
     },
     {
      "z": "我",
      "py": [
       "wǒ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "就",
      "py": [
       "jiù"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "不",
      "py": [
       "bù"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "去",
      "py": [
       "qù"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [
     "如果",
     "下雨，",
     "我",
     "就",
     "不去"
    ],
    "end": "。"
   },
   {
    "text": "如果你去，我就去。",
    "ru": "Если ты пойдёшь, я тоже пойду.",
    "tokens": [
     {
      "z": "如果",
      "py": [
       "rú",
       "guǒ"
      ],
      "gap": true,
      "comma": false
     },
     {
      "z": "你",
      "py": [
       "nǐ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "去",
      "py": [
       "qù"
      ],
      "gap": false,
      "comma": true
     },
     {
      "z": "我",
      "py": [
       "wǒ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "就",
      "py": [
       "jiù"
      ],
      "gap": true,
      "comma": false
     },
     {
      "z": "去",
      "py": [
       "qù"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   },
   {
    "text": "如果明天不下雨，我们就去学校。",
    "ru": "Если завтра не будет дождя, мы пойдём в школу.",
    "tokens": [
     {
      "z": "如果",
      "py": [
       "rú",
       "guǒ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "明天",
      "py": [
       "míng",
       "tiān"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "不",
      "py": [
       "bù"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "下雨",
      "py": [
       "xià",
       "yǔ"
      ],
      "gap": false,
      "comma": true
     },
     {
      "z": "我们",
      "py": [
       "wǒ",
       "men"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "就",
      "py": [
       "jiù"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "去",
      "py": [
       "qù"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "学校",
      "py": [
       "xué",
       "xiào"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   }
  ],
  "bad": "如果下雨，就我不去",
  "info": "Подлежащее второй части обычно предшествует 就. Вариант 就我 подчёркивает «только я», что меняет смысл.",
  "usage": "В разговоре условие можно обозначить без 如果, если связь понятна. В таком случае особенно важен контекст.",
  "related": [
   "cause",
   "although"
  ],
  "keys": [
   "如果",
   "就"
  ],
  "updated": "2026-12-20",
  "review": "Редакция Hanzi"
 },
 {
  "id": "parallel",
  "level": "3",
  "cats": [
   "сложные",
   "время"
  ],
  "title": "Два одновременных действия",
  "sign": "一边…一边…",
  "form": [
   "Кто",
   "一边",
   "Действие",
   "一边",
   "Действие"
  ],
  "examples": [
   {
    "text": "她一边喝茶一边看书。",
    "ru": "Она пьёт чай и одновременно читает.",
    "tokens": [
     {
      "z": "她",
      "py": [
       "tā"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "一边",
      "py": [
       "yī",
       "biān"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "喝",
      "py": [
       "hē"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "茶",
      "py": [
       "chá"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "一边",
      "py": [
       "yī",
       "biān"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "看",
      "py": [
       "kàn"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "书",
      "py": [
       "shū"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [
     "她",
     "一边",
     "喝茶",
     "一边",
     "看书"
    ],
    "end": "。"
   },
   {
    "text": "他一边吃饭一边看电视。",
    "ru": "Он ест и одновременно смотрит телевизор.",
    "tokens": [
     {
      "z": "他",
      "py": [
       "tā"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "一边",
      "py": [
       "yī",
       "biān"
      ],
      "gap": true,
      "comma": false
     },
     {
      "z": "吃饭",
      "py": [
       "chī",
       "fàn"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "一边",
      "py": [
       "yī",
       "biān"
      ],
      "gap": true,
      "comma": false
     },
     {
      "z": "看",
      "py": [
       "kàn"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "电视",
      "py": [
       "diàn",
       "shì"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   },
   {
    "text": "我一边走一边听音乐。",
    "ru": "Я иду и слушаю музыку.",
    "tokens": [
     {
      "z": "我",
      "py": [
       "wǒ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "一边",
      "py": [
       "yī",
       "biān"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "走",
      "py": [
       "zǒu"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "一边",
      "py": [
       "yī",
       "biān"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "听",
      "py": [
       "tīng"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "音乐",
      "py": [
       "yīn",
       "yuè"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   }
  ],
  "bad": "她一边喝茶所以看书",
  "info": "Поставьте 一边 перед каждым из двух одновременных действий одного участника.",
  "usage": "Подходят действия, которые можно выполнять параллельно. Для последовательных шагов лучше 先…再….",
  "related": [
   "ongoing",
   "time"
  ],
  "keys": [
   "一边"
  ],
  "updated": "2026-12-20",
  "review": "Редакция Hanzi"
 },
 {
  "id": "more",
  "level": "3",
  "cats": [
   "сложные",
   "сравнение"
  ],
  "title": "Зависимость двух изменений",
  "sign": "越…越…",
  "form": [
   "Кто",
   "越",
   "Действие",
   "越",
   "Признак"
  ],
  "examples": [
   {
    "text": "他越学越好。",
    "ru": "Чем больше он учится, тем лучше у него получается.",
    "tokens": [
     {
      "z": "他",
      "py": [
       "tā"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "越",
      "py": [
       "yuè"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "学",
      "py": [
       "xué"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "越",
      "py": [
       "yuè"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "好",
      "py": [
       "hǎo"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [
     "他",
     "越",
     "学",
     "越",
     "好"
    ],
    "end": "。"
   },
   {
    "text": "我越听越喜欢。",
    "ru": "Чем больше я слушаю, тем больше мне нравится.",
    "tokens": [
     {
      "z": "我",
      "py": [
       "wǒ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "越",
      "py": [
       "yuè"
      ],
      "gap": true,
      "comma": false
     },
     {
      "z": "听",
      "py": [
       "tīng"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "越",
      "py": [
       "yuè"
      ],
      "gap": true,
      "comma": false
     },
     {
      "z": "喜欢",
      "py": [
       "xǐ",
       "huan"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   },
   {
    "text": "天气越冷，我越想喝茶。",
    "ru": "Чем холоднее, тем сильнее мне хочется чаю.",
    "tokens": [
     {
      "z": "天气",
      "py": [
       "tiān",
       "qì"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "越",
      "py": [
       "yuè"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "冷",
      "py": [
       "lěng"
      ],
      "gap": false,
      "comma": true
     },
     {
      "z": "我",
      "py": [
       "wǒ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "越",
      "py": [
       "yuè"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "想",
      "py": [
       "xiǎng"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "喝",
      "py": [
       "hē"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "茶",
      "py": [
       "chá"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   }
  ],
  "bad": "他越学很好",
  "info": "Первое 越 вводит меняющееся условие. Второе 越 связывает с ним изменение результата.",
  "usage": "При разных участниках каждый может стоять перед своим 越. Модель 越来越 + признак выражает нарастание одного признака.",
  "related": [
   "bi",
   "hen"
  ],
  "keys": [
   "越"
  ],
  "updated": "2026-12-20",
  "review": "Редакция Hanzi"
 },
 {
  "id": "guo",
  "level": "2",
  "cats": [
   "частицы",
   "аспект"
  ],
  "title": "Опыт с 过",
  "sign": "过",
  "form": [
   "Кто",
   "Действие",
   "过",
   "Цель"
  ],
  "examples": [
   {
    "text": "我去过北京。",
    "ru": "Я бывал в Пекине.",
    "tokens": [
     {
      "z": "我",
      "py": [
       "wǒ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "去",
      "py": [
       "qù"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "过",
      "py": [
       "guo"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "北京",
      "py": [
       "běi",
       "jīng"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [
     "我",
     "去",
     "过",
     "北京"
    ],
    "end": "。"
   },
   {
    "text": "他吃过中国菜。",
    "ru": "Он пробовал китайскую кухню.",
    "tokens": [
     {
      "z": "他",
      "py": [
       "tā"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "吃",
      "py": [
       "chī"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "过",
      "py": [
       "guo"
      ],
      "gap": true,
      "comma": false
     },
     {
      "z": "中国",
      "py": [
       "zhōng",
       "guó"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "菜",
      "py": [
       "cài"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   },
   {
    "text": "我没看过这本书。",
    "ru": "Я никогда не читал эту книгу.",
    "tokens": [
     {
      "z": "我",
      "py": [
       "wǒ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "没",
      "py": [
       "méi"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "看",
      "py": [
       "kàn"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "过",
      "py": [
       "guo"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "这",
      "py": [
       "zhè"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "本",
      "py": [
       "běn"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "书",
      "py": [
       "shū"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   }
  ],
  "bad": "我过去北京",
  "info": "В значении опыта поставьте 过 после глагола. 过去 перед названием места не выражает нужного здесь опыта.",
  "usage": "Отрицание опыта строится как 没 + глагол + 过. В отличие от сообщения об отдельном событии, важен сам факт опыта.",
  "related": [
   "le",
   "mei"
  ],
  "keys": [
   "过"
  ],
  "updated": "2026-12-20",
  "review": "Редакция Hanzi"
 },
 {
  "id": "di",
  "level": "3",
  "cats": [
   "частицы",
   "структура"
  ],
  "title": "Образ действия с 地",
  "sign": "地",
  "form": [
   "Кто",
   "Образ",
   "地",
   "Действие"
  ],
  "examples": [
   {
    "text": "他认真地学习。",
    "ru": "Он прилежно учится.",
    "tokens": [
     {
      "z": "他",
      "py": [
       "tā"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "认真",
      "py": [
       "rèn",
       "zhēn"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "地",
      "py": [
       "de"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "学习",
      "py": [
       "xué",
       "xí"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [
     "他",
     "认真",
     "地",
     "学习"
    ],
    "end": "。"
   },
   {
    "text": "她高兴地笑了。",
    "ru": "Она радостно улыбнулась.",
    "tokens": [
     {
      "z": "她",
      "py": [
       "tā"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "高兴",
      "py": [
       "gāo",
       "xìng"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "地",
      "py": [
       "de"
      ],
      "gap": true,
      "comma": false
     },
     {
      "z": "笑",
      "py": [
       "xiào"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "了",
      "py": [
       "le"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   },
   {
    "text": "请慢慢地说。",
    "ru": "Пожалуйста, говорите медленно.",
    "tokens": [
     {
      "z": "请",
      "py": [
       "qǐng"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "慢慢",
      "py": [
       "màn",
       "màn"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "地",
      "py": [
       "de"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "说",
      "py": [
       "shuō"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   }
  ],
  "bad": "他认真得学习",
  "info": "В письменной норме между описанием способа и действием ставят 地. Оно читается нейтральным тоном de.",
  "usage": "В коротких сочетаниях 地 нередко опускают. Не путайте с 的 перед предметом и 得 после действия.",
  "related": [
   "deg",
   "attr"
  ],
  "keys": [
   "地"
  ],
  "updated": "2026-12-20",
  "review": "Редакция Hanzi"
 },
 {
  "id": "deg",
  "level": "2",
  "cats": [
   "частицы",
   "дополнения"
  ],
  "title": "Оценка действия с 得",
  "sign": "得",
  "form": [
   "Кто",
   "Действие",
   "得",
   "Оценка"
  ],
  "examples": [
   {
    "text": "他跑得很快。",
    "ru": "Он быстро бегает.",
    "tokens": [
     {
      "z": "他",
      "py": [
       "tā"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "跑",
      "py": [
       "pǎo"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "得",
      "py": [
       "de"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "很",
      "py": [
       "hěn"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "快",
      "py": [
       "kuài"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [
     "他",
     "跑",
     "得",
     "很快"
    ],
    "end": "。"
   },
   {
    "text": "她写得很好。",
    "ru": "Она хорошо пишет.",
    "tokens": [
     {
      "z": "她",
      "py": [
       "tā"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "写",
      "py": [
       "xiě"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "得",
      "py": [
       "de"
      ],
      "gap": true,
      "comma": false
     },
     {
      "z": "很",
      "py": [
       "hěn"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "好",
      "py": [
       "hǎo"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   },
   {
    "text": "他汉语说得很好。",
    "ru": "Он хорошо говорит по-китайски.",
    "tokens": [
     {
      "z": "他",
      "py": [
       "tā"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "汉语",
      "py": [
       "hàn",
       "yǔ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "说",
      "py": [
       "shuō"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "得",
      "py": [
       "de"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "很",
      "py": [
       "hěn"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "好",
      "py": [
       "hǎo"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   }
  ],
  "bad": "他跑地很快",
  "info": "Поставьте 得 после глагола и перед оценкой результата или качества действия.",
  "usage": "Если есть объект, его можно вынести перед глаголом или повторить глагол. Здесь 得 читается de, а в значении необходимости — děi.",
  "related": [
   "di",
   "attr"
  ],
  "keys": [
   "得"
  ],
  "updated": "2026-12-20",
  "review": "Редакция Hanzi"
 },
 {
  "id": "ba",
  "level": "3",
  "cats": [
   "специальные",
   "дополнения"
  ],
  "title": "Воздействие на объект с 把",
  "sign": "把",
  "form": [
   "Кто",
   "把",
   "Объект",
   "Действие",
   "Результат"
  ],
  "examples": [
   {
    "text": "我把书放在桌子上。",
    "ru": "Я положил книгу на стол.",
    "tokens": [
     {
      "z": "我",
      "py": [
       "wǒ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "把",
      "py": [
       "bǎ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "书",
      "py": [
       "shū"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "放",
      "py": [
       "fàng"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "在",
      "py": [
       "zài"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "桌子",
      "py": [
       "zhuō",
       "zi"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "上",
      "py": [
       "shàng"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [
     "我",
     "把",
     "书",
     "放",
     "在桌子上"
    ],
    "end": "。"
   },
   {
    "text": "请把门关上。",
    "ru": "Пожалуйста, закрой дверь.",
    "tokens": [
     {
      "z": "请",
      "py": [
       "qǐng"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "把",
      "py": [
       "bǎ"
      ],
      "gap": true,
      "comma": false
     },
     {
      "z": "门",
      "py": [
       "mén"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "关",
      "py": [
       "guān"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "上",
      "py": [
       "shàng"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   },
   {
    "text": "他把水喝完了。",
    "ru": "Он допил воду.",
    "tokens": [
     {
      "z": "他",
      "py": [
       "tā"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "把",
      "py": [
       "bǎ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "水",
      "py": [
       "shuǐ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "喝",
      "py": [
       "hē"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "完",
      "py": [
       "wán"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "了",
      "py": [
       "le"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   }
  ],
  "bad": "我把书放",
  "info": "Сначала назовите известный объект после 把. Уточните результат или место, куда положили предмет.",
  "usage": "Один глагол 放 здесь оставляет незавершённым сообщение о перемещении. Отрицание обычно ставят перед 把.",
  "related": [
   "bei",
   "order",
   "place"
  ],
  "keys": [
   "把",
   "书"
  ],
  "updated": "2026-12-20",
  "review": "Редакция Hanzi"
 },
 {
  "id": "bei",
  "level": "3",
  "cats": [
   "специальные"
  ],
  "title": "Пассивная конструкция с 被",
  "sign": "被",
  "form": [
   "Объект",
   "被",
   "[Кто]",
   "Действие",
   "Результат"
  ],
  "examples": [
   {
    "text": "门被他关上了。",
    "ru": "Дверь была закрыта им.",
    "tokens": [
     {
      "z": "门",
      "py": [
       "mén"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "被",
      "py": [
       "bèi"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "他",
      "py": [
       "tā"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "关",
      "py": [
       "guān"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "上",
      "py": [
       "shàng"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "了",
      "py": [
       "le"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [
     "门",
     "被",
     "他",
     "关",
     "上了"
    ],
    "end": "。"
   },
   {
    "text": "书被他拿走了。",
    "ru": "Книгу забрал он.",
    "tokens": [
     {
      "z": "书",
      "py": [
       "shū"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "被",
      "py": [
       "bèi"
      ],
      "gap": true,
      "comma": false
     },
     {
      "z": "他",
      "py": [
       "tā"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "拿",
      "py": [
       "ná"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "走",
      "py": [
       "zǒu"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "了",
      "py": [
       "le"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   },
   {
    "text": "杯子被打破了。",
    "ru": "Чашку разбили.",
    "tokens": [
     {
      "z": "杯子",
      "py": [
       "bēi",
       "zi"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "被",
      "py": [
       "bèi"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "打破",
      "py": [
       "dǎ",
       "pò"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "了",
      "py": [
       "le"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   }
  ],
  "bad": "他被门关上了",
  "info": "На первом месте стоит тот, кто испытывает воздействие. Исполнитель, если назван, следует за 被.",
  "usage": "При неизвестном исполнителе его можно опустить. Результат важен, а неприятный смысл возможен, но не обязателен.",
  "related": [
   "ba",
   "order"
  ],
  "keys": [
   "被"
  ],
  "updated": "2026-12-20",
  "review": "Редакция Hanzi"
 },
 {
  "id": "early",
  "level": "2",
  "cats": [
   "время",
   "наречия"
  ],
  "title": "Раньше ожидания с 就",
  "sign": "就",
  "form": [
   "Кто",
   "Время",
   "就",
   "Действие",
   "了"
  ],
  "examples": [
   {
    "text": "他七点就来了。",
    "ru": "Он пришёл уже в семь.",
    "tokens": [
     {
      "z": "他",
      "py": [
       "tā"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "七点",
      "py": [
       "qī",
       "diǎn"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "就",
      "py": [
       "jiù"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "来",
      "py": [
       "lái"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "了",
      "py": [
       "le"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [
     "他",
     "七点",
     "就",
     "来",
     "了"
    ],
    "end": "。"
   },
   {
    "text": "我六点就起床了。",
    "ru": "Я встал уже в шесть.",
    "tokens": [
     {
      "z": "我",
      "py": [
       "wǒ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "六",
      "py": [
       "liù"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "点",
      "py": [
       "diǎn"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "就",
      "py": [
       "jiù"
      ],
      "gap": true,
      "comma": false
     },
     {
      "z": "起床",
      "py": [
       "qǐ",
       "chuáng"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "了",
      "py": [
       "le"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   },
   {
    "text": "她五岁就会写字了。",
    "ru": "Она уже в пять лет умела писать иероглифы.",
    "tokens": [
     {
      "z": "她",
      "py": [
       "tā"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "五",
      "py": [
       "wǔ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "岁",
      "py": [
       "suì"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "就",
      "py": [
       "jiù"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "会",
      "py": [
       "huì"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "写",
      "py": [
       "xiě"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "字",
      "py": [
       "zì"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "了",
      "py": [
       "le"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   }
  ],
  "bad": "他七点才来",
  "info": "После времени 就 может показать, что событие произошло рано с точки зрения говорящего. 才 изменит оценку.",
  "usage": "Это одно из значений 就. При описании того, что уже случилось, в конце часто встречается 了.",
  "related": [
   "late",
   "if",
   "time"
  ],
  "keys": [
   "就"
  ],
  "updated": "2026-12-20",
  "review": "Редакция Hanzi"
 },
 {
  "id": "late",
  "level": "3",
  "cats": [
   "время",
   "наречия"
  ],
  "title": "Позже ожидания с 才",
  "sign": "才",
  "form": [
   "Кто",
   "Время",
   "才",
   "Действие"
  ],
  "examples": [
   {
    "text": "他十点才来。",
    "ru": "Он пришёл только в десять.",
    "tokens": [
     {
      "z": "他",
      "py": [
       "tā"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "十点",
      "py": [
       "shí",
       "diǎn"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "才",
      "py": [
       "cái"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "来",
      "py": [
       "lái"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [
     "他",
     "十点",
     "才",
     "来"
    ],
    "end": "。"
   },
   {
    "text": "我昨天才知道。",
    "ru": "Я узнал только вчера.",
    "tokens": [
     {
      "z": "我",
      "py": [
       "wǒ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "昨天",
      "py": [
       "zuó",
       "tiān"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "才",
      "py": [
       "cái"
      ],
      "gap": true,
      "comma": false
     },
     {
      "z": "知道",
      "py": [
       "zhī",
       "dao"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   },
   {
    "text": "她晚上才回家。",
    "ru": "Она возвращается домой только вечером.",
    "tokens": [
     {
      "z": "她",
      "py": [
       "tā"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "晚上",
      "py": [
       "wǎn",
       "shang"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "才",
      "py": [
       "cái"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "回",
      "py": [
       "huí"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "家",
      "py": [
       "jiā"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   }
  ],
  "bad": "他十点就来了",
  "info": "Поставьте 才 после времени, если хотите подчеркнуть задержку. 就 при таком контексте указывает на раннее событие.",
  "usage": "Оценка зависит от ожиданий говорящего. В другом контексте 才 может выделять необходимое условие.",
  "related": [
   "early",
   "time"
  ],
  "keys": [
   "才"
  ],
  "updated": "2026-12-20",
  "review": "Редакция Hanzi"
 },
 {
  "id": "again",
  "level": "3",
  "cats": [
   "время",
   "наречия"
  ],
  "title": "Повторное событие с 又",
  "sign": "又",
  "form": [
   "Кто",
   "又",
   "Действие",
   "了"
  ],
  "examples": [
   {
    "text": "他又来了。",
    "ru": "Он снова пришёл.",
    "tokens": [
     {
      "z": "他",
      "py": [
       "tā"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "又",
      "py": [
       "yòu"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "来",
      "py": [
       "lái"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "了",
      "py": [
       "le"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [
     "他",
     "又",
     "来",
     "了"
    ],
    "end": "。"
   },
   {
    "text": "今天又下雨了。",
    "ru": "Сегодня опять пошёл дождь.",
    "tokens": [
     {
      "z": "今天",
      "py": [
       "jīn",
       "tiān"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "又",
      "py": [
       "yòu"
      ],
      "gap": true,
      "comma": false
     },
     {
      "z": "下雨",
      "py": [
       "xià",
       "yǔ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "了",
      "py": [
       "le"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   },
   {
    "text": "她又买了一本书。",
    "ru": "Она купила ещё одну книгу.",
    "tokens": [
     {
      "z": "她",
      "py": [
       "tā"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "又",
      "py": [
       "yòu"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "买",
      "py": [
       "mǎi"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "了",
      "py": [
       "le"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "一",
      "py": [
       "yī"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "本",
      "py": [
       "běn"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "书",
      "py": [
       "shū"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   }
  ],
  "bad": "他再来了",
  "info": "Для сообщения об уже состоявшемся повторе обычно ставят 又 перед действием.",
  "usage": "又 также встречается с ожидаемыми событиями по расписанию. Для просьбы повторить действие типично 再.",
  "related": [
   "repeat",
   "le"
  ],
  "keys": [
   "又"
  ],
  "updated": "2026-12-20",
  "review": "Редакция Hanzi"
 },
 {
  "id": "repeat",
  "level": "2",
  "cats": [
   "время",
   "наречия"
  ],
  "title": "Просьба повторить с 再",
  "sign": "再",
  "form": [
   "Просьба",
   "再",
   "Действие",
   "Число",
   "Мера"
  ],
  "examples": [
   {
    "text": "请再说一遍。",
    "ru": "Повторите, пожалуйста, ещё раз.",
    "tokens": [
     {
      "z": "请",
      "py": [
       "qǐng"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "再",
      "py": [
       "zài"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "说",
      "py": [
       "shuō"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "一",
      "py": [
       "yī"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "遍",
      "py": [
       "biàn"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [
     "请",
     "再",
     "说",
     "一",
     "遍"
    ],
    "end": "。"
   },
   {
    "text": "明天再来。",
    "ru": "Приходите ещё раз завтра.",
    "tokens": [
     {
      "z": "明天",
      "py": [
       "míng",
       "tiān"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "再",
      "py": [
       "zài"
      ],
      "gap": true,
      "comma": false
     },
     {
      "z": "来",
      "py": [
       "lái"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   },
   {
    "text": "我想再看一次。",
    "ru": "Я хочу посмотреть ещё раз.",
    "tokens": [
     {
      "z": "我",
      "py": [
       "wǒ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "想",
      "py": [
       "xiǎng"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "再",
      "py": [
       "zài"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "看",
      "py": [
       "kàn"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "一",
      "py": [
       "yī"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "次",
      "py": [
       "cì"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   }
  ],
  "bad": "请又说一遍",
  "info": "Просьба касается действия, которое ещё предстоит. Поставьте 再 перед 说.",
  "usage": "遍 подчёркивает прохождение от начала до конца. В последовательности 先…再… второе действие может происходить впервые.",
  "related": [
   "again",
   "xiang"
  ],
  "keys": [
   "再"
  ],
  "updated": "2026-12-20",
  "review": "Редакция Hanzi"
 },
 {
  "id": "choice",
  "level": "3",
  "cats": [
   "вопросы",
   "сложные"
  ],
  "title": "Вопрос о выборе с 还是",
  "sign": "还是",
  "form": [
   "Кто",
   "Действие",
   "Вариант",
   "还是",
   "Вариант"
  ],
  "examples": [
   {
    "text": "你喝茶还是咖啡？",
    "ru": "Ты будешь чай или кофе?",
    "tokens": [
     {
      "z": "你",
      "py": [
       "nǐ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "喝",
      "py": [
       "hē"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "茶",
      "py": [
       "chá"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "还是",
      "py": [
       "hái",
       "shi"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "咖啡",
      "py": [
       "kā",
       "fēi"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [
     "你",
     "喝",
     "茶",
     "还是",
     "咖啡"
    ],
    "end": "？"
   },
   {
    "text": "你去还是不去？",
    "ru": "Ты идёшь или нет?",
    "tokens": [
     {
      "z": "你",
      "py": [
       "nǐ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "去",
      "py": [
       "qù"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "还是",
      "py": [
       "hái",
       "shi"
      ],
      "gap": true,
      "comma": false
     },
     {
      "z": "不",
      "py": [
       "bù"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "去",
      "py": [
       "qù"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "？"
   },
   {
    "text": "他是老师还是医生？",
    "ru": "Он учитель или врач?",
    "tokens": [
     {
      "z": "他",
      "py": [
       "tā"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "是",
      "py": [
       "shì"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "老师",
      "py": [
       "lǎo",
       "shī"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "还是",
      "py": [
       "hái",
       "shi"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "医生",
      "py": [
       "yī",
       "shēng"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "？"
   }
  ],
  "bad": "你喝茶或者咖啡吗",
  "info": "Для прямого вопроса с выбором соедините варианты с помощью 还是. Ответ должен указать вариант.",
  "usage": "Вопрос с 或者 и 吗 может спрашивать, подходит ли что-то из перечисленного вообще. В косвенном вопросе 还是 сохраняется.",
  "related": [
   "or",
   "ma"
  ],
  "keys": [
   "还是",
   "吗"
  ],
  "updated": "2026-12-20",
  "review": "Редакция Hanzi"
 },
 {
  "id": "or",
  "level": "3",
  "cats": [
   "сложные"
  ],
  "title": "Альтернативы в утверждении",
  "sign": "或者",
  "form": [
   "Кто",
   "可以",
   "Действие",
   "Вариант",
   "或者",
   "Вариант"
  ],
  "examples": [
   {
    "text": "你可以喝茶或者咖啡。",
    "ru": "Можно выпить чай или кофе.",
    "tokens": [
     {
      "z": "你",
      "py": [
       "nǐ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "可以",
      "py": [
       "kě",
       "yǐ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "喝",
      "py": [
       "hē"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "茶",
      "py": [
       "chá"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "或者",
      "py": [
       "huò",
       "zhě"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "咖啡",
      "py": [
       "kā",
       "fēi"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [
     "你",
     "可以",
     "喝",
     "茶",
     "或者",
     "咖啡"
    ],
    "end": "。"
   },
   {
    "text": "我想买书或者报纸。",
    "ru": "Я хочу купить книгу или газету.",
    "tokens": [
     {
      "z": "我",
      "py": [
       "wǒ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "想",
      "py": [
       "xiǎng"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "买",
      "py": [
       "mǎi"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "书",
      "py": [
       "shū"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "或者",
      "py": [
       "huò",
       "zhě"
      ],
      "gap": true,
      "comma": false
     },
     {
      "z": "报纸",
      "py": [
       "bào",
       "zhǐ"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   },
   {
    "text": "我们可以今天或者明天去。",
    "ru": "Мы можем пойти сегодня или завтра.",
    "tokens": [
     {
      "z": "我们",
      "py": [
       "wǒ",
       "men"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "可以",
      "py": [
       "kě",
       "yǐ"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "今天",
      "py": [
       "jīn",
       "tiān"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "或者",
      "py": [
       "huò",
       "zhě"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "明天",
      "py": [
       "míng",
       "tiān"
      ],
      "gap": false,
      "comma": false
     },
     {
      "z": "去",
      "py": [
       "qù"
      ],
      "gap": false,
      "comma": false
     }
    ],
    "groups": [],
    "end": "。"
   }
  ],
  "bad": "你可以喝茶还是咖啡",
  "info": "В предложении вариантов без запроса выбора используйте 或者. 还是 здесь звучало бы как вопрос.",
  "usage": "В прямом вопросе с выбором между вариантами обычно употребляют 还是. Это не запрещает 或者 во всех вопросах.",
  "related": [
   "choice",
   "keyi"
  ],
  "keys": [
   "或者"
  ],
  "updated": "2026-12-20",
  "review": "Редакция Hanzi"
 }
];
