// Class 8 Social Science — Exploring Society: India and Beyond, Part I, Chapter 5
// Theme D: Governance and Democracy | Discipline: Civics
// 3 quizzes (easy / medium / hard), 20 questions each, 20 minutes.

const chapter = "Universal Franchise and India's Electoral System";
const book = "Exploring Society Part I";
const discipline = "Civics";
const chapterNumber = 5;

const quiz = (level, blurb, questions) => ({
  book, discipline, chapter, chapterNumber, level,
  quizTitle: `Class 8 Social Science: Universal Franchise and India's Electoral System (${level[0].toUpperCase()}${level.slice(1)} Level)`,
  description: `NCERT Class 8 Exploring Society: India and Beyond, Part I, Chapter 5 — Universal Franchise and India's Electoral System (Civics, Theme D). ${blurb} (20 questions, 20 minutes)`,
  durationMinutes: 20,
  questions,
});

export default [
  quiz("easy", "Easy level: voting rights and election basics", [
    { q: "Universal adult franchise means:", a: "every adult citizen has one vote of equal value", b: "only property owners can vote", c: "only literate people can vote", d: "each family has one vote", ans: "A", why: "It applies irrespective of caste, creed, religion, gender, education or income." },
    { q: "In India, the minimum voting age is:", a: "18 years", b: "21 years", c: "16 years", d: "25 years", ans: "A", why: "The age was lowered from 21 to 18 in 1988." },
    { q: "Universal adult franchise is guaranteed by which Article of the Constitution?", a: "Article 326", b: "Article 21", c: "Article 14", d: "Article 370", ans: "A", why: "Article 326 provides for adult suffrage." },
    { q: "The body that conducts elections in India is the:", a: "Election Commission of India", b: "Supreme Court", c: "Parliament", d: "NITI Aayog", ans: "A", why: "The ECI is an independent constitutional body." },
    { q: "The ECI was established in:", a: "1950", b: "1947", c: "1952", d: "1962", ans: "A", why: "It was set up in 1950, before the first general elections." },
    { q: "The first general elections in independent India were held in:", a: "1951-1952", b: "1947", c: "1950", d: "1957", ans: "A", why: "They were held over 1951 and 1952." },
    { q: "How many Lok Sabha constituencies are there?", a: "543", b: "245", c: "412", d: "233", ans: "A", why: "The Lok Sabha has 543 constituencies." },
    { q: "A constituency is:", a: "an area whose voters elect a representative", b: "a political party office", c: "a type of ballot paper", d: "a government department", ans: "A", why: "Each constituency returns one representative." },
    { q: "The 'secret ballot' means:", a: "no one knows whom a voter voted for", b: "votes are counted secretly by officials", c: "only secret candidates contest", d: "ballot boxes are hidden", ans: "A", why: "Privacy protects voters from pressure." },
    { q: "NOTA stands for:", a: "None Of The Above", b: "National Option To Abstain", c: "Notice Of Total Abstention", d: "Nomination Of The Assembly", ans: "A", why: "It lets voters reject all candidates." },
    { q: "The EVM is used to:", a: "record votes electronically", b: "count population", c: "register parties", d: "print voter lists", ans: "A", why: "Electronic voting machines record the vote with a beep." },
    { q: "VVPAT gives the voter:", a: "a printed slip to verify the vote", b: "a cash receipt", c: "a new voter card", d: "a copy of the voter list", ans: "A", why: "The paper trail allows verification and recounts." },
    { q: "The Model Code of Conduct applies to:", a: "leaders, parties and candidates during elections", b: "only voters", c: "only government clerks", d: "only the ECI", ans: "A", why: "It lists the dos and don'ts for fair elections." },
    { q: "Who is called the first voter of independent India?", a: "Shyam Saran Negi", b: "T.N. Seshan", c: "Mangal Pandey", d: "Dadabhai Naoroji", ans: "A", why: "The Himachal school teacher voted first in 1951." },
    { q: "Elected members of the Lok Sabha are called:", a: "MPs", b: "MLAs", c: "MLCs", d: "Sarpanches", ans: "A", why: "Members of Parliament sit in the national legislature." },
    { q: "Elected members of a state legislative assembly are called:", a: "MLAs", b: "MPs", c: "Ministers", d: "Judges", ans: "A", why: "Members of the Legislative Assembly work at the state level." },
    { q: "In the first-past-the-post system, the winner is the candidate who:", a: "gets the most votes", b: "gets more than 50 per cent of votes", c: "is chosen by the ECI", d: "gets the second-highest votes", ans: "A", why: "A candidate can win without a majority of the votes cast." },
    { q: "The Rajya Sabha is also called the:", a: "Permanent House", b: "Lower House", c: "House of the People", d: "Assembly of States", ans: "A", why: "It is never dissolved." },
    { q: "Elections to panchayats and urban local bodies are conducted by:", a: "State Election Commissions", b: "the ECI alone", c: "the Supreme Court", d: "the President", ans: "A", why: "Local body elections are managed at the state level." },
    { q: "Who conducts the election of the President of India?", a: "The Election Commission of India", b: "The Lok Sabha Speaker", c: "The Prime Minister", d: "The Supreme Court", ans: "A", why: "The ECI oversees presidential and vice-presidential elections too." },
  ]),

  quiz("medium", "Medium level: ECI, Rajya Sabha and presidential elections", [
    { q: "The ECI is described as an independent constitutional body because it:", a: "conducts free and fair elections without government direction", b: "is part of the ruling party", c: "is appointed by the President only", d: "works under the Prime Minister", ans: "A", why: "Its independence protects elections from political pressure." },
    { q: "Which is NOT a task of the ECI?", a: "Deciding the annual budget of states", b: "Registering political parties", c: "Setting election dates", d: "Enforcing the Model Code of Conduct", ans: "A", why: "The ECI oversees the electoral process, not state budgets." },
    { q: "At the state level, the ECI's work is headed by the:", a: "Chief Electoral Officer", b: "Returning Officer", c: "District Election Officer", d: "Electoral Registration Officer", ans: "A", why: "Below that are district officers, returning officers and registration officers." },
    { q: "The officer who actually conducts an election in a constituency is the:", a: "Returning Officer", b: "Chief Election Commissioner", c: "Chief Electoral Officer", d: "District Collector", ans: "A", why: "The Returning Officer conducts the election in the constituency." },
    { q: "The Electoral Registration Officer manages:", a: "the voter list", b: "the counting of votes", c: "party registration", d: "polling booths", ans: "A", why: "Voter registration is the ERO's responsibility." },
    { q: "In the 2024 Lok Sabha election, about how many voters were eligible?", a: "968 million", b: "543 million", c: "100 million", d: "1.3 billion", ans: "A", why: "The chapter gives over 968 million eligible voters." },
    { q: "How many Lok Sabha seats are reserved for scheduled castes?", a: "84", b: "47", c: "412", d: "233", ans: "A", why: "84 are for SCs and 47 for STs, leaving 412 general seats." },
    { q: "The Rajya Sabha has how many members?", a: "245", b: "543", c: "233", d: "12", ans: "A", why: "233 are elected by MLAs and 12 are nominated." },
    { q: "Rajya Sabha members are elected by:", a: "elected members of state legislative assemblies", b: "all adult voters directly", c: "the President", d: "local body members", ans: "A", why: "This makes it an indirect election." },
    { q: "The President nominates how many Rajya Sabha members?", a: "12", b: "2", c: "20", d: "233", ans: "A", why: "They are nominated for distinction in various fields." },
    { q: "A Rajya Sabha member's term is:", a: "six years", b: "five years", c: "four years", d: "two years", ans: "A", why: "One-third of members retire every two years." },
    { q: "The single transferable vote system is used for:", a: "Rajya Sabha and presidential elections", b: "Lok Sabha elections", c: "panchayat elections", d: "class representative elections", ans: "A", why: "It helps smaller states get fair representation." },
    { q: "The Electoral College for the President includes:", a: "MPs of both Houses and elected MLAs of states, Delhi and Puducherry", b: "all adult citizens", c: "only Lok Sabha MPs", d: "only state MLAs", ans: "A", why: "Only directly elected representatives take part." },
    { q: "Which group does NOT vote in the presidential election?", a: "Members of Legislative Councils", b: "Lok Sabha MPs", c: "Elected MLAs", d: "Rajya Sabha MPs", ans: "A", why: "Nominated members and MLCs are excluded." },
    { q: "The Vice President of India is:", a: "the chairperson of the Rajya Sabha", b: "the speaker of the Lok Sabha", c: "the chief justice", d: "the leader of the opposition", ans: "A", why: "The Vice President presides over the Rajya Sabha." },
    { q: "The Vice President is elected by:", a: "elected and nominated members of both Houses of Parliament", b: "only MLAs", c: "all citizens", d: "the President alone", ans: "A", why: "Both elected and nominated MPs vote, using single transferable vote." },
    { q: "The Model Code of Conduct was first adopted in:", a: "Kerala in 1960", b: "Delhi in 1952", c: "Punjab in 1991", d: "Tamil Nadu in 1990", ans: "A", why: "Party representatives in Kerala approved it voluntarily." },
    { q: "T.N. Seshan is remembered for:", a: "making Indian elections fairer and more transparent", b: "founding the ECI", c: "writing the Constitution", d: "conducting the first election", ans: "A", why: "He became Chief Election Commissioner in 1990 and introduced strict reforms." },
    { q: "About what share of eligible voters did not vote in 2024?", a: "34 per cent", b: "14 per cent", c: "50 per cent", d: "5 per cent", ans: "A", why: "Voter apathy, especially in cities, is a listed challenge." },
    { q: "The Uttaramerur inscriptions describe:", a: "a transparent selection of representatives in the 10th century", b: "the first Lok Sabha election", c: "the Model Code of Conduct", d: "the founding of the ECI", ans: "A", why: "Names on palm leaves were drawn publicly from a sealed pot." },
  ]),

  quiz("hard", "Hard level: why the system works and where it strains", [
    { q: "Why did the Constitution makers choose universal franchise despite low literacy?", a: "Voting is a right of every adult, not a privilege of the educated", b: "Literacy was very high in 1950", c: "Only elites were expected to vote", d: "They wanted to limit participation", ans: "A", why: "Restricting the vote to the literate would have excluded most Indians." },
    { q: "Why does 'one person, one vote, one value' matter?", a: "It gives every citizen equal political weight regardless of wealth or status", b: "It makes counting easier", c: "It favours large families", d: "It reduces the number of candidates", ans: "A", why: "Equal value of votes is central to democratic equality." },
    { q: "A candidate winning with 12 out of 33 votes illustrates:", a: "the first-past-the-post system", b: "proportional representation", c: "the single transferable vote", d: "a secret ballot", ans: "A", why: "The highest vote-getter wins even without a majority." },
    { q: "Why did India use indirect elections for the Rajya Sabha?", a: "To represent states and give them a voice in Parliament", b: "To reduce the number of voters", c: "To avoid using ballot papers", d: "To let the President choose all members", ans: "A", why: "MLAs elect members, with seats based on state population." },
    { q: "Why is the Rajya Sabha never dissolved?", a: "It provides continuity as a permanent chamber", b: "Its members are appointed for life", c: "It has no elections", d: "The President cannot dissolve Parliament", ans: "A", why: "One-third retiring every two years keeps it ongoing." },
    { q: "Why are nominated members excluded from the presidential election?", a: "Only directly elected representatives should choose the President", b: "They are not citizens", c: "They cannot vote at all", d: "They belong to the ruling party", ans: "A", why: "This preserves democratic legitimacy." },
    { q: "Universal franchise can improve accountability because:", a: "elected representatives must answer to a broad electorate", b: "voters cannot remove them", c: "only rich voters matter", d: "parties choose the winners", ans: "A", why: "A wide electorate makes representatives answerable to all." },
    { q: "The ECI's accessibility measures aim to:", a: "ensure no eligible voter is left behind", b: "increase the number of parties", c: "reduce polling stations", d: "speed up counting only", ans: "A", why: "Home voting, postal ballots, braille cards and ramps widen participation." },
    { q: "Why is the Model Code's rule against announcing new schemes important?", a: "It prevents the government from using public resources to influence voters", b: "It reduces government spending", c: "It stops all welfare programmes", d: "It limits the ECI's powers", ans: "A", why: "The party in power must not gain an unfair advantage." },
    { q: "Secret ballots protect democracy mainly by:", a: "allowing voters to choose freely without pressure or retaliation", b: "making counting faster", c: "reducing invalid votes", d: "increasing turnout automatically", ans: "A", why: "Privacy is essential for a free choice." },
    { q: "VVPAT is important because it:", a: "gives a paper trail for verification and recounts", b: "replaces the EVM", c: "counts votes automatically", d: "registers voters", ans: "A", why: "It provides a backup if the electronic record is disputed." },
    { q: "NOTA does not change the result, yet it matters because it:", a: "sends a signal that voters want better candidates", b: "cancels the election", c: "forces a re-election", d: "removes the winning candidate", ans: "A", why: "It records dissatisfaction without altering the outcome." },
    { q: "Why does the chapter call money power a challenge?", a: "It can distort fair competition between candidates", b: "It makes counting slower", c: "It reduces the number of voters", d: "It is banned by the Constitution", ans: "A", why: "Along with criminal records and apathy, it threatens electoral health." },
    { q: "Voter apathy, especially in cities, is a concern because:", a: "lower participation weakens the representative character of government", b: "it makes elections cheaper", c: "it increases the ECI's powers", d: "it improves the quality of candidates", ans: "A", why: "The chapter calls an aware, vigilant voter the strongest safeguard." },
    { q: "State Election Commissions exist because:", a: "local body elections need separate state-level management", b: "the ECI is not constitutional", c: "local bodies have no elections", d: "the President conducts them", ans: "A", why: "They work in consultation with the ECI." },
    { q: "The scale of Indian elections is illustrated by the fact that India's electorate is:", a: "about fifteen times the population of the United Kingdom", b: "smaller than France's population", c: "the same as the USA's", d: "about one million people", ans: "A", why: "The chapter uses this comparison to show the organisational challenge." },
    { q: "Why is the President elected indirectly rather than by the people directly?", a: "The President represents the nation and is chosen by elected representatives", b: "The Constitution forbids public voting", c: "The office is ceremonial only", d: "The ECI cannot count such votes", ans: "A", why: "The electoral college reflects both central and state representation." },
    { q: "Which statement about reserved Lok Sabha seats is correct?", a: "84 seats are for SCs and 47 for STs", b: "412 seats are reserved for SCs", c: "All seats are reserved", d: "No seats are reserved", ans: "A", why: "The remaining 412 are general seats." },
    { q: "The main lesson of the Suryodaya School election caselet is that:", a: "fair procedure — rules, secrecy and neutral supervision — makes elections credible", b: "the most popular student always wins", c: "campaigning should be banned", d: "only teachers should decide", ans: "A", why: "The Election Officer, secret ballot and invalid-vote rule made it fair." },
    { q: "An aware voter is called the strongest safeguard of democracy because:", a: "informed choices hold representatives accountable", b: "voters can change the Constitution alone", c: "voting replaces Parliament", d: "the ECI depends on voters for funds", ans: "A", why: "The chapter stresses information, education and vigilance." },
  ]),
];
