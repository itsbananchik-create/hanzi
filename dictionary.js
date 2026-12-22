// Separate pinyin syllables with spaces. Tone 5 is neutral.
const dictionaryData = [
  {
    "id": "hz-4f60-597d",
    "hanzi": "你好",
    "pinyin": "nǐ hǎo",
    "tone": "3 + 3",
    "translation": "Привет",
    "additional": [
      "здравствуйте"
    ],
    "english": [
      "Hello",
      "Hi"
    ],
    "aliases": [
      "приветствие",
      "greetings",
      "добрый день",
      "здравствуй",
      "приветствую",
      "hey"
    ],
    "partOfSpeech": "выражение",
    "hsk": null,
    "component": false,
    "meanings": [
      "Привет; здравствуйте.",
      "Универсальное приветствие при встрече.",
      "В речи первый третий тон обычно меняется на второй: ní hǎo."
    ],
    "exampleHanzi": "你好！很高兴认识你。",
    "examplePinyin": "Nǐ hǎo! Hěn gāoxìng rènshi nǐ.",
    "exampleRu": "Привет! Очень приятно познакомиться."
  },
  {
    "id": "hz-4f60",
    "hanzi": "你",
    "pinyin": "nǐ",
    "tone": "3",
    "translation": "Ты",
    "additional": [
      "личное местоимение второго лица"
    ],
    "english": [
      "You"
    ],
    "aliases": [
      "тебя",
      "тебе"
    ],
    "partOfSpeech": "местоимение",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Ты; личное местоимение второго лица.",
      "Вежливая форма обращения: 您 (nín)."
    ],
    "exampleHanzi": "你叫什么名字？",
    "examplePinyin": "Nǐ jiào shénme míngzi?",
    "exampleRu": "Как тебя зовут?"
  },
  {
    "id": "hz-597d",
    "hanzi": "好",
    "pinyin": "hǎo",
    "tone": "3",
    "translation": "Хороший",
    "additional": [
      "добрый",
      "отличный",
      "Хорошо",
      "ладно",
      "согласен"
    ],
    "english": [
      "Good",
      "Well"
    ],
    "aliases": [
      "fine"
    ],
    "partOfSpeech": "прилагательное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Хороший; добрый; отличный.",
      "Хорошо; ладно; согласен."
    ],
    "exampleHanzi": "今天天气很好。",
    "examplePinyin": "Jīntiān tiānqì hěn hǎo.",
    "exampleRu": "Сегодня очень хорошая погода."
  },
  {
    "id": "hz-6211",
    "hanzi": "我",
    "pinyin": "wǒ",
    "tone": "3",
    "translation": "Я",
    "additional": [
      "личное местоимение первого лица",
      "Меня"
    ],
    "english": [
      "I",
      "Me"
    ],
    "aliases": [
      "мне",
      "myself"
    ],
    "partOfSpeech": "местоимение",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Я; личное местоимение первого лица.",
      "Меня; мне — в зависимости от позиции в предложении."
    ],
    "exampleHanzi": "我是学生。",
    "examplePinyin": "Wǒ shì xuésheng.",
    "exampleRu": "Я ученик."
  },
  {
    "id": "hz-4e2d-56fd",
    "hanzi": "中国",
    "pinyin": "Zhōng guó",
    "tone": "1 + 2",
    "translation": "Китай",
    "additional": [],
    "english": [
      "China"
    ],
    "aliases": [
      "кнр",
      "zhong guo"
    ],
    "partOfSpeech": "имя собственное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Китай — название страны.",
      "Буквально: Срединное государство."
    ],
    "exampleHanzi": "我去中国。",
    "examplePinyin": "Wǒ qù Zhōngguó.",
    "exampleRu": "Я еду в Китай."
  },
  {
    "id": "hz-4eba",
    "hanzi": "人",
    "pinyin": "rén",
    "tone": "2",
    "translation": "Человек",
    "additional": [
      "личность",
      "Люди"
    ],
    "english": [
      "Person",
      "People"
    ],
    "aliases": [
      "human"
    ],
    "partOfSpeech": "существительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Человек; личность.",
      "Люди; население (в собирательном значении)."
    ],
    "exampleHanzi": "他是中国人。",
    "examplePinyin": "Tā shì Zhōngguó rén.",
    "exampleRu": "Он китаец."
  },
  {
    "id": "hz-5927",
    "hanzi": "大",
    "pinyin": "dà",
    "tone": "4",
    "translation": "Большой",
    "additional": [
      "крупный",
      "Великий",
      "значительный"
    ],
    "english": [
      "Big",
      "Large"
    ],
    "aliases": [
      "great"
    ],
    "partOfSpeech": "прилагательное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Большой; крупный.",
      "Великий; значительный."
    ],
    "exampleHanzi": "这个城市很大。",
    "examplePinyin": "Zhège chéngshì hěn dà.",
    "exampleRu": "Этот город очень большой."
  },
  {
    "id": "hz-5c0f",
    "hanzi": "小",
    "pinyin": "xiǎo",
    "tone": "3",
    "translation": "Маленький",
    "additional": [
      "небольшой",
      "Младший",
      "молодой"
    ],
    "english": [
      "Small",
      "Little"
    ],
    "aliases": [],
    "partOfSpeech": "прилагательное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Маленький; небольшой.",
      "Младший; молодой."
    ],
    "exampleHanzi": "这只猫很小。",
    "examplePinyin": "Zhè zhī māo hěn xiǎo.",
    "exampleRu": "Эта кошка очень маленькая."
  },
  {
    "id": "hz-6c34",
    "hanzi": "水",
    "pinyin": "shuǐ",
    "tone": "3",
    "translation": "Вода",
    "additional": [
      "жидкость"
    ],
    "english": [
      "Water"
    ],
    "aliases": [
      "воды",
      "воду"
    ],
    "partOfSpeech": "существительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Вода; жидкость.",
      "Река или водоём (в составных словах)."
    ],
    "exampleHanzi": "我想喝水。",
    "examplePinyin": "Wǒ xiǎng hē shuǐ.",
    "exampleRu": "Я хочу пить воду."
  },
  {
    "id": "hz-706b",
    "hanzi": "火",
    "pinyin": "huǒ",
    "tone": "3",
    "translation": "Огонь",
    "additional": [
      "пламя",
      "Пожар",
      "горение"
    ],
    "english": [
      "Fire"
    ],
    "aliases": [
      "flame"
    ],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": false,
    "meanings": [
      "Огонь; пламя.",
      "Пожар; горение."
    ],
    "exampleHanzi": "火很热。",
    "examplePinyin": "Huǒ hěn rè.",
    "exampleRu": "Огонь очень горячий."
  },
  {
    "id": "hz-6728",
    "hanzi": "木",
    "pinyin": "mù",
    "tone": "4",
    "translation": "Дерево",
    "additional": [
      "Древесина"
    ],
    "english": [
      "Wood",
      "Tree"
    ],
    "aliases": [
      "деревянный"
    ],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": false,
    "meanings": [
      "Древесина; дерево как материал.",
      "Дерево; древесное растение (в составных словах)."
    ],
    "exampleHanzi": "这是一块木头。",
    "examplePinyin": "Zhè shì yí kuài mùtou.",
    "exampleRu": "Это кусок дерева."
  },
  {
    "id": "hz-5c71",
    "hanzi": "山",
    "pinyin": "shān",
    "tone": "1",
    "translation": "Гора",
    "additional": [
      "возвышенность",
      "Горный массив",
      "горы"
    ],
    "english": [
      "Mountain"
    ],
    "aliases": [
      "hill"
    ],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": false,
    "meanings": [
      "Гора; возвышенность.",
      "Горный массив; горы."
    ],
    "exampleHanzi": "那座山很高。",
    "examplePinyin": "Nà zuò shān hěn gāo.",
    "exampleRu": "Та гора очень высокая."
  },
  {
    "id": "hz-65e5",
    "hanzi": "日",
    "pinyin": "rì",
    "tone": "4",
    "translation": "Солнце",
    "additional": [
      "День",
      "дата"
    ],
    "english": [
      "Sun",
      "Day"
    ],
    "aliases": [
      "date"
    ],
    "partOfSpeech": "существительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Солнце как небесное тело.",
      "День; дата."
    ],
    "exampleHanzi": "今天是星期日。",
    "examplePinyin": "Jīntiān shì xīngqīrì.",
    "exampleRu": "Сегодня воскресенье."
  },
  {
    "id": "hz-6708",
    "hanzi": "月",
    "pinyin": "yuè",
    "tone": "4",
    "translation": "Луна",
    "additional": [
      "Месяц",
      "календарный месяц"
    ],
    "english": [
      "Moon",
      "Month"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Луна.",
      "Месяц; календарный месяц."
    ],
    "exampleHanzi": "今天是十月一日。",
    "examplePinyin": "Jīntiān shì shí yuè yī rì.",
    "exampleRu": "Сегодня первое октября."
  },
  {
    "id": "hz-5929",
    "hanzi": "天",
    "pinyin": "tiān",
    "tone": "1",
    "translation": "Небо",
    "additional": [
      "небеса",
      "День",
      "сутки"
    ],
    "english": [
      "Sky",
      "Day"
    ],
    "aliases": [
      "heaven"
    ],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": false,
    "meanings": [
      "Небо; небеса.",
      "День; сутки."
    ],
    "exampleHanzi": "天空很蓝。",
    "examplePinyin": "Tiānkōng hěn lán.",
    "exampleRu": "Небо очень синее."
  },
  {
    "id": "hz-4e66",
    "hanzi": "书",
    "pinyin": "shū",
    "tone": "1",
    "translation": "Книга",
    "additional": [
      "письменное произведение",
      "Письмо"
    ],
    "english": [
      "Book"
    ],
    "aliases": [
      "книги",
      "книжка",
      "books"
    ],
    "partOfSpeech": "существительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Книга; письменное произведение.",
      "Письмо; документ (в книжной речи)."
    ],
    "exampleHanzi": "我喜欢看书。",
    "examplePinyin": "Wǒ xǐhuan kàn shū.",
    "exampleRu": "Мне нравится читать книги."
  },
  {
    "id": "hz-5b66",
    "hanzi": "学",
    "pinyin": "xué",
    "tone": "2",
    "translation": "Учиться",
    "additional": [
      "изучать",
      "осваивать",
      "Знание"
    ],
    "english": [
      "Study",
      "Learn"
    ],
    "aliases": [
      "учить",
      "учеба",
      "учёба"
    ],
    "partOfSpeech": "глагол",
    "hsk": null,
    "component": false,
    "meanings": [
      "Учиться; изучать; осваивать.",
      "Знание; наука (в составных словах)."
    ],
    "exampleHanzi": "我学中文。",
    "examplePinyin": "Wǒ xué Zhōngwén.",
    "exampleRu": "Я изучаю китайский язык."
  },
  {
    "id": "hz-7231",
    "hanzi": "爱",
    "pinyin": "ài",
    "tone": "4",
    "translation": "Любовь",
    "additional": [
      "Любить",
      "испытывать привязанность",
      "глубокое чувство"
    ],
    "english": [
      "Love"
    ],
    "aliases": [
      "люблю",
      "affection"
    ],
    "partOfSpeech": "глагол",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Любить; испытывать привязанность.",
      "Любовь; глубокое чувство."
    ],
    "exampleHanzi": "我爱你。",
    "examplePinyin": "Wǒ ài nǐ.",
    "exampleRu": "Я люблю тебя."
  },
  {
    "id": "hz-516b",
    "hanzi": "八",
    "pinyin": "bā",
    "tone": "1",
    "translation": "Восемь",
    "additional": [],
    "english": [
      "eight"
    ],
    "aliases": [],
    "partOfSpeech": "числительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Восемь."
    ],
    "exampleHanzi": "我八点回家。",
    "examplePinyin": "Wǒ bā diǎn huí jiā.",
    "exampleRu": "Я возвращаюсь домой в восемь часов."
  },
  {
    "id": "hz-7238-7238",
    "hanzi": "爸爸",
    "pinyin": "bà ba",
    "tone": "4 + 5",
    "translation": "Папа",
    "additional": [
      "отец"
    ],
    "english": [
      "father",
      "dad"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Папа; отец."
    ],
    "exampleHanzi": "爸爸和妈妈都在工作。",
    "examplePinyin": "Bàba hé māma dōu zài gōngzuò.",
    "exampleRu": "Папа и мама работают."
  },
  {
    "id": "hz-676f-5b50",
    "hanzi": "杯子",
    "pinyin": "bēi zi",
    "tone": "1 + 5",
    "translation": "Чашка",
    "additional": [
      "стакан"
    ],
    "english": [
      "cup",
      "glass"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Чашка; стакан."
    ],
    "exampleHanzi": "杯子里有茶。",
    "examplePinyin": "Bēizi lǐ yǒu chá.",
    "exampleRu": "В чашке есть чай."
  },
  {
    "id": "hz-5317-4eac",
    "hanzi": "北京",
    "pinyin": "Běi jīng",
    "tone": "3 + 1",
    "translation": "Пекин",
    "additional": [],
    "english": [
      "Beijing"
    ],
    "aliases": [
      "Peking"
    ],
    "partOfSpeech": "имя собственное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Пекин."
    ],
    "exampleHanzi": "我们坐飞机去北京。",
    "examplePinyin": "Wǒmen zuò fēijī qù Běijīng.",
    "exampleRu": "Мы летим в Пекин на самолёте."
  },
  {
    "id": "hz-672c",
    "hanzi": "本",
    "pinyin": "běn",
    "tone": "3",
    "translation": "Счётное слово для книг",
    "additional": [],
    "english": [
      "measure word for books"
    ],
    "aliases": [],
    "partOfSpeech": "счётное слово",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Счётное слово для книг."
    ],
    "exampleHanzi": "我想送给朋友一本书。",
    "examplePinyin": "Wǒ xiǎng sòng gěi péngyou yì běn shū.",
    "exampleRu": "Я хочу подарить другу книгу."
  },
  {
    "id": "hz-4e0d-5ba2-6c14",
    "hanzi": "不客气",
    "pinyin": "bú kè qi",
    "tone": "2 + 4 + 5",
    "translation": "Не за что",
    "additional": [],
    "english": [
      "you're welcome"
    ],
    "aliases": [
      "bu4ke4qi5",
      "bù kè qi",
      "пожалуйста",
      "на здоровье"
    ],
    "partOfSpeech": "выражение",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Не за что."
    ],
    "exampleHanzi": "谢谢！不客气！",
    "examplePinyin": "Xièxie! Bú kèqi!",
    "exampleRu": "Спасибо! Не за что!"
  },
  {
    "id": "hz-4e0d",
    "hanzi": "不",
    "pinyin": "bù",
    "tone": "4",
    "translation": "Не",
    "additional": [],
    "english": [
      "not"
    ],
    "aliases": [],
    "partOfSpeech": "наречие",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Не."
    ],
    "exampleHanzi": "我不喝茶。",
    "examplePinyin": "Wǒ bù hē chá.",
    "exampleRu": "Я не пью чай."
  },
  {
    "id": "hz-83dc",
    "hanzi": "菜",
    "pinyin": "cài",
    "tone": "4",
    "translation": "Блюдо",
    "additional": [
      "овощи"
    ],
    "english": [
      "dish",
      "vegetables"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Блюдо; овощи."
    ],
    "exampleHanzi": "我喜欢吃米饭和菜。",
    "examplePinyin": "Wǒ xǐhuan chī mǐfàn hé cài.",
    "exampleRu": "Я люблю есть рис с овощами."
  },
  {
    "id": "hz-8336",
    "hanzi": "茶",
    "pinyin": "chá",
    "tone": "2",
    "translation": "Чай",
    "additional": [],
    "english": [
      "tea"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Чай."
    ],
    "exampleHanzi": "杯子里有茶。",
    "examplePinyin": "Bēizi lǐ yǒu chá.",
    "exampleRu": "В чашке есть чай."
  },
  {
    "id": "hz-5403",
    "hanzi": "吃",
    "pinyin": "chī",
    "tone": "1",
    "translation": "Есть",
    "additional": [
      "кушать"
    ],
    "english": [
      "eat"
    ],
    "aliases": [
      "поесть"
    ],
    "partOfSpeech": "глагол",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Есть; кушать."
    ],
    "exampleHanzi": "我喜欢吃米饭和菜。",
    "examplePinyin": "Wǒ xǐhuan chī mǐfàn hé cài.",
    "exampleRu": "Я люблю есть рис с овощами."
  },
  {
    "id": "hz-51fa-79df-8f66",
    "hanzi": "出租车",
    "pinyin": "chū zū chē",
    "tone": "1 + 1 + 1",
    "translation": "Такси",
    "additional": [],
    "english": [
      "taxi"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Такси."
    ],
    "exampleHanzi": "爸爸开出租车。",
    "examplePinyin": "Bàba kāi chūzūchē.",
    "exampleRu": "Папа водит такси."
  },
  {
    "id": "hz-6253-7535-8bdd",
    "hanzi": "打电话",
    "pinyin": "dǎ diàn huà",
    "tone": "3 + 4 + 4",
    "translation": "Звонить по телефону",
    "additional": [
      "звонить"
    ],
    "english": [
      "make a phone call",
      "call"
    ],
    "aliases": [],
    "partOfSpeech": "глагол",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Звонить по телефону; звонить."
    ],
    "exampleHanzi": "喂，你在给谁打电话？",
    "examplePinyin": "Wéi, nǐ zài gěi shéi dǎ diànhuà?",
    "exampleRu": "Алло, кому ты звонишь?"
  },
  {
    "id": "hz-7684",
    "hanzi": "的",
    "pinyin": "de",
    "tone": "5",
    "translation": "Частица принадлежности",
    "additional": [],
    "english": [
      "possessive particle"
    ],
    "aliases": [],
    "partOfSpeech": "частица",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Частица принадлежности."
    ],
    "exampleHanzi": "这是我的电脑。",
    "examplePinyin": "Zhè shì wǒ de diànnǎo.",
    "exampleRu": "Это мой компьютер."
  },
  {
    "id": "hz-70b9",
    "hanzi": "点",
    "pinyin": "diǎn",
    "tone": "3",
    "translation": "Час",
    "additional": [
      "часов"
    ],
    "english": [
      "o'clock"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Час; часов."
    ],
    "exampleHanzi": "我八点回家。",
    "examplePinyin": "Wǒ bā diǎn huí jiā.",
    "exampleRu": "Я возвращаюсь домой в восемь часов."
  },
  {
    "id": "hz-7535-8111",
    "hanzi": "电脑",
    "pinyin": "diàn nǎo",
    "tone": "4 + 3",
    "translation": "Компьютер",
    "additional": [],
    "english": [
      "computer"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Компьютер."
    ],
    "exampleHanzi": "这是我的电脑。",
    "examplePinyin": "Zhè shì wǒ de diànnǎo.",
    "exampleRu": "Это мой компьютер."
  },
  {
    "id": "hz-7535-89c6",
    "hanzi": "电视",
    "pinyin": "diàn shì",
    "tone": "4 + 4",
    "translation": "Телевизор",
    "additional": [
      "телевидение"
    ],
    "english": [
      "television",
      "TV"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Телевизор; телевидение."
    ],
    "exampleHanzi": "我们在家看电视。",
    "examplePinyin": "Wǒmen zài jiā kàn diànshì.",
    "exampleRu": "Мы дома смотрим телевизор."
  },
  {
    "id": "hz-7535-5f71",
    "hanzi": "电影",
    "pinyin": "diàn yǐng",
    "tone": "4 + 3",
    "translation": "Фильм",
    "additional": [
      "кино"
    ],
    "english": [
      "film",
      "movie"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Фильм; кино."
    ],
    "exampleHanzi": "我昨天看了一部电影。",
    "examplePinyin": "Wǒ zuótiān kàn le yí bù diànyǐng.",
    "exampleRu": "Вчера я посмотрел фильм."
  },
  {
    "id": "hz-4e1c-897f",
    "hanzi": "东西",
    "pinyin": "dōng xi",
    "tone": "1 + 5",
    "translation": "Вещь",
    "additional": [
      "предмет"
    ],
    "english": [
      "thing",
      "object"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Вещь; предмет."
    ],
    "exampleHanzi": "你想买什么东西？",
    "examplePinyin": "Nǐ xiǎng mǎi shénme dōngxi?",
    "exampleRu": "Что ты хочешь купить?"
  },
  {
    "id": "hz-90fd",
    "hanzi": "都",
    "pinyin": "dōu",
    "tone": "1",
    "translation": "Все",
    "additional": [
      "оба"
    ],
    "english": [
      "all",
      "both"
    ],
    "aliases": [],
    "partOfSpeech": "наречие",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Все; оба."
    ],
    "exampleHanzi": "爸爸和妈妈都在工作。",
    "examplePinyin": "Bàba hé māma dōu zài gōngzuò.",
    "exampleRu": "Папа и мама работают."
  },
  {
    "id": "hz-8bfb",
    "hanzi": "读",
    "pinyin": "dú",
    "tone": "2",
    "translation": "Читать",
    "additional": [],
    "english": [
      "read"
    ],
    "aliases": [],
    "partOfSpeech": "глагол",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Читать."
    ],
    "exampleHanzi": "她会读汉语。",
    "examplePinyin": "Tā huì dú Hànyǔ.",
    "exampleRu": "Она умеет читать по-китайски."
  },
  {
    "id": "hz-5bf9-4e0d-8d77",
    "hanzi": "对不起",
    "pinyin": "duì bu qǐ",
    "tone": "4 + 5 + 3",
    "translation": "Извини",
    "additional": [
      "извините"
    ],
    "english": [
      "sorry"
    ],
    "aliases": [],
    "partOfSpeech": "выражение",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Извини; извините."
    ],
    "exampleHanzi": "对不起！没关系。",
    "examplePinyin": "Duìbuqǐ! Méi guānxi.",
    "exampleRu": "Извините! Ничего страшного."
  },
  {
    "id": "hz-591a",
    "hanzi": "多",
    "pinyin": "duō",
    "tone": "1",
    "translation": "Много",
    "additional": [],
    "english": [
      "many",
      "much"
    ],
    "aliases": [],
    "partOfSpeech": "прилагательное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Много."
    ],
    "exampleHanzi": "这儿的学生很多。",
    "examplePinyin": "Zhèr de xuésheng hěn duō.",
    "exampleRu": "Здесь много учеников."
  },
  {
    "id": "hz-591a-5c11",
    "hanzi": "多少",
    "pinyin": "duō shao",
    "tone": "1 + 5",
    "translation": "Сколько",
    "additional": [],
    "english": [
      "how many",
      "how much"
    ],
    "aliases": [],
    "partOfSpeech": "местоимение",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Сколько."
    ],
    "exampleHanzi": "苹果多少钱？",
    "examplePinyin": "Píngguǒ duōshao qián?",
    "exampleRu": "Сколько стоят яблоки?"
  },
  {
    "id": "hz-513f-5b50",
    "hanzi": "儿子",
    "pinyin": "ér zi",
    "tone": "2 + 5",
    "translation": "Сын",
    "additional": [],
    "english": [
      "son"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Сын."
    ],
    "exampleHanzi": "他的儿子九岁。",
    "examplePinyin": "Tā de érzi jiǔ suì.",
    "exampleRu": "Его сыну девять лет."
  },
  {
    "id": "hz-4e8c",
    "hanzi": "二",
    "pinyin": "èr",
    "tone": "4",
    "translation": "Два",
    "additional": [],
    "english": [
      "two"
    ],
    "aliases": [],
    "partOfSpeech": "числительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Два."
    ],
    "exampleHanzi": "二零二六年。",
    "examplePinyin": "Èr líng èr liù nián.",
    "exampleRu": "Две тысячи двадцать шестой год."
  },
  {
    "id": "hz-996d-9986",
    "hanzi": "饭馆",
    "pinyin": "fàn guǎn",
    "tone": "4 + 3",
    "translation": "Ресторан",
    "additional": [],
    "english": [
      "restaurant"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Ресторан."
    ],
    "exampleHanzi": "我们中午去饭馆。",
    "examplePinyin": "Wǒmen zhōngwǔ qù fànguǎn.",
    "exampleRu": "В полдень мы пойдём в ресторан."
  },
  {
    "id": "hz-98de-673a",
    "hanzi": "飞机",
    "pinyin": "fēi jī",
    "tone": "1 + 1",
    "translation": "Самолёт",
    "additional": [],
    "english": [
      "airplane",
      "plane"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Самолёт."
    ],
    "exampleHanzi": "我们坐飞机去北京。",
    "examplePinyin": "Wǒmen zuò fēijī qù Běijīng.",
    "exampleRu": "Мы летим в Пекин на самолёте."
  },
  {
    "id": "hz-5206-949f",
    "hanzi": "分钟",
    "pinyin": "fēn zhōng",
    "tone": "1 + 1",
    "translation": "Минута",
    "additional": [],
    "english": [
      "minute"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Минута."
    ],
    "exampleHanzi": "请等五分钟。",
    "examplePinyin": "Qǐng děng wǔ fēnzhōng.",
    "exampleRu": "Подождите, пожалуйста, пять минут."
  },
  {
    "id": "hz-9ad8-5174",
    "hanzi": "高兴",
    "pinyin": "gāo xìng",
    "tone": "1 + 4",
    "translation": "Радостный",
    "additional": [
      "рад"
    ],
    "english": [
      "happy",
      "glad"
    ],
    "aliases": [],
    "partOfSpeech": "прилагательное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Радостный; рад."
    ],
    "exampleHanzi": "认识你很高兴。",
    "examplePinyin": "Rènshi nǐ hěn gāoxìng.",
    "exampleRu": "Очень приятно с тобой познакомиться."
  },
  {
    "id": "hz-4e2a",
    "hanzi": "个",
    "pinyin": "gè",
    "tone": "4",
    "translation": "Универсальное счётное слово",
    "additional": [],
    "english": [
      "general measure word"
    ],
    "aliases": [],
    "partOfSpeech": "счётное слово",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Универсальное счётное слово."
    ],
    "exampleHanzi": "三个同学来我家。",
    "examplePinyin": "Sān ge tóngxué lái wǒ jiā.",
    "exampleRu": "Ко мне домой приходят три одноклассника."
  },
  {
    "id": "hz-5de5-4f5c",
    "hanzi": "工作",
    "pinyin": "gōng zuò",
    "tone": "1 + 4",
    "translation": "Работать",
    "additional": [
      "работа"
    ],
    "english": [
      "work",
      "job"
    ],
    "aliases": [],
    "partOfSpeech": "глагол",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Работать; работа."
    ],
    "exampleHanzi": "爸爸和妈妈都在工作。",
    "examplePinyin": "Bàba hé māma dōu zài gōngzuò.",
    "exampleRu": "Папа и мама работают."
  },
  {
    "id": "hz-72d7",
    "hanzi": "狗",
    "pinyin": "gǒu",
    "tone": "3",
    "translation": "Собака",
    "additional": [],
    "english": [
      "dog"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Собака."
    ],
    "exampleHanzi": "我家有一只狗和一只猫。",
    "examplePinyin": "Wǒ jiā yǒu yì zhī gǒu hé yì zhī māo.",
    "exampleRu": "У нас дома есть собака и кошка."
  },
  {
    "id": "hz-6c49-8bed",
    "hanzi": "汉语",
    "pinyin": "Hàn yǔ",
    "tone": "4 + 3",
    "translation": "Китайский язык",
    "additional": [
      "китайский"
    ],
    "english": [
      "Chinese language",
      "Mandarin"
    ],
    "aliases": [
      "Chinese",
      "Mandarin Chinese"
    ],
    "partOfSpeech": "существительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Китайский язык; китайский."
    ],
    "exampleHanzi": "她会读汉语。",
    "examplePinyin": "Tā huì dú Hànyǔ.",
    "exampleRu": "Она умеет читать по-китайски."
  },
  {
    "id": "hz-559d",
    "hanzi": "喝",
    "pinyin": "hē",
    "tone": "1",
    "translation": "Пить",
    "additional": [],
    "english": [
      "drink"
    ],
    "aliases": [],
    "partOfSpeech": "глагол",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Пить."
    ],
    "exampleHanzi": "我不喝茶。",
    "examplePinyin": "Wǒ bù hē chá.",
    "exampleRu": "Я не пью чай."
  },
  {
    "id": "hz-548c",
    "hanzi": "和",
    "pinyin": "hé",
    "tone": "2",
    "translation": "И",
    "additional": [
      "вместе с"
    ],
    "english": [
      "and",
      "with"
    ],
    "aliases": [],
    "partOfSpeech": "союз",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "И; вместе с."
    ],
    "exampleHanzi": "爸爸和妈妈都在工作。",
    "examplePinyin": "Bàba hé māma dōu zài gōngzuò.",
    "exampleRu": "Папа и мама работают."
  },
  {
    "id": "hz-5f88",
    "hanzi": "很",
    "pinyin": "hěn",
    "tone": "3",
    "translation": "Очень",
    "additional": [],
    "english": [
      "very"
    ],
    "aliases": [],
    "partOfSpeech": "наречие",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Очень."
    ],
    "exampleHanzi": "认识你很高兴。",
    "examplePinyin": "Rènshi nǐ hěn gāoxìng.",
    "exampleRu": "Очень приятно с тобой познакомиться."
  },
  {
    "id": "hz-540e-9762",
    "hanzi": "后面",
    "pinyin": "hòu miàn",
    "tone": "4 + 4",
    "translation": "Позади",
    "additional": [
      "сзади"
    ],
    "english": [
      "behind"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Позади; сзади."
    ],
    "exampleHanzi": "火车站在学校后面。",
    "examplePinyin": "Huǒchēzhàn zài xuéxiào hòumian.",
    "exampleRu": "Вокзал находится за школой."
  },
  {
    "id": "hz-56de",
    "hanzi": "回",
    "pinyin": "huí",
    "tone": "2",
    "translation": "Возвращаться",
    "additional": [],
    "english": [
      "return"
    ],
    "aliases": [],
    "partOfSpeech": "глагол",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Возвращаться."
    ],
    "exampleHanzi": "我八点回家。",
    "examplePinyin": "Wǒ bā diǎn huí jiā.",
    "exampleRu": "Я возвращаюсь домой в восемь часов."
  },
  {
    "id": "hz-4f1a",
    "hanzi": "会",
    "pinyin": "huì",
    "tone": "4",
    "translation": "Уметь",
    "additional": [],
    "english": [
      "know how to",
      "can"
    ],
    "aliases": [],
    "partOfSpeech": "глагол",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Уметь."
    ],
    "exampleHanzi": "她会读汉语。",
    "examplePinyin": "Tā huì dú Hànyǔ.",
    "exampleRu": "Она умеет читать по-китайски."
  },
  {
    "id": "hz-706b-8f66-7ad9",
    "hanzi": "火车站",
    "pinyin": "huǒ chē zhàn",
    "tone": "3 + 1 + 4",
    "translation": "Вокзал",
    "additional": [
      "железнодорожный вокзал"
    ],
    "english": [
      "train station"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Вокзал; железнодорожный вокзал."
    ],
    "exampleHanzi": "火车站在学校后面。",
    "examplePinyin": "Huǒchēzhàn zài xuéxiào hòumian.",
    "exampleRu": "Вокзал находится за школой."
  },
  {
    "id": "hz-51e0",
    "hanzi": "几",
    "pinyin": "jǐ",
    "tone": "3",
    "translation": "Сколько",
    "additional": [
      "несколько"
    ],
    "english": [
      "how many",
      "a few"
    ],
    "aliases": [],
    "partOfSpeech": "местоимение",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Сколько; несколько."
    ],
    "exampleHanzi": "今天几号？",
    "examplePinyin": "Jīntiān jǐ hào?",
    "exampleRu": "Какое сегодня число?"
  },
  {
    "id": "hz-5bb6",
    "hanzi": "家",
    "pinyin": "jiā",
    "tone": "1",
    "translation": "Дом",
    "additional": [
      "семья"
    ],
    "english": [
      "home",
      "family"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Дом; семья."
    ],
    "exampleHanzi": "我八点回家。",
    "examplePinyin": "Wǒ bā diǎn huí jiā.",
    "exampleRu": "Я возвращаюсь домой в восемь часов."
  },
  {
    "id": "hz-53eb",
    "hanzi": "叫",
    "pinyin": "jiào",
    "tone": "4",
    "translation": "Звать",
    "additional": [
      "называться"
    ],
    "english": [
      "be called",
      "call"
    ],
    "aliases": [],
    "partOfSpeech": "глагол",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Звать; называться."
    ],
    "exampleHanzi": "你叫什么名字？",
    "examplePinyin": "Nǐ jiào shénme míngzi?",
    "exampleRu": "Как тебя зовут?"
  },
  {
    "id": "hz-4eca-5929",
    "hanzi": "今天",
    "pinyin": "jīn tiān",
    "tone": "1 + 1",
    "translation": "Сегодня",
    "additional": [],
    "english": [
      "today"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Сегодня."
    ],
    "exampleHanzi": "今天几号？",
    "examplePinyin": "Jīntiān jǐ hào?",
    "exampleRu": "Какое сегодня число?"
  },
  {
    "id": "hz-4e5d",
    "hanzi": "九",
    "pinyin": "jiǔ",
    "tone": "3",
    "translation": "Девять",
    "additional": [],
    "english": [
      "nine"
    ],
    "aliases": [],
    "partOfSpeech": "числительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Девять."
    ],
    "exampleHanzi": "他的儿子九岁。",
    "examplePinyin": "Tā de érzi jiǔ suì.",
    "exampleRu": "Его сыну девять лет."
  },
  {
    "id": "hz-5f00",
    "hanzi": "开",
    "pinyin": "kāi",
    "tone": "1",
    "translation": "Открывать",
    "additional": [
      "водить"
    ],
    "english": [
      "open",
      "drive"
    ],
    "aliases": [],
    "partOfSpeech": "глагол",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Открывать; водить."
    ],
    "exampleHanzi": "爸爸开出租车。",
    "examplePinyin": "Bàba kāi chūzūchē.",
    "exampleRu": "Папа водит такси."
  },
  {
    "id": "hz-770b",
    "hanzi": "看",
    "pinyin": "kàn",
    "tone": "4",
    "translation": "Смотреть",
    "additional": [
      "читать"
    ],
    "english": [
      "look",
      "watch",
      "read"
    ],
    "aliases": [
      "посмотреть"
    ],
    "partOfSpeech": "глагол",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Смотреть; читать."
    ],
    "exampleHanzi": "我们在家看电视。",
    "examplePinyin": "Wǒmen zài jiā kàn diànshì.",
    "exampleRu": "Мы дома смотрим телевизор."
  },
  {
    "id": "hz-770b-89c1",
    "hanzi": "看见",
    "pinyin": "kàn jiàn",
    "tone": "4 + 4",
    "translation": "Увидеть",
    "additional": [],
    "english": [
      "see"
    ],
    "aliases": [],
    "partOfSpeech": "глагол",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Увидеть."
    ],
    "exampleHanzi": "我看见一匹马。",
    "examplePinyin": "Wǒ kànjiàn yì pǐ mǎ.",
    "exampleRu": "Я вижу лошадь."
  },
  {
    "id": "hz-5757",
    "hanzi": "块",
    "pinyin": "kuài",
    "tone": "4",
    "translation": "Кусок",
    "additional": [
      "юань"
    ],
    "english": [
      "piece",
      "yuan"
    ],
    "aliases": [],
    "partOfSpeech": "счётное слово",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Кусок; юань."
    ],
    "exampleHanzi": "这本书十块钱。",
    "examplePinyin": "Zhè běn shū shí kuài qián.",
    "exampleRu": "Эта книга стоит десять юаней."
  },
  {
    "id": "hz-6765",
    "hanzi": "来",
    "pinyin": "lái",
    "tone": "2",
    "translation": "Приходить",
    "additional": [],
    "english": [
      "come"
    ],
    "aliases": [],
    "partOfSpeech": "глагол",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Приходить."
    ],
    "exampleHanzi": "三个同学来我家。",
    "examplePinyin": "Sān ge tóngxué lái wǒ jiā.",
    "exampleRu": "Ко мне домой приходят три одноклассника."
  },
  {
    "id": "hz-8001-5e08",
    "hanzi": "老师",
    "pinyin": "lǎo shī",
    "tone": "3 + 1",
    "translation": "Учитель",
    "additional": [
      "учительница"
    ],
    "english": [
      "teacher"
    ],
    "aliases": [
      "преподаватель",
      "педагог",
      "учителя"
    ],
    "partOfSpeech": "существительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Учитель; учительница."
    ],
    "exampleHanzi": "那位老师是谁？",
    "examplePinyin": "Nà wèi lǎoshī shì shéi?",
    "exampleRu": "Кто тот учитель?"
  },
  {
    "id": "hz-4e86",
    "hanzi": "了",
    "pinyin": "le",
    "tone": "5",
    "translation": "Частица завершения или изменения",
    "additional": [],
    "english": [
      "particle of completion or change"
    ],
    "aliases": [],
    "partOfSpeech": "частица",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Частица завершения или изменения."
    ],
    "exampleHanzi": "下雨了。",
    "examplePinyin": "Xià yǔ le.",
    "exampleRu": "Начался дождь."
  },
  {
    "id": "hz-51b7",
    "hanzi": "冷",
    "pinyin": "lěng",
    "tone": "3",
    "translation": "Холодный",
    "additional": [
      "холодно"
    ],
    "english": [
      "cold"
    ],
    "aliases": [],
    "partOfSpeech": "прилагательное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Холодный; холодно."
    ],
    "exampleHanzi": "今天天气太冷了。",
    "examplePinyin": "Jīntiān tiānqì tài lěng le.",
    "exampleRu": "Сегодня слишком холодно."
  },
  {
    "id": "hz-91cc",
    "hanzi": "里",
    "pinyin": "lǐ",
    "tone": "3",
    "translation": "Внутри",
    "additional": [
      "в"
    ],
    "english": [
      "inside",
      "in"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Внутри; в."
    ],
    "exampleHanzi": "杯子里有茶。",
    "examplePinyin": "Bēizi lǐ yǒu chá.",
    "exampleRu": "В чашке есть чай."
  },
  {
    "id": "hz-96f6",
    "hanzi": "零",
    "pinyin": "líng",
    "tone": "2",
    "translation": "Ноль",
    "additional": [],
    "english": [
      "zero"
    ],
    "aliases": [],
    "partOfSpeech": "числительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Ноль."
    ],
    "exampleHanzi": "二零二六年。",
    "examplePinyin": "Èr líng èr liù nián.",
    "exampleRu": "Две тысячи двадцать шестой год."
  },
  {
    "id": "hz-516d",
    "hanzi": "六",
    "pinyin": "liù",
    "tone": "4",
    "translation": "Шесть",
    "additional": [],
    "english": [
      "six"
    ],
    "aliases": [],
    "partOfSpeech": "числительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Шесть."
    ],
    "exampleHanzi": "我上午六点起床。",
    "examplePinyin": "Wǒ shàngwǔ liù diǎn qǐchuáng.",
    "exampleRu": "Я встаю в шесть утра."
  },
  {
    "id": "hz-5988-5988",
    "hanzi": "妈妈",
    "pinyin": "mā ma",
    "tone": "1 + 5",
    "translation": "Мама",
    "additional": [
      "мать"
    ],
    "english": [
      "mother",
      "mom"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Мама; мать."
    ],
    "exampleHanzi": "爸爸和妈妈都在工作。",
    "examplePinyin": "Bàba hé māma dōu zài gōngzuò.",
    "exampleRu": "Папа и мама работают."
  },
  {
    "id": "hz-5417",
    "hanzi": "吗",
    "pinyin": "ma",
    "tone": "5",
    "translation": "Вопросительная частица",
    "additional": [],
    "english": [
      "question particle"
    ],
    "aliases": [],
    "partOfSpeech": "частица",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Вопросительная частица."
    ],
    "exampleHanzi": "你能来吗？",
    "examplePinyin": "Nǐ néng lái ma?",
    "exampleRu": "Ты сможешь прийти?"
  },
  {
    "id": "hz-4e70",
    "hanzi": "买",
    "pinyin": "mǎi",
    "tone": "3",
    "translation": "Покупать",
    "additional": [
      "купить"
    ],
    "english": [
      "buy"
    ],
    "aliases": [],
    "partOfSpeech": "глагол",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Покупать; купить."
    ],
    "exampleHanzi": "你想买什么东西？",
    "examplePinyin": "Nǐ xiǎng mǎi shénme dōngxi?",
    "exampleRu": "Что ты хочешь купить?"
  },
  {
    "id": "hz-732b",
    "hanzi": "猫",
    "pinyin": "māo",
    "tone": "1",
    "translation": "Кошка",
    "additional": [
      "кот"
    ],
    "english": [
      "cat"
    ],
    "aliases": [
      "котёнок",
      "kitty"
    ],
    "partOfSpeech": "существительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Кошка; кот."
    ],
    "exampleHanzi": "我家有一只狗和一只猫。",
    "examplePinyin": "Wǒ jiā yǒu yì zhī gǒu hé yì zhī māo.",
    "exampleRu": "У нас дома есть собака и кошка."
  },
  {
    "id": "hz-6ca1",
    "hanzi": "没",
    "pinyin": "méi",
    "tone": "2",
    "translation": "Не",
    "additional": [
      "нет"
    ],
    "english": [
      "not",
      "have not"
    ],
    "aliases": [],
    "partOfSpeech": "наречие",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Не; нет."
    ],
    "exampleHanzi": "他昨天没来。",
    "examplePinyin": "Tā zuótiān méi lái.",
    "exampleRu": "Вчера он не пришёл."
  },
  {
    "id": "hz-6ca1-5173-7cfb",
    "hanzi": "没关系",
    "pinyin": "méi guān xi",
    "tone": "2 + 1 + 5",
    "translation": "Ничего страшного",
    "additional": [],
    "english": [
      "no problem",
      "it's okay"
    ],
    "aliases": [],
    "partOfSpeech": "выражение",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Ничего страшного."
    ],
    "exampleHanzi": "对不起！没关系。",
    "examplePinyin": "Duìbuqǐ! Méi guānxi.",
    "exampleRu": "Извините! Ничего страшного."
  },
  {
    "id": "hz-7c73-996d",
    "hanzi": "米饭",
    "pinyin": "mǐ fàn",
    "tone": "3 + 4",
    "translation": "Варёный рис",
    "additional": [
      "рис"
    ],
    "english": [
      "cooked rice",
      "rice"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Варёный рис; рис."
    ],
    "exampleHanzi": "我喜欢吃米饭和菜。",
    "examplePinyin": "Wǒ xǐhuan chī mǐfàn hé cài.",
    "exampleRu": "Я люблю есть рис с овощами."
  },
  {
    "id": "hz-660e-5929",
    "hanzi": "明天",
    "pinyin": "míng tiān",
    "tone": "2 + 1",
    "translation": "Завтра",
    "additional": [],
    "english": [
      "tomorrow"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Завтра."
    ],
    "exampleHanzi": "我们明天下午见。",
    "examplePinyin": "Wǒmen míngtiān xiàwǔ jiàn.",
    "exampleRu": "Увидимся завтра после обеда."
  },
  {
    "id": "hz-540d-5b57",
    "hanzi": "名字",
    "pinyin": "míng zi",
    "tone": "2 + 5",
    "translation": "Имя",
    "additional": [],
    "english": [
      "name"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Имя."
    ],
    "exampleHanzi": "你叫什么名字？",
    "examplePinyin": "Nǐ jiào shénme míngzi?",
    "exampleRu": "Как тебя зовут?"
  },
  {
    "id": "hz-54ea",
    "hanzi": "哪",
    "pinyin": "nǎ",
    "tone": "3",
    "translation": "Какой",
    "additional": [
      "который"
    ],
    "english": [
      "which"
    ],
    "aliases": [],
    "partOfSpeech": "местоимение",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Какой; который."
    ],
    "exampleHanzi": "你喜欢哪本书？",
    "examplePinyin": "Nǐ xǐhuan nǎ běn shū?",
    "exampleRu": "Какая книга тебе нравится?"
  },
  {
    "id": "hz-90a3",
    "hanzi": "那",
    "pinyin": "nà",
    "tone": "4",
    "translation": "Тот",
    "additional": [
      "та",
      "то"
    ],
    "english": [
      "that"
    ],
    "aliases": [],
    "partOfSpeech": "местоимение",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Тот; та; то."
    ],
    "exampleHanzi": "那位老师是谁？",
    "examplePinyin": "Nà wèi lǎoshī shì shéi?",
    "exampleRu": "Кто тот учитель?"
  },
  {
    "id": "hz-5462",
    "hanzi": "呢",
    "pinyin": "ne",
    "tone": "5",
    "translation": "Частица встречного вопроса",
    "additional": [],
    "english": [
      "question particle",
      "how about"
    ],
    "aliases": [],
    "partOfSpeech": "частица",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Частица встречного вопроса."
    ],
    "exampleHanzi": "我喝水，你呢？",
    "examplePinyin": "Wǒ hē shuǐ, nǐ ne?",
    "exampleRu": "Я пью воду, а ты?"
  },
  {
    "id": "hz-80fd",
    "hanzi": "能",
    "pinyin": "néng",
    "tone": "2",
    "translation": "Мочь",
    "additional": [],
    "english": [
      "can",
      "be able to"
    ],
    "aliases": [],
    "partOfSpeech": "глагол",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Мочь."
    ],
    "exampleHanzi": "你能来吗？",
    "examplePinyin": "Nǐ néng lái ma?",
    "exampleRu": "Ты сможешь прийти?"
  },
  {
    "id": "hz-5e74",
    "hanzi": "年",
    "pinyin": "nián",
    "tone": "2",
    "translation": "Год",
    "additional": [],
    "english": [
      "year"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Год."
    ],
    "exampleHanzi": "二零二六年。",
    "examplePinyin": "Èr líng èr liù nián.",
    "exampleRu": "Две тысячи двадцать шестой год."
  },
  {
    "id": "hz-5973-513f",
    "hanzi": "女儿",
    "pinyin": "nǚ ér",
    "tone": "3 + 2",
    "translation": "Дочь",
    "additional": [],
    "english": [
      "daughter"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Дочь."
    ],
    "exampleHanzi": "她的女儿是医生。",
    "examplePinyin": "Tā de nǚ'ér shì yīshēng.",
    "exampleRu": "Её дочь — врач."
  },
  {
    "id": "hz-670b-53cb",
    "hanzi": "朋友",
    "pinyin": "péng you",
    "tone": "2 + 5",
    "translation": "Друг",
    "additional": [
      "подруга"
    ],
    "english": [
      "friend"
    ],
    "aliases": [
      "друзья",
      "friends"
    ],
    "partOfSpeech": "существительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Друг; подруга."
    ],
    "exampleHanzi": "我想送给朋友一本书。",
    "examplePinyin": "Wǒ xiǎng sòng gěi péngyou yì běn shū.",
    "exampleRu": "Я хочу подарить другу книгу."
  },
  {
    "id": "hz-6f02-4eae",
    "hanzi": "漂亮",
    "pinyin": "piào liang",
    "tone": "4 + 5",
    "translation": "Красивый",
    "additional": [
      "красивая"
    ],
    "english": [
      "beautiful",
      "pretty"
    ],
    "aliases": [],
    "partOfSpeech": "прилагательное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Красивый; красивая."
    ],
    "exampleHanzi": "这件衣服很漂亮。",
    "examplePinyin": "Zhè jiàn yīfu hěn piàoliang.",
    "exampleRu": "Эта одежда очень красивая."
  },
  {
    "id": "hz-82f9-679c",
    "hanzi": "苹果",
    "pinyin": "píng guǒ",
    "tone": "2 + 3",
    "translation": "Яблоко",
    "additional": [],
    "english": [
      "apple"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Яблоко."
    ],
    "exampleHanzi": "苹果多少钱？",
    "examplePinyin": "Píngguǒ duōshao qián?",
    "exampleRu": "Сколько стоят яблоки?"
  },
  {
    "id": "hz-4e03",
    "hanzi": "七",
    "pinyin": "qī",
    "tone": "1",
    "translation": "Семь",
    "additional": [],
    "english": [
      "seven"
    ],
    "aliases": [],
    "partOfSpeech": "числительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Семь."
    ],
    "exampleHanzi": "一个星期有七天。",
    "examplePinyin": "Yí ge xīngqī yǒu qī tiān.",
    "exampleRu": "В неделе семь дней."
  },
  {
    "id": "hz-94b1",
    "hanzi": "钱",
    "pinyin": "qián",
    "tone": "2",
    "translation": "Деньги",
    "additional": [],
    "english": [
      "money"
    ],
    "aliases": [
      "денег"
    ],
    "partOfSpeech": "существительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Деньги."
    ],
    "exampleHanzi": "苹果多少钱？",
    "examplePinyin": "Píngguǒ duōshao qián?",
    "exampleRu": "Сколько стоят яблоки?"
  },
  {
    "id": "hz-524d-9762",
    "hanzi": "前面",
    "pinyin": "qián miàn",
    "tone": "2 + 4",
    "translation": "Впереди",
    "additional": [
      "перед"
    ],
    "english": [
      "in front",
      "ahead"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Впереди; перед."
    ],
    "exampleHanzi": "前面有一家商店。",
    "examplePinyin": "Qiánmian yǒu yì jiā shāngdiàn.",
    "exampleRu": "Впереди магазин."
  },
  {
    "id": "hz-8bf7",
    "hanzi": "请",
    "pinyin": "qǐng",
    "tone": "3",
    "translation": "Пожалуйста",
    "additional": [
      "приглашать"
    ],
    "english": [
      "please",
      "invite"
    ],
    "aliases": [],
    "partOfSpeech": "глагол",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Пожалуйста; приглашать."
    ],
    "exampleHanzi": "请等五分钟。",
    "examplePinyin": "Qǐng děng wǔ fēnzhōng.",
    "exampleRu": "Подождите, пожалуйста, пять минут."
  },
  {
    "id": "hz-53bb",
    "hanzi": "去",
    "pinyin": "qù",
    "tone": "4",
    "translation": "Идти",
    "additional": [
      "ехать"
    ],
    "english": [
      "go"
    ],
    "aliases": [],
    "partOfSpeech": "глагол",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Идти; ехать."
    ],
    "exampleHanzi": "我们坐飞机去北京。",
    "examplePinyin": "Wǒmen zuò fēijī qù Běijīng.",
    "exampleRu": "Мы летим в Пекин на самолёте."
  },
  {
    "id": "hz-70ed",
    "hanzi": "热",
    "pinyin": "rè",
    "tone": "4",
    "translation": "Жарко",
    "additional": [
      "горячий"
    ],
    "english": [
      "hot"
    ],
    "aliases": [],
    "partOfSpeech": "прилагательное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Жарко; горячий."
    ],
    "exampleHanzi": "水很热。",
    "examplePinyin": "Shuǐ hěn rè.",
    "exampleRu": "Вода горячая."
  },
  {
    "id": "hz-8ba4-8bc6",
    "hanzi": "认识",
    "pinyin": "rèn shi",
    "tone": "4 + 5",
    "translation": "Знать",
    "additional": [
      "быть знакомым"
    ],
    "english": [
      "know",
      "be acquainted"
    ],
    "aliases": [],
    "partOfSpeech": "глагол",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Знать; быть знакомым."
    ],
    "exampleHanzi": "认识你很高兴。",
    "examplePinyin": "Rènshi nǐ hěn gāoxìng.",
    "exampleRu": "Очень приятно с тобой познакомиться."
  },
  {
    "id": "hz-4e09",
    "hanzi": "三",
    "pinyin": "sān",
    "tone": "1",
    "translation": "Три",
    "additional": [],
    "english": [
      "three"
    ],
    "aliases": [],
    "partOfSpeech": "числительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Три."
    ],
    "exampleHanzi": "三个同学来我家。",
    "examplePinyin": "Sān ge tóngxué lái wǒ jiā.",
    "exampleRu": "Ко мне домой приходят три одноклассника."
  },
  {
    "id": "hz-5546-5e97",
    "hanzi": "商店",
    "pinyin": "shāng diàn",
    "tone": "1 + 4",
    "translation": "Магазин",
    "additional": [],
    "english": [
      "shop",
      "store"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Магазин."
    ],
    "exampleHanzi": "前面有一家商店。",
    "examplePinyin": "Qiánmian yǒu yì jiā shāngdiàn.",
    "exampleRu": "Впереди магазин."
  },
  {
    "id": "hz-4e0a",
    "hanzi": "上",
    "pinyin": "shàng",
    "tone": "4",
    "translation": "На",
    "additional": [
      "сверху"
    ],
    "english": [
      "on",
      "above"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "На; сверху."
    ],
    "exampleHanzi": "桌子上有水果。",
    "examplePinyin": "Zhuōzi shàng yǒu shuǐguǒ.",
    "exampleRu": "На столе лежат фрукты."
  },
  {
    "id": "hz-4e0a-5348",
    "hanzi": "上午",
    "pinyin": "shàng wǔ",
    "tone": "4 + 3",
    "translation": "Первая половина дня",
    "additional": [
      "утро"
    ],
    "english": [
      "morning"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Первая половина дня; утро."
    ],
    "exampleHanzi": "我上午六点起床。",
    "examplePinyin": "Wǒ shàngwǔ liù diǎn qǐchuáng.",
    "exampleRu": "Я встаю в шесть утра."
  },
  {
    "id": "hz-5c11",
    "hanzi": "少",
    "pinyin": "shǎo",
    "tone": "3",
    "translation": "Мало",
    "additional": [],
    "english": [
      "few",
      "little"
    ],
    "aliases": [],
    "partOfSpeech": "прилагательное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Мало."
    ],
    "exampleHanzi": "今天人很少。",
    "examplePinyin": "Jīntiān rén hěn shǎo.",
    "exampleRu": "Сегодня мало людей."
  },
  {
    "id": "hz-8c01",
    "hanzi": "谁",
    "pinyin": "shéi",
    "tone": "2",
    "translation": "Кто",
    "additional": [],
    "english": [
      "who"
    ],
    "aliases": [
      "shui",
      "shuí",
      "shui2"
    ],
    "partOfSpeech": "местоимение",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Кто."
    ],
    "exampleHanzi": "那位老师是谁？",
    "examplePinyin": "Nà wèi lǎoshī shì shéi?",
    "exampleRu": "Кто тот учитель?"
  },
  {
    "id": "hz-4ec0-4e48",
    "hanzi": "什么",
    "pinyin": "shén me",
    "tone": "2 + 5",
    "translation": "Что",
    "additional": [
      "какой"
    ],
    "english": [
      "what"
    ],
    "aliases": [],
    "partOfSpeech": "местоимение",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Что; какой."
    ],
    "exampleHanzi": "你想买什么东西？",
    "examplePinyin": "Nǐ xiǎng mǎi shénme dōngxi?",
    "exampleRu": "Что ты хочешь купить?"
  },
  {
    "id": "hz-5341",
    "hanzi": "十",
    "pinyin": "shí",
    "tone": "2",
    "translation": "Десять",
    "additional": [],
    "english": [
      "ten"
    ],
    "aliases": [],
    "partOfSpeech": "числительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Десять."
    ],
    "exampleHanzi": "这本书十块钱。",
    "examplePinyin": "Zhè běn shū shí kuài qián.",
    "exampleRu": "Эта книга стоит десять юаней."
  },
  {
    "id": "hz-65f6-5019",
    "hanzi": "时候",
    "pinyin": "shí hou",
    "tone": "2 + 5",
    "translation": "Время",
    "additional": [
      "момент"
    ],
    "english": [
      "time",
      "moment"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Время; момент."
    ],
    "exampleHanzi": "你什么时候睡觉？",
    "examplePinyin": "Nǐ shénme shíhou shuìjiào?",
    "exampleRu": "Когда ты ложишься спать?"
  },
  {
    "id": "hz-662f",
    "hanzi": "是",
    "pinyin": "shì",
    "tone": "4",
    "translation": "Быть",
    "additional": [
      "являться"
    ],
    "english": [
      "be",
      "is"
    ],
    "aliases": [],
    "partOfSpeech": "глагол",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Быть; являться."
    ],
    "exampleHanzi": "这是我的电脑。",
    "examplePinyin": "Zhè shì wǒ de diànnǎo.",
    "exampleRu": "Это мой компьютер."
  },
  {
    "id": "hz-6c34-679c",
    "hanzi": "水果",
    "pinyin": "shuǐ guǒ",
    "tone": "3 + 3",
    "translation": "Фрукты",
    "additional": [],
    "english": [
      "fruit"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Фрукты."
    ],
    "exampleHanzi": "桌子上有水果。",
    "examplePinyin": "Zhuōzi shàng yǒu shuǐguǒ.",
    "exampleRu": "На столе лежат фрукты."
  },
  {
    "id": "hz-7761-89c9",
    "hanzi": "睡觉",
    "pinyin": "shuì jiào",
    "tone": "4 + 4",
    "translation": "Спать",
    "additional": [],
    "english": [
      "sleep"
    ],
    "aliases": [],
    "partOfSpeech": "глагол",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Спать."
    ],
    "exampleHanzi": "你什么时候睡觉？",
    "examplePinyin": "Nǐ shénme shíhou shuìjiào?",
    "exampleRu": "Когда ты ложишься спать?"
  },
  {
    "id": "hz-8bf4-8bdd",
    "hanzi": "说话",
    "pinyin": "shuō huà",
    "tone": "1 + 4",
    "translation": "Говорить",
    "additional": [
      "разговаривать"
    ],
    "english": [
      "speak",
      "talk"
    ],
    "aliases": [],
    "partOfSpeech": "глагол",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Говорить; разговаривать."
    ],
    "exampleHanzi": "我听他说话。",
    "examplePinyin": "Wǒ tīng tā shuōhuà.",
    "exampleRu": "Я слушаю, как он говорит."
  },
  {
    "id": "hz-56db",
    "hanzi": "四",
    "pinyin": "sì",
    "tone": "4",
    "translation": "Четыре",
    "additional": [],
    "english": [
      "four"
    ],
    "aliases": [],
    "partOfSpeech": "числительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Четыре."
    ],
    "exampleHanzi": "这里有四把椅子。",
    "examplePinyin": "Zhèlǐ yǒu sì bǎ yǐzi.",
    "exampleRu": "Здесь четыре стула."
  },
  {
    "id": "hz-5c81",
    "hanzi": "岁",
    "pinyin": "suì",
    "tone": "4",
    "translation": "Лет",
    "additional": [
      "возраст в годах"
    ],
    "english": [
      "years old"
    ],
    "aliases": [],
    "partOfSpeech": "счётное слово",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Лет; возраст в годах."
    ],
    "exampleHanzi": "他的儿子九岁。",
    "examplePinyin": "Tā de érzi jiǔ suì.",
    "exampleRu": "Его сыну девять лет."
  },
  {
    "id": "hz-4ed6",
    "hanzi": "他",
    "pinyin": "tā",
    "tone": "1",
    "translation": "Он",
    "additional": [],
    "english": [
      "he"
    ],
    "aliases": [],
    "partOfSpeech": "местоимение",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Он."
    ],
    "exampleHanzi": "我听他说话。",
    "examplePinyin": "Wǒ tīng tā shuōhuà.",
    "exampleRu": "Я слушаю, как он говорит."
  },
  {
    "id": "hz-5979",
    "hanzi": "她",
    "pinyin": "tā",
    "tone": "1",
    "translation": "Она",
    "additional": [],
    "english": [
      "she"
    ],
    "aliases": [],
    "partOfSpeech": "местоимение",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Она."
    ],
    "exampleHanzi": "她的女儿是医生。",
    "examplePinyin": "Tā de nǚ'ér shì yīshēng.",
    "exampleRu": "Её дочь — врач."
  },
  {
    "id": "hz-592a",
    "hanzi": "太",
    "pinyin": "tài",
    "tone": "4",
    "translation": "Слишком",
    "additional": [],
    "english": [
      "too"
    ],
    "aliases": [],
    "partOfSpeech": "наречие",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Слишком."
    ],
    "exampleHanzi": "今天天气太冷了。",
    "examplePinyin": "Jīntiān tiānqì tài lěng le.",
    "exampleRu": "Сегодня слишком холодно."
  },
  {
    "id": "hz-5929-6c14",
    "hanzi": "天气",
    "pinyin": "tiān qì",
    "tone": "1 + 4",
    "translation": "Погода",
    "additional": [],
    "english": [
      "weather"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Погода."
    ],
    "exampleHanzi": "今天天气太冷了。",
    "examplePinyin": "Jīntiān tiānqì tài lěng le.",
    "exampleRu": "Сегодня слишком холодно."
  },
  {
    "id": "hz-542c",
    "hanzi": "听",
    "pinyin": "tīng",
    "tone": "1",
    "translation": "Слушать",
    "additional": [],
    "english": [
      "listen"
    ],
    "aliases": [],
    "partOfSpeech": "глагол",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Слушать."
    ],
    "exampleHanzi": "我听他说话。",
    "examplePinyin": "Wǒ tīng tā shuōhuà.",
    "exampleRu": "Я слушаю, как он говорит."
  },
  {
    "id": "hz-540c-5b66",
    "hanzi": "同学",
    "pinyin": "tóng xué",
    "tone": "2 + 2",
    "translation": "Одноклассник",
    "additional": [
      "одноклассница"
    ],
    "english": [
      "classmate"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Одноклассник; одноклассница."
    ],
    "exampleHanzi": "三个同学来我家。",
    "examplePinyin": "Sān ge tóngxué lái wǒ jiā.",
    "exampleRu": "Ко мне домой приходят три одноклассника."
  },
  {
    "id": "hz-5582",
    "hanzi": "喂",
    "pinyin": "wéi",
    "tone": "2",
    "translation": "Алло",
    "additional": [],
    "english": [
      "hello on the phone"
    ],
    "aliases": [
      "wèi",
      "wei4"
    ],
    "partOfSpeech": "междометие",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Алло."
    ],
    "exampleHanzi": "喂，你在给谁打电话？",
    "examplePinyin": "Wéi, nǐ zài gěi shéi dǎ diànhuà?",
    "exampleRu": "Алло, кому ты звонишь?"
  },
  {
    "id": "hz-6211-4eec",
    "hanzi": "我们",
    "pinyin": "wǒ men",
    "tone": "3 + 5",
    "translation": "Мы",
    "additional": [],
    "english": [
      "we"
    ],
    "aliases": [],
    "partOfSpeech": "местоимение",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Мы."
    ],
    "exampleHanzi": "我们一起学习汉语。",
    "examplePinyin": "Wǒmen yìqǐ xuéxí Hànyǔ.",
    "exampleRu": "Мы вместе изучаем китайский."
  },
  {
    "id": "hz-4e94",
    "hanzi": "五",
    "pinyin": "wǔ",
    "tone": "3",
    "translation": "Пять",
    "additional": [],
    "english": [
      "five"
    ],
    "aliases": [],
    "partOfSpeech": "числительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Пять."
    ],
    "exampleHanzi": "请等五分钟。",
    "examplePinyin": "Qǐng děng wǔ fēnzhōng.",
    "exampleRu": "Подождите, пожалуйста, пять минут."
  },
  {
    "id": "hz-559c-6b22",
    "hanzi": "喜欢",
    "pinyin": "xǐ huan",
    "tone": "3 + 5",
    "translation": "Нравиться",
    "additional": [
      "любить"
    ],
    "english": [
      "like"
    ],
    "aliases": [
      "нравится",
      "нравятся"
    ],
    "partOfSpeech": "глагол",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Нравиться; любить."
    ],
    "exampleHanzi": "我喜欢吃米饭和菜。",
    "examplePinyin": "Wǒ xǐhuan chī mǐfàn hé cài.",
    "exampleRu": "Я люблю есть рис с овощами."
  },
  {
    "id": "hz-4e0b",
    "hanzi": "下",
    "pinyin": "xià",
    "tone": "4",
    "translation": "Под",
    "additional": [
      "внизу"
    ],
    "english": [
      "under",
      "below"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Под; внизу."
    ],
    "exampleHanzi": "小猫在桌子下。",
    "examplePinyin": "Xiǎomāo zài zhuōzi xià.",
    "exampleRu": "Котёнок под столом."
  },
  {
    "id": "hz-4e0b-5348",
    "hanzi": "下午",
    "pinyin": "xià wǔ",
    "tone": "4 + 3",
    "translation": "Вторая половина дня",
    "additional": [
      "после полудня"
    ],
    "english": [
      "afternoon"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Вторая половина дня; после полудня."
    ],
    "exampleHanzi": "我们明天下午见。",
    "examplePinyin": "Wǒmen míngtiān xiàwǔ jiàn.",
    "exampleRu": "Увидимся завтра после обеда."
  },
  {
    "id": "hz-4e0b-96e8",
    "hanzi": "下雨",
    "pinyin": "xià yǔ",
    "tone": "4 + 3",
    "translation": "Идёт дождь",
    "additional": [],
    "english": [
      "rain"
    ],
    "aliases": [],
    "partOfSpeech": "глагол",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Идёт дождь."
    ],
    "exampleHanzi": "下雨了。",
    "examplePinyin": "Xià yǔ le.",
    "exampleRu": "Начался дождь."
  },
  {
    "id": "hz-5148-751f",
    "hanzi": "先生",
    "pinyin": "xiān sheng",
    "tone": "1 + 5",
    "translation": "Господин",
    "additional": [],
    "english": [
      "Mr.",
      "sir"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Господин."
    ],
    "exampleHanzi": "王先生，再见！",
    "examplePinyin": "Wáng xiānsheng, zàijiàn!",
    "exampleRu": "До свидания, господин Ван!"
  },
  {
    "id": "hz-73b0-5728",
    "hanzi": "现在",
    "pinyin": "xiàn zài",
    "tone": "4 + 4",
    "translation": "Сейчас",
    "additional": [],
    "english": [
      "now"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Сейчас."
    ],
    "exampleHanzi": "我现在想喝水。",
    "examplePinyin": "Wǒ xiànzài xiǎng hē shuǐ.",
    "exampleRu": "Я сейчас хочу пить."
  },
  {
    "id": "hz-60f3",
    "hanzi": "想",
    "pinyin": "xiǎng",
    "tone": "3",
    "translation": "Хотеть",
    "additional": [
      "думать"
    ],
    "english": [
      "want",
      "think"
    ],
    "aliases": [],
    "partOfSpeech": "глагол",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Хотеть; думать."
    ],
    "exampleHanzi": "我现在想喝水。",
    "examplePinyin": "Wǒ xiànzài xiǎng hē shuǐ.",
    "exampleRu": "Я сейчас хочу пить."
  },
  {
    "id": "hz-5c0f-59d0",
    "hanzi": "小姐",
    "pinyin": "xiǎo jie",
    "tone": "3 + 5",
    "translation": "Госпожа",
    "additional": [
      "барышня"
    ],
    "english": [
      "Miss"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Госпожа; барышня."
    ],
    "exampleHanzi": "李小姐，你好！",
    "examplePinyin": "Lǐ xiǎojiě, nǐ hǎo!",
    "exampleRu": "Здравствуйте, госпожа Ли!"
  },
  {
    "id": "hz-4e9b",
    "hanzi": "些",
    "pinyin": "xiē",
    "tone": "1",
    "translation": "Несколько",
    "additional": [
      "немного"
    ],
    "english": [
      "some"
    ],
    "aliases": [],
    "partOfSpeech": "счётное слово",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Несколько; немного."
    ],
    "exampleHanzi": "这些书是老师的。",
    "examplePinyin": "Zhèxiē shū shì lǎoshī de.",
    "exampleRu": "Эти книги принадлежат учителю."
  },
  {
    "id": "hz-5199",
    "hanzi": "写",
    "pinyin": "xiě",
    "tone": "3",
    "translation": "Писать",
    "additional": [],
    "english": [
      "write"
    ],
    "aliases": [],
    "partOfSpeech": "глагол",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Писать."
    ],
    "exampleHanzi": "这个字怎么写？",
    "examplePinyin": "Zhège zì zěnme xiě?",
    "exampleRu": "Как пишется этот иероглиф?"
  },
  {
    "id": "hz-8c22-8c22",
    "hanzi": "谢谢",
    "pinyin": "xiè xie",
    "tone": "4 + 5",
    "translation": "Спасибо",
    "additional": [],
    "english": [
      "thank you",
      "thanks"
    ],
    "aliases": [
      "благодарю",
      "большое спасибо",
      "thank you very much"
    ],
    "partOfSpeech": "выражение",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Спасибо."
    ],
    "exampleHanzi": "谢谢！不客气！",
    "examplePinyin": "Xièxie! Bú kèqi!",
    "exampleRu": "Спасибо! Не за что!"
  },
  {
    "id": "hz-661f-671f",
    "hanzi": "星期",
    "pinyin": "xīng qī",
    "tone": "1 + 1",
    "translation": "Неделя",
    "additional": [],
    "english": [
      "week"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Неделя."
    ],
    "exampleHanzi": "一个星期有七天。",
    "examplePinyin": "Yí ge xīngqī yǒu qī tiān.",
    "exampleRu": "В неделе семь дней."
  },
  {
    "id": "hz-5b66-751f",
    "hanzi": "学生",
    "pinyin": "xué sheng",
    "tone": "2 + 5",
    "translation": "Ученик",
    "additional": [
      "ученица",
      "студент"
    ],
    "english": [
      "student",
      "pupil"
    ],
    "aliases": [
      "школьник",
      "школьница",
      "студентка"
    ],
    "partOfSpeech": "существительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Ученик; ученица; студент."
    ],
    "exampleHanzi": "这儿的学生很多。",
    "examplePinyin": "Zhèr de xuésheng hěn duō.",
    "exampleRu": "Здесь много учеников."
  },
  {
    "id": "hz-5b66-4e60",
    "hanzi": "学习",
    "pinyin": "xué xí",
    "tone": "2 + 2",
    "translation": "Учиться",
    "additional": [
      "изучать"
    ],
    "english": [
      "study",
      "learn"
    ],
    "aliases": [
      "учусь",
      "изучение",
      "обучение",
      "учёба",
      "to study",
      "studying",
      "learning"
    ],
    "partOfSpeech": "глагол",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Учиться; изучать."
    ],
    "exampleHanzi": "我们一起学习汉语。",
    "examplePinyin": "Wǒmen yìqǐ xuéxí Hànyǔ.",
    "exampleRu": "Мы вместе изучаем китайский."
  },
  {
    "id": "hz-5b66-6821",
    "hanzi": "学校",
    "pinyin": "xué xiào",
    "tone": "2 + 4",
    "translation": "Школа",
    "additional": [],
    "english": [
      "school"
    ],
    "aliases": [
      "школы",
      "школу",
      "в школе",
      "schools"
    ],
    "partOfSpeech": "существительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Школа."
    ],
    "exampleHanzi": "火车站在学校后面。",
    "examplePinyin": "Huǒchēzhàn zài xuéxiào hòumian.",
    "exampleRu": "Вокзал находится за школой."
  },
  {
    "id": "hz-4e00",
    "hanzi": "一",
    "pinyin": "yī",
    "tone": "1",
    "translation": "Один",
    "additional": [],
    "english": [
      "one"
    ],
    "aliases": [],
    "partOfSpeech": "числительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Один."
    ],
    "exampleHanzi": "我想送给朋友一本书。",
    "examplePinyin": "Wǒ xiǎng sòng gěi péngyou yì běn shū.",
    "exampleRu": "Я хочу подарить другу книгу."
  },
  {
    "id": "hz-8863-670d",
    "hanzi": "衣服",
    "pinyin": "yī fu",
    "tone": "1 + 5",
    "translation": "Одежда",
    "additional": [],
    "english": [
      "clothes"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Одежда."
    ],
    "exampleHanzi": "这件衣服很漂亮。",
    "examplePinyin": "Zhè jiàn yīfu hěn piàoliang.",
    "exampleRu": "Эта одежда очень красивая."
  },
  {
    "id": "hz-533b-751f",
    "hanzi": "医生",
    "pinyin": "yī shēng",
    "tone": "1 + 1",
    "translation": "Врач",
    "additional": [],
    "english": [
      "doctor"
    ],
    "aliases": [
      "доктор"
    ],
    "partOfSpeech": "существительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Врач."
    ],
    "exampleHanzi": "她的女儿是医生。",
    "examplePinyin": "Tā de nǚ'ér shì yīshēng.",
    "exampleRu": "Её дочь — врач."
  },
  {
    "id": "hz-533b-9662",
    "hanzi": "医院",
    "pinyin": "yī yuàn",
    "tone": "1 + 4",
    "translation": "Больница",
    "additional": [],
    "english": [
      "hospital"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Больница."
    ],
    "exampleHanzi": "医生在医院工作。",
    "examplePinyin": "Yīshēng zài yīyuàn gōngzuò.",
    "exampleRu": "Врач работает в больнице."
  },
  {
    "id": "hz-6905-5b50",
    "hanzi": "椅子",
    "pinyin": "yǐ zi",
    "tone": "3 + 5",
    "translation": "Стул",
    "additional": [],
    "english": [
      "chair"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Стул."
    ],
    "exampleHanzi": "这里有四把椅子。",
    "examplePinyin": "Zhèlǐ yǒu sì bǎ yǐzi.",
    "exampleRu": "Здесь четыре стула."
  },
  {
    "id": "hz-6709",
    "hanzi": "有",
    "pinyin": "yǒu",
    "tone": "3",
    "translation": "Иметь",
    "additional": [
      "есть"
    ],
    "english": [
      "have",
      "there is"
    ],
    "aliases": [],
    "partOfSpeech": "глагол",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Иметь; есть."
    ],
    "exampleHanzi": "杯子里有茶。",
    "examplePinyin": "Bēizi lǐ yǒu chá.",
    "exampleRu": "В чашке есть чай."
  },
  {
    "id": "hz-5728",
    "hanzi": "在",
    "pinyin": "zài",
    "tone": "4",
    "translation": "Находиться",
    "additional": [
      "в"
    ],
    "english": [
      "be at",
      "in"
    ],
    "aliases": [],
    "partOfSpeech": "глагол",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Находиться; в."
    ],
    "exampleHanzi": "医生在医院工作。",
    "examplePinyin": "Yīshēng zài yīyuàn gōngzuò.",
    "exampleRu": "Врач работает в больнице."
  },
  {
    "id": "hz-518d-89c1",
    "hanzi": "再见",
    "pinyin": "zài jiàn",
    "tone": "4 + 4",
    "translation": "До свидания",
    "additional": [
      "пока"
    ],
    "english": [
      "goodbye"
    ],
    "aliases": [
      "до встречи",
      "до скорого",
      "bye",
      "good bye"
    ],
    "partOfSpeech": "выражение",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "До свидания; пока."
    ],
    "exampleHanzi": "王先生，再见！",
    "examplePinyin": "Wáng xiānsheng, zàijiàn!",
    "exampleRu": "До свидания, господин Ван!"
  },
  {
    "id": "hz-600e-4e48",
    "hanzi": "怎么",
    "pinyin": "zěn me",
    "tone": "3 + 5",
    "translation": "Как",
    "additional": [],
    "english": [
      "how"
    ],
    "aliases": [],
    "partOfSpeech": "местоимение",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Как."
    ],
    "exampleHanzi": "这个字怎么写？",
    "examplePinyin": "Zhège zì zěnme xiě?",
    "exampleRu": "Как пишется этот иероглиф?"
  },
  {
    "id": "hz-600e-4e48-6837",
    "hanzi": "怎么样",
    "pinyin": "zěn me yàng",
    "tone": "3 + 5 + 4",
    "translation": "Как дела",
    "additional": [
      "каков"
    ],
    "english": [
      "how is",
      "how about"
    ],
    "aliases": [],
    "partOfSpeech": "местоимение",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Как дела; каков."
    ],
    "exampleHanzi": "北京的天气怎么样？",
    "examplePinyin": "Běijīng de tiānqì zěnmeyàng?",
    "exampleRu": "Какая погода в Пекине?"
  },
  {
    "id": "hz-8fd9",
    "hanzi": "这",
    "pinyin": "zhè",
    "tone": "4",
    "translation": "Этот",
    "additional": [
      "эта",
      "это"
    ],
    "english": [
      "this"
    ],
    "aliases": [],
    "partOfSpeech": "местоимение",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Этот; эта; это."
    ],
    "exampleHanzi": "这是我的电脑。",
    "examplePinyin": "Zhè shì wǒ de diànnǎo.",
    "exampleRu": "Это мой компьютер."
  },
  {
    "id": "hz-4e2d-5348",
    "hanzi": "中午",
    "pinyin": "zhōng wǔ",
    "tone": "1 + 3",
    "translation": "Полдень",
    "additional": [],
    "english": [
      "noon"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Полдень."
    ],
    "exampleHanzi": "我们中午去饭馆。",
    "examplePinyin": "Wǒmen zhōngwǔ qù fànguǎn.",
    "exampleRu": "В полдень мы пойдём в ресторан."
  },
  {
    "id": "hz-4f4f",
    "hanzi": "住",
    "pinyin": "zhù",
    "tone": "4",
    "translation": "Жить",
    "additional": [
      "проживать"
    ],
    "english": [
      "live",
      "reside"
    ],
    "aliases": [],
    "partOfSpeech": "глагол",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Жить; проживать."
    ],
    "exampleHanzi": "你住在哪儿？",
    "examplePinyin": "Nǐ zhù zài nǎr?",
    "exampleRu": "Где ты живёшь?"
  },
  {
    "id": "hz-684c-5b50",
    "hanzi": "桌子",
    "pinyin": "zhuō zi",
    "tone": "1 + 5",
    "translation": "Стол",
    "additional": [],
    "english": [
      "table",
      "desk"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Стол."
    ],
    "exampleHanzi": "桌子上有水果。",
    "examplePinyin": "Zhuōzi shàng yǒu shuǐguǒ.",
    "exampleRu": "На столе лежат фрукты."
  },
  {
    "id": "hz-5b57",
    "hanzi": "字",
    "pinyin": "zì",
    "tone": "4",
    "translation": "Иероглиф",
    "additional": [
      "письменный знак"
    ],
    "english": [
      "character"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Иероглиф; письменный знак."
    ],
    "exampleHanzi": "这个字怎么写？",
    "examplePinyin": "Zhège zì zěnme xiě?",
    "exampleRu": "Как пишется этот иероглиф?"
  },
  {
    "id": "hz-6628-5929",
    "hanzi": "昨天",
    "pinyin": "zuó tiān",
    "tone": "2 + 1",
    "translation": "Вчера",
    "additional": [],
    "english": [
      "yesterday"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Вчера."
    ],
    "exampleHanzi": "我昨天看了一部电影。",
    "examplePinyin": "Wǒ zuótiān kàn le yí bù diànyǐng.",
    "exampleRu": "Вчера я посмотрел фильм."
  },
  {
    "id": "hz-5750",
    "hanzi": "坐",
    "pinyin": "zuò",
    "tone": "4",
    "translation": "Сидеть",
    "additional": [
      "ехать на транспорте"
    ],
    "english": [
      "sit",
      "take"
    ],
    "aliases": [],
    "partOfSpeech": "глагол",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Сидеть; ехать на транспорте."
    ],
    "exampleHanzi": "我们坐飞机去北京。",
    "examplePinyin": "Wǒmen zuò fēijī qù Běijīng.",
    "exampleRu": "Мы летим в Пекин на самолёте."
  },
  {
    "id": "hz-505a",
    "hanzi": "做",
    "pinyin": "zuò",
    "tone": "4",
    "translation": "Делать",
    "additional": [
      "готовить"
    ],
    "english": [
      "do",
      "make"
    ],
    "aliases": [],
    "partOfSpeech": "глагол",
    "hsk": {
      "level": 1,
      "system": "HSK 2.0"
    },
    "component": false,
    "meanings": [
      "Делать; готовить."
    ],
    "exampleHanzi": "我和爸爸一起做饭。",
    "examplePinyin": "Wǒ hé bàba yìqǐ zuò fàn.",
    "exampleRu": "Мы с папой вместе готовим еду."
  },
  {
    "id": "hz-9a6c",
    "hanzi": "马",
    "pinyin": "mǎ",
    "tone": "3",
    "translation": "Лошадь",
    "additional": [],
    "english": [
      "horse"
    ],
    "aliases": [
      "конь"
    ],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": false,
    "meanings": [
      "Лошадь."
    ],
    "exampleHanzi": "我看见一匹马。",
    "examplePinyin": "Wǒ kànjiàn yì pǐ mǎ.",
    "exampleRu": "Я вижу лошадь."
  },
  {
    "id": "hz-706b-8f66",
    "hanzi": "火车",
    "pinyin": "huǒ chē",
    "tone": "3 + 1",
    "translation": "Поезд",
    "additional": [],
    "english": [
      "train"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": false,
    "meanings": [
      "Поезд."
    ],
    "exampleHanzi": "我们坐火车去北京。",
    "examplePinyin": "Wǒmen zuò huǒchē qù Běijīng.",
    "exampleRu": "Мы едем в Пекин на поезде."
  },
  {
    "id": "hz-9001",
    "hanzi": "送",
    "pinyin": "sòng",
    "tone": "4",
    "translation": "Дарить",
    "additional": [
      "посылать"
    ],
    "english": [
      "give as a gift",
      "send"
    ],
    "aliases": [],
    "partOfSpeech": "глагол",
    "hsk": null,
    "component": false,
    "meanings": [
      "Дарить; посылать."
    ],
    "exampleHanzi": "我想送给朋友一本书。",
    "examplePinyin": "Wǒ xiǎng sòng gěi péngyou yì běn shū.",
    "exampleRu": "Я хочу подарить другу книгу."
  },
  {
    "id": "hz-7ed9",
    "hanzi": "给",
    "pinyin": "gěi",
    "tone": "3",
    "translation": "Давать",
    "additional": [
      "кому-либо"
    ],
    "english": [
      "give",
      "to"
    ],
    "aliases": [],
    "partOfSpeech": "глагол",
    "hsk": null,
    "component": false,
    "meanings": [
      "Давать; кому-либо."
    ],
    "exampleHanzi": "我想送给朋友一本书。",
    "examplePinyin": "Wǒ xiǎng sòng gěi péngyou yì běn shū.",
    "exampleRu": "Я хочу подарить другу книгу."
  },
  {
    "id": "hz-54ea-513f",
    "hanzi": "哪儿",
    "pinyin": "nǎr",
    "tone": "3",
    "translation": "Где",
    "additional": [
      "куда"
    ],
    "english": [
      "where"
    ],
    "aliases": [
      "nali",
      "哪里"
    ],
    "partOfSpeech": "местоимение",
    "hsk": null,
    "component": false,
    "meanings": [
      "Где; куда."
    ],
    "exampleHanzi": "你住在哪儿？",
    "examplePinyin": "Nǐ zhù zài nǎr?",
    "exampleRu": "Где ты живёшь?"
  },
  {
    "id": "hz-6ca1-6709",
    "hanzi": "没有",
    "pinyin": "méi yǒu",
    "tone": "2 + 3",
    "translation": "Нет",
    "additional": [
      "не иметь"
    ],
    "english": [
      "not have"
    ],
    "aliases": [],
    "partOfSpeech": "глагол",
    "hsk": null,
    "component": false,
    "meanings": [
      "Нет; не иметь."
    ],
    "exampleHanzi": "我没有电脑。",
    "examplePinyin": "Wǒ méiyǒu diànnǎo.",
    "exampleRu": "У меня нет компьютера."
  },
  {
    "id": "hz-53f7",
    "hanzi": "号",
    "pinyin": "hào",
    "tone": "4",
    "translation": "Число месяца",
    "additional": [
      "номер"
    ],
    "english": [
      "date",
      "number"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": false,
    "meanings": [
      "Число месяца; номер."
    ],
    "exampleHanzi": "今天几号？",
    "examplePinyin": "Jīntiān jǐ hào?",
    "exampleRu": "Какое сегодня число?"
  },
  {
    "id": "hz-4e00-70b9-513f",
    "hanzi": "一点儿",
    "pinyin": "yì diǎnr",
    "tone": "4 + 3",
    "translation": "Немного",
    "additional": [
      "чуть-чуть"
    ],
    "english": [
      "a little"
    ],
    "aliases": [
      "yidianer",
      "yi1dian3r"
    ],
    "partOfSpeech": "выражение",
    "hsk": null,
    "component": false,
    "meanings": [
      "Немного; чуть-чуть."
    ],
    "exampleHanzi": "我想喝一点儿茶。",
    "examplePinyin": "Wǒ xiǎng hē yìdiǎnr chá.",
    "exampleRu": "Я хочу выпить немного чая."
  },
  {
    "id": "hz-8bf4",
    "hanzi": "说",
    "pinyin": "shuō",
    "tone": "1",
    "translation": "Говорить",
    "additional": [
      "сказать"
    ],
    "english": [
      "say",
      "speak"
    ],
    "aliases": [
      "разговаривать"
    ],
    "partOfSpeech": "глагол",
    "hsk": null,
    "component": false,
    "meanings": [
      "Говорить; сказать."
    ],
    "exampleHanzi": "你会说汉语吗？",
    "examplePinyin": "Nǐ huì shuō Hànyǔ ma?",
    "exampleRu": "Ты умеешь говорить по-китайски?"
  },
  {
    "id": "hz-4e2d",
    "hanzi": "中",
    "pinyin": "zhōng",
    "tone": "1",
    "translation": "Середина",
    "additional": [],
    "english": [
      "middle",
      "center"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": true,
    "meanings": [
      "Середина"
    ],
    "exampleHanzi": "我去中国。",
    "examplePinyin": "Wǒ qù Zhōngguó.",
    "exampleRu": "Я еду в Китай."
  },
  {
    "id": "hz-56fd",
    "hanzi": "国",
    "pinyin": "guó",
    "tone": "2",
    "translation": "Страна",
    "additional": [],
    "english": [
      "country"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": true,
    "meanings": [
      "Страна"
    ],
    "exampleHanzi": "我去中国。",
    "examplePinyin": "Wǒ qù Zhōngguó.",
    "exampleRu": "Я еду в Китай."
  },
  {
    "id": "hz-7238",
    "hanzi": "爸",
    "pinyin": "bà",
    "tone": "4",
    "translation": "Папа",
    "additional": [],
    "english": [
      "dad",
      "father"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": true,
    "meanings": [
      "Папа"
    ],
    "exampleHanzi": "爸爸和妈妈都在工作。",
    "examplePinyin": "Bàba hé māma dōu zài gōngzuò.",
    "exampleRu": "Папа и мама работают."
  },
  {
    "id": "hz-676f",
    "hanzi": "杯",
    "pinyin": "bēi",
    "tone": "1",
    "translation": "Чашка",
    "additional": [],
    "english": [
      "cup"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": true,
    "meanings": [
      "Чашка"
    ],
    "exampleHanzi": "杯子里有茶。",
    "examplePinyin": "Bēizi lǐ yǒu chá.",
    "exampleRu": "В чашке есть чай."
  },
  {
    "id": "hz-5b50",
    "hanzi": "子",
    "pinyin": "zǐ",
    "tone": "3",
    "translation": "Сын, именной суффикс в составе слов",
    "additional": [
      "Сын",
      "именной суффикс в составе слов"
    ],
    "english": [
      "son",
      "suffix"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": true,
    "meanings": [
      "Сын, именной суффикс в составе слов"
    ],
    "exampleHanzi": "杯子里有茶。",
    "examplePinyin": "Bēizi lǐ yǒu chá.",
    "exampleRu": "В чашке есть чай."
  },
  {
    "id": "hz-5317",
    "hanzi": "北",
    "pinyin": "běi",
    "tone": "3",
    "translation": "Север",
    "additional": [],
    "english": [
      "north"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": true,
    "meanings": [
      "Север"
    ],
    "exampleHanzi": "我们坐飞机去北京。",
    "examplePinyin": "Wǒmen zuò fēijī qù Běijīng.",
    "exampleRu": "Мы летим в Пекин на самолёте."
  },
  {
    "id": "hz-4eac",
    "hanzi": "京",
    "pinyin": "jīng",
    "tone": "1",
    "translation": "Столица",
    "additional": [],
    "english": [
      "capital"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": true,
    "meanings": [
      "Столица"
    ],
    "exampleHanzi": "我们坐飞机去北京。",
    "examplePinyin": "Wǒmen zuò fēijī qù Běijīng.",
    "exampleRu": "Мы летим в Пекин на самолёте."
  },
  {
    "id": "hz-5ba2",
    "hanzi": "客",
    "pinyin": "kè",
    "tone": "4",
    "translation": "Гость",
    "additional": [],
    "english": [
      "guest"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": true,
    "meanings": [
      "Гость"
    ],
    "exampleHanzi": "谢谢！不客气！",
    "examplePinyin": "Xièxie! Bú kèqi!",
    "exampleRu": "Спасибо! Не за что!"
  },
  {
    "id": "hz-6c14",
    "hanzi": "气",
    "pinyin": "qì",
    "tone": "4",
    "translation": "Воздух, энергия",
    "additional": [
      "Воздух",
      "энергия"
    ],
    "english": [
      "air",
      "energy"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": true,
    "meanings": [
      "Воздух, энергия"
    ],
    "exampleHanzi": "谢谢！不客气！",
    "examplePinyin": "Xièxie! Bú kèqi!",
    "exampleRu": "Спасибо! Не за что!"
  },
  {
    "id": "hz-51fa",
    "hanzi": "出",
    "pinyin": "chū",
    "tone": "1",
    "translation": "Выходить",
    "additional": [],
    "english": [
      "exit",
      "go out"
    ],
    "aliases": [],
    "partOfSpeech": "глагол",
    "hsk": null,
    "component": true,
    "meanings": [
      "Выходить"
    ],
    "exampleHanzi": "爸爸开出租车。",
    "examplePinyin": "Bàba kāi chūzūchē.",
    "exampleRu": "Папа водит такси."
  },
  {
    "id": "hz-79df",
    "hanzi": "租",
    "pinyin": "zū",
    "tone": "1",
    "translation": "Арендовать",
    "additional": [],
    "english": [
      "rent"
    ],
    "aliases": [],
    "partOfSpeech": "глагол",
    "hsk": null,
    "component": true,
    "meanings": [
      "Арендовать"
    ],
    "exampleHanzi": "爸爸开出租车。",
    "examplePinyin": "Bàba kāi chūzūchē.",
    "exampleRu": "Папа водит такси."
  },
  {
    "id": "hz-8f66",
    "hanzi": "车",
    "pinyin": "chē",
    "tone": "1",
    "translation": "Машина",
    "additional": [],
    "english": [
      "vehicle",
      "car"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": true,
    "meanings": [
      "Машина"
    ],
    "exampleHanzi": "爸爸开出租车。",
    "examplePinyin": "Bàba kāi chūzūchē.",
    "exampleRu": "Папа водит такси."
  },
  {
    "id": "hz-6253",
    "hanzi": "打",
    "pinyin": "dǎ",
    "tone": "3",
    "translation": "Ударять, совершать действие",
    "additional": [
      "Ударять",
      "совершать действие"
    ],
    "english": [
      "hit"
    ],
    "aliases": [],
    "partOfSpeech": "глагол",
    "hsk": null,
    "component": true,
    "meanings": [
      "Ударять, совершать действие"
    ],
    "exampleHanzi": "喂，你在给谁打电话？",
    "examplePinyin": "Wéi, nǐ zài gěi shéi dǎ diànhuà?",
    "exampleRu": "Алло, кому ты звонишь?"
  },
  {
    "id": "hz-7535",
    "hanzi": "电",
    "pinyin": "diàn",
    "tone": "4",
    "translation": "Электричество",
    "additional": [],
    "english": [
      "electricity"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": true,
    "meanings": [
      "Электричество"
    ],
    "exampleHanzi": "喂，你在给谁打电话？",
    "examplePinyin": "Wéi, nǐ zài gěi shéi dǎ diànhuà?",
    "exampleRu": "Алло, кому ты звонишь?"
  },
  {
    "id": "hz-8bdd",
    "hanzi": "话",
    "pinyin": "huà",
    "tone": "4",
    "translation": "Речь, слова",
    "additional": [
      "Речь",
      "слова"
    ],
    "english": [
      "speech",
      "words"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": true,
    "meanings": [
      "Речь, слова"
    ],
    "exampleHanzi": "喂，你在给谁打电话？",
    "examplePinyin": "Wéi, nǐ zài gěi shéi dǎ diànhuà?",
    "exampleRu": "Алло, кому ты звонишь?"
  },
  {
    "id": "hz-8111",
    "hanzi": "脑",
    "pinyin": "nǎo",
    "tone": "3",
    "translation": "Мозг",
    "additional": [],
    "english": [
      "brain"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": true,
    "meanings": [
      "Мозг"
    ],
    "exampleHanzi": "这是我的电脑。",
    "examplePinyin": "Zhè shì wǒ de diànnǎo.",
    "exampleRu": "Это мой компьютер."
  },
  {
    "id": "hz-89c6",
    "hanzi": "视",
    "pinyin": "shì",
    "tone": "4",
    "translation": "Смотреть",
    "additional": [],
    "english": [
      "look at"
    ],
    "aliases": [],
    "partOfSpeech": "глагол",
    "hsk": null,
    "component": true,
    "meanings": [
      "Смотреть"
    ],
    "exampleHanzi": "我们在家看电视。",
    "examplePinyin": "Wǒmen zài jiā kàn diànshì.",
    "exampleRu": "Мы дома смотрим телевизор."
  },
  {
    "id": "hz-5f71",
    "hanzi": "影",
    "pinyin": "yǐng",
    "tone": "3",
    "translation": "Тень, изображение",
    "additional": [
      "Тень",
      "изображение"
    ],
    "english": [
      "shadow",
      "image"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": true,
    "meanings": [
      "Тень, изображение"
    ],
    "exampleHanzi": "我昨天看了一部电影。",
    "examplePinyin": "Wǒ zuótiān kàn le yí bù diànyǐng.",
    "exampleRu": "Вчера я посмотрел фильм."
  },
  {
    "id": "hz-4e1c",
    "hanzi": "东",
    "pinyin": "dōng",
    "tone": "1",
    "translation": "Восток",
    "additional": [],
    "english": [
      "east"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": true,
    "meanings": [
      "Восток"
    ],
    "exampleHanzi": "你想买什么东西？",
    "examplePinyin": "Nǐ xiǎng mǎi shénme dōngxi?",
    "exampleRu": "Что ты хочешь купить?"
  },
  {
    "id": "hz-897f",
    "hanzi": "西",
    "pinyin": "xī",
    "tone": "1",
    "translation": "Запад",
    "additional": [],
    "english": [
      "west"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": true,
    "meanings": [
      "Запад"
    ],
    "exampleHanzi": "你想买什么东西？",
    "examplePinyin": "Nǐ xiǎng mǎi shénme dōngxi?",
    "exampleRu": "Что ты хочешь купить?"
  },
  {
    "id": "hz-5bf9",
    "hanzi": "对",
    "pinyin": "duì",
    "tone": "4",
    "translation": "Верный, по отношению к",
    "additional": [
      "Верный",
      "по отношению к"
    ],
    "english": [
      "correct",
      "towards"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": true,
    "meanings": [
      "Верный, по отношению к"
    ],
    "exampleHanzi": "对不起！没关系。",
    "examplePinyin": "Duìbuqǐ! Méi guānxi.",
    "exampleRu": "Извините! Ничего страшного."
  },
  {
    "id": "hz-8d77",
    "hanzi": "起",
    "pinyin": "qǐ",
    "tone": "3",
    "translation": "Вставать, начинать",
    "additional": [
      "Вставать",
      "начинать"
    ],
    "english": [
      "rise",
      "start"
    ],
    "aliases": [],
    "partOfSpeech": "глагол",
    "hsk": null,
    "component": true,
    "meanings": [
      "Вставать, начинать"
    ],
    "exampleHanzi": "对不起！没关系。",
    "examplePinyin": "Duìbuqǐ! Méi guānxi.",
    "exampleRu": "Извините! Ничего страшного."
  },
  {
    "id": "hz-513f",
    "hanzi": "儿",
    "pinyin": "ér",
    "tone": "2",
    "translation": "Ребёнок, сын",
    "additional": [
      "Ребёнок",
      "сын"
    ],
    "english": [
      "son",
      "child"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": true,
    "meanings": [
      "Ребёнок, сын"
    ],
    "exampleHanzi": "他的儿子九岁。",
    "examplePinyin": "Tā de érzi jiǔ suì.",
    "exampleRu": "Его сыну девять лет."
  },
  {
    "id": "hz-996d",
    "hanzi": "饭",
    "pinyin": "fàn",
    "tone": "4",
    "translation": "Еда, варёный рис",
    "additional": [
      "Еда",
      "варёный рис"
    ],
    "english": [
      "meal",
      "rice"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": true,
    "meanings": [
      "Еда, варёный рис"
    ],
    "exampleHanzi": "我们中午去饭馆。",
    "examplePinyin": "Wǒmen zhōngwǔ qù fànguǎn.",
    "exampleRu": "В полдень мы пойдём в ресторан."
  },
  {
    "id": "hz-9986",
    "hanzi": "馆",
    "pinyin": "guǎn",
    "tone": "3",
    "translation": "Заведение, здание",
    "additional": [
      "Заведение",
      "здание"
    ],
    "english": [
      "establishment",
      "building"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": true,
    "meanings": [
      "Заведение, здание"
    ],
    "exampleHanzi": "我们中午去饭馆。",
    "examplePinyin": "Wǒmen zhōngwǔ qù fànguǎn.",
    "exampleRu": "В полдень мы пойдём в ресторан."
  },
  {
    "id": "hz-98de",
    "hanzi": "飞",
    "pinyin": "fēi",
    "tone": "1",
    "translation": "Летать",
    "additional": [],
    "english": [
      "fly"
    ],
    "aliases": [],
    "partOfSpeech": "глагол",
    "hsk": null,
    "component": true,
    "meanings": [
      "Летать"
    ],
    "exampleHanzi": "我们坐飞机去北京。",
    "examplePinyin": "Wǒmen zuò fēijī qù Běijīng.",
    "exampleRu": "Мы летим в Пекин на самолёте."
  },
  {
    "id": "hz-673a",
    "hanzi": "机",
    "pinyin": "jī",
    "tone": "1",
    "translation": "Механизм, аппарат",
    "additional": [
      "Механизм",
      "аппарат"
    ],
    "english": [
      "machine"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": true,
    "meanings": [
      "Механизм, аппарат"
    ],
    "exampleHanzi": "我们坐飞机去北京。",
    "examplePinyin": "Wǒmen zuò fēijī qù Běijīng.",
    "exampleRu": "Мы летим в Пекин на самолёте."
  },
  {
    "id": "hz-5206",
    "hanzi": "分",
    "pinyin": "fēn",
    "tone": "1",
    "translation": "Минута, часть",
    "additional": [
      "Минута",
      "часть"
    ],
    "english": [
      "minute",
      "part"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": true,
    "meanings": [
      "Минута, часть"
    ],
    "exampleHanzi": "请等五分钟。",
    "examplePinyin": "Qǐng děng wǔ fēnzhōng.",
    "exampleRu": "Подождите, пожалуйста, пять минут."
  },
  {
    "id": "hz-949f",
    "hanzi": "钟",
    "pinyin": "zhōng",
    "tone": "1",
    "translation": "Часы, колокол",
    "additional": [
      "Часы",
      "колокол"
    ],
    "english": [
      "clock",
      "bell"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": true,
    "meanings": [
      "Часы, колокол"
    ],
    "exampleHanzi": "请等五分钟。",
    "examplePinyin": "Qǐng děng wǔ fēnzhōng.",
    "exampleRu": "Подождите, пожалуйста, пять минут."
  },
  {
    "id": "hz-9ad8",
    "hanzi": "高",
    "pinyin": "gāo",
    "tone": "1",
    "translation": "Высокий",
    "additional": [],
    "english": [
      "tall",
      "high"
    ],
    "aliases": [],
    "partOfSpeech": "прилагательное",
    "hsk": null,
    "component": true,
    "meanings": [
      "Высокий"
    ],
    "exampleHanzi": "认识你很高兴。",
    "examplePinyin": "Rènshi nǐ hěn gāoxìng.",
    "exampleRu": "Очень приятно с тобой познакомиться."
  },
  {
    "id": "hz-5174",
    "hanzi": "兴",
    "pinyin": "xìng",
    "tone": "4",
    "translation": "Интерес, настроение",
    "additional": [
      "Интерес",
      "настроение"
    ],
    "english": [
      "interest",
      "mood"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": true,
    "meanings": [
      "Интерес, настроение"
    ],
    "exampleHanzi": "认识你很高兴。",
    "examplePinyin": "Rènshi nǐ hěn gāoxìng.",
    "exampleRu": "Очень приятно с тобой познакомиться."
  },
  {
    "id": "hz-5de5",
    "hanzi": "工",
    "pinyin": "gōng",
    "tone": "1",
    "translation": "Труд, работа",
    "additional": [
      "Труд",
      "работа"
    ],
    "english": [
      "work",
      "labor"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": true,
    "meanings": [
      "Труд, работа"
    ],
    "exampleHanzi": "爸爸和妈妈都在工作。",
    "examplePinyin": "Bàba hé māma dōu zài gōngzuò.",
    "exampleRu": "Папа и мама работают."
  },
  {
    "id": "hz-4f5c",
    "hanzi": "作",
    "pinyin": "zuò",
    "tone": "4",
    "translation": "Делать, создавать",
    "additional": [
      "Делать",
      "создавать"
    ],
    "english": [
      "make",
      "do"
    ],
    "aliases": [],
    "partOfSpeech": "глагол",
    "hsk": null,
    "component": true,
    "meanings": [
      "Делать, создавать"
    ],
    "exampleHanzi": "爸爸和妈妈都在工作。",
    "examplePinyin": "Bàba hé māma dōu zài gōngzuò.",
    "exampleRu": "Папа и мама работают."
  },
  {
    "id": "hz-6c49",
    "hanzi": "汉",
    "pinyin": "hàn",
    "tone": "4",
    "translation": "Ханьцы, китайский",
    "additional": [
      "Ханьцы",
      "китайский"
    ],
    "english": [
      "Han",
      "Chinese"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": true,
    "meanings": [
      "Ханьцы, китайский"
    ],
    "exampleHanzi": "她会读汉语。",
    "examplePinyin": "Tā huì dú Hànyǔ.",
    "exampleRu": "Она умеет читать по-китайски."
  },
  {
    "id": "hz-8bed",
    "hanzi": "语",
    "pinyin": "yǔ",
    "tone": "3",
    "translation": "Язык, речь",
    "additional": [
      "Язык",
      "речь"
    ],
    "english": [
      "language",
      "speech"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": true,
    "meanings": [
      "Язык, речь"
    ],
    "exampleHanzi": "她会读汉语。",
    "examplePinyin": "Tā huì dú Hànyǔ.",
    "exampleRu": "Она умеет читать по-китайски."
  },
  {
    "id": "hz-540e",
    "hanzi": "后",
    "pinyin": "hòu",
    "tone": "4",
    "translation": "Сзади, после",
    "additional": [
      "Сзади",
      "после"
    ],
    "english": [
      "behind",
      "after"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": true,
    "meanings": [
      "Сзади, после"
    ],
    "exampleHanzi": "火车站在学校后面。",
    "examplePinyin": "Huǒchēzhàn zài xuéxiào hòumian.",
    "exampleRu": "Вокзал находится за школой."
  },
  {
    "id": "hz-9762",
    "hanzi": "面",
    "pinyin": "miàn",
    "tone": "4",
    "translation": "Поверхность, сторона",
    "additional": [
      "Поверхность",
      "сторона"
    ],
    "english": [
      "surface",
      "side"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": true,
    "meanings": [
      "Поверхность, сторона"
    ],
    "exampleHanzi": "火车站在学校后面。",
    "examplePinyin": "Huǒchēzhàn zài xuéxiào hòumian.",
    "exampleRu": "Вокзал находится за школой."
  },
  {
    "id": "hz-7ad9",
    "hanzi": "站",
    "pinyin": "zhàn",
    "tone": "4",
    "translation": "Станция, стоять",
    "additional": [
      "Станция",
      "стоять"
    ],
    "english": [
      "station",
      "stand"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": true,
    "meanings": [
      "Станция, стоять"
    ],
    "exampleHanzi": "火车站在学校后面。",
    "examplePinyin": "Huǒchēzhàn zài xuéxiào hòumian.",
    "exampleRu": "Вокзал находится за школой."
  },
  {
    "id": "hz-4eca",
    "hanzi": "今",
    "pinyin": "jīn",
    "tone": "1",
    "translation": "Нынешний",
    "additional": [],
    "english": [
      "current"
    ],
    "aliases": [],
    "partOfSpeech": "морфема",
    "hsk": null,
    "component": true,
    "meanings": [
      "Нынешний"
    ],
    "exampleHanzi": "今天几号？",
    "examplePinyin": "Jīntiān jǐ hào?",
    "exampleRu": "Какое сегодня число?"
  },
  {
    "id": "hz-89c1",
    "hanzi": "见",
    "pinyin": "jiàn",
    "tone": "4",
    "translation": "Видеть",
    "additional": [],
    "english": [
      "see"
    ],
    "aliases": [],
    "partOfSpeech": "глагол",
    "hsk": null,
    "component": true,
    "meanings": [
      "Видеть"
    ],
    "exampleHanzi": "我看见一匹马。",
    "examplePinyin": "Wǒ kànjiàn yì pǐ mǎ.",
    "exampleRu": "Я вижу лошадь."
  },
  {
    "id": "hz-8001",
    "hanzi": "老",
    "pinyin": "lǎo",
    "tone": "3",
    "translation": "Старый, опытный",
    "additional": [
      "Старый",
      "опытный"
    ],
    "english": [
      "old",
      "experienced"
    ],
    "aliases": [],
    "partOfSpeech": "прилагательное",
    "hsk": null,
    "component": true,
    "meanings": [
      "Старый, опытный"
    ],
    "exampleHanzi": "那位老师是谁？",
    "examplePinyin": "Nà wèi lǎoshī shì shéi?",
    "exampleRu": "Кто тот учитель?"
  },
  {
    "id": "hz-5e08",
    "hanzi": "师",
    "pinyin": "shī",
    "tone": "1",
    "translation": "Наставник, учитель",
    "additional": [
      "Наставник",
      "учитель"
    ],
    "english": [
      "teacher",
      "master"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": true,
    "meanings": [
      "Наставник, учитель"
    ],
    "exampleHanzi": "那位老师是谁？",
    "examplePinyin": "Nà wèi lǎoshī shì shéi?",
    "exampleRu": "Кто тот учитель?"
  },
  {
    "id": "hz-5988",
    "hanzi": "妈",
    "pinyin": "mā",
    "tone": "1",
    "translation": "Мама",
    "additional": [],
    "english": [
      "mom",
      "mother"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": true,
    "meanings": [
      "Мама"
    ],
    "exampleHanzi": "爸爸和妈妈都在工作。",
    "examplePinyin": "Bàba hé māma dōu zài gōngzuò.",
    "exampleRu": "Папа и мама работают."
  },
  {
    "id": "hz-5173",
    "hanzi": "关",
    "pinyin": "guān",
    "tone": "1",
    "translation": "Закрывать, связывать",
    "additional": [
      "Закрывать",
      "связывать"
    ],
    "english": [
      "close",
      "shut"
    ],
    "aliases": [],
    "partOfSpeech": "глагол",
    "hsk": null,
    "component": true,
    "meanings": [
      "Закрывать, связывать"
    ],
    "exampleHanzi": "对不起！没关系。",
    "examplePinyin": "Duìbuqǐ! Méi guānxi.",
    "exampleRu": "Извините! Ничего страшного."
  },
  {
    "id": "hz-7cfb",
    "hanzi": "系",
    "pinyin": "xì",
    "tone": "4",
    "translation": "Связь, система",
    "additional": [
      "Связь",
      "система"
    ],
    "english": [
      "connection",
      "system"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": true,
    "meanings": [
      "Связь, система"
    ],
    "exampleHanzi": "对不起！没关系。",
    "examplePinyin": "Duìbuqǐ! Méi guānxi.",
    "exampleRu": "Извините! Ничего страшного."
  },
  {
    "id": "hz-7c73",
    "hanzi": "米",
    "pinyin": "mǐ",
    "tone": "3",
    "translation": "Рис, метр",
    "additional": [
      "Рис",
      "метр"
    ],
    "english": [
      "rice",
      "meter"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": true,
    "meanings": [
      "Рис, метр"
    ],
    "exampleHanzi": "我喜欢吃米饭和菜。",
    "examplePinyin": "Wǒ xǐhuan chī mǐfàn hé cài.",
    "exampleRu": "Я люблю есть рис с овощами."
  },
  {
    "id": "hz-660e",
    "hanzi": "明",
    "pinyin": "míng",
    "tone": "2",
    "translation": "Светлый, следующий",
    "additional": [
      "Светлый",
      "следующий"
    ],
    "english": [
      "bright",
      "next"
    ],
    "aliases": [],
    "partOfSpeech": "морфема",
    "hsk": null,
    "component": true,
    "meanings": [
      "Светлый, следующий"
    ],
    "exampleHanzi": "我们明天下午见。",
    "examplePinyin": "Wǒmen míngtiān xiàwǔ jiàn.",
    "exampleRu": "Увидимся завтра после обеда."
  },
  {
    "id": "hz-540d",
    "hanzi": "名",
    "pinyin": "míng",
    "tone": "2",
    "translation": "Имя, название",
    "additional": [
      "Имя",
      "название"
    ],
    "english": [
      "name"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": true,
    "meanings": [
      "Имя, название"
    ],
    "exampleHanzi": "你叫什么名字？",
    "examplePinyin": "Nǐ jiào shénme míngzi?",
    "exampleRu": "Как тебя зовут?"
  },
  {
    "id": "hz-5973",
    "hanzi": "女",
    "pinyin": "nǚ",
    "tone": "3",
    "translation": "Женщина",
    "additional": [],
    "english": [
      "woman",
      "female"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": true,
    "meanings": [
      "Женщина"
    ],
    "exampleHanzi": "她的女儿是医生。",
    "examplePinyin": "Tā de nǚ'ér shì yīshēng.",
    "exampleRu": "Её дочь — врач."
  },
  {
    "id": "hz-670b",
    "hanzi": "朋",
    "pinyin": "péng",
    "tone": "2",
    "translation": "Друг, товарищ",
    "additional": [
      "Друг",
      "товарищ"
    ],
    "english": [
      "friend"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": true,
    "meanings": [
      "Друг, товарищ"
    ],
    "exampleHanzi": "我想送给朋友一本书。",
    "examplePinyin": "Wǒ xiǎng sòng gěi péngyou yì běn shū.",
    "exampleRu": "Я хочу подарить другу книгу."
  },
  {
    "id": "hz-53cb",
    "hanzi": "友",
    "pinyin": "yǒu",
    "tone": "3",
    "translation": "Друг",
    "additional": [],
    "english": [
      "friend"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": true,
    "meanings": [
      "Друг"
    ],
    "exampleHanzi": "我想送给朋友一本书。",
    "examplePinyin": "Wǒ xiǎng sòng gěi péngyou yì běn shū.",
    "exampleRu": "Я хочу подарить другу книгу."
  },
  {
    "id": "hz-6f02",
    "hanzi": "漂",
    "pinyin": "piào",
    "tone": "4",
    "translation": "Красивый (в 漂亮)",
    "additional": [],
    "english": [
      "pretty"
    ],
    "aliases": [],
    "partOfSpeech": "прилагательное",
    "hsk": null,
    "component": true,
    "meanings": [
      "Красивый (в 漂亮)"
    ],
    "exampleHanzi": "这件衣服很漂亮。",
    "examplePinyin": "Zhè jiàn yīfu hěn piàoliang.",
    "exampleRu": "Эта одежда очень красивая."
  },
  {
    "id": "hz-4eae",
    "hanzi": "亮",
    "pinyin": "liàng",
    "tone": "4",
    "translation": "Яркий, светлый",
    "additional": [
      "Яркий",
      "светлый"
    ],
    "english": [
      "bright"
    ],
    "aliases": [],
    "partOfSpeech": "прилагательное",
    "hsk": null,
    "component": true,
    "meanings": [
      "Яркий, светлый"
    ],
    "exampleHanzi": "这件衣服很漂亮。",
    "examplePinyin": "Zhè jiàn yīfu hěn piàoliang.",
    "exampleRu": "Эта одежда очень красивая."
  },
  {
    "id": "hz-82f9",
    "hanzi": "苹",
    "pinyin": "píng",
    "tone": "2",
    "translation": "Часть слова 苹果 (яблоко)",
    "additional": [],
    "english": [
      "apple (in 苹果)"
    ],
    "aliases": [],
    "partOfSpeech": "морфема",
    "hsk": null,
    "component": true,
    "meanings": [
      "Часть слова 苹果 (яблоко)"
    ],
    "exampleHanzi": "苹果多少钱？",
    "examplePinyin": "Píngguǒ duōshao qián?",
    "exampleRu": "Сколько стоят яблоки?"
  },
  {
    "id": "hz-679c",
    "hanzi": "果",
    "pinyin": "guǒ",
    "tone": "3",
    "translation": "Плод, результат",
    "additional": [
      "Плод",
      "результат"
    ],
    "english": [
      "fruit",
      "result"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": true,
    "meanings": [
      "Плод, результат"
    ],
    "exampleHanzi": "苹果多少钱？",
    "examplePinyin": "Píngguǒ duōshao qián?",
    "exampleRu": "Сколько стоят яблоки?"
  },
  {
    "id": "hz-524d",
    "hanzi": "前",
    "pinyin": "qián",
    "tone": "2",
    "translation": "Перед, раньше",
    "additional": [
      "Перед",
      "раньше"
    ],
    "english": [
      "before",
      "front"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": true,
    "meanings": [
      "Перед, раньше"
    ],
    "exampleHanzi": "前面有一家商店。",
    "examplePinyin": "Qiánmian yǒu yì jiā shāngdiàn.",
    "exampleRu": "Впереди магазин."
  },
  {
    "id": "hz-8ba4",
    "hanzi": "认",
    "pinyin": "rèn",
    "tone": "4",
    "translation": "Узнавать, признавать",
    "additional": [
      "Узнавать",
      "признавать"
    ],
    "english": [
      "recognize",
      "admit"
    ],
    "aliases": [],
    "partOfSpeech": "глагол",
    "hsk": null,
    "component": true,
    "meanings": [
      "Узнавать, признавать"
    ],
    "exampleHanzi": "认识你很高兴。",
    "examplePinyin": "Rènshi nǐ hěn gāoxìng.",
    "exampleRu": "Очень приятно с тобой познакомиться."
  },
  {
    "id": "hz-8bc6",
    "hanzi": "识",
    "pinyin": "shí",
    "tone": "2",
    "translation": "Знать, распознавать",
    "additional": [
      "Знать",
      "распознавать"
    ],
    "english": [
      "know",
      "recognize"
    ],
    "aliases": [],
    "partOfSpeech": "глагол",
    "hsk": null,
    "component": true,
    "meanings": [
      "Знать, распознавать"
    ],
    "exampleHanzi": "认识你很高兴。",
    "examplePinyin": "Rènshi nǐ hěn gāoxìng.",
    "exampleRu": "Очень приятно с тобой познакомиться."
  },
  {
    "id": "hz-5546",
    "hanzi": "商",
    "pinyin": "shāng",
    "tone": "1",
    "translation": "Торговля",
    "additional": [],
    "english": [
      "trade"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": true,
    "meanings": [
      "Торговля"
    ],
    "exampleHanzi": "前面有一家商店。",
    "examplePinyin": "Qiánmian yǒu yì jiā shāngdiàn.",
    "exampleRu": "Впереди магазин."
  },
  {
    "id": "hz-5e97",
    "hanzi": "店",
    "pinyin": "diàn",
    "tone": "4",
    "translation": "Магазин",
    "additional": [],
    "english": [
      "store",
      "shop"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": true,
    "meanings": [
      "Магазин"
    ],
    "exampleHanzi": "前面有一家商店。",
    "examplePinyin": "Qiánmian yǒu yì jiā shāngdiàn.",
    "exampleRu": "Впереди магазин."
  },
  {
    "id": "hz-5348",
    "hanzi": "午",
    "pinyin": "wǔ",
    "tone": "3",
    "translation": "Полдень",
    "additional": [],
    "english": [
      "noon"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": true,
    "meanings": [
      "Полдень"
    ],
    "exampleHanzi": "我上午六点起床。",
    "examplePinyin": "Wǒ shàngwǔ liù diǎn qǐchuáng.",
    "exampleRu": "Я встаю в шесть утра."
  },
  {
    "id": "hz-4ec0",
    "hanzi": "什",
    "pinyin": "shén",
    "tone": "2",
    "translation": "Компонент вопроса 什么",
    "additional": [],
    "english": [
      "what (in 什么)"
    ],
    "aliases": [],
    "partOfSpeech": "морфема",
    "hsk": null,
    "component": true,
    "meanings": [
      "Компонент вопроса 什么"
    ],
    "exampleHanzi": "你想买什么东西？",
    "examplePinyin": "Nǐ xiǎng mǎi shénme dōngxi?",
    "exampleRu": "Что ты хочешь купить?"
  },
  {
    "id": "hz-4e48",
    "hanzi": "么",
    "pinyin": "me",
    "tone": "5",
    "translation": "Частица в вопросительных словах",
    "additional": [],
    "english": [
      "particle"
    ],
    "aliases": [],
    "partOfSpeech": "частица",
    "hsk": null,
    "component": true,
    "meanings": [
      "Частица в вопросительных словах"
    ],
    "exampleHanzi": "你想买什么东西？",
    "examplePinyin": "Nǐ xiǎng mǎi shénme dōngxi?",
    "exampleRu": "Что ты хочешь купить?"
  },
  {
    "id": "hz-65f6",
    "hanzi": "时",
    "pinyin": "shí",
    "tone": "2",
    "translation": "Время, час",
    "additional": [
      "Время",
      "час"
    ],
    "english": [
      "time",
      "hour"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": true,
    "meanings": [
      "Время, час"
    ],
    "exampleHanzi": "你什么时候睡觉？",
    "examplePinyin": "Nǐ shénme shíhou shuìjiào?",
    "exampleRu": "Когда ты ложишься спать?"
  },
  {
    "id": "hz-5019",
    "hanzi": "候",
    "pinyin": "hòu",
    "tone": "4",
    "translation": "Ждать, пора",
    "additional": [
      "Ждать",
      "пора"
    ],
    "english": [
      "wait",
      "season"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": true,
    "meanings": [
      "Ждать, пора"
    ],
    "exampleHanzi": "你什么时候睡觉？",
    "examplePinyin": "Nǐ shénme shíhou shuìjiào?",
    "exampleRu": "Когда ты ложишься спать?"
  },
  {
    "id": "hz-7761",
    "hanzi": "睡",
    "pinyin": "shuì",
    "tone": "4",
    "translation": "Спать",
    "additional": [],
    "english": [
      "sleep"
    ],
    "aliases": [],
    "partOfSpeech": "глагол",
    "hsk": null,
    "component": true,
    "meanings": [
      "Спать"
    ],
    "exampleHanzi": "你什么时候睡觉？",
    "examplePinyin": "Nǐ shénme shíhou shuìjiào?",
    "exampleRu": "Когда ты ложишься спать?"
  },
  {
    "id": "hz-89c9",
    "hanzi": "觉",
    "pinyin": "jiào",
    "tone": "4",
    "translation": "Сон",
    "additional": [],
    "english": [
      "sleep"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": true,
    "meanings": [
      "Сон"
    ],
    "exampleHanzi": "你什么时候睡觉？",
    "examplePinyin": "Nǐ shénme shíhou shuìjiào?",
    "exampleRu": "Когда ты ложишься спать?"
  },
  {
    "id": "hz-540c",
    "hanzi": "同",
    "pinyin": "tóng",
    "tone": "2",
    "translation": "Одинаковый, вместе",
    "additional": [
      "Одинаковый",
      "вместе"
    ],
    "english": [
      "same",
      "together"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": true,
    "meanings": [
      "Одинаковый, вместе"
    ],
    "exampleHanzi": "三个同学来我家。",
    "examplePinyin": "Sān ge tóngxué lái wǒ jiā.",
    "exampleRu": "Ко мне домой приходят три одноклассника."
  },
  {
    "id": "hz-4eec",
    "hanzi": "们",
    "pinyin": "men",
    "tone": "5",
    "translation": "Показатель множественного числа",
    "additional": [],
    "english": [
      "plural marker"
    ],
    "aliases": [],
    "partOfSpeech": "частица",
    "hsk": null,
    "component": true,
    "meanings": [
      "Показатель множественного числа"
    ],
    "exampleHanzi": "我们一起学习汉语。",
    "examplePinyin": "Wǒmen yìqǐ xuéxí Hànyǔ.",
    "exampleRu": "Мы вместе изучаем китайский."
  },
  {
    "id": "hz-559c",
    "hanzi": "喜",
    "pinyin": "xǐ",
    "tone": "3",
    "translation": "Радоваться, любить",
    "additional": [
      "Радоваться",
      "любить"
    ],
    "english": [
      "joy",
      "like"
    ],
    "aliases": [],
    "partOfSpeech": "глагол",
    "hsk": null,
    "component": true,
    "meanings": [
      "Радоваться, любить"
    ],
    "exampleHanzi": "我喜欢吃米饭和菜。",
    "examplePinyin": "Wǒ xǐhuan chī mǐfàn hé cài.",
    "exampleRu": "Я люблю есть рис с овощами."
  },
  {
    "id": "hz-6b22",
    "hanzi": "欢",
    "pinyin": "huān",
    "tone": "1",
    "translation": "Радость",
    "additional": [],
    "english": [
      "joy"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": true,
    "meanings": [
      "Радость"
    ],
    "exampleHanzi": "我喜欢吃米饭和菜。",
    "examplePinyin": "Wǒ xǐhuan chī mǐfàn hé cài.",
    "exampleRu": "Я люблю есть рис с овощами."
  },
  {
    "id": "hz-96e8",
    "hanzi": "雨",
    "pinyin": "yǔ",
    "tone": "3",
    "translation": "Дождь",
    "additional": [],
    "english": [
      "rain"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": true,
    "meanings": [
      "Дождь"
    ],
    "exampleHanzi": "下雨了。",
    "examplePinyin": "Xià yǔ le.",
    "exampleRu": "Начался дождь."
  },
  {
    "id": "hz-5148",
    "hanzi": "先",
    "pinyin": "xiān",
    "tone": "1",
    "translation": "Сначала, раньше",
    "additional": [
      "Сначала",
      "раньше"
    ],
    "english": [
      "first"
    ],
    "aliases": [],
    "partOfSpeech": "наречие",
    "hsk": null,
    "component": true,
    "meanings": [
      "Сначала, раньше"
    ],
    "exampleHanzi": "王先生，再见！",
    "examplePinyin": "Wáng xiānsheng, zàijiàn!",
    "exampleRu": "До свидания, господин Ван!"
  },
  {
    "id": "hz-751f",
    "hanzi": "生",
    "pinyin": "shēng",
    "tone": "1",
    "translation": "Рождаться, ученик",
    "additional": [
      "Рождаться",
      "ученик"
    ],
    "english": [
      "be born",
      "student"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": true,
    "meanings": [
      "Рождаться, ученик"
    ],
    "exampleHanzi": "王先生，再见！",
    "examplePinyin": "Wáng xiānsheng, zàijiàn!",
    "exampleRu": "До свидания, господин Ван!"
  },
  {
    "id": "hz-73b0",
    "hanzi": "现",
    "pinyin": "xiàn",
    "tone": "4",
    "translation": "Настоящий, появляться",
    "additional": [
      "Настоящий",
      "появляться"
    ],
    "english": [
      "present",
      "appear"
    ],
    "aliases": [],
    "partOfSpeech": "морфема",
    "hsk": null,
    "component": true,
    "meanings": [
      "Настоящий, появляться"
    ],
    "exampleHanzi": "我现在想喝水。",
    "examplePinyin": "Wǒ xiànzài xiǎng hē shuǐ.",
    "exampleRu": "Я сейчас хочу пить."
  },
  {
    "id": "hz-59d0",
    "hanzi": "姐",
    "pinyin": "jiě",
    "tone": "3",
    "translation": "Старшая сестра",
    "additional": [],
    "english": [
      "older sister"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": true,
    "meanings": [
      "Старшая сестра"
    ],
    "exampleHanzi": "李小姐，你好！",
    "examplePinyin": "Lǐ xiǎojiě, nǐ hǎo!",
    "exampleRu": "Здравствуйте, госпожа Ли!"
  },
  {
    "id": "hz-8c22",
    "hanzi": "谢",
    "pinyin": "xiè",
    "tone": "4",
    "translation": "Благодарить",
    "additional": [],
    "english": [
      "thank"
    ],
    "aliases": [],
    "partOfSpeech": "глагол",
    "hsk": null,
    "component": true,
    "meanings": [
      "Благодарить"
    ],
    "exampleHanzi": "谢谢！不客气！",
    "examplePinyin": "Xièxie! Bú kèqi!",
    "exampleRu": "Спасибо! Не за что!"
  },
  {
    "id": "hz-661f",
    "hanzi": "星",
    "pinyin": "xīng",
    "tone": "1",
    "translation": "Звезда",
    "additional": [],
    "english": [
      "star"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": true,
    "meanings": [
      "Звезда"
    ],
    "exampleHanzi": "一个星期有七天。",
    "examplePinyin": "Yí ge xīngqī yǒu qī tiān.",
    "exampleRu": "В неделе семь дней."
  },
  {
    "id": "hz-671f",
    "hanzi": "期",
    "pinyin": "qī",
    "tone": "1",
    "translation": "Срок, период",
    "additional": [
      "Срок",
      "период"
    ],
    "english": [
      "period"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": true,
    "meanings": [
      "Срок, период"
    ],
    "exampleHanzi": "一个星期有七天。",
    "examplePinyin": "Yí ge xīngqī yǒu qī tiān.",
    "exampleRu": "В неделе семь дней."
  },
  {
    "id": "hz-4e60",
    "hanzi": "习",
    "pinyin": "xí",
    "tone": "2",
    "translation": "Упражняться, учиться",
    "additional": [
      "Упражняться",
      "учиться"
    ],
    "english": [
      "practice",
      "learn"
    ],
    "aliases": [],
    "partOfSpeech": "глагол",
    "hsk": null,
    "component": true,
    "meanings": [
      "Упражняться, учиться"
    ],
    "exampleHanzi": "我们一起学习汉语。",
    "examplePinyin": "Wǒmen yìqǐ xuéxí Hànyǔ.",
    "exampleRu": "Мы вместе изучаем китайский."
  },
  {
    "id": "hz-6821",
    "hanzi": "校",
    "pinyin": "xiào",
    "tone": "4",
    "translation": "Школа",
    "additional": [],
    "english": [
      "school"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": true,
    "meanings": [
      "Школа"
    ],
    "exampleHanzi": "火车站在学校后面。",
    "examplePinyin": "Huǒchēzhàn zài xuéxiào hòumian.",
    "exampleRu": "Вокзал находится за школой."
  },
  {
    "id": "hz-8863",
    "hanzi": "衣",
    "pinyin": "yī",
    "tone": "1",
    "translation": "Одежда",
    "additional": [],
    "english": [
      "clothes"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": true,
    "meanings": [
      "Одежда"
    ],
    "exampleHanzi": "这件衣服很漂亮。",
    "examplePinyin": "Zhè jiàn yīfu hěn piàoliang.",
    "exampleRu": "Эта одежда очень красивая."
  },
  {
    "id": "hz-670d",
    "hanzi": "服",
    "pinyin": "fú",
    "tone": "2",
    "translation": "Одежда, служить",
    "additional": [
      "Одежда",
      "служить"
    ],
    "english": [
      "clothing",
      "serve"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": true,
    "meanings": [
      "Одежда, служить"
    ],
    "exampleHanzi": "这件衣服很漂亮。",
    "examplePinyin": "Zhè jiàn yīfu hěn piàoliang.",
    "exampleRu": "Эта одежда очень красивая."
  },
  {
    "id": "hz-533b",
    "hanzi": "医",
    "pinyin": "yī",
    "tone": "1",
    "translation": "Медицина, лечить",
    "additional": [
      "Медицина",
      "лечить"
    ],
    "english": [
      "medicine",
      "treat"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": true,
    "meanings": [
      "Медицина, лечить"
    ],
    "exampleHanzi": "她的女儿是医生。",
    "examplePinyin": "Tā de nǚ'ér shì yīshēng.",
    "exampleRu": "Её дочь — врач."
  },
  {
    "id": "hz-9662",
    "hanzi": "院",
    "pinyin": "yuàn",
    "tone": "4",
    "translation": "Двор, учреждение",
    "additional": [
      "Двор",
      "учреждение"
    ],
    "english": [
      "courtyard",
      "institution"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": true,
    "meanings": [
      "Двор, учреждение"
    ],
    "exampleHanzi": "医生在医院工作。",
    "examplePinyin": "Yīshēng zài yīyuàn gōngzuò.",
    "exampleRu": "Врач работает в больнице."
  },
  {
    "id": "hz-6905",
    "hanzi": "椅",
    "pinyin": "yǐ",
    "tone": "3",
    "translation": "Стул",
    "additional": [],
    "english": [
      "chair"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": true,
    "meanings": [
      "Стул"
    ],
    "exampleHanzi": "这里有四把椅子。",
    "examplePinyin": "Zhèlǐ yǒu sì bǎ yǐzi.",
    "exampleRu": "Здесь четыре стула."
  },
  {
    "id": "hz-518d",
    "hanzi": "再",
    "pinyin": "zài",
    "tone": "4",
    "translation": "Снова",
    "additional": [],
    "english": [
      "again"
    ],
    "aliases": [],
    "partOfSpeech": "наречие",
    "hsk": null,
    "component": true,
    "meanings": [
      "Снова"
    ],
    "exampleHanzi": "王先生，再见！",
    "examplePinyin": "Wáng xiānsheng, zàijiàn!",
    "exampleRu": "До свидания, господин Ван!"
  },
  {
    "id": "hz-600e",
    "hanzi": "怎",
    "pinyin": "zěn",
    "tone": "3",
    "translation": "Как",
    "additional": [],
    "english": [
      "how"
    ],
    "aliases": [],
    "partOfSpeech": "морфема",
    "hsk": null,
    "component": true,
    "meanings": [
      "Как"
    ],
    "exampleHanzi": "这个字怎么写？",
    "examplePinyin": "Zhège zì zěnme xiě?",
    "exampleRu": "Как пишется этот иероглиф?"
  },
  {
    "id": "hz-6837",
    "hanzi": "样",
    "pinyin": "yàng",
    "tone": "4",
    "translation": "Вид, образец",
    "additional": [
      "Вид",
      "образец"
    ],
    "english": [
      "appearance",
      "sample"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": true,
    "meanings": [
      "Вид, образец"
    ],
    "exampleHanzi": "北京的天气怎么样？",
    "examplePinyin": "Běijīng de tiānqì zěnmeyàng?",
    "exampleRu": "Какая погода в Пекине?"
  },
  {
    "id": "hz-684c",
    "hanzi": "桌",
    "pinyin": "zhuō",
    "tone": "1",
    "translation": "Стол",
    "additional": [],
    "english": [
      "table"
    ],
    "aliases": [],
    "partOfSpeech": "существительное",
    "hsk": null,
    "component": true,
    "meanings": [
      "Стол"
    ],
    "exampleHanzi": "桌子上有水果。",
    "examplePinyin": "Zhuōzi shàng yǒu shuǐguǒ.",
    "exampleRu": "На столе лежат фрукты."
  },
  {
    "id": "hz-6628",
    "hanzi": "昨",
    "pinyin": "zuó",
    "tone": "2",
    "translation": "Вчерашний",
    "additional": [],
    "english": [
      "yesterday"
    ],
    "aliases": [],
    "partOfSpeech": "морфема",
    "hsk": null,
    "component": true,
    "meanings": [
      "Вчерашний"
    ],
    "exampleHanzi": "我昨天看了一部电影。",
    "examplePinyin": "Wǒ zuótiān kàn le yí bù diànyǐng.",
    "exampleRu": "Вчера я посмотрел фильм."
  }
];
