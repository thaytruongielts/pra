import { Question } from './types';

export const RAW_QUESTIONS: Question[] = [
  // PRONUNCIATION
  { q: "Choose the word whose underlined part is pronounced differently: A. mime | B. irritate | C. graffiti | D. gripping", a: 0, ops: ["mime", "irritate", "graffiti", "gripping"] },
  { q: "Choose the word whose underlined part is pronounced differently: A. monument | B. mosque | C. pagoda | D. module", a: 2, ops: ["monument", "mosque", "pagoda", "module"] },
  { q: "Choose the word whose underlined part is pronounced differently: A. porch | B. force | C. floor | D. work", a: 3, ops: ["porch", "force", "floor", "work"] },
  { q: "Choose the word whose underlined part is pronounced differently: A. reign | B. foreign | C. designate | D. spacious", a: 3, ops: ["reign", "foreign", "designate", "spacious"] },
  { q: "Choose the word whose underlined part is pronounced differently: A. spacious | B. creation | C. cosy | D. sculpture", a: 2, ops: ["spacious", "creation", "cosy", "sculpture"] },
  { q: "Choose the word whose underlined part is pronounced differently: A. dangerous | B. kangaroo | C. giant | D. average", a: 1, ops: ["dangerous", "kangaroo", "giant", "average"] },
  { q: "Choose the word whose underlined part is pronounced differently: A. survives | B. falls | C. extremes | D. lacks", a: 3, ops: ["survives", "falls", "extremes", "lacks"] },
  { q: "Choose the word whose underlined part is pronounced differently: A. amazing | B. actual | C. capsule | D. animal", a: 0, ops: ["amazing", "actual", "capsule", "animal"] },

  // STRESS
  { q: "Stress pattern: A. bungalow | B. ceramic | C. concentric | D. extension", a: 0, ops: ["bungalow", "ceramic", "concentric", "extension"] },
  { q: "Stress pattern: A. sculpture | B. spacious | C. unique | D. patio", a: 2, ops: ["sculpture", "spacious", "unique", "patio"] },
  { q: "Stress pattern: A. administrative | B. dilapidated | C. conservation | D. harmonious", a: 2, ops: ["administrative", "dilapidated", "conservation", "harmonious"] },
  { q: "Stress pattern: A. expenditure | B. designation | C. stackability | D. international", a: 0, ops: ["expenditure", "designation", "stackability", "international"] },
  { q: "Stress pattern: A. bungalow | B. farmhouse | C. balcony | D. extension", a: 3, ops: ["bungalow", "farmhouse", "balcony", "extension"] },
  { q: "Stress pattern: A. cellar | B. basement | C. container | D. houseboat", a: 2, ops: ["cellar", "basement", "container", "houseboat"] },
  { q: "Stress pattern: A. collapse | B. altitude | C. survive | D. explore", a: 1, ops: ["collapse", "altitude", "survive", "explore"] },

  // GRAMMAR & VOCAB
  { q: "A boutique and beauty salon are ________ charming within the shopping centre.", a: 1, ops: ["popular area", "conveniently located", "substantial", "beautifully restored"] },
  { q: "Some of the old homes in our town are well kept, but others are ________.", a: 3, ops: ["beautiful", "impressive", "contemporary", "dilapidated"] },
  { q: "The manager would like to have a ________ mahogany desk in his office.", a: 0, ops: ["substantial", "spacious", "peaceful", "cosy"] },
  { q: "This one is prettier, but it costs ________ as the one.", a: 1, ops: ["as much as", "twice as much", "as many", "twice as many"] },
  { q: "The harder he worked, ________.", a: 1, ops: ["the more he earned money", "the more money he earned", "he earned the more money", "he earned money a lot"] },
  { q: "By the time you arrive tomorrow evening, I ________ all my work and ________ on the couch.", a: 2, ops: ["will have finished - will have relaxed", "will be finishing - will be relaxing", "will have finished - will be relaxing", "will finish - will be relaxing"] },
  { q: "The teacher decided to turn a ________ eye to the small mistake the student made.", a: 0, ops: ["blind", "watchful", "forgiving", "attentive"] },
  { q: "Despite the challenges, she ________ a big effort to finish the marathon.", a: 1, ops: ["abandoned", "made", "regretted", "declined"] },
  { q: "The demand for the product increased ________ after the new advertising campaign.", a: 2, ops: ["swiftly", "slow", "sharply", "lately"] },
  { q: "Laura is ________ student in her class.", a: 1, ops: ["the most tall", "the tallest", "the more tall", "the taller"] },
  { q: "The cottage is ________ spacious than the villa.", a: 3, ops: ["most", "less", "least", "more"] },
  { q: "The back fence is very ________.", a: 3, ops: ["popular", "cramped", "peaceful", "dilapidated"] },
  { q: "If your house was near the center, we ________ the same bus to school.", a: 0, ops: ["would get", "will get", "get", "had got"] },
  { q: "I'll have to ________ up my mind quickly.", a: 2, ops: ["do", "take", "make", "get"] },
  { q: "Each of his unique creations offers a ________ person somewhere to live.", a: 1, ops: ["fearless", "homeless", "jobless", "powerless"] },
  { q: "If I pass all my exams, I ________ to university.", a: 2, ops: ["am going", "would go", "will go", "go"] },
  { q: "Five hours from now, we ________ this English lesson.", a: 1, ops: ["will be finished", "will have finished", "will finish", "will be finishing"] },
  { q: "He told me ________ not to be late again.", a: 2, ops: ["unangry", "anger", "angry", "angrily"] },
  { q: "I don’t think scientists ________ a cure for cancer.", a: 1, ops: ["finds", "will find", "find", "would find"] },
  { q: "________ makes your whole body feel less active.", a: 0, ops: ["Depression", "Depress", "Depressed", "Depressing"] },
  { q: "I have had an accident. I ________ my head.", a: 1, ops: ["twisted", "banged", "tripped", "trapped"] },
  { q: "He got into a fight and ________ himself badly.", a: 2, ops: ["broke", "sprained", "bruised", "burnt"] },
  { q: "I’m certain you’ll pass all your exams. You ________ all your exams.", a: 0, ops: ["will definitely pass", "will probably pass", "may pass", "might pass"] },

  // CLOZE / READING GAPS (Mixed)
  { q: "Home Revolution: Some houses have big kitchens, while (10) ________ have large living rooms.", a: 0, ops: ["others", "another", "the others", "other"] },
  { q: "The (11) ________ of modern homes often include multipurpose furniture.", a: 1, ops: ["aesthetics", "amenities", "infrastructure", "furnishings"] },
  { q: "Our programs are designed for aspiring chefs (10)________ all levels.", a: 0, ops: ["of", "on", "to", "by"] },
  { q: "Flexible schedules for (11) ________ busy learners.", a: 2, ops: ["a", "an", "the", "Ø (no article)"] },
  { q: "(12) ________ aid available for eligible students.", a: 0, ops: ["Financial", "Finance", "Financing", "Financially"] },
  { q: "Residents of all ages (13) ________ to participate in this community event.", a: 0, ops: ["are encouraged", "encouraging", "have encouraged", "encourage"] },
  { q: "Volunteers are asked to (14) ________ at the Community Center.", a: 1, ops: ["notify", "gather", "accommodate", "enhance"] },
  { q: "(15) ________ you need more details, please visit our website.", a: 1, ops: ["What", "Should", "Unless", "While"] },
  { q: "Students are encouraged to wear (10)________ clothing in national colors.", a: 2, ops: ["usual", "casual", "traditional", "comfortable"] },
  { q: "Winners will be announced and receive (11) ________ for their outstanding work.", a: 1, ops: ["speeches", "awards", "invitations", "marks"] },
  { q: "Inspire the young generation to become (12) ________ citizens.", a: 0, ops: ["responsible", "silent", "careless", "powerful"] },
  { q: "Please contact the (13) ________ office.", a: 2, ops: ["art", "science", "events", "sports"] },
  { q: "Your presence will make this event even more (14) ________.", a: 3, ops: ["tiring", "boring", "colorful", "memorable"] },
  { q: "Apple is pleased (13)________ the iPhone 17.", a: 0, ops: ["to introduce", "introduce", "to introducing", "to introducing"] },
  { q: "The most (14)________ chip ever in a smartphone.", a: 1, ops: ["power", "powerful", "powerfully", "powerless"] },
  { q: "Commitment to data (15)________ and user security.", a: 2, ops: ["harass", "publicity", "privacy", "invade"] },

  // SENTENCE ARRANGEMENT
  { q: "Order the conversation: a. Sally: Have you been working...? b. Sally: Hi! Long time no see... c. Janna: Not really... d. Janna: Hey! I'm doing well... e. Sally: That's great!...", a: 2, ops: ["b - d - a - c - e", "a - b - c - e - d", "b - a - d - c - e", "d - b - a - e - c"] },
  { q: "Order the letter: a. I really love it... b. Thank you so much... c. Let's plan to catch up... d. It was such a nice surprise... e. Wishing you all the best...", a: 1, ops: ["d - b - a - e - c", "b - d - a - c - e", "a - b - d - c - e", "b - d - a - c - e"] },
  { q: "Order the text (Recycling): a. First of all... b. In conclusion... c. Additionally... d. Recycling plastic has numerous benefits... e. This not only reduces...", a: 1, ops: ["d - a - e - c - b", "d - a - c - e - b", "a - d - e - c - b", "d - e - a - c - b"] },
  { q: "Order the text (Healthy lifestyle): a. While exercise... b. However... c. To maintain a healthy lifestyle... d. In conclusion... e. Without managing stress...", a: 3, ops: ["c - b - e - a - d", "c - e - b - a - d", "a - c - b - e - d", "c - a - b - e - d"] },
  { q: "Order the conversation: a. Anna: Hey, Mark! Did you finish...? b. Mark: Hi, Anna! Yes... c. Anna: That's great!...", a: 1, ops: ["b-a-c", "a-b-c", "a-c-b", "c-a-b"] },
  { q: "Order the conversation: a. James: What do you think about studying abroad...? b. Emma: I think it's fantastic... c. Emma: Especially if you're open... d. James: That's true...", a: 0, ops: ["a-b-c-d", "a-c-b-d", "a-b-d-c", "b-a-c-d"] },

  // READING COMPREHENSION EXTRACTS
  { q: "Urban Self-Sufficiency: Question 20. A. The expensive hobby... B. Many urban residents prefer buying... C. The complex process... D. This simple activity helps people save money...", a: 3, ops: ["A", "B", "C", "D"] },
  { q: "Urban Self-Sufficiency: Question 21. A. who live in apartments often grow herbs... B. lived in apartments... C. are renting condos... D. whom work in cities...", a: 0, ops: ["A", "B", "C", "D"] },
  { q: "Reading Passage (Houses): Which word does 'these' refer to? A. Detached single-family homes B. Apartments C. Cottages D. Earth houses", a: 3, ops: ["A", "B", "C", "D"] },
  { q: "Reading (Farmhouse): The old farmhouse ________. A. was built by family B. described in book C. takes long time to warm D. better for summer", a: 2, ops: ["A", "B", "C", "D"] },
  { q: "Reading (Farmhouse): The narrator ________. A. can't wait to move back B. used to like city C. sleeps few hours D. wanted to move for views", a: 1, ops: ["A", "B", "C", "D"] },
  { q: "Reading (Aging Pop): Which of the following is TRUE? A. Elderly have fastest growth. B. More aged people reduce pressure. C. 200 million older people in 2050. D. Managed properly.", a: 0, ops: ["A", "B", "C", "D"] },

  // WORD FORM (Converted to MCQ)
  { q: "Mr Conwell was ________ and ended the conversation after only 5 minutes. (PATIENT)", a: 1, ops: ["patient", "impatient", "patience", "patiently"] },
  { q: "________, the car got out of control and crashed into the tree. (FORTUNE)", a: 2, ops: ["Fortunate", "Fortunately", "Unfortunately", "Unfortunate"] },
  { q: "The woman was hit so hard that she lost ________ . (CONSCIOUS)", a: 1, ops: ["conscious", "consciousness", "unconscious", "consciously"] },
  { q: "They made a ________ at the restaurant for Friday night. (RESERVE)", a: 0, ops: ["reservation", "reserved", "reserving", "reserve"] },
  { q: "The hotel can ________ up to 200 guests for the event. (ACCOMMODATION)", a: 1, ops: ["accommodation", "accommodate", "accommodating", "accommodated"] },
  { q: "Her red hair was ________ from afar. (RECOGNIZE)", a: 2, ops: ["recognize", "recognition", "recognizable", "recognizably"] },
  { q: "The architecture of the modern building is very ________ styled. (CONTEMPORARY)", a: 0, ops: ["contemporary", "contemporarily", "contemporaries", "contemporaneous"] }
];