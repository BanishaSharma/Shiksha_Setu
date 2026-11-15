// Class 8 Social Science — Exploring Society: India and Beyond, Part I, Chapter 7
// Theme E: Economic Life Around Us | Discipline: Economics
// 3 quizzes (easy / medium / hard), 20 questions each, 20 minutes.

const chapter = "Factors of Production";
const book = "Exploring Society Part I";
const discipline = "Economics";
const chapterNumber = 7;

const quiz = (level, blurb, questions) => ({
  book, discipline, chapter, chapterNumber, level,
  quizTitle: `Class 8 Social Science: Factors of Production (${level[0].toUpperCase()}${level.slice(1)} Level)`,
  description: `NCERT Class 8 Exploring Society: India and Beyond, Part I, Chapter 7 — Factors of Production (Economics, Theme E). ${blurb} (20 questions, 20 minutes)`,
  durationMinutes: 20,
  questions,
});

export default [
  quiz("easy", "Easy level: the four factors and basic terms", [
    { q: "The four factors of production are:", a: "land, labour, capital and entrepreneurship", b: "money, banks, shops and roads", c: "air, water, soil and sunlight", d: "farmers, traders, workers and consumers", ans: "A", why: "These inputs are combined to produce goods and services." },
    { q: "In economics, 'land' includes:", a: "all natural resources", b: "only farmland", c: "only buildings", d: "only minerals", ans: "A", why: "Soil, forests, water, air, sunlight, minerals and oil are all included." },
    { q: "Labour refers to:", a: "physical and mental effort used in production", b: "only physical work", c: "machines used in factories", d: "money invested in business", ans: "A", why: "Carpenters, farmers, teachers and doctors all supply labour." },
    { q: "Human capital means:", a: "the skills, knowledge and expertise of workers", b: "the number of workers only", c: "machinery owned by a firm", d: "money in the bank", ans: "A", why: "It is the quality and efficiency of labour, not just its quantity." },
    { q: "Capital in economics includes:", a: "money and durable assets used to produce goods", b: "only cash", c: "only land", d: "only labour", ans: "A", why: "Machinery, tools, vehicles, computers and buildings are capital." },
    { q: "An entrepreneur is someone who:", a: "starts an enterprise, takes risks and combines the factors", b: "only lends money", c: "only works for wages", d: "only owns land", ans: "A", why: "Entrepreneurs identify problems and pursue innovative solutions." },
    { q: "A startup is:", a: "a new venture aiming at rapid growth", b: "a government office", c: "a type of bank loan", d: "a large established factory", ans: "A", why: "Startups work with limited resources and often use technology." },
    { q: "Interest is:", a: "the payment made to a lender for using money", b: "a share of profits", c: "a tax on land", d: "a worker's wage", ans: "A", why: "Borrowers pay interest on loans over time." },
    { q: "A dividend is:", a: "a share of profits paid to shareholders", b: "a bank's fee", c: "a type of tax", d: "a worker's bonus", ans: "A", why: "Companies pay dividends out of profits to shareholders." },
    { q: "The stock market is a market where:", a: "shares are bought and sold", b: "vegetables are traded", c: "only banks operate", d: "land is auctioned", ans: "A", why: "It lets large companies raise financial capital from the public." },
    { q: "Technology in production means:", a: "the application of scientific knowledge", b: "only computers", c: "only machines in factories", d: "only the internet", ans: "A", why: "Any production activity uses some form of technology." },
    { q: "UPI is an example of:", a: "a digital payment technology", b: "a farming technique", c: "a type of capital", d: "a natural resource", ans: "A", why: "The Unified Payments Interface allows payments at the click of a button." },
    { q: "SWAYAM is a government platform for:", a: "online courses", b: "job interviews", c: "buying shares", d: "weather forecasts", ans: "A", why: "It offers free MOOCs for learners from Grade 9 onwards." },
    { q: "The National Career Service portal helps people to:", a: "find job opportunities", b: "apply for land", c: "take loans", d: "buy machinery", ans: "A", why: "It connects job seekers with employers across sectors." },
    { q: "J.R.D. Tata started India's first airline in:", a: "1932", b: "1904", c: "1947", d: "1992", ans: "A", why: "Tata Airlines later became Air India." },
    { q: "J.R.D. Tata received the Bharat Ratna in:", a: "1992", b: "1932", c: "1904", d: "1947", ans: "A", why: "It was awarded for his service to the nation." },
    { q: "India was the first country to pass a CSR law, in:", a: "2014", b: "2009", c: "1991", d: "2020", ans: "A", why: "The law requires companies to spend on social responsibility." },
    { q: "Industries that rely more on labour are called:", a: "labour-intensive", b: "capital-intensive", c: "land-intensive", d: "technology-free", ans: "A", why: "Agriculture, construction and handicrafts are examples." },
    { q: "Semiconductor chip production is an example of:", a: "capital-intensive production", b: "labour-intensive production", c: "handicraft production", d: "subsistence farming", ans: "A", why: "It needs specialised machinery and large investment." },
    { q: "A supply chain is the network involved in:", a: "producing and selling goods", b: "only transporting goods", c: "only banking", d: "only advertising", ans: "A", why: "It links people, organisations, resources, activities and technology." },
  ]),

  quiz("medium", "Medium level: building human capital and raising capital", [
    { q: "Which of these develops human capital?", a: "Education, training and healthcare", b: "Buying more land", c: "Importing machinery", d: "Raising prices", ans: "A", why: "All three improve the quality and productivity of labour." },
    { q: "Good health supports production because healthy workers:", a: "work better and lose fewer days to illness", b: "need no training", c: "earn higher wages automatically", d: "require no tools", ans: "A", why: "Health supports both cognitive development and physical capacity." },
    { q: "Kaizen is a Japanese concept meaning:", a: "continuous improvement", b: "hard bargaining", c: "quick profit", d: "mass production", ans: "A", why: "It has been applied in Japan since the mid-1940s." },
    { q: "Germany's reputation for high-quality industrial output is linked to its:", a: "work ethic valuing punctuality, detail and quality", b: "large land area", c: "tropical climate", d: "small population", ans: "A", why: "The chapter cites the German work ethic as a cultural influence." },
    { q: "India's adult literacy rate in 2023 was about:", a: "85 per cent for males and 70 per cent for females", b: "70 per cent for males and 85 per cent for females", c: "95 per cent for both", d: "50 per cent for both", ans: "A", why: "These are World Bank estimates cited in the chapter." },
    { q: "According to the Economic Survey 2024, what share of Indians are below 35 years?", a: "65 per cent", b: "35 per cent", c: "50 per cent", d: "80 per cent", ans: "A", why: "A young population can yield a demographic dividend." },
    { q: "The demographic dividend refers to the benefit of having:", a: "many young working people and fewer dependents", b: "a large elderly population", c: "fewer workers", d: "high mortality", ans: "A", why: "More earners support faster growth and better living standards." },
    { q: "To gain the demographic dividend, India must provide:", a: "quality education, health, training and skilling", b: "only more factories", c: "only cheaper loans", d: "only more land", ans: "A", why: "Without skills, a young population cannot become productive." },
    { q: "Businesses usually raise their first funds from:", a: "personal savings, family and friends", b: "the stock market", c: "foreign governments", d: "the Reserve Bank", ans: "A", why: "Bank loans and share sales come later for larger needs." },
    { q: "A bank loan requires the borrower to pay:", a: "interest along with the loan amount", b: "a dividend", c: "a share of profits", d: "land revenue", ans: "A", why: "Interest is the cost of using the lender's money." },
    { q: "Large companies raise money from the public by:", a: "selling shares in the stock market", b: "printing currency", c: "collecting taxes", d: "borrowing from farmers", ans: "A", why: "Shareholders receive a share of profits as dividends." },
    { q: "Stitched shipbuilding was significant because:", a: "planks were joined with cords rather than nails, making ships flexible", b: "it used only metal nails", c: "it was invented in Europe", d: "it replaced all trade", ans: "A", why: "The technique is over 2,000 years old and suited Indian Ocean travel." },
    { q: "Stitched shipbuilding declined mainly after:", a: "the arrival of Europeans in the Indian Ocean in the 16th century", b: "the 20th century", c: "the building of railways", d: "the Green Revolution", ans: "A", why: "The technique now survives mainly in small fishing boats." },
    { q: "The Shilpa Shastras are:", a: "ancient texts with design guidelines for sculpture, painting and building", b: "modern engineering manuals", c: "tax records", d: "trade treaties", ans: "A", why: "They prescribed postures, colours, measurements and proportions." },
    { q: "Work was traditionally seen in India as:", a: "an offering done with devotion", b: "only a source of profit", c: "a punishment", d: "a government duty", ans: "A", why: "Tools were worshipped, a practice continuing as Vishwakarma puja." },
    { q: "Which factor is described as a facilitator rather than a basic factor?", a: "Technology", b: "Land", c: "Labour", d: "Capital", ans: "A", why: "It enables more output from the same or fewer inputs." },
    { q: "Using machines more in agriculture tends to:", a: "reduce dependence on labour", b: "increase the need for land", c: "eliminate capital", d: "stop production", ans: "A", why: "New techniques can change the proportion of factors used." },
    { q: "3-D printing can help traditional textiles by:", a: "producing handloom-style products on a large scale", b: "replacing all weavers permanently", c: "removing the need for design", d: "ending exports", ans: "A", why: "The chapter presents it as a way to revive dying art forms." },
    { q: "India became the world's second-largest mobile phone manufacturer in 2025 after:", a: "China", b: "Vietnam", c: "the USA", d: "Japan", ans: "A", why: "The chapter gives this as an example of coordinated factors of production." },
    { q: "Under India's CSR law, companies must spend:", a: "2 per cent of average profits of the last three years", b: "10 per cent of turnover", c: "half their profits", d: "nothing mandatory", ans: "A", why: "The 2014 law made such spending mandatory." },
  ]),

  quiz("hard", "Hard level: connections, responsibilities and analysis", [
    { q: "Why are the factors of production described as complementary?", a: "Production needs them together, and a missing factor can halt output", b: "Each can replace all the others", c: "They are all natural resources", d: "Only one factor matters at a time", ans: "A", why: "They work like puzzle pieces and depend on each other." },
    { q: "The proportion of factors used depends mainly on:", a: "the product being made", b: "the size of the market only", c: "the number of workers", d: "government rules only", ans: "A", why: "Handicrafts are labour-intensive while chips are capital-intensive." },
    { q: "Why is human capital more than just labour?", a: "It includes the skills and efficiency that make labour productive", b: "It counts only working hours", c: "It is measured in money", d: "It excludes education", ans: "A", why: "Human capital reflects quality, knowledge and expertise." },
    { q: "Why does education need training to be useful in production?", a: "Training turns knowledge into practical, applied skills", b: "Education alone is useless", c: "Training replaces schooling", d: "Training is only for managers", ans: "A", why: "Engineering students learn design in class and apply it on site." },
    { q: "A country with many young people may still miss the demographic dividend if:", a: "they lack education, health and skills", b: "it has too many factories", c: "it exports too much", d: "its farms are productive", ans: "A", why: "The benefit depends on the productivity of the young workforce." },
    { q: "Why does the chapter connect natural resources with responsibility?", a: "Resources are limited and can be degraded for future generations", b: "Resources are unlimited", c: "Only capital matters", d: "Pollution has no economic cost", ans: "A", why: "Producers should reduce waste and protect the environment." },
    { q: "The Tamil Nadu leather industry example shows:", a: "economic benefit alongside pollution risks", b: "that industry never pollutes", c: "that only farming affects rivers", d: "that waste is harmless", ans: "A", why: "Factory waste can pollute rivers and soil." },
    { q: "Improper e-waste disposal is dangerous because:", a: "lead and mercury can leak into soil and water", b: "phones are too heavy", c: "it increases land area", d: "it reduces electricity use", ans: "A", why: "These substances harm people, animals and plants." },
    { q: "A supply-chain disruption from distant sourcing can:", a: "halt production, as during the COVID-19 pandemic", b: "improve quality automatically", c: "reduce the need for capital", d: "lower all prices", ans: "A", why: "Dependence on far-off inputs makes production vulnerable." },
    { q: "Why might local sourcing reduce supply-chain risk?", a: "Shorter, simpler networks are less exposed to distant disruptions", b: "Local inputs are always cheaper", c: "It removes the need for technology", d: "It ends all competition", ans: "A", why: "The chapter notes disruption risk from relying on far-off sources." },
    { q: "The mobile phone flow chart illustrates that:", a: "many factors and stages must be coordinated to make one product", b: "only labour is needed", c: "phones are made in one step", d: "distribution is unnecessary", ans: "A", why: "R&D, land, raw materials, assembly, testing and distribution all feature." },
    { q: "Technology can change the factor mix because:", a: "new techniques alter how much labour, capital or land is needed", b: "it removes the need for inputs", c: "it always increases labour demand", d: "it has no effect on production", ans: "A", why: "Machines in farming reduce labour dependence, for example." },
    { q: "Why does the chapter say old technology is not always replaced?", a: "Simple tools like pulleys and wheelbarrows remain useful and efficient", b: "New technology is always worse", c: "Old tools are legally protected", d: "Technology never changes", ans: "A", why: "Usefulness, not novelty, decides what survives." },
    { q: "Entrepreneurship is called the 'driving force' because the entrepreneur:", a: "brings the other factors together and takes the risk", b: "supplies all the labour", c: "owns all the land", d: "sets tax rates", ans: "A", why: "The entrepreneur identifies the problem and organises production." },
    { q: "Why did J.R.D. Tata's approach attract respect beyond profits?", a: "He believed business should also serve society and care for workers", b: "He avoided all expansion", c: "He refused to use technology", d: "He worked only in agriculture", ans: "A", why: "He expanded the Tata Group while improving working conditions." },
    { q: "A dividend differs from interest because a dividend is:", a: "paid from profits to shareholders, not fixed like interest", b: "always a fixed amount", c: "paid only to lenders", d: "a government tax", ans: "A", why: "Shareholders bear risk and receive a share of profits." },
    { q: "Why can a firm with modern machinery still fail?", a: "Other factors such as skilled labour, inputs or demand may be missing", b: "Machinery is never useful", c: "Capital is the only factor", d: "Entrepreneurs are unnecessary", ans: "A", why: "Factors are interconnected, so a gap can make production inefficient." },
    { q: "CSR is best described as:", a: "business action to address social and environmental concerns", b: "a tax on exports", c: "a type of loan", d: "a form of advertising", ans: "A", why: "It covers pollution reduction, community well-being and fair treatment." },
    { q: "Which statement best reflects the chapter's view of workers?", a: "They deserve fair pay, safety, training and legal protection", b: "They are only a cost", c: "They need no skills", d: "They should bear all risk", ans: "A", why: "Responsibilities towards labour are listed explicitly." },
    { q: "India's GDP growth depends on natural resources being used:", a: "judiciously, so future generations can meet their needs", b: "as fast as possible", c: "without any regulation", d: "only for exports", ans: "A", why: "Sustainable use is the chapter's closing message." },
  ]),
];
