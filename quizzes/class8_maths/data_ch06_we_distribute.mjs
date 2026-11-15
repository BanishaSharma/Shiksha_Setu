// Class 8 Mathematics — Ganita Prakash Part I, Chapter 6
// We Distribute, Yet Things Multiply: distributive property and identities
// 3 quizzes (easy / medium / hard), 20 questions each, 20 minutes.

const chapter = "We Distribute, Yet Things Multiply";
const book = "Ganita Prakash Part I";
const chapterNumber = 6;

const quiz = (level, blurb, questions) => ({
  book, chapter, chapterNumber, level,
  quizTitle: `Class 8 Maths: We Distribute, Yet Things Multiply (${level[0].toUpperCase()}${level.slice(1)} Level)`,
  description: `NCERT Class 8 Ganita Prakash, Part I, Chapter 6 — We Distribute, Yet Things Multiply. ${blurb} (20 questions, 20 minutes)`,
  durationMinutes: 20,
  questions,
});

export default [
  quiz("easy", "Easy level: using the distributive property", [
    { q: "a(b + c) equals:", a: "ab + ac", b: "ab + c", c: "a + bc", d: "abc", ans: "A", why: "Multiplication distributes over addition." },
    { q: "The identity a(b + c) = ab + ac is called the:", a: "distributive property", b: "commutative property", c: "associative property", d: "additive identity", ans: "A", why: "It distributes multiplication over the terms inside the bracket." },
    { q: "(a + b)² equals:", a: "a² + 2ab + b²", b: "a² + b²", c: "a² + ab + b²", d: "2ab", ans: "A", why: "Expanding (a + b)(a + b) gives a² + 2ab + b²." },
    { q: "(a − b)² equals:", a: "a² − 2ab + b²", b: "a² − b²", c: "a² + b²", d: "a² − ab + b²", ans: "A", why: "Expanding (a − b)(a − b) gives a² − 2ab + b²." },
    { q: "a² − b² equals:", a: "(a + b)(a − b)", b: "(a − b)²", c: "(a + b)²", d: "a² + b²", ans: "A", why: "The difference of two squares factorises as (a + b)(a − b)." },
    { q: "5(x + 3) equals:", a: "5x + 15", b: "5x + 3", c: "x + 15", d: "8x", ans: "A", why: "Multiply each term inside the bracket by 5." },
    { q: "3(2x − 4) equals:", a: "6x − 12", b: "6x − 4", c: "2x − 12", d: "5x − 1", ans: "A", why: "3 × 2x = 6x and 3 × (−4) = −12." },
    { q: "2x + 3x simplifies to:", a: "5x", b: "5x²", c: "6x", d: "5", ans: "A", why: "They are like terms, so add the coefficients: 2 + 3 = 5." },
    { q: "2a × 3a equals:", a: "6a²", b: "6a", c: "5a²", d: "6", ans: "A", why: "2 × 3 = 6 and a × a = a²." },
    { q: "(x + 1)(x + 1) equals:", a: "x² + 2x + 1", b: "x² + 1", c: "x² + x + 1", d: "2x + 1", ans: "A", why: "This is (x + 1)² = x² + 2x + 1." },
    { q: "If 23 × 27 = 621, then 23 × 28 equals:", a: "644", b: "622", c: "621", d: "648", ans: "A", why: "Increasing 27 by 1 adds one more 23, so 621 + 23 = 644." },
    { q: "23(27 + 1) equals:", a: "644", b: "621", c: "623", d: "640", ans: "A", why: "23 × 28 = 644." },
    { q: "Terms having the same letter-numbers are called:", a: "like terms", b: "unlike terms", c: "constants", d: "identities", ans: "A", why: "Only like terms can be added or subtracted directly." },
    { q: "(a + 1)(b + 1) equals:", a: "ab + a + b + 1", b: "ab + 1", c: "ab + a + b", d: "ab + 2", ans: "A", why: "Expanding term by term gives ab + a + b + 1." },
    { q: "65² using (60 + 5)² equals:", a: "4225", b: "3600", c: "3625", d: "4250", ans: "A", why: "602 + 2 × 60 × 5 + 5² = 3600 + 600 + 25 = 4225." },
    { q: "4 × x is usually written as:", a: "4x", b: "x4", c: "4 + x", d: "x⁴", ans: "A", why: "The multiplication sign before a letter-number is usually omitted." },
    { q: "a(b − c) equals:", a: "ab − ac", b: "ab − c", c: "a − bc", d: "ac − ab", ans: "A", why: "Each term inside the bracket is multiplied by a." },
    { q: "7x − 2x simplifies to:", a: "5x", b: "5", c: "9x", d: "5x²", ans: "A", why: "Subtract the coefficients of like terms: 7 − 2 = 5." },
    { q: "(a + b)c equals:", a: "ac + bc", b: "ac + b", c: "a + bc", d: "abc", ans: "A", why: "By distributivity and commutativity, (a + b)c = ac + bc." },
    { q: "x × x equals:", a: "x²", b: "2x", c: "x", d: "2x²", ans: "A", why: "A letter-number multiplied by itself gives its square." },
  ]),

  quiz("medium", "Medium level: expanding expressions and special products", [
    { q: "65² equals:", a: "4225", b: "3600", c: "4220", d: "4625", ans: "A", why: "3600 + 600 + 25 = 4225." },
    { q: "99² using (100 − 1)² equals:", a: "9801", b: "9999", c: "9800", d: "9901", ans: "A", why: "100² − 2 × 100 × 1 + 1² = 10000 − 200 + 1 = 9801." },
    { q: "101 × 99 equals:", a: "9999", b: "9899", c: "10001", d: "9998", ans: "A", why: "(100 + 1)(100 − 1) = 100² − 1² = 9999." },
    { q: "103 × 105 equals:", a: "10815", b: "10715", c: "10805", d: "10725", ans: "A", why: "(100 + 3)(100 + 5) = 10000 + 800 + 15 = 10815." },
    { q: "(5m + 6n)² equals:", a: "25m² + 60mn + 36n²", b: "25m² + 36n²", c: "25m² + 30mn + 36n²", d: "5m² + 6n²", ans: "A", why: "The middle term is 2 × 5m × 6n = 60mn." },
    { q: "2(x − 1) + 3(x + 4) equals:", a: "5x + 10", b: "5x + 3", c: "5x − 10", d: "5x + 12", ans: "A", why: "2x − 2 + 3x + 12 = 5x + 10." },
    { q: "−3p(−5p + 2q) equals:", a: "15p² − 6pq", b: "15p − 6q", c: "15p² + 6pq", d: "−15p² + 6pq", ans: "A", why: "−3p × −5p = 15p² and −3p × 2q = −6pq." },
    { q: "(x + 2)(x + 5) equals:", a: "x² + 7x + 10", b: "x² + 10x + 7", c: "x² + 7x + 7", d: "x² + 10", ans: "A", why: "x² + 2x + 5x + 10 = x² + 7x + 10." },
    { q: "(a + 2)(b + 4) equals:", a: "ab + 4a + 2b + 8", b: "ab + 8", c: "ab + 4a + 2b", d: "ab + 6", ans: "A", why: "Each term of the first bracket multiplies each term of the second." },
    { q: "2a³ + 3a³ equals:", a: "5a³", b: "5a⁶", c: "6a³", d: "5a", ans: "A", why: "They are like terms, so add coefficients: 2 + 3 = 5." },
    { q: "5w² + 6w can be simplified to:", a: "it cannot be simplified", b: "11w²", c: "11w", d: "30w²", ans: "A", why: "w² and w are unlike terms, so they stay separate." },
    { q: "(x + 3)(x − 3) equals:", a: "x² − 9", b: "x² + 9", c: "x² − 6x + 9", d: "x² + 6x − 9", ans: "A", why: "This is the difference of squares: x² − 3² = x² − 9." },
    { q: "Using the identity, (7 + 2)² equals:", a: "81", b: "63", c: "77", d: "99", ans: "A", why: "49 + 2 × 7 × 2 + 4 = 49 + 28 + 4 = 81, which is 9²." },
    { q: "(a − 5)² equals:", a: "a² − 10a + 25", b: "a² − 25", c: "a² + 10a + 25", d: "a² − 5a + 25", ans: "A", why: "a² − 2 × a × 5 + 5² = a² − 10a + 25." },
    { q: "(2x + 3y)² equals:", a: "4x² + 12xy + 9y²", b: "4x² + 9y²", c: "4x² + 6xy + 9y²", d: "2x² + 12xy + 3y²", ans: "A", why: "Middle term: 2 × 2x × 3y = 12xy." },
    { q: "If a = 2 and b = 3, then (a + b)² equals:", a: "25", b: "13", c: "5", d: "36", ans: "A", why: "(2 + 3)² = 5² = 25." },
    { q: "45² using (40 + 5)² equals:", a: "2025", b: "1600", c: "2020", d: "2500", ans: "A", why: "1600 + 400 + 25 = 2025." },
    { q: "3a(2b × 3c) equals:", a: "18abc", b: "54a²bc", c: "6ab × 9ac", d: "18ab", ans: "A", why: "Inside the bracket 2b × 3c = 6bc, and 3a × 6bc = 18abc." },
    { q: "x(x + 1) equals:", a: "x² + x", b: "x² + 1", c: "2x + 1", d: "x² − x", ans: "A", why: "Multiply both terms in the bracket by x." },
    { q: "12(10s − 6) ÷ 24 equals:", a: "5s − 3", b: "5s − 3 ÷ 2", c: "10s − 6", d: "5s + 3", ans: "A", why: "12(10s − 6) = 120s − 72, and dividing by 24 gives 5s − 3." },
  ]),

  quiz("hard", "Hard level: identities, factorising and numerical tricks", [
    { q: "103 × 105 equals:", a: "10815", b: "10805", c: "10715", d: "11015", ans: "A", why: "(100 + 3)(100 + 5) = 10000 + 500 + 300 + 15 = 10815." },
    { q: "97² equals:", a: "9409", b: "9609", c: "9309", d: "9509", ans: "A", why: "(100 − 3)² = 10000 − 600 + 9 = 9409." },
    { q: "(a + b)² − (a − b)² equals:", a: "4ab", b: "2ab", c: "2(a² + b²)", d: "0", ans: "A", why: "Subtracting gives (a² + 2ab + b²) − (a² − 2ab + b²) = 4ab." },
    { q: "(a + b)² + (a − b)² equals:", a: "2(a² + b²)", b: "4ab", c: "2ab", d: "a² + b²", ans: "A", why: "The 2ab terms cancel, leaving 2a² + 2b²." },
    { q: "x² + 5x + 6 factorises as:", a: "(x + 2)(x + 3)", b: "(x + 1)(x + 6)", c: "(x + 5)(x + 1)", d: "(x − 2)(x − 3)", ans: "A", why: "2 + 3 = 5 and 2 × 3 = 6." },
    { q: "999² equals:", a: "998001", b: "999001", c: "998000", d: "999999", ans: "A", why: "(1000 − 1)² = 1000000 − 2000 + 1 = 998001." },
    { q: "(2x − 5)(2x + 5) equals:", a: "4x² − 25", b: "4x² + 25", c: "2x² − 25", d: "4x² − 10x + 25", ans: "A", why: "Difference of squares: (2x)² − 5² = 4x² − 25." },
    { q: "3(x + 2) − 2(x − 1) equals:", a: "x + 8", b: "x + 4", c: "5x + 4", d: "x − 8", ans: "A", why: "3x + 6 − 2x + 2 = x + 8." },
    { q: "52 × 48 equals:", a: "2496", b: "2492", c: "2596", d: "2400", ans: "A", why: "(50 + 2)(50 − 2) = 2500 − 4 = 2496." },
    { q: "(a − u)(b − v) equals:", a: "ab − av − ub + uv", b: "ab + uv", c: "ab − uv", d: "ab − av + ub − uv", ans: "A", why: "Expanding gives ab − av − ub + uv." },
    { q: "If a + b = 10 and ab = 21, then a² + b² equals:", a: "58", b: "79", c: "100", d: "42", ans: "A", why: "a² + b² = (a + b)² − 2ab = 100 − 42 = 58." },
    { q: "If x − y = 4 and xy = 5, then x² + y² equals:", a: "26", b: "36", c: "16", d: "21", ans: "A", why: "x² + y² = (x − y)² + 2xy = 16 + 10 = 26." },
    { q: "(3x + 2y)(3x − 2y) equals:", a: "9x² − 4y²", b: "9x² + 4y²", c: "6x² − 4y²", d: "9x² − 12xy + 4y²", ans: "A", why: "Difference of squares: (3x)² − (2y)²." },
    { q: "4a² × 3a³ equals:", a: "12a⁵", b: "12a⁶", c: "7a⁵", d: "12a", ans: "A", why: "Multiply coefficients and add exponents: 12a⁵." },
    { q: "(a + 3)² − (a − 3)² equals:", a: "12a", b: "6a", c: "18", d: "9", ans: "A", why: "Using 4ab with b = 3 gives 4 × a × 3 = 12a." },
    { q: "1001 × 999 equals:", a: "999999", b: "999000", c: "1000999", d: "999899", ans: "A", why: "(1000 + 1)(1000 − 1) = 1000000 − 1 = 999999." },
    { q: "4m² + 12m + 9 factorises as:", a: "(2m + 3)²", b: "(2m + 9)²", c: "(m + 3)(4m + 3)", d: "(4m + 3)²", ans: "A", why: "This is a² + 2ab + b² with a = 2m and b = 3." },
    { q: "The expansion of (p + q + 1)² begins with:", a: "p² + q² + 1 + 2pq + 2p + 2q", b: "p² + q² + 1", c: "p² + 2pq + q²", d: "2p + 2q + 2", ans: "A", why: "All six terms arise from multiplying each pair of the three terms." },
    { q: "If (x + 5)² = x² + kx + 25, then k equals:", a: "10", b: "5", c: "25", d: "20", ans: "A", why: "The middle term is 2 × x × 5 = 10x, so k = 10." },
    { q: "The value of 8 × 102 − 8 × 2 is:", a: "800", b: "816", c: "8000", d: "792", ans: "A", why: "8 × (102 − 2) = 8 × 100 = 800, using distributivity." },
  ]),
];
