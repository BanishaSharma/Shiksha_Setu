// Class 8 Mathematics — Ganita Prakash Part I, Chapter 4: Quadrilaterals
// 3 quizzes (easy / medium / hard), 20 questions each, 20 minutes.

const chapter = "Quadrilaterals";
const book = "Ganita Prakash Part I";
const chapterNumber = 4;

const quiz = (level, blurb, questions) => ({
  book, chapter, chapterNumber, level,
  quizTitle: `Class 8 Maths: Quadrilaterals (${level[0].toUpperCase()}${level.slice(1)} Level)`,
  description: `NCERT Class 8 Ganita Prakash, Part I, Chapter 4 — Quadrilaterals. ${blurb} (20 questions, 20 minutes)`,
  durationMinutes: 20,
  questions,
});

export default [
  quiz("easy", "Easy level: types and basic properties of quadrilaterals", [
    { q: "The sum of all angles of a quadrilateral is:", a: "360°", b: "180°", c: "270°", d: "540°", ans: "A", why: "A diagonal splits it into two triangles, each summing to 180°, so the total is 360°." },
    { q: "A rectangle is a quadrilateral in which:", a: "all angles are 90° and opposite sides are equal", b: "all sides are equal", c: "only one pair of sides is parallel", d: "diagonals are perpendicular", ans: "A", why: "This is exactly the definition of a rectangle given in the chapter." },
    { q: "A square is a rectangle in which:", a: "all four sides are equal", b: "diagonals are unequal", c: "angles are not right angles", d: "only two sides are equal", ans: "A", why: "A square satisfies the rectangle definition and has all sides equal." },
    { q: "How many sides does a quadrilateral have?", a: "4", b: "3", c: "5", d: "6", ans: "A", why: "The word quadrilateral means a four-sided figure." },
    { q: "The diagonals of a rectangle are:", a: "equal in length", b: "always unequal", c: "perpendicular to each other", d: "parallel to each other", ans: "A", why: "Congruent triangles formed by the diagonals show AC = BD." },
    { q: "The diagonals of a rectangle:", a: "bisect each other", b: "never meet", c: "meet only at a vertex", d: "are perpendicular", ans: "A", why: "They intersect at their midpoints, so each diagonal bisects the other." },
    { q: "A parallelogram has:", a: "both pairs of opposite sides parallel", b: "no parallel sides", c: "exactly one pair of parallel sides", d: "three parallel sides", ans: "A", why: "Both pairs of opposite sides of a parallelogram are parallel." },
    { q: "A trapezium has:", a: "at least one pair of parallel sides", b: "no parallel sides", c: "all sides equal", d: "four right angles", ans: "A", why: "That is the definition of a trapezium used in the chapter." },
    { q: "A kite has:", a: "two pairs of adjacent equal sides", b: "all four sides equal", c: "opposite sides parallel", d: "four right angles", ans: "A", why: "In kite ABCD, AB = BC and CD = DA." },
    { q: "A rhombus is a quadrilateral with:", a: "all four sides equal", b: "all angles equal", c: "only one pair of equal sides", d: "no equal sides", ans: "A", why: "Equal side lengths define a rhombus." },
    { q: "A diagonal of a quadrilateral divides it into:", a: "two triangles", b: "two quadrilaterals", c: "three triangles", d: "four squares", ans: "A", why: "This is how the 360° angle sum is proved." },
    { q: "Each triangle has angle sum 180°. Two triangles together give:", a: "360°", b: "180°", c: "90°", d: "540°", ans: "A", why: "180° + 180° = 360°, the quadrilateral angle sum." },
    { q: "Can a quadrilateral have three right angles and a fourth angle that is not 90°?", a: "No", b: "Yes, always", c: "Only if it is a kite", d: "Only if sides are equal", ans: "A", why: "The fourth angle would have to be 360° − 270° = 90°." },
    { q: "How many diagonals does a quadrilateral have?", a: "2", b: "1", c: "3", d: "4", ans: "A", why: "Each quadrilateral has two diagonals joining opposite vertices." },
    { q: "A quadrilateral with all sides equal and all angles 90° is a:", a: "square", b: "rhombus", c: "trapezium", d: "kite", ans: "A", why: "Only a square has both equal sides and right angles." },
    { q: "In an isosceles trapezium, the non-parallel sides are:", a: "equal in length", b: "perpendicular", c: "parallel", d: "of any lengths", ans: "A", why: "An isosceles trapezium has equal non-parallel sides." },
    { q: "In a kite, the diagonal joining the vertices where equal sides meet:", a: "bisects the other diagonal at right angles", b: "is shorter than the other", c: "is parallel to a side", d: "does not meet the other", ans: "A", why: "BD bisects AC and is perpendicular to it." },
    { q: "The opposite angles of a parallelogram are:", a: "equal", b: "always 90°", c: "supplementary only", d: "unequal", ans: "A", why: "Opposite angles of a parallelogram are equal." },
    { q: "Adjacent sides of a rectangle:", a: "need not be equal", b: "must be equal", c: "must be parallel", d: "must be perpendicular and equal", ans: "A", why: "Only opposite sides must be equal; a square is the special case where all are equal." },
    { q: "The diagonals of a square are:", a: "equal and perpendicular", b: "unequal", c: "parallel", d: "equal but not perpendicular", ans: "A", why: "A square combines rectangle and rhombus properties, so its diagonals are equal and perpendicular." },
  ]),

  quiz("medium", "Medium level: finding angles and using diagonal properties", [
    { q: "Three angles of a quadrilateral are 90°, 80° and 100°. The fourth angle is:", a: "90°", b: "80°", c: "100°", d: "110°", ans: "A", why: "360° − (90 + 80 + 100)° = 90°." },
    { q: "A quadrilateral has angles 100°, 90° and 80°. The fourth angle is:", a: "90°", b: "100°", c: "70°", d: "80°", ans: "A", why: "360° − 270° = 90°." },
    { q: "One angle of a parallelogram is 70°. Its opposite angle is:", a: "70°", b: "110°", c: "20°", d: "130°", ans: "A", why: "Opposite angles of a parallelogram are equal." },
    { q: "One angle of a parallelogram is 70°. Each adjacent angle is:", a: "110°", b: "70°", c: "90°", d: "20°", ans: "A", why: "Adjacent angles of a parallelogram are supplementary: 180° − 70° = 110°." },
    { q: "The angles of a quadrilateral are in the ratio 1 : 2 : 3 : 4. The largest angle is:", a: "144°", b: "120°", c: "108°", d: "160°", ans: "A", why: "The parts total 10, so one part is 36° and the largest is 4 × 36° = 144°." },
    { q: "In trapezium PQRS with PQ ∥ SR, ∠P = 70°. Then ∠S equals:", a: "110°", b: "70°", c: "90°", d: "130°", ans: "A", why: "Angles on the same side of a transversal between parallels are supplementary." },
    { q: "The diagonals of a rhombus are 6 cm and 8 cm. Its side is:", a: "5 cm", b: "7 cm", c: "10 cm", d: "4 cm", ans: "A", why: "The diagonals bisect at right angles, so side² = 3² + 4² = 25." },
    { q: "A rectangle is 6 cm by 8 cm. Its diagonal is:", a: "10 cm", b: "14 cm", c: "12 cm", d: "9 cm", ans: "A", why: "Diagonal² = 6² + 8² = 100, so the diagonal is 10 cm." },
    { q: "The diagonal of a square of side 5 cm is:", a: "5√2 cm", b: "10 cm", c: "5 cm", d: "2√5 cm", ans: "A", why: "Diagonal² = 5² + 5² = 50, so the diagonal is 5√2 cm." },
    { q: "Adjacent angles of a parallelogram add up to:", a: "180°", b: "90°", c: "360°", d: "270°", ans: "A", why: "They are co-interior angles between parallel sides." },
    { q: "A kite has sides AB = BC = 5 cm and CD = DA = 7 cm. Its perimeter is:", a: "24 cm", b: "12 cm", c: "35 cm", d: "19 cm", ans: "A", why: "5 + 5 + 7 + 7 = 24 cm." },
    { q: "The diagonals of a square intersect at an angle of:", a: "90°", b: "45°", c: "60°", d: "180°", ans: "A", why: "The diagonals of a square are perpendicular to each other." },
    { q: "The diagonals of a rhombus:", a: "bisect each other at right angles", b: "are equal", c: "are parallel", d: "never intersect", ans: "A", why: "A rhombus has perpendicular bisecting diagonals." },
    { q: "In a rectangle, the two halves of a diagonal are equal because the diagonals:", a: "bisect each other and are equal", b: "are perpendicular", c: "are parallel", d: "have different lengths", ans: "A", why: "Equal diagonals that bisect each other give four equal half-diagonals." },
    { q: "A quadrilateral has all angles equal. Each angle is:", a: "90°", b: "60°", c: "45°", d: "120°", ans: "A", why: "360° ÷ 4 = 90°." },
    { q: "Can a quadrilateral have angles 100°, 100°, 100° and 70°?", a: "No, the sum is 370°", b: "Yes, always", c: "Yes, if it is a kite", d: "No, the sum is 350°", ans: "A", why: "The angles of a quadrilateral must add up to exactly 360°." },
    { q: "In an isosceles trapezium, the base angles are:", a: "equal", b: "always 90°", c: "supplementary", d: "unequal", ans: "A", why: "The equal non-parallel sides make the base angles equal." },
    { q: "Both diagonals of a quadrilateral are drawn. They form how many triangles inside?", a: "4", b: "2", c: "6", d: "8", ans: "A", why: "Two diagonals crossing inside create four small triangles." },
    { q: "If both pairs of opposite sides of a quadrilateral are equal, it must be a:", a: "parallelogram", b: "kite", c: "trapezium", d: "triangle", ans: "A", why: "Equal opposite sides force the sides to be parallel, giving a parallelogram." },
    { q: "A square's diagonal divides it into two:", a: "congruent isosceles right triangles", b: "equilateral triangles", c: "scalene triangles", d: "rectangles", ans: "A", why: "Each half has two equal sides and a right angle." },
  ]),

  quiz("hard", "Hard level: algebra with angles and diagonal reasoning", [
    { q: "The angles of a quadrilateral are x, x + 20°, x + 40° and x + 60°. Then x equals:", a: "60°", b: "50°", c: "70°", d: "80°", ans: "A", why: "4x + 120° = 360°, so 4x = 240° and x = 60°." },
    { q: "Two adjacent angles of a parallelogram are in the ratio 2 : 3. They are:", a: "72° and 108°", b: "60° and 90°", c: "80° and 120°", d: "70° and 110°", ans: "A", why: "Their sum is 180°, so one part is 36° and the angles are 72° and 108°." },
    { q: "A rhombus has side 13 cm and one diagonal 24 cm. The other diagonal is:", a: "10 cm", b: "12 cm", c: "5 cm", d: "26 cm", ans: "A", why: "Half-diagonals form a right triangle: (d/2)² = 13² − 12² = 25, so d/2 = 5." },
    { q: "A rectangle has perimeter 28 cm and length 8 cm. Its diagonal is:", a: "10 cm", b: "12 cm", c: "14 cm", d: "6 cm", ans: "A", why: "Breadth = 14 − 8 = 6 cm, so diagonal² = 8² + 6² = 100." },
    { q: "A square has diagonal 10√2 cm. Its side is:", a: "10 cm", b: "5√2 cm", c: "20 cm", d: "10√2 cm", ans: "A", why: "Side × √2 = diagonal, so side = 10 cm." },
    { q: "In kite ABCD, AB = AD and CB = CD. If ∠A = 80° and ∠B = 100°, then ∠C equals:", a: "80°", b: "100°", c: "90°", d: "120°", ans: "A", why: "Angles at B and D are equal, so ∠C = 360° − (80 + 100 + 100)° = 80°." },
    { q: "In trapezium PQRS with PQ ∥ SR, ∠P = 75° and ∠Q = 85°. Then ∠S and ∠R are:", a: "105° and 95°", b: "95° and 105°", c: "75° and 85°", d: "90° and 90°", ans: "A", why: "∠S = 180° − 75° = 105° and ∠R = 180° − 85° = 95°." },
    { q: "A parallelogram with one angle equal to 90° must be a:", a: "rectangle", b: "rhombus", c: "kite", d: "trapezium only", ans: "A", why: "One right angle forces all four angles to be right angles." },
    { q: "A rhombus with one angle equal to 90° must be a:", a: "square", b: "rectangle only", c: "kite", d: "trapezium", ans: "A", why: "Equal sides with right angles give a square." },
    { q: "Three angles of a quadrilateral are equal and the fourth is 120°. Each equal angle is:", a: "80°", b: "60°", c: "90°", d: "100°", ans: "A", why: "3x + 120° = 360°, so 3x = 240° and x = 80°." },
    { q: "The sum of the exterior angles of a quadrilateral is:", a: "360°", b: "180°", c: "540°", d: "720°", ans: "A", why: "Exterior angles of any convex polygon add up to 360°." },
    { q: "Adjacent angles of a parallelogram are in the ratio 4 : 5. They are:", a: "80° and 100°", b: "72° and 108°", c: "40° and 50°", d: "90° and 90°", ans: "A", why: "Nine parts give 180°, so one part is 20°, giving 80° and 100°." },
    { q: "A rhombus has perimeter 40 cm and diagonals 12 cm and 16 cm. Its side is:", a: "10 cm", b: "8 cm", c: "12 cm", d: "14 cm", ans: "A", why: "Perimeter 40 cm with four equal sides gives side = 10 cm, matching √(6² + 8²)." },
    { q: "A rectangle is 5 cm by 12 cm. Its diagonal is:", a: "13 cm", b: "17 cm", c: "11 cm", d: "15 cm", ans: "A", why: "Diagonal² = 25 + 144 = 169, so the diagonal is 13 cm." },
    { q: "A quadrilateral whose diagonals are equal and bisect each other is a:", a: "rectangle", b: "rhombus", c: "kite", d: "general trapezium", ans: "A", why: "Equal bisecting diagonals produce a rectangle." },
    { q: "A quadrilateral whose diagonals bisect each other at right angles and are unequal is a:", a: "rhombus", b: "rectangle", c: "square", d: "kite", ans: "A", why: "Perpendicular bisecting diagonals of unequal length give a rhombus." },
    { q: "In kite ABCD, diagonal BD bisects AC. If AC = 10 cm, then AO equals:", a: "5 cm", b: "10 cm", c: "2.5 cm", d: "20 cm", ans: "A", why: "Bisecting means dividing into two equal parts, so AO = AC/2 = 5 cm." },
    { q: "In a rectangle, the angle between the diagonals need not be 90° because the diagonals are:", a: "equal but not necessarily perpendicular", b: "perpendicular but unequal", c: "parallel", d: "of different lengths", ans: "A", why: "Any angle between them still produces a rectangle when the diagonals are equal and bisect each other." },
    { q: "A square has area 36 cm². The length of its diagonal is:", a: "6√2 cm", b: "12 cm", c: "6 cm", d: "3√2 cm", ans: "A", why: "Side = 6 cm, so the diagonal is 6√2 cm." },
    { q: "Two adjacent sides of a parallelogram are 7 cm and 9 cm. Its perimeter is:", a: "32 cm", b: "16 cm", c: "63 cm", d: "28 cm", ans: "A", why: "Opposite sides are equal, so the perimeter is 2 × (7 + 9) = 32 cm." },
  ]),
];
