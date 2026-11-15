// Class 8 Mathematics — Ganita Prakash Part I, Chapter 1: A Square and A Cube
// 3 quizzes (easy / medium / hard), 20 questions each, 20 minutes.

const chapter = "A Square and A Cube";
const book = "Ganita Prakash Part I";
const chapterNumber = 1;

const quiz = (level, blurb, questions) => ({
  book, chapter, chapterNumber, level,
  quizTitle: `Class 8 Maths: A Square and A Cube (${level[0].toUpperCase()}${level.slice(1)} Level)`,
  description: `NCERT Class 8 Ganita Prakash, Part I, Chapter 1 — A Square and A Cube. ${blurb} (20 questions, 20 minutes)`,
  durationMinutes: 20,
  questions,
});

export default [
  quiz("easy", "Easy level: squares, cubes and their roots", [
    { q: "What is 7²?", a: "49", b: "14", c: "21", d: "77", ans: "A", why: "7² means 7 × 7, which is 49." },
    { q: "What is 12²?", a: "24", b: "144", c: "121", d: "124", ans: "B", why: "12 × 12 = 144." },
    { q: "Which of these is a perfect square?", a: "30", b: "50", c: "81", d: "90", ans: "C", why: "81 = 9 × 9, so it is a perfect square." },
    { q: "What is 5³?", a: "15", b: "75", c: "100", d: "125", ans: "D", why: "5³ = 5 × 5 × 5 = 125." },
    { q: "What is 2³?", a: "8", b: "6", c: "4", d: "9", ans: "A", why: "2 × 2 × 2 = 8, so 8 is a perfect cube." },
    { q: "The cube of 4 is:", a: "12", b: "64", c: "16", d: "44", ans: "B", why: "4³ = 4 × 4 × 4 = 64." },
    { q: "What is √49?", a: "5", b: "6", c: "7", d: "9", ans: "C", why: "7 × 7 = 49, so the positive square root of 49 is 7." },
    { q: "What is √144?", a: "11", b: "13", c: "14", d: "12", ans: "D", why: "12 × 12 = 144, so √144 = 12." },
    { q: "What is ∛27?", a: "3", b: "9", c: "6", d: "13", ans: "A", why: "3 × 3 × 3 = 27, so the cube root of 27 is 3." },
    { q: "What is ∛64?", a: "6", b: "4", c: "8", d: "16", ans: "B", why: "4 × 4 × 4 = 64, so ∛64 = 4." },
    { q: "Which numbers have an odd number of factors?", a: "Prime numbers", b: "Even numbers", c: "Perfect squares", d: "Perfect cubes", ans: "C", why: "Only squares have a factor that pairs with itself (like 6 × 6), giving one unpaired factor and so an odd count." },
    { q: "In the 100-locker puzzle, which lockers stay open at the end?", a: "The lockers numbered with squares", b: "The lockers with even numbers", c: "The lockers with prime numbers", d: "All the lockers", ans: "A", why: "A locker is toggled once per factor; only square-numbered lockers are toggled an odd number of times." },
    { q: "In the locker puzzle, the lockers touched exactly twice are those numbered with:", a: "Even numbers", b: "Square numbers", c: "Multiples of 3", d: "Prime numbers", ans: "D", why: "A prime number has exactly two factors, 1 and itself, so its locker is toggled exactly twice." },
    { q: "A perfect square can end with which of these digits?", a: "2", b: "3", c: "6", d: "8", ans: "C", why: "Perfect squares can end only in 0, 1, 4, 5, 6 or 9." },
    { q: "A square number is obtained by:", a: "Multiplying a number by itself", b: "Adding a number to itself", c: "Multiplying a number by 2", d: "Multiplying a number by 3", ans: "A", why: "n × n is written n² and is called n squared." },
    { q: "n³ means:", a: "n × 2", b: "n × n × n", c: "n + n + n", d: "n × n", ans: "B", why: "The cube of n is the product of three copies of n." },
    { q: "What is 10²?", a: "20", b: "1000", c: "100", d: "110", ans: "C", why: "10 × 10 = 100." },
    { q: "What is 6³?", a: "18", b: "36", c: "216", d: "166", ans: "C", why: "6 × 6 × 6 = 216." },
    { q: "Which number is both a perfect square and a perfect cube?", a: "1", b: "2", c: "4", d: "8", ans: "A", why: "1 = 1 × 1 = 1 × 1 × 1, so 1 is both a square and a cube." },
    { q: "What is ∛1000?", a: "100", b: "50", c: "10", d: "20", ans: "C", why: "10 × 10 × 10 = 1000, so ∛1000 = 10." },
  ]),

  quiz("medium", "Medium level: applying squares, cubes and factorisation", [
    { q: "What is 15²?", a: "215", b: "225", c: "235", d: "250", ans: "B", why: "15 × 15 = 225." },
    { q: "What is 16²?", a: "256", b: "226", c: "266", d: "196", ans: "A", why: "16 × 16 = 256." },
    { q: "What is 25²?", a: "525", b: "605", c: "625", d: "650", ans: "C", why: "25 × 25 = 625." },
    { q: "What is 11³?", a: "121", b: "1331", c: "1231", d: "1441", ans: "B", why: "11 × 11 × 11 = 1331." },
    { q: "What is 12³?", a: "144", b: "1728", c: "1828", d: "1440", ans: "B", why: "12 × 12 × 12 = 1728." },
    { q: "What is √196?", a: "12", b: "13", c: "14", d: "16", ans: "C", why: "14 × 14 = 196." },
    { q: "What is √256?", a: "16", b: "14", c: "18", d: "26", ans: "A", why: "16 × 16 = 256." },
    { q: "What is ∛343?", a: "6", b: "7", c: "9", d: "13", ans: "B", why: "7 × 7 × 7 = 343." },
    { q: "How many factors does 36 have?", a: "6", b: "8", c: "9", d: "12", ans: "C", why: "The factors are 1, 2, 3, 4, 6, 9, 12, 18 and 36 — nine of them, an odd count because 36 is a square." },
    { q: "Which of these is NOT a perfect square?", a: "250", b: "225", c: "256", d: "289", ans: "A", why: "A square may end in 0 only with an even number of zeros; 250 has a single zero." },
    { q: "Can a perfect square end with the digit 2?", a: "Yes, if it is even", b: "No, never", c: "Only if it ends in 22", d: "Only if it is a large number", ans: "B", why: "Squares end only in 0, 1, 4, 5, 6 or 9, so they can never end in 2." },
    { q: "By what smallest number must 9408 be multiplied to make it a perfect square?", a: "2", b: "3", c: "5", d: "7", ans: "B", why: "9408 = 2⁶ × 3 × 7²; the lone 3 needs a partner, so multiply by 3 to get 28224 = 168²." },
    { q: "By what smallest number must 1323 be multiplied to make it a perfect cube?", a: "3", b: "5", c: "7", d: "9", ans: "C", why: "1323 = 3³ × 7²; one more 7 completes the triplet, giving 9261 = 21³." },
    { q: "Using estimation, √1936 is:", a: "42", b: "44", c: "46", d: "48", ans: "B", why: "1936 lies between 40² and 50², and its last digit 6 comes from 44 × 44 = 1936." },
    { q: "1 + 3 + 5 + 7 + 9 + 11 + 13 + 15 + 17 + 19 equals:", a: "90", b: "100", c: "110", d: "121", ans: "B", why: "The sum of the first 10 odd numbers is 10² = 100." },
    { q: "7 + 9 + 11 equals:", a: "27, which is 3³", b: "24, which is 4!", c: "27, which is 3²", d: "25, which is 5²", ans: "A", why: "Three consecutive odd numbers starting from 7 sum to 27 = 3³." },
    { q: "1729 is famous because it equals:", a: "10³ + 9³ only", b: "1³ + 12³ and also 9³ + 10³", c: "12³ − 1³", d: "2³ + 11³", ans: "B", why: "1729 is the smallest number expressible as the sum of two cubes in two different ways." },
    { q: "The cube of an even number is always:", a: "Odd", b: "Even", c: "A perfect square", d: "Prime", ans: "B", why: "An even number has a factor 2, so its cube has 2 × 2 × 2 and is even." },
    { q: "What is the last digit of 17³?", a: "3", b: "7", c: "9", d: "1", ans: "A", why: "Only the units digit matters: 7³ = 343, which ends in 3." },
    { q: "In a perfect square, the number of zeros at the end must be:", a: "Odd", b: "Exactly two", c: "Even", d: "At least three", ans: "C", why: "Each zero comes from a pair 2 × 5, so zeros appear in pairs — an even count." },
  ]),

  quiz("hard", "Hard level: roots, prime factorisation and patterns", [
    { q: "If n² = 2025, then the positive value of n is:", a: "45", b: "35", c: "55", d: "25", ans: "A", why: "45 × 45 = 2025." },
    { q: "√0.0049 equals:", a: "0.7", b: "0.07", c: "0.007", d: "0.0007", ans: "B", why: "0.07 × 0.07 = 0.0049." },
    { q: "∛0.008 equals:", a: "0.2", b: "0.02", c: "0.002", d: "2", ans: "A", why: "0.2 × 0.2 × 0.2 = 0.008." },
    { q: "By what smallest number must 9408 be divided to make it a perfect square?", a: "2", b: "3", c: "7", d: "12", ans: "B", why: "9408 = 2⁶ × 3 × 7²; dividing by the unpaired 3 leaves 3136 = 56²." },
    { q: "√(2² × 3² × 5²) equals:", a: "30", b: "60", c: "900", d: "15", ans: "A", why: "The square root takes one factor from each pair: 2 × 3 × 5 = 30." },
    { q: "What is √3969?", a: "57", b: "63", c: "67", d: "73", ans: "B", why: "63 × 63 = 3969." },
    { q: "What is ∛91125?", a: "35", b: "45", c: "55", d: "65", ans: "B", why: "45 × 45 × 45 = 91125." },
    { q: "Which number has an odd number of factors?", a: "144", b: "150", c: "162", d: "180", ans: "A", why: "144 = 12² is a perfect square, and only squares have an odd number of factors." },
    { q: "1³ + 2³ + 3³ + … + 10³ equals:", a: "3025", b: "2025", c: "1225", d: "5525", ans: "A", why: "The sum of the first n cubes is (n(n+1)/2)²; for n = 10 that is 55² = 3025." },
    { q: "3³ + 4³ + 5³ equals:", a: "6³", b: "5³", c: "7³", d: "8³", ans: "A", why: "27 + 64 + 125 = 216 = 6³." },
    { q: "How many digits does 100³ have?", a: "5", b: "6", c: "7", d: "8", ans: "C", why: "100³ = 1,000,000, which has seven digits." },
    { q: "Why can a perfect cube never end with exactly two zeros?", a: "Because cubes are always odd", b: "Because each zero needs a factor 10, and a cube needs three copies of every prime factor", c: "Because cubes end only in 1, 8 and 7", d: "Because 100 is not a cube", ans: "B", why: "A trailing zero needs a pair 2 × 5; a cube needs three 2s and three 5s, so zeros come in threes." },
    { q: "The cube of a 2-digit number can have at most:", a: "4 digits", b: "5 digits", c: "6 digits", d: "7 digits", ans: "C", why: "99³ = 970299, which has six digits; seven or more is impossible for a 2-digit number." },
    { q: "3375 = 3³ × 5³, so ∛3375 is:", a: "15", b: "25", c: "35", d: "45", ans: "A", why: "The cube root takes one factor from each triplet: 3 × 5 = 15." },
    { q: "What is ∛5832?", a: "16", b: "17", c: "18", d: "19", ans: "C", why: "18 × 18 × 18 = 5832." },
    { q: "What is ∛6859?", a: "17", b: "18", c: "19", d: "21", ans: "C", why: "19 × 19 × 19 = 6859." },
    { q: "The smallest perfect square divisible by 2, 3, 4, 5 and 6 is:", a: "60", b: "180", c: "900", d: "3600", ans: "C", why: "The LCM is 60 = 2² × 3 × 5; multiplying by 3 × 5 gives 900 = 30²." },
    { q: "The sum of the first 20 odd numbers is:", a: "400", b: "380", c: "420", d: "441", ans: "A", why: "The sum of the first n odd numbers is n², so here it is 20² = 400." },
    { q: "4104, the next taxicab number after 1729, equals:", a: "2³ + 16³ and 9³ + 15³", b: "1³ + 17³ only", c: "12³ + 12³", d: "3³ + 16³", ans: "A", why: "8 + 4096 = 4104 and 729 + 3375 = 4104." },
    { q: "Which statement about cubes is TRUE?", a: "The cube of an odd number is even", b: "No perfect cube ends with 8", c: "A cube number has an odd number of factors", d: "The cube of a negative number is negative", ans: "D", why: "Three negative factors give a negative product, e.g. (−6)³ = −216." },
  ]),
];
