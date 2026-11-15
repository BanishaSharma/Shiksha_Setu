// Class 8 Social Science — Exploring Society: India and Beyond, Part II, Chapter 14
// Theme E: Economic Life Around Us | Discipline: Geography
// 3 quizzes (easy / medium / hard), 20 questions each, 20 minutes.

const chapter = "India's Urban Landscape";
const book = "Exploring Society Part II";
const discipline = "Geography";
const chapterNumber = 14;

const quiz = (level, blurb, questions) => ({
  book, discipline, chapter, chapterNumber, level,
  quizTitle: `Class 8 Social Science: India's Urban Landscape (${level[0].toUpperCase()}${level.slice(1)} Level)`,
  description: `NCERT Class 8 Exploring Society: India and Beyond, Part II, Chapter 14 — India's Urban Landscape (Geography, Theme E). ${blurb} (20 questions, 20 minutes)`,
  durationMinutes: 20,
  questions,
});

export default [
  quiz("easy", "Easy level: cities, density and urban growth", [
    { q: "Urban areas are places with:", a: "a concentration of population, businesses and services", b: "only farms", c: "no local government", d: "no transport", ans: "A", why: "Cities also have government institutions and transport systems." },
    { q: "Rural areas are usually governed by:", a: "gram panchayats", b: "municipal corporations", c: "the army", d: "the Supreme Court", ans: "A", why: "Local government in villages works through gram panchayats." },
    { q: "In India, a place is generally treated as urban when its population exceeds:", a: "5,000", b: "220", c: "50,000", d: "1 lakh", ans: "A", why: "Denmark uses 220 and Japan 50,000." },
    { q: "Population density is measured as:", a: "people per square kilometre", b: "houses per village", c: "births per year", d: "workers per factory", ans: "A", why: "It shows how crowded an area is." },
    { q: "Population density equals:", a: "total population divided by area", b: "area divided by population", c: "births minus deaths", d: "males divided by females", ans: "A", why: "The result is people per square kilometre." },
    { q: "People who study population characteristics are called:", a: "demographers", b: "cartographers", c: "archaeologists", d: "economists", ans: "A", why: "They study size, age structure and distribution." },
    { q: "In 2050, about what share of the world's population is expected to live in cities?", a: "68 per cent", b: "55 per cent", c: "40 per cent", d: "85 per cent", ans: "A", why: "About 55 per cent live in cities today." },
    { q: "India's urban population grew from 17 per cent in 1951 to about:", a: "40 per cent in 2025", b: "25 per cent in 2025", c: "60 per cent in 2025", d: "10 per cent in 2025", ans: "A", why: "Urbanisation has risen steadily." },
    { q: "Jamshedpur was earlier a village named:", a: "Sakchi", b: "Dholavira", c: "Kalibangan", d: "Channapatna", ans: "A", why: "It grew around Asia's first steel plant." },
    { q: "Jamshedpur was renamed in:", a: "1919", b: "1875", c: "1727", d: "1951", ans: "A", why: "The city grew around the Tata steel plant." },
    { q: "The Bombay Stock Exchange was set up in:", a: "1875", b: "1919", c: "1991", d: "1727", ans: "A", why: "It helped Mumbai become the financial capital." },
    { q: "Bengaluru is known as the:", a: "Silicon Valley of India", b: "Pink City", c: "Blue City", d: "Steel City", ans: "A", why: "It is a hub of software firms, startups and universities." },
    { q: "Moradabad is famous for:", a: "brass work", b: "silk sarees", c: "wooden toys", d: "gem jewellery", ans: "A", why: "Ludhiana and Tirupur are known for textiles." },
    { q: "Channapatna is known for:", a: "wooden toys", b: "brass work", c: "silk sarees", d: "diamond cutting", ans: "A", why: "Kanchipuram is known for silk sarees." },
    { q: "Agra attracts about how many visitors a year?", a: "70-80 lakh", b: "7-8 lakh", c: "70-80 crore", d: "7,000", ans: "A", why: "The Taj Mahal draws tourists from around the world." },
    { q: "The National Capital Region includes NOIDA and:", a: "Ghaziabad", b: "Jaipur", c: "Agra", d: "Ludhiana", ans: "A", why: "NCR was created to ease pressure on Delhi." },
    { q: "Gurugram became an IT and BPO hub mainly since the:", a: "1990s", b: "1950s", c: "1870s", d: "2010s", ans: "A", why: "Global companies drove housing and commercial growth." },
    { q: "Kolkata's Durga Puja was inscribed on UNESCO's Intangible Cultural Heritage list in:", a: "2021", b: "2011", c: "1991", d: "2025", ans: "A", why: "It is a five-day autumn festival." },
    { q: "Slums are:", a: "overcrowded settlements with poor housing and services", b: "planned housing colonies", c: "industrial parks", d: "government offices", ans: "A", why: "They grow where affordable housing is lacking." },
    { q: "Pradhan Mantri Aawaas Yojana provides:", a: "affordable housing to weaker households", b: "free laptops", c: "farm loans", d: "school buses", ans: "A", why: "It addresses the housing challenge in cities." },
  ]),

  quiz("medium", "Medium level: how cities grow and what strains them", [
    { q: "Places often grow into cities because of:", a: "rivers, trade routes and access to raw materials", b: "only government orders", c: "cold climate", d: "isolation from trade", ans: "A", why: "Location supported markets, crafts and administration." },
    { q: "Mumbai and Kolkata became important because they were:", a: "port cities", b: "hill stations", c: "desert towns", d: "pilgrimage sites", ans: "A", why: "Coastal location helped domestic and international trade." },
    { q: "Mumbai's film industry began in the 1910s and was flourishing by the:", a: "1930s", b: "1950s", c: "1970s", d: "1990s", ans: "A", why: "The city's networks of talent and capital supported it." },
    { q: "Bengaluru's IT growth was supported by:", a: "software firms, startups and higher education institutions", b: "coal mines", c: "tea plantations", d: "fishing", ans: "A", why: "Clusters of industry and universities encouraged innovation." },
    { q: "Hyderabad has grown into a major centre for:", a: "technology-based enterprises", b: "brass work", c: "wooden toys", d: "silk weaving only", ans: "A", why: "It is another technology hub." },
    { q: "Smaller cities attract companies because:", a: "the cost of operations is lower than in larger cities", b: "they have more traffic", c: "they lack workers", d: "they have no warehouses", ans: "A", why: "Kochi, Indore, Lucknow and Nagpur are examples." },
    { q: "Delhi grew as a centre of culture, trade and administration since the:", a: "Iron Age", b: "Mughal period only", c: "British period only", d: "1990s", ans: "A", why: "Rajputs, Turks, Mughals and the British all added to it." },
    { q: "Vada pav is an example of:", a: "a city snack blending local and Portuguese influences", b: "a Punjabi dish", c: "a temple offering", d: "a colonial export", ans: "A", why: "It became popular with Mumbai's textile workers." },
    { q: "Cities are called cultural hubs because they:", a: "bring together diverse languages, foods and traditions", b: "have only one culture", c: "ban festivals", d: "have no museums", ans: "A", why: "Shared spaces create new blended cultures." },
    { q: "The safe Air Quality Index limit is about:", a: "50", b: "100", c: "200", d: "400", ans: "A", why: "The NCR often records levels over 400." },
    { q: "Heat islands in cities are caused by:", a: "concrete and built-up surfaces retaining heat", b: "too many trees", c: "heavy rainfall", d: "low population", ans: "A", why: "Rising temperatures are a listed urban problem." },
    { q: "Slums generally grow near:", a: "railway tracks, industrial areas and city peripheries", b: "parks and museums", c: "government offices", d: "airports only", ans: "A", why: "Vacant land and proximity to work attract them." },
    { q: "Slum dwellers often support cities through:", a: "informal work such as vending, domestic help and construction", b: "only factory jobs", c: "tourism only", d: "no work", ans: "A", why: "Their labour is essential to city life." },
    { q: "Bengaluru once had about how many lakes?", a: "1,000", b: "100", c: "5,000", d: "20", ans: "A", why: "Rapid urbanisation reduced this to about 200." },
    { q: "Bengaluru's water crisis is worsened by:", a: "groundwater overuse, poor rainwater harvesting and lake encroachment", b: "too much rainfall", c: "no population growth", d: "excess forests", ans: "A", why: "The city faces shortages in summer and flooding in the monsoon." },
    { q: "Lake revival efforts in Bengaluru involve:", a: "desilting, repairing bunds, clearing drains and planting native species", b: "filling lakes with concrete", c: "building malls on lake beds", d: "diverting all sewage", ans: "A", why: "NGOs, RWAs and communities work together." },
    { q: "Jaipur was designed in 1727 by:", a: "Vidyadhar Bhattacharya", b: "Sir Dorabji Tata", c: "Cyril Radcliffe", d: "Le Corbusier", ans: "A", why: "He was appointed by Maharaja Sawai Jai Singh II." },
    { q: "Jaipur's plan used a:", a: "grid pattern of rectangular blocks", b: "circular ring pattern", c: "single main road", d: "random layout", ans: "A", why: "The blocks were called chowkris." },
    { q: "Singapore's Concept Plan looks ahead about:", a: "40 years", b: "5 years", c: "100 years", d: "10 years", ans: "A", why: "The Master Plan is updated every five years." },
    { q: "Singapore is called a 'garden city' because of its:", a: "rooftop and vertical gardens", b: "deserts", c: "large farms", d: "underground housing", ans: "A", why: "Greenery reduces heat and supports biodiversity." },
  ]),

  quiz("hard", "Hard level: planning, sustainability and inclusion", [
    { q: "Why are cities described as centres of both production and consumption?", a: "They make goods and services and also house large markets of consumers", b: "They only consume", c: "They only produce", d: "They have no economy", ans: "A", why: "Both roles drive economic growth." },
    { q: "Why did Jamshedpur grow so quickly?", a: "It was chosen for Asia's first steel plant near iron ore deposits", b: "It was a colonial capital", c: "It had a famous temple", d: "It was a port", ans: "A", why: "Industry attracted workers and more factories." },
    { q: "Why does a favourable location help a city grow?", a: "Rivers, coasts and trade routes lower transport costs and attract business", b: "It guarantees good weather", c: "It removes the need for planning", d: "It prevents migration", ans: "A", why: "Location shapes trade, industry and population." },
    { q: "What is the difference between a metropolis and a smaller specialised city?", a: "A metropolis is larger, while smaller cities often specialise in one industry", b: "Smaller cities have no economy", c: "Metropolises have no services", d: "Both are identical", ans: "A", why: "Moradabad, Tirupur and Jaipur specialise in particular crafts." },
    { q: "Why can tourism support a city's economy?", a: "It creates demand for transport, hotels, food and handicrafts", b: "It replaces all industry", c: "It requires no infrastructure", d: "It reduces employment", ans: "A", why: "Pilgrims and tourists sustain many livelihoods." },
    { q: "How did the NCR help Delhi?", a: "It spread growth to NOIDA and Ghaziabad, easing pressure on Delhi", b: "It reduced the city's population to zero", c: "It ended migration", d: "It banned industry", ans: "A", why: "Better roads and metro rail supported expansion." },
    { q: "Why is outsourcing (BPO) attractive to companies?", a: "It reduces costs and provides access to expert professionals", b: "It increases taxes", c: "It requires no technology", d: "It eliminates all jobs", ans: "A", why: "Gurugram grew as a BPO hub on this basis." },
    { q: "Why does urbanisation put pressure on rural areas too?", a: "Cities depend on villages for food, water and labour", b: "Rural areas are unaffected", c: "Cities produce all their own food", d: "Migration stops farming", ans: "A", why: "Urban and rural economies are connected." },
    { q: "What makes slums a planning failure rather than only a housing problem?", a: "They lack water, sanitation, drainage and secure tenure", b: "They are too far from work", c: "They have too much space", d: "They are officially planned", ans: "A", why: "Poor access to basic services defines slum conditions." },
    { q: "Why are slums often located near railway tracks and industries?", a: "Vacant land is available and work is nearby", b: "Those areas are the safest", c: "They are planned colonies", d: "They have the best schools", ans: "A", why: "Affordable housing is scarce for migrants." },
    { q: "Why is the AQI a useful measure?", a: "It combines several pollutants into one easy-to-understand value", b: "It measures rainfall", c: "It counts vehicles", d: "It replaces health data", ans: "A", why: "Higher AQI means greater health risk." },
    { q: "Why do cities often have higher crime rates than villages?", a: "High density and economic inequality increase risk", b: "Cities have no police", c: "Villages have more people", d: "Cities have no inequality", ans: "A", why: "The chapter links this to safety and wellbeing." },
    { q: "What did Jaipur's planners do about the dry climate?", a: "They planned reservoirs and canals and shaded market porches", b: "They banned markets", c: "They built only tall towers", d: "They ignored water", ans: "A", why: "The design allowed sunlight, air and steady water supply." },
    { q: "Why did Jaipur's uniform pink sandstone matter?", a: "It created a cohesive identity and aesthetic for the city", b: "It was the cheapest stone", c: "It reflected sunlight", d: "It was required by the British", ans: "A", why: "The city is still known as the Pink City." },
    { q: "What does Jaipur's 20-foot wall with seven gates show?", a: "Security was a planning priority", b: "The city had no trade", c: "The city was very small", d: "Walls were decorative only", ans: "A", why: "Defence shaped the original layout." },
    { q: "How does Singapore handle limited land?", a: "Through high-rise buildings, mixed-use spaces and mass public transport", b: "By banning all cars and homes", c: "By expanding into the sea only", d: "By reducing its population", ans: "A", why: "Its density is over 8,000 people per square kilometre." },
    { q: "Why is mixed-use planning beneficial?", a: "Homes, offices and recreation are nearby, reducing travel needs", b: "It separates all land uses", c: "It increases commuting", d: "It removes public spaces", ans: "A", why: "Marina Bay Sands and Raffles Place are close together." },
    { q: "What is a 'blue zone' city?", a: "A place where people live longer, healthier lives", b: "A city with only water bodies", c: "A cold-climate city", d: "A city with no hospitals", ans: "A", why: "Singapore is cited as one, with community-centred design." },
    { q: "What makes the Sabarmati Riverfront an example of good urban design?", a: "It blends ecology with public spaces such as promenades and the Atal Bridge", b: "It privatises the river", c: "It blocks public access", d: "It removes all greenery", ans: "A", why: "It integrates recreation, transport and ecology." },
    { q: "The chapter's final message about cities is that they should:", a: "balance growth with care for people and Nature", b: "expand without limit", c: "ignore rural areas", d: "exclude the vulnerable", ans: "A", why: "Sustainable cities offer opportunity without exhausting resources." },
  ]),
];
