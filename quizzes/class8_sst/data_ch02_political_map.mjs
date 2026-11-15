// Class 8 Social Science — Exploring Society: India and Beyond, Part I, Chapter 2
// Theme B: Tapestry of the Past | Discipline: History
// 3 quizzes (easy / medium / hard), 20 questions each, 20 minutes.

const chapter = "Reshaping India's Political Map";
const book = "Exploring Society Part I";
const discipline = "History";
const chapterNumber = 2;

const quiz = (level, blurb, questions) => ({
  book, discipline, chapter, chapterNumber, level,
  quizTitle: `Class 8 Social Science: Reshaping India's Political Map (${level[0].toUpperCase()}${level.slice(1)} Level)`,
  description: `NCERT Class 8 Exploring Society: India and Beyond, Part I, Chapter 2 — Reshaping India's Political Map (History, Theme B). ${blurb} (20 questions, 20 minutes)`,
  durationMinutes: 20,
  questions,
});

export default [
  quiz("easy", "Easy level: dynasties, dates and key people", [
    { q: "The Delhi Sultanate was established in:", a: "1206", b: "1192", c: "1336", d: "1526", ans: "A", why: "The Sultanate began in 1206 and was ruled by five dynasties." },
    { q: "Which of these was NOT a dynasty of the Delhi Sultanate?", a: "The Mauryas", b: "The Mamluks", c: "The Tughlaqs", d: "The Lodis", ans: "A", why: "The five dynasties were the Mamluks, Khiljis, Tughlaqs, Sayyids and Lodis." },
    { q: "King Prithviraj Chauhan was defeated in:", a: "1192", b: "1206", c: "1398", d: "1526", ans: "A", why: "His defeat in 1192 preceded the formation of the Delhi Sultanate." },
    { q: "The First Battle of Panipat in 1526 established the:", a: "Mughal Empire", b: "Delhi Sultanate", c: "Vijayanagara Empire", d: "Sikh Empire", ans: "A", why: "Babur's victory at Panipat in 1526 founded Mughal rule." },
    { q: "The Vijayanagara Empire was established in:", a: "1336", b: "1206", c: "1347", d: "1565", ans: "A", why: "Harihara and Bukka Raya founded it in 1336." },
    { q: "The Bahmani Sultanate was established in:", a: "1347", b: "1336", c: "1398", d: "1498", ans: "A", why: "It rose in the mid-14th century, in 1347." },
    { q: "The Portuguese arrived in India in:", a: "1498", b: "1526", c: "1600", d: "1699", ans: "A", why: "Vasco da Gama's arrival in 1498 opened the sea route to India." },
    { q: "Timur attacked Delhi in:", a: "1398", b: "1206", c: "1526", d: "1565", ans: "A", why: "Timur's devastating raid on Delhi took place at the end of the 14th century." },
    { q: "The Khalsa was formed in 1699 by:", a: "Guru Gobind Singh", b: "Guru Nanak", c: "Maharaja Ranjit Singh", d: "Guru Arjan", ans: "A", why: "Guru Gobind Singh formed the Khalsa in 1699." },
    { q: "The Sikh Empire was established in 1799 by:", a: "Maharaja Ranjit Singh", b: "Guru Gobind Singh", c: "Banda Singh Bahadur", d: "Ranjit Singh's mother", ans: "A", why: "Ranjit Singh unified the Sikh confederacies into an empire in 1799." },
    { q: "The Battle of Talikota in 1565 led to the destruction of:", a: "Vijayanagara city", b: "Delhi", c: "Agra", d: "Konark", ans: "A", why: "The defeat at Talikota was followed by the sacking of Vijayanagara." },
    { q: "Akbar ruled from:", a: "1556 to 1605", b: "1526 to 1556", c: "1605 to 1627", d: "1658 to 1707", ans: "A", why: "His reign lasted almost 50 years." },
    { q: "Aurangzeb died in:", a: "1707", b: "1658", c: "1754", d: "1799", ans: "A", why: "His death in 1707 is often linked to the rapid decline of Mughal power." },
    { q: "The 'medieval' period in this book refers to the:", a: "11th to 17th centuries", b: "5th to 10th centuries", c: "18th to 19th centuries", d: "1st to 5th centuries", ans: "A", why: "The chapter defines it simply as the period from the 11th to the 17th centuries." },
    { q: "Who built the Kumbhalgarh Fort?", a: "Rana Kumbha", b: "Rana Sanga", c: "Maharana Pratap", d: "Babur", ans: "A", why: "Rana Kumbha built it in the 15th century in the Aravalli hills." },
    { q: "The Battle of Haldighati (1576) was fought between the Mughals and:", a: "Maharana Pratap", b: "Rana Kumbha", c: "Shivaji", d: "Krishnadevaraya", ans: "A", why: "Maharana Pratap led the Rajput resistance there." },
    { q: "Krishnadevaraya was a famous ruler of:", a: "Vijayanagara", b: "the Delhi Sultanate", c: "the Bahmani Sultanate", d: "Mewar", ans: "A", why: "He brought the Vijayanagara Empire to its peak in the 16th century." },
    { q: "The Konark Sun temple was built by:", a: "Narasimhadeva I", b: "Krishnadevaraya", c: "Rana Kumbha", d: "Akbar", ans: "A", why: "The Eastern Ganga ruler built it to celebrate his victories." },
    { q: "The jizya was a tax on:", a: "non-Muslim subjects", b: "imported horses", c: "salt only", d: "temple donations", ans: "A", why: "It was levied on non-Muslims and was reimposed by Aurangzeb." },
    { q: "The Ahoms defeated the Mughals in 1671 at the Battle of:", a: "Saraighat", b: "Panipat", c: "Talikota", d: "Haldighati", ans: "A", why: "The Ahom victory at Saraighat checked Mughal expansion in the northeast." },
  ]),

  quiz("medium", "Medium level: administration, economy and resistance", [
    { q: "Under the iqta system, territories were assigned to nobles called:", a: "iqtadars", b: "mansabdars", c: "tarafdars", d: "jagirdars", ans: "A", why: "Iqtadars collected taxes, met expenses and sent the rest to the Sultan's treasury." },
    { q: "The iqta posts were:", a: "not hereditary", b: "always hereditary", c: "held only by princes", d: "elected by peasants", ans: "A", why: "The system created loyal administrators without making posts hereditary." },
    { q: "Akbar's finance minister who reorganised revenue was:", a: "Todar Mal", b: "Abul Fazl", c: "Birbal", d: "Man Singh", ans: "A", why: "Todar Mal surveyed land and fixed crop prices to improve revenue collection." },
    { q: "In Akbar's administration, the Diwan looked after:", a: "finances", b: "the army", c: "justice", d: "the royal kitchen", ans: "A", why: "The Diwan was in charge of financial matters." },
    { q: "The Mir Bakhshi was responsible for:", a: "military matters", b: "finance", c: "religious affairs", d: "public works", ans: "A", why: "Military administration was the Mir Bakhshi's charge." },
    { q: "Akbar's empire was divided into how many provinces (subahs)?", a: "Twelve", b: "Five", c: "Twenty", d: "Three", ans: "A", why: "The empire had twelve subahs, each with its own set of ministers." },
    { q: "Mansabdars were generally paid through:", a: "assignment of land called jagirs", b: "monthly cash only", c: "tax-free trade", d: "temple donations", ans: "A", why: "Because they received jagirs, mansabdars were also called jagirdars." },
    { q: "The Ain-i-Akbari was written by:", a: "Abul Fazl", b: "Todar Mal", c: "Dara Shikoh", d: "Domingo Paes", ans: "A", why: "Abul Fazl's Ain-i-Akbari describes Akbar's administration." },
    { q: "Mughal currency included the silver rupaya and the copper:", a: "dam", b: "dinar", c: "tanka", d: "mohur", ans: "A", why: "The rupaya was silver and the dam copper." },
    { q: "Land revenue under most rulers was typically about:", a: "one-fifth of the produce", b: "one-half of the produce", c: "one-tenth of the produce", d: "the whole produce", ans: "A", why: "Some sultans raised it as high as one-half." },
    { q: "A hundi was:", a: "a written instruction to make a payment", b: "a type of coin", c: "a land grant", d: "a temple tax", ans: "A", why: "Hundis allowed funds to be transferred without carrying currency." },
    { q: "Which community became especially skilled in credit and trade across regimes?", a: "Marwaris", b: "Hoysalas", c: "Ahoms", d: "Gonds", ans: "A", why: "The chapter names Marwari traders as adept at operating across political boundaries." },
    { q: "The Bahmani Sultanate broke up into how many Deccan Sultanates?", a: "Five", b: "Two", c: "Three", d: "Seven", ans: "A", why: "Bijapur, Golconda, Berar, Ahmednagar and Bidar emerged." },
    { q: "Harihara and Bukka Raya had earlier served as governors under:", a: "Muhammad bin Tughlaq", b: "Akbar", c: "Ala-ud-din Khilji", d: "Babur", ans: "A", why: "They served Delhi before founding Vijayanagara." },
    { q: "Muhammad bin Tughlaq's plan to move the capital involved shifting from Delhi to:", a: "Daulatabad", b: "Agra", c: "Lahore", d: "Warangal", ans: "A", why: "He moved the capital to Daulatabad and later back to Delhi." },
    { q: "Muhammad bin Tughlaq's 'token currency' failed mainly because:", a: "people counterfeited the copper coins", b: "silver became cheap", c: "nobles refused to trade", d: "the coins were too heavy", ans: "A", why: "Counterfeiting caused confusion and economic decline." },
    { q: "Rani Durgavati ruled the Gond kingdom of:", a: "Garha", b: "Mewar", c: "Warangal", d: "Kalinga", ans: "A", why: "She ruled Garha and died fighting Akbar's general in 1564." },
    { q: "The Musunuri Nayakas expelled Tughlaq forces from:", a: "Warangal", b: "Madurai", c: "Surat", d: "Konark", ans: "A", why: "They formed a confederacy of over 75 chieftains and retook Warangal." },
    { q: "Temples in this period functioned as:", a: "centres of worship, learning and economic activity", b: "only places of prayer", c: "military forts only", d: "royal palaces", ans: "A", why: "They ran markets, gave credit and funded trade." },
    { q: "Which port is named as a major export centre of this period?", a: "Surat", b: "Peshawar", c: "Agra", d: "Daulatabad", ans: "A", why: "Calicut, Mangalore, Surat, Masulipatnam and Hooghly are named." },
  ]),

  quiz("hard", "Hard level: change, resistance and historical reasoning", [
    { q: "Why did the Delhi Sultanate fail to subdue the Eastern Ganga kingdom?", a: "It repeatedly repelled Sultanate armies and even defeated Bengal's governor", b: "It paid tribute to Delhi", c: "It had no army", d: "It was located outside India", ans: "A", why: "Narasimhadeva I's military strength kept Kalinga independent." },
    { q: "Akbar's policy towards Rajput rulers is best described as:", a: "winning support through alliances and high offices", b: "excluding them from administration", c: "taxing them out of existence", d: "forcing all to convert", ans: "A", why: "He gained the support of many Rajput rulers and employed Hindu officials." },
    { q: "Aurangzeb's Deccan campaigns weakened the empire mainly because:", a: "maintaining large armies drained the treasury", b: "they ended all trade", c: "they reduced the population", d: "they brought no new territory", ans: "A", why: "Constant warfare strained finances and administration." },
    { q: "What does the chapter suggest about the term 'medieval' for India?", a: "Historians do not fully agree on the period it covers in India", b: "It applies exactly as in Europe", c: "It covers only the 18th century", d: "It is a term used only for India", ans: "A", why: "The term came from European history, so its use for India is debated." },
    { q: "The Mughal mansabdari system allowed the state to:", a: "assemble an army quickly without a permanent central army", b: "abolish all taxes", c: "give land to peasants", d: "end military inspections", ans: "A", why: "Mansabdars maintained fixed numbers of troops, horses and elephants." },
    { q: "Which statement best explains Akbar's change of religious policy?", a: "He concluded that forced conversion did not produce sincere followers", b: "He was defeated by the Rajputs", c: "He stopped ruling", d: "He adopted Christianity", ans: "A", why: "In the quote recorded by Abul Fazl he says compulsion cannot create constancy." },
    { q: "The 'house of translation' at Fatehpur Sikri was used to:", a: "translate Sanskrit texts into Persian", b: "translate Persian into Turkish", c: "print European books", d: "train soldiers", ans: "A", why: "Works such as the Mahabharata and Ramayana were translated there." },
    { q: "Why did foreign travellers visit Vijayanagara?", a: "For trade, especially the horse trade", b: "To study religion only", c: "To serve in the army", d: "To build temples", ans: "A", why: "Portuguese traders sold horses and were well treated." },
    { q: "The design of many medieval forts on hills and among forests was mainly for:", a: "defence and strategic advantage", b: "easy transport", c: "agriculture", d: "religious festivals", ans: "A", why: "Steep slopes and forests made attack difficult." },
    { q: "The Jat and tribal rebellions of the 17th century show that:", a: "Mughal power faced resistance from many social groups", b: "only Rajputs opposed the Mughals", c: "peasants supported all taxes", d: "tribal groups never fought", ans: "A", why: "Bhils, Gonds, Santhals, Kochs and others also resisted annexation and taxation." },
    { q: "The main reason the Vijayanagara Empire declined was:", a: "defeat at Talikota and the sacking of its capital", b: "the arrival of the Portuguese", c: "the end of the horse trade", d: "the building of the Taj Mahal", ans: "A", why: "The 1565 battle was followed by the destruction of Vijayanagara city." },
    { q: "Which combination best explains the wealth of the Subcontinent in this period?", a: "Agriculture, craft production, temple economies and long-distance trade", b: "Only gold mining", c: "Only foreign aid", d: "Only cotton exports", ans: "A", why: "These together kept India one of the wealthiest regions." },
    { q: "The hundi was important because it:", a: "reduced the risk of carrying currency across borders", b: "increased the weight of coins", c: "replaced land revenue", d: "was issued only by rulers", ans: "A", why: "It let merchants transfer funds without moving cash." },
    { q: "What does the chapter identify as a cause of peasant distress in the late 1600s?", a: "Taxes and payments to intermediaries left them a small share", b: "Too few taxes were collected", c: "The end of all warfare", d: "Free land for all", ans: "A", why: "Many lost land and became bonded labourers." },
    { q: "Akbar's administrative checks and balances were intended to:", a: "prevent any one official from becoming too powerful", b: "increase the number of provinces", c: "reduce the army", d: "abolish the mansabdari system", ans: "A", why: "Ministers were assigned to each subah with checks between officials." },
    { q: "The chapter's account of Aurangzeb is balanced in that it:", a: "notes both his religious policy and political motives", b: "praises him without evidence", c: "denies he ruled", d: "ignores his farmans", ans: "A", why: "It cites his edicts and also the grants some temples received." },
    { q: "The main consequence of Timur's invasion of 1398 was:", a: "Delhi was ruined and the Sultanate shrank", b: "the Mughal Empire was founded", c: "the Portuguese arrived", d: "Vijayanagara was founded", ans: "A", why: "After the raid, the Lodis rose but Sultanate territory had shrunk greatly." },
    { q: "Which factor best explains why the Ahoms resisted Mughal conquest?", a: "Difficult terrain and strong local organisation", b: "They had no neighbours", c: "They used only cavalry", d: "They paid tribute to Delhi", ans: "A", why: "The northeast's terrain and Ahom organisation helped them win at Saraighat." },
    { q: "The chapter's overall view of India between the 11th and 17th centuries is that it was:", a: "politically unstable but economically and culturally resilient", b: "completely isolated from the world", c: "free of conflict", d: "poor and without trade", ans: "A", why: "It describes an age of repeated reshaping, prosperity for some and resilience." },
    { q: "The decline of Mughal power after 1707 is linked in the chapter to:", a: "costly Deccan wars and the rise of regional powers", b: "the building of Fatehpur Sikri", c: "the death of Todar Mal", d: "the end of the hundi system", ans: "A", why: "Aurangzeb's campaigns and regional rebellions eroded imperial strength." },
  ]),
];
