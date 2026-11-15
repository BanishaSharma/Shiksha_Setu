// Class 8 Mathematics — Ganita Prakash Part II, Chapter 14: Area
// 3 quizzes (easy / medium / hard), 20 questions each, 20 minutes.

const chapter = "Area";
const book = "Ganita Prakash Part II";
const chapterNumber = 14;

const quiz = (level, blurb, questions) => ({
  book, chapter, chapterNumber, level,
  quizTitle: `Class 8 Maths: Area (${level[0].toUpperCase()}${level.slice(1)} Level)`,
  description: `NCERT Class 8 Ganita Prakash, Part II, Chapter 14 — Area. ${blurb} (20 questions, 20 minutes)`,
  durationMinutes: 20,
  questions,
});

export default [
  quiz("easy", "Easy level: area of rectangles, squares and triangles", [
    { q: "The area of a rectangle is:", a: "length × width", b: "length + width", c: "2 × (length + width)", d: "length ÷ width", ans: "A", why: "Area counts the unit squares inside the rectangle." },
    { q: "The area of a square of side s is:", a: "s²", b: "4s", c: "2s", d: "s ÷ 4", ans: "A", why: "A square of side s contains s × s unit squares." },
    { q: "The area of a triangle is:", a: "½ × base × height", b: "base × height", c: "base + height", d: "2 × base × height", ans: "A", why: "A triangle is half of the rectangle with the same base and height." },
    { q: "1 square metre equals:", a: "10,000 cm²", b: "100 cm²", c: "1000 cm²", d: "10 cm²", ans: "A", why: "1 m = 100 cm, so 1 m² = 100 × 100 cm²." },
    { q: "Area is measured in:", a: "square units", b: "units of length", c: "degrees", d: "cubic units", ans: "A", why: "Area covers a surface, so its unit is a square unit." },
    { q: "A rectangle is 8 cm by 5 cm. Its area is:", a: "40 cm²", b: "13 cm²", c: "26 cm²", d: "80 cm²", ans: "A", why: "8 × 5 = 40 cm²." },
    { q: "A square has side 7 cm. Its area is:", a: "49 cm²", b: "28 cm²", c: "14 cm²", d: "77 cm²", ans: "A", why: "7² = 49 cm²." },
    { q: "A triangle has base 10 cm and height 6 cm. Its area is:", a: "30 cm²", b: "60 cm²", c: "16 cm²", d: "36 cm²", ans: "A", why: "½ × 10 × 6 = 30 cm²." },
    { q: "A parallelogram has base 8 cm and height 5 cm. Its area is:", a: "40 cm²", b: "13 cm²", c: "20 cm²", d: "26 cm²", ans: "A", why: "Area of a parallelogram = base × height." },
    { q: "A rhombus has diagonals 6 cm and 8 cm. Its area is:", a: "24 cm²", b: "48 cm²", c: "14 cm²", d: "28 cm²", ans: "A", why: "Area = ½ × d₁ × d₂ = ½ × 6 × 8 = 24 cm²." },
    { q: "A trapezium has parallel sides 6 cm and 10 cm and height 4 cm. Its area is:", a: "32 cm²", b: "64 cm²", c: "24 cm²", d: "40 cm²", ans: "A", why: "Area = ½ × (6 + 10) × 4 = 32 cm²." },
    { q: "1 hectare equals:", a: "10,000 m²", b: "1000 m²", c: "100 m²", d: "1,00,000 m²", ans: "A", why: "A hectare is the area of a 100 m × 100 m square." },
    { q: "The area of a square of side 1 m is:", a: "1 m²", b: "1 m", c: "4 m²", d: "10 m²", ans: "A", why: "1 m × 1 m = 1 m²." },
    { q: "A triangle has base 12 cm and height 5 cm. Its area is:", a: "30 cm²", b: "60 cm²", c: "17 cm²", d: "34 cm²", ans: "A", why: "½ × 12 × 5 = 30 cm²." },
    { q: "Two regions with the same perimeter:", a: "may have different areas", b: "always have equal areas", c: "always have equal side lengths", d: "have no area", ans: "A", why: "Perimeter measures the boundary, not the region inside." },
    { q: "The area of any polygon can be found by:", a: "dividing it into triangles", b: "adding its side lengths", c: "multiplying its angles", d: "finding its perimeter", ans: "A", why: "Any polygon can be decomposed into triangles." },
    { q: "A rectangle is 9 cm by 4 cm. Its area is:", a: "36 cm²", b: "13 cm²", c: "26 cm²", d: "18 cm²", ans: "A", why: "9 × 4 = 36 cm²." },
    { q: "A square has side 10 cm. Its area is:", a: "100 cm²", b: "40 cm²", c: "20 cm²", d: "1000 cm²", ans: "A", why: "10² = 100 cm²." },
    { q: "A triangle has base 7 cm and height 8 cm. Its area is:", a: "28 cm²", b: "56 cm²", c: "15 cm²", d: "30 cm²", ans: "A", why: "½ × 7 × 8 = 28 cm²." },
    { q: "A larger perimeter always means a larger area. This statement is:", a: "false", b: "true", c: "true only for squares", d: "true only for triangles", ans: "A", why: "The chapter shows regions where the larger perimeter encloses the smaller area." },
  ]),

  quiz("medium", "Medium level: missing dimensions and unit conversion", [
    { q: "A rectangle is 12 cm by 7 cm. Its area is:", a: "84 cm²", b: "38 cm²", c: "19 cm²", d: "168 cm²", ans: "A", why: "12 × 7 = 84 cm²." },
    { q: "A triangle has base 15 cm and height 8 cm. Its area is:", a: "60 cm²", b: "120 cm²", c: "23 cm²", d: "90 cm²", ans: "A", why: "½ × 15 × 8 = 60 cm²." },
    { q: "A parallelogram has base 12 cm and height 7 cm. Its area is:", a: "84 cm²", b: "42 cm²", c: "19 cm²", d: "168 cm²", ans: "A", why: "Base × height = 12 × 7 = 84 cm²." },
    { q: "A trapezium has parallel sides 8 cm and 12 cm and height 5 cm. Its area is:", a: "50 cm²", b: "100 cm²", c: "40 cm²", d: "60 cm²", ans: "A", why: "½ × (8 + 12) × 5 = 50 cm²." },
    { q: "A rhombus has diagonals 10 cm and 24 cm. Its area is:", a: "120 cm²", b: "240 cm²", c: "60 cm²", d: "170 cm²", ans: "A", why: "½ × 10 × 24 = 120 cm²." },
    { q: "A square has perimeter 36 cm. Its area is:", a: "81 cm²", b: "144 cm²", c: "36 cm²", d: "72 cm²", ans: "A", why: "The side is 9 cm, so the area is 81 cm²." },
    { q: "A rectangle has area 96 cm² and length 12 cm. Its width is:", a: "8 cm", b: "84 cm", c: "6 cm", d: "10 cm", ans: "A", why: "96 ÷ 12 = 8 cm." },
    { q: "A triangle has area 36 cm² and base 12 cm. Its height is:", a: "6 cm", b: "3 cm", c: "24 cm", d: "9 cm", ans: "A", why: "36 = ½ × 12 × h gives h = 6 cm." },
    { q: "2.5 m² in square centimetres is:", a: "25,000 cm²", b: "2500 cm²", c: "250 cm²", d: "2,50,000 cm²", ans: "A", why: "Multiply by 10,000 to convert m² to cm²." },
    { q: "A square has area 144 cm². Its side is:", a: "12 cm", b: "24 cm", c: "36 cm", d: "72 cm", ans: "A", why: "√144 = 12 cm." },
    { q: "A parallelogram has area 72 cm² and base 9 cm. Its height is:", a: "8 cm", b: "63 cm", c: "6 cm", d: "12 cm", ans: "A", why: "72 ÷ 9 = 8 cm." },
    { q: "A triangle has base 20 cm and height 9 cm. Its area is:", a: "90 cm²", b: "180 cm²", c: "29 cm²", d: "60 cm²", ans: "A", why: "½ × 20 × 9 = 90 cm²." },
    { q: "A rectangle is 15 cm by 6 cm. Its area is:", a: "90 cm²", b: "42 cm²", c: "21 cm²", d: "45 cm²", ans: "A", why: "15 × 6 = 90 cm²." },
    { q: "A trapezium has area 60 cm² and parallel sides 10 cm and 14 cm. Its height is:", a: "5 cm", b: "10 cm", c: "6 cm", d: "4 cm", ans: "A", why: "60 = ½ × 24 × h gives h = 5 cm." },
    { q: "If the side of a square is doubled, its area becomes:", a: "four times", b: "twice", c: "three times", d: "unchanged", ans: "A", why: "(2s)² = 4s²." },
    { q: "A field is 40 m by 30 m. Its area is:", a: "1200 m²", b: "140 m²", c: "600 m²", d: "2400 m²", ans: "A", why: "40 × 30 = 1200 m²." },
    { q: "A triangle has area 24 cm² and base 8 cm. Its height is:", a: "6 cm", b: "3 cm", c: "12 cm", d: "16 cm", ans: "A", why: "24 = ½ × 8 × h gives h = 6 cm." },
    { q: "A rhombus has diagonals 16 cm and 12 cm. Its area is:", a: "96 cm²", b: "192 cm²", c: "48 cm²", d: "28 cm²", ans: "A", why: "½ × 16 × 12 = 96 cm²." },
    { q: "5 m² in square centimetres is:", a: "50,000 cm²", b: "5000 cm²", c: "500 cm²", d: "5,00,000 cm²", ans: "A", why: "5 × 10,000 = 50,000 cm²." },
    { q: "A parallelogram has base 14 cm and height 9 cm. Its area is:", a: "126 cm²", b: "63 cm²", c: "23 cm²", d: "252 cm²", ans: "A", why: "14 × 9 = 126 cm²." },
  ]),

  quiz("hard", "Hard level: composite figures and reverse problems", [
    { q: "A trapezium has parallel sides 7 cm and 13 cm and height 6 cm. Its area is:", a: "60 cm²", b: "120 cm²", c: "84 cm²", d: "45 cm²", ans: "A", why: "½ × (7 + 13) × 6 = 60 cm²." },
    { q: "A rhombus has area 96 cm² and one diagonal 12 cm. The other diagonal is:", a: "16 cm", b: "8 cm", c: "24 cm", d: "12 cm", ans: "A", why: "96 = ½ × 12 × d gives d = 16 cm." },
    { q: "A triangle has base 18 cm and height 11 cm. Its area is:", a: "99 cm²", b: "198 cm²", c: "29 cm²", d: "90 cm²", ans: "A", why: "½ × 18 × 11 = 99 cm²." },
    { q: "A square has diagonal 10 cm. Its area is:", a: "50 cm²", b: "100 cm²", c: "25 cm²", d: "200 cm²", ans: "A", why: "The square on the diagonal is double the square's area, so 100 ÷ 2 = 50 cm²." },
    { q: "A rectangle has perimeter 30 cm and length 9 cm. Its area is:", a: "54 cm²", b: "90 cm²", c: "45 cm²", d: "60 cm²", ans: "A", why: "The breadth is 6 cm, so the area is 9 × 6 = 54 cm²." },
    { q: "A parallelogram has area 144 cm² and height 9 cm. Its base is:", a: "16 cm", b: "12 cm", c: "18 cm", d: "24 cm", ans: "A", why: "144 ÷ 9 = 16 cm." },
    { q: "A triangle has area 54 cm² and height 9 cm. Its base is:", a: "12 cm", b: "6 cm", c: "18 cm", d: "24 cm", ans: "A", why: "54 = ½ × b × 9 gives b = 12 cm." },
    { q: "A trapezium has area 120 cm², height 8 cm and one parallel side 12 cm. The other is:", a: "18 cm", b: "15 cm", c: "20 cm", d: "24 cm", ans: "A", why: "120 = ½ × (12 + b) × 8 gives 12 + b = 30, so b = 18 cm." },
    { q: "A square has area 121 cm². Its perimeter is:", a: "44 cm", b: "22 cm", c: "121 cm", d: "33 cm", ans: "A", why: "The side is 11 cm, so the perimeter is 44 cm." },
    { q: "A rectangle has area 120 cm² and perimeter 46 cm. Its sides are:", a: "8 cm and 15 cm", b: "10 cm and 12 cm", c: "6 cm and 20 cm", d: "5 cm and 24 cm", ans: "A", why: "8 × 15 = 120 and 2 × (8 + 15) = 46, so both conditions hold." },
    { q: "A triangle has base 25 cm and height 14 cm. Its area is:", a: "175 cm²", b: "350 cm²", c: "39 cm²", d: "150 cm²", ans: "A", why: "½ × 25 × 14 = 175 cm²." },
    { q: "A rhombus has diagonals in the ratio 3 : 4 and area 54 cm². The diagonals are:", a: "9 cm and 12 cm", b: "6 cm and 8 cm", c: "12 cm and 16 cm", d: "3 cm and 4 cm", ans: "A", why: "½ × 3k × 4k = 6k² = 54, so k = 3." },
    { q: "3.2 hectares in square metres is:", a: "32,000 m²", b: "3200 m²", c: "320 m²", d: "3,20,000 m²", ans: "A", why: "1 hectare = 10,000 m², so 3.2 × 10,000 = 32,000 m²." },
    { q: "A room is 6 m by 4.5 m. At ₹250 per m², the cost of flooring is:", a: "₹6750", b: "₹6000", c: "₹7500", d: "₹5400", ans: "A", why: "Area = 27 m², and 27 × 250 = ₹6750." },
    { q: "A trapezium has parallel sides 9 cm and 15 cm and height 8 cm. Its area is:", a: "96 cm²", b: "192 cm²", c: "108 cm²", d: "72 cm²", ans: "A", why: "½ × (9 + 15) × 8 = 96 cm²." },
    { q: "A square has perimeter 40 cm. Its area is:", a: "100 cm²", b: "160 cm²", c: "40 cm²", d: "80 cm²", ans: "A", why: "The side is 10 cm, so the area is 100 cm²." },
    { q: "A triangle has area 84 cm² and base 21 cm. Its height is:", a: "8 cm", b: "4 cm", c: "12 cm", d: "16 cm", ans: "A", why: "84 = ½ × 21 × h gives h = 8 cm." },
    { q: "A rectangle is 1.5 m by 80 cm. Its area is:", a: "1.2 m²", b: "12 m²", c: "0.12 m²", d: "120 m²", ans: "A", why: "80 cm = 0.8 m, and 1.5 × 0.8 = 1.2 m²." },
    { q: "A parallelogram has base 2.5 m and height 1.6 m. Its area is:", a: "4 m²", b: "0.4 m²", c: "40 m²", d: "8 m²", ans: "A", why: "2.5 × 1.6 = 4 m²." },
    { q: "A polygon is split into three triangles of areas 12 cm², 15 cm² and 18 cm². Its area is:", a: "45 cm²", b: "30 cm²", c: "54 cm²", d: "36 cm²", ans: "A", why: "12 + 15 + 18 = 45 cm²." },
  ]),
];
