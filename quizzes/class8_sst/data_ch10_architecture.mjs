// Class 8 Social Science — Exploring Society: India and Beyond, Part II, Chapter 10
// Theme C: Our Cultural Heritage and Knowledge Traditions | Discipline: Culture
// 3 quizzes (easy / medium / hard), 20 questions each, 20 minutes.

const chapter = "A Journey Through Indian Architecture";
const book = "Exploring Society Part II";
const discipline = "Culture";
const chapterNumber = 10;

const quiz = (level, blurb, questions) => ({
  book, discipline, chapter, chapterNumber, level,
  quizTitle: `Class 8 Social Science: A Journey Through Indian Architecture (${level[0].toUpperCase()}${level.slice(1)} Level)`,
  description: `NCERT Class 8 Exploring Society: India and Beyond, Part II, Chapter 10 — A Journey Through Indian Architecture (Culture, Theme C). ${blurb} (20 questions, 20 minutes)`,
  durationMinutes: 20,
  questions,
});

export default [
  quiz("easy", "Easy level: monuments, materials and terms", [
    { q: "The earliest known tradition of urban planning in the subcontinent is that of the:", a: "Harappan cities", b: "Mughal cities", c: "Chola towns", d: "British cantonments", ans: "A", why: "Harappan cities had planned streets, drains and standard bricks." },
    { q: "Most Harappan cities were built with:", a: "bricks", b: "marble", c: "granite", d: "teak wood", ans: "A", why: "They stood in alluvial plains where clay was abundant." },
    { q: "Dholavira is known for its extensive use of:", a: "stone", b: "brick", c: "marble", d: "terracotta", ans: "A", why: "Stone was locally available in the Rann of Kachchh." },
    { q: "A stupa is a dome-shaped structure that houses:", a: "relics of the Buddha or revered monks", b: "royal treasure", c: "grain", d: "weapons", ans: "A", why: "Thousands of stupas were built from the 4th-3rd century BCE." },
    { q: "The main stupa at Sanchi was originally patronised by:", a: "Ashoka", b: "Shah Jahan", c: "Rajaraja Chola I", d: "Akbar", ans: "A", why: "It represents the earliest phase of monumental stone religious architecture." },
    { q: "An ornamental gateway of a stupa is called a:", a: "torana", b: "gopuram", c: "minaret", d: "jharokha", ans: "A", why: "Sanchi's toranas depict scenes of urban and village life." },
    { q: "Walking around a stupa or shrine in a clockwise direction is called:", a: "pradakshina", b: "parikrama of the palace", c: "namaz", d: "aarti", ans: "A", why: "The practice continued in later classical temples." },
    { q: "The Udayagiri-Khandagiri caves are located in:", a: "Odisha", b: "Maharashtra", c: "Gujarat", d: "Tamil Nadu", ans: "A", why: "They are near Bhubaneswar and were mostly dwellings for Jain monks." },
    { q: "The monolithic Kailasha Temple is at:", a: "Ellora", b: "Ajanta", c: "Sanchi", d: "Khajuraho", ans: "A", why: "It was carved out of a single rock mass at Ellora." },
    { q: "The Golden Temple in Punjab is also known as:", a: "Harmandir Sahib", b: "Jama Masjid", c: "Dilwara Temple", d: "Lingaraja Temple", ans: "A", why: "It is considered the holiest of Sikh shrines." },
    { q: "The Golden Temple was founded by:", a: "Guru Ramdas Sahib", b: "Guru Gobind Singh", c: "Guru Nanak", d: "Maharaja Ranjit Singh", ans: "A", why: "Guru Arjan Dev continued the construction of the temple and sarovar." },
    { q: "Rani ki Vav is a famous:", a: "stepwell", b: "stupa", c: "mosque", d: "fort", ans: "A", why: "It has multiple pillared levels and hundreds of statues." },
    { q: "The innermost chamber of a temple, where the deity's image is kept, is the:", a: "garbhagriha", b: "mandapa", c: "gopuram", d: "shikhara", ans: "A", why: "The tower above it is the shikhara or vimana." },
    { q: "The tower above the garbhagriha in a north Indian temple is called a:", a: "shikhara", b: "vimana", c: "gopuram", d: "torana", ans: "A", why: "In south Indian temples the equivalent is the vimana." },
    { q: "The Brihadishvara Temple at Thanjavur was built by:", a: "Rajaraja Chola I", b: "Krishnadevaraya", c: "Shah Jahan", d: "Akbar", ans: "A", why: "It was built around 1010 CE." },
    { q: "The Dilwara Temples at Mount Abu are famous for being made of:", a: "white marble", b: "red sandstone", c: "terracotta", d: "granite", ans: "A", why: "The marble came from the nearby Aravalli hills." },
    { q: "The terracotta temples of Bishnupur are in:", a: "West Bengal", b: "Odisha", c: "Rajasthan", d: "Gujarat", ans: "A", why: "They were built in the 17th and 18th centuries." },
    { q: "Mosques have a prayer hall oriented towards:", a: "Mecca", b: "Delhi", c: "the rising sun", d: "the ruler's palace", ans: "A", why: "The mihrab niche marks the direction of Mecca." },
    { q: "The call to prayer from a minaret is given by the:", a: "muezzin", b: "imam's assistant only", c: "mihrab", d: "caretaker", ans: "A", why: "Minarets are towers beside the domes." },
    { q: "India's largest mosque is the:", a: "Jama Masjid in Delhi", b: "Jama Masjid in Ahmedabad", c: "Moti Masjid in Agra", d: "Mecca Masjid in Hyderabad", ans: "A", why: "Shah Jahan built it in the mid-17th century." },
  ]),

  quiz("medium", "Medium level: styles, patronage and building techniques", [
    { q: "Dholavira's highest and most fortified area was called the:", a: "Castle", b: "Citadel of Mohenjo-daro", c: "Lower Town", d: "Great Bath", ans: "A", why: "Guards screened people entering through its stone gateway." },
    { q: "Harappan wells did not collapse because of:", a: "trapezoid-shaped bricks that lock together", b: "iron rings", c: "cement mortar", d: "wooden supports", ans: "A", why: "The shape resists pressure from underground infiltration." },
    { q: "At Sanchi, the railing enclosing the stupa is called the:", a: "vedika", b: "torana", c: "gopuram", d: "prakara", ans: "A", why: "Worshippers circumambulated inside the vedika." },
    { q: "Bharhut is important because its railings:", a: "record the names of donors in inscriptions", b: "are made of marble", c: "were built by the Mughals", d: "have no carvings", ans: "A", why: "They show stupa worship and record donations." },
    { q: "At an early stage, the Buddha was shown in art through:", a: "symbols such as footprints and the wheel of dharma", b: "life-size statues", c: "portraits", d: "coins", ans: "A", why: "Human-form images came later." },
    { q: "Ellora's cave no. 10 is notable for:", a: "a large seated Buddha leaning against a stupa", b: "being a Jain temple", c: "having no pillars", d: "being built of marble", ans: "A", why: "Its arched roof imitates timber beams." },
    { q: "The Sharada Peetha temple was a centre for the development of:", a: "the Sharada script", b: "the Persian script", c: "the Modi script", d: "the Brahmi script", ans: "A", why: "It flourished between the 6th and 12th centuries." },
    { q: "The Hidimba Devi Temple in Manali was built in the:", a: "16th century", b: "8th century", c: "19th century", d: "11th century", ans: "A", why: "It is dedicated to Hidimba, wife of Bhima." },
    { q: "The Jageshwar complex in Uttarakhand has about:", a: "124 stone temples", b: "12 temples", c: "1,240 temples", d: "4 temples", ans: "A", why: "It is associated with several dynasties from the 8th to 18th centuries." },
    { q: "Shringaverpur's reservoirs were fed by a channel from the:", a: "Ganga during seasonal flooding", b: "Yamuna", c: "Godavari", d: "Narmada", ans: "A", why: "The first reservoirs allowed silt to settle." },
    { q: "Stepwells such as Rani ki Vav also served as:", a: "social spaces that stayed cooler", b: "military forts", c: "temples", d: "grain stores", ans: "A", why: "People gathered there to sit and exchange news." },
    { q: "A pushkarini is a:", a: "temple water reservoir", b: "palace courtyard", c: "stepwell in Gujarat", d: "mosque dome", ans: "A", why: "Pushkarinis were used for water harvesting and rituals." },
    { q: "Classical temples were planned as a representation of:", a: "the cosmic being, Purusha", b: "a royal palace", c: "a fort", d: "a stupa", ans: "A", why: "The tower corresponds to the head and the platform to the feet." },
    { q: "The Brihadishvara Temple's vimana is over:", a: "60 metres high", b: "20 metres high", c: "100 metres high", d: "10 metres high", ans: "A", why: "Its massive Nandi was carved from a single stone." },
    { q: "The Lingaraja Temple at Bhubaneswar is built of:", a: "sandstone and laterite", b: "white marble", c: "terracotta", d: "granite only", ans: "A", why: "It has three large mandapas used for different purposes." },
    { q: "The Dilwara temples were built by the:", a: "Solanki or Chaulukya dynasty", b: "Mughals", c: "Cholas", d: "Bundelas", ans: "A", why: "They were built between the 11th and 13th centuries." },
    { q: "Bishnupur's terracotta panels were made by:", a: "carving by hand and then firing in a kiln", b: "casting in bronze", c: "carving marble", d: "painting on plaster", ans: "A", why: "They depict Radha, Krishna, Rama and everyday life." },
    { q: "The Jama Masjid in Ahmedabad was built by:", a: "Sultan Ahmed Shah I", b: "Shah Jahan", c: "Akbar", d: "Aurangzeb", ans: "A", why: "It blends Hindu and Islamic architectural elements." },
    { q: "The Jama Masjid in Delhi's courtyard can hold up to:", a: "25,000 people", b: "2,500 people", c: "100,000 people", d: "500 people", ans: "A", why: "It has three large domes and two 40-metre minarets." },
    { q: "The Mehrangarh Fort overlooks the city of:", a: "Jodhpur", b: "Jaipur", c: "Udaipur", d: "Bikaner", ans: "A", why: "It is built of locally sourced red sandstone and houses a museum." },
  ]),

  quiz("hard", "Hard level: meaning, technology and conservation", [
    { q: "Why is Harappan architecture described as the earliest urban tradition in the subcontinent?", a: "It shows planned streets, standardised bricks and civic drainage", b: "It used iron and cement", c: "It built only temples", d: "It had no houses", ans: "A", why: "Cities were laid out with attention to water and waste management." },
    { q: "The plan of a large Mohenjo-daro house suggests that:", a: "servants lived downstairs while owners lived upstairs", b: "all rooms were on one floor", c: "there were no bathrooms", d: "houses had no courtyards", ans: "A", why: "Upper floors were less exposed to dust and noise." },
    { q: "Why did rock-cut architecture suit religious communities?", a: "It was durable and efficient, creating caves for worship and residence", b: "It was cheaper than tents", c: "It required no tools", d: "It could be moved", ans: "A", why: "Complexes evolved over centuries with changing patronage." },
    { q: "Why is the Kailasha Temple at Ellora remarkable?", a: "It was carved from a single rock mass, removing thousands of tonnes of stone", b: "It was built of marble blocks", c: "It is the oldest stupa", d: "It is a mosque", ans: "A", why: "It demonstrates extraordinary planning and craftsmanship." },
    { q: "The arched roof of Ellora's cave 10 imitates:", a: "timber beams of urban buildings", b: "a mosque dome", c: "a thatched hut", d: "a temple tower", ans: "A", why: "The carving reproduces forms first built in wood." },
    { q: "Why were temples more than places of worship?", a: "They were also centres of learning, art, social life and economic activity", b: "They were only royal tombs", c: "They had no priests", d: "They were military bases", ans: "A", why: "Temples supported sculpture, dance, music and trade." },
    { q: "The vertical plan of a temple as Purusha implies that:", a: "the shikhara is the head and the platform the feet", b: "the temple has no symbolic meaning", c: "only the garbhagriha matters", d: "temples must be circular", ans: "A", why: "The building symbolises the cosmic being and the self." },
    { q: "Temple worship is described as a journey because the worshipper:", a: "moves from the outer world to the inner sanctum", b: "walks around the outside only", c: "climbs the tower", d: "enters from the east and exits west", ans: "A", why: "The layout mirrors an inner spiritual journey." },
    { q: "Why did temples grow larger after the 10th century?", a: "Royal patronage allowed multiple shrines, enclosures and vast complexes", b: "Stone became cheaper", c: "Cement was invented", d: "Pilgrims built them privately", ans: "A", why: "Brihadishvara and Lingaraja are examples of this scale." },
    { q: "The absence of cement mortar in classical temples means that:", a: "stones were fitted precisely by cutting and interlocking", b: "the buildings were weak", c: "they used only mud", d: "they were rebuilt often", ans: "A", why: "The chapter notes that none of the structures used cement mortar." },
    { q: "How do scholars know local Hindu and Jain artisans helped build the Ahmedabad Jama Masjid?", a: "Its jalis, pillar styles and carvings resemble temple work", b: "An inscription names them", c: "The mosque has no domes", d: "It was built of marble", ans: "A", why: "This blending produced Indo-Islamic architecture." },
    { q: "Indo-Islamic architecture is characterised by:", a: "domes, arches, jalis and floral motifs blended with Indian craft", b: "only Gothic pointed arches", c: "no decoration", d: "only wooden construction", ans: "A", why: "Rajasthan added jharokhas and chhatris to the mix." },
    { q: "Why were forts often built on hills?", a: "To command a view of the plains and control routes", b: "To be near water", c: "To avoid taxes", d: "To display wealth only", ans: "A", why: "They protected kingdoms and housed rulers and armies." },
    { q: "Agra Fort's fountains worked as 'air-conditioners' because:", a: "water was lifted to overhead tanks and flowed through terracotta pipes", b: "the fort had glass windows", c: "the walls were made of ice", d: "fans were installed", ans: "A", why: "Persian wheels lifted Yamuna water to the tanks." },
    { q: "Shah Jahan was imprisoned in which building in Agra Fort?", a: "Musamman Burj", b: "Jahangir Mahal", c: "Raja Mahal", d: "Khas Mahal", ans: "A", why: "Aurangzeb kept him there until his death." },
    { q: "Humayun's Tomb was commissioned by:", a: "Bega Begum in 1558", b: "Shah Jahan", c: "Akbar", d: "Aurangzeb", ans: "A", why: "Persian architects brought Persian aesthetics to Mughal architecture." },
    { q: "The Taj Mahal combines influences from:", a: "Persian, Arabic and Indian architecture", b: "only Persian architecture", c: "only Indian architecture", d: "only European architecture", ans: "A", why: "Charbagh gardens, calligraphy and chhatris each come from different traditions." },
    { q: "Air pollution affected the Taj Mahal because:", a: "coal-burning industries left a yellowish tinge on the marble", b: "tourists wrote on the walls", c: "the Yamuna dried up", d: "the marble was painted", ans: "A", why: "A Supreme Court PIL led to a ban on industrial pollution nearby." },
    { q: "The central courtyard of traditional houses helped with:", a: "privacy, cooling, rainfall collection and family gatherings", b: "defence against armies", c: "storing weapons", d: "keeping animals only", ans: "A", why: "The design was already used in large Harappan houses." },
    { q: "Indo-Saracenic architecture was a colonial style that blended:", a: "Islamic, Hindu and Gothic elements", b: "only European styles", c: "only Mughal styles", d: "only South Indian styles", ans: "A", why: "The Madras High Court and Victoria Memorial are examples." },
  ]),
];
