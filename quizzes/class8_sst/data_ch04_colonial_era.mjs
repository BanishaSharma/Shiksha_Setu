// Class 8 Social Science — Exploring Society: India and Beyond, Part I, Chapter 4
// Theme B: Tapestry of the Past | Discipline: History
// 3 quizzes (easy / medium / hard), 20 questions each, 20 minutes.

const chapter = "The Colonial Era in India";
const book = "Exploring Society Part I";
const discipline = "History";
const chapterNumber = 4;

const quiz = (level, blurb, questions) => ({
  book, discipline, chapter, chapterNumber, level,
  quizTitle: `Class 8 Social Science: The Colonial Era in India (${level[0].toUpperCase()}${level.slice(1)} Level)`,
  description: `NCERT Class 8 Exploring Society: India and Beyond, Part I, Chapter 4 — The Colonial Era in India (History, Theme B). ${blurb} (20 questions, 20 minutes)`,
  durationMinutes: 20,
  questions,
});

export default [
  quiz("easy", "Easy level: powers, places and key events", [
    { q: "Colonialism means one country:", a: "taking control of another region and imposing its systems", b: "trading peacefully with another region", c: "sending students abroad", d: "sharing technology freely", ans: "A", why: "Colonialism involves settlements and imposed political, economic and cultural systems." },
    { q: "Vasco da Gama reached Calicut in:", a: "1498", b: "1510", c: "1600", d: "1757", ans: "A", why: "His arrival opened the sea route and began European colonisation in India." },
    { q: "Goa became the capital of the Portuguese colony in:", a: "1510", b: "1498", c: "1560", d: "1668", ans: "A", why: "The Portuguese captured Goa in 1510." },
    { q: "The Portuguese Inquisition in Goa was established in:", a: "1560", b: "1498", c: "1741", d: "1812", ans: "A", why: "It persecuted Hindus, Muslims, Jews and converts, and was abolished only in 1812." },
    { q: "The Dutch were defeated at the Battle of Colachel in:", a: "1741", b: "1668", c: "1757", d: "1761", ans: "A", why: "Travancore's forces under Marthanda Varma defeated them." },
    { q: "The French established their trading post at Pondicherry in:", a: "1674", b: "1668", c: "1742", d: "1763", ans: "A", why: "Their first post was at Surat in 1668, followed by Pondicherry in 1674." },
    { q: "Dupleix was Governor-General of French India from:", a: "1742 to 1754", b: "1668 to 1674", c: "1746 to 1763", d: "1757 to 1761", ans: "A", why: "He pioneered strategies later used by the British." },
    { q: "The Battle of Plassey was fought in:", a: "1757", b: "1761", c: "1770", d: "1857", ans: "A", why: "Clive's victory over Siraj-ud-daulah began Company rule in Bengal." },
    { q: "Mir Jafar is remembered in India as a synonym for:", a: "traitor", b: "hero", c: "poet", d: "saint", ans: "A", why: "He stood aside at Plassey in exchange for being made Nawab." },
    { q: "The great famine in Bengal occurred in:", a: "1770-1772", b: "1857-1859", c: "1876-1878", d: "1943-1945", ans: "A", why: "Harsh revenue collection during crop failure killed about one-third of Bengal's people." },
    { q: "The Great Famine of 1876-1878 mainly affected:", a: "the Deccan plateau", b: "Bengal", c: "Punjab", d: "Assam", ans: "A", why: "Up to 8 million people died, mostly in the Deccan." },
    { q: "Macaulay's Minute on Indian Education was issued in:", a: "1835", b: "1812", c: "1858", d: "1901", ans: "A", why: "It pushed English education and marginalised traditional schools." },
    { q: "In 1858 the British Crown:", a: "ended the East India Company's rule and began the Raj", b: "gave India independence", c: "abolished the army", d: "left India", ans: "A", why: "Direct Crown rule followed the Great Rebellion of 1857." },
    { q: "Mangal Pandey attacked British officers at:", a: "Barrackpore", b: "Meerut", c: "Kanpur", d: "Jhansi", ans: "A", why: "His execution spread discontent among sepoys." },
    { q: "The 1857 rebels in Delhi proclaimed as their leader:", a: "Bahadur Shah Zafar", b: "Nana Saheb", c: "Rani Lakshmibai", d: "Tatia Tope", ans: "A", why: "The aged Mughal emperor was made the symbolic leader." },
    { q: "Rani Lakshmibai fought to defend:", a: "Jhansi", b: "Kanpur", c: "Lucknow", d: "Meerut", ans: "A", why: "She resisted British annexation of her kingdom." },
    { q: "The Santhal Rebellion (1855-56) was led by:", a: "Sidhu and Kanhu Murmu", b: "Nana Saheb and Tatia Tope", c: "Mangal Pandey", d: "Rani Abbakka", ans: "A", why: "The brothers led resistance to moneylenders and landlords." },
    { q: "The Indigo Revolt took place in:", a: "Bengal", b: "Punjab", c: "Madras", d: "Bombay", ans: "A", why: "Peasants in northern Bengal were forced to grow indigo." },
    { q: "The East India Company received its royal charter from:", a: "Queen Elizabeth I", b: "Queen Victoria", c: "King George III", d: "Oliver Cromwell", ans: "A", why: "The charter gave it special powers, including raising a private army." },
    { q: "The cartaz was a Portuguese:", a: "naval pass", b: "land tax", c: "temple grant", d: "military rank", ans: "A", why: "Ships without a pass were seized in the Arabian Sea." },
  ]),

  quiz("medium", "Medium level: expansion, economy and resistance", [
    { q: "The British expanded control by:", a: "offering military support to rulers against rivals", b: "refusing all political contact", c: "buying land from peasants", d: "converting rulers by force only", ans: "A", why: "They inserted themselves into Indian conflicts as power brokers." },
    { q: "The Doctrine of Lapse allowed annexation when a ruler:", a: "died without a natural male heir", b: "refused to trade", c: "raised taxes", d: "built a fort", ans: "A", why: "It ignored the Hindu tradition of adoption." },
    { q: "Under the subsidiary alliance, a ruler had to:", a: "pay for British troops and conduct foreign relations through the British", b: "give up all internal autonomy", c: "convert to Christianity", d: "disband his army entirely", ans: "A", why: "It appeared to preserve sovereignty while transferring real power." },
    { q: "The first ruler to enter a subsidiary alliance in 1798 was the ruler of:", a: "Hyderabad", b: "Mysore", c: "Travancore", d: "Jammu and Kashmir", ans: "A", why: "Several others followed soon after." },
    { q: "At Plassey, the British were helped by:", a: "Mir Jafar's forces standing aside", b: "a large French army", c: "the Mughal emperor", d: "the Maratha navy", ans: "A", why: "Most of the Nawab's army did not fight." },
    { q: "The 1770 Bengal famine was worsened by:", a: "high cash revenue demands regardless of harvest", b: "too little taxation", c: "free grain imports", d: "a ban on farming", ans: "A", why: "The Company even increased land tax during the famine." },
    { q: "During the 1876-1878 famine, the British continued to:", a: "export grain to Britain", b: "import rice in large amounts", c: "ban all exports", d: "distribute free food everywhere", ans: "A", why: "About a million tonnes of rice a year were exported during the famine." },
    { q: "Lord Lytton's famine policy was based on:", a: "non-interference with food prices", b: "price controls", c: "free kitchens in every village", d: "banning grain exports", ans: "A", why: "He ordered no government interference to reduce food prices." },
    { q: "Dadabhai Naoroji's 1901 book was titled:", a: "Poverty and Un-British Rule in India", b: "The Economic History of India", c: "Anandamath", d: "The Future We Choose", ans: "A", why: "He compiled British reports to show the drain of wealth." },
    { q: "Romesh Chunder Dutt contributed to this debate with his:", a: "Economic History of India", b: "Ain-i-Akbari", c: "Rajya-Vyavahara-Kosha", d: "Arthashastra", ans: "A", why: "He did a similar exercise to Naoroji's." },
    { q: "British textile policy harmed Indian weavers by:", a: "taxing Indian cloth heavily while letting British goods in cheaply", b: "buying all Indian cloth", c: "giving weavers free machines", d: "banning British imports", ans: "A", why: "High duties abroad and low tariffs at home ruined the export market." },
    { q: "William Bentinck's remark about 'the bones of the cotton weavers' referred to:", a: "the ruin of Indian weavers", b: "the growth of railways", c: "the spread of schools", d: "the building of canals", ans: "A", why: "He described the desperate condition of the weaving communities." },
    { q: "Charles Metcalfe described Indian village communities as:", a: "'little republics'", b: "'royal courts'", c: "'foreign colonies'", d: "'military camps'", ans: "A", why: "He noted that they survived while dynasties fell." },
    { q: "Macaulay wanted to create Indians who were:", a: "'Indian in blood and colour, but English in taste'", b: "'fully trained in Sanskrit'", c: "'loyal only to Indian rulers'", d: "'experts in Persian law'", ans: "A", why: "This served the colonial administration's need for clerks." },
    { q: "The main purpose of colonial railway construction was to:", a: "move raw materials to ports and troops to trouble spots", b: "connect villages for pilgrims", c: "promote Indian industry", d: "carry students to schools", ans: "A", why: "Routes served colonial economic and military needs, not local trade patterns." },
    { q: "The Vellore Mutiny of 1806 was triggered by:", a: "new uniform rules that offended religious practices", b: "a pay cut for officers", c: "the Doctrine of Lapse", d: "the Indigo tax", ans: "A", why: "Sepoys were forbidden religious marks and required to shave beards." },
    { q: "The immediate trigger for the 1857 revolt was rumours about:", a: "rifle cartridges greased with cow and pig fat", b: "new railway lines", c: "a new land tax", d: "the annexation of Punjab", ans: "A", why: "The rumours offended both Hindu and Muslim sepoys." },
    { q: "The Sannyasi-Fakir rebellion began in Bengal after:", a: "the famine of 1770", b: "the Battle of Plassey", c: "the Revolt of 1857", d: "the Battle of Colachel", ans: "A", why: "New land and taxation policies restricted the ascetics' movements." },
    { q: "Bankim Chandra Chattopadhyay's novel inspired by that rebellion was:", a: "Anandamath", b: "Devendra Kuravanji", c: "Rajatarangini", d: "Godan", ans: "A", why: "It contained 'Vande Mataram', later India's national song." },
    { q: "The Kol Uprising (1831-32) took place in:", a: "Chota Nagpur", b: "Malabar", c: "Punjab", d: "Assam", ans: "A", why: "Land policies favouring outsiders provoked the Kol tribes." },
  ]),

  quiz("hard", "Hard level: causes, consequences and evidence", [
    { q: "Why does the chapter call the British conquest 'disguised as commercial enterprise'?", a: "The Company posed as traders while building political and military power", b: "It never used military force", c: "It had no royal charter", d: "It avoided all Indian rulers", ans: "A", why: "Its agents acted as power brokers before ruling directly." },
    { q: "The key lesson of Plassey for the Company was that:", a: "Indian rivals could be defeated by exploiting divisions", b: "French help was essential", c: "large armies always win", d: "naval power was useless", ans: "A", why: "The 'divide and rule' approach became central to Company expansion." },
    { q: "Why did the Doctrine of Lapse create widespread resentment?", a: "It denied Indian royal houses their legitimate adoption tradition", b: "It raised peasant taxes", c: "It ended the Mughal Empire", d: "It banned the English language", ans: "A", why: "Annexations on this basis contributed to the 1857 Rebellion." },
    { q: "The subsidiary alliance was 'an empire on the cheap' because:", a: "Indian rulers paid for British troops that controlled them", b: "Britain paid all costs of Indian armies", c: "it avoided all military spending", d: "it gave India free trade", ans: "A", why: "The British gained control without paying for direct administration." },
    { q: "The Bengal famine of 1770 shows the link between:", a: "revenue policy and mass starvation", b: "railways and trade", c: "education and employment", d: "navy and commerce", ans: "A", why: "Cash demands continued even as crops failed." },
    { q: "One reason the 1876-78 famine was so severe was:", a: "official faith in free-market prices plus continued grain exports", b: "too much government relief", c: "a ban on cash crops", d: "excessive rainfall", ans: "A", why: "Lytton refused to intervene in prices while grain was exported." },
    { q: "Naoroji's and Dutt's work mattered because they:", a: "used British official reports to quantify the drain of wealth", b: "relied only on folklore", c: "denied any economic impact", d: "focused only on military history", ans: "A", why: "Their estimates gave the nationalist argument an economic basis." },
    { q: "The estimate that Britain drained about 45 trillion dollars (1765-1938) was made by:", a: "Utsa Patnaik", b: "Angus Maddison", c: "William Digby", d: "Brooks Adams", ans: "A", why: "She included charges for railways, telegraphs and wars." },
    { q: "How did colonial policy reverse India's economic position?", a: "India went from about a quarter of world GDP to about 5 per cent", b: "India's share rose steadily", c: "India's share stayed constant", d: "India had no measurable GDP", ans: "A", why: "Deindustrialisation and the drain reduced India to one of the poorest countries." },
    { q: "Why does the chapter say Indians 'funded their own subjugation'?", a: "Indian taxes paid for the army, administration and railways", b: "Indians volunteered for the army", c: "Britain gave India free infrastructure", d: "Indian rulers paid no taxes", ans: "A", why: "Infrastructure and administration served colonial interests but Indian revenue paid for them." },
    { q: "The 1835 education policy had a lasting social effect because it:", a: "created a divide between English-educated elites and the masses", b: "made Sanskrit compulsory", c: "ended all schooling", d: "trained only engineers", ans: "A", why: "English became a language of prestige, deepening divisions." },
    { q: "Metcalfe's praise of village communities suggests that:", a: "effective local self-government existed before colonial rule", b: "villages had no organisation", c: "British rule improved local governance", d: "villages were purely military units", ans: "A", why: "The British replaced these bodies with a centralised bureaucracy." },
    { q: "Why is 'Sepoy Mutiny' considered an inadequate name for 1857?", a: "It was far wider than a soldiers' mutiny, involving many groups", b: "No soldiers took part", c: "It happened outside India", d: "It was led only by officers", ans: "A", why: "Historians prefer 'Great Rebellion of 1857'." },
    { q: "Why did the 1857 rebellion fail, according to many historians?", a: "It lacked unified command and a consistent strategy", b: "It had no leaders", c: "It had too many weapons", d: "It was supported by Britain", ans: "A", why: "Despite heroic leaders, coordination was missing." },
    { q: "What did the British do to the Indian Army after 1858?", a: "Reorganised it to prevent future unified resistance", b: "Disbanded it completely", c: "Handed it to the Mughals", d: "Recruited only British soldiers", ans: "A", why: "The Crown also shifted from expansion to consolidation." },
    { q: "The Santhal Rebellion's wider significance was that it:", a: "inspired other tribal communities to resist", b: "ended British rule", c: "created a new princely state", d: "stopped all land taxation", ans: "A", why: "Though crushed brutally, it encouraged further resistance." },
    { q: "The Indigo Revolt shows that peasant grievances were rooted in:", a: "forced commercial cropping and debt", b: "religious conversion", c: "military conscription", d: "language policy", ans: "A", why: "Planters forced indigo and trapped peasants in debt slavery." },
    { q: "The Battle of Colachel is significant in world history because:", a: "an Asian power defeated a European colonial force", b: "it ended the Mughal Empire", c: "it began the British Raj", d: "it created the East India Company", ans: "A", why: "Such victories were rare in the colonial period." },
    { q: "The chapter's judgement on the 'civilising mission' is that it:", a: "was a claim contradicted by exploitation and loss of independence", b: "accurately described British rule", c: "was supported by Indian rulers", d: "ended famines in India", ans: "A", why: "The book stresses subjugation, resource extraction and cultural imposition." },
    { q: "Which pair best matches a resistance movement with its region?", a: "Kol Uprising — Chota Nagpur", b: "Indigo Revolt — Punjab", c: "Santhal Rebellion — Malabar", d: "Sannyasi-Fakir — Tamil Nadu", ans: "A", why: "The Kol rose in Chota Nagpur, the Santhals in Jharkhand-Bengal-Bihar, indigo in Bengal." },
  ]),
];
