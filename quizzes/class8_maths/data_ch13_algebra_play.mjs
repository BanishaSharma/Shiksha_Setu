// Class 8 Mathematics — Ganita Prakash Part II, Chapter 13: Algebra Play
// 3 quizzes (easy / medium / hard), 20 questions each, 20 minutes.

const chapter = "Algebra Play";
const book = "Ganita Prakash Part II";
const chapterNumber = 13;

const quiz = (level, blurb, questions) => ({
  book, chapter, chapterNumber, level,
  quizTitle: `Class 8 Maths: Algebra Play (${level[0].toUpperCase()}${level.slice(1)} Level)`,
  description: `NCERT Class 8 Ganita Prakash, Part II, Chapter 13 — Algebra Play. ${blurb} (20 questions, 20 minutes)`,
  durationMinutes: 20,
  questions,
});

export default [
  quiz("easy", "Easy level: number tricks and pyramid rules", [
    { q: "In a number pyramid, each number is:", a: "the sum of the two numbers directly below it", b: "the difference of the two below", c: "the product of the two below", d: "always 1", ans: "A", why: "The pyramid rule adds the two numbers in the row below." },
    { q: "Think of a number x, double it, add 4, divide by 2, subtract x. The result is:", a: "2", b: "x", c: "4", d: "0", ans: "A", why: "(2x + 4) ÷ 2 − x = x + 2 − x = 2." },
    { q: "A calendar 2 × 2 grid has numbers n, n + 1, n + 7, n + 8. Their sum is:", a: "4n + 16", b: "4n + 8", c: "2n + 16", d: "4n", ans: "A", why: "Adding the four entries gives 4n + 16." },
    { q: "In algebra, an unknown number is usually represented by:", a: "a letter-number such as x", b: "a square", c: "a question mark only", d: "a fraction", ans: "A", why: "Letter-numbers stand for unknown or variable values." },
    { q: "In the Virahāṅka-Fibonacci sequence 1, 2, 3, 5, …, each term is:", a: "the sum of the two previous terms", b: "double the previous term", c: "the previous term plus 1", d: "a prime number", ans: "A", why: "1 + 2 = 3, 2 + 3 = 5, and so on." },
    { q: "The next term after 5, 8 in the Virahāṅka-Fibonacci sequence is:", a: "13", b: "11", c: "16", d: "10", ans: "A", why: "5 + 8 = 13." },
    { q: "A two-row pyramid has bottom numbers 1 and 2. The top is:", a: "3", b: "2", c: "1", d: "12", ans: "A", why: "The top is the sum 1 + 2 = 3." },
    { q: "A two-row pyramid has bottom numbers 3 and 4. The top is:", a: "7", b: "12", c: "1", d: "34", ans: "A", why: "3 + 4 = 7." },
    { q: "For two numbers with a fixed sum, the product is largest when they are:", a: "as close as possible", b: "as far apart as possible", c: "equal to zero", d: "both odd", ans: "A", why: "Balanced numbers give the largest product." },
    { q: "The largest product of two whole numbers with sum 10 is:", a: "25", b: "24", c: "30", d: "16", ans: "A", why: "5 × 5 = 25 is the maximum." },
    { q: "The largest product of two whole numbers with sum 12 is:", a: "36", b: "35", c: "32", d: "40", ans: "A", why: "6 × 6 = 36." },
    { q: "Divisibility by 9 is tested by:", a: "the sum of the digits", b: "the units digit", c: "the number of digits", d: "the product of digits", ans: "A", why: "A number is divisible by 9 exactly when its digit sum is." },
    { q: "Divisibility by 3 is tested by:", a: "the sum of the digits", b: "the units digit", c: "the last two digits", d: "the first digit", ans: "A", why: "Powers of 10 leave remainder 1 on division by 3." },
    { q: "If the number thought of is x, doubling it gives:", a: "2x", b: "x + 2", c: "x²", d: "x/2", ans: "A", why: "Doubling means multiplying by 2." },
    { q: "A pyramid with three rows and bottom 1, 2, 3 has top:", a: "8", b: "6", c: "9", d: "5", ans: "A", why: "The middle row is 3 and 5, so the top is 8." },
    { q: "In a three-row pyramid with bottom a, b, c, the top is:", a: "a + 2b + c", b: "a + b + c", c: "2a + b + c", d: "abc", ans: "A", why: "The middle row is a + b and b + c, whose sum is a + 2b + c." },
    { q: "A trick ends with '(6x) ÷ 6' after starting with x. The result is:", a: "x", b: "6", c: "0", d: "1", ans: "A", why: "Multiplying and then dividing by 6 returns x." },
    { q: "Calendar numbers in a 2 × 2 grid differ by 1 across and by:", a: "7 down", b: "2 down", c: "5 down", d: "10 down", ans: "A", why: "Each week adds 7 to the date." },
    { q: "The product of two numbers with sum 8 is largest when the numbers are:", a: "4 and 4", b: "1 and 7", c: "2 and 6", d: "3 and 5", ans: "A", why: "4 × 4 = 16 is larger than 7, 12 and 15." },
    { q: "Algebra helps to explain number tricks because it:", a: "shows the expression simplifies to a constant", b: "makes numbers larger", c: "removes all variables", d: "avoids arithmetic", ans: "A", why: "The letter-number cancels out, proving the trick always works." },
  ]),

  quiz("medium", "Medium level: pyramid totals and calendar grids", [
    { q: "A three-row pyramid has bottom 1, 2, 3. The middle row is:", a: "3 and 5", b: "2 and 3", c: "4 and 6", d: "1 and 5", ans: "A", why: "1 + 2 = 3 and 2 + 3 = 5." },
    { q: "A three-row pyramid with bottom 2, 5, 1 has top:", a: "13", b: "8", c: "9", d: "16", ans: "A", why: "2 + 2 × 5 + 1 = 13." },
    { q: "A four-row pyramid with bottom a, b, c, d has top:", a: "a + 3b + 3c + d", b: "a + b + c + d", c: "a + 2b + 2c + d", d: "4abcd", ans: "A", why: "The coefficients 1, 3, 3, 1 appear in a four-row pyramid." },
    { q: "A four-row pyramid has bottom 1, 2, 3, 4. The top is:", a: "20", b: "10", c: "24", d: "16", ans: "A", why: "1 + 3 × 2 + 3 × 3 + 4 = 20." },
    { q: "Think of x, multiply by 3, add 6, divide by 3, subtract x. The result is:", a: "2", b: "3", c: "6", d: "x", ans: "A", why: "(3x + 6) ÷ 3 − x = x + 2 − x = 2." },
    { q: "A 2 × 2 calendar grid has sum 60. Its top-left number is:", a: "11", b: "10", c: "12", d: "14", ans: "A", why: "4n + 16 = 60 gives n = 11." },
    { q: "A 2 × 2 calendar grid with top-left 11 contains:", a: "11, 12, 18, 19", b: "11, 12, 17, 18", c: "11, 13, 18, 20", d: "10, 11, 17, 18", ans: "A", why: "The entries are n, n + 1, n + 7, n + 8." },
    { q: "The largest product of two whole numbers with sum 20 is:", a: "100", b: "96", c: "99", d: "84", ans: "A", why: "10 × 10 = 100." },
    { q: "The largest product of three whole numbers with sum 9 is:", a: "27", b: "24", c: "36", d: "18", ans: "A", why: "3 × 3 × 3 = 27." },
    { q: "The next Virahāṅka-Fibonacci term after 8 and 13 is:", a: "21", b: "18", c: "24", d: "26", ans: "A", why: "8 + 13 = 21." },
    { q: "The sum of the four numbers in any 2 × 2 calendar grid is always:", a: "even", b: "odd", c: "prime", d: "a multiple of 3", ans: "A", why: "The sum 4n + 16 is always even." },
    { q: "A three-row pyramid has bottom 4, 0, 7. The top is:", a: "11", b: "11.5", c: "7", d: "15", ans: "A", why: "4 + 0 = 4 and 0 + 7 = 7, so the top is 11." },
    { q: "A trick that multiplies x by 5, adds 10 and divides by 5 gives:", a: "x + 2", b: "x + 10", c: "5x + 2", d: "2x", ans: "A", why: "(5x + 10) ÷ 5 = x + 2." },
    { q: "The coefficients in a four-row pyramid from bottom to top are:", a: "1, 3, 3, 1", b: "1, 2, 1", c: "1, 4, 6, 4", d: "1, 1, 1, 1", ans: "A", why: "Adding repeatedly gives 1, 3, 3, 1 like Pascal's triangle." },
    { q: "Divisibility by 11 uses:", a: "the difference of alternate digit sums", b: "the digit sum", c: "the units digit", d: "the last two digits", ans: "A", why: "Powers of 10 alternate remainder 1 and −1 mod 11." },
    { q: "A 2 × 2 calendar grid has top-left n. The number below it is:", a: "n + 7", b: "n + 1", c: "n + 8", d: "n + 14", ans: "A", why: "Moving down one row adds 7 days." },
    { q: "In a five-row pyramid filled with 1s at the bottom, the top is:", a: "16", b: "8", c: "5", d: "32", ans: "A", why: "The row of 1, 4, 6, 4, 1 adds to 16." },
    { q: "A three-row pyramid has bottom 1, 3, 5. The top is:", a: "12", b: "9", c: "10", d: "13", ans: "A", why: "1 + 2 × 3 + 5 = 12." },
    { q: "A number trick works for every starting value because:", a: "the letter-number cancels out completely", b: "the numbers are all even", c: "the trick avoids multiplication", d: "the result depends on x", ans: "A", why: "When x cancels, the final value is constant." },
    { q: "For a fixed sum, moving two numbers closer together makes their product:", a: "larger", b: "smaller", c: "unchanged", d: "zero", ans: "A", why: "The product is maximum when the numbers are equal." },
  ]),

  quiz("hard", "Hard level: Pascal coefficients and algebraic proofs", [
    { q: "The coefficients in a five-row pyramid from bottom to top are:", a: "1, 4, 6, 4, 1", b: "1, 3, 3, 1", c: "1, 5, 10, 10, 5", d: "1, 4, 8, 4, 1", ans: "A", why: "Repeated addition gives the row 1, 4, 6, 4, 1." },
    { q: "A five-row pyramid has bottom 1, 1, 1, 1, 1. The top is:", a: "16", b: "5", c: "8", d: "32", ans: "A", why: "The coefficients add to 16." },
    { q: "A six-row pyramid filled with 1s at the bottom has top:", a: "32", b: "16", c: "64", d: "20", ans: "A", why: "The sum of the coefficients 1, 5, 10, 10, 5, 1 is 32." },
    { q: "A pyramid with bottom 2, 4, 6, 8 has top:", a: "40", b: "20", c: "36", d: "48", ans: "A", why: "2 + 3 × 4 + 3 × 6 + 8 = 40." },
    { q: "A 2 × 2 calendar grid has sum 48. Its top-left number is:", a: "8", b: "9", c: "10", d: "12", ans: "A", why: "4n + 16 = 48 gives n = 8." },
    { q: "A 2 × 2 calendar grid has sum 100. Its bottom-right number is:", a: "29", b: "28", c: "30", d: "27", ans: "A", why: "n = 21, so bottom-right = n + 8 = 29." },
    { q: "The sum of a 2 × 2 calendar grid is always a multiple of:", a: "4", b: "3", c: "5", d: "7", ans: "A", why: "The sum is 4n + 16 = 4(n + 4)." },
    { q: "The largest product of three whole numbers with sum 24 is:", a: "512", b: "504", c: "576", d: "480", ans: "A", why: "8 × 8 × 8 = 512." },
    { q: "The largest product of two whole numbers with sum 30 is:", a: "225", b: "224", c: "216", d: "200", ans: "A", why: "15 × 15 = 225." },
    { q: "Think of x, add 2, multiply by 4, subtract 8, divide by 4. The result is:", a: "x", b: "x + 2", c: "4x", d: "2", ans: "A", why: "(4x + 8 − 8) ÷ 4 = x." },
    { q: "The expression (x + 2)(x − 2) + 4 simplifies to:", a: "x²", b: "x² + 4", c: "x² − 4", d: "2x", ans: "A", why: "(x + 2)(x − 2) = x² − 4, and adding 4 gives x²." },
    { q: "For any number x, (3x + 12) ÷ 3 − x equals:", a: "4", b: "3", c: "12", d: "x", ans: "A", why: "3x ÷ 3 + 4 − x = 4." },
    { q: "A three-row pyramid has bottom 5, 3, 2. The top is:", a: "13", b: "10", c: "18", d: "15", ans: "A", why: "5 + 2 × 3 + 2 = 13." },
    { q: "In a four-row pyramid, the weight of each bottom value from left to right is:", a: "1, 3, 3, 1", b: "1, 2, 2, 1", c: "1, 4, 1, 4", d: "equal", ans: "A", why: "The number of routes to the top gives these coefficients." },
    { q: "A 3 × 3 calendar block with top-left n has sum:", a: "9n + 72", b: "9n", c: "9n + 36", d: "3n + 72", ans: "A", why: "Summing n + i + 7j over i, j = 0, 1, 2 gives 9n + 72." },
    { q: "The sum of a 3 × 3 calendar block is always divisible by:", a: "9", b: "5", c: "7", d: "11", ans: "A", why: "9n + 72 = 9(n + 8)." },
    { q: "The largest product of two whole numbers with sum 15 is:", a: "56", b: "54", c: "50", d: "60", ans: "A", why: "7 × 8 = 56 is the best whole-number split." },
    { q: "The largest product of four whole numbers with sum 10 is:", a: "36", b: "24", c: "30", d: "40", ans: "A", why: "3 × 3 × 2 × 2 = 36." },
    { q: "A number pyramid with bottom a, b, c, d, e has top coefficients:", a: "1, 4, 6, 4, 1", b: "1, 2, 4, 2, 1", c: "1, 5, 5, 1", d: "all 1", ans: "A", why: "Five bottom entries produce the row 1, 4, 6, 4, 1." },
    { q: "If a trick's final expression is 7 regardless of x, the trick works because:", a: "all terms containing x cancel", b: "x is always 7", c: "the numbers are chosen randomly", d: "division is not used", ans: "A", why: "The variable disappears, leaving a constant." },
  ]),
];
