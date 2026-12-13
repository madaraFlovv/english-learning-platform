import type { CEFRLevelCode } from "../types/learning";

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
  ]},
  { topicId: "a1-present-simple", questions: [
    { id: "ps-1", question: "She ___ to school every day.", options: ["go", "goes", "going", "is go"], correctAnswer: "goes", explanation: "With he, she and it, add -s or -es in Present Simple." },
    { id: "ps-2", question: "Which sentence is correct?", options: ["He don't work.", "He doesn't works.", "He doesn't work.", "He not work."], correctAnswer: "He doesn't work.", explanation: "Use doesn't + the base form of the verb." },
  ]},
  { topicId: "a1-questions-negatives", questions: [
    { id: "qn-1", question: "___ they live here?", options: ["Does", "Do", "Are", "Is"], correctAnswer: "Do", explanation: "Use do to form Present Simple questions with they." },
    { id: "qn-2", question: "Choose the correct question word: ___ is your birthday?", options: ["Who", "Where", "When", "Why"], correctAnswer: "When", explanation: "When asks about time or dates." },
  ]},
  { topicId: "a1-everyday-vocabulary", questions: [
    { id: "vocab-1", question: "Which word means «завтрак»?", options: ["Dinner", "Lunch", "Breakfast", "Snack"], correctAnswer: "Breakfast", explanation: "Breakfast is the first meal of the day." },
    { id: "vocab-2", question: "My mother's brother is my ___.", options: ["cousin", "uncle", "nephew", "grandfather"], correctAnswer: "uncle", explanation: "Your mother's or father's brother is your uncle." },
  ]},
  { topicId: "a2-past-simple", questions: [
    { id: "past-1", question: "We ___ a film yesterday.", options: ["see", "saw", "seen", "seeing"], correctAnswer: "saw", explanation: "Saw is the Past Simple form of see." },
    { id: "past-2", question: "Choose the correct negative.", options: ["I didn't went.", "I don't went.", "I didn't go.", "I not go."], correctAnswer: "I didn't go.", explanation: "After didn't, use the base form of the verb." },
  ]},
  { topicId: "a2-future", questions: [
    { id: "future-1", question: "Look at those clouds! It ___ rain.", options: ["will", "is going to", "did", "has"], correctAnswer: "is going to", explanation: "Going to is common for predictions based on present evidence." },
    { id: "future-2", question: "I think people ___ live longer in the future.", options: ["are", "did", "will", "have"], correctAnswer: "will", explanation: "Will is often used for predictions and opinions about the future." },
  ]},
  { topicId: "a2-nouns-quantifiers", questions: [
    { id: "quant-1", question: "How ___ apples do we need?", options: ["much", "many", "any", "little"], correctAnswer: "many", explanation: "Use many with countable plural nouns." },
    { id: "quant-2", question: "There isn't ___ water in the bottle.", options: ["many", "a few", "much", "several"], correctAnswer: "much", explanation: "Use much with uncountable nouns." },
  ]},
  { topicId: "a2-comparisons", questions: [
    { id: "comp-1", question: "This exercise is ___ than the last one.", options: ["easy", "easier", "easiest", "more easy"], correctAnswer: "easier", explanation: "Short adjectives ending in consonant + y change y to i + -er." },
    { id: "comp-2", question: "This is the ___ building in the city.", options: ["tall", "taller", "tallest", "more tall"], correctAnswer: "tallest", explanation: "Use the superlative form to compare one item with a whole group." },
  ]},
  { topicId: "b1-present-perfect", questions: [
    { id: "pp-1", question: "I ___ never ___ sushi.", options: ["did / try", "have / tried", "am / trying", "was / try"], correctAnswer: "have / tried", explanation: "Present Perfect uses have/has + past participle for life experiences." },
    { id: "pp-2", question: "We have lived here ___ 2020.", options: ["for", "since", "during", "from"], correctAnswer: "since", explanation: "Use since with the starting point of a period." },
  ]},
  { topicId: "b1-past-continuous", questions: [
    { id: "pc-1", question: "I ___ when you called.", options: ["slept", "was sleeping", "have slept", "sleep"], correctAnswer: "was sleeping", explanation: "Past Continuous describes an action in progress at a past moment." },
    { id: "pc-2", question: "They ___ football at 6 p.m. yesterday.", options: ["were playing", "played", "are playing", "have played"], correctAnswer: "were playing", explanation: "Use were + verb-ing with they." },
  ]},
  { topicId: "b1-modal-verbs", questions: [
    { id: "modal-1", question: "You ___ wear a seat belt. It's the law.", options: ["might", "must", "could", "would"], correctAnswer: "must", explanation: "Must expresses a strong obligation." },
    { id: "modal-2", question: "You look tired. You ___ get some rest.", options: ["should", "mustn't", "can't", "may not"], correctAnswer: "should", explanation: "Should is used to give advice." },
  ]},
  { topicId: "b1-conditionals", questions: [
    { id: "cond-1", question: "If it rains, we ___ at home.", options: ["stayed", "would stay", "will stay", "stay yesterday"], correctAnswer: "will stay", explanation: "First Conditional: if + Present Simple, will + base verb." },
    { id: "cond-2", question: "If you heat ice, it ___.", options: ["melts", "will melted", "melted", "would melt"], correctAnswer: "melts", explanation: "Zero Conditional describes general facts: present simple in both clauses." },
  ]},
  { topicId: "b2-perfect-tenses", questions: [
    { id: "perfect-1", question: "By the time we arrived, the film ___.", options: ["has started", "had started", "starts", "will start"], correctAnswer: "had started", explanation: "Past Perfect describes an action completed before another past event." },
    { id: "perfect-2", question: "She ___ for three hours, so she needs a break.", options: ["has been studying", "studies", "studied tomorrow", "is study"], correctAnswer: "has been studying", explanation: "Present Perfect Continuous emphasizes duration up to the present." },
  ]},
  { topicId: "b2-conditionals", questions: [
    { id: "cond2-1", question: "If I had more free time, I ___ another language.", options: ["learn", "will learn", "would learn", "would have learned"], correctAnswer: "would learn", explanation: "Second Conditional: if + Past Simple, would + base verb." },
    { id: "cond2-2", question: "If she had left earlier, she ___ the train.", options: ["would catch", "would have caught", "will catch", "caught"], correctAnswer: "would have caught", explanation: "Third Conditional describes an unreal past result." },
  ]},
  { topicId: "b2-reported-speech", questions: [
    { id: "reported-1", question: "Direct: “I am busy.” Reported: She said she ___ busy.", options: ["is", "was", "has", "will"], correctAnswer: "was", explanation: "Reported speech commonly shifts Present Simple/Continuous back to Past." },
    { id: "reported-2", question: "He asked me where I ___.", options: ["live", "do I live", "lived", "did I live"], correctAnswer: "lived", explanation: "Reported questions use statement word order." },
  ]},
  { topicId: "b2-passive-relative", questions: [
    { id: "passive-1", question: "The bridge ___ in 1998.", options: ["built", "was built", "has build", "is building"], correctAnswer: "was built", explanation: "Past Simple Passive: was/were + past participle." },
    { id: "relative-1", question: "The woman ___ lives next door is a doctor.", options: ["which", "whose", "who", "where"], correctAnswer: "who", explanation: "Use who for a defining relative clause referring to a person." },
  ]},
  { topicId: "c1-advanced-structures", questions: [
    { id: "advanced-1", question: "Rarely ___ such a thoughtful response.", options: ["I have heard", "have I heard", "I heard", "heard I"], correctAnswer: "have I heard", explanation: "A negative adverb at the beginning triggers subject–auxiliary inversion." },
    { id: "advanced-2", question: "Not only ___ late, but he also forgot the documents.", options: ["he arrived", "did he arrive", "he did arrive", "arrived he"], correctAnswer: "did he arrive", explanation: "Not only at the beginning requires inversion in the first clause." },
  ]},
  { topicId: "c1-advanced-modals", questions: [
    { id: "modals-1", question: "She isn't answering. She ___ have left her phone at home.", options: ["must", "shouldn't", "can't", "would"], correctAnswer: "must", explanation: "Must have + past participle expresses a strong deduction about the past." },
    { id: "modals-2", question: "You ___ have told me earlier; I could have helped.", options: ["might", "should", "can", "will"], correctAnswer: "should", explanation: "Should have expresses criticism or regret about a past action." },
  ]},
  { topicId: "c1-nuanced-language", questions: [
    { id: "nuance-1", question: "Choose the most formal alternative to “a lot of problems”.", options: ["loads of problems", "numerous difficulties", "tons of trouble", "many bad things"], correctAnswer: "numerous difficulties", explanation: "Numerous difficulties is more formal and precise." },
    { id: "nuance-2", question: "“To put it mildly” is used to ___.", options: ["make a statement less strong", "give an exact measurement", "change the topic", "express certainty"], correctAnswer: "make a statement less strong", explanation: "This phrase signals deliberate understatement." },
  ]},
  { topicId: "c1-academic-english", questions: [
    { id: "academic-1", question: "Choose the best academic linking phrase for a contrast.", options: ["Anyway", "On the other hand", "You know", "And stuff"], correctAnswer: "On the other hand", explanation: "On the other hand introduces a contrasting point." },
    { id: "academic-2", question: "Choose the most precise academic verb: “The data ___ that the trend is changing.”", options: ["says", "shows", "suggest", "indicates"], correctAnswer: "indicates", explanation: "Indicates is a precise formal verb often used when discussing evidence." },
  ]},
];

export const getTopicAssessment = (topicId: string) =>
  topicAssessments.find((assessment) => assessment.topicId === topicId);
