// Class 8 Social Science — Exploring Society: India and Beyond, Part II, Chapter 11
// Theme D: Governance and Democracy | Discipline: Civics
// 3 quizzes (easy / medium / hard), 20 questions each, 20 minutes.

const chapter = "The Role of the Judiciary in Our Society";
const book = "Exploring Society Part II";
const discipline = "Civics";
const chapterNumber = 11;

const quiz = (level, blurb, questions) => ({
  book, discipline, chapter, chapterNumber, level,
  quizTitle: `Class 8 Social Science: The Role of the Judiciary in Our Society (${level[0].toUpperCase()}${level.slice(1)} Level)`,
  description: `NCERT Class 8 Exploring Society: India and Beyond, Part II, Chapter 11 — The Role of the Judiciary in Our Society (Civics, Theme D). ${blurb} (20 questions, 20 minutes)`,
  durationMinutes: 20,
  questions,
});

export default [
  quiz("easy", "Easy level: courts, judges and basic ideas", [
    { q: "The Judiciary is one of the:", a: "three pillars of the government", b: "two houses of Parliament", c: "five lists of the Constitution", d: "four factors of production", ans: "A", why: "It is independent of the legislature and the executive." },
    { q: "The highest court of law in India is the:", a: "Supreme Court", b: "High Court", c: "District Court", d: "Gram Nyayalaya", ans: "A", why: "It is at the apex of the judicial hierarchy." },
    { q: "The Supreme Court came into existence on:", a: "26 January 1950", b: "15 August 1947", c: "26 November 1949", d: "1 January 1951", ans: "A", why: "It began on the date the Constitution came into effect." },
    { q: "The Supreme Court is located in:", a: "New Delhi", b: "Mumbai", c: "Kolkata", d: "Chennai", ans: "A", why: "Article 124 provides for its establishment." },
    { q: "The head of the Supreme Court is called the:", a: "Chief Justice of India", b: "Chief Justice of the High Court", c: "Speaker", d: "Attorney General", ans: "A", why: "The Chief Justice of India heads the Supreme Court." },
    { q: "Supreme Court judges retire at the age of:", a: "65 years", b: "62 years", c: "60 years", d: "70 years", ans: "A", why: "High Court judges retire at 62." },
    { q: "The highest court at the state level is the:", a: "High Court", b: "Supreme Court", c: "Sessions Court", d: "Revenue Court", ans: "A", why: "Article 214 provides for a High Court in each state." },
    { q: "High Court judges retire at the age of:", a: "62 years", b: "65 years", c: "60 years", d: "58 years", ans: "A", why: "This is given in Articles 217(1) and 224(3)." },
    { q: "The courts below the High Court are called:", a: "subordinate courts", b: "tribunals", c: "Lok Adalats", d: "constitutional courts", ans: "A", why: "They include district, sessions, revenue and small causes courts." },
    { q: "A person involved in a legal case is called a:", a: "litigant", b: "judge", c: "mediator", d: "registrar", ans: "A", why: "Both the person who sues and the one sued are litigants." },
    { q: "Substantive justice is about:", a: "whether the final decision is fair and reasonable", b: "following procedure only", c: "the speed of the trial", d: "the number of judges", ans: "A", why: "Procedural justice is about fair hearing before a decision." },
    { q: "Procedural justice means that:", a: "every person gets a full opportunity of hearing", b: "the winner is decided in advance", c: "only the accused is heard", d: "lawyers decide the case", ans: "A", why: "Fair procedure supports a just outcome." },
    { q: "It is presumed that every person is innocent:", a: "till proved guilty", b: "until arrested", c: "only if they have a lawyer", d: "only in civil cases", ans: "A", why: "This is a basic principle of justice." },
    { q: "A writ petition can be filed directly in the Supreme Court under Article:", a: "32", b: "226", c: "124", d: "143", ans: "A", why: "Article 226 gives the High Court similar power." },
    { q: "PIL stands for:", a: "Public Interest Litigation", b: "Personal Injury Law", c: "Public Investigation List", d: "Private Legal Appeal", ans: "A", why: "It addresses issues of public concern." },
    { q: "Lok Adalats derive statutory recognition from the Legal Services Authorities Act of:", a: "1987", b: "1996", c: "2008", d: "2023", ans: "A", why: "They function as people's courts." },
    { q: "Gram Nyayalayas were established under an Act of:", a: "2008", b: "1987", c: "1996", d: "2023", ans: "A", why: "They are mobile village-level courts." },
    { q: "Arbitration in India is conducted under an Act of:", a: "1996", b: "1987", c: "2008", d: "2013", ans: "A", why: "The arbitrator's decision is final and binding." },
    { q: "Mediation in India is governed by the Mediation Act of:", a: "2023", b: "1996", c: "2013", d: "2008", ans: "A", why: "A mediator helps parties reach a mutual settlement." },
    { q: "The National Green Tribunal decides:", a: "environmental issues", b: "service matters", c: "company law cases", d: "armed forces disputes", ans: "A", why: "NCLT, CAT, APTEL and AFT handle other categories." },
  ]),

  quiz("medium", "Medium level: jurisdiction, appointments and reforms", [
    { q: "The Supreme Court is the final interpreter of:", a: "the Constitution", b: "state laws only", c: "international treaties", d: "party manifestos", ans: "A", why: "Its interpretation binds all courts." },
    { q: "The current strength of the Supreme Court is:", a: "the Chief Justice and 33 judges", b: "the Chief Justice and 25 judges", c: "31 judges", d: "the Chief Justice and 30 judges", ans: "A", why: "This is described as 33+1." },
    { q: "Supreme Court judges are appointed by the:", a: "President of India", b: "Chief Justice alone", c: "Parliament", d: "Prime Minister", ans: "A", why: "Article 124 provides for presidential appointment." },
    { q: "To be a Supreme Court judge, a person must have been a High Court judge for at least:", a: "five years", b: "ten years", c: "two years", d: "fifteen years", ans: "A", why: "Alternatively, an advocate of a High Court for ten years." },
    { q: "A distinguished jurist can be appointed to the Supreme Court:", a: "in the opinion of the President", b: "only after an election", c: "only if a former judge", d: "never", ans: "A", why: "This is the third qualification route." },
    { q: "High Court judges are appointed by the President in consultation with the:", a: "Chief Justice of India, Governor and Chief Justice of the High Court", b: "Prime Minister only", c: "state assembly", d: "Supreme Court Bar", ans: "A", why: "This consultation process is meant to protect independence." },
    { q: "India has 25 High Courts because:", a: "some states and union territories share a common High Court", b: "some states have none", c: "the Constitution limits them to 25", d: "High Courts are being abolished", ans: "A", why: "There are 28 states but some share High Courts." },
    { q: "The Punjab and Haryana High Court covers Punjab, Haryana and:", a: "Chandigarh", b: "Delhi", c: "Himachal Pradesh", d: "Rajasthan", ans: "A", why: "Chandigarh is a union territory covered by this High Court." },
    { q: "The writ jurisdiction of the High Court is under Article:", a: "226", b: "32", c: "131", d: "143", ans: "A", why: "Article 32 gives the Supreme Court similar power." },
    { q: "Under Article 227, a High Court has:", a: "superintendence over subordinate courts and tribunals", b: "power to amend the Constitution", c: "control of the army", d: "power to appoint governors", ans: "A", why: "This supervisory power is to be used sparingly." },
    { q: "District Judges are appointed by the Governor in consultation with the:", a: "High Court", b: "Supreme Court", c: "state assembly", d: "President", ans: "A", why: "Article 233 governs this appointment." },
    { q: "The Supreme Court's exclusive original jurisdiction under Article 131 covers disputes between:", a: "the Centre and states, and between states", b: "private citizens", c: "companies", d: "panchayats", ans: "A", why: "River water disputes are an example." },
    { q: "The advisory jurisdiction of the Supreme Court is exercised under Article:", a: "143", b: "136", c: "141", d: "142", ans: "A", why: "The President may seek its opinion on a question of law or fact." },
    { q: "A Constitution Bench hearing an advisory matter must have at least:", a: "five judges", b: "three judges", c: "seven judges", d: "nine judges", ans: "A", why: "Article 143 requires a bench of not less than five." },
    { q: "A Special Leave Petition is filed under Article:", a: "136", b: "32", c: "226", d: "131", ans: "A", why: "It is an extraordinary discretionary jurisdiction." },
    { q: "The law declared by the Supreme Court is binding on all courts under Article:", a: "141", b: "142", c: "144", d: "124", ans: "A", why: "This ensures uniformity of law across India." },
    { q: "The first reported PIL was filed by:", a: "Kapila Hingorani", b: "M.C. Mehta", c: "Vishaka", d: "Anita", ans: "A", why: "She sought release of undertrial prisoners held longer than their possible sentences." },
    { q: "The Vishaka case of 1997 led to a law on:", a: "sexual harassment at the workplace", b: "river pollution", c: "consumer protection", d: "land acquisition", ans: "A", why: "The 2013 Act followed the Court's guidelines." },
    { q: "The Indian Penal Code, 1860 has been replaced by the:", a: "Bharatiya Nyaya Sanhita, 2023", b: "Bharatiya Sakshya Adhiniyam, 2023", c: "Bharatiya Nagarik Suraksha Sanhita, 2023", d: "Mediation Act, 2023", ans: "A", why: "The evidence law and criminal procedure law were also replaced." },
    { q: "The 'Virtual Justice Clock' was installed at the Supreme Court entrance in:", a: "2024-2025", b: "2019", c: "2010", d: "1996", ans: "A", why: "It displays real-time judicial data for transparency." },
  ]),

  quiz("hard", "Hard level: independence, access and alternative justice", [
    { q: "Why must the judiciary be independent?", a: "So disputes are decided fairly, without pressure from other branches", b: "So judges can make laws", c: "So it can collect taxes", d: "So it can run elections", ans: "A", why: "Independence is essential for fair and just decisions." },
    { q: "The judiciary checks the legislature by:", a: "ensuring laws stay within the constitutional framework", b: "appointing MPs", c: "approving the budget", d: "conducting elections", ans: "A", why: "It also checks that the executive does not overstep its role." },
    { q: "Why were over 1,500 colonial laws repealed after independence?", a: "They were discriminatory and contrary to democratic principles", b: "They were too short", c: "They had no penalties", d: "They were written in English", ans: "A", why: "Examples include the Criminal Tribes Act and the Vernacular Press Act." },
    { q: "The Criminal Tribes Act of 1871 was unjust because it:", a: "labelled whole communities as criminals by birth", b: "taxed only traders", c: "banned newspapers", d: "restricted salt making", ans: "A", why: "It was repealed as inconsistent with justice." },
    { q: "The Jim Crow laws in the United States are an example of:", a: "legal segregation by race", b: "universal franchise", c: "environmental protection", d: "labour rights", ans: "A", why: "They were officially repealed in the 1960s." },
    { q: "Apartheid laws in South Africa were repealed in:", a: "1991", b: "1960", c: "1947", d: "2013", ans: "A", why: "They had divided people by race and restricted public facilities." },
    { q: "Why does procedural justice matter even when the outcome seems right?", a: "A fair hearing gives legitimacy and protects the innocent", b: "It speeds up the trial", c: "It removes the need for evidence", d: "It guarantees conviction", ans: "A", why: "Justice must be seen to be done through fair process." },
    { q: "Writ jurisdiction exists mainly to:", a: "enforce Fundamental Rights", b: "collect fines", c: "settle contract disputes", d: "try criminal cases", ans: "A", why: "Articles 32 and 226 protect Part III rights." },
    { q: "The difference between Articles 32 and 226 is that:", a: "Article 32 is for the Supreme Court and 226 for High Courts", b: "32 deals with taxes", c: "226 is for tribunals", d: "both apply only to states", ans: "A", why: "A PIL may be filed under either." },
    { q: "Kapila Hingorani's PIL was significant because it:", a: "secured the release of about 40,000 undertrial prisoners", b: "banned child labour", c: "cleaned the Ganga", d: "created Lok Adalats", ans: "A", why: "It was the first reported PIL and expanded access to justice." },
    { q: "The M.C. Mehta case is associated with:", a: "environmental protection, including the Ganga and the Taj Mahal", b: "workplace harassment", c: "consumer disputes", d: "armed forces pay", ans: "A", why: "PILs can address public concerns affecting many people." },
    { q: "Why can PILs be described as a citizen's tool?", a: "Any public-spirited person can bring a matter of public concern to court", b: "Only lawyers may file them", c: "They require government permission", d: "They apply only to animals", ans: "A", why: "The chapter asks citizens to flag social concerns." },
    { q: "Tribunals are described as quasi-judicial because they:", a: "decide specific categories of disputes outside regular courts", b: "make laws", c: "advise the President", d: "conduct elections", ans: "A", why: "NCLT, NGT, CAT, APTEL and AFT are examples." },
    { q: "The Consumer Fora example shows that:", a: "specialised bodies can give quick, practical remedies", b: "only criminal courts help", c: "builders cannot be sued", d: "consumers must accept losses", ans: "A", why: "The commission ordered a refund with interest and costs." },
    { q: "Why does the chapter emphasise alternate dispute resolution?", a: "It reduces the burden on courts and settles disputes amicably", b: "It replaces the Constitution", c: "It removes the need for courts", d: "It is only for criminal cases", ans: "A", why: "Arbitration, mediation, Lok Adalats and Gram Nyayalayas are promoted." },
    { q: "A mediator differs from an arbitrator because a mediator:", a: "cannot impose a decision on the parties", b: "decides the case like a judge", c: "must be a retired judge", d: "collects court fees", ans: "A", why: "The mediator only assists a mutual settlement." },
    { q: "Lok Adalats are called 'people's courts' because they:", a: "promote amicable settlement without formal adjudication", b: "are run by the army", c: "only hear company cases", d: "charge high fees", ans: "A", why: "They aim to reduce backlog and improve access to justice." },
    { q: "Gram Nyayalayas were created to:", a: "decentralise justice to the village level", b: "replace the Supreme Court", c: "hear only constitutional questions", d: "handle international disputes", ans: "A", why: "They use simplified procedures without technicalities." },
    { q: "Digital initiatives such as e-filing and live streaming aim to:", a: "make the judicial system more accessible and transparent", b: "replace judges with software", c: "end all appeals", d: "reduce the number of courts", ans: "A", why: "Judgments are also translated into multiple languages." },
    { q: "The chapter's closing point about citizens is that they should:", a: "bring social concerns affecting rights to the judiciary's notice", b: "avoid all courts", c: "decide cases themselves", d: "ignore unconstitutional laws", ans: "A", why: "Citizens help the system protect people, animals and nature." },
  ]),
];
