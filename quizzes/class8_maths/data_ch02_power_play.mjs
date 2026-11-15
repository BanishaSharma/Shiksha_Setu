// Class 8 Mathematics — Ganita Prakash Part I, Chapter 2: Power Play
// 3 quizzes (easy / medium / hard), 20 questions each, 20 minutes.

const chapter = "Power Play";
const book = "Ganita Prakash Part I";
const chapterNumber = 2;

const quiz = (level, blurb, questions) => ({
  book, chapter, chapterNumber, level,
  quizTitle: `Class 8 Maths: Power Play (${level[0].toUpperCase()}${level.slice(1)} Level)`,
  description: `NCERT Class 8 Ganita Prakash, Part I, Chapter 2 — Power Play. ${blurb} (20 questions, 20 minutes)`,
  durationMinutes: 20,
  questions,
});

export default [
  quiz("easy", "Easy level: exponential notation, base and exponent", [
    { q: "In 5⁴, the base is:", a: "5", b: "4", c: "20", d: "9", ans: "A", why: "The number being multiplied repeatedly is the base, so here the base is 5." },
    { q: "In 5⁴, the exponent is:", a: "5", b: "4", c: "9", d: "54", ans: "B", why: "The exponent, also called the power, tells how many times the base is used, so it is 4." },
    { q: "What is 2⁵?", a: "10", b: "25", c: "32", d: "64", ans: "C", why: "2 × 2 × 2 × 2 × 2 = 32." },
    { q: "What is 3⁴?", a: "12", b: "34", c: "64", d: "81", ans: "D", why: "3 × 3 × 3 × 3 = 81." },
    { q: "What is 10³?", a: "1000", b: "100", c: "30", d: "10000", ans: "A", why: "10 × 10 × 10 = 1000." },
    { q: "What is 2⁰?", a: "0", b: "1", c: "2", d: "4", ans: "B", why: "Any non-zero number raised to the power 0 equals 1." },
    { q: "5² × 5³ equals:", a: "5⁵", b: "5⁶", c: "25⁵", d: "5¹", ans: "A", why: "For the same base, multiply by adding the exponents: 2 + 3 = 5." },
    { q: "7⁶ ÷ 7² equals:", a: "7³", b: "7⁸", c: "7⁴", d: "7¹²", ans: "C", why: "For the same base, divide by subtracting the exponents: 6 − 2 = 4." },
    { q: "(2³)² equals:", a: "2⁵", b: "2⁶", c: "4⁶", d: "2⁹", ans: "B", why: "A power of a power multiplies the exponents: 3 × 2 = 6." },
    { q: "10⁻² equals:", a: "−100", b: "1/100", c: "1/20", d: "−1/100", ans: "B", why: "A negative exponent gives the reciprocal: 10⁻² = 1/10² = 1/100." },
    { q: "What is 4³?", a: "12", b: "16", c: "64", d: "81", ans: "C", why: "4 × 4 × 4 = 64." },
    { q: "aᵐ × aⁿ equals:", a: "aᵐ⁺ⁿ", b: "aᵐⁿ", c: "aᵐ⁻ⁿ", d: "2aᵐⁿ", ans: "A", why: "Multiplying powers of the same base adds the exponents." },
    { q: "What is 6⁰?", a: "6", b: "0", c: "1", d: "12", ans: "C", why: "Any non-zero base to the power zero is 1." },
    { q: "What is 2⁴?", a: "8", b: "16", c: "32", d: "24", ans: "B", why: "2 × 2 × 2 × 2 = 16." },
    { q: "(−2)³ equals:", a: "8", b: "−8", c: "−6", d: "6", ans: "B", why: "Three negative factors give a negative product: −2 × −2 × −2 = −8." },
    { q: "What is 10⁵?", a: "50", b: "10000", c: "100000", d: "1000000", ans: "C", why: "10⁵ is 1 followed by five zeros." },
    { q: "Which is greater, 2³ or 3²?", a: "2³", b: "3²", c: "They are equal", d: "Cannot be compared", ans: "B", why: "2³ = 8 and 3² = 9, so 3² is greater." },
    { q: "9 can be written in exponential form as:", a: "3²", b: "2³", c: "9¹", d: "3³", ans: "A", why: "3 × 3 = 9, so 9 = 3²." },
    { q: "1024 equals which power of 2?", a: "2⁸", b: "2⁹", c: "2¹⁰", d: "2¹²", ans: "C", why: "Multiplying ten 2s gives 1024, so 1024 = 2¹⁰." },
    { q: "In scientific notation x × 10ʸ, the coefficient x must satisfy:", a: "1 ≤ x < 10", b: "0 < x < 1", c: "x > 10", d: "x is any integer", ans: "A", why: "The standard form uses a coefficient between 1 and 10 (including 1, excluding 10)." },
  ]),

  quiz("medium", "Medium level: laws of exponents and standard form", [
    { q: "What is 2⁷?", a: "64", b: "128", c: "256", d: "14", ans: "B", why: "2⁷ = 128." },
    { q: "What is 3⁵?", a: "243", b: "125", c: "81", d: "15", ans: "A", why: "3 × 3 × 3 × 3 × 3 = 243." },
    { q: "(5²)³ equals:", a: "5⁵", b: "5⁶", c: "5⁸", d: "25⁶", ans: "B", why: "Multiply the exponents: 2 × 3 = 6." },
    { q: "2⁻³ equals:", a: "−8", b: "1/8", c: "1/6", d: "−1/8", ans: "B", why: "2⁻³ = 1/2³ = 1/8." },
    { q: "3⁻² equals:", a: "1/9", b: "−9", c: "1/6", d: "9", ans: "A", why: "3⁻² = 1/3² = 1/9." },
    { q: "10⁻³ equals:", a: "0.001", b: "0.01", c: "−1000", d: "0.0001", ans: "A", why: "10⁻³ = 1/1000 = 0.001." },
    { q: "2⁵ × 5⁵ equals:", a: "10⁵", b: "10¹⁰", c: "7⁵", d: "10²⁵", ans: "A", why: "Same exponent: 2⁵ × 5⁵ = (2 × 5)⁵ = 10⁵ = 100000." },
    { q: "5⁴ ÷ 5⁶ equals:", a: "5²", b: "5⁻²", c: "5¹⁰", d: "25", ans: "B", why: "Subtract the exponents: 4 − 6 = −2, so the result is 5⁻² = 1/25." },
    { q: "32400 written as a product of prime powers is:", a: "2⁴ × 3⁴ × 5²", b: "2³ × 3⁴ × 5²", c: "2⁴ × 3² × 5²", d: "2² × 3⁴ × 5³", ans: "A", why: "32400 = 2 × 2 × 2 × 2 × 3 × 3 × 3 × 3 × 5 × 5, giving 2⁴ × 3⁴ × 5²." },
    { q: "625 equals:", a: "5³", b: "5⁴", c: "5⁵", d: "25²", ans: "B", why: "5 × 5 × 5 × 5 = 625." },
    { q: "(−3)⁴ equals:", a: "−81", b: "81", c: "−12", d: "12", ans: "B", why: "Four negative factors give a positive product: 81." },
    { q: "4⁻¹ equals:", a: "−4", b: "1/4", c: "1/16", d: "4", ans: "B", why: "A negative exponent means the reciprocal: 4⁻¹ = 1/4." },
    { q: "3⁴ × 3⁻² equals:", a: "9", b: "27", c: "1/9", d: "81", ans: "A", why: "Add the exponents: 4 + (−2) = 2, so the value is 3² = 9." },
    { q: "For any non-zero number x, x⁰ equals:", a: "0", b: "1", c: "x", d: "−1", ans: "B", why: "xᵃ ÷ xᵃ = x⁰, and a number divided by itself is 1." },
    { q: "(2/3)³ equals:", a: "8/27", b: "6/9", c: "8/9", d: "2/27", ans: "A", why: "Cube both parts: 2³/3³ = 8/27." },
    { q: "0.0001 equals:", a: "10⁻³", b: "10⁻⁴", c: "10⁻⁵", d: "10⁴", ans: "B", why: "0.0001 = 1/10000 = 10⁻⁴." },
    { q: "0.00032 in standard form is:", a: "3.2 × 10⁻⁴", b: "32 × 10⁻⁵", c: "3.2 × 10⁻³", d: "3.2 × 10⁴", ans: "A", why: "Move the decimal point 4 places right and correct with 10⁻⁴." },
    { q: "2 crore written in standard form is:", a: "2 × 10⁶", b: "2 × 10⁷", c: "2 × 10⁸", d: "20 × 10⁶", ans: "B", why: "2 crore = 2,00,00,000 = 2 × 10⁷." },
    { q: "Each fold of a paper doubles its thickness. After 10 folds the thickness is multiplied by:", a: "20", b: "100", c: "1024", d: "512", ans: "C", why: "The multiplier is 2¹⁰ = 1024." },
    { q: "10⁻¹ equals:", a: "0.1", b: "0.01", c: "−10", d: "1", ans: "A", why: "10⁻¹ = 1/10 = 0.1." },
  ]),

  quiz("hard", "Hard level: simplifying expressions and scientific notation", [
    { q: "2⁴ ÷ 2⁷ equals:", a: "2⁻³ = 1/8", b: "2³ = 8", c: "2¹¹", d: "1/16", ans: "A", why: "Subtract the exponents: 4 − 7 = −3, so the value is 2⁻³ = 1/8." },
    { q: "3² × 3⁻⁵ equals:", a: "3⁻³ = 1/27", b: "3⁷", c: "3⁻⁷", d: "1/9", ans: "A", why: "2 + (−5) = −3, giving 3⁻³ = 1/27." },
    { q: "(2³ × 3⁴) ÷ (2 × 3²) equals:", a: "36", b: "18", c: "72", d: "6", ans: "A", why: "2³⁻¹ × 3⁴⁻² = 2² × 3² = 4 × 9 = 36." },
    { q: "(5⁻² × 5³)² equals:", a: "25", b: "5", c: "125", d: "1/25", ans: "A", why: "Inside the bracket: 5¹; squaring gives 5² = 25." },
    { q: "0.00000032 in standard form is:", a: "3.2 × 10⁻⁷", b: "3.2 × 10⁻⁶", c: "32 × 10⁻⁸", d: "3.2 × 10⁷", ans: "A", why: "The decimal point moves 7 places, so the exponent is −7." },
    { q: "5,60,000 in standard form is:", a: "5.6 × 10⁵", b: "5.6 × 10⁶", c: "56 × 10⁴", d: "5.6 × 10⁴", ans: "A", why: "5,60,000 = 5.6 × 1,00,000 = 5.6 × 10⁵." },
    { q: "(2 × 10³) × (3 × 10⁴) equals:", a: "6 × 10⁷", b: "6 × 10¹²", c: "5 × 10⁷", d: "6 × 10⁶", ans: "A", why: "Multiply coefficients and add exponents: 6 × 10⁷." },
    { q: "(8 × 10⁶) ÷ (2 × 10²) equals:", a: "4 × 10⁴", b: "4 × 10³", c: "6 × 10⁴", d: "4 × 10⁸", ans: "A", why: "Divide coefficients and subtract exponents: 4 × 10⁴." },
    { q: "2¹⁰⁰ ÷ 2²⁵ equals:", a: "2⁷⁵", b: "2¹²⁵", c: "2⁴", d: "1⁷⁵", ans: "A", why: "100 − 25 = 75, so the result is 2⁷⁵." },
    { q: "If 2ˣ = 32, then x equals:", a: "5", b: "6", c: "4", d: "16", ans: "A", why: "32 = 2⁵, so x = 5." },
    { q: "If 3ˣ = 1/27, then x equals:", a: "−3", b: "3", c: "−2", d: "1/3", ans: "A", why: "1/27 = 3⁻³, so x = −3." },
    { q: "(−2)⁻³ equals:", a: "−1/8", b: "1/8", c: "−8", d: "8", ans: "A", why: "(−2)⁻³ = 1/(−2)³ = 1/(−8) = −1/8." },
    { q: "(a³)⁻² simplifies to:", a: "a⁻⁶", b: "a⁶", c: "a⁻⁵", d: "a⁻¹", ans: "A", why: "Multiply the exponents: 3 × (−2) = −6." },
    { q: "16 × 2⁻⁴ equals:", a: "1", b: "2", c: "4", d: "1/16", ans: "A", why: "16 = 2⁴, so 2⁴ × 2⁻⁴ = 2⁰ = 1." },
    { q: "Which is larger, 2¹⁰ or 10³?", a: "2¹⁰", b: "10³", c: "They are equal", d: "Cannot be compared", ans: "A", why: "2¹⁰ = 1024 and 10³ = 1000, so 2¹⁰ is larger." },
    { q: "1728 written as a product of prime powers is:", a: "2⁶ × 3³", b: "2⁴ × 3³", c: "2⁶ × 3²", d: "12³", ans: "A", why: "1728 = 12³ = (2² × 3)³ = 2⁶ × 3³." },
    { q: "If (5²)ˣ = 5⁶, then x equals:", a: "3", b: "4", c: "2", d: "6", ans: "A", why: "5²ˣ = 5⁶ gives 2x = 6, so x = 3." },
    { q: "(3/4)⁻² equals:", a: "16/9", b: "9/16", c: "−16/9", d: "8/6", ans: "A", why: "The negative exponent flips the fraction: (4/3)² = 16/9." },
    { q: "10⁻⁵ × 10⁵ equals:", a: "1", b: "0", c: "10", d: "10⁻¹⁰", ans: "A", why: "Adding the exponents gives 10⁰ = 1." },
    { q: "In the paper-folding story, 46 folds would make the stack thicker than 7,00,000 km because each fold multiplies the thickness by:", a: "2", b: "46", c: "10", d: "4", ans: "A", why: "Every fold doubles the thickness, producing exponential growth of 2⁴⁶ times." },
  ]),
];
