// Class 8 Social Science — Exploring Society: India and Beyond, Part I, Chapter 3
// Theme B: Tapestry of the Past | Discipline: History
// 3 quizzes (easy / medium / hard), 20 questions each, 20 minutes.

const chapter = "The Rise of the Marathas";
const book = "Exploring Society Part I";
const discipline = "History";
const chapterNumber = 3;

const quiz = (level, blurb, questions) => ({
  book, discipline, chapter, chapterNumber, level,
  quizTitle: `Class 8 Social Science: The Rise of the Marathas (${level[0].toUpperCase()}${level.slice(1)} Level)`,
  description: `NCERT Class 8 Exploring Society: India and Beyond, Part I, Chapter 3 — The Rise of the Marathas (History, Theme B). ${blurb} (20 questions, 20 minutes)`,
  durationMinutes: 20,
  questions,
});

export default [
  quiz("easy", "Easy level: people, places and events", [
    { q: "The Marathas are native to:", a: "the Deccan plateau, mainly present-day Maharashtra", b: "the Gangetic plains", c: "the Himalayas", d: "the northeast", ans: "A", why: "They are identified with Marathi, the language of Maharashtra." },
    { q: "Chhatrapati Shivaji was born in:", a: "1630", b: "1600", c: "1674", d: "1680", ans: "A", why: "He was born in 1630 in the Bhonsle clan." },
    { q: "Chhatrapati Shivaji's mother was:", a: "Jijabai", b: "Tarabai", c: "Ahilyabai", d: "Kashibai", ans: "A", why: "Jijabai raised him at the family's jagir in Pune." },
    { q: "Chhatrapati Shivaji's father was:", a: "Shahji", b: "Sambhaji", c: "Rajaram", d: "Ekoji", ans: "A", why: "Shahji served the Deccan sultanates and was often away." },
    { q: "The capital of the Yadava dynasty was:", a: "Devagiri", b: "Raigad", c: "Pune", d: "Thanjavur", ans: "A", why: "Devagiri is present-day Daulatabad." },
    { q: "Chhatrapati Shivaji was crowned in:", a: "1674", b: "1666", c: "1680", d: "1707", ans: "A", why: "The coronation was held at Raigad with Vedic rites." },
    { q: "The coronation of Chhatrapati Shivaji took place at:", a: "Raigad", b: "Pratapgad", c: "Purandar", d: "Gingee", ans: "A", why: "Raigad was the strong mountain fortress used for the ceremony." },
    { q: "The Maratha kingdom was called:", a: "Swarajya", b: "Subah", c: "Jagir", d: "Iqta", ans: "A", why: "Swarajya means self-rule or a sovereign kingdom." },
    { q: "The wagh nakh was:", a: "a weapon shaped like a tiger's claw", b: "a type of fort", c: "a coin", d: "a tax", ans: "A", why: "Chhatrapati Shivaji used it against Afzal Khan." },
    { q: "Afzal Khan was a general of the:", a: "Bijapur Sultanate", b: "Mughal Empire", c: "British", d: "Portuguese", ans: "A", why: "Bijapur sent him against the rising Maratha power." },
    { q: "Shaista Khan was a:", a: "Mughal nobleman", b: "Maratha Peshwa", c: "Siddi admiral", d: "Rajput king", ans: "A", why: "Aurangzeb sent him to invade Maratha territory." },
    { q: "The wealthy port city sacked by Chhatrapati Shivaji was:", a: "Surat", b: "Goa", c: "Calicut", d: "Masulipatnam", ans: "A", why: "He sacked Surat and took treasure worth almost a crore of rupees." },
    { q: "Rajaram fled to which place after Sambhaji's death?", a: "Gingee", b: "Raigad", c: "Pune", d: "Thanjavur", ans: "A", why: "Gingee is in present-day Tamil Nadu." },
    { q: "The Maratha defeat at Panipat took place in:", a: "1761", b: "1754", c: "1771", d: "1818", ans: "A", why: "The Marathas lost to the Afghans at Panipat in 1761." },
    { q: "Delhi was recaptured by the Marathas in 1771 under:", a: "Mahadji Shinde", b: "Kanhoji Angre", c: "Nana Phadnavis", d: "Serfoji II", ans: "A", why: "Mahadji Shinde, also called Scindia, led the recapture." },
    { q: "The Peshwa was the Maratha:", a: "prime minister", b: "commander of the navy", c: "chief justice", d: "head of religious affairs", ans: "A", why: "Peshwa is a Persian term for prime minister." },
    { q: "Chauth was a tax of:", a: "25 per cent", b: "10 per cent", c: "50 per cent", d: "5 per cent", ans: "A", why: "Sardeshmukhi was an additional 10 per cent." },
    { q: "Maratha soldiers whose horses and equipment were paid by the state were called:", a: "bargirs", b: "shiledars", c: "iqtadars", d: "mansabdars", ans: "A", why: "Shiledars paid for their own horses and equipment." },
    { q: "Kanhoji Angre is known for:", a: "Maratha naval victories", b: "building the Taj Mahal", c: "founding the Khalsa", d: "translating the Ramayana", ans: "A", why: "He used geography and tactics to win naval battles." },
    { q: "Ahilyabai Holkar rebuilt the Kashi Vishwanath temple in:", a: "Varanasi", b: "Ujjain", c: "Pune", d: "Indore", ans: "A", why: "She also rebuilt the Somnath temple in Gujarat." },
  ]),

  quiz("medium", "Medium level: administration, warfare and culture", [
    { q: "Chhatrapati Shivaji abolished hereditary posts and instead:", a: "paid officials salaries from the treasury", b: "gave land to every official", c: "made posts elective", d: "left posts vacant", ans: "A", why: "Salaried officials could be transferred and did not become too powerful." },
    { q: "The Ashta Pradhan was:", a: "a council of eight ministers", b: "a group of eight forts", c: "an eight-fold tax", d: "eight navy squadrons", ans: "A", why: "It assisted Chhatrapati Shivaji in administration." },
    { q: "In the Maratha council, the Pradhan was the:", a: "prime minister", b: "finance minister", c: "commander-in-chief", d: "chief justice", ans: "A", why: "The Amatya handled finance and the Senapati the army." },
    { q: "The Nyayadhish in the Maratha council was the:", a: "chief justice", b: "minister for foreign affairs", c: "head of religious affairs", d: "intelligence minister", ans: "A", why: "The Mantri handled intelligence and the Sumant foreign affairs." },
    { q: "Sardeshmukhi was levied as:", a: "an additional 10 per cent over chauth", b: "a replacement for chauth", c: "a tax on temples", d: "a tax on imports only", ans: "A", why: "Chauth was 25 per cent and sardeshmukhi added 10 per cent." },
    { q: "In return for chauth, the Marathas:", a: "protected the province and did not interfere in its internal matters", b: "took over its administration", c: "abolished its army", d: "converted its temples", ans: "A", why: "This arrangement was also approved by the Mughals in treaties." },
    { q: "The main strength of Maratha power initially lay in:", a: "forts", b: "elephants", c: "a permanent standing army", d: "European artillery", ans: "A", why: "Forts controlled routes and sheltered troops in guerrilla warfare." },
    { q: "Guerrilla warfare is a style of fighting that uses:", a: "small groups, speed, surprise and knowledge of terrain", b: "large open-field battles only", c: "naval blockades only", d: "siege towers", ans: "A", why: "It lets smaller forces defeat bigger armies." },
    { q: "The raid on Shaista Khan's camp is compared in the chapter to a modern:", a: "surgical strike", b: "peace treaty", c: "trade embargo", d: "census", ans: "A", why: "It targeted one person with minimal wider damage." },
    { q: "Chhatrapati Shivaji escaped from Agra by:", a: "hiding in baskets of fruit and sweets", b: "digging a tunnel", c: "bribing the emperor", d: "sailing down a river", ans: "A", why: "He sent gifts daily until guards stopped checking the baskets." },
    { q: "The treaty of Purandar was made with the Rajput general:", a: "Jai Singh", b: "Afzal Khan", c: "Shaista Khan", d: "Mahadji Shinde", ans: "A", why: "Chhatrapati Shivaji had to give up part of his kingdom." },
    { q: "The Rajyabhisheka shaka was:", a: "an era started by Chhatrapati Shivaji", b: "a tax on trade", c: "a naval pass", d: "a type of coin", ans: "A", why: "Starting his own era asserted his sovereignty." },
    { q: "The dakshina-digvijaya refers to:", a: "the conquest of the South", b: "the conquest of Bengal", c: "a treaty with the Mughals", d: "a naval expedition to Oman", ans: "A", why: "It began in 1677 and gave the Marathas strategic depth." },
    { q: "The Maratha cavalry was divided into:", a: "bargirs and shiledars", b: "iqtadars and jagirdars", c: "subahs and tarafs", d: "panchayats and kotwals", ans: "A", why: "The state paid for bargirs' equipment; shiledars paid their own." },
    { q: "Maratha rockets were in use from the time of:", a: "Chhatrapati Shivaji", b: "Serfoji II", c: "Kanhoji Angre", d: "Nana Phadnavis", ans: "A", why: "Metal tube rockets were being used by 1770." },
    { q: "The cartaz was a:", a: "naval trade pass", b: "land revenue document", c: "temple grant", d: "military rank", ans: "A", why: "Europeans forced Indian ships to buy passes; the Marathas challenged this." },
    { q: "The kotwal was responsible for:", a: "law and order in a city", b: "collecting chauth", c: "commanding the navy", d: "translating texts", ans: "A", why: "Kotwals were deployed in towns such as Pune and Indore." },
    { q: "The Rajya-Vyavahara-Kosha was commissioned to:", a: "promote Marathi by giving Sanskrit equivalents for Persian terms", b: "record land revenue", c: "list forts", d: "describe European warfare", ans: "A", why: "It reduced foreign loanwords in Maratha diplomacy." },
    { q: "Ekoji established Maratha rule in:", a: "Thanjavur", b: "Gingee", c: "Nagpur", d: "Indore", ans: "A", why: "Ekoji was Chhatrapati Shivaji's half-brother." },
    { q: "Serfoji II is associated with the development of:", a: "modern Carnatic music", b: "the Maratha navy", c: "the chauth system", d: "the Khalsa", ans: "A", why: "Carnatic music took shape under his patronage in Thanjavur." },
  ]),

  quiz("hard", "Hard level: strategy, change and interpretation", [
    { q: "Why was building a navy a 'revolutionary step' for Chhatrapati Shivaji?", a: "Indian powers of the time had no full-time naval force to protect the coast", b: "Navies were banned by the Mughals", c: "Ships could not be built in India", d: "The Portuguese had no ships", ans: "A", why: "Bijapur had merchant ships but no coastguard fleet, and Mughal naval use was limited." },
    { q: "What did the killing of Afzal Khan at Pratapgad achieve?", a: "It broke Bijapur's attempt to crush the new Maratha power", b: "It ended the Mughal Empire", c: "It gave the Marathas a navy", d: "It began the Anglo-Maratha wars", ans: "A", why: "The Bijapur army was routed by guerrilla attacks after the meeting." },
    { q: "Why did Chhatrapati Shivaji sack Surat?", a: "As retaliation for Shaista Khan's three-year campaign", b: "To capture European factories for trade", c: "To punish the Portuguese", d: "To fund the Thanjavur kingdom", ans: "A", why: "He still avoided religious places and spared a charitable man's house." },
    { q: "The sacking of Surat mattered politically because it:", a: "damaged Mughal prestige and forced Aurangzeb to respond", b: "ended the Maratha navy", c: "made Surat a Maratha capital", d: "ended the slave trade", ans: "A", why: "Aurangzeb then sent Jai Singh against him." },
    { q: "Why did Chhatrapati Shivaji's escape from Agra matter?", a: "It let him resume building an independent kingdom", b: "It ended the Mughal Empire", c: "It gave him control of Delhi", d: "It made him a Mughal general", ans: "A", why: "Aurangzeb never captured him again." },
    { q: "The conquest of the South gave the Marathas:", a: "strategic depth against Mughal invasion", b: "control of the sea route to Europe", c: "the Mughal treasury", d: "the Bijapur navy", ans: "A", why: "Territory in Karnataka and Tamil Nadu provided room to manoeuvre." },
    { q: "Why did the Maratha state become more decentralised after Chhatrapati Shivaji?", a: "Chiefs and the Peshwa gained power as the empire expanded", b: "The Chhatrapati abolished all offices", c: "The Mughals took over administration", d: "Forts lost all importance", ans: "A", why: "The centre remained nominal while regional chiefs wielded real power." },
    { q: "The Peshwas Bajirao I and Nanasaheb are credited with:", a: "pan-Indian Maratha expansion", b: "building the Maratha navy", c: "founding the Khalsa", d: "ending chauth", ans: "A", why: "They led the northward and wider expansion of Maratha power." },
    { q: "How did the Marathas recover after the 1761 Panipat defeat?", a: "Under Peshwa Madhavrao I they quickly rebuilt their power", b: "They gave up all northern territory permanently", c: "They allied with the Afghans", d: "They moved their capital to Lahore", ans: "A", why: "They recaptured Delhi in 1771 under Mahadji Shinde." },
    { q: "Why did the British finally end Maratha power?", a: "Maratha internal disunity and better British organisation and technology", b: "The Marathas had no forts", c: "The Mughals helped the British", d: "The Marathas had no cavalry", ans: "A", why: "Three Anglo-Maratha wars between 1775 and 1818 ended in British victory." },
    { q: "Nana Phadnavis is remembered for:", a: "organising the first pan-Indian anti-British alliance", b: "founding the Maratha navy", c: "building the Konark temple", d: "writing the Ain-i-Akbari", ans: "A", why: "He even joined former adversaries like Hyder Ali and the Nizam." },
    { q: "Why did Chhatrapati Shivaji transfer officials periodically?", a: "So that no official could become powerful enough to dictate to the king", b: "To increase their salaries", c: "To give them land", d: "To train them in naval warfare", ans: "A", why: "Rotation prevented local power centres from forming." },
    { q: "Chhatrapati Shivaji's letter about teak and mango trees shows his concern for:", a: "the people's long-term welfare and avoiding the use of force", b: "increasing timber exports", c: "building more palaces", d: "taxing fruit trees", ans: "A", why: "He told officials to take permission and never oppress people." },
    { q: "Chauth and sardeshmukhi are best understood as:", a: "protection taxes levied outside directly ruled territory", b: "religious taxes on temples", c: "customs duties on European goods", d: "land revenue inside Swarajya", ans: "A", why: "The Marathas protected those provinces and left their administration alone." },
    { q: "The bargir system was significant because it:", a: "let the state equip cavalry without giving them land", b: "replaced forts", c: "ended the navy", d: "abolished salaries", ans: "A", why: "The state paid for horses and equipment, unlike the shiledars." },
    { q: "Why did the Marathas challenge the European cartaz system?", a: "It forced Indian ships to buy passes from Europeans", b: "It banned all Indian trade", c: "It taxed only Maratha goods", d: "It was a religious tax", ans: "A", why: "The Marathas began demanding passes from Europeans instead, who called Kanhoji Angre a pirate." },
    { q: "The Maratha judicial system was notable for:", a: "moderation in using capital punishment", b: "abolishing all courts", c: "trial only by the king", d: "use of European judges", ans: "A", why: "Local panchayats delivered justice, with appeal to a Maratha chief." },
    { q: "Tarabai's main contribution was:", a: "organising northward Maratha expansion while Aurangzeb was in the Deccan", b: "founding the Thanjavur dynasty", c: "building the Maratha navy", d: "signing the treaty of Purandar", ans: "A", why: "She sent armies north while Mughal forces were tied down." },
    { q: "Ahilyabai Holkar's rule is remembered for:", a: "wise administration and restoring temples, ghats and roads across India", b: "conquering Delhi", c: "creating the Maratha navy", d: "ending the chauth system", ans: "A", why: "She rebuilt Kashi Vishwanath and Somnath and promoted Maheshwar weaving." },
    { q: "The Thanjavur Marathas contributed to a 'syncretic' culture, meaning they:", a: "blended Maratha and Tamil traditions in art and music", b: "rejected all local traditions", c: "ruled only through the army", d: "banned regional languages", ans: "A", why: "Their courts produced new forms in painting, dance and music." },
  ]),
];
