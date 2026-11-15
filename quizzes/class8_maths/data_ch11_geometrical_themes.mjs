// Class 8 Mathematics — Ganita Prakash Part II, Chapter 11
// Exploring Some Geometrical Themes: fractals and visualising solids
// 3 quizzes (easy / medium / hard), 20 questions each, 20 minutes.

const chapter = "Exploring Some Geometrical Themes";
const book = "Ganita Prakash Part II";
const chapterNumber = 11;

const quiz = (level, blurb, questions) => ({
  book, chapter, chapterNumber, level,
  quizTitle: `Class 8 Maths: Exploring Some Geometrical Themes (${level[0].toUpperCase()}${level.slice(1)} Level)`,
  description: `NCERT Class 8 Ganita Prakash, Part II, Chapter 11 — Exploring Some Geometrical Themes. ${blurb} (20 questions, 20 minutes)`,
  durationMinutes: 20,
  questions,
});

export default [
  quiz("easy", "Easy level: fractals, nets and solid shapes", [
    { q: "A fractal is a shape that:", a: "shows the same pattern at smaller and smaller scales", b: "has exactly four sides", c: "has no symmetry", d: "cannot be drawn", ans: "A", why: "Fractals are self-similar: the same pattern repeats at smaller scales." },
    { q: "Which of these is a natural example of a fractal?", a: "A fern", b: "A circle", c: "A square", d: "A straight line", ans: "A", why: "A fern's leaves contain smaller copies of the whole frond." },
    { q: "The Sierpinski Carpet is made by dividing a square into 9 squares and removing:", a: "the central square", b: "all corner squares", c: "the top row", d: "one side square", ans: "A", why: "The central square is removed, then the process repeats on the remaining 8." },
    { q: "The Sierpinski Triangle is made by dividing an equilateral triangle into 4 triangles and removing:", a: "the central triangle", b: "one corner triangle", c: "two corner triangles", d: "all four triangles", ans: "A", why: "The middle triangle is removed and the step repeats on the 3 remaining." },
    { q: "The Koch Snowflake was first described by:", a: "Von Koch in 1904", b: "Sierpinski in 1904", c: "Escher in 1900", d: "Baudhayana", ans: "A", why: "The Swedish mathematician Von Koch described it in 1904." },
    { q: "A net of a solid is:", a: "the shape obtained by unfolding it flat", b: "its shadow", c: "its largest face", d: "a wire frame", ans: "A", why: "A net is the flat pattern that folds into the solid." },
    { q: "A cube has how many faces?", a: "6", b: "4", c: "8", d: "12", ans: "A", why: "A cube has six square faces." },
    { q: "A cube has how many edges?", a: "12", b: "6", c: "8", d: "10", ans: "A", why: "A cube has twelve edges." },
    { q: "A cube has how many vertices?", a: "8", b: "6", c: "12", d: "4", ans: "A", why: "A cube has eight corners." },
    { q: "A cone has how many vertices?", a: "1", b: "2", c: "0", d: "3", ans: "A", why: "A cone has a single vertex at its apex." },
    { q: "A cylinder has how many flat circular faces?", a: "2", b: "1", c: "0", d: "3", ans: "A", why: "A cylinder has a circular face at each end." },
    { q: "A triangular pyramid is also called a:", a: "tetrahedron", b: "prism", c: "cuboid", d: "cone", ans: "A", why: "Four triangular faces make a tetrahedron." },
    { q: "A prism has two opposite faces that are:", a: "congruent polygons", b: "circles", c: "triangles only", d: "curved", ans: "A", why: "A prism's two opposite faces are congruent polygons joined by parallelograms." },
    { q: "In a pyramid, the edges from the base all meet at the:", a: "apex", b: "centre of the base", c: "edge", d: "net", ans: "A", why: "All lateral edges of a pyramid meet at the apex." },
    { q: "The flat surfaces forming a solid's boundary are called its:", a: "faces", b: "edges", c: "vertices", d: "nets", ans: "A", why: "Faces are the plane surfaces of a solid." },
    { q: "The points where edges of a solid meet are called:", a: "vertices", b: "faces", c: "nets", d: "sides", ans: "A", why: "Vertices are corner points where edges meet." },
    { q: "The net of a cube is made of:", a: "6 squares", b: "4 squares", c: "8 squares", d: "12 squares", ans: "A", why: "A cube has six square faces, so its net has six squares." },
    { q: "The Sierpinski Carpet was discovered by a mathematician from:", a: "Poland", b: "India", c: "Egypt", d: "Greece", ans: "A", why: "Sierpinski was a Polish mathematician." },
    { q: "Fractal-like patterns appear in the temple at:", a: "Khajuraho", b: "Sanchi", c: "Ajanta", d: "Ellora", ans: "A", why: "The Kandariya Mahadev Temple at Khajuraho has self-similar structure." },
    { q: "A sphere has how many edges?", a: "0", b: "1", c: "2", d: "4", ans: "A", why: "A sphere has a smooth curved surface with no edges." },
  ]),

  quiz("medium", "Medium level: counting faces, edges and vertices", [
    { q: "In a Sierpinski Carpet, after one step the number of remaining squares is:", a: "8", b: "9", c: "4", d: "1", ans: "A", why: "Of the nine squares, the central one is removed, leaving 8." },
    { q: "After two steps, the Sierpinski Carpet has how many squares?", a: "64", b: "16", c: "72", d: "81", ans: "A", why: "Each remaining square produces 8 more: 8 × 8 = 64." },
    { q: "After one step, the Sierpinski Triangle has how many triangles?", a: "3", b: "4", c: "9", d: "1", ans: "A", why: "The central triangle is removed, leaving three corner triangles." },
    { q: "After two steps, the Sierpinski Triangle has how many triangles?", a: "9", b: "6", c: "12", d: "27", ans: "A", why: "Each of the 3 triangles produces 3 more: 3 × 3 = 9." },
    { q: "The area remaining after one step of the Sierpinski Carpet (starting area 1) is:", a: "8/9", b: "1/9", c: "2/3", d: "3/4", ans: "A", why: "Eight of nine equal squares remain." },
    { q: "The area remaining after one step of the Sierpinski Triangle (starting area 1) is:", a: "3/4", b: "1/4", c: "2/3", d: "8/9", ans: "A", why: "Three of the four equal triangles remain." },
    { q: "In the Koch Snowflake, each side becomes how many segments at the next step?", a: "4", b: "2", c: "3", d: "6", ans: "A", why: "The middle third is replaced by two sides, making four segments." },
    { q: "The Koch Snowflake starting with 3 sides has, after one step, how many sides?", a: "12", b: "9", c: "6", d: "24", ans: "A", why: "Each of the 3 sides becomes 4, giving 12." },
    { q: "After two steps, the Koch Snowflake has how many sides?", a: "48", b: "24", c: "36", d: "144", ans: "A", why: "12 × 4 = 48." },
    { q: "For a polyhedron, Euler's relation is:", a: "F + V − E = 2", b: "F + E − V = 2", c: "F × V = E", d: "F + V + E = 2", ans: "A", why: "Faces plus vertices minus edges equals 2." },
    { q: "For a cube, F + V − E equals:", a: "2", b: "0", c: "1", d: "4", ans: "A", why: "6 + 8 − 12 = 2." },
    { q: "A triangular prism has how many faces?", a: "5", b: "6", c: "4", d: "9", ans: "A", why: "2 triangular faces and 3 rectangular faces give 5." },
    { q: "A triangular prism has how many vertices?", a: "6", b: "5", c: "9", d: "4", ans: "A", why: "Each triangle contributes 3 vertices, giving 6." },
    { q: "A triangular prism has how many edges?", a: "9", b: "6", c: "12", d: "5", ans: "A", why: "3 + 3 base edges and 3 lateral edges give 9." },
    { q: "A square pyramid has how many faces?", a: "5", b: "4", c: "6", d: "8", ans: "A", why: "A square base and 4 triangular faces give 5." },
    { q: "A square pyramid has how many edges?", a: "8", b: "5", c: "6", d: "12", ans: "A", why: "4 base edges plus 4 slant edges give 8." },
    { q: "A triangular pyramid has how many faces?", a: "4", b: "3", c: "5", d: "6", ans: "A", why: "A triangular base plus 3 triangular faces gives 4." },
    { q: "A pentagonal prism has how many faces?", a: "7", b: "5", c: "10", d: "6", ans: "A", why: "2 pentagonal faces plus 5 rectangular faces give 7." },
    { q: "A hexagonal prism has how many edges?", a: "18", b: "12", c: "24", d: "6", ans: "A", why: "6 + 6 base edges plus 6 lateral edges give 18." },
    { q: "A pyramid with an n-sided base has how many faces?", a: "n + 1", b: "n", c: "n + 2", d: "2n", ans: "A", why: "The base plus n triangular faces gives n + 1." },
  ]),

  quiz("hard", "Hard level: fractal growth and Euler's relation", [
    { q: "The area remaining after two steps of the Sierpinski Carpet is:", a: "64/81", b: "8/9", c: "16/81", d: "1/2", ans: "A", why: "(8/9)² = 64/81." },
    { q: "The area remaining after two steps of the Sierpinski Triangle is:", a: "9/16", b: "3/4", c: "1/2", d: "27/64", ans: "A", why: "(3/4)² = 9/16." },
    { q: "After three steps, the Koch Snowflake has how many sides?", a: "192", b: "48", c: "144", d: "256", ans: "A", why: "3 × 4³ = 3 × 64 = 192." },
    { q: "The number of squares in the Sierpinski Carpet after n steps is:", a: "8ⁿ", b: "9ⁿ", c: "8n", d: "n⁸", ans: "A", why: "Each step multiplies the count by 8." },
    { q: "A prism whose congruent polygons have 10 sides has how many faces?", a: "12", b: "10", c: "11", d: "20", ans: "A", why: "2 bases plus 10 rectangular faces give 12." },
    { q: "A prism with 10-sided bases has how many edges?", a: "30", b: "20", c: "40", d: "24", ans: "A", why: "10 + 10 base edges plus 10 lateral edges give 30." },
    { q: "A pyramid with a 10-sided base has how many faces?", a: "11", b: "10", c: "12", d: "20", ans: "A", why: "The base plus 10 triangular faces gives 11." },
    { q: "A pyramid with a 10-sided base has how many vertices?", a: "11", b: "10", c: "12", d: "20", ans: "A", why: "10 base vertices plus the apex give 11." },
    { q: "A polyhedron has 8 faces and 18 edges. Its number of vertices is:", a: "12", b: "10", c: "14", d: "8", ans: "A", why: "V = 2 + E − F = 2 + 18 − 8 = 12." },
    { q: "A polyhedron has 12 faces and 30 edges. Its number of vertices is:", a: "20", b: "18", c: "24", d: "16", ans: "A", why: "V = 2 + 30 − 12 = 20." },
    { q: "A solid has 6 faces and 8 vertices. Its number of edges is:", a: "12", b: "14", c: "10", d: "16", ans: "A", why: "E = F + V − 2 = 6 + 8 − 2 = 12, the cube." },
    { q: "In the Koch Snowflake, the perimeter is multiplied at each step by:", a: "4/3", b: "3/4", c: "2", d: "1/3", ans: "A", why: "Sides become 4 where there were 3, so the perimeter grows by 4/3 each step." },
    { q: "At the second step, how many new holes appear in the Sierpinski Carpet?", a: "8", b: "1", c: "9", d: "64", ans: "A", why: "One hole is made in each of the 8 remaining squares." },
    { q: "The number of holes in the Sierpinski Triangle after n steps is:", a: "3ⁿ⁻¹", b: "3ⁿ", c: "4ⁿ", d: "2ⁿ", ans: "A", why: "Step 1 has 1 hole, and each hole produces 3 more, so the nth step has 3ⁿ⁻¹." },
    { q: "A pyramid has 12 edges. Its base is a:", a: "hexagon", b: "pentagon", c: "square", d: "triangle", ans: "A", why: "A pyramid with an n-sided base has 2n edges, so 12 edges means n = 6." },
    { q: "A prism has 18 edges. Its base is a:", a: "hexagon", b: "pentagon", c: "octagon", d: "square", ans: "A", why: "A prism with an n-sided base has 3n edges, so 18 edges means n = 6." },
    { q: "A solid with 4 faces, 6 edges and 4 vertices is a:", a: "tetrahedron", b: "cube", c: "square pyramid", d: "cylinder", ans: "A", why: "4 + 4 − 6 = 2, and the triangular pyramid has these counts." },
    { q: "A pyramid with a hexagonal base has how many faces?", a: "7", b: "6", c: "8", d: "12", ans: "A", why: "The hexagonal base plus 6 triangular faces gives 7." },
    { q: "The total area removed from the Sierpinski Carpet after one step is:", a: "1/9", b: "1/3", c: "8/9", d: "1/2", ans: "A", why: "Only the central one of nine equal squares is removed." },
    { q: "To fold a cube from its net, the net must contain exactly:", a: "6 squares arranged so each becomes a face", b: "4 squares", c: "8 squares", d: "12 squares", ans: "A", why: "A cube has six faces, and a valid net has six squares without overlap." },
  ]),
];
