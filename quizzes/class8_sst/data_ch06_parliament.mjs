// Class 8 Social Science — Exploring Society: India and Beyond, Part I, Chapter 6
// Theme D: Governance and Democracy | Discipline: Civics
// 3 quizzes (easy / medium / hard), 20 questions each, 20 minutes.

const chapter = "The Parliamentary System: Legislature and Executive";
const book = "Exploring Society Part I";
const discipline = "Civics";
const chapterNumber = 6;

const quiz = (level, blurb, questions) => ({
  book, discipline, chapter, chapterNumber, level,
  quizTitle: `Class 8 Social Science: The Parliamentary System: Legislature and Executive (${level[0].toUpperCase()}${level.slice(1)} Level)`,
  description: `NCERT Class 8 Exploring Society: India and Beyond, Part I, Chapter 6 — The Parliamentary System: Legislature and Executive (Civics, Theme D). ${blurb} (20 questions, 20 minutes)`,
  durationMinutes: 20,
  questions,
});

export default [
  quiz("easy", "Easy level: the two Houses and who does what", [
    { q: "The Parliament of India consists of the President and:", a: "the Lok Sabha and the Rajya Sabha", b: "the Supreme Court and the Cabinet", c: "the Governor and the Assembly", d: "the Council of Ministers only", ans: "A", why: "These three together make up Parliament." },
    { q: "A legislature with two houses is called:", a: "bicameral", b: "unicameral", c: "federal", d: "judicial", ans: "A", why: "'Bi' means two and 'cameral' means chamber." },
    { q: "The Lok Sabha is also called the:", a: "House of the People", b: "Council of States", c: "Permanent House", d: "Upper House", ans: "A", why: "Its members are directly elected by the people." },
    { q: "The Rajya Sabha is also called the:", a: "Council of States", b: "House of the People", c: "Lower House", d: "Vidhan Sabha", ans: "A", why: "It represents the states in Parliament." },
    { q: "The maximum number of Lok Sabha members envisaged by the Constitution is:", a: "550", b: "245", c: "543", d: "552", ans: "A", why: "The Constitution provides for a maximum of 550 members." },
    { q: "The presiding officer of the Lok Sabha is the:", a: "Speaker", b: "Vice President", c: "President", d: "Prime Minister", ans: "A", why: "Members elect the Speaker to conduct sessions." },
    { q: "The Rajya Sabha is presided over by the:", a: "Vice President of India", b: "Speaker", c: "President", d: "Chief Justice", ans: "A", why: "The Vice President is the chairperson of the Rajya Sabha." },
    { q: "The 18th Lok Sabha was constituted in:", a: "June 2024", b: "May 2019", c: "August 2009", d: "January 1952", ans: "A", why: "The first Lok Sabha was in 1952; the 18th began in June 2024." },
    { q: "The Union Executive consists of the President, the Vice President and:", a: "the Council of Ministers headed by the Prime Minister", b: "the Supreme Court", c: "the Speaker", d: "the Election Commission", ans: "A", why: "These are the executive organs at the centre." },
    { q: "The head of the government in India is the:", a: "Prime Minister", b: "President", c: "Speaker", d: "Chief Justice", ans: "A", why: "The Prime Minister is the de facto executive authority." },
    { q: "The President of India is the:", a: "Head of State", b: "Head of Government", c: "Speaker of the Lok Sabha", d: "Leader of the majority party", ans: "A", why: "The President is the nominal head of the executive." },
    { q: "A draft of a proposed law is called a:", a: "bill", b: "gazette", c: "clause", d: "policy", ans: "A", why: "A bill needs Parliament's approval before it becomes law." },
    { q: "A law brought into force is called an:", a: "act", b: "article", c: "amendment", d: "ordinance", ans: "A", why: "Once passed and assented to, a bill becomes an act." },
    { q: "The official government publication that announces legal documents is the:", a: "Gazette", b: "Hansard", c: "Manifesto", d: "Budget", ans: "A", why: "Gazette notification brings the law into effect." },
    { q: "Question Hour is the time when MPs:", a: "ask ministers about government policies", b: "vote on the budget", c: "elect the Speaker", d: "read the Constitution", ans: "A", why: "It usually comes in the first hour of a session." },
    { q: "The Council of Ministers is collectively responsible to the:", a: "Lok Sabha", b: "Rajya Sabha", c: "President", d: "Supreme Court", ans: "A", why: "This is a core feature of the parliamentary system." },
    { q: "The Governor of a state is:", a: "appointed by the President", b: "elected by the people", c: "chosen by the Chief Minister", d: "elected by MLAs", ans: "A", why: "The Governor is the constitutional head of the state." },
    { q: "At the state level, the de facto executive head is the:", a: "Chief Minister", b: "Governor", c: "Speaker", d: "Chief Justice", ans: "A", why: "The Governor is nominal head; the Chief Minister runs the government." },
    { q: "Subjects on which both the Union and states can legislate are in the:", a: "Concurrent List", b: "Union List", c: "State List", d: "Residual List", ans: "A", why: "Education and environmental policy are examples." },
    { q: "The Judiciary is responsible for:", a: "interpreting and applying the laws", b: "making laws", c: "conducting elections", d: "collecting taxes", ans: "A", why: "It also safeguards fundamental rights and the Constitution." },
  ]),

  quiz("medium", "Medium level: lawmaking and accountability", [
    { q: "Why did the Constitution makers choose a bicameral Parliament?", a: "A single directly elected House was felt inadequate and a Council of States was needed", b: "To make lawmaking slower", c: "To copy every British institution", d: "To reduce the number of MPs", ans: "A", why: "Federalism required a chamber representing the states." },
    { q: "Federalism means:", a: "power is distributed between the centre, states and local governments", b: "all power is with the centre", c: "states have no powers", d: "courts make all decisions", ans: "A", why: "It balances national unity with local interests." },
    { q: "Rajya Sabha seats are allotted to states on the basis of:", a: "population", b: "area", c: "literacy", d: "equal numbers for all", ans: "A", why: "More populous states have more Rajya Sabha seats." },
    { q: "A Money Bill can be introduced only in the:", a: "Lok Sabha", b: "Rajya Sabha", c: "either House", d: "state assembly", ans: "A", why: "It also requires the President's prior recommendation." },
    { q: "The first step in the lawmaking process is:", a: "introduction of the bill in either House", b: "presidential assent", c: "gazette notification", d: "clause-by-clause voting", ans: "A", why: "Money Bills are the exception, being introduced only in the Lok Sabha." },
    { q: "A Standing Committee is:", a: "a permanent body of MPs that scrutinises government activity", b: "a temporary election committee", c: "a group of judges", d: "a cabinet subcommittee", ans: "A", why: "Its members may change but the committee structure remains." },
    { q: "The last steps before a bill becomes law are:", a: "presidential assent and gazette notification", b: "committee referral and reading", c: "introduction and debate", d: "election and swearing-in", ans: "A", why: "The act takes effect after gazette notification." },
    { q: "The RTE Act was passed in:", a: "2009", b: "2002", c: "2005", d: "2010", ans: "A", why: "It became an act in August 2009." },
    { q: "The 86th Constitutional Amendment Act, 2002 added which Article?", a: "Article 21A", b: "Article 326", c: "Article 14", d: "Article 44", ans: "A", why: "Article 21A makes free and compulsory education a fundamental right for ages 6-14." },
    { q: "The RTE Act applies to children between the ages of:", a: "6 and 14 years", b: "3 and 6 years", c: "6 and 18 years", d: "14 and 18 years", ans: "A", why: "The age group is one of the bill's key clauses." },
    { q: "The main debate over the RTE bill concerned:", a: "funding new schools, infrastructure and teachers", b: "the age of voting", c: "the name of the act", d: "the number of ministers", ans: "A", why: "MPs weighed the cost against the need for education." },
    { q: "Executive accountability means the Executive must:", a: "justify its actions and decisions to Parliament", b: "obey the President only", c: "avoid answering questions", d: "control the courts", ans: "A", why: "Question Hour and committees enforce this." },
    { q: "Financial accountability of the government is exercised through:", a: "parliamentary approval and monitoring of the budget", b: "the Election Commission", c: "the Governor", d: "civil servants", ans: "A", why: "Parliament sanctions all government expenditure." },
    { q: "Civil servants are responsible for:", a: "implementing laws and policies under ministers", b: "making laws", c: "electing the Prime Minister", d: "judging disputes", ans: "A", why: "They keep departments running smoothly." },
    { q: "The Prime Minister's functions include:", a: "leading the Council of Ministers and shaping national policy", b: "presiding over the Rajya Sabha", c: "interpreting the Constitution", d: "conducting elections", ans: "A", why: "The PM also coordinates ministries and advises the President." },
    { q: "Lal Bahadur Shastri resigned in 1956 as Railway Minister because:", a: "he accepted moral responsibility for a train accident", b: "he lost an election", c: "he was dismissed", d: "he became President", ans: "A", why: "He insisted on resigning although he was not blamed." },
    { q: "The Judiciary acts as the custodian of the Constitution by:", a: "checking that laws and actions do not violate it", b: "passing bills", c: "running the government", d: "conducting elections", ans: "A", why: "It interprets laws and safeguards fundamental rights." },
    { q: "If the Union legislates on a Concurrent List subject, the state:", a: "is bound to follow the Union law", b: "may ignore it", c: "must leave the Union", d: "can veto it", ans: "A", why: "This keeps federalism workable on shared subjects." },
    { q: "A state legislature can be:", a: "unicameral or bicameral", b: "only bicameral", c: "only unicameral", d: "appointed by the President", ans: "A", why: "Some states have a Vidhan Parishad as well as a Vidhan Sabha." },
    { q: "The term of office of the President and of a Governor is:", a: "five years", b: "six years", c: "four years", d: "two years", ans: "A", why: "Both have five-year terms, though they may leave earlier." },
  ]),

  quiz("hard", "Hard level: separation of powers and its tensions", [
    { q: "Parliament is called the supreme legislative body because it:", a: "makes laws for the whole country and oversees the government", b: "appoints judges", c: "conducts elections", d: "controls the army directly", ans: "A", why: "It also controls and guides the government's work." },
    { q: "The government is said to function 'with the people's consent' because:", a: "the majority in the Lok Sabha comes from directly elected representatives", b: "the President appoints everyone", c: "the Rajya Sabha is permanent", d: "the judiciary approves laws", ans: "A", why: "Elected representatives form and sustain the government." },
    { q: "Why is the parliamentary system described as having both fusion and separation of powers?", a: "The Executive comes from the Legislature but each organ checks the others", b: "The judiciary makes laws", c: "There is no overlap at all", d: "The President controls Parliament", ans: "A", why: "Ministers are MPs, yet courts and Parliament check one another." },
    { q: "Why is the Rajya Sabha designed to be different from the Lok Sabha?", a: "To represent states and bring a federal perspective", b: "To be elected directly by voters", c: "To be dissolved every five years", d: "To avoid all debate", ans: "A", why: "Its composition and indirect election serve federalism." },
    { q: "The Vice President as chairperson of the Rajya Sabha:", a: "presides over its sessions and maintains order", b: "votes only in a tie", c: "selects all members", d: "dissolves the House", ans: "A", why: "The presiding officer ensures orderly debate in each House." },
    { q: "Why was the Sengol placed near the Speaker's chair?", a: "As a symbol that power must be guided by dharma and justice", b: "To mark the budget session", c: "To honour the British Crown", d: "To show the Speaker's party", ans: "A", why: "Its top has Nandi, symbolising justice." },
    { q: "The decision to provide translation in many languages reflects:", a: "the need to make parliamentary debate accessible to all", b: "a reduction in the number of MPs", c: "the end of English use", d: "a rule against regional languages", ans: "A", why: "Twelve languages were originally covered, with six more added." },
    { q: "A bill being sent to a Standing Committee means that:", a: "MPs scrutinise its details and may suggest changes", b: "it has become law", c: "the President has rejected it", d: "it is withdrawn", ans: "A", why: "Committees examine bills clause by clause, though not every bill goes to one." },
    { q: "Why does Parliament approve the budget?", a: "The government spends public money, so elected representatives must sanction it", b: "The judiciary cannot read budgets", c: "The President writes the budget", d: "It is a formal ritual only", ans: "A", why: "Financial accountability is a core legislative function." },
    { q: "Why does Part V of the Constitution begin with the Executive rather than Parliament?", a: "The Executive is the branch that actually runs the government", b: "Parliament has no powers", c: "The judiciary comes first", d: "It was a printing error", ans: "A", why: "The chapter order follows the structure of governance." },
    { q: "The President's discretionary powers matter mainly when:", a: "no party has a clear majority after an election", b: "the budget is presented", c: "a bill is debated", d: "Question Hour begins", ans: "A", why: "Political crises require independent judgement." },
    { q: "The Prime Minister is appointed by the President, but must be:", a: "the leader of the majority party or coalition in the Lok Sabha", b: "a member of the Rajya Sabha", c: "a former judge", d: "chosen by the Speaker", ans: "A", why: "The government needs majority support in the Lok Sabha." },
    { q: "The RTE example shows that a law can take years because:", a: "it must move through amendment, drafting, committee review and debate", b: "Parliament meets only once a year", c: "the President can delay indefinitely", d: "courts write all bills", ans: "A", why: "The idea began long before the 2009 Act." },
    { q: "Most bills in Parliament are introduced by:", a: "the Executive", b: "the Judiciary", c: "the Speaker", d: "private citizens", ans: "A", why: "The government initiates most legislation." },
    { q: "How does the Legislature check the Executive?", a: "Through questions, debates, committees and budget approval", b: "By appointing judges", c: "By conducting elections", d: "By commanding the army", ans: "A", why: "These tools enforce accountability." },
    { q: "How does the Judiciary check the Executive?", a: "By reviewing whether its actions violate the Constitution", b: "By drafting bills", c: "By approving the budget", d: "By choosing ministers", ans: "A", why: "Courts can strike down unconstitutional action." },
    { q: "The chapter's warning about one organ having all power is that it would:", a: "threaten people's rights and democratic balance", b: "speed up lawmaking", c: "reduce the number of courts", d: "make federalism stronger", ans: "A", why: "Checks and balances prevent concentration of power." },
    { q: "Education being on the Concurrent List explains why:", a: "the RTE Act applies across India though states also legislate on education", b: "only states can make education laws", c: "the Union cannot legislate on education", d: "education is not a government subject", ans: "A", why: "Both levels can legislate, with Union law prevailing." },
    { q: "The Governor differs from the President in that the Governor is:", a: "appointed by the President, not elected by an electoral college", b: "elected by the people", c: "chosen by the Chief Minister", d: "selected by the Supreme Court", ans: "A", why: "Both are constitutional heads with five-year terms." },
    { q: "Which statement best captures the chapter's view of Parliament?", a: "It is where lawmaking, representation and accountability meet", b: "It only approves the budget", c: "It is inferior to the Executive", d: "It has no role in federalism", ans: "A", why: "The chapter presents Parliament as the supreme legislative body guiding government." },
  ]),
];
