// Class 8 Social Science — Exploring Society: India and Beyond, Part II, Chapter 12
// Theme D: Governance and Democracy | Discipline: Civics
// 3 quizzes (easy / medium / hard), 20 questions each, 20 minutes.

const chapter = "Citizenship: Rights and Duties";
const book = "Exploring Society Part II";
const discipline = "Civics";
const chapterNumber = 12;

const quiz = (level, blurb, questions) => ({
  book, discipline, chapter, chapterNumber, level,
  quizTitle: `Class 8 Social Science: Citizenship: Rights and Duties (${level[0].toUpperCase()}${level.slice(1)} Level)`,
  description: `NCERT Class 8 Exploring Society: India and Beyond, Part II, Chapter 12 — Citizenship: Rights and Duties (Civics, Theme D). ${blurb} (20 questions, 20 minutes)`,
  durationMinutes: 20,
  questions,
});

export default [
  quiz("easy", "Easy level: rights, duties and who is a citizen", [
    { q: "A citizen is someone who:", a: "legally belongs to a country and can take part in its decisions", b: "lives in a place for a short time", c: "owns property in a country", d: "works for the government", ans: "A", why: "Citizenship is a formal, legal membership of a country." },
    { q: "A resident differs from a citizen because a resident:", a: "may live in a country without being its citizen", b: "always has voting rights", c: "must hold a passport", d: "cannot work", ans: "A", why: "Living in a place does not make a person a citizen." },
    { q: "Fundamental Rights in India are listed in the:", a: "Constitution", b: "Parliament's rules", c: "census", d: "Election Commission orders", ans: "A", why: "They can be enforced in court if violated." },
    { q: "How many broad categories of Fundamental Rights does the chapter list?", a: "Six", b: "Three", c: "Eight", d: "Ten", ans: "A", why: "Equality, freedom, exploitation, religion, culture and remedies." },
    { q: "The right to equality is covered by Articles:", a: "14 to 18", b: "19 to 22", c: "23 and 24", d: "25 to 28", ans: "A", why: "It includes equality before law and abolition of untouchability." },
    { q: "Article 17 of the Constitution abolishes:", a: "untouchability", b: "titles", c: "child labour", d: "the death penalty", ans: "A", why: "It is part of the right to equality." },
    { q: "The right to freedom of speech is under Article:", a: "19", b: "21", c: "32", d: "51A", ans: "A", why: "Freedoms come with reasonable restrictions." },
    { q: "The right to life and personal liberty is guaranteed by Article:", a: "21", b: "14", c: "19", d: "29", ans: "A", why: "It includes the right to live with dignity." },
    { q: "Free and compulsory education for children aged 6 to 14 is under Article:", a: "21A", b: "21", c: "23", d: "30", ans: "A", why: "It was added by the 86th Amendment." },
    { q: "The right against exploitation is covered by Articles:", a: "23 and 24", b: "14 and 15", c: "25 to 28", d: "29 and 30", ans: "A", why: "They ban trafficking, forced labour and child labour." },
    { q: "The right to freedom of religion is covered by Articles:", a: "25 to 28", b: "14 to 18", c: "19 to 22", d: "23 and 24", ans: "A", why: "People may choose, practise and share their religion." },
    { q: "The right to constitutional remedies is Article:", a: "32", b: "21", c: "19", d: "51A", ans: "A", why: "Citizens can approach the Supreme Court if rights are violated." },
    { q: "Children below the age of 14 are generally not allowed to be:", a: "employed", b: "educated", c: "vaccinated", d: "registered", ans: "A", why: "They may help in non-hazardous family work after school or in vacations." },
    { q: "The national child helpline number is:", a: "1098", b: "100", c: "112", d: "181", ans: "A", why: "It is available across the country." },
    { q: "Fundamental Duties were added to the Constitution in:", a: "1976", b: "1950", c: "2002", d: "1991", ans: "A", why: "They were inserted by an amendment." },
    { q: "Fundamental Duties are listed in Article:", a: "51A", b: "32", c: "21A", d: "14", ans: "A", why: "They appear in Part IV-A of the Constitution." },
    { q: "How many Fundamental Duties were listed at first?", a: "Ten", b: "Eleven", c: "Six", d: "Twelve", ans: "A", why: "The eleventh was added in 2002." },
    { q: "The eleventh Fundamental Duty concerns:", a: "parents ensuring education for children aged 6 to 14", b: "paying taxes", c: "defending the nation", d: "protecting public property", ans: "A", why: "It was added by the 86th Amendment." },
    { q: "Discrimination means:", a: "unfair treatment because of someone's identity", b: "treating everyone equally", c: "paying taxes", d: "voting in elections", ans: "A", why: "It is both unethical and legally prohibited." },
    { q: "Inclusion means:", a: "ensuring no one is left out", b: "keeping a group separate", c: "following only majority customs", d: "ignoring differences", ans: "A", why: "It is an affirmative way to ensure non-discrimination." },
  ]),

  quiz("medium", "Medium level: rights in practice and the idea of duty", [
    { q: "The Citizenship Act of 1955 and the Amendment Act of 2019 deal with:", a: "gaining or losing citizenship", b: "fundamental duties", c: "election rules", d: "child labour", ans: "A", why: "They set the legal rules for citizenship." },
    { q: "Rights are described as 'justified claims' because:", a: "they support the dignity and wellbeing of all", b: "they are things we want", c: "they are granted by courts only", d: "they are unlimited", ans: "A", why: "Actions that harm others cannot be called rights." },
    { q: "Reasonable restrictions on freedom exist so that:", a: "freedom is not misused to harm others or the nation", b: "the government can silence critics", c: "only some people can speak", d: "courts can make laws", ans: "A", why: "Rights come with responsibility." },
    { q: "Equity differs from equality because equity:", a: "gives people the support they need to be fair", b: "gives everyone exactly the same", c: "ignores historical inequality", d: "applies only in schools", ans: "A", why: "It addresses existing inequalities." },
    { q: "Beti Bachao Beti Padhao is a campaign to:", a: "support girls' education and awareness", b: "increase child labour", c: "build highways", d: "promote tourism", ans: "A", why: "It is an example of equity in practice." },
    { q: "The right to life includes the right to:", a: "livelihood, education, health and a clean environment", b: "property only", c: "free travel abroad", d: "government jobs", ans: "A", why: "It is about living with dignity, not mere survival." },
    { q: "The right to life requires special support for children with disabilities so that they can:", a: "learn, play and participate on an equal basis", b: "stay at home", c: "avoid school", d: "work instead", ans: "A", why: "Dignity, education, healthcare and safety are all included." },
    { q: "New Zealand's Whanganui River is legally treated as:", a: "a living being", b: "government property", c: "a private company", d: "a national park only", ans: "A", why: "It is an example of giving nature legal rights." },
    { q: "In 2017 the Uttarakhand High Court declared the Ganga and Yamuna as:", a: "legal entities with the rights of a living person", b: "national highways", c: "private property", d: "international rivers", ans: "A", why: "The Supreme Court later overturned the decision." },
    { q: "Exploitation includes all of these EXCEPT:", a: "paying fair wages", b: "bonded labour", c: "human trafficking", d: "child labour", ans: "A", why: "Exploitation means taking unfair advantage of others." },
    { q: "Government-aided schools are not allowed to:", a: "promote any particular religion", b: "teach science", c: "hold assemblies", d: "charge fees", ans: "A", why: "This keeps all faiths equal before the state." },
    { q: "Cultural and educational rights allow minorities to:", a: "set up and manage their own schools", b: "avoid all education laws", c: "deny admission to others", d: "skip examinations", ans: "A", why: "They protect language, script and culture." },
    { q: "Dr. Ambedkar called the right to constitutional remedies:", a: "the very soul of the Constitution", b: "a temporary provision", c: "a duty of citizens", d: "a state subject", ans: "A", why: "Without it, rights would remain on paper." },
    { q: "Rights and duties are called two sides of the same coin because:", a: "every right has a matching duty", b: "duties replace rights", c: "rights are optional", d: "duties are enforced by courts only", ans: "A", why: "Rights allow dignity; duties guide their responsible use." },
    { q: "Duties differ from rights in that duties are:", a: "moral and social responsibilities", b: "enforceable in court like rights", c: "granted only to adults", d: "listed in Article 32", ans: "A", why: "Not fulfilling a duty may not always lead to legal action." },
    { q: "The ancient concept of 'rina' refers to:", a: "debts owed to deities, ancestors, gurus, humans and Nature", b: "a type of tax", c: "a court fee", d: "a royal title", ans: "A", why: "It creates deep connections with family, society and nature." },
    { q: "In ancient texts, 'adhikara' meant:", a: "capacity, competence or authority", b: "universal voting rights", c: "a legal penalty", d: "a form of protest", ans: "A", why: "Rights depended on one's capacity, unlike today's universal rights." },
    { q: "Savitribai Phule is remembered for:", a: "opening a school for girls despite abuse", b: "founding the Congress", c: "leading the Salt March", d: "writing the Constitution", ans: "A", why: "She and Jyotiba Phule worked for education for all." },
    { q: "Anandibai Joshi went abroad to study:", a: "medicine", b: "law", c: "engineering", d: "architecture", ans: "A", why: "She studied at the Woman's Medical College of Pennsylvania." },
    { q: "The Green Park Colony clean-up shows that duties include:", a: "caring for the neighbourhood and environment", b: "only obeying laws", c: "paying taxes only", d: "attending school only", ans: "A", why: "Duties extend to family, community, country and nature." },
  ]),

  quiz("hard", "Hard level: rights, equality and active citizenship", [
    { q: "Why is citizenship described as both a legal identity and a social responsibility?", a: "It formally links people to a country and also creates belonging through shared duties", b: "It is only a passport", c: "It applies only to voters", d: "It can be bought", ans: "A", why: "Rights and duties together define active citizenship." },
    { q: "Why can a right not be something that harms others?", a: "Rights exist to protect dignity and wellbeing for all", b: "Rights are unlimited by definition", c: "Only courts define harm", d: "Harming others is a duty", ans: "A", why: "True rights support everyone's dignity." },
    { q: "Why is equality before law not always enough on its own?", a: "Historical inequality means some need extra support, which is equity", b: "Laws cannot be applied equally", c: "Equality creates discrimination", d: "Courts ignore equality", ans: "A", why: "Equity addresses different starting points." },
    { q: "Why did the Supreme Court call the Uttarakhand order on rivers 'legally unsustainable'?", a: "Giving rivers personhood raised complex legal questions about guardianship and liability", b: "Rivers cannot be polluted", c: "The High Court had no power", d: "Rivers are private property", ans: "A", why: "The idea of nature's rights remains debated." },
    { q: "Why does the chapter connect child labour with the right to education?", a: "Work deprives children of schooling, play and a healthy childhood", b: "Work is always illegal", c: "Education is optional", d: "Children prefer factories", ans: "A", why: "Both rights protect a child's growth." },
    { q: "The Childline 1098 case of 2015 shows that:", a: "a citizen's call can lead to rescue and legal action", b: "helplines are only for adults", c: "child labour is legal", d: "factories self-regulate", ans: "A", why: "Twenty children were rescued and the culprits arrested." },
    { q: "Why are minority educational rights sometimes seen as conflicting with secularism?", a: "They give particular communities special protections", b: "They ban religion in schools", c: "They apply to all schools", d: "They end equality", ans: "A", why: "The Constitution balances minority protection with non-discrimination." },
    { q: "Why are Fundamental Duties not directly enforceable in court?", a: "They are moral and social responsibilities rather than legal claims", b: "They were repealed", c: "They apply only to officials", d: "They are part of Fundamental Rights", ans: "A", why: "Rights are legally enforceable; duties guide behaviour." },
    { q: "The duty to develop a scientific temper means:", a: "questioning and testing ideas rather than accepting them blindly", b: "rejecting all tradition", c: "memorising notes", d: "avoiding technology", ans: "A", why: "The example is students teaching practical water purification." },
    { q: "Which duty matches the right to freedom of expression?", a: "Listening to and respecting others' views without causing harm", b: "Speaking only when permitted", c: "Avoiding all disagreement", d: "Publishing without responsibility", ans: "A", why: "Every right has a matching duty." },
    { q: "Which duty matches the right to a clean environment?", a: "Protecting and improving the environment and showing compassion to animals", b: "Paying taxes", c: "Defending the nation", d: "Preserving heritage", ans: "A", why: "Duties and rights support one another." },
    { q: "Why is discrimination a failure of citizenship?", a: "It breaches the Constitution's core values of respect and unity", b: "It is only bad manners", c: "It is allowed in private", d: "It affects only the victim", ans: "A", why: "It harms both the person and society." },
    { q: "Savitribai Phule's experience shows that discrimination can be:", a: "both caste-based and gender-based", b: "only about money", c: "only about language", d: "unrelated to education", ans: "A", why: "She faced abuse for being a woman from the Mali community." },
    { q: "Anandibai Joshi's story illustrates:", a: "resisting social barriers to education and service", b: "the benefits of child marriage", c: "the value of ignoring medicine", d: "how laws alone change society", ans: "A", why: "She faced widespread opposition to study medicine abroad." },
    { q: "What does the chapter mean by 'active participation'?", a: "Fulfilling duties, helping others and questioning unfair practices", b: "Holding a government job", c: "Paying taxes only", d: "Voting once every five years", ans: "A", why: "Citizenship shapes the future of society." },
    { q: "The preamble's promise of justice relates to the judiciary because:", a: "courts ensure fair adjudication of disputes under the law", b: "courts make the budget", c: "judges are elected", d: "courts run elections", ans: "A", why: "Justice ensures equality and dignity in society." },
    { q: "Why is the right to constitutional remedies called the 'heart' of the Constitution?", a: "It makes all other rights enforceable", b: "It creates new rights", c: "It replaces Parliament", d: "It applies only to citizens abroad", ans: "A", why: "Without remedies, rights would be mere promises." },
    { q: "Which statement best explains 'inclusion'?", a: "Actively bringing excluded groups into shared spaces and decisions", b: "Treating everyone identically in every situation", c: "Ignoring differences completely", d: "Letting each group stay separate", ans: "A", why: "Inclusion is an affirmative route to non-discrimination." },
    { q: "The school play example with Sanya shows that discrimination can be based on:", a: "physical appearance", b: "marks in exams", c: "language only", d: "religion only", ans: "A", why: "Judging someone by looks is a form of discrimination." },
    { q: "The chapter's overall argument is that rights and duties:", a: "protect dignity and make society fair and peaceful together", b: "are in permanent conflict", c: "apply only to adults", d: "can be ignored if inconvenient", ans: "A", why: "Fulfilling duties helps protect everyone's rights." },
  ]),
];
