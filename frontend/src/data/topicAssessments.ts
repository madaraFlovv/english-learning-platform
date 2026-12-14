export type TopicAssessmentQuestion = {
  id: string;
  question: string;
  options: [string, string, string, string];
  correctAnswer: string;
  explanation: string;
};
type TopicAssessment = { topicId: string; questions: TopicAssessmentQuestion[] };

export const topicAssessments: TopicAssessment[] = [
  { topicId: "a1-getting-started", questions: [
    { id: "greet-1", question: "Choose the natural greeting for 9 a.m.", options: ["Good night", "Good morning", "Good evening", "Goodbye"], correctAnswer: "Good morning", explanation: "Good morning is used during the morning." },
    { id: "greet-2", question: "Complete: My name ___ Alex.", options: ["are", "am", "is", "be"], correctAnswer: "is", explanation: "Use is with he, she, it and singular nouns." },
,
    { id: "greet-3", question: "Choose the correct sentence.", options: ["She are from Spain.", "She is from Spain.", "She am from Spain.", "She be from Spain."], correctAnswer: "She is from Spain.", explanation: "С he, she и it используется форма is: She is from Spain — Она из Испании." },
    { id: "greet-4", question: "How do you politely ask someone’s name?", options: ["How old are you?", "Where are you?", "What is your name?", "Who are you from?"], correctAnswer: "What is your name?", explanation: "What is your name? — вежливый стандартный вопрос о имени собеседника." }
  ]},
  { topicId: "a1-present-simple", questions: [
    { id: "ps-1", question: "She ___ to school every day.", options: ["go", "goes", "going", "is go"], correctAnswer: "goes", explanation: "With he, she and it, add -s or -es in Present Simple." },
    { id: "ps-2", question: "Which sentence is correct?", options: ["He don't work.", "He doesn't works.", "He doesn't work.", "He not work."], correctAnswer: "He doesn't work.", explanation: "Use doesn't + the base form of the verb." },
,
    { id: "ps-3", question: "Choose the correct sentence about a habit.", options: ["They goes to work by bus.", "They go to work by bus.", "They going to work by bus.", "They does go to work by bus."], correctAnswer: "They go to work by bus.", explanation: "С they используется начальная форма глагола без окончания -s: they go." },
    { id: "ps-4", question: "Where does the frequency adverb usually go? “I ___ drink tea in the morning.”", options: ["usually", "am usually", "usually am", "do usually"], correctAnswer: "usually", explanation: "Наречие частотности обычно ставится перед смысловым глаголом: I usually drink tea." }
  ]},
  { topicId: "a1-questions-negatives", questions: [
    { id: "qn-1", question: "___ they live here?", options: ["Does", "Do", "Are", "Is"], correctAnswer: "Do", explanation: "Use do to form Present Simple questions with they." },
    { id: "qn-2", question: "Choose the correct question word: ___ is your birthday?", options: ["Who", "Where", "When", "Why"], correctAnswer: "When", explanation: "When asks about time or dates." },
,
    { id: "qn-3", question: "Choose the correct question.", options: ["Where you do live?", "Where does you live?", "Where do you live?", "Where are you live?"], correctAnswer: "Where do you live?", explanation: "Вопрос строится так: question word + do + subject + base verb." },
    { id: "qn-4", question: "Complete: He ___ like cold weather.", options: ["don't", "doesn't", "isn't", "aren't"], correctAnswer: "doesn't", explanation: "С he в Present Simple отрицание образуется с doesn't; основной глагол остаётся в начальной форме." }
  ]},
  { topicId: "a1-everyday-vocabulary", questions: [
    { id: "vocab-1", question: "Which word means «завтрак»?", options: ["Dinner", "Lunch", "Breakfast", "Snack"], correctAnswer: "Breakfast", explanation: "Breakfast is the first meal of the day." },
    { id: "vocab-2", question: "My mother's brother is my ___.", options: ["cousin", "uncle", "nephew", "grandfather"], correctAnswer: "uncle", explanation: "Your mother's or father's brother is your uncle." },
,
    { id: "vocab-3", question: "What does “get up” mean?", options: ["Ложиться спать", "Просыпаться и вставать", "Завтракать", "Идти домой"], correctAnswer: "Просыпаться и вставать", explanation: "Get up означает вставать с кровати после сна; wake up — просыпаться." },
    { id: "vocab-4", question: "Choose the correct word: “I have ___ at 7:30 in the morning.”", options: ["dinner", "supper", "breakfast", "lunch"], correctAnswer: "breakfast", explanation: "Breakfast — завтрак, первый приём пищи утром." }
  ]},
  { topicId: "a2-past-simple", questions: [
    { id: "past-1", question: "We ___ a film yesterday.", options: ["see", "saw", "seen", "seeing"], correctAnswer: "saw", explanation: "Saw is the Past Simple form of see." },
    { id: "past-2", question: "Choose the correct negative.", options: ["I didn't went.", "I don't went.", "I didn't go.", "I not go."], correctAnswer: "I didn't go.", explanation: "After didn't, use the base form of the verb." },
,
    { id: "past-3", question: "Last weekend, they ___ their grandparents.", options: ["visit", "visited", "visiting", "have visit"], correctAnswer: "visited", explanation: "Для правильного глагола visit форма Past Simple образуется добавлением -ed: visited." },
    { id: "past-4", question: "Choose the correct question in Past Simple.", options: ["Did she bought a new phone?", "Does she buy a new phone?", "Did she buy a new phone?", "Was she buy a new phone?"], correctAnswer: "Did she buy a new phone?", explanation: "После вспомогательного did смысловой глагол используется в начальной форме: buy, а не bought." }
  ]},
  { topicId: "a2-future", questions: [
    { id: "future-1", question: "Look at those clouds! It ___ rain.", options: ["will", "is going to", "did", "has"], correctAnswer: "is going to", explanation: "Going to is common for predictions based on present evidence." },
    { id: "future-2", question: "I think people ___ live longer in the future.", options: ["are", "did", "will", "have"], correctAnswer: "will", explanation: "Will is often used for predictions and opinions about the future." },
,
    { id: "future-3", question: "The phone is ringing. I ___ answer it.", options: ["am going", "will", "did", "have"], correctAnswer: "will", explanation: "Will часто используется для решения, которое принимается прямо в момент разговора." },
    { id: "future-4", question: "They have booked a hotel. They ___ stay in Rome next week.", options: ["are going to", "was", "did", "have"], correctAnswer: "are going to", explanation: "Заранее принятое намерение или план обычно выражается конструкцией be going to." }
  ]},
  { topicId: "a2-nouns-quantifiers", questions: [
    { id: "quant-1", question: "How ___ apples do we need?", options: ["much", "many", "any", "little"], correctAnswer: "many", explanation: "Use many with countable plural nouns." },
    { id: "quant-2", question: "There isn't ___ water in the bottle.", options: ["many", "a few", "much", "several"], correctAnswer: "much", explanation: "Use much with uncountable nouns." },
,
    { id: "quant-3", question: "Choose the correct phrase.", options: ["an advice", "many advice", "a piece of advice", "advices"], correctAnswer: "a piece of advice", explanation: "Advice — неисчисляемое существительное. Для одной рекомендации используется a piece of advice." },
    { id: "quant-4", question: "There are ___ people in the room.", options: ["much", "a little", "many", "any"], correctAnswer: "many", explanation: "People — исчисляемое существительное во множественном числе, поэтому используется many." }
  ]},
  { topicId: "a2-comparisons", questions: [
    { id: "comp-1", question: "This exercise is ___ than the last one.", options: ["easy", "easier", "easiest", "more easy"], correctAnswer: "easier", explanation: "Short adjectives ending in consonant + y change y to i + -er." },
    { id: "comp-2", question: "This is the ___ building in the city.", options: ["tall", "taller", "tallest", "more tall"], correctAnswer: "tallest", explanation: "Use the superlative form to compare one item with a whole group." },
,
    { id: "comp-3", question: "Choose the correct comparative form of “interesting”.", options: ["interestinger", "more interesting", "most interesting", "more interestinger"], correctAnswer: "more interesting", explanation: "С длинными прилагательными сравнительная степень обычно строится с more: more interesting." },
    { id: "comp-4", question: "My bag is not ___ yours. It is smaller.", options: ["as heavy as", "heavier", "the heaviest", "more heavy"], correctAnswer: "as heavy as", explanation: "Конструкция not as + adjective + as показывает, что предмет уступает другому по признаку." }
  ]},
  { topicId: "b1-present-perfect", questions: [
    { id: "pp-1", question: "I ___ never ___ sushi.", options: ["did / try", "have / tried", "am / trying", "was / try"], correctAnswer: "have / tried", explanation: "Present Perfect uses have/has + past participle for life experiences." },
    { id: "pp-2", question: "We have lived here ___ 2020.", options: ["for", "since", "during", "from"], correctAnswer: "since", explanation: "Use since with the starting point of a period." },
,
    { id: "pp-3", question: "Choose the sentence about life experience.", options: ["I went to Italy last year.", "I have been to Italy twice.", "I go to Italy every year.", "I am going to Italy tomorrow."], correctAnswer: "I have been to Italy twice.", explanation: "Present Perfect подходит для опыта без указания конкретного завершённого времени." },
    { id: "pp-4", question: "She has worked here ___ five years.", options: ["since", "for", "during", "at"], correctAnswer: "for", explanation: "For указывает продолжительность периода: for five years — в течение пяти лет." }
  ]},
  { topicId: "b1-past-continuous", questions: [
    { id: "pc-1", question: "I ___ when you called.", options: ["slept", "was sleeping", "have slept", "sleep"], correctAnswer: "was sleeping", explanation: "Past Continuous describes an action in progress at a past moment." },
    { id: "pc-2", question: "They ___ football at 6 p.m. yesterday.", options: ["were playing", "played", "are playing", "have played"], correctAnswer: "were playing", explanation: "Use were + verb-ing with they." },
,
    { id: "pc-3", question: "At midnight, everyone ___ .", options: ["was sleeping", "were sleeping", "slept tomorrow", "has slept"], correctAnswer: "was sleeping", explanation: "Everyone грамматически согласуется с единственным числом, поэтому используется was + verb-ing." },
    { id: "pc-4", question: "Choose the sentence with the correct use of while.", options: ["While I was cooking, my brother was setting the table.", "While I cooked tomorrow, my brother sets the table.", "While I am cook, my brother set the table.", "While I was cook, my brother was set the table."], correctAnswer: "While I was cooking, my brother was setting the table.", explanation: "While часто связывает два параллельных длительных действия в Past Continuous." }
  ]},
  { topicId: "b1-modal-verbs", questions: [
    { id: "modal-1", question: "You ___ wear a seat belt. It's the law.", options: ["might", "must", "could", "would"], correctAnswer: "must", explanation: "Must expresses a strong obligation." },
    { id: "modal-2", question: "You look tired. You ___ get some rest.", options: ["should", "mustn't", "can't", "may not"], correctAnswer: "should", explanation: "Should is used to give advice." },
,
    { id: "modal-3", question: "You ___ smoke here. It is forbidden.", options: ["don't have to", "mustn't", "should", "could"], correctAnswer: "mustn't", explanation: "Mustn't выражает запрет. Don't have to означает отсутствие необходимости, а не запрет." },
    { id: "modal-4", question: "When I was five, I ___ swim very well.", options: ["can", "could", "must", "should"], correctAnswer: "could", explanation: "Could используется для обозначения общей способности в прошлом." }
  ]},
  { topicId: "b1-conditionals", questions: [
    { id: "cond-1", question: "If it rains, we ___ at home.", options: ["stayed", "would stay", "will stay", "stay yesterday"], correctAnswer: "will stay", explanation: "First Conditional: if + Present Simple, will + base verb." },
    { id: "cond-2", question: "If you heat ice, it ___.", options: ["melts", "will melted", "melted", "would melt"], correctAnswer: "melts", explanation: "Zero Conditional describes general facts: present simple in both clauses." },
,
    { id: "cond-3", question: "If you don't hurry, you ___ the bus.", options: ["miss", "will miss", "would missed", "missed"], correctAnswer: "will miss", explanation: "В First Conditional после if используется Present Simple, а в главной части — will + начальная форма." },
    { id: "cond-4", question: "If people don't drink water, they ___.", options: ["dehydrated", "will dehydrated", "become dehydrated", "would became dehydrated"], correctAnswer: "become dehydrated", explanation: "Zero Conditional описывает общие закономерности: Present Simple используется в обеих частях." }
  ]},
  { topicId: "b2-perfect-tenses", questions: [
    { id: "perfect-1", question: "By the time we arrived, the film ___.", options: ["has started", "had started", "starts", "will start"], correctAnswer: "had started", explanation: "Past Perfect describes an action completed before another past event." },
    { id: "perfect-2", question: "She ___ for three hours, so she needs a break.", options: ["has been studying", "studies", "studied tomorrow", "is study"], correctAnswer: "has been studying", explanation: "Present Perfect Continuous emphasizes duration up to the present." },
,
    { id: "perfect-3", question: "By next Friday, I ___ the project.", options: ["will have finished", "have finished", "finished", "will finishing"], correctAnswer: "will have finished", explanation: "Future Perfect показывает действие, которое будет завершено к определённому моменту в будущем." },
    { id: "perfect-4", question: "He was tired because he ___ all night.", options: ["has worked", "had been working", "will work", "works"], correctAnswer: "had been working", explanation: "Past Perfect Continuous подчёркивает длительность процесса, который происходил до другого момента в прошлом." }
  ]},
  { topicId: "b2-conditionals", questions: [
    { id: "cond2-1", question: "If I had more free time, I ___ another language.", options: ["learn", "will learn", "would learn", "would have learned"], correctAnswer: "would learn", explanation: "Second Conditional: if + Past Simple, would + base verb." },
    { id: "cond2-2", question: "If she had left earlier, she ___ the train.", options: ["would catch", "would have caught", "will catch", "caught"], correctAnswer: "would have caught", explanation: "Third Conditional describes an unreal past result." },
,
    { id: "cond2-3", question: "If I were you, I ___ the offer.", options: ["accept", "will accept", "would accept", "would have accepted"], correctAnswer: "would accept", explanation: "Second Conditional используется для воображаемой ситуации в настоящем: if + Past Simple, would + verb." },
    { id: "cond2-4", question: "If they had checked the map, they ___ lost.", options: ["wouldn't get", "won't have got", "wouldn't have got", "didn't get"], correctAnswer: "wouldn't have got", explanation: "Third Conditional описывает нереальное прошлое: would have + третья форма; отрицание — wouldn't have." }
  ]},
  { topicId: "b2-reported-speech", questions: [
    { id: "reported-1", question: "Direct: “I am busy.” Reported: She said she ___ busy.", options: ["is", "was", "has", "will"], correctAnswer: "was", explanation: "Reported speech commonly shifts Present Simple/Continuous back to Past." },
    { id: "reported-2", question: "He asked me where I ___.", options: ["live", "do I live", "lived", "did I live"], correctAnswer: "lived", explanation: "Reported questions use statement word order." },
,
    { id: "reported-3", question: "Direct: “I have finished.” Reported: He said he ___ finished.", options: ["has", "had", "will have", "is"], correctAnswer: "had", explanation: "При согласовании времён Present Perfect обычно сдвигается в Past Perfect: have finished → had finished." },
    { id: "reported-4", question: "Choose the correct reported question.", options: ["She asked where was I going.", "She asked where I was going.", "She asked where am I going.", "She asked where did I go."], correctAnswer: "She asked where I was going.", explanation: "В косвенном вопросе используется прямой порядок слов: подлежащее перед сказуемым." }
  ]},
  { topicId: "b2-passive-relative", questions: [
    { id: "passive-1", question: "The bridge ___ in 1998.", options: ["built", "was built", "has build", "is building"], correctAnswer: "was built", explanation: "Past Simple Passive: was/were + past participle." },
    { id: "relative-1", question: "The woman ___ lives next door is a doctor.", options: ["which", "whose", "who", "where"], correctAnswer: "who", explanation: "Use who for a defining relative clause referring to a person." },
,
    { id: "passive-3", question: "The emails ___ yesterday.", options: ["sent", "were sent", "are sending", "have send"], correctAnswer: "were sent", explanation: "Past Simple Passive строится как was/were + past participle; emails — множественное число." },
    { id: "relative-2", question: "That's the house ___ I grew up.", options: ["who", "where", "whose", "which one"], correctAnswer: "where", explanation: "Where вводит относительную часть, которая указывает на место." }
  ]},
  { topicId: "c1-advanced-structures", questions: [
    { id: "advanced-1", question: "Rarely ___ such a thoughtful response.", options: ["I have heard", "have I heard", "I heard", "heard I"], correctAnswer: "have I heard", explanation: "A negative adverb at the beginning triggers subject–auxiliary inversion." },
    { id: "advanced-2", question: "Not only ___ late, but he also forgot the documents.", options: ["he arrived", "did he arrive", "he did arrive", "arrived he"], correctAnswer: "did he arrive", explanation: "Not only at the beginning requires inversion in the first clause." },
,
    { id: "advanced-3", question: "Only after the meeting ___ the seriousness of the issue.", options: ["we understood", "did we understand", "we did understood", "understood we"], correctAnswer: "did we understand", explanation: "После Only + обстоятельство в начале предложения используется инверсия: вспомогательный глагол перед подлежащим." },
    { id: "advanced-4", question: "Choose the correct emphatic structure.", options: ["It was Maria who solved the problem.", "It Maria was who solved the problem.", "Maria it was solved the problem.", "It was who Maria solved the problem."], correctAnswer: "It was Maria who solved the problem.", explanation: "Cleft sentence It was X who... выделяет участника действия и делает акцент на нём." }
  ]},
  { topicId: "c1-advanced-modals", questions: [
    { id: "modals-1", question: "She isn't answering. She ___ have left her phone at home.", options: ["must", "shouldn't", "can't", "would"], correctAnswer: "must", explanation: "Must have + past participle expresses a strong deduction about the past." },
    { id: "modals-2", question: "You ___ have told me earlier; I could have helped.", options: ["might", "should", "can", "will"], correctAnswer: "should", explanation: "Should have expresses criticism or regret about a past action." },
,
    { id: "modals-3", question: "The lights are off and the door is locked. They ___ have gone out.", options: ["must", "can't", "shouldn't", "wouldn't"], correctAnswer: "must", explanation: "Must have + past participle выражает сильный логический вывод о прошлом на основе фактов." },
    { id: "modals-4", question: "You ___ have bought so much food; we already had enough.", options: ["needn't", "mustn't", "can't", "wouldn't"], correctAnswer: "needn't", explanation: "Needn't have + past participle означает, что действие было выполнено, но в нём не было необходимости." }
  ]},
  { topicId: "c1-nuanced-language", questions: [
    { id: "nuance-1", question: "Choose the most formal alternative to “a lot of problems”.", options: ["loads of problems", "numerous difficulties", "tons of trouble", "many bad things"], correctAnswer: "numerous difficulties", explanation: "Numerous difficulties is more formal and precise." },
    { id: "nuance-2", question: "“To put it mildly” is used to ___.", options: ["make a statement less strong", "give an exact measurement", "change the topic", "express certainty"], correctAnswer: "make a statement less strong", explanation: "This phrase signals deliberate understatement." },
,
    { id: "nuance-3", question: "Choose the phrase that expresses a cautious disagreement.", options: ["You're completely wrong.", "I'm not entirely convinced.", "That's nonsense.", "I refuse to listen."], correctAnswer: "I'm not entirely convinced.", explanation: "I'm not entirely convinced смягчает несогласие и оставляет пространство для обсуждения." },
    { id: "nuance-4", question: "What does “to some extent” mean?", options: ["Полностью", "Ни при каких условиях", "В определённой степени", "Случайным образом"], correctAnswer: "В определённой степени", explanation: "To some extent ограничивает силу утверждения: не полностью, но частично." }
  ]},
  { topicId: "c1-academic-english", questions: [
    { id: "academic-1", question: "Choose the best academic linking phrase for a contrast.", options: ["Anyway", "On the other hand", "You know", "And stuff"], correctAnswer: "On the other hand", explanation: "On the other hand introduces a contrasting point." },
    { id: "academic-2", question: "Choose the most precise academic verb: “The data ___ that the trend is changing.”", options: ["says", "shows", "suggest", "indicates"], correctAnswer: "indicates", explanation: "Indicates is a precise formal verb often used when discussing evidence." },
,
    { id: "academic-3", question: "Choose the most cautious academic claim.", options: ["This proves the theory forever.", "The findings may suggest a link.", "Everyone knows the result.", "The result is obviously perfect."], correctAnswer: "The findings may suggest a link.", explanation: "May suggest выражает осторожную интерпретацию данных и не заявляет о доказанной причинности." },
    { id: "academic-4", question: "Which phrase is best for introducing a limitation in an academic paper?", options: ["A key limitation is that...", "And that's it.", "You won't believe that...", "By the way, whatever..."], correctAnswer: "A key limitation is that...", explanation: "A key limitation is that — нейтральная академическая формулировка для обозначения ограничения исследования." }
  ]},
];

export const getTopicAssessment = (topicId: string) =>
  topicAssessments.find((assessment) => assessment.topicId === topicId);
