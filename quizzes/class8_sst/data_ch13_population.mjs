// Class 8 Social Science — Exploring Society: India and Beyond, Part II, Chapter 13
// Theme E: Economic Life Around Us | Discipline: Geography
// 3 quizzes (easy / medium / hard), 20 questions each, 20 minutes.

const chapter = "Dynamics of Population";
const book = "Exploring Society Part II";
const discipline = "Geography";
const chapterNumber = 13;

const quiz = (level, blurb, questions) => ({
  book, discipline, chapter, chapterNumber, level,
  quizTitle: `Class 8 Social Science: Dynamics of Population (${level[0].toUpperCase()}${level.slice(1)} Level)`,
  description: `NCERT Class 8 Exploring Society: India and Beyond, Part II, Chapter 13 — Dynamics of Population (Geography, Theme E). ${blurb} (20 questions, 20 minutes)`,
  durationMinutes: 20,
  questions,
});

export default [
  quiz("easy", "Easy level: population terms and India's numbers", [
    { q: "Demography is the study of:", a: "the human population and how it changes", b: "the Earth's rocks", c: "trade routes", d: "ancient temples", ans: "A", why: "It covers size, structure and change over time." },
    { q: "The official count of people in a country is called a:", a: "census", b: "survey of trade", c: "referendum", d: "census of animals", ans: "A", why: "India conducts a census generally every 10 years." },
    { q: "In 2023 India became the world's:", a: "most populous country", b: "least populous country", c: "youngest country", d: "largest in area", ans: "A", why: "It surpassed China in population." },
    { q: "Indians make up about what share of the world population?", a: "17 per cent", b: "7 per cent", c: "27 per cent", d: "50 per cent", ans: "A", why: "The chapter gives around 17 per cent." },
    { q: "The world population in 2025 was about:", a: "8.2 billion", b: "2.5 billion", c: "10.3 billion", d: "5 billion", ans: "A", why: "It grew from 2.5 billion in 1950." },
    { q: "The birth rate is measured as births per:", a: "1,000 people in a year", b: "100 people", c: "1 million people", d: "family", ans: "A", why: "It shows how fast a population is growing." },
    { q: "The fertility rate is the average number of children:", a: "a woman would have in her lifetime", b: "born in a village", c: "per family per year", d: "who survive to adulthood", ans: "A", why: "It is a key indicator of population growth." },
    { q: "Replacement level fertility is about:", a: "2.1", b: "1.0", c: "3.5", d: "5.0", ans: "A", why: "It is the rate needed to replace the parents." },
    { q: "The death rate is expressed as deaths per:", a: "1,000 people", b: "100 people", c: "10,000 people", d: "household", ans: "A", why: "A lower death rate indicates better healthcare." },
    { q: "Migration means:", a: "movement of people from one place to another", b: "growth of population by births", c: "counting people", d: "decline in fertility", ans: "A", why: "It can be within or outside a country." },
    { q: "Individuals between 15 and 64 years are called the:", a: "working-age population", b: "dependent population", c: "elderly population", d: "young population", ans: "A", why: "They are generally the most productive in the workforce." },
    { q: "Sex ratio is the number of females per:", a: "1,000 males", b: "100 males", c: "1,000 people", d: "1,000 children", ans: "A", why: "It measures gender balance." },
    { q: "India's sex ratio improved from 933 in 2001 to:", a: "943 in 2011", b: "1,000 in 2011", c: "900 in 2011", d: "950 in 2001", ans: "A", why: "Women were 48.5 per cent of the population in 2011." },
    { q: "India's fertility rate fell from 5.7 in 1950 to:", a: "1.9 in 2025", b: "3.0 in 2025", c: "2.1 in 2025", d: "0.9 in 2025", ans: "A", why: "It is now below the replacement level." },
    { q: "China's One-Child Policy was introduced in:", a: "1979", b: "1952", c: "2015", d: "1991", ans: "A", why: "It was ended in 2015." },
    { q: "India's 'Hum do humare do' campaign began in:", a: "1952", b: "1979", c: "2011", d: "2023", ans: "A", why: "It urged families not to have more than two children." },
    { q: "Child mortality in India fell from 271 per 1,000 in 1950 to:", a: "28 in 2023", b: "128 in 2023", c: "58 in 2023", d: "8 in 2023", ans: "A", why: "Better healthcare and nutrition explain the fall." },
    { q: "Life expectancy at birth in India is now about:", a: "70 years", b: "30 years", c: "90 years", d: "50 years", ans: "A", why: "It was about 30 years at independence." },
    { q: "Which state has the largest share of India's population?", a: "Uttar Pradesh", b: "Maharashtra", c: "Bihar", d: "Kerala", ans: "A", why: "Uttar Pradesh accounts for about 16 per cent." },
    { q: "A population pyramid with a wide base indicates:", a: "many children and a young, growing population", b: "an ageing population", c: "a shrinking population", d: "no migration", ans: "A", why: "India and Nigeria have such pyramids." },
  ]),

  quiz("medium", "Medium level: growth, transition and structure", [
    { q: "The world population is projected to reach 9.7 billion by:", a: "2050", b: "2025", c: "2084", d: "2100", ans: "A", why: "It is then expected to peak around the mid-2080s." },
    { q: "The world population is expected to peak at about:", a: "10.3 billion", b: "8.2 billion", c: "12 billion", d: "9 billion", ans: "A", why: "After the peak it is projected to decline slowly." },
    { q: "Rapid world population growth after the 1950s was mainly due to:", a: "medical advances and better water and sanitation", b: "more wars", c: "lower food production", d: "fewer vaccines", ans: "A", why: "Antibiotics, vaccines and ORS reduced deaths." },
    { q: "Which countries are already seeing shrinking populations?", a: "China, Japan and Italy", b: "Nigeria and Ethiopia", c: "India and Pakistan", d: "Brazil and Mexico", ans: "A", why: "Several African nations continue to grow rapidly." },
    { q: "Demography helps governments to plan:", a: "schools, hospitals, housing and services", b: "only elections", c: "only defence", d: "only trade", ans: "A", why: "Population structure shows what facilities are needed." },
    { q: "If a place has many young children, it needs more:", a: "schools", b: "old-age homes", c: "hospitals for the elderly", d: "retirement homes", ans: "A", why: "A high share of elderly people needs more healthcare instead." },
    { q: "A fertility rate below 2.1 means the population is likely to:", a: "shrink over time", b: "double quickly", c: "stay exactly stable", d: "stop counting", ans: "A", why: "Fewer children are born than needed to replace parents." },
    { q: "China's fertility rate fell from 7.5 in 1963 to about:", a: "1 in 2025", b: "3 in 2025", c: "2.1 in 2025", d: "5 in 2025", ans: "A", why: "The One-Child Policy had a lasting effect." },
    { q: "China's population peaked at 1.43 billion in:", a: "2022", b: "2015", c: "1979", d: "2050", ans: "A", why: "It is projected to fall to 1.31 billion by 2050." },
    { q: "China's share of people above 65 is expected to rise from 14 per cent in 2023 to:", a: "26 per cent in 2050", b: "20 per cent in 2050", c: "50 per cent in 2050", d: "16 per cent in 2050", ans: "A", why: "Longer lives and fewer births cause ageing." },
    { q: "Falling fertility is linked to:", a: "girls' education, later marriage and urbanisation", b: "more child labour", c: "lower literacy", d: "fewer jobs for women", ans: "A", why: "Educated women in formal jobs tend to have fewer children." },
    { q: "The states with higher fertility in the chapter's table also tend to have:", a: "lower female literacy", b: "higher female literacy", c: "more hospitals", d: "lower child mortality", ans: "A", why: "Bihar has fertility 3.0 and female literacy 55 per cent." },
    { q: "Life expectancy is the average number of years:", a: "a newborn is expected to live under current conditions", b: "a person has already lived", c: "people work", d: "a country takes to double its population", ans: "A", why: "It does not mean every person lives exactly that long." },
    { q: "Cities like Delhi, Mumbai and Bengaluru grew rapidly mainly because of:", a: "migration", b: "lower birth rates", c: "fewer jobs", d: "declining fertility", ans: "A", why: "People move for employment and education." },
    { q: "In Stage 1 of demographic transition:", a: "both birth and death rates are high", b: "birth rate is low and death rate high", c: "both rates are low", d: "population grows very fast", ans: "A", why: "Population growth is slow or stagnant." },
    { q: "In Stage 2 of demographic transition:", a: "death rate falls but birth rate stays high", b: "birth rate falls first", c: "both rates rise", d: "population shrinks", ans: "A", why: "This causes rapid population growth." },
    { q: "In Stage 3 of demographic transition:", a: "death rate is low and birth rate begins to fall", b: "birth rate rises", c: "death rate rises", d: "population stops changing", ans: "A", why: "Urbanisation, income and women's work lower fertility." },
    { q: "India's population grew very slowly during 1901-1921 because of:", a: "poor healthcare and low literacy", b: "high literacy", c: "mass migration", d: "rapid urbanisation", ans: "A", why: "This was Stage 1 of the transition." },
    { q: "India's demographic dividend refers to:", a: "a large working-age population", b: "a large elderly population", c: "a high death rate", d: "a falling sex ratio", ans: "A", why: "Many young workers can help the economy grow." },
    { q: "An ageing population is shown by a pyramid that is:", a: "wider at the top", b: "wide at the base", c: "a perfect triangle", d: "narrow in the middle", ans: "A", why: "Japan is the example given." },
  ]),

  quiz("hard", "Hard level: causes, consequences and interpretation", [
    { q: "Why is population structure as important as population size?", a: "Age, gender and occupation show what services and jobs are needed", b: "Size alone decides policy", c: "Structure never changes", d: "Only births matter", ans: "A", why: "Composition helps allocate resources better." },
    { q: "Why is the replacement rate 2.1 rather than exactly 2?", a: "Some children die before adulthood and not everyone has children", b: "Families prefer boys", c: "Twins are common", d: "Migration adds people", ans: "A", why: "Slightly more than two births per woman is needed for stability." },
    { q: "What was the long-term social effect of China's One-Child Policy?", a: "A generation without siblings and weaker kinship networks", b: "A baby boom", c: "No effect on families", d: "Higher fertility", ans: "A", why: "Fertility still remains below replacement after the policy ended." },
    { q: "Why can a shrinking and ageing population slow economic growth?", a: "There are fewer young workers relative to retirees", b: "There are too many children", c: "Death rates are too low", d: "Migration stops", ans: "A", why: "Fewer workers in farms, factories and offices reduce output." },
    { q: "How does girls' education reduce fertility?", a: "Women marry later and have fewer children while working", b: "It increases child labour", c: "It raises death rates", d: "It stops migration", ans: "A", why: "Education and formal employment change family decisions." },
    { q: "Why does urbanisation lower birth rates?", a: "The cost of living in cities is high, so families prefer to be smaller", b: "Cities have more farmland", c: "Urban healthcare is worse", d: "Cities ban large families", ans: "A", why: "Housing, schooling and other costs shape family size." },
    { q: "Child mortality is a key indicator because it reflects:", a: "child survival and overall child health", b: "adult literacy", c: "the number of schools", d: "migration rates", ans: "A", why: "Its fall from 271 to 28 shows major progress." },
    { q: "Why does migration create pressure in cities?", a: "A large population in a limited area strains water, air, land, transport and housing", b: "Migrants do not work", c: "Cities have too much space", d: "Migration lowers population", ans: "A", why: "Services must expand to match the influx." },
    { q: "If many young people leave villages for cities, villages may face:", a: "a shortage of young workers and an ageing population", b: "rapid industrial growth", c: "higher fertility", d: "no change at all", ans: "A", why: "The chapter asks students to think through this consequence." },
    { q: "India's population grew rapidly after 1951 because:", a: "death rates fell while birth rates stayed high", b: "birth rates fell sharply", c: "migration increased", d: "fertility rose to 7", ans: "A", why: "This is Stage 2 of the demographic transition." },
    { q: "India's fertility began declining after:", a: "the mid-1980s", b: "1921", c: "1951", d: "2011", ans: "A", why: "It is now below replacement level." },
    { q: "Why does India still have a growing population despite low fertility?", a: "A large number of young people are entering childbearing age", b: "Death rates are rising", c: "Fertility is above 3", d: "Migration is very high", ans: "A", why: "Population momentum keeps numbers rising for a time." },
    { q: "A bell-shaped population pyramid indicates:", a: "a narrower base and a wide working-age group", b: "a very young population", c: "an ageing-only population", d: "no births", ans: "A", why: "India's pyramid is becoming bell-shaped." },
    { q: "Why is a balanced sex ratio important?", a: "It supports equitable development and social stability", b: "It increases fertility", c: "It reduces migration", d: "It lowers literacy", ans: "A", why: "Gender balance reflects social and economic conditions." },
    { q: "Kerala, Puducherry and Tamil Nadu had sex ratios near or above 1,000. This suggests:", a: "better gender balance than the national average", b: "more males than females", c: "no census data", d: "higher child mortality", ans: "A", why: "The national ratio was 943 in 2011." },
    { q: "Demographic transition is driven by:", a: "economic development, healthcare, education and women's participation", b: "wars alone", c: "religious festivals", d: "only migration", ans: "A", why: "These factors lower death and birth rates over time." },
    { q: "Which pair correctly matches a stage with its population trend?", a: "Stage 2 — rapid growth as deaths fall", b: "Stage 1 — rapid growth", c: "Stage 3 — fastest growth", d: "Stage 1 — shrinking population", ans: "A", why: "Stage 1 is slow growth and Stage 3 slows down." },
    { q: "Why do governments need accurate census data?", a: "To plan infrastructure and services for the actual population", b: "To increase taxes only", c: "To count tourists", d: "To fix election dates", ans: "A", why: "Planning without data would misallocate resources." },
    { q: "Which statement best explains Japan's population challenge?", a: "Low fertility and long life have produced an ageing population", b: "High fertility has produced too many children", c: "Migration has doubled its population", d: "Death rates are very high", ans: "A", why: "Its pyramid is wider at the top." },
    { q: "The chapter's overall message about population is that:", a: "size, structure and change must be understood together for planning", b: "only total numbers matter", c: "population growth is always good", d: "fertility cannot change", ans: "A", why: "Demography guides resources, services and policy." },
  ]),
];
