// Class 8 Mathematics — Ganita Prakash Part II, Chapter 9
// The Baudhāyana-Pythagoras Theorem
// 3 quizzes (easy / medium / hard), 20 questions each, 20 minutes.

const chapter = "The Baudhayana-Pythagoras Theorem";
const book = "Ganita Prakash Part II";
const chapterNumber = 9;

const quiz = (level, blurb, questions) => ({
  book, chapter, chapterNumber, level,
  quizTitle: `Class 8 Maths: The Baudhayana-Pythagoras Theorem (${level[0].toUpperCase()}${level.slice(1)} Level)`,
  description: `NCERT Class 8 Ganita Prakash, Part II, Chapter 9 — The Baudhāyana-Pythagoras Theorem. ${blurb} (20 questions, 20 minutes)`,
  durationMinutes: 20,
  questions,
});

export default [
  quiz("easy", "Easy level: the theorem and simple triples", [
    { q: "In a right triangle, the side opposite the right angle is called the:", a: "hypotenuse", b: "base", c: "perpendicular", d: "diagonal", ans: "A", why: "The hypotenuse is opposite the right angle and is the longest side." },
    { q: "The Baudhāyana-Pythagoras theorem states that for a right triangle with legs a, b and hypotenuse c:", a: "a² + b² = c²", b: "a + b = c", c: "a² − b² = c²", d: "a × b = c", ans: "A", why: "The area of the square on the hypotenuse equals the sum of the areas on the legs." },
    { q: "A right triangle has legs 3 and 4. Its hypotenuse is:", a: "5", b: "7", c: "12", d: "25", ans: "A", why: "3² + 4² = 9 + 16 = 25, and √25 = 5." },
    { q: "A right triangle has legs 6 and 8. Its hypotenuse is:", a: "10", b: "14", c: "12", d: "48", ans: "A", why: "36 + 64 = 100, so the hypotenuse is 10." },
    { q: "A square drawn on the diagonal of a square has area:", a: "double the original square", b: "equal to the original", c: "four times the original", d: "half the original", ans: "A", why: "This is Baudhāyana's result in Śulba-Sūtra verse 1.9." },
    { q: "In an isosceles right triangle with equal sides 1 unit, the hypotenuse is:", a: "√2 units", b: "2 units", c: "1 unit", d: "√3 units", ans: "A", why: "c² = 1 + 1 = 2, so c = √2." },
    { q: "The triple (5, 12, 13) gives hypotenuse:", a: "13", b: "12", c: "17", d: "60", ans: "A", why: "25 + 144 = 169 = 13²." },
    { q: "The triple (8, 15, 17) gives hypotenuse:", a: "17", b: "15", c: "23", d: "25", ans: "A", why: "64 + 225 = 289 = 17²." },
    { q: "The longest side of a right triangle is the:", a: "hypotenuse", b: "shorter leg", c: "longer leg", d: "altitude", ans: "A", why: "The hypotenuse lies opposite the largest angle, the right angle." },
    { q: "The measure of a right angle is:", a: "90°", b: "60°", c: "180°", d: "45°", ans: "A", why: "A right angle measures 90°, a quarter turn." },
    { q: "The triple (9, 12, 15) gives hypotenuse:", a: "15", b: "12", c: "21", d: "18", ans: "A", why: "81 + 144 = 225 = 15², a scaled version of 3, 4, 5." },
    { q: "For legs 3 and 4, the area of the square on the hypotenuse is:", a: "25", b: "7", c: "12", d: "5", ans: "A", why: "9 + 16 = 25 square units." },
    { q: "1 + 3 + 5 equals:", a: "3²", b: "2²", c: "4²", d: "5²", ans: "A", why: "The sum of the first n odd numbers is n², so 1 + 3 + 5 = 9 = 3²." },
    { q: "A Baudhāyana triple with no common factor greater than 1 is called:", a: "primitive", b: "scaled", c: "composite", d: "irrational", ans: "A", why: "Primitive triples have no common factor greater than 1." },
    { q: "Is (3, 4, 5) a primitive triple?", a: "Yes", b: "No", c: "Only when doubled", d: "Only when halved", ans: "A", why: "Its terms have no common factor greater than 1." },
    { q: "Multiplying (3, 4, 5) by 2 gives:", a: "(6, 8, 10)", b: "(5, 6, 7)", c: "(3, 8, 10)", d: "(9, 12, 15)", ans: "A", why: "Each term is doubled, giving (6, 8, 10)." },
    { q: "Is a triangle with sides 4, 5, 6 a right triangle?", a: "No", b: "Yes", c: "Only if isosceles", d: "Cannot be decided", ans: "A", why: "4² + 5² = 41, but 6² = 36, so the theorem fails." },
    { q: "The Śulba-Sūtra was written by:", a: "Baudhāyana", b: "Aryabhata", c: "Brahmagupta", d: "Pythagoras", ans: "A", why: "Baudhāyana's Śulba-Sūtra dates to about 800 BCE." },
    { q: "In a right triangle, the area of the square on the hypotenuse equals:", a: "the sum of the areas of the squares on the legs", b: "the difference of those areas", c: "the product of those areas", d: "half their sum", ans: "A", why: "This geometric form is how the theorem is proved by cutting and rearranging." },
    { q: "If the equal sides of an isosceles right triangle are 2 units, the hypotenuse is:", a: "2√2 units", b: "4 units", c: "√2 units", d: "8 units", ans: "A", why: "c² = 4 + 4 = 8, so c = 2√2." },
  ]),

  quiz("medium", "Medium level: finding sides and checking triples", [
    { q: "A right triangle has legs 5 and 12. Its hypotenuse is:", a: "13", b: "17", c: "60", d: "15", ans: "A", why: "25 + 144 = 169, so the hypotenuse is 13." },
    { q: "A right triangle has legs 9 and 12. Its hypotenuse is:", a: "15", b: "21", c: "18", d: "144", ans: "A", why: "81 + 144 = 225, so the hypotenuse is 15." },
    { q: "A right triangle has legs 7 and 24. Its hypotenuse is:", a: "25", b: "31", c: "24", d: "168", ans: "A", why: "49 + 576 = 625, so the hypotenuse is 25." },
    { q: "An isosceles right triangle has equal sides 7 units. The hypotenuse is about:", a: "9.9 units", b: "14 units", c: "7 units", d: "3.5 units", ans: "A", why: "c = 7√2 ≈ 9.9." },
    { q: "An isosceles right triangle has hypotenuse 10. Each equal side is:", a: "5√2", b: "10", c: "5", d: "10√2", ans: "A", why: "2a² = 100, so a² = 50 and a = 5√2." },
    { q: "For legs 6 and 8, the area of the square on the hypotenuse is:", a: "100", b: "48", c: "28", d: "14", ans: "A", why: "36 + 64 = 100 square units." },
    { q: "Which of these is a Baudhāyana triple?", a: "(10, 24, 26)", b: "(10, 24, 25)", c: "(10, 26, 28)", d: "(10, 20, 24)", ans: "A", why: "(10, 24, 26) is (5, 12, 13) scaled by 2, and 100 + 576 = 676." },
    { q: "Is (20, 21, 29) a right triangle?", a: "Yes", b: "No", c: "Only if isosceles", d: "Cannot be decided", ans: "A", why: "400 + 441 = 841 = 29²." },
    { q: "A right triangle has hypotenuse 13 and one leg 5. The other leg is:", a: "12", b: "8", c: "18", d: "14", ans: "A", why: "b² = 169 − 25 = 144, so b = 12." },
    { q: "A right triangle has hypotenuse 25 and one leg 7. The other leg is:", a: "24", b: "18", c: "32", d: "20", ans: "A", why: "b² = 625 − 49 = 576, so b = 24." },
    { q: "The perimeter of the 3-4-5 triangle is:", a: "12", b: "7", c: "60", d: "25", ans: "A", why: "3 + 4 + 5 = 12." },
    { q: "The area of a right triangle with legs 6 cm and 8 cm is:", a: "24 cm²", b: "48 cm²", c: "14 cm²", d: "100 cm²", ans: "A", why: "Area = ½ × 6 × 8 = 24 cm²." },
    { q: "A square has side 6 cm. Its diagonal is:", a: "6√2 cm", b: "12 cm", c: "6 cm", d: "3√2 cm", ans: "A", why: "Diagonal² = 36 + 36 = 72, so the diagonal is 6√2." },
    { q: "Is (15, 20, 25) a Baudhāyana triple?", a: "Yes, it is (3, 4, 5) scaled by 5", b: "No", c: "Only primitive", d: "Cannot be decided", ans: "A", why: "225 + 400 = 625 = 25²." },
    { q: "Which of these is a primitive triple?", a: "(8, 15, 17)", b: "(6, 8, 10)", c: "(9, 12, 15)", d: "(12, 16, 20)", ans: "A", why: "8, 15 and 17 share no common factor greater than 1." },
    { q: "The sum of the first n odd numbers is:", a: "n²", b: "2n", c: "n(n + 1)", d: "2n²", ans: "A", why: "1 + 3 + 5 + … + (2n − 1) = n²." },
    { q: "Since 9 is the 5th odd number and 9 = 3², the triple obtained is:", a: "(4, 3, 5)", b: "(3, 4, 6)", c: "(5, 12, 13)", d: "(9, 12, 15)", ans: "A", why: "(n − 1)² + (2n − 1) = n² with n = 5 gives 4² + 3² = 5²." },
    { q: "Since 25 is the 13th odd number, the triple obtained is:", a: "(12, 5, 13)", b: "(5, 12, 14)", c: "(25, 12, 13)", d: "(10, 24, 26)", ans: "A", why: "With n = 13, (13 − 1)² + 25 = 169 gives 12² + 5² = 13²." },
    { q: "A rectangle is 8 cm by 6 cm. Its diagonal is:", a: "10 cm", b: "14 cm", c: "12 cm", d: "48 cm", ans: "A", why: "The diagonal forms a right triangle: 64 + 36 = 100." },
    { q: "If the legs of a right triangle are doubled, the hypotenuse:", a: "doubles", b: "becomes four times", c: "stays the same", d: "becomes half", ans: "A", why: "(2a)² + (2b)² = 4(a² + b²), so the hypotenuse becomes 2c." },
  ]),

  quiz("hard", "Hard level: missing sides, primitives and applications", [
    { q: "A right triangle has legs 20 and 21. Its hypotenuse is:", a: "29", b: "41", c: "31", d: "420", ans: "A", why: "400 + 441 = 841, so the hypotenuse is 29." },
    { q: "A right triangle has legs 12 and 35. Its hypotenuse is:", a: "37", b: "47", c: "43", d: "39", ans: "A", why: "144 + 1225 = 1369 = 37²." },
    { q: "A right triangle has legs 15 and 36. Its hypotenuse is:", a: "39", b: "41", c: "51", d: "45", ans: "A", why: "225 + 1296 = 1521 = 39²." },
    { q: "An isosceles right triangle has hypotenuse 12. Each equal side is:", a: "6√2", b: "6", c: "12√2", d: "3√2", ans: "A", why: "2a² = 144, so a² = 72 and a = 6√2." },
    { q: "A right triangle has hypotenuse 41 and one leg 9. The other leg is:", a: "40", b: "32", c: "45", d: "36", ans: "A", why: "b² = 1681 − 81 = 1600, so b = 40." },
    { q: "A right triangle has hypotenuse 29 and one leg 21. The other leg is:", a: "20", b: "22", c: "18", d: "24", ans: "A", why: "b² = 841 − 441 = 400, so b = 20." },
    { q: "Is (11, 60, 61) a Baudhāyana triple?", a: "Yes", b: "No", c: "Only after scaling", d: "Cannot be decided", ans: "A", why: "121 + 3600 = 3721 = 61²." },
    { q: "A square has diagonal 10 cm. Its area is:", a: "50 cm²", b: "100 cm²", c: "25 cm²", d: "200 cm²", ans: "A", why: "2a² = 100, so a² = 50 cm²." },
    { q: "A square of area 18 cm² has a square drawn on its diagonal. The new square's area is:", a: "36 cm²", b: "18 cm²", c: "9 cm²", d: "72 cm²", ans: "A", why: "The square on the diagonal has double the area." },
    { q: "A ladder 13 m long reaches a wall with its foot 5 m away. The height reached is:", a: "12 m", b: "8 m", c: "14 m", d: "18 m", ans: "A", why: "h² = 169 − 25 = 144, so h = 12 m." },
    { q: "Since 49 is the 25th odd number and 49 = 7², the triple obtained is:", a: "(24, 7, 25)", b: "(25, 7, 26)", c: "(7, 24, 26)", d: "(24, 25, 7)", ans: "A", why: "With n = 25, (n − 1)² + 49 = 625 gives 24² + 7² = 25²." },
    { q: "Which of these is a primitive triple?", a: "(7, 24, 25)", b: "(10, 24, 26)", c: "(14, 48, 50)", d: "(21, 28, 35)", ans: "A", why: "7, 24 and 25 have no common factor greater than 1." },
    { q: "(8, 15, 17) scaled by 3 gives:", a: "(24, 45, 51)", b: "(11, 18, 20)", c: "(24, 40, 48)", d: "(16, 30, 34)", ans: "A", why: "Multiplying each term by 3 gives 24, 45 and 51." },
    { q: "Is (1, 1, √2) a Baudhāyana triple?", a: "No, because the numbers are not all integers", b: "Yes", c: "Only when scaled", d: "Only if √2 is rounded", ans: "A", why: "A Baudhāyana triple consists of integers." },
    { q: "A right triangle has hypotenuse 5 and one leg 4. Its area is:", a: "6", b: "10", c: "12", d: "20", ans: "A", why: "The other leg is 3, so the area is ½ × 3 × 4 = 6." },
    { q: "A square has side 9 cm. Its diagonal is:", a: "9√2 cm", b: "18 cm", c: "9 cm", d: "4.5√2 cm", ans: "A", why: "Diagonal² = 81 + 81 = 162, so the diagonal is 9√2." },
    { q: "(20, 48, 52) is a scaled version of:", a: "(5, 12, 13)", b: "(3, 4, 5)", c: "(8, 15, 17)", d: "(7, 24, 25)", ans: "A", why: "Each term is 4 times the corresponding term of (5, 12, 13)." },
    { q: "The hypotenuse of a right triangle is 17 and one leg is 8. The other leg is:", a: "15", b: "9", c: "13", d: "12", ans: "A", why: "b² = 289 − 64 = 225, so b = 15." },
    { q: "A right triangle has legs 9 and 40. Its hypotenuse is:", a: "41", b: "49", c: "45", d: "43", ans: "A", why: "81 + 1600 = 1681 = 41²." },
    { q: "If (a, b, c) is a Baudhāyana triple and k is a positive integer, then (ka, kb, kc) is:", a: "also a Baudhāyana triple", b: "never a triple", c: "a triple only when k = 1", d: "a triple only when k is even", ans: "A", why: "(ka)² + (kb)² = k²(a² + b²) = (kc)², so scaling preserves the relation." },
  ]),
];
