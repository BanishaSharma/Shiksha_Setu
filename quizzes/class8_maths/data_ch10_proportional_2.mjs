// Class 8 Mathematics — Ganita Prakash Part II, Chapter 10: Proportional Reasoning-2
// 3 quizzes (easy / medium / hard), 20 questions each, 20 minutes.

const chapter = "Proportional Reasoning-2";
const book = "Ganita Prakash Part II";
const chapterNumber = 10;

const quiz = (level, blurb, questions) => ({
  book, chapter, chapterNumber, level,
  quizTitle: `Class 8 Maths: Proportional Reasoning-2 (${level[0].toUpperCase()}${level.slice(1)} Level)`,
  description: `NCERT Class 8 Ganita Prakash, Part II, Chapter 10 — Proportional Reasoning-2. ${blurb} (20 questions, 20 minutes)`,
  durationMinutes: 20,
  questions,
});

export default [
  quiz("easy", "Easy level: proportions, maps and inverse relationships", [
    { q: "The ratios 2 : 3 and 4 : 6 are proportional because:", a: "2 × 6 = 3 × 4", b: "2 + 6 = 3 + 4", c: "2 × 4 = 3 × 6", d: "2 − 3 = 4 − 6", ans: "A", why: "Cross-multiplication gives equal products 12 and 12." },
    { q: "The ratio 6 : 3 in simplest form is:", a: "2 : 1", b: "3 : 6", c: "1 : 3", d: "6 : 1", ans: "A", why: "Dividing both terms by 3 gives 2 : 1." },
    { q: "If 2 cups of rice need 1 cup of dal, then 6 cups of rice need:", a: "3 cups of dal", b: "2 cups of dal", c: "12 cups of dal", d: "4 cups of dal", ans: "A", why: "The ratio 2 : 1 scales by 3 to give 6 : 3." },
    { q: "In the ratio 2 : 3 : 4, the total number of parts is:", a: "9", b: "7", c: "24", d: "3", ans: "A", why: "2 + 3 + 4 = 9 parts." },
    { q: "In direct proportion, when one quantity increases, the other:", a: "increases by the same factor", b: "decreases", c: "stays the same", d: "becomes zero", ans: "A", why: "Directly proportional quantities change by the same factor." },
    { q: "In inverse proportion, when one quantity increases, the other:", a: "decreases", b: "increases by the same factor", c: "stays the same", d: "doubles", ans: "A", why: "Inverse quantities move in opposite directions." },
    { q: "If 4 workers finish a job in 6 days, 8 workers will take:", a: "3 days", b: "12 days", c: "6 days", d: "2 days", ans: "A", why: "Doubling workers halves the number of days (inverse proportion)." },
    { q: "A full pie chart represents:", a: "360°", b: "180°", c: "100°", d: "360%", ans: "A", why: "The whole circle is 360°, representing the total." },
    { q: "25% of a pie chart corresponds to:", a: "90°", b: "45°", c: "180°", d: "25°", ans: "A", why: "25% of 360° is 90°." },
    { q: "If 3 pens cost ₹45, then 5 pens cost:", a: "₹75", b: "₹60", c: "₹90", d: "₹70", ans: "A", why: "One pen costs ₹15, so 5 pens cost ₹75." },
    { q: "A proportion a : b = c : d means:", a: "a × d = b × c", b: "a + d = b + c", c: "a × b = c × d", d: "a ÷ b = c + d", ans: "A", why: "Cross-multiplying gives equal products." },
    { q: "On a map, 2 cm represents 10 km. Then 1 cm represents:", a: "5 km", b: "10 km", c: "20 km", d: "2 km", ans: "A", why: "Halving both quantities gives 1 cm for 5 km." },
    { q: "In the ratio 3 : 5, the total number of parts is:", a: "8", b: "15", c: "2", d: "5", ans: "A", why: "3 + 5 = 8 parts." },
    { q: "Speed and time for a fixed distance are:", a: "inversely proportional", b: "directly proportional", c: "equal", d: "unrelated", ans: "A", why: "Higher speed means less time for the same distance." },
    { q: "More workers doing the same job need:", a: "less time", b: "more time", c: "the same time", d: "no time", ans: "A", why: "Workers and time are inversely proportional for fixed work." },
    { q: "A scale of 1 : 100 means 1 cm on the drawing represents:", a: "1 m", b: "100 m", c: "10 m", d: "1 cm", ans: "A", why: "100 cm equals 1 m." },
    { q: "A statement that two ratios are equal is called a:", a: "proportion", b: "percentage", c: "factor", d: "fraction", ans: "A", why: "A proportion equates two ratios." },
    { q: "50% of a pie chart corresponds to:", a: "180°", b: "90°", c: "360°", d: "120°", ans: "A", why: "Half of 360° is 180°." },
    { q: "Is 5 : 8 proportional to 15 : 24?", a: "Yes, cross products are equal", b: "No", c: "Only if both are even", d: "Cannot be decided", ans: "A", why: "5 × 24 = 120 = 8 × 15." },
    { q: "If 1 kg costs ₹80, then 3 kg cost:", a: "₹240", b: "₹160", c: "₹83", d: "₹320", ans: "A", why: "Cost in direct proportion: 3 × 80 = 240." },
  ]),

  quiz("medium", "Medium level: maps, pie charts and inverse proportion", [
    { q: "8 workers finish a job in 15 days. 6 workers will take:", a: "20 days", b: "11 days", c: "18 days", d: "22 days", ans: "A", why: "Workers × days is constant: 8 × 15 = 120, so 120 ÷ 6 = 20." },
    { q: "5 taps fill a tank in 12 minutes. 10 taps will take:", a: "6 minutes", b: "24 minutes", c: "12 minutes", d: "5 minutes", ans: "A", why: "Doubling taps halves the time." },
    { q: "₹120 is divided in the ratio 2 : 3 : 5. The shares are:", a: "₹24, ₹36, ₹60", b: "₹20, ₹30, ₹70", c: "₹24, ₹40, ₹56", d: "₹30, ₹40, ₹50", ans: "A", why: "10 parts = 120, so 1 part = 12." },
    { q: "On a map of scale 1 : 25,000, 4 cm represents:", a: "1 km", b: "10 km", c: "100 m", d: "2.5 km", ans: "A", why: "4 × 25,000 = 1,00,000 cm = 1 km." },
    { q: "A car covers a distance in 3 hours at 60 km/h. At 90 km/h it takes:", a: "2 hours", b: "4.5 hours", c: "2.5 hours", d: "1.5 hours", ans: "A", why: "Distance 180 km; 180 ÷ 90 = 2 hours." },
    { q: "30% of a pie chart corresponds to:", a: "108°", b: "90°", c: "120°", d: "100°", ans: "A", why: "0.3 × 360° = 108°." },
    { q: "₹75 is divided in the ratio 4 : 5 : 6. The shares are:", a: "₹20, ₹25, ₹30", b: "₹24, ₹25, ₹26", c: "₹15, ₹30, ₹30", d: "₹20, ₹30, ₹25", ans: "A", why: "15 parts = 75, so 1 part = 5." },
    { q: "12 men finish a wall in 10 days. 15 men will take:", a: "8 days", b: "12 days", c: "9 days", d: "7 days", ans: "A", why: "12 × 10 = 120 man-days, and 120 ÷ 15 = 8." },
    { q: "If 7 kg of rice costs ₹210, then 4 kg costs:", a: "₹120", b: "₹140", c: "₹105", d: "₹150", ans: "A", why: "1 kg costs ₹30, so 4 kg cost ₹120." },
    { q: "On a map 5 cm represents 20 km. The scale is 1 cm :", a: "4 km", b: "5 km", c: "10 km", d: "2 km", ans: "A", why: "Dividing both by 5 gives 1 cm for 4 km." },
    { q: "A recipe uses rice and dal in the ratio 2 : 1. For 6 cups of rice, dal needed is:", a: "3 cups", b: "2 cups", c: "4 cups", d: "12 cups", ans: "A", why: "The ratio 2 : 1 scales to 6 : 3." },
    { q: "If 2 : 5 :: x : 20, then x equals:", a: "8", b: "10", c: "6", d: "4", ans: "A", why: "2 × 20 = 5x, so x = 8." },
    { q: "In a pie chart of 240 students, 15% correspond to:", a: "36 students", b: "24 students", c: "40 students", d: "30 students", ans: "A", why: "0.15 × 240 = 36." },
    { q: "3 machines take 8 hours. 4 machines take:", a: "6 hours", b: "10 hours", c: "7 hours", d: "5 hours", ans: "A", why: "3 × 8 = 24 machine-hours, and 24 ÷ 4 = 6." },
    { q: "The ratio 1/2 : 1/3 in simplest whole-number form is:", a: "3 : 2", b: "2 : 3", c: "1 : 6", d: "5 : 6", ans: "A", why: "Multiplying both by 6 gives 3 : 2." },
    { q: "8 pipes fill a tank in 9 hours. 12 pipes take:", a: "6 hours", b: "13.5 hours", c: "7 hours", d: "4.5 hours", ans: "A", why: "8 × 9 = 72 pipe-hours, and 72 ÷ 12 = 6." },
    { q: "₹90 is divided in the ratio 1 : 2 : 3. The shares are:", a: "₹15, ₹30, ₹45", b: "₹10, ₹30, ₹50", c: "₹20, ₹30, ₹40", d: "₹18, ₹27, ₹45", ans: "A", why: "6 parts = 90, so 1 part = 15." },
    { q: "If 5 m of cloth costs ₹250, then 8 m costs:", a: "₹400", b: "₹350", c: "₹450", d: "₹320", ans: "A", why: "1 m costs ₹50, so 8 m cost ₹400." },
    { q: "The times taken at 50 km/h and 75 km/h for a fixed distance are in the ratio:", a: "3 : 2", b: "2 : 3", c: "1 : 1", d: "5 : 7", ans: "A", why: "Time is inversely proportional to speed, so 75 : 50 = 3 : 2." },
    { q: "In a pie chart, a sector of 90° represents:", a: "25%", b: "90%", c: "50%", d: "20%", ans: "A", why: "90/360 × 100 = 25%." },
  ]),

  quiz("hard", "Hard level: combined ratios and multi-step proportion", [
    { q: "15 workers finish a job in 24 days. 18 workers will take:", a: "20 days", b: "28 days", c: "22 days", d: "18 days", ans: "A", why: "15 × 24 = 360 worker-days, and 360 ÷ 18 = 20." },
    { q: "6 pumps empty a tank in 4 hours. 8 pumps take:", a: "3 hours", b: "5 hours", c: "2 hours", d: "3.5 hours", ans: "A", why: "6 × 4 = 24 pump-hours, and 24 ÷ 8 = 3." },
    { q: "If a : b = 2 : 3 and b : c = 3 : 4, then a : b : c is:", a: "2 : 3 : 4", b: "2 : 3 : 6", c: "6 : 3 : 4", d: "2 : 9 : 4", ans: "A", why: "The middle term is already the same, so the ratios join directly." },
    { q: "If a : b = 4 : 5 and b : c = 10 : 9, then a : b : c is:", a: "8 : 10 : 9", b: "4 : 5 : 9", c: "4 : 10 : 9", d: "10 : 5 : 9", ans: "A", why: "Making b = 10 gives a = 8, so the ratio is 8 : 10 : 9." },
    { q: "A map has scale 1 : 50,000. A road of 7.5 cm on it is:", a: "3.75 km", b: "37.5 km", c: "375 m", d: "7.5 km", ans: "A", why: "7.5 × 50,000 = 3,75,000 cm = 3.75 km." },
    { q: "12 men take 10 days for a work. 15 men would take:", a: "8 days", b: "12 days", c: "9 days", d: "7.5 days", ans: "A", why: "12 × 10 = 120 man-days, so 120 ÷ 15 = 8." },
    { q: "₹1560 is divided in the ratio 1/2 : 1/3 : 1/4. The largest share is:", a: "₹720", b: "₹480", c: "₹360", d: "₹600", ans: "A", why: "The ratio is 6 : 4 : 3, so 13 parts = 1560 and 1 part = 120; the largest is 720." },
    { q: "A sum is shared in the ratio 2 : 3 : 5 and the smallest share is ₹200. The total is:", a: "₹1000", b: "₹800", c: "₹1200", d: "₹900", ans: "A", why: "2 parts = 200, so 1 part = 100 and 10 parts = 1000." },
    { q: "A car at 45 km/h takes 4 hours. At 60 km/h the same journey takes:", a: "3 hours", b: "5 hours", c: "3.5 hours", d: "2.5 hours", ans: "A", why: "Distance = 180 km, so time = 180 ÷ 60 = 3 hours." },
    { q: "A fort has food for 200 men for 30 days. For 250 men it lasts:", a: "24 days", b: "26 days", c: "20 days", d: "28 days", ans: "A", why: "200 × 30 = 6000 man-days, and 6000 ÷ 250 = 24." },
    { q: "A drawing at scale 1 : 20 shows an actual length of 5 m as:", a: "25 cm", b: "50 cm", c: "2.5 cm", d: "100 cm", ans: "A", why: "5 m = 500 cm, and 500 ÷ 20 = 25 cm." },
    { q: "If (x + 1) : (x + 2) = 3 : 4, then x equals:", a: "2", b: "3", c: "1", d: "4", ans: "A", why: "4(x + 1) = 3(x + 2) gives 4x + 4 = 3x + 6, so x = 2." },
    { q: "9 workers finish a job in 20 days. 12 workers would take:", a: "15 days", b: "18 days", c: "12 days", d: "16 days", ans: "A", why: "9 × 20 = 180 worker-days, and 180 ÷ 12 = 15." },
    { q: "The ratio of speeds of two cars is 4 : 5. The ratio of times for the same distance is:", a: "5 : 4", b: "4 : 5", c: "1 : 1", d: "16 : 25", ans: "A", why: "Time is inversely proportional to speed." },
    { q: "If 6 kg of food serves 15 people, then 25 people need:", a: "10 kg", b: "12 kg", c: "9 kg", d: "15 kg", ans: "A", why: "Each person needs 0.4 kg, so 25 people need 10 kg." },
    { q: "Two numbers are in the ratio 3 : 7 and their difference is 80. The numbers are:", a: "60 and 140", b: "50 and 130", c: "70 and 150", d: "40 and 120", ans: "A", why: "4 parts = 80, so 1 part = 20; the numbers are 60 and 140." },
    { q: "At scale 1 : 1,00,000, a distance of 12.5 cm on the map is:", a: "12.5 km", b: "125 km", c: "1.25 km", d: "25 km", ans: "A", why: "12.5 × 1,00,000 cm = 12,50,000 cm = 12.5 km." },
    { q: "If 2/3 of a job is done in 8 days, the whole job takes:", a: "12 days", b: "10 days", c: "16 days", d: "24 days", ans: "A", why: "If 2/3 takes 8 days, then 1/3 takes 4 days, so the whole takes 12." },
    { q: "Sectors of 72° and 108° in a pie chart represent percentages:", a: "20% and 30%", b: "25% and 35%", c: "15% and 25%", d: "18% and 28%", ans: "A", why: "72/360 = 20% and 108/360 = 30%." },
    { q: "If 4 machines make 240 items in 3 hours, 6 machines make in 3 hours:", a: "360 items", b: "320 items", c: "300 items", d: "400 items", ans: "A", why: "One machine makes 60 items, so 6 machines make 360." },
  ]),
];
