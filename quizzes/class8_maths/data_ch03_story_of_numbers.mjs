// Class 8 Mathematics — Ganita Prakash Part I, Chapter 3: A Story of Numbers
// 3 quizzes (easy / medium / hard), 20 questions each, 20 minutes.

const chapter = "A Story of Numbers";
const book = "Ganita Prakash Part I";
const chapterNumber = 3;

const quiz = (level, blurb, questions) => ({
  book, chapter, chapterNumber, level,
  quizTitle: `Class 8 Maths: A Story of Numbers (${level[0].toUpperCase()}${level.slice(1)} Level)`,
  description: `NCERT Class 8 Ganita Prakash, Part I, Chapter 3 — A Story of Numbers. ${blurb} (20 questions, 20 minutes)`,
  durationMinutes: 20,
  questions,
});

export default [
  quiz("easy", "Easy level: history of numerals, bases and place value", [
    { q: "How many digits does the Hindu number system we use today have?", a: "10", b: "9", c: "12", d: "60", ans: "A", why: "It uses the ten digits 0 to 9, including zero." },
    { q: "Who codified zero as a number with arithmetic rules in 628 CE?", a: "Brahmagupta", b: "Aryabhata", c: "Fibonacci", d: "Al-Kindi", ans: "A", why: "Brahmagupta did this in his work Brāhmasphuṭasiddhānta." },
    { q: "In the Bakhshali manuscript, zero was written as:", a: "a dot", b: "a circle", c: "a dash", d: "a cross", ans: "A", why: "The earliest known use of ten digits wrote zero as a dot." },
    { q: "The Mesopotamian number system had base:", a: "10", b: "20", c: "60", d: "5", ans: "C", why: "The Mesopotamian (Babylonian) system used base 60." },
    { q: "The Mayan placeholder symbol for zero looked like a:", a: "seashell", b: "dot", c: "line", d: "triangle", ans: "A", why: "The Maya used a shell-like symbol as a placeholder for zero." },
    { q: "Which symbol is completely absent from Roman numerals?", a: "Zero", b: "One", c: "Five", d: "Ten", ans: "A", why: "Roman numerals are a fixed-value system with no symbol for zero." },
    { q: "The Egyptian number system was based on:", a: "10", b: "60", c: "20", d: "2", ans: "A", why: "Egypt used a base-10 system, also called the decimal system." },
    { q: "Which of these is a place value system?", a: "Hindu number system", b: "Roman numerals", c: "Egyptian numerals", d: "Tally marks", ans: "A", why: "In the Hindu system the position of a digit decides its value." },
    { q: "The numerals we use today originated in:", a: "India", b: "Egypt", c: "Greece", d: "Rome", ans: "A", why: "The Hindu/Indian number system developed in India about 2000 years ago." },
    { q: "Aryabhata's famous work of 499 CE is the:", a: "Āryabhaṭīya", b: "Brāhmasphuṭasiddhānta", c: "Bakhshali manuscript", d: "Yajurveda Samhita", ans: "A", why: "Aryabhata explained and used the Indian system of ten symbols in the Āryabhaṭīya." },
    { q: "The word 'algorithm' comes from the name of:", a: "Al-Khwārizmī", b: "Fibonacci", c: "Brahmagupta", d: "Laplace", ans: "A", why: "Al-Khwārizmī popularised Hindu numerals in the Arab world." },
    { q: "Which Italian mathematician argued that Europe should adopt Indian numerals?", a: "Fibonacci", b: "Galileo", c: "Pythagoras", d: "Euclid", ans: "A", why: "Fibonacci made the case for Indian numerals around 1200 CE." },
    { q: "The binary number system has base:", a: "2", b: "5", c: "10", d: "8", ans: "A", why: "Binary uses only two digits, 0 and 1." },
    { q: "In 1729, the digit 7 has place value:", a: "700", b: "7", c: "70", d: "7000", ans: "A", why: "7 is in the hundreds place, so its value is 7 × 100 = 700." },
    { q: "Landmark numbers in our decimal system are powers of:", a: "10", b: "2", c: "5", d: "60", ans: "A", why: "The decimal system builds on 1, 10, 100, 1000, and so on." },
    { q: "Which property of zero did Indian mathematicians use in arithmetic?", a: "0 × any number = 0", b: "0 ÷ 0 = 1", c: "0 is the largest digit", d: "0 cannot be written", ans: "A", why: "Zero times any number is zero; such rules were used by Aryabhata and codified by Brahmagupta." },
    { q: "A major defect of the Mesopotamian system was that it:", a: "had no symbol for zero", b: "used only two symbols", c: "could not write 60", d: "had no place value at all", ans: "A", why: "Without a zero placeholder, numbers could be ambiguous." },
    { q: "A base-5 system needs how many different digit symbols?", a: "5", b: "4", c: "10", d: "6", ans: "A", why: "In base b, the digits run from 0 to b − 1, giving b symbols." },
    { q: "Ten thousand in the Yajurveda Samhita is called:", a: "āyuta", b: "sahasra", c: "shata", d: "dasha", ans: "A", why: "Eka, dasha, shata, sahasra and āyuta name 1, 10, 100, 1000 and 10,000." },
    { q: "The term 'Arabic numerals' was used in Europe because Europeans learnt the numerals from:", a: "the Arab world", b: "China", c: "Egypt", d: "Greece", ans: "A", why: "Arab scholars had transmitted the Hindu numerals to Europe." },
  ]),

  quiz("medium", "Medium level: reading numbers in different bases", [
    { q: "In 3605, the digit 3 stands for:", a: "3000", b: "300", c: "30", d: "3", ans: "A", why: "3 is in the thousands place, so its value is 3000." },
    { q: "The Mesopotamian number written as 1,10 in base 60 equals:", a: "70", b: "110", c: "660", d: "61", ans: "A", why: "1 × 60 + 10 = 70." },
    { q: "The binary number 1011 equals:", a: "11", b: "13", c: "9", d: "22", ans: "A", why: "8 + 0 + 2 + 1 = 11." },
    { q: "The base-5 number 132 equals:", a: "42", b: "32", c: "45", d: "132", ans: "A", why: "1 × 25 + 3 × 5 + 2 = 25 + 15 + 2 = 42." },
    { q: "Why is zero indispensable in a place value system?", a: "It marks empty places, so 305 and 35 differ", b: "It makes numbers longer", c: "It is the largest digit", d: "It replaces the digit 1", ans: "A", why: "Without a placeholder the positions become ambiguous." },
    { q: "Hindu numerals were transmitted to the Arab world by about:", a: "800 CE", b: "500 BCE", c: "1200 CE", d: "1600 CE", ans: "A", why: "Al-Khwārizmī and Al-Kindi popularised them around 800–830 CE." },
    { q: "Indian numerals reached Europe by about:", a: "1100 CE", b: "600 CE", c: "1500 CE", d: "300 CE", ans: "A", why: "They spread from the Arab world to Europe by about 1100 CE." },
    { q: "Brahmagupta's book of 628 CE is the:", a: "Brāhmasphuṭasiddhānta", b: "Āryabhaṭīya", c: "Bakhshali manuscript", d: "Yajurveda Samhita", ans: "A", why: "In it he codified the arithmetic of zero and negative numbers." },
    { q: "Numbers named in the Yajurveda Samhita went up to at least:", a: "10¹²", b: "10⁶", c: "10³", d: "10²⁰", ans: "A", why: "The text lists names up to 10¹² and beyond." },
    { q: "The Roman numeral XL stands for:", a: "40", b: "60", c: "90", d: "15", ans: "A", why: "X before L means 50 − 10 = 40." },
    { q: "In a base-b system, the number of distinct digit symbols needed is:", a: "b", b: "b − 1", c: "10", d: "2b", ans: "A", why: "Digits 0 to b − 1 give exactly b symbols." },
    { q: "The decimal number 100 written in base 2 is:", a: "1100100", b: "110010", c: "1010100", d: "1001100", ans: "A", why: "64 + 32 + 4 = 100, giving 1100100₂." },
    { q: "The Gumulgal system described in the chapter is a base-2 system using the words:", a: "ukasar and urapon", b: "eka and dasha", c: "uno and dos", d: "ek and do", ans: "A", why: "The chapter builds a base-2 place value system with ukasar and urapon." },
    { q: "The Mayan system used place values but is not considered a true base-20 system because:", a: "it lacked computational advantages of a base", b: "it had only five symbols", c: "it used base 60", d: "it had no zero", ans: "A", why: "It lacked the advantages a consistent base gives for computation." },
    { q: "Chinese rod numerals indicated a skipped place with:", a: "a blank space", b: "a dot", c: "a circle", d: "a shell", ans: "A", why: "Like the Mesopotamians, they used a blank space, later replaced by zero." },
    { q: "On the medieval abacus, each successive line stood for a successive:", a: "power of 10", b: "power of 2", c: "multiple of 5", d: "odd number", ans: "A", why: "The lowest line meant 1 and each line above meant the next power of 10." },
    { q: "By introducing zero and negative numbers, Brahmagupta created a set closed under:", a: "addition, subtraction and multiplication", b: "only addition", c: "only division", d: "no operations", ans: "A", why: "Such a set is called a ring in modern mathematics." },
    { q: "1729 written in expanded place value form is:", a: "1 × 1000 + 7 × 100 + 2 × 10 + 9", b: "1 × 100 + 7 × 10 + 2 + 9", c: "1 × 10000 + 7 × 1000 + 2 × 100 + 9", d: "17 × 100 + 29", ans: "A", why: "Each digit is multiplied by its place value and added." },
    { q: "The number 561.903 uses which powers of 10 for the digits after the decimal point?", a: "10⁻¹, 10⁻², 10⁻³", b: "10¹, 10², 10³", c: "10⁰ only", d: "no powers", ans: "A", why: "Digits after the point have place values 10⁻¹, 10⁻², 10⁻³ and so on." },
    { q: "In the Hindu system, each position may hold:", a: "exactly one digit", b: "any number of digits", c: "only the digit 0", d: "two digits", ans: "A", why: "One digit per position removes ambiguity, unlike the Mesopotamian system." },
  ]),

  quiz("hard", "Hard level: base conversions and number-system reasoning", [
    { q: "The base-6 number 245 equals:", a: "101", b: "97", c: "245", d: "85", ans: "A", why: "2 × 36 + 4 × 6 + 5 = 72 + 24 + 5 = 101." },
    { q: "The binary number 10110 equals:", a: "22", b: "20", c: "26", d: "11", ans: "A", why: "16 + 0 + 4 + 2 + 0 = 22." },
    { q: "3 × 5² + 4 × 5 + 2 is the base-5 number:", a: "342", b: "234", c: "345", d: "324", ans: "A", why: "The coefficients of 5², 5¹ and 5⁰ are 3, 4 and 2." },
    { q: "The largest three-digit number in base 5 equals which decimal number?", a: "124", b: "125", c: "120", d: "99", ans: "A", why: "444₅ = 4 × 25 + 4 × 5 + 4 = 124." },
    { q: "The largest digit allowed in base 7 is:", a: "6", b: "7", c: "8", d: "9", ans: "A", why: "Digits run from 0 to b − 1 = 6." },
    { q: "The Mesopotamian number 1,20,3 in base 60 equals:", a: "4803", b: "123", c: "4323", d: "3603", ans: "A", why: "1 × 3600 + 20 × 60 + 3 = 4803." },
    { q: "The Roman numeral MCMXCIV stands for:", a: "1994", b: "1984", c: "2094", d: "1944", ans: "A", why: "1000 + 900 + 90 + 4 = 1994." },
    { q: "How many digits does the decimal numeral for 10¹² have?", a: "13", b: "12", c: "14", d: "11", ans: "A", why: "10¹² is 1 followed by twelve zeros, so 13 digits." },
    { q: "The decimal 32 written in base 2 is:", a: "100000", b: "10000", c: "110000", d: "100001", ans: "A", why: "32 = 2⁵, which is 1 followed by five zeros in binary." },
    { q: "In base b, the numeral written '10' has decimal value:", a: "b", b: "10", c: "b + 1", d: "1", ans: "A", why: "1 × b + 0 = b." },
    { q: "Al-Kindi's work on the Indian numerals was titled:", a: "On the Use of the Hindu Numerals", b: "On the Calculation with Hindu Numerals", c: "Brāhmasphuṭasiddhānta", d: "Āryabhaṭīya", ans: "A", why: "Al-Kindi wrote On the Use of the Hindu Numerals around 830 CE." },
    { q: "The Mesopotamian system could be ambiguous mainly because it:", a: "lacked a zero placeholder", b: "had too many symbols", c: "used base 10", d: "wrote digits in words", ans: "A", why: "Without a placeholder for an empty position, values could be misread." },
    { q: "Brahmagupta's lasting contribution to number systems was:", a: "treating zero and negatives as numbers with arithmetic rules", b: "inventing Roman numerals", c: "designing the abacus", d: "writing the Bakhshali manuscript", ans: "A", why: "This created a closed set (a ring) and laid foundations for algebra." },
    { q: "The number 999 in Roman numerals is:", a: "CMXCIX", b: "IM", c: "DCCCCLXXXXIX", d: "MCMXCIX", ans: "A", why: "900 (CM) + 90 (XC) + 9 (IX) = CMXCIX." },
    { q: "A base-12 system would require how many digit symbols?", a: "12", b: "10", c: "11", d: "13", ans: "A", why: "Base b uses b symbols, so base 12 needs 12: 0–9 plus two more." },
    { q: "The binary fraction 0.1 equals which decimal value?", a: "0.5", b: "0.1", c: "0.2", d: "1", ans: "A", why: "The first place after the binary point is 2⁻¹ = 1/2." },
    { q: "The digit 0 in 507 has which function?", a: "placeholder for an empty tens place", b: "value of one", c: "value of fifty", d: "no function", ans: "A", why: "Zero holds the tens position so the number reads 507, not 57." },
    { q: "The Egyptian system needed many repeated symbols because it was:", a: "non-positional", b: "base 2", c: "base 60", d: "a place value system", ans: "A", why: "Without place value, each power of 10 needed its own repeated symbol." },
    { q: "The decimal 45 written in base 2 is:", a: "101101", b: "101011", c: "110101", d: "100101", ans: "A", why: "32 + 8 + 4 + 1 = 45, giving 101101₂." },
    { q: "The base-8 number 275 equals:", a: "189", b: "175", c: "205", d: "149", ans: "A", why: "2 × 64 + 7 × 8 + 5 = 128 + 56 + 5 = 189." },
  ]),
];
