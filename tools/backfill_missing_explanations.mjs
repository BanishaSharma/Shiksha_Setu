/**
 * One-off: backfill pedagogical explanations for the 99 questions that had none,
 * so the post-submission answer review can always show a 💡 explanation.
 *   node tmp_backfill_explanations.mjs
 * Safe to re-run: only touches rows whose explanation is NULL/empty.
 */
import pg from "../code/quiz-backend/node_modules/pg/lib/index.js";
import dotenv from "../code/quiz-backend/node_modules/dotenv/lib/main.js";
dotenv.config({ path: "../code/quiz-backend/.env" });

const EXPLANATIONS = {
  "which of the following numbers is the additive identity for rational numbers?":
    "Adding 0 never changes a number (a + 0 = a), so 0 is the additive identity for rational numbers.",
  "the reciprocal of a positive rational number is always:":
    "A positive rational number p/q has reciprocal q/p. Both p and q keep their sign, so q/p is also positive.",
  "which of the following rational numbers lies between 1/4 and 1/2?":
    "1/4 = 0.25 and 1/2 = 0.50. 3/8 = 0.375 lies between them; 1/8 = 0.125 is too small, 5/8 = 0.625 and 3/4 = 0.75 are too large.",
  "what is the multiplicative inverse of -13/19?":
    "The multiplicative inverse is the reciprocal: flip the fraction and keep the sign, -13/19 → -19/13, because (-13/19) × (-19/13) = 1.",
  "between any two given rational numbers, how many rational numbers exist?":
    "You can always find another rational number between any two (take the average), so infinitely many exist — the rationals are dense.",
  "the additive inverse of 7/9 is:":
    "The additive inverse must sum to zero: 7/9 + (-7/9) = 0, so it is -7/9.",
  "which property is shown by a + b = b + a for rational numbers?":
    "Swapping the order of the operands without changing the sum is the commutative property.",
  "a number which can be expressed as p/q, where p and q are integers and q ≠ 0, is called:":
    "By definition, a number expressible as p/q with integers p, q and q ≠ 0 is a rational number.",
  "the reciprocal of -5/8 is:":
    "Flip the fraction to get the reciprocal: -5/8 → -8/5, since (-5/8) × (-8/5) = 1.",
  "which rational number is greater: -3/7 or -5/7?":
    "The denominators match, so compare numerators: -3 > -5. On the number line -3/7 lies closer to zero, so -3/7 > -5/7.",
  "what is the additive inverse of 5/9?":
    "5/9 + (-5/9) = 0, so the additive inverse of 5/9 is -5/9.",
  "which number is neither positive nor negative?":
    "0 is the neutral point of the number line: it is neither positive nor negative.",
  "what is 15 * 10?":
    "Multiplying by 10 shifts the digits one place left (appends a zero): 15 × 10 = 150.",
  "which of the following is a prime number?":
    "7 has exactly two factors, 1 and itself. 4 = 2×2, 6 = 2×3 and 8 = 2×2×2 are composite.",
  "which of the following is an irrational number?":
    "√5 is not a perfect square, so it cannot be written as p/q — it is irrational. √9 = 3, and 0 and 2/3 are rational.",
  "the prime factorisation of 140 is:":
    "140 = 2 × 70 = 2 × 2 × 35 = 2² × 5 × 7.",
  "if two positive integers a and b are written as a = x³y² and b = xy³, where x and y are prime numbers, then hcf(a, b) is:":
    "The HCF takes the lowest power of each common prime factor: x¹ and y², so HCF = xy².",
  "for any two positive integers a and b, which of the following relations is always true?":
    "For any two positive integers, HCF(a, b) × LCM(a, b) = a × b (fundamental relation between HCF and LCM).",
  "the hcf of 26 and 91 is:":
    "26 = 2 × 13 and 91 = 7 × 13, so the only common factor is 13.",
  "the lcm of 12 and 18 is:":
    "12 = 2² × 3 and 18 = 2 × 3², so LCM = 2² × 3² = 36.",
  "which of the following numbers cannot end with the digit 0 for any natural number n?":
    "A number ends in 0 only if it is divisible by both 2 and 5. 6ⁿ = 2ⁿ × 3ⁿ has no factor of 5, so 6ⁿ never ends in 0.",
  "according to the fundamental theorem of arithmetic, every composite number can be factorised uniquely as a product of:":
    "The Fundamental Theorem of Arithmetic: every composite number can be expressed uniquely as a product of primes (in the same order).",
  "the decimal expansion of 17/8 will terminate after how many decimal places?":
    "17 ÷ 8 = 2.125, which terminates after 3 decimal places.",
  "the sum of a rational number and an irrational number is always:":
    "If the sum were rational, subtracting the rational addend would make the irrational number rational — a contradiction. So the sum is irrational.",
  "if hcf(a, b) = 1, then the integers a and b are called:":
    "Two integers with no common factor greater than 1 are called co-prime (relatively prime).",
  "which of the following rational numbers has a terminating decimal expansion?":
    "A fraction in lowest terms terminates only when the denominator has no prime factors other than 2 and 5. 3125 = 5⁵, so 13/3125 terminates; 455 = 5×7×13, 343 = 7³ and 210 = 2×3×5×7 do not.",
  "what is the hcf of the smallest prime number and the smallest composite number?":
    "The smallest prime is 2 and the smallest composite is 4; HCF(2, 4) = 2.",
  "the prime factorisation of 156 is:":
    "156 = 2 × 78 = 2 × 2 × 39 = 2² × 3 × 13.",
  "a rational number in simplest form p/q has a terminating decimal expansion if q is of the form 2^m × 5^n, where m and n are:":
    "For termination, the denominator must be a product of 2s and 5s only, so the exponents m and n are non-negative integers (0, 1, 2, …).",
  "the number (3 + √5) is:":
    "A rational number plus an irrational number is always irrational, so 3 + √5 cannot be written as p/q.",
  "if lcm(32, a) = 64 and hcf(32, a) = 4, what is the value of a?":
    "HCF × LCM = 32 × a → 4 × 64 = 32a → 256 = 32a → a = 8.",
  "what is the hcf of two consecutive natural numbers?":
    "Consecutive natural numbers share no factor above 1 (any common factor would also divide their difference, 1), so the HCF is 1.",
  "the product of a non-zero rational number and an irrational number is:":
    "If the product were rational, dividing by the non-zero rational factor would give a rational value for the irrational number — a contradiction. Hence the product is always irrational.",
  "if p is a prime number and p divides a², where a is a positive integer, then which statement is true?":
    "By Euclid's lemma: if a prime p divides a × a, then p must divide a itself.",
  "if 2x - 3 = 7, then the value of x is:":
    "2x - 3 = 7 → 2x = 10 → x = 5.",
  "the solution of the equation y/3 = 10 is:":
    "Multiply both sides by 3: y = 10 × 3 = 30.",
  "which of the following is an example of a non-contact force?":
    "A magnetic force acts at a distance without touching the object. Friction, muscular and mechanical forces all need physical contact.",
  "pressure is defined as:":
    "Pressure is force applied per unit area: P = F / A (measured in pascals, N/m²).",
  "the si unit of force is the:":
    "The SI unit of force is the newton (N). Pascal measures pressure, joule measures energy and watt measures power.",
  "pressure is equal to:":
    "Pressure = Force ÷ Area (P = F/A), so the same force over a smaller area exerts more pressure.",
  "atmospheric pressure is measured using a:":
    "A barometer measures atmospheric pressure (a manometer measures gas/liquid pressure).",
  "which of these is a contact force?":
    "Friction acts only when two surfaces touch, so it is a contact force. Gravity, magnetism and electrostatic forces act without contact.",
  "if the same force is applied on a smaller area, the pressure:":
    "P = F/A. With F constant, decreasing the area increases the pressure.",
  "in \"the best christmas present in the world\", jim macpherson was a soldier in which war?":
    "Jim Macpherson's letter to his wife Connie is dated 1914, during the First World War.",
  "who found the old letter in the roll-top desk?":
    "The narrator buys a damaged roll-top desk and discovers the old letter hidden inside it.",
  "where was connie macpherson living when the narrator visited her?":
    "Connie is 101 years old and lives in a nursing home in Burlington.",
  "the christmas truce in the story took place in the year:":
    "The unofficial Christmas truce between British and German soldiers happened in December 1914, the first Christmas of the war.",
  "jim described the german soldier hans wolf as someone who:":
    "Hans Wolf spoke English, played football and said he loved chocolate cake — the enemies discovered they had much in common.",
  "james mill divided indian history into which three periods?":
    "James Mill divided Indian history into three periods — Hindu, Muslim and British — according to the religion of the rulers.",
  "official records of the british administration were mainly preserved in:":
    "The British kept their official records, files and correspondence in archives and museums.",
  "historians often prefer the term \"colonial\" for the british period because it emphasises:":
    "\"Colonial\" stresses British political, economic and social control over India, rather than just the rulers and their battles.",
  "which of the following is a limitation of official british records?":
    "Official files were written by administrators to record and justify their own actions, so they rarely show the viewpoint of ordinary people.",
  "diaries, travellers accounts and newspapers help historians because they:":
    "Personal writings record individual experiences and feelings, giving historians voices and perspectives beyond official government files.",
  "the change of a solid directly into vapors on heating is called:":
    "Sublimation is the direct change of solid → vapour without passing through the liquid state (e.g. camphor, dry ice).",
  "the boiling point of water on the kelvin temperature scale is:":
    "0 °C = 273 K, so water boils at 100 °C = 273 + 100 = 373 K.",
  "which state of matter has a definite volume but no fixed shape?":
    "A liquid has a fixed volume but takes the shape of its container, so it has no fixed shape of its own.",
  "the process of conversion of a solid directly into gas is called:":
    "Solid changing straight into gas (skipping the liquid state) is sublimation.",
  "which state of matter has a definite volume but no definite shape?":
    "Liquids keep a definite volume but flow to take the shape of the container.",
  "dry ice is the solid form of:":
    "Dry ice is solid carbon dioxide; at room pressure it sublimes directly into CO₂ gas.",
  "as temperature of a liquid increases, the rate of evaporation generally:":
    "Warmer liquid has more molecules with enough energy to escape the surface, so evaporation speeds up.",
  "the boiling point of water at 1 atmosphere pressure is:":
    "At 1 atm pressure pure water boils at 100 °C (373 K).",
  "in \"the fun they had\", margie and tommy find a real book that is:":
    "Tommy calls it a 'real book' because its pages are printed on paper and the words stand still, instead of moving on a screen.",
  "margie is taught mainly by a:":
    "Margie is taught at home by a mechanical teacher installed in a special room.",
  "the story is set in the year:":
    "Asimov sets the story in the future — 17 May 2157.",
  "tommy found the book in:":
    "Tommy found the old printed book in the attic of his house.",
  "margie thinks old schools were fun mainly because:":
    "Margie imagines old schools as fun because children learned together in a classroom, could help one another with homework and played in the yard.",
  "the french revolution began in the year:":
    "The revolution began in 1789 — the Estates General met in May and the Bastille was stormed on 14 July.",
  "which estate in france before 1789 paid the most taxes?":
    "The clergy (First Estate) and nobility (Second Estate) were largely exempt, so the Third Estate bore the heaviest tax burden.",
  "the prison stormed on 14 july 1789 was the:":
    "On 14 July 1789 a crowd stormed the Bastille, a fortress-prison symbolising the king's despotic power.",
  "the document \"declaration of the rights of man and citizen\" emphasised:":
    "It proclaimed that men are born free and equal in rights — liberty, property, security and resistance to oppression.",
  "louis xvi belonged to which dynasty?":
    "Louis XVI was a Bourbon king; the Bourbon dynasty had ruled France since 1589.",
  "where was lencho's house situated?":
    "The story opens: Lencho's house stood on the crest of a low hill, with the river and valley below it.",
  "what destroyed lencho's crops entirely?":
    "A hailstorm — 'small hard hailstones' like night pellets — flattened the ripe corn field completely.",
  "how much money did lencho receive in the envelope?":
    "Lencho asked for 100 pesos, but the envelope contained only 70 pesos.",
  "lencho wrote a letter asking god for how many pesos?":
    "Lencho wrote to God asking for one hundred pesos to re-sow his field and live until the next harvest.",
  "the hailstorm in the story destroyed:":
    "The hailstorm destroyed the entire corn crop — the field looked as if it had been swept by hail.",
  "who actually sent money to lencho?":
    "The postmaster (who did not want to shake Lencho's faith) and the other post-office employees collected and sent the money.",
  "lencho called the post-office employees:":
    "Finding only 70 pesos instead of 100, Lencho called the post-office employees 'a bunch of crooks', suspecting they had stolen the rest.",
  "the main theme of the story includes:":
    "The story blends Lencho's unshakeable faith, the postmaster's kindness, and the irony that the 'miracle' came from ordinary people.",
  "frederic sorrieu was an artist belonging to which country?":
    "Frédéric Sorrieu was a French artist who prepared his famous series of prints in 1848.",
  "the civil code of 1804 in france is popularly known as the:":
    "The Civil Code of 1804 is the Napoleonic Code — it abolished privileges based on birth and established equality before the law.",
  "zollverein, formed in 1834 at the initiative of prussia, was a:":
    "Zollverein was a customs union that abolished tariff barriers among German states and encouraged economic unification.",
  "the artist frederic sorrieu prepared a series of prints visualising:":
    "Sorrieu's 1848 series visualised a utopian world of democratic and social republics.",
  "the napoleonic code was introduced in:":
    "The Napoleonic Code (Civil Code of 1804) was issued after Napoleon became First Consul in 1804.",
  "giuseppe mazzini founded young italy in:":
    "Mazzini founded Young Italy in Genoa in 1831, and later Young Europe in Berne.",
  "otto von bismarck is associated with the unification of:":
    "As Prussia's minister-president, Bismarck directed the wars of unification; Germany was proclaimed in January 1871.",
  "the zollverein of 1834 was mainly a:":
    "The Zollverein (1834) was a customs union of German states that removed internal tariff barriers.",
};

const norm = (s) => String(s).trim().toLowerCase().replace(/\s+/g, " ");

const pool = new pg.Pool({
  host: process.env.PGHOST, port: Number(process.env.PGPORT),
  user: process.env.PGUSER, password: process.env.PGPASSWORD,
  database: process.env.PGDATABASE,
});

const missing = await pool.query(
  `SELECT id, question_text FROM questions
   WHERE explanation IS NULL OR btrim(explanation) = ''`
);

let updated = 0;
const unmatched = [];
for (const row of missing.rows) {
  const text = EXPLANATIONS[norm(row.question_text)];
  if (!text) { unmatched.push(`${row.id}: ${row.question_text}`); continue; }
  await pool.query("UPDATE questions SET explanation = $1 WHERE id = $2", [text, row.id]);
  updated++;
}

const left = await pool.query(
  `SELECT count(*) AS n FROM questions WHERE explanation IS NULL OR btrim(explanation) = ''`
);
console.log(`updated: ${updated}, unmatched: ${unmatched.length}, still missing: ${left.rows[0].n}`);
if (unmatched.length) console.log(unmatched.join("\n"));
await pool.end();