// Class 8 Mathematics — Ganita Prakash Part I, Chapter 7: Proportional Reasoning-1
// 3 quizzes (easy / medium / hard), 20 questions each, 20 minutes.

const chapter = "Proportional Reasoning-1";
const book = "Ganita Prakash Part I";
const chapterNumber = 7;

const quiz = (level, blurb, questions) => ({
  book, chapter, chapterNumber, level,
  quizTitle: `Class 8 Maths: Proportional Reasoning-1 (${level[0].toUpperCase()}${level.slice(1)} Level)`,
  description: `NCERT Class 8 Ganita Prakash, Part I, Chapter 7 — Proportional Reasoning-1. ${blurb} (20 questions, 20 minutes)`,
  durationMinutes: 20,
  questions,
});

export default [
  quiz("easy", "Easy level: ratios and simplest form", [
    { q: "The simplest form of 60 : 40 is:", a: "3 : 2", b: "6 : 4", c: "2 : 3", d: "30 : 20", ans: "A", why: "Dividing both terms by their HCF 20 gives 3 : 2." },
    { q: "Ratios are reduced to simplest form by dividing both terms by their:", a: "HCF", b: "LCM", c: "sum", d: "difference", ans: "A", why: "The highest common factor removes the common factor completely." },
    { q: "The simplest form of 40 : 20 is:", a: "2 : 1", b: "4 : 2", c: "1 : 2", d: "20 : 10", ans: "A", why: "Dividing both terms by 20 gives 2 : 1." },
    { q: "The simplest form of 6 : 10 is:", a: "3 : 5", b: "2 : 5", c: "6 : 5", d: "1 : 2", ans: "A", why: "Dividing by the HCF 2 gives 3 : 5." },
    { q: "The symbol '::' between two ratios means they are:", a: "proportional", b: "equal in value only", c: "added", d: "subtracted", ans: "A", why: "a : b :: c : d means the two ratios are in proportion." },
    { q: "The simplest form of 15 : 25 is:", a: "3 : 5", b: "5 : 3", c: "1 : 5", d: "15 : 5", ans: "A", why: "The HCF is 5, so the ratio becomes 3 : 5." },
    { q: "1 km equals:", a: "1000 m", b: "100 m", c: "10000 m", d: "10 m", ans: "A", why: "Kilo means thousand, so 1 km = 1000 m." },
    { q: "1 hour equals:", a: "60 minutes", b: "100 minutes", c: "30 minutes", d: "360 minutes", ans: "A", why: "An hour has 60 minutes." },
    { q: "The ratio 5 : 170 in simplest form is:", a: "1 : 34", b: "1 : 35", c: "5 : 17", d: "34 : 1", ans: "A", why: "Dividing both terms by 5 gives 1 : 34." },
    { q: "2 : 3 is equivalent to:", a: "4 : 6", b: "4 : 9", c: "3 : 2", d: "6 : 4", ans: "A", why: "Multiplying both terms by 2 gives 4 : 6." },
    { q: "If the ratio 60 : 40 is multiplied by 1.5, we get:", a: "90 : 60", b: "60 : 60", c: "30 : 20", d: "120 : 80", ans: "A", why: "60 × 1.5 = 90 and 40 × 1.5 = 60." },
    { q: "The simplest form of 45 : 60 is:", a: "3 : 4", b: "4 : 3", c: "9 : 12", d: "5 : 6", ans: "A", why: "The HCF is 15, giving 3 : 4." },
    { q: "The simplest form of 7 : 14 is:", a: "1 : 2", b: "2 : 1", c: "7 : 2", d: "1 : 7", ans: "A", why: "Dividing both terms by 7 gives 1 : 2." },
    { q: "If two quantities are in the ratio 3 : 2 and the first is 60, the second is:", a: "40", b: "30", c: "90", d: "20", ans: "A", why: "3 parts = 60, so 1 part = 20 and 2 parts = 40." },
    { q: "1 minute equals:", a: "60 seconds", b: "100 seconds", c: "30 seconds", d: "3600 seconds", ans: "A", why: "A minute has 60 seconds." },
    { q: "The simplest form of 100 : 25 is:", a: "4 : 1", b: "1 : 4", c: "25 : 100", d: "5 : 1", ans: "A", why: "Dividing both terms by 25 gives 4 : 1." },
    { q: "1 kg equals:", a: "1000 g", b: "100 g", c: "10000 g", d: "10 g", ans: "A", why: "Kilo means thousand, so 1 kg = 1000 g." },
    { q: "In the ratio a : b, the numbers a and b are called the:", a: "terms of the ratio", b: "factors of the ratio", c: "multiples of the ratio", d: "differences", ans: "A", why: "The two numbers forming a ratio are its terms." },
    { q: "A ratio of 60 : 40 says that for every 3 units of the first quantity there are:", a: "2 units of the second", b: "3 units of the second", c: "4 units of the second", d: "6 units of the second", ans: "A", why: "60 : 40 simplifies to 3 : 2." },
    { q: "The simplest form of 8 : 12 : 20 is:", a: "2 : 3 : 5", b: "4 : 6 : 10", c: "2 : 3 : 4", d: "1 : 2 : 3", ans: "A", why: "Dividing all three terms by 4 gives 2 : 3 : 5." },
  ]),

  quiz("medium", "Medium level: proportion problems and unit conversion", [
    { q: "6 glasses of lemonade need 10 spoons of sugar. For 24 glasses the sugar needed is:", a: "40 spoons", b: "30 spoons", c: "24 spoons", d: "60 spoons", ans: "A", why: "The ratio 6 : 10 scales by 4 to give 24 : 40." },
    { q: "Are 3 : 4 and 72 : 96 proportional?", a: "Yes", b: "No", c: "Only after adding", d: "Cannot be decided", ans: "A", why: "72 : 96 simplifies to 3 : 4." },
    { q: "Are 2 : 5 and 8 : 20 proportional?", a: "Yes", b: "No", c: "Only approximately", d: "Cannot be decided", ans: "A", why: "8 : 20 simplifies to 2 : 5." },
    { q: "Are 2 : 3 and 10 : 15 proportional?", a: "Yes", b: "No", c: "Only if both are even", d: "Cannot be decided", ans: "A", why: "Multiplying both terms by 5 gives 10 : 15." },
    { q: "₹240 is shared in the ratio 2 : 3. The shares are:", a: "₹96 and ₹144", b: "₹100 and ₹140", c: "₹80 and ₹160", d: "₹120 and ₹120", ans: "A", why: "5 parts = 240, so 1 part = 48; the shares are 96 and 144." },
    { q: "₹450 is shared in the ratio 4 : 5. The shares are:", a: "₹200 and ₹250", b: "₹180 and ₹270", c: "₹225 and ₹225", d: "₹150 and ₹300", ans: "A", why: "9 parts = 450, so 1 part = 50; the shares are 200 and 250." },
    { q: "A school has 5 teachers and 170 students. The teacher : student ratio is:", a: "1 : 34", b: "1 : 35", c: "5 : 17", d: "34 : 1", ans: "A", why: "Dividing both terms by 5 gives 1 : 34." },
    { q: "On a map, 1 cm represents 5 km. A distance of 4 cm represents:", a: "20 km", b: "9 km", c: "45 km", d: "1.25 km", ans: "A", why: "Each centimetre stands for 5 km, so 4 cm stands for 20 km." },
    { q: "The ratio of 3 m to 60 cm is:", a: "5 : 1", b: "1 : 5", c: "3 : 60", d: "1 : 20", ans: "A", why: "3 m = 300 cm, and 300 : 60 = 5 : 1." },
    { q: "The ratio of 500 g to 2 kg is:", a: "1 : 4", b: "4 : 1", c: "1 : 2", d: "5 : 2", ans: "A", why: "2 kg = 2000 g, and 500 : 2000 = 1 : 4." },
    { q: "The ratio of 45 minutes to 1 hour is:", a: "3 : 4", b: "4 : 3", c: "45 : 1", d: "3 : 5", ans: "A", why: "1 hour = 60 minutes, and 45 : 60 = 3 : 4." },
    { q: "2.5 km in metres is:", a: "2500 m", b: "250 m", c: "25000 m", d: "25 m", ans: "A", why: "Multiply by 1000 to convert kilometres to metres." },
    { q: "If 5 pens cost ₹75, then 8 pens cost:", a: "₹120", b: "₹100", c: "₹135", d: "₹115", ans: "A", why: "One pen costs ₹15, so 8 pens cost ₹120." },
    { q: "The ratio 12 : 18 : 24 in simplest form is:", a: "2 : 3 : 4", b: "3 : 4 : 5", c: "1 : 2 : 3", d: "6 : 9 : 12", ans: "A", why: "Dividing all terms by 6 gives 2 : 3 : 4." },
    { q: "A car travelling at 60 km/h covers, in 2.5 hours:", a: "150 km", b: "120 km", c: "180 km", d: "125 km", ans: "A", why: "Distance = 60 × 2.5 = 150 km." },
    { q: "If 15 : 20 :: x : 40, then x equals:", a: "30", b: "25", c: "35", d: "36", ans: "A", why: "The second ratio is 15 : 20 scaled by 2, giving x = 30." },
    { q: "The ratio of 250 ml to 1 litre is:", a: "1 : 4", b: "4 : 1", c: "1 : 2", d: "5 : 2", ans: "A", why: "1 litre = 1000 ml, and 250 : 1000 = 1 : 4." },
    { q: "The ratio ₹1.20 : ₹3.60 is:", a: "1 : 3", b: "3 : 1", c: "1 : 2", d: "2 : 3", ans: "A", why: "Dividing both by ₹1.20 gives 1 : 3." },
    { q: "₹320 is shared in the ratio 7 : 9. The shares are:", a: "₹140 and ₹180", b: "₹150 and ₹170", c: "₹120 and ₹200", d: "₹160 and ₹160", ans: "A", why: "16 parts = 320, so 1 part = 20; the shares are 140 and 180." },
    { q: "The ratio 0.5 : 0.25 in simplest form is:", a: "2 : 1", b: "1 : 2", c: "5 : 25", d: "1 : 5", ans: "A", why: "Multiplying both terms by 4 gives 2 : 1." },
  ]),

  quiz("hard", "Hard level: multi-term ratios and real-life proportion", [
    { q: "₹720 is divided in the ratio 5 : 7. The larger share is:", a: "₹420", b: "₹400", c: "₹360", d: "₹450", ans: "A", why: "12 parts = 720, so 1 part = 60 and 7 parts = 420." },
    { q: "₹1000 is shared in the ratio 2 : 3 : 5. The shares are:", a: "₹200, ₹300, ₹500", b: "₹100, ₹300, ₹600", c: "₹250, ₹350, ₹400", d: "₹200, ₹400, ₹400", ans: "A", why: "10 parts = 1000, so 1 part = 100." },
    { q: "If a : b = 3 : 4 and b : c = 8 : 9, then a : c equals:", a: "2 : 3", b: "3 : 9", c: "4 : 9", d: "8 : 9", ans: "A", why: "Making b = 8 gives a : b : c = 6 : 8 : 9, so a : c = 6 : 9 = 2 : 3." },
    { q: "5 machines produce 300 items in 4 hours. At the same rate, 7 machines produce in 4 hours:", a: "420 items", b: "350 items", c: "400 items", d: "480 items", ans: "A", why: "One machine makes 60 items, so 7 machines make 420." },
    { q: "On a map of scale 1 : 50,000, a length of 3.5 cm represents:", a: "1.75 km", b: "17.5 km", c: "175 km", d: "0.175 km", ans: "A", why: "3.5 × 50,000 = 175,000 cm = 1.75 km." },
    { q: "A mixture has milk and water in the ratio 5 : 2. In 42 litres of the mixture, the milk is:", a: "30 L", b: "28 L", c: "35 L", d: "24 L", ans: "A", why: "7 parts = 42 L, so 1 part = 6 L and milk = 30 L." },
    { q: "If 12 books cost ₹960, then 7 books cost:", a: "₹560", b: "₹540", c: "₹580", d: "₹600", ans: "A", why: "One book costs ₹80, so 7 books cost ₹560." },
    { q: "Two numbers are in the ratio 5 : 8 and their difference is 27. The numbers are:", a: "45 and 72", b: "40 and 67", c: "50 and 77", d: "35 and 62", ans: "A", why: "3 parts = 27, so 1 part = 9; the numbers are 45 and 72." },
    { q: "A sum is divided in the ratio 3 : 4 : 5 and the largest share is ₹250. The total sum is:", a: "₹600", b: "₹750", c: "₹500", d: "₹800", ans: "A", why: "5 parts = 250, so 1 part = 50 and 12 parts = 600." },
    { q: "A speed of 72 km/h equals:", a: "20 m/s", b: "72 m/s", c: "7.2 m/s", d: "36 m/s", ans: "A", why: "72 × 1000 ÷ 3600 = 20 m/s." },
    { q: "1 km² equals:", a: "10,00,000 m²", b: "1000 m²", c: "100 m²", d: "10,000 m²", ans: "A", why: "1000 m × 1000 m = 10,00,000 m²." },
    { q: "The ratio 350 ml : 1.4 L is:", a: "1 : 4", b: "4 : 1", c: "1 : 2", d: "35 : 14", ans: "A", why: "1.4 L = 1400 ml, and 350 : 1400 = 1 : 4." },
    { q: "Two numbers are in the ratio 4 : 9 and their sum is 169. The numbers are:", a: "52 and 117", b: "48 and 121", c: "56 and 113", d: "60 and 109", ans: "A", why: "13 parts = 169, so 1 part = 13; the numbers are 52 and 117." },
    { q: "The ratio of 8 men to 12 women is:", a: "2 : 3", b: "3 : 2", c: "4 : 5", d: "1 : 2", ans: "A", why: "Dividing both terms by 4 gives 2 : 3." },
    { q: "The costs of two articles are in the ratio 3 : 5 and their difference is ₹80. The costs are:", a: "₹120 and ₹200", b: "₹100 and ₹180", c: "₹150 and ₹230", d: "₹90 and ₹170", ans: "A", why: "2 parts = 80, so 1 part = 40; the costs are 120 and 200." },
    { q: "₹810 is divided in the ratio 2 : 3 : 4. The middle share is:", a: "₹270", b: "₹180", c: "₹360", d: "₹240", ans: "A", why: "9 parts = 810, so 1 part = 90 and 3 parts = 270." },
    { q: "The ratio 5 km : 250 m is:", a: "20 : 1", b: "1 : 20", c: "5 : 25", d: "2 : 1", ans: "A", why: "5 km = 5000 m, and 5000 : 250 = 20 : 1." },
    { q: "The ratio 0.75 : 1.5 is:", a: "1 : 2", b: "2 : 1", c: "3 : 5", d: "1 : 3", ans: "A", why: "Dividing both by 0.75 gives 1 : 2." },
    { q: "The ratio 6 kg : 900 g is:", a: "20 : 3", b: "3 : 20", c: "6 : 9", d: "2 : 3", ans: "A", why: "6 kg = 6000 g, and 6000 : 900 = 20 : 3." },
    { q: "A recipe uses 2 cups of rice for 5 people. For 15 people the rice needed is:", a: "6 cups", b: "5 cups", c: "7 cups", d: "10 cups", ans: "A", why: "15 is 3 times 5, so 3 × 2 = 6 cups." },
  ]),
];
