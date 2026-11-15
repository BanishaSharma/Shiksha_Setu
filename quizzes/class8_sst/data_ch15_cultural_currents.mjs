// Class 8 Social Science — Exploring Society: India and Beyond, Part II, Chapter 15
// Theme C: Our Cultural Heritage and Knowledge Traditions | Discipline: Culture
// 3 quizzes (easy / medium / hard), 20 questions each, 20 minutes.

const chapter = "Cultural Currents: 13th to 17th Centuries";
const book = "Exploring Society Part II";
const discipline = "Culture";
const chapterNumber = 15;

const quiz = (level, blurb, questions) => ({
  book, discipline, chapter, chapterNumber, level,
  quizTitle: `Class 8 Social Science: Cultural Currents: 13th to 17th Centuries (${level[0].toUpperCase()}${level.slice(1)} Level)`,
  description: `NCERT Class 8 Exploring Society: India and Beyond, Part II, Chapter 15 — Cultural Currents: 13th to 17th Centuries (Culture, Theme C). ${blurb} (20 questions, 20 minutes)`,
  durationMinutes: 20,
  questions,
});

export default [
  quiz("easy", "Easy level: saints, arts and everyday culture", [
    { q: "Culture refers to:", a: "the shared way of life of a group of people", b: "only written laws", c: "only buildings", d: "only food", ans: "A", why: "It includes values, customs, art, literature and knowledge." },
    { q: "Bhakti means:", a: "devotion to the divine", b: "rule by a king", c: "trade by sea", d: "military training", ans: "A", why: "The bhakti marga is the path of devotion." },
    { q: "Kabir lived in the 15th century in present-day:", a: "Uttar Pradesh", b: "Kerala", c: "Bengal", d: "Gujarat", ans: "A", why: "He was raised by a weaver couple and wrote of one god." },
    { q: "Ravidas was born into a family of:", a: "leather-workers", b: "weavers", c: "priests", d: "soldiers", ans: "A", why: "His poetry promoted equality and the oneness of all." },
    { q: "The sacred text of the Sikhs is the:", a: "Guru Granth Sahib", b: "Rigveda", c: "Ramayana", d: "Ain-i-Akbari", ans: "A", why: "It preserves Guru Nanak's teachings and hymns of saints." },
    { q: "Mirabai was a bhakti saint from:", a: "Rajasthan", b: "Bengal", c: "Tamil Nadu", d: "Odisha", ans: "A", why: "Chaitanya Mahaprabhu was in the east." },
    { q: "Sufism is a path of Islam focused on:", a: "devotion and an inner search for god", b: "military conquest", c: "trade rules", d: "court etiquette", ans: "A", why: "Sufi music became an important part of spiritual life." },
    { q: "Qawwali is a form of:", a: "Sufi devotional song", b: "temple dance", c: "court painting", d: "folk theatre", ans: "A", why: "It fuses local classical styles with Sufi devotion." },
    { q: "Zikr means:", a: "remembrance of God through chanting", b: "a type of painting", c: "a garden design", d: "a court title", ans: "A", why: "It is a Sufi meditative practice." },
    { q: "Purandaradasa is called the father of:", a: "Carnatic music", b: "Hindustani music", c: "dhrupad", d: "qawwali", ans: "A", why: "He composed a vast number of kirtanas." },
    { q: "The Natyashastra is a text about:", a: "dance, drama and music", b: "mathematics", c: "medicine", d: "architecture", ans: "A", why: "It brought several disciplines together." },
    { q: "Patachitra is a traditional art of:", a: "cloth painting used in storytelling", b: "stone carving", c: "metal work", d: "pottery", ans: "A", why: "Travelling bards used it to narrate epics." },
    { q: "Indian classical music developed in two streams:", a: "Hindustani in the north and Carnatic in the south", b: "dhrupad and qawwali", c: "folk and film", d: "temple and court", ans: "A", why: "Both are classical traditions with regional roots." },
    { q: "Tansen became one of the nine ratnas of which emperor's court?", a: "Akbar", b: "Shah Jahan", c: "Aurangzeb", d: "Babur", ans: "A", why: "He was renowned for his music." },
    { q: "Amir Khusrau is credited with developing the:", a: "qawwali", b: "dhrupad", c: "sitar", d: "tabla", ans: "A", why: "He fused Indian, Persian and Arabic singing traditions." },
    { q: "Paper reached India in about the:", a: "10th or 11th century", b: "5th century", c: "15th century", d: "18th century", ans: "A", why: "Artists then moved from walls to paper." },
    { q: "A charbagh garden is divided into:", a: "four parts", b: "two terraces", c: "eight sections", d: "a circle", ans: "A", why: "Waterways represent the rivers of Paradise." },
    { q: "Razia Sultan was:", a: "the only female ruler of the Delhi Sultanate", b: "a Mughal empress", c: "a Sufi saint", d: "a Rajput queen", ans: "A", why: "She faced fierce opposition from nobles." },
    { q: "Nur Jahan was influential in the court of:", a: "Jahangir", b: "Akbar", c: "Aurangzeb", d: "Shah Jahan", ans: "A", why: "Coins were minted in her name." },
    { q: "Nalanda and Vikramashila were:", a: "major centres of learning destroyed in invasions", b: "Mughal forts", c: "port cities", d: "garden complexes", ans: "A", why: "Their destruction was an immense cultural loss." },
  ]),

  quiz("medium", "Medium level: knowledge, language and exchange", [
    { q: "The bhakti marga was open to all because it:", a: "did not require rituals or priests", b: "was reserved for scholars", c: "needed royal permission", d: "used only Sanskrit", ans: "A", why: "It emphasised devotion in local languages." },
    { q: "Kabir's doha compares wheat ground into flour with:", a: "the dissolving of differences between Ram and Rahim", b: "the making of bread", c: "the work of farmers", d: "the growth of cities", ans: "A", why: "He taught that distinctions disappear in the divine." },
    { q: "Khwaja Moinuddin Chishti and Nizamuddin Auliya encouraged:", a: "music as a way to connect with god", b: "the banning of music", c: "only Persian poetry", d: "royal rituals", ans: "A", why: "Both were famous Sufi saints." },
    { q: "Dara Shikoh translated how many Upanishads into Persian?", a: "52", b: "12", c: "108", d: "5", ans: "A", why: "He worked with scholars in Varanasi." },
    { q: "Dara Shikoh was executed by:", a: "Aurangzeb", b: "Shah Jahan", c: "Akbar", d: "Jahangir", ans: "A", why: "He was accused of heresy after being captured." },
    { q: "The Divya Prabandham and Tiruvachakam are:", a: "devotional hymns of the Alvars and Nayanars", b: "Mughal chronicles", c: "grammar texts", d: "medical treatises", ans: "A", why: "They were composed between the 6th and 9th centuries." },
    { q: "Dhrupad was developed to new heights under:", a: "Raja Mansingh Tomar of Gwalior", b: "Rajaraja Chola", c: "Krishnadevaraya", d: "Shah Jahan", ans: "A", why: "He was himself an accomplished composer." },
    { q: "The tabla's repertoire comes from the older instrument called the:", a: "pakhawaj", b: "sitar", c: "veena", d: "sarod", ans: "A", why: "Modern forms of the tabla evolved in this period." },
    { q: "Abul Fazl praised Hindu painters of the time in the:", a: "Ain-i-Akbari", b: "Akbarnama only", c: "Rajatarangini", d: "Baburnama", ans: "A", why: "He wrote that their pictures surpass conception." },
    { q: "In Akbar's atelier, painting was often:", a: "a collaboration between artists for lines, colours and finishing", b: "done by one artist only", c: "banned", d: "limited to portraits", ans: "A", why: "This collaborative method was common." },
    { q: "The Razmnama is a Persian translation of the:", a: "Mahabharata", b: "Ramayana", c: "Puranas", d: "Upanishads", ans: "A", why: "Akbar commissioned it and it was richly illustrated." },
    { q: "Mughal gardens were built around:", a: "forts, tombs and mosques", b: "only temples", c: "only markets", d: "only ports", ans: "A", why: "They followed the Persian charbagh design." },
    { q: "The purdah became more widespread in parts of north India mainly because:", a: "invasions increased fears for women's safety", b: "it was required by the Constitution", c: "women demanded it for work", d: "it was a British rule", ans: "A", why: "Women and children were sometimes enslaved during campaigns." },
    { q: "According to Fernao Nunes, women in Vijayanagara worked as:", a: "wrestlers, astrologers, accountants and musicians", b: "only domestic workers", c: "only soldiers", d: "only priests", ans: "A", why: "The Portuguese traveller described their varied roles." },
    { q: "The Kerala School of Mathematics is known for:", a: "early work on infinite series and calculus", b: "building temples", c: "mapmaking", d: "astronomy only", ans: "A", why: "Madhava's series expansions were a world first." },
    { q: "Madhava gave an exact value of pi as:", a: "an infinite series", b: "a fraction of 22/7 only", c: "a decimal of three places", d: "a geometric ratio", ans: "A", why: "This was a pioneering mathematical achievement." },
    { q: "Nilakantha Somayaji's planetary model of 1500 came before:", a: "Copernicus's heliocentric model of 1543", b: "Newton's laws", c: "Aryabhata's work", d: "the Kerala School", ans: "A", why: "His model placed Mercury and Venus around the Sun." },
    { q: "Indian saltpetre was used in Akbar's time to make:", a: "gunpowder", b: "glass", c: "paper", d: "iron tools", ans: "A", why: "It was also used to cool water and beverages." },
    { q: "Itr Jahangir was a:", a: "rose-based perfume", b: "type of garden", c: "court title", d: "musical instrument", ans: "A", why: "Applied chemistry was used to develop perfumes." },
    { q: "Urdu developed from Hindi/Hindavi spoken in the:", a: "Ganga-Yamuna plains", b: "Deccan plateau", c: "Malabar coast", d: "Himalayan foothills", ans: "A", why: "It integrated Arabic and Persian words." },
  ]),

  quiz("hard", "Hard level: cultural resilience and adaptation", [
    { q: "Why has Indian culture been described as unusually resilient?", a: "It has deep roots and has absorbed and adapted external influences", b: "It rejected all outside contact", c: "It was protected by geography only", d: "It never faced invasions", ans: "A", why: "It survived while other ancient cultures were diluted." },
    { q: "How did the bhakti tradition help during political upheaval?", a: "It gave people spiritual resilience and connected communities through song", b: "It supported invading armies", c: "It banned local languages", d: "It ended all rituals", ans: "A", why: "Verses in local languages spread love and equality." },
    { q: "Why did bhakti saints use local languages?", a: "So their message could reach ordinary people", b: "Because Sanskrit was banned", c: "To please rulers", d: "To hide their ideas", ans: "A", why: "Songs and poetry travelled far in the language of the masses." },
    { q: "Why did music and dance play a large role in bhakti and Sufi traditions?", a: "They created an emotional, shared experience of devotion", b: "They replaced all texts", c: "They were required by law", d: "They were only for courts", ans: "A", why: "Both traditions used performance to bring people together." },
    { q: "How did Sufism and Vedanta interact in this period?", a: "Sufis adopted meditation and inner silence, and scholars like Dara Shikoh saw both as paths to truth", b: "They had no contact", c: "They banned each other's books", d: "They merged into one religion", ans: "A", why: "Translation of the Upanishads into Persian aided this exchange." },
    { q: "Tansen's compositions show cultural exchange because he:", a: "was influenced by a Sufi saint yet praised Krishna and Shiva", b: "composed only in Persian", c: "refused all patronage", d: "wrote only for the British", ans: "A", why: "He retained Indian devotional themes while absorbing new influences." },
    { q: "Amir Khusrau is called the father of Urdu literature because he:", a: "wrote mainly in Hindavi while knowing Sanskrit and Persian", b: "invented the Urdu script", c: "wrote only in Arabic", d: "founded the Mughal court", ans: "A", why: "His mixing of languages enriched later Urdu." },
    { q: "Why did miniature painting shift from walls to paper?", a: "Paper became available in India around the 10th-11th century", b: "Walls became illegal", c: "Paint was invented then", d: "Courts banned murals", ans: "A", why: "Artists transferred refined mural techniques to paper." },
    { q: "Rajput and Mughal painting influenced each other in:", a: "style, technique, colours and subject matter", b: "only size", c: "only price", d: "nothing at all", ans: "A", why: "Mughal painters moved to Bikaner and styles blended." },
    { q: "Why did the charbagh garden design spread in India?", a: "Mughal patronage brought Persian garden ideas that local patrons adapted", b: "It was an Indian invention", c: "It required no water", d: "It was a British design", ans: "A", why: "Amer Fort's gardens borrowed Mughal geometry." },
    { q: "Why did women's public roles vary across regions in this period?", a: "Local custom, royal practice and the impact of invasions differed", b: "The Constitution applied only in the north", c: "Women had no role anywhere", d: "All regions were identical", ans: "A", why: "Purdah was largely confined to north India." },
    { q: "Razia Sultan's reign shows that:", a: "a capable woman could rule but faced strong opposition from nobles", b: "women were never opposed", c: "nobles supported her fully", d: "she ruled for decades", ans: "A", why: "Her brief reign ended in conspiracy." },
    { q: "Nur Jahan's power is shown by the fact that:", a: "coins were minted in her name and she issued royal orders", b: "she led armies in battle", c: "she wrote the Constitution", d: "she abolished the court", ans: "A", why: "She also supported art, architecture and trade." },
    { q: "Why could education continue despite the destruction of Nalanda and Vikramashila?", a: "Learning was also carried by decentralised local institutions", b: "Universities were rebuilt at once", c: "The British funded schools", d: "Printing presses existed", ans: "A", why: "Gurukulas, mathas, temple schools and apprenticeships preserved knowledge." },
    { q: "Why were the jati and shreni systems important for craft knowledge?", a: "They organised training and apprenticeships that survived political change", b: "They replaced all schools", c: "They were run by the army", d: "They taught only religion", ans: "A", why: "These decentralised systems were largely unaffected by turmoil." },
    { q: "The Banarasi sari's GI tag is significant because it:", a: "gives local weavers rights over their knowledge and the name", b: "bans all silk imports", c: "fixes prices", d: "ends handloom work", ans: "A", why: "Only brocades from certain districts can be called Banarasi." },
    { q: "How did Banarasi saris change under Mughal patronage?", a: "Zari, zardozi and brocade became part of their style", b: "They stopped using silk", c: "They became plain cotton", d: "They were banned", ans: "A", why: "Gujarati weavers moved to Banaras with Akbar's encouragement." },
    { q: "The pashmina shawl's buta motif is an example of:", a: "Persian design adapted into Indian textiles", b: "a Chinese invention", c: "a British pattern", d: "a tribal tattoo", ans: "A", why: "The paisley motif is a teardrop with a curved end." },
    { q: "Why did Persian become important in administration?", a: "It was the language of the Mughal court", b: "It was the only Indian language", c: "The British imposed it", d: "It replaced all regional languages", ans: "A", why: "It produced histories, poetry and translations." },
    { q: "Faizi's Persian translation of the Lilavati shows that:", a: "mathematical knowledge moved between Sanskrit and Persian", b: "mathematics was banned", c: "only poetry was translated", d: "Persian had no scientific works", ans: "A", why: "Kalhana's Rajatarangini was also translated." },
  ]),
];
