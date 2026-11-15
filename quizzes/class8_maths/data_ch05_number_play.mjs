// Class 8 Mathematics — Ganita Prakash Part I, Chapter 5: Number Play
// 3 quizzes (easy / medium / hard), 20 questions each, 20 minutes.

const chapter = "Number Play";
const book = "Ganita Prakash Part I";
const chapterNumber = 5;

const quiz = (level, blurb, questions) => ({
  book, chapter, chapterNumber, level,
  quizTitle: `Class 8 Maths: Number Play (${level[0].toUpperCase()}${level.slice(1)} Level)`,
  description: `NCERT Class 8 Ganita Prakash, Part I, Chapter 5 — Number Play. ${blurb} (20 questions, 20 minutes)`,
  durationMinutes: 20,
  questions,
});

export default [
  quiz("easy", "Easy level: parity and divisibility shortcuts", [
    { q: "The sum of two even numbers is always:", a: "even", b: "odd", c: "prime", d: "a multiple of 3", ans: "A", why: "Even + even = even, because both have 2 as a factor." },
    { q: "The sum of two odd numbers is always:", a: "even", b: "odd", c: "prime", d: "a multiple of 5", ans: "A", why: "odd + odd = even, as each odd number is one more than an even number." },
    { q: "The sum of an odd and an even number is always:", a: "odd", b: "even", c: "zero", d: "a multiple of 4", ans: "A", why: "odd + even = odd." },
    { q: "A number is divisible by 10 if its units digit is:", a: "0", b: "5", c: "2", d: "any digit", ans: "A", why: "All place values except the units place are multiples of 10." },
    { q: "A number is divisible by 5 if its units digit is:", a: "0 or 5", b: "only 0", c: "only 5", d: "even", ans: "A", why: "Multiples of 5 always end in 0 or 5." },
    { q: "A number is divisible by 2 if its units digit is:", a: "even", b: "odd", c: "0 only", d: "5", ans: "A", why: "An even units digit makes the whole number even." },
    { q: "A number is divisible by 4 if:", a: "its last two digits form a multiple of 4", b: "its digit sum is divisible by 4", c: "its units digit is 4", d: "it ends in 0", ans: "A", why: "100 is divisible by 4, so only the last two digits matter." },
    { q: "A number is divisible by 8 if:", a: "its last three digits form a multiple of 8", b: "its digit sum is divisible by 8", c: "it is even", d: "it ends in 8", ans: "A", why: "1000 is divisible by 8, so the last three digits decide." },
    { q: "A number is divisible by 9 if:", a: "the sum of its digits is divisible by 9", b: "its units digit is 9", c: "it is odd", d: "it ends in 0", ans: "A", why: "Every power of 10 leaves remainder 1, so the digit sum decides." },
    { q: "A number is divisible by 3 if:", a: "the sum of its digits is divisible by 3", b: "its units digit is 3", c: "the number is even", d: "it ends in 9", ans: "A", why: "The remainder of a number mod 3 equals the remainder of its digit sum." },
    { q: "A number is divisible by 11 if:", a: "the difference of alternate digit sums is a multiple of 11", b: "its digit sum is 11", c: "it ends in 11", d: "it has 11 digits", ans: "A", why: "Powers of 10 alternate between remainder 1 and −1 mod 11." },
    { q: "Zero is:", a: "an even number", b: "an odd number", c: "neither even nor odd", d: "a prime", ans: "A", why: "0 has 2 as a factor and leaves remainder 0 on division by 2." },
    { q: "The expression 4m + 2q is always:", a: "even", b: "odd", c: "positive", d: "a multiple of 3", ans: "A", why: "It equals 2(2m + q), so 2 is a factor." },
    { q: "The sum of two consecutive counting numbers is always:", a: "odd", b: "even", c: "prime", d: "a multiple of 4", ans: "A", why: "One is even and the other odd, so their sum is odd." },
    { q: "Every odd number can be written as:", a: "the sum of two consecutive numbers", b: "the sum of two even numbers", c: "a multiple of 4", d: "the square of an even number", ans: "A", why: "For example 7 = 3 + 4 and 9 = 4 + 5." },
    { q: "999 is divisible by:", a: "9", b: "11", c: "7", d: "8", ans: "A", why: "9 + 9 + 9 = 27, which is divisible by 9." },
    { q: "In the number 4075, the units digit a is:", a: "5", b: "7", c: "0", d: "4", ans: "A", why: "The rightmost digit 5 is the units digit." },
    { q: "100 divided by 9 leaves remainder:", a: "1", b: "0", c: "9", d: "10", ans: "A", why: "100 = 9 × 11 + 1." },
    { q: "Any multiple of 10 divided by 9 leaves the same remainder as:", a: "the number of tens", b: "the number of units", c: "zero", d: "the number of hundreds", ans: "A", why: "For example 70 ÷ 9 leaves remainder 7, the number of tens." },
    { q: "A number divisible by 12 is also divisible by:", a: "all factors of 12", b: "only 12", c: "no other number", d: "34", ans: "A", why: "If A is divisible by k, it is divisible by every factor of k." },
  ]),

  quiz("medium", "Medium level: applying divisibility rules", [
    { q: "The remainder when 427 is divided by 9 is:", a: "4", b: "3", c: "1", d: "7", ans: "A", why: "4 + 2 + 7 = 13, and 13 leaves remainder 4." },
    { q: "The remainder when 1234 is divided by 9 is:", a: "1", b: "2", c: "4", d: "7", ans: "A", why: "1 + 2 + 3 + 4 = 10, and 10 leaves remainder 1." },
    { q: "Which of these is divisible by 3?", a: "123", b: "124", c: "125", d: "122", ans: "A", why: "1 + 2 + 3 = 6, which is divisible by 3." },
    { q: "Which of these is divisible by 4?", a: "1324", b: "1326", c: "1330", d: "1335", ans: "A", why: "The last two digits 24 form a multiple of 4." },
    { q: "Is 3,28,105 divisible by 11?", a: "No, the difference is 3", b: "Yes, exactly", c: "Yes, remainder 1", d: "Cannot be decided", ans: "A", why: "Alternate sums 8 and 11 differ by 3, which is not a multiple of 11." },
    { q: "Is 462 divisible by 11?", a: "Yes", b: "No", c: "Only by 22", d: "Only by 3", ans: "A", why: "4 − 6 + 2 = 0, a multiple of 11." },
    { q: "Is 4568 divisible by 8?", a: "Yes", b: "No", c: "Only if divided by 4", d: "Cannot be decided", ans: "A", why: "568 = 8 × 71, so the whole number is divisible by 8." },
    { q: "If a number is divisible by 9 and by 4, it is definitely divisible by:", a: "36", b: "13", c: "24", d: "72", ans: "A", why: "The number must be divisible by LCM(9, 4) = 36." },
    { q: "If a number is divisible by 6 and by 4, it is definitely divisible by:", a: "12", b: "24", c: "10", d: "36", ans: "A", why: "LCM(6, 4) = 12, so divisibility by 24 is not guaranteed." },
    { q: "42 is divisible by 7. Which of these also divides 42?", a: "14", b: "28", c: "21", d: "35", ans: "A", why: "42 = 7 × 6 = 14 × 3; 28 is not a factor of 42." },
    { q: "The digit sum of 999 is:", a: "27", b: "9", c: "18", d: "36", ans: "A", why: "9 + 9 + 9 = 27." },
    { q: "The remainder when 427 is divided by 3 is:", a: "1", b: "2", c: "0", d: "4", ans: "A", why: "4 + 2 + 7 = 13, and 13 leaves remainder 1 on division by 3." },
    { q: "Why is 2(2m + q) always even?", a: "It has 2 as a factor", b: "m and q are even", c: "It is a square", d: "It is a multiple of 3", ans: "A", why: "A product containing the factor 2 is always even." },
    { q: "Is x² + 2 always even for integer x?", a: "No", b: "Yes", c: "Only for positive x", d: "Only for even x", ans: "A", why: "If x is odd, x² is odd and x² + 2 is odd (e.g. x = 3 gives 11)." },
    { q: "A 5-digit number edcba equals:", a: "e × 10000 + d × 1000 + c × 100 + b × 10 + a", b: "e + d + c + b + a", c: "e × 1000 + d × 100 + c × 10 + b + a", d: "5 × e × d × c × b × a", ans: "A", why: "Each digit is multiplied by its place value." },
    { q: "Is 9135 divisible by 9?", a: "Yes", b: "No", c: "Only by 3", d: "Only by 5", ans: "A", why: "9 + 1 + 3 + 5 = 18, which is divisible by 9." },
    { q: "1001 equals:", a: "7 × 11 × 13", b: "11 × 91", c: "13 × 77", d: "7 × 143", ans: "A", why: "1001 = 7 × 11 × 13; the other options give different products." },
    { q: "Two even numbers add to a multiple of 4 only when:", a: "both are multiples of 4 or both leave remainder 2", b: "both are odd", c: "one is a multiple of 4", d: "always", ans: "A", why: "Remainders mod 4 must add to 0 or 4, so both types must match." },
    { q: "The digit sum of a number, reduced repeatedly to one digit, gives its remainder on division by:", a: "9 (with 9 standing for 0)", b: "11", c: "7", d: "5", ans: "A", why: "This is the method of casting out nines." },
    { q: "If a number is divisible by 7, then every multiple of that number is divisible by:", a: "7", b: "14", c: "28", d: "49", ans: "A", why: "Multiples of a multiple of 7 are themselves multiples of 7." },
  ]),

  quiz("hard", "Hard level: remainders, codes and reasoning", [
    { q: "Find the digit x so that 3x45 is divisible by 9.", a: "6", b: "3", c: "9", d: "0", ans: "A", why: "3 + x + 4 + 5 = 12 + x must be a multiple of 9, so x = 6." },
    { q: "The smallest digit d for which 5d26 is divisible by 3 is:", a: "2", b: "1", c: "3", d: "0", ans: "A", why: "5 + d + 2 + 6 = 13 + d; divisibility by 3 needs d = 2, 5 or 8, so the smallest is 2." },
    { q: "The remainder when 10⁶ is divided by 9 is:", a: "1", b: "0", c: "3", d: "6", ans: "A", why: "Every power of 10 leaves remainder 1 on division by 9." },
    { q: "The remainder when 1000 is divided by 11 is:", a: "10", b: "1", c: "0", d: "9", ans: "A", why: "1000 = 11 × 90 + 10." },
    { q: "The remainder when 1234 is divided by 11 is:", a: "2", b: "5", c: "9", d: "7", ans: "A", why: "11 × 112 = 1232, so 1234 = 11 × 112 + 2 and the remainder is 2." },
    { q: "A two-digit number ab plus its reverse ba is always a multiple of:", a: "11", b: "9", c: "7", d: "13", ans: "A", why: "10a + b + 10b + a = 11(a + b)." },
    { q: "If a number is divisible by both 3 and 5, it must be divisible by:", a: "15", b: "30", c: "45", d: "8", ans: "A", why: "LCM(3, 5) = 15." },
    { q: "If a number is divisible by both 6 and 10, it must be divisible by:", a: "30", b: "60", c: "16", d: "90", ans: "A", why: "LCM(6, 10) = 30, so 60 is not guaranteed." },
    { q: "In the puzzle AB + BA = 121, the sum of the digits A + B must be:", a: "11", b: "12", c: "10", d: "9", ans: "A", why: "The sum equals 11(A + B), so A + B = 11." },
    { q: "The product of two odd numbers is always:", a: "odd", b: "even", c: "a multiple of 4", d: "prime", ans: "A", why: "An odd product needs an odd factor 2, which two odd numbers cannot supply." },
    { q: "The sum of any three consecutive counting numbers is always divisible by:", a: "3", b: "2", c: "6", d: "9", ans: "A", why: "n + (n + 1) + (n + 2) = 3(n + 1)." },
    { q: "If n is odd, then n² is:", a: "odd", b: "even", c: "a multiple of 4", d: "always prime", ans: "A", why: "odd × odd = odd, for example 5² = 25." },
    { q: "Any number whose digits are only 0s and 9s is always divisible by:", a: "9", b: "11", c: "7", d: "8", ans: "A", why: "Each term in the expanded form is a multiple of 9." },
    { q: "A four-digit number abba is always divisible by:", a: "11", b: "9", c: "4", d: "8", ans: "A", why: "a − b + b − a = 0, a multiple of 11." },
    { q: "The last digit of 3,28,105 tells us it is:", a: "divisible by 5 but not by 2", b: "divisible by 2 and 5", c: "divisible by neither", d: "divisible by 4", ans: "A", why: "It ends in 5, so 5 divides it; an odd units digit means 2 does not." },
    { q: "If a number A is divisible by 8, then A is divisible by:", a: "2 and 4", b: "3", c: "7", d: "16", ans: "A", why: "2 and 4 are factors of 8." },
    { q: "The remainder of 27 × 13 = 351 can be checked by casting out nines because 351 has digit sum:", a: "9", b: "8", c: "7", d: "6", ans: "A", why: "3 + 5 + 1 = 9, consistent with 9 × 4 = 36 → 9 in the check." },
    { q: "Which statement is false?", a: "If a number is not divisible by 18, it is not divisible by 9", b: "If a number is divisible by 9 and 4, it is divisible by 36", c: "The sum of a multiple of 6 and a multiple of 9 is a multiple of 3", d: "If a number is divisible by 8, so is every multiple of it", ans: "A", why: "9 divides 27, but 27 is not divisible by 18." },
    { q: "A number leaves remainder 2 on division by 4. It is:", a: "even but not a multiple of 4", b: "odd", c: "a multiple of 4", d: "a multiple of 8", ans: "A", why: "Remainder 2 makes it even, but remainder 0 is needed for a multiple of 4." },
    { q: "If the digit sum of a number is 37, the number is:", a: "not divisible by 3 or 9", b: "divisible by 9", c: "divisible by 3", d: "divisible by 11", ans: "A", why: "37 leaves remainder 1 on division by 3 and by 9, so neither divides the number." },
  ]),
];
