// Class 8 Social Science — Exploring Society: India and Beyond, Part II, Chapter 8
// Theme A: India and the World — Land and the People | Discipline: Geography
// 3 quizzes (easy / medium / hard), 20 questions each, 20 minutes.

const chapter = "World Geography: Some Glimpses";
const book = "Exploring Society Part II";
const discipline = "Geography";
const chapterNumber = 8;

const quiz = (level, blurb, questions) => ({
  book, discipline, chapter, chapterNumber, level,
  quizTitle: `Class 8 Social Science: World Geography: Some Glimpses (${level[0].toUpperCase()}${level.slice(1)} Level)`,
  description: `NCERT Class 8 Exploring Society: India and Beyond, Part II, Chapter 8 — World Geography: Some Glimpses (Geography, Theme A). ${blurb} (20 questions, 20 minutes)`,
  durationMinutes: 20,
  questions,
});

export default [
  quiz("easy", "Easy level: oceans, continents and landforms", [
    { q: "The Earth's shape is best described as:", a: "an oblate spheroid", b: "a perfect sphere", c: "a flat disc", d: "a cube", ans: "A", why: "It bulges at the equator and is slightly flattened at the poles." },
    { q: "Oceans cover about what share of the Earth's surface?", a: "71 per cent", b: "50 per cent", c: "29 per cent", d: "97 per cent", ans: "A", why: "That is why the Earth looks blue from space." },
    { q: "The oceans hold what share of the Earth's water?", a: "97 per cent", b: "71 per cent", c: "50 per cent", d: "10 per cent", ans: "A", why: "Only a small share is fresh water." },
    { q: "The largest and deepest ocean is the:", a: "Pacific", b: "Atlantic", c: "Indian", d: "Arctic", ans: "A", why: "The Pacific is the largest and deepest of the five oceans." },
    { q: "The smallest and shallowest ocean is the:", a: "Arctic", b: "Indian", c: "Southern", d: "Atlantic", ans: "A", why: "It is covered with sea ice and is home to polar bears and walruses." },
    { q: "The deepest trench on Earth is the:", a: "Mariana Trench", b: "Java Trench", c: "Puerto Rico Trench", d: "Tonga Trench", ans: "A", why: "Its Challenger Deep reaches over 11,000 metres below sea level." },
    { q: "The Great Barrier Reef lies off the coast of:", a: "Australia", b: "India", c: "Brazil", d: "Japan", ans: "A", why: "It stretches along Australia's northeastern coast." },
    { q: "Corals are:", a: "tiny sea animals that build reefs", b: "a type of rock only", c: "marine plants", d: "fish eggs", ans: "A", why: "Reefs are built by corals and are among the most diverse ecosystems." },
    { q: "A narrow channel joining two seas or oceans is a:", a: "strait", b: "gulf", c: "bay", d: "canal", ans: "A", why: "The Strait of Malacca is the example given." },
    { q: "A man-made channel connecting water bodies is a:", a: "canal", b: "strait", c: "bay", d: "gulf", ans: "A", why: "The Suez Canal is the example given." },
    { q: "The Suez Canal connects the Red Sea with the:", a: "Mediterranean Sea", b: "Black Sea", c: "Caspian Sea", d: "Arabian Sea", ans: "A", why: "It created a shorter route from the Indian Ocean to Europe." },
    { q: "The world's largest bay is the:", a: "Bay of Bengal", b: "Bay of Biscay", c: "Hudson Bay", d: "Gulf of Mexico", ans: "A", why: "It is important for trade and climate and rich in flora and fauna." },
    { q: "How many continents are usually counted?", a: "Seven", b: "Five", c: "Six", d: "Eight", ans: "A", why: "Africa, Antarctica, Asia, Australia, Europe, North America and South America." },
    { q: "The highest and largest plateau on Earth is the:", a: "Tibetan Plateau", b: "Colorado Plateau", c: "Deccan Plateau", d: "Chota Nagpur Plateau", ans: "A", why: "It is north of the Himalayas and averages over 4,500 m." },
    { q: "The Gobi Desert is located in:", a: "Mongolia and northern China", b: "Africa", c: "Australia", d: "South America", ans: "A", why: "Mongolia is called the 'Land of the Eternal Blue Sky'." },
    { q: "The Ural Mountains form a natural boundary between:", a: "Europe and Asia", b: "Asia and Africa", c: "Europe and Africa", d: "Asia and Australia", ans: "A", why: "They stretch about 2,500 km from the Arctic southwards." },
    { q: "The largest hot desert in the world is the:", a: "Sahara", b: "Gobi", c: "Thar", d: "Atacama", ans: "A", why: "It covers much of northern Africa." },
    { q: "The longest river in the world is the:", a: "Nile", b: "Amazon", c: "Yangtze", d: "Mississippi", ans: "A", why: "It is almost 6,650 km long and supported ancient Egyptian civilisation." },
    { q: "The largest desert on Earth is:", a: "Antarctica", b: "the Sahara", c: "the Gobi", d: "the Thar", ans: "A", why: "It is a cold desert covering over 14 million square kilometres." },
    { q: "The Great Lakes are a chain of how many freshwater lakes?", a: "Five", b: "Three", c: "Seven", d: "Two", ans: "A", why: "They are vital to North American commerce and industry." },
  ]),

  quiz("medium", "Medium level: features, climate and human life", [
    { q: "All maps have some distortion because:", a: "the curved Earth cannot be flattened without stretching", b: "mapmakers make mistakes", c: "maps ignore the poles", d: "paper is too small", ans: "A", why: "Showing the globe on a flat surface is a projection problem." },
    { q: "The Mercator projection is useful for navigation because it preserves:", a: "shape and direction", b: "area and distance", c: "size near the poles", d: "the exact size of countries", ans: "A", why: "But it greatly exaggerates size near the poles." },
    { q: "On a Mercator map, Greenland appears:", a: "larger than India though it is actually smaller", b: "smaller than India", c: "the same size as Africa", d: "missing", ans: "A", why: "This is the classic example of Mercator's size distortion." },
    { q: "The Robinson projection is a compromise because it:", a: "balances size and shape distortion", b: "shows only the oceans", c: "preserves exact size", d: "avoids all distortion", ans: "A", why: "It gives a more realistic-looking world map." },
    { q: "On a physical map, dark brown usually shows:", a: "high mountains", b: "plains", c: "water bodies", d: "ice", ans: "A", why: "Green is plains, yellow or brown plateaus and white ice." },
    { q: "Ocean currents affect climate because they:", a: "carry warm or cold water between latitudes", b: "change the salinity only", c: "stop rainfall", d: "create mountains", ans: "A", why: "Warm currents move from the equator towards the poles." },
    { q: "The Gulf Stream makes places like the United Kingdom:", a: "warmer than other places at the same latitude", b: "colder than the Arctic", c: "drier than the Sahara", d: "unaffected by the sea", ans: "A", why: "It carries warm water from near the Equator across the Atlantic." },
    { q: "Life in the Mariana Trench survives without sunlight by using:", a: "energy from chemicals in the water", b: "photosynthesis", c: "moonlight", d: "volcanic ash", ans: "A", why: "Chemosynthesis supports life where photosynthesis is impossible." },
    { q: "Coral reefs are called the 'rainforests of the sea' because they:", a: "support about a quarter of all ocean species", b: "grow on land", c: "are made of trees", d: "produce most of the world's salt", ans: "A", why: "They provide food and shelter for enormous diversity." },
    { q: "Coral bleaching is mainly caused by:", a: "changes in ocean chemistry due to human actions", b: "too many corals", c: "cold currents", d: "whale migration", ans: "A", why: "Bleaching kills coral and destroys habitats." },
    { q: "The Tibetan Plateau is called the 'Third Pole' because:", a: "it holds the largest freshwater reserves outside the polar regions", b: "it is the coldest place on Earth", c: "it has no rivers", d: "it is covered by sea ice", ans: "A", why: "Its glaciers feed major Asian rivers." },
    { q: "Which rivers rise in the Tibetan Plateau region?", a: "Indus, Brahmaputra and Yangtze", b: "Nile, Congo and Niger", c: "Amazon, Orinoco and Parana", d: "Rhine, Danube and Volga", ans: "A", why: "The plateau influences the climate and water supply of Asia." },
    { q: "The Eurasian Steppes are important globally because they:", a: "act as a carbon sink", b: "produce all the world's wheat", c: "are covered with rainforest", d: "have no wildlife", ans: "A", why: "They absorb carbon and store it underground." },
    { q: "The Siberian crane uses the steppes and nearby water bodies as:", a: "resting spots during migration", b: "a breeding ground for penguins", c: "a permanent home", d: "a source of salt", ans: "A", why: "They are important stops on migration routes." },
    { q: "Permafrost is dangerous when it melts because it:", a: "releases stored greenhouse gases", b: "creates more glaciers", c: "cools the planet", d: "stops all erosion", ans: "A", why: "It traps carbon dioxide and methane like a freezer." },
    { q: "The European Plain is one of the world's most productive agricultural regions because of:", a: "fertile soils and a favourable climate", b: "high mountains", c: "desert conditions", d: "permanent frost", ans: "A", why: "Wheat, barley, rye and potatoes are widely grown." },
    { q: "The Alps provide water to which major European rivers?", a: "The Rhine and tributaries of the Danube", b: "The Volga and Ural", c: "The Nile and Congo", d: "The Amazon and Parana", ans: "A", why: "They act as a water tower for lowland Europe." },
    { q: "Saharan nomads traditionally herd:", a: "sheep, goats and camels", b: "reindeer and yaks", c: "llamas and alpacas", d: "penguins", ans: "A", why: "They also traded gold and salt across the desert." },
    { q: "The Andes are important for South America because they:", a: "supply freshwater and are rich in minerals", b: "are the world's largest plain", c: "have no biodiversity", d: "are covered by ice sheets", ans: "A", why: "They hold copper, zinc, silver and lithium and feed major rivers." },
    { q: "Yellowstone's ecosystem was restored by:", a: "reintroducing wolves in 1995", b: "removing all elk", c: "planting new forests", d: "building dams", ans: "A", why: "Wolves reduced overgrazing and allowed vegetation to return." },
  ]),

  quiz("hard", "Hard level: connections between land, climate and people", [
    { q: "Why is every map a compromise?", a: "It must distort either shape or size when the globe is flattened", b: "Mapmakers cannot measure distances", c: "Maps always leave out oceans", d: "Satellites give wrong data", ans: "A", why: "Different projections choose which properties to preserve." },
    { q: "Why should we look at multiple projections to understand the world?", a: "Each projection distorts different properties, so no single map is complete", b: "All maps are identical", c: "One projection is always perfect", d: "Projections show only borders", ans: "A", why: "Comparing maps corrects for individual distortions." },
    { q: "Why do oceans regulate the Earth's climate?", a: "They absorb heat, release it slowly and add moisture to the air", b: "They reflect all sunlight", c: "They stop all winds", d: "They create deserts", ans: "A", why: "This produces clouds and rainfall and moderates temperatures." },
    { q: "Why is plankton loss a global concern?", a: "Marine plankton produce almost half the oxygen we breathe", b: "Plankton are the largest animals", c: "They cause coral growth", d: "They control tides", ans: "A", why: "Pollution harming plankton would threaten oxygen supply." },
    { q: "The Great Barrier Reef is a UNESCO World Heritage Site because it is:", a: "a complex habitat with hundreds of coral and thousands of fish species", b: "the largest desert", c: "a man-made structure", d: "the deepest trench", ans: "A", why: "It stretches 2,000 km and covers about 350,000 sq km." },
    { q: "Why does the Suez Canal matter to India?", a: "It is the shortest maritime route from India to Europe", b: "It links India to Australia", c: "It connects the Pacific and Atlantic", d: "It is a river within India", ans: "A", why: "It links the Indian Ocean to the Mediterranean through the Red Sea." },
    { q: "The Tibetan Plateau influences Asia's climate because it:", a: "is a huge highland that affects winds and feeds major rivers", b: "is at sea level", c: "has no glaciers", d: "is covered by rainforest", ans: "A", why: "It is the source of the Indus, Brahmaputra and Yangtze." },
    { q: "Why is the Gobi called a cold desert?", a: "It is dry but has very low winter temperatures", b: "It receives heavy snow all year", c: "It is near the equator", d: "It is covered by ice sheets", ans: "A", why: "Winter temperatures there can drop to minus 30°C." },
    { q: "How do deserts shape the lives of the people who live in them?", a: "People adapt clothing, housing, herding and trade to extreme dryness", b: "People grow rice without irrigation", c: "People live only in cities", d: "People depend on fishing", ans: "A", why: "Oases, underground homes and nomadic herding are examples." },
    { q: "The Sahara's underground dwellings are designed to:", a: "stay cool in summer and warm in winter", b: "collect rainwater", c: "store grain", d: "protect against floods", ans: "A", why: "The design moderates extreme desert temperatures." },
    { q: "Why are the Andes a conservation hotspot?", a: "Only about one-fourth of their original flora and fauna remains", b: "They have no species", c: "They are entirely protected", d: "They are the youngest mountains", ans: "A", why: "Many species there are unique to the region." },
    { q: "The Amazon is described as the world's largest river by:", a: "volume", b: "length", c: "width of its delta only", d: "number of bridges", ans: "A", why: "The Nile is the longest, but the Amazon carries the most water." },
    { q: "The Colorado Plateau's landscapes were formed by:", a: "tectonic uplift followed by erosion", b: "glaciers only", c: "volcanic eruptions only", d: "river deposition only", ans: "A", why: "Sedimentary layers were uplifted and then carved into canyons." },
    { q: "Why are the Appalachians important to indigenous communities?", a: "They hold spiritual significance and provided fertile valleys and game", b: "They are the highest mountains", c: "They have no forests", d: "They were built by the British", ans: "A", why: "The Cherokee are among the communities native to the range." },
    { q: "The Great Lakes face environmental challenges from:", a: "chemical contamination and agricultural and industrial run-off", b: "too little shipping", c: "excessive snowfall", d: "volcanic eruptions", ans: "A", why: "Sediment contamination and run-off threaten the lakes." },
    { q: "The Spinifex people are significant because they:", a: "have lived in Australia's desert for over 25,000 years", b: "built the Great Barrier Reef", c: "introduced camels", d: "settled Antarctica", ans: "A", why: "Their culture is being preserved by younger generations." },
    { q: "Camels in Australia were brought there in the 19th century from:", a: "India and Afghanistan", b: "Africa and Europe", c: "South America", d: "Antarctica", ans: "A", why: "They helped exploration and colonisation." },
    { q: "Why is Antarctica called a desert?", a: "It has very little precipitation despite being covered in ice", b: "It has no ice", c: "It is the hottest place", d: "It has dense forests", ans: "A", why: "It is both the largest and the coldest desert." },
    { q: "Which pairing of landform and continent is correct?", a: "Great Australian Desert — Australia", b: "Sahara — Asia", c: "Andes — Africa", d: "Alps — South America", ans: "A", why: "The Sahara is in Africa, the Andes in South America, the Alps in Europe." },
    { q: "The chapter's closing message about world geography is that:", a: "human actions disturb natural balance, so features must be managed wisely", b: "geography has no effect on people", c: "all landforms are permanent", d: "only oceans matter", ans: "A", why: "Deforestation, overuse and pollution cause desertification and biodiversity loss." },
  ]),
];
