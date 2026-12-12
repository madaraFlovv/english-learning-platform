export type TopicReferenceExample = { english: string; russian: string; note?: string };
export type TopicReferenceSection = { title: string; explanation: string; examples: TopicReferenceExample[]; tip?: string };
export type TopicReference = { introduction: string; sections: TopicReferenceSection[] };

const section = (title: string, explanation: string, examples: TopicReferenceExample[], tip?: string): TopicReferenceSection => ({ title, explanation, examples, tip });

export const topicReference: Record<string, TopicReference> = {
  "a1-getting-started": {
    introduction: "Базовые фразы для знакомства, приветствий и рассказа о себе. На этом этапе важно научиться строить короткие понятные предложения.",
    sections: [
      section("Приветствия и знакомство", "Hello и Hi используются для приветствия. Чтобы представиться, скажи My name is… или I'm…. Вежливые фразы помогают начать и закончить разговор.", [{english:"Hi! My name is Alex.",russian:"Привет! Меня зовут Алекс."},{english:"Nice to meet you.",russian:"Приятно познакомиться."},{english:"Where are you from?",russian:"Откуда ты?"}]),
      section("Местоимения и to be", "I, you, he, she, it, we, they заменяют существительные. Глагол to be в настоящем времени имеет формы am, is, are. Возраст тоже выражается через to be.", [{english:"I am a student.",russian:"Я ученик."},{english:"She is my friend.",russian:"Она моя подруга."},{english:"They are sixteen.",russian:"Им шестнадцать лет."}], "Сокращения: I'm, you're, he's, she's, we're, they're. Отрицание: is not / isn't."),
      section("Личная информация и даты", "Для рассказа о себе используй I live in…, I speak…, I like…. Дни недели и месяцы пишутся с заглавной буквы. Для дат часто используют порядковые числительные.", [{english:"I live in Warsaw.",russian:"Я живу в Варшаве."},{english:"My birthday is on the fifth of May.",russian:"Мой день рождения пятого мая."}])
    ]
  },
  "a1-present-simple": {
    introduction: "Present Simple описывает привычки, регулярные действия, факты и постоянные состояния. Это основное время для рассказа о повседневной жизни.",
    sections: [
      section("Когда используется Present Simple", "Время подходит для привычек, расписаний, фактов и того, что обычно является правдой. Частые маркеры: every day, usually, often, sometimes, never.", [{english:"I study English every day.",russian:"Я изучаю английский каждый день."},{english:"Water boils at 100°C.",russian:"Вода кипит при 100°C."}]),
      section("Утверждения и окончание -s", "С I, you, we, they используется начальная форма глагола. С he, she, it обычно добавляется -s или -es: work → works, watch → watches, study → studies.", [{english:"We play tennis on Saturdays.",russian:"Мы играем в теннис по субботам."},{english:"He watches TV in the evening.",russian:"Он смотрит телевизор вечером."}], "После does и doesn't основной глагол всегда возвращается к начальной форме."),
      section("Вопросы и отрицания", "Используй do/does для вопросов и don't/doesn't для отрицаний. Вопрос строится так: Do/Does + подлежащее + глагол.", [{english:"Do you like music?",russian:"Тебе нравится музыка?"},{english:"She doesn't drink coffee.",russian:"Она не пьёт кофе."}]),
      section("Наречия частотности", "Always, usually, often, sometimes, rarely и never показывают, как часто происходит действие. Обычно они стоят перед смысловым глаголом, но после to be.", [{english:"I usually get up at seven.",russian:"Я обычно встаю в семь."},{english:"He is never late.",russian:"Он никогда не опаздывает."}])
    ]
  },
  "a1-questions-negatives": {
    introduction: "Вопросы и отрицания помогают уточнять информацию и строить диалог. В английском особенно важен порядок слов.",
    sections: [
      section("Do и does", "В Present Simple общий вопрос начинается с do или does. Does используется с he, she, it; после него смысловой глагол стоит в начальной форме.", [{english:"Do you speak English?",russian:"Ты говоришь по-английски?"},{english:"Does he work here?",russian:"Он здесь работает?"}], "Does she likes? — неверно. Does she like? — верно."),
      section("Don't и doesn't", "Для отрицания поставь don't или doesn't перед основным глаголом. Не добавляй окончание -s к глаголу после doesn't.", [{english:"We don't watch TV in the morning.",russian:"Мы не смотрим телевизор утром."},{english:"My brother doesn't eat meat.",russian:"Мой брат не ест мясо."}]),
      section("Question words", "What — что, where — где, when — когда, who — кто, why — почему, how — как. После вопросительного слова обычно идёт вспомогательный глагол.", [{english:"Where do you live?",russian:"Где ты живёшь?"},{english:"Why does she study English?",russian:"Почему она изучает английский?"}])
    ]
  },
  "a1-everyday-vocabulary": {
    introduction: "Повседневная лексика помогает говорить о распорядке дня, семье, еде и привычных делах. Слова полезнее запоминать в коротких выражениях.",
    sections: [
      section("Daily routine", "Для описания дня пригодятся get up, have breakfast, go to school, do homework, have dinner и go to bed. Такие действия обычно описываются в Present Simple.", [{english:"I have breakfast at eight.",russian:"Я завтракаю в восемь."},{english:"She does her homework after school.",russian:"Она делает домашнее задание после школы."}]),
      section("Family and food", "Основные слова о семье: parents, mother, father, sister, brother, cousin. Для еды используй названия продуктов и вежливые фразы I'd like… или Can I have…?", [{english:"My younger sister is funny.",russian:"Моя младшая сестра весёлая."},{english:"I'd like a cup of tea, please.",russian:"Я бы хотел чашку чая, пожалуйста."}])
    ]
  },
  "a2-past-simple": {
    introduction: "Past Simple используется для завершённых действий в прошлом. Часто встречаются yesterday, last week, two days ago и указания конкретного года.",
    sections: [
      section("Правильные глаголы", "У правильных глаголов прошедшая форма обычно образуется добавлением -ed: work → worked. Если глагол заканчивается на согласную + y, y меняется на ied: study → studied.", [{english:"She watched a film last night.",russian:"Вчера вечером она посмотрела фильм."},{english:"We studied for the test.",russian:"Мы готовились к контрольной."}]),
      section("Неправильные глаголы", "Неправильные глаголы имеют особую форму, которую нужно запоминать: go → went, see → saw, buy → bought, have → had.", [{english:"He went home early.",russian:"Он рано пошёл домой."},{english:"I saw this film last year.",russian:"Я видел этот фильм в прошлом году."}]),
      section("Вопросы и отрицания", "В вопросах используется Did + подлежащее + начальная форма глагола. В отрицаниях — didn't + начальная форма. После did/didn't не ставится вторая форма.", [{english:"Did you call me?",russian:"Ты мне звонил?"},{english:"She didn't come to class.",russian:"Она не пришла на занятие."}])
    ]
  },
  "a2-future": {
    introduction: "Для будущего часто используются will и be going to. Выбор зависит от того, говорим ли мы о спонтанном решении, обещании, прогнозе или заранее намеченном плане.",
    sections: [
      section("Will", "Will часто используется для решений, принятых в момент разговора, обещаний, предложений и прогнозов, основанных на мнении.", [{english:"I'll help you with your homework.",russian:"Я помогу тебе с домашним заданием."},{english:"I think it will rain tomorrow.",russian:"Думаю, завтра будет дождь."}]),
      section("Be going to", "Am/is/are going to + глагол используется для намерений и заранее существующих планов, а также для прогнозов с видимыми основаниями.", [{english:"We're going to visit Rome in June.",russian:"Мы собираемся посетить Рим в июне."},{english:"Look at those clouds! It's going to rain.",russian:"Посмотри на облака! Сейчас пойдёт дождь."}]),
      section("Как выбрать форму", "Если решение появилось прямо сейчас, обычно подходит will. Если план существовал заранее, чаще используется going to. Контекст важнее механического правила.", [{english:"The phone is ringing. I'll answer it.",russian:"Телефон звонит. Я отвечу."},{english:"I've bought the tickets. We're going to travel tomorrow.",russian:"Я купил билеты. Завтра мы отправляемся в поездку."}])
    ]
  },
  "a2-nouns-quantifiers": {
    introduction: "Исчисляемые существительные можно посчитать поштучно, а неисчисляемые обозначают вещества, материалы или абстрактные понятия. От этого зависит выбор слов количества.",
    sections: [
      section("Countable и uncountable nouns", "Исчисляемые существительные имеют единственное и множественное число: a book — books. Неисчисляемые обычно не имеют множественного числа: water, information, advice.", [{english:"There are three apples on the table.",russian:"На столе три яблока."},{english:"I need some information.",russian:"Мне нужна информация."}], "Говори a piece of advice, но не an advice; some information, но не informations."),
      section("Some и any", "Some часто используется в утверждениях, any — в вопросах и отрицаниях. В предложениях и просьбах some также возможно.", [{english:"We have some milk.",russian:"У нас есть немного молока."},{english:"Do you have any questions?",russian:"У тебя есть вопросы?"}]),
      section("Much, many и a lot of", "Many употребляется с исчисляемыми существительными во множественном числе, much — с неисчисляемыми. A lot of подходит для обоих типов.", [{english:"How many books do you have?",russian:"Сколько у тебя книг?"},{english:"How much time do we have?",russian:"Сколько у нас времени?"}])
    ]
  },
  "a2-comparisons": {
    introduction: "Сравнительные конструкции помогают описывать различия и сходства. Выбор формы зависит от длины прилагательного.",
    sections: [
      section("Comparative adjectives", "Короткие прилагательные обычно получают -er: small → smaller. Перед длинными чаще ставится more: interesting → more interesting. После формы часто используется than.", [{english:"This book is cheaper than that one.",russian:"Эта книга дешевле той."},{english:"English is more interesting than I expected.",russian:"Английский интереснее, чем я ожидал."}]),
      section("Superlative adjectives", "Превосходная степень показывает самый высокий признак в группе. Короткие прилагательные получают -est, длинные — most. Обычно используется the.", [{english:"It is the tallest building in the city.",russian:"Это самое высокое здание в городе."},{english:"This is the most useful app on my phone.",russian:"Это самое полезное приложение на моём телефоне."}]),
      section("As…as", "As + прилагательное + as показывает равенство признака. Not as…as означает, что один объект уступает другому по этому признаку.", [{english:"My room is as big as yours.",russian:"Моя комната такая же большая, как твоя."},{english:"This task isn't as difficult as the previous one.",russian:"Это задание не такое сложное, как предыдущее."}])
    ]
  },
  "b1-present-perfect": {
    introduction: "Present Perfect связывает прошлое с настоящим. Он используется для жизненного опыта, недавних событий и ситуаций, которые начались раньше и всё ещё актуальны.",
    sections: [
      section("Форма и значение", "Present Perfect строится как have/has + третья форма глагола. Важен результат или связь события с настоящим, а не конкретное завершённое время в прошлом.", [{english:"I have finished my homework.",russian:"Я закончил домашнее задание."},{english:"She has lost her keys.",russian:"Она потеряла ключи."}]),
      section("Ever, never, just, already, yet", "Ever часто встречается в вопросах об опыте, never — в утверждении с отрицательным смыслом, just — только что, already — уже, yet — уже/ещё в вопросах и отрицаниях.", [{english:"Have you ever been to Spain?",russian:"Ты когда-нибудь был в Испании?"},{english:"I've just arrived.",russian:"Я только что приехал."},{english:"We haven't started yet.",russian:"Мы ещё не начали."}]),
      section("For и since", "For указывает продолжительность периода, since — точку его начала. Эти слова часто используются, когда ситуация продолжается до настоящего момента.", [{english:"I've lived here for three years.",russian:"Я живу здесь три года."},{english:"She has known him since 2020.",russian:"Она знает его с 2020 года."}])
    ]
  },
  "b1-past-continuous": {
    introduction: "Past Continuous описывает действие, которое было в процессе в определённый момент прошлого. Часто оно служит фоном для другого, более короткого события.",
    sections: [
      section("Форма Past Continuous", "Время образуется с was/were + глагол-ing. Используется для действия в процессе в конкретный момент прошлого или для описания фона истории.", [{english:"At eight yesterday, I was doing my homework.",russian:"Вчера в восемь я делал домашнее задание."},{english:"The sun was shining.",russian:"Светило солнце."}]),
      section("Прерванное действие", "Длительное действие часто выражается Past Continuous, а короткое событие, которое его прерывает, — Past Simple. Для связи используются when и while.", [{english:"I was sleeping when you called.",russian:"Я спал, когда ты позвонил."},{english:"While we were walking, it started to rain.",russian:"Пока мы гуляли, начался дождь."}]),
      section("While и when", "While обычно вводит процесс или длительное действие. When часто вводит событие в определённый момент. Это полезная подсказка, а не абсолютное правило.", [{english:"She was reading while I was cooking.",russian:"Она читала, пока я готовил."}])
    ]
  },
  "b1-modal-verbs": {
    introduction: "Модальные глаголы выражают способность, возможность, разрешение, обязанность, совет и вероятность. После большинства из них используется начальная форма глагола без to.",
    sections: [
      section("Can и could", "Can выражает способность, разрешение или общую возможность. Could часто обозначает способность в прошлом, вежливую просьбу или менее уверенную возможность.", [{english:"I can speak two languages.",russian:"Я умею говорить на двух языках."},{english:"Could you help me, please?",russian:"Не могли бы вы мне помочь?"}]),
      section("Must и have to", "Must часто выражает сильную необходимость или правило. Have to подчёркивает внешнюю обязанность. Mustn't означает запрет, don't have to — отсутствие необходимости.", [{english:"You must wear a seat belt.",russian:"Ты обязан пристегнуть ремень."},{english:"You don't have to come early.",russian:"Тебе не обязательно приходить рано."},{english:"You mustn't use your phone here.",russian:"Здесь запрещено пользоваться телефоном."}]),
      section("Should и ought to", "Should и ought to используются для совета и рекомендации. Они слабее, чем must, и не выражают строгую обязанность.", [{english:"You should get more sleep.",russian:"Тебе стоит больше спать."},{english:"We ought to check the details.",russian:"Нам следует проверить детали."}])
    ]
  },
  "b1-conditionals": {
    introduction: "Условные предложения описывают связь между условием и результатом. На уровне B1 важно различать Zero и First Conditional.",
    sections: [
      section("Zero Conditional", "Используется для фактов, закономерностей и ситуаций, результат которых повторяется. В обеих частях часто стоит Present Simple.", [{english:"If you heat ice, it melts.",russian:"Если нагреть лёд, он тает."},{english:"When I am tired, I go to bed early.",russian:"Когда я устаю, я рано ложусь спать."}]),
      section("First Conditional", "Описывает реальную или возможную ситуацию в будущем. В части с if обычно используется Present Simple, а в главной — will + начальная форма глагола.", [{english:"If it rains, we will stay at home.",russian:"Если пойдёт дождь, мы останемся дома."},{english:"I'll call you if I have time.",russian:"Я позвоню тебе, если у меня будет время."}], "После if обычно не ставится will, если речь о будущем условии."),
      section("Unless", "Unless означает «если не» и часто заменяет if…not. Следи, чтобы не добавлять лишнее отрицание.", [{english:"Unless you hurry, you'll miss the bus.",russian:"Если ты не поторопишься, опоздаешь на автобус."}])
    ]
  },
  "b2-perfect-tenses": {
    introduction: "Perfect tenses показывают, как одно действие соотносится с другим моментом времени. Важно понимать точку отсчёта и то, что именно подчёркивает говорящий.",
    sections: [
      section("Past Perfect", "Had + Past Participle обозначает действие, которое завершилось до другого момента или события в прошлом.", [{english:"By the time we arrived, the film had started.",russian:"К тому времени, как мы приехали, фильм уже начался."}]),
      section("Present Perfect Continuous", "Have/has been + глагол-ing подчёркивает длительность или процесс, который начался в прошлом и продолжается сейчас либо только что закончился.", [{english:"I've been studying for three hours.",russian:"Я занимаюсь уже три часа."},{english:"It has been raining all morning.",russian:"Дождь идёт всё утро."}]),
      section("Perfect Simple или Continuous", "Perfect Simple чаще подчёркивает результат или количество, Continuous — длительность и процесс. Глаголы состояния обычно не используются в Continuous.", [{english:"I've written three emails.",russian:"Я написал три письма."},{english:"I've been writing emails all morning.",russian:"Я всё утро пишу письма."}])
    ]
  },
  "b2-conditionals": {
    introduction: "Продвинутые условные конструкции позволяют рассуждать о воображаемых ситуациях, несбывшемся прошлом и смешанных временных связях.",
    sections: [
      section("Second Conditional", "Используется для воображаемых или маловероятных ситуаций в настоящем и будущем. Схема: if + Past Simple, would + начальная форма глагола.", [{english:"If I had more time, I would learn Italian.",russian:"Если бы у меня было больше времени, я бы выучил итальянский."}]),
      section("Third Conditional", "Описывает нереальное условие в прошлом и воображаемый результат. Схема: if + Past Perfect, would have + Past Participle.", [{english:"If we had left earlier, we would have caught the train.",russian:"Если бы мы вышли раньше, то успели бы на поезд."}]),
      section("Mixed Conditionals", "Связывают разные временные планы: прошлое условие может объяснять настоящее состояние или наоборот.", [{english:"If I had studied medicine, I would be a doctor now.",russian:"Если бы я изучал медицину, сейчас я был бы врачом."}])
    ]
  },
  "b2-reported-speech": {
    introduction: "Reported Speech используется, когда мы передаём чужие слова не дословно. Могут меняться местоимения, времена и указатели времени и места.",
    sections: [
      section("Передача утверждений", "После say или tell можно передать утверждение через that. Если глагол сообщения стоит в прошедшем времени, часто происходит сдвиг времён: Present Simple → Past Simple, will → would.", [{english:"She said that she was tired.",russian:"Она сказала, что устала."},{english:"He said he would call me.",russian:"Он сказал, что позвонит мне."}]),
      section("Косвенные вопросы", "В косвенном вопросе сохраняется порядок слов обычного утверждения. Do/does/did обычно исчезают. Вопрос без вопросительного слова вводится через if или whether.", [{english:"She asked where I lived.",russian:"Она спросила, где я живу."},{english:"He asked if I was ready.",russian:"Он спросил, готов ли я."}]),
      section("Просьбы и приказы", "Для передачи просьб и приказов используются tell/ask + объект + to-infinitive. Отрицание строится с not to.", [{english:"The teacher told us to be quiet.",russian:"Учитель велел нам вести себя тихо."},{english:"She asked me not to be late.",russian:"Она попросила меня не опаздывать."}])
    ]
  },
  "b2-passive-relative": {
    introduction: "Пассивный залог помогает сосредоточиться на действии или его результате, а relative clauses добавляют важную информацию о людях и предметах.",
    sections: [
      section("Passive Voice", "Пассив образуется с формой to be в нужном времени и Past Participle. Исполнитель действия может быть опущен, если он неизвестен или неважен.", [{english:"The bridge was built in 1998.",russian:"Мост был построен в 1998 году."},{english:"English is spoken in many countries.",russian:"На английском говорят во многих странах."}], "Исполнителя можно назвать через by: The book was written by Orwell."),
      section("Defining relative clauses", "Определительные придаточные уточняют, о ком или о чём идёт речь. Who используется для людей, which — для предметов, that — для обоих случаев. Запятые не нужны.", [{english:"The woman who lives next door is a doctor.",russian:"Женщина, которая живёт по соседству, — врач."},{english:"This is the laptop that I bought.",russian:"Это ноутбук, который я купил."}]),
      section("Non-defining relative clauses", "Неопределительные придаточные добавляют дополнительную информацию и отделяются запятыми. That в них обычно не используется.", [{english:"My brother, who lives in Prague, is a designer.",russian:"Мой брат, который живёт в Праге, — дизайнер."}])
    ]
  },
  "c1-advanced-structures": {
    introduction: "На уровне C1 грамматика помогает управлять акцентом, стилем и ритмом высказывания. Эти конструкции часто встречаются в формальной речи и продвинутом письме.",
    sections: [
      section("Inversion", "Инверсия меняет обычный порядок слов для усиления или формального эффекта. После отрицательных выражений в начале предложения вспомогательный глагол часто ставится перед подлежащим.", [{english:"Never have I seen such a view.",russian:"Никогда прежде я не видел такого вида."},{english:"Only then did I understand the problem.",russian:"Только тогда я понял проблему."}]),
      section("Cleft sentences", "Расщеплённые предложения выделяют важную часть сообщения. Частые модели: It is/was… that… и What… is….", [{english:"It was Anna who found the solution.",russian:"Именно Анна нашла решение."},{english:"What I need is more time.",russian:"То, что мне нужно, — это больше времени."}]),
      section("Ellipsis и substitution", "Ellipsis позволяет опускать понятные из контекста слова. Substitution заменяет повторяющуюся часть с помощью one, ones, do, so или not.", [{english:"I can play the guitar, and my sister can too.",russian:"Я умею играть на гитаре, и моя сестра тоже."}])
    ]
  },
  "c1-advanced-modals": {
    introduction: "Продвинутые модальные конструкции помогают выражать степень уверенности, делать выводы о настоящем и прошлом и аккуратно оценивать события.",
    sections: [
      section("Выводы о настоящем", "Must выражает почти уверенный вывод, might/may/could — возможность, can't — уверенность в невозможности. Выбор зависит от силы оснований.", [{english:"She must be at work; her car is outside.",russian:"Должно быть, она на работе: её машина снаружи."},{english:"He might be busy right now.",russian:"Возможно, он сейчас занят."}]),
      section("Выводы о прошлом", "Для предположений о прошлом используется modal verb + have + Past Participle: must have, may have, might have, can't have.", [{english:"They must have forgotten the meeting.",russian:"Должно быть, они забыли о встрече."},{english:"She can't have said that.",russian:"Не может быть, чтобы она это сказала."}]),
      section("Should have и could have", "Should have часто выражает сожаление или критику о прошлом. Could have указывает на упущенную возможность, would have — на предполагаемый результат при другом условии.", [{english:"You should have told me earlier.",russian:"Тебе следовало сказать мне раньше."},{english:"We could have taken a taxi.",russian:"Мы могли бы взять такси."}])
    ]
  },
  "c1-nuanced-language": {
    introduction: "Продвинутая лексика — это не только редкие слова. Важно выбирать естественные сочетания, понимать переносный смысл и учитывать формальность ситуации.",
    sections: [
      section("Collocations", "Collocations — устойчивые сочетания, которые носители языка обычно употребляют вместе. Запоминай их целиком: make a decision, take responsibility, highly unlikely.", [{english:"We need to make a decision.",russian:"Нам нужно принять решение."},{english:"The proposal is highly unlikely to succeed.",russian:"Маловероятно, что предложение будет успешным."}]),
      section("Idioms", "Идиомы имеют значение, которое не всегда можно понять по отдельным словам. Используй их с учётом контекста и не перегружай ими формальные тексты.", [{english:"Let's get the ball rolling.",russian:"Давайте начнём."},{english:"It cost me an arm and a leg.",russian:"Это обошлось мне очень дорого."}]),
      section("Register and style", "Register — степень формальности языка. В письме другу подходят сокращения и разговорные выражения, а в академическом тексте лучше выбирать нейтральные и точные формулировки.", [{english:"Informal: Thanks for getting back to me.",russian:"Неформально: Спасибо, что ответил."},{english:"Formal: Thank you for your response.",russian:"Формально: Благодарю за ваш ответ."}])
    ]
  },
  "c1-academic-english": {
    introduction: "Академический и профессиональный английский нужен для ясного изложения сложных идей, аргументации и аккуратного обозначения степени уверенности.",
    sections: [
      section("Структура аргумента", "Сильный аргумент обычно включает тезис, объяснение, доказательство или пример и вывод. Полезно заранее обозначать ход мысли и связывать абзацы логическими переходами.", [{english:"The main reason is that access to education remains unequal.",russian:"Главная причина заключается в том, что доступ к образованию остаётся неравным."}]),
      section("Linking devices", "Связующие выражения показывают отношение между идеями: however — противопоставление, therefore — следствие, moreover — добавление, whereas — контраст.", [{english:"The method is effective. However, it requires time.",russian:"Метод эффективен. Однако он требует времени."},{english:"The sample was small; therefore, the results should be treated cautiously.",russian:"Выборка была небольшой, поэтому к результатам следует относиться осторожно."}]),
      section("Hedging", "В академическом стиле избегают чрезмерно категоричных утверждений. May, might, appears to и is likely to помогают показать ограниченную уверенность и не преувеличивать выводы.", [{english:"The results suggest that the approach may be useful.",russian:"Результаты позволяют предположить, что этот подход может быть полезен."}])
    ]
  }
};