// Class 8 Social Science — Exploring Society: India and Beyond, Part II, Chapter 9
// Theme B: Tapestry of the Past | Discipline: History
// 3 quizzes (easy / medium / hard), 20 questions each, 20 minutes.

const chapter = "India's Long Road to Independence";
const book = "Exploring Society Part II";
const discipline = "History";
const chapterNumber = 9;

const quiz = (level, blurb, questions) => ({
  book, discipline, chapter, chapterNumber, level,
  quizTitle: `Class 8 Social Science: India's Long Road to Independence (${level[0].toUpperCase()}${level.slice(1)} Level)`,
  description: `NCERT Class 8 Exploring Society: India and Beyond, Part II, Chapter 9 — India's Long Road to Independence (History, Theme B). ${blurb} (20 questions, 20 minutes)`,
  durationMinutes: 20,
  questions,
});

export default [
  quiz("easy", "Easy level: key events and leaders", [
    { q: "The Indian National Congress was founded in:", a: "1885", b: "1857", c: "1905", d: "1919", ans: "A", why: "Its first session was held in Bombay in 1885." },
    { q: "The first president of the Indian National Congress was:", a: "Womesh Chunder Bonnerjee", b: "Dadabhai Naoroji", c: "Allan Octavian Hume", d: "Bal Gangadhar Tilak", ans: "A", why: "Seventy-two delegates attended the first session." },
    { q: "Who helped bring together the founders of the Congress?", a: "Allan Octavian Hume", b: "Lord Curzon", c: "General Dyer", d: "Cyril Radcliffe", ans: "A", why: "The retired British officer worked to unite like-minded Indians." },
    { q: "The Partition of Bengal was announced in:", a: "1905", b: "1911", c: "1919", d: "1947", ans: "A", why: "Curzon's partition provoked the Swadeshi and boycott movements." },
    { q: "The Partition of Bengal was annulled in:", a: "1911", b: "1905", c: "1907", d: "1920", ans: "A", why: "The government withdrew it, but the damage had been done." },
    { q: "The two programmes that emerged against the Bengal partition were:", a: "Swadeshi and boycott", b: "satyagraha and fasting", c: "Quit India and Do or Die", d: "divide and rule", ans: "A", why: "People boycotted foreign goods and promoted Indian products." },
    { q: "Bal Gangadhar Tilak's Marathi newspaper was:", a: "Kesari", b: "Bande Mataram", c: "The Bengalee", d: "Yugantar", ans: "A", why: "He wrote strongly against colonial oppression in Kesari." },
    { q: "Tilak's famous declaration was:", a: "'Swaraj is my birthright and I shall have it'", b: "'Do or Die'", c: "'Simon Go Back'", d: "'Inquilab Zindabad'", ans: "A", why: "It became a rallying cry of the freedom struggle." },
    { q: "The Congress split at Surat in:", a: "1907", b: "1905", c: "1916", d: "1920", ans: "A", why: "Moderates and Nationalists held separate sessions." },
    { q: "The All-India Muslim League was founded in 1906 at:", a: "Dhaka", b: "Bombay", c: "Lahore", d: "Calcutta", ans: "A", why: "It aimed to defend Muslim political interests." },
    { q: "The Jallianwala Bagh massacre took place in:", a: "1919", b: "1905", c: "1920", d: "1930", ans: "A", why: "It occurred in Amritsar on 13 April 1919." },
    { q: "The officer who ordered firing at Jallianwala Bagh was:", a: "Brigadier-General Dyer", b: "Lord Curzon", c: "Lord Irwin", d: "General O'Dwyer", ans: "A", why: "He became known as the 'Butcher of Amritsar'." },
    { q: "Mahatma Gandhi was born in 1869 at:", a: "Porbandar", b: "Ahmedabad", c: "Bombay", d: "Rajkot", ans: "A", why: "He was born in Porbandar, Gujarat." },
    { q: "Gandhi returned to India from South Africa in:", a: "1915", b: "1905", c: "1919", d: "1920", ans: "A", why: "He joined the Congress on Gokhale's advice." },
    { q: "The Non-Cooperation Movement was launched in:", a: "1920", b: "1919", c: "1922", d: "1930", ans: "A", why: "It was formally launched at the Nagpur session." },
    { q: "Gandhi called off the Non-Cooperation Movement after:", a: "Chauri Chaura", b: "Jallianwala Bagh", c: "the Salt March", d: "the Simon Commission", ans: "A", why: "Protesters had killed policemen in Chauri Chaura in 1922." },
    { q: "The Salt March of 1930 covered a distance of about:", a: "380 km", b: "38 km", c: "3,800 km", d: "180 km", ans: "A", why: "Gandhi walked from Sabarmati to Dandi in southern Gujarat." },
    { q: "Purna Swaraj was demanded at the Congress session of:", a: "Lahore, 1929", b: "Surat, 1907", c: "Nagpur, 1920", d: "Karachi, 1931", ans: "A", why: "The Lahore session demanded complete independence." },
    { q: "The Quit India Movement was launched in:", a: "1942", b: "1930", c: "1939", d: "1946", ans: "A", why: "Gandhi gave the call 'Do or Die' in August 1942." },
    { q: "The Radcliffe Line divided:", a: "Punjab and Bengal", b: "Madras and Bombay", c: "Assam and Bihar", d: "Gujarat and Sindh", ans: "A", why: "It created the borders of India and Pakistan in 1947." },
  ]),

  quiz("medium", "Medium level: movements, reforms and repression", [
    { q: "The Brahmo Samaj was founded in 1828 by:", a: "Raja Ram Mohan Roy", b: "Swami Dayananda Saraswati", c: "Iswar Chandra Vidyasagar", d: "Jyotirao Phule", ans: "A", why: "He opposed child marriage and caste discrimination and supported widow rights." },
    { q: "The Arya Samaj was founded in 1875 at Bombay by:", a: "Swami Dayananda Saraswati", b: "Raja Ram Mohan Roy", c: "Syed Ahmed Khan", d: "Annie Besant", ans: "A", why: "It emphasised a return to the Vedas, rational thinking and equality." },
    { q: "The Kuka or Namdhari Movement in Punjab was led by:", a: "Baba Ram Singh", b: "Birsa Munda", c: "Tilak", d: "Lala Lajpat Rai", ans: "A", why: "It opposed female infanticide, child marriage and the dowry system." },
    { q: "The Kukas challenged British rule by:", a: "rejecting foreign goods and setting up their own postal system and courts", b: "joining the Congress", c: "serving in the British army", d: "petitioning the Viceroy", ans: "A", why: "Their boycott methods were a forerunner of later mass movements." },
    { q: "Birsa Munda led the Ulgulaan uprising in:", a: "1899-1900", b: "1872", c: "1857", d: "1919", ans: "A", why: "It mobilised tribal communities in Chota Nagpur against colonial authority." },
    { q: "The Anushilan Samiti was founded in 1902 in:", a: "Bengal", b: "Punjab", c: "Maharashtra", d: "Madras", ans: "A", why: "It provided intellectual, moral and physical training to young men." },
    { q: "Khudiram Bose was executed at the age of:", a: "18", b: "22", c: "24", d: "30", ans: "A", why: "He was hanged after the attempt on Judge Kingsford's life." },
    { q: "In the Alipore Bomb Case, Aurobindo Ghose was defended by:", a: "Chittaranjan Das", b: "Muhammad Ali Jinnah", c: "Motilal Nehru", d: "Gokhale", ans: "A", why: "Aurobindo was acquitted after a year-long trial." },
    { q: "Tilak was imprisoned in Mandalay for:", a: "six years", b: "18 months", c: "two years", d: "ten years", ans: "A", why: "He was prosecuted for sedition over his Kesari articles." },
    { q: "The Home Rule Movement of 1916 was launched by Tilak and:", a: "Annie Besant", b: "Sarojini Naidu", c: "Aruna Asaf Ali", d: "Kasturba Gandhi", ans: "A", why: "It demanded self-government within the British Empire." },
    { q: "The Lucknow Pact of 1916 was an agreement between the Congress and the:", a: "All-India Muslim League", b: "British government", c: "Hindu Mahasabha", d: "Ghadar Party", ans: "A", why: "The Congress accepted separate electorates for Muslims." },
    { q: "The Rowlatt Act of 1919 allowed the police to:", a: "detain anyone without trial", b: "cancel elections", c: "ban the Congress", d: "raise land revenue", ans: "A", why: "It effectively curtailed civil liberties." },
    { q: "The Khilafat Movement was launched in 1919 by the Ali brothers and:", a: "Maulana Abul Kalam Azad", b: "Muhammad Ali Jinnah", c: "Syed Ahmed Khan", d: "Muhammad Iqbal", ans: "A", why: "It sought to preserve the Caliph's religious authority." },
    { q: "The Simon Commission was boycotted because:", a: "it had no Indian member", b: "it banned the Congress", c: "it raised taxes", d: "it supported partition", ans: "A", why: "Crowds shouted 'Simon Go Back' and waved black flags." },
    { q: "Lala Lajpat Rai died after:", a: "a police lathi charge in Lahore in 1928", b: "the Jallianwala Bagh firing", c: "the Chauri Chaura incident", d: "the Salt March", ans: "A", why: "He was injured in a nonviolent march and died two weeks later." },
    { q: "The Motilal Nehru Report of 1928 called for:", a: "dominion status", b: "complete independence", c: "partition", d: "separate electorates", ans: "A", why: "It proposed internal autonomy within the British Empire." },
    { q: "The Kakori Train Robbery was carried out by members of the:", a: "Hindustan Republican Association", b: "Anushilan Samiti", c: "Ghadar Party", d: "Abhinav Bharat", ans: "A", why: "Ram Prasad Bismil, Ashfaqulla Khan and Chandrashekhar Azad led it." },
    { q: "The Poona Pact replaced separate electorates with:", a: "more reserved seats for the Depressed Classes", b: "no representation at all", c: "separate provinces", d: "a new Constitution", ans: "A", why: "Gandhi's fast unto death led to the compromise with Ambedkar." },
    { q: "The Government of India Act of 1935 introduced:", a: "provincial autonomy", b: "complete independence", c: "universal franchise", d: "partition", ans: "A", why: "Elected governments were allowed at the provincial level, with limits." },
    { q: "The Cripps Mission of 1942 promised India:", a: "dominion status after the war", b: "immediate independence", c: "partition", d: "a new army", ans: "A", why: "It also allowed provinces to opt out, and was rejected by most leaders." },
  ]),

  quiz("hard", "Hard level: strategy, debate and consequences", [
    { q: "Why did the Congress begin as a moderate body?", a: "It had faith in British rule and sought reforms through dialogue", b: "It demanded immediate independence", c: "It was founded by the British government", d: "It rejected all Indian participation", ans: "A", why: "Its early resolutions affirmed allegiance to the Crown." },
    { q: "What was the real motive behind the Partition of Bengal?", a: "To divide Hindus and Muslims under 'divide and rule'", b: "To improve education", c: "To create a new capital", d: "To reduce taxes", ans: "A", why: "The official reason was efficiency, but the effect was communal division." },
    { q: "Why did the anti-partition movement spread beyond Bengal?", a: "It became a national campaign of Swadeshi and boycott", b: "The British encouraged it", c: "It was led by the Muslim League", d: "It demanded partition everywhere", ans: "A", why: "Swadeshi, boycott and national education travelled across India." },
    { q: "Why did the Moderates and Nationalists split in 1907?", a: "They disagreed on how far and how fast to push for self-rule", b: "They disagreed on the salt tax", c: "They argued over the capital", d: "They disagreed about the army", ans: "A", why: "The Moderates wanted gradual reform; the Nationalists demanded independence." },
    { q: "Why did some leaders criticise the Khilafat alliance?", a: "They felt a religious issue in Turkey did not belong in India's freedom struggle", b: "They supported the British", c: "They wanted partition", d: "They opposed nonviolence only", ans: "A", why: "Jinnah left the Congress in 1920 over this mixing of religion and politics." },
    { q: "Why did Gandhi abruptly stop the Non-Cooperation Movement?", a: "The Chauri Chaura violence violated his commitment to nonviolence", b: "The British granted Swaraj", c: "The Khilafat ended", d: "He was arrested", ans: "A", why: "Many Congress leaders disapproved of the decision." },
    { q: "The Jallianwala Bagh massacre damaged British rule because it:", a: "destroyed public trust and united Indians across communities", b: "ended the Congress", c: "led to immediate independence", d: "was quickly forgotten", ans: "A", why: "Rabindranath Tagore returned his knighthood in protest." },
    { q: "Why did the Round Table Conference fail?", a: "It produced no breakthrough on India's constitutional future", b: "The Congress did not attend", c: "Gandhi refused to travel", d: "The British granted independence", ans: "A", why: "The Gandhi-Irwin Pact led to the conference but not to agreement." },
    { q: "The Gandhi-Irwin Pact was the first agreement in which:", a: "the British negotiated with the Congress as equals", b: "the Muslim League was excluded", c: "salt was banned", d: "the princes surrendered", ans: "A", why: "It released nonviolent prisoners and allowed limited salt making." },
    { q: "Which best explains the shift from 'Swaraj' to 'Purna Swaraj'?", a: "Younger leaders felt dominion status was too limited", b: "The British offered independence", c: "The princes demanded it", d: "Gandhi opposed self-rule", ans: "A", why: "Nehru and Bose pushed for complete independence in 1929." },
    { q: "Why was salt chosen as the symbol of civil disobedience?", a: "The colonial government held a monopoly and taxed a basic necessity", b: "Salt was scarce in India", c: "It was a religious object", d: "It was used only by the British", ans: "A", why: "Breaking the salt law challenged colonial control over daily life." },
    { q: "Why was the participation of women in the Civil Disobedience Movement significant?", a: "Thousands left seclusion to join processions and break the salt law", b: "They were barred from politics", c: "They led the army", d: "They avoided all protests", ans: "A", why: "British reports noted their sudden public emergence." },
    { q: "The Poona Pact showed that:", a: "Gandhi and Ambedkar disagreed on method but shared the goal of ending untouchability", b: "Ambedkar opposed all representation", c: "Gandhi supported separate electorates", d: "the British settled the issue", ans: "A", why: "Reserved seats replaced separate electorates." },
    { q: "Why did the Muslim League's demand harden after 1930?", a: "Iqbal proposed a separate Muslim territory and Jinnah endorsed Pakistan", b: "The Congress accepted partition", c: "The British banned the League", d: "The Khilafat was restored", ans: "A", why: "The Two-Nation idea gained ground through the 1930s and 1940s." },
    { q: "Why did Bose seek help from Germany and Japan?", a: "He believed armed struggle was necessary and needed Britain's enemies", b: "He wanted to divide India", c: "He opposed independence", d: "He was sent by the Congress", ans: "A", why: "He formed the INA and declared the Azad Hind government in 1943." },
    { q: "The INA's significance lay mainly in the fact that it:", a: "showed Indians could fight as an organised national army", b: "won the war in Burma", c: "ended British rule directly", d: "was supported by the Congress", ans: "A", why: "Its trials in 1946 intensified anti-British feeling." },
    { q: "Why did the Quit India Movement worry the British most?", a: "It became a mass rebellion despite the arrest of nearly all leaders", b: "It had no supporters", c: "It was confined to one city", d: "It was led by the British", ans: "A", why: "Linlithgow called it the most serious rebellion since 1857." },
    { q: "The 1946 mutinies mattered because they showed that:", a: "the British could no longer rely on Indian armed forces", b: "the army supported colonial rule", c: "the navy was loyal", d: "soldiers wanted partition", ans: "A", why: "The RIN mutiny spread quickly across India." },
    { q: "Why is the Partition of 1947 described as rushed and poorly planned?", a: "Borders were drawn in five weeks by someone unfamiliar with India", b: "It was approved by referendum", c: "It was planned over decades", d: "It involved no migration", ans: "A", why: "Radcliffe split Punjab and Bengal almost overnight." },
    { q: "Sardar Patel earned the title 'Iron Man of India' for:", a: "integrating over 560 princely states into the Union", b: "leading the Salt March", c: "founding the Congress", d: "writing the Constitution", ans: "A", why: "He combined persuasion with firmness, using force only as a last resort." },
  ]),
];
