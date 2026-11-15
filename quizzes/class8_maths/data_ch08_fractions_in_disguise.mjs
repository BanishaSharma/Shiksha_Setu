// Class 8 Mathematics — Ganita Prakash Part II, Chapter 8: Fractions in Disguise
// 3 quizzes (easy / medium / hard), 20 questions each, 20 minutes.

const chapter = "Fractions in Disguise";
const book = "Ganita Prakash Part II";
const chapterNumber = 8;

const quiz = (level, blurb, questions) => ({
  book, chapter, chapterNumber, level,
  quizTitle: `Class 8 Maths: Fractions in Disguise (${level[0].toUpperCase()}${level.slice(1)} Level)`,
  description: `NCERT Class 8 Ganita Prakash, Part II, Chapter 8 — Fractions in Disguise. ${blurb} (20 questions, 20 minutes)`,
  durationMinutes: 20,
  questions,
});

export default [
  quiz("easy", "Easy level: meaning of per cent and simple percentages", [
    { q: "The symbol % means:", a: "per cent, or out of 100", b: "per thousand", c: "per ten", d: "multiply by 100", ans: "A", why: "Per cent comes from 'per centum', meaning by the hundred." },
    { q: "25% written as a fraction is:", a: "1/4", b: "1/2", c: "1/5", d: "2/5", ans: "A", why: "25% = 25/100 = 1/4." },
    { q: "50% written as a fraction is:", a: "1/2", b: "1/4", c: "1/5", d: "5/100", ans: "A", why: "50% = 50/100 = 1/2." },
    { q: "20% written as a fraction in simplest form is:", a: "1/5", b: "1/4", c: "2/5", d: "1/20", ans: "A", why: "20/100 = 1/5." },
    { q: "The fraction 3/4 as a percentage is:", a: "75%", b: "34%", c: "43%", d: "60%", ans: "A", why: "3/4 × 100 = 75%." },
    { q: "The fraction 1/2 as a percentage is:", a: "50%", b: "25%", c: "20%", d: "12.5%", ans: "A", why: "1/2 × 100 = 50%." },
    { q: "10% of 200 is:", a: "20", b: "10", c: "2", d: "200", ans: "A", why: "10/100 × 200 = 20." },
    { q: "25% of 80 is:", a: "20", b: "25", c: "40", d: "16", ans: "A", why: "25/100 × 80 = 20." },
    { q: "The decimal 0.5 as a percentage is:", a: "50%", b: "5%", c: "0.5%", d: "500%", ans: "A", why: "0.5 × 100 = 50%." },
    { q: "24% written as a fraction in simplest form is:", a: "6/25", b: "12/25", c: "24/10", d: "4/25", ans: "A", why: "24/100 = 6/25." },
    { q: "33⅓% is approximately:", a: "1/3", b: "1/4", c: "1/2", d: "3/4", ans: "A", why: "One third of 100 is 33⅓." },
    { q: "5% of 400 is:", a: "20", b: "40", c: "5", d: "200", ans: "A", why: "5/100 × 400 = 20." },
    { q: "100% of 75 is:", a: "75", b: "7.5", c: "750", d: "100", ans: "A", why: "100% of a quantity is the whole quantity." },
    { q: "When the selling price is more than the cost price, the shopkeeper makes a:", a: "profit", b: "loss", c: "discount", d: "tax", ans: "A", why: "Selling above the cost price gives profit." },
    { q: "When the selling price is less than the cost price, the shopkeeper makes a:", a: "loss", b: "profit", c: "mark-up", d: "commission", ans: "A", why: "Selling below the cost price gives loss." },
    { q: "Marked price minus discount equals:", a: "selling price", b: "cost price", c: "profit", d: "marked price again", ans: "A", why: "The customer pays the marked price reduced by the discount." },
    { q: "150% written as a decimal is:", a: "1.5", b: "15", c: "0.15", d: "150", ans: "A", why: "150 ÷ 100 = 1.5." },
    { q: "12.5% written as a fraction is:", a: "1/8", b: "1/12", c: "1/4", d: "5/8", ans: "A", why: "12.5/100 = 125/1000 = 1/8." },
    { q: "Profit equals:", a: "SP − CP", b: "CP − SP", c: "MP − CP", d: "SP + CP", ans: "A", why: "Profit is the amount by which the selling price exceeds the cost price." },
    { q: "If a shirt marked ₹600 is sold at ₹540, the discount is:", a: "₹60", b: "₹40", c: "₹540", d: "₹1140", ans: "A", why: "Discount = MP − SP = 600 − 540 = 60." },
  ]),

  quiz("medium", "Medium level: percentage change, profit and discount", [
    { q: "42 marks out of 50 as a percentage is:", a: "84%", b: "80%", c: "92%", d: "75%", ans: "A", why: "42/50 × 100 = 84%." },
    { q: "70 marks out of 80 as a percentage is:", a: "87.5%", b: "85%", c: "80%", d: "90%", ans: "A", why: "70/80 × 100 = 87.5%." },
    { q: "60% of 850 is:", a: "510", b: "500", c: "560", d: "5100", ans: "A", why: "0.6 × 850 = 510." },
    { q: "A price rises from ₹30 to ₹42. The percentage increase is:", a: "40%", b: "12%", c: "30%", d: "42%", ans: "A", why: "Increase 12 on base 30 gives 12/30 × 100 = 40%." },
    { q: "Footfall falls from 160 to 100. The percentage decrease is:", a: "37.5%", b: "60%", c: "40%", d: "30%", ans: "A", why: "Decrease 60 on base 160 gives 60/160 × 100 = 37.5%." },
    { q: "15% of 240 is:", a: "36", b: "24", c: "45", d: "30", ans: "A", why: "0.15 × 240 = 36." },
    { q: "An article is bought for ₹300 and sold for ₹430. The profit percentage is about:", a: "43.3%", b: "30%", c: "130%", d: "25%", ans: "A", why: "Profit ₹130 on CP ₹300 gives 130/300 × 100 ≈ 43.3%." },
    { q: "An article bought for ₹350 is sold for ₹300. The loss percentage is about:", a: "14.3%", b: "16.7%", c: "10%", d: "50%", ans: "A", why: "Loss ₹50 on CP ₹350 gives 50/350 × 100 ≈ 14.3%." },
    { q: "A vase costing ₹2650 is sold at an 18% loss. The selling price is:", a: "₹2173", b: "₹2150", c: "₹2233", d: "₹2400", ans: "A", why: "Loss = 0.18 × 2650 = 477, so SP = 2650 − 477 = 2173." },
    { q: "A notebook costing ₹36 is sold at a 20% profit. The selling price is:", a: "₹43.20", b: "₹56", c: "₹38", d: "₹40", ans: "A", why: "Profit = 0.2 × 36 = 7.20, so SP = 43.20." },
    { q: "A crayon box is sold for ₹50 at a 25% profit. Its cost price is:", a: "₹40", b: "₹37.50", c: "₹45", d: "₹35", ans: "A", why: "₹50 is 125% of the cost price, so CP = 50 ÷ 1.25 = 40." },
    { q: "A sweater marked ₹480 is sold for ₹430. The discount is:", a: "₹50", b: "₹80", c: "₹430", d: "₹48", ans: "A", why: "Discount = 480 − 430 = 50." },
    { q: "After a 10% discount, an article marked ₹500 costs:", a: "₹450", b: "₹490", c: "₹400", d: "₹550", ans: "A", why: "Discount = ₹50, so SP = 450." },
    { q: "45 marks out of 60 as a percentage is:", a: "75%", b: "80%", c: "70%", d: "65%", ans: "A", why: "45/60 × 100 = 75%." },
    { q: "If 80% of a number is 240, the number is:", a: "300", b: "192", c: "320", d: "280", ans: "A", why: "The number = 240 ÷ 0.8 = 300." },
    { q: "The fraction 2/5 as a percentage is:", a: "40%", b: "25%", c: "45%", d: "20%", ans: "A", why: "2/5 × 100 = 40%." },
    { q: "The decimal 0.06 as a percentage is:", a: "6%", b: "0.6%", c: "60%", d: "66%", ans: "A", why: "0.06 × 100 = 6%." },
    { q: "20 is what percentage of 80?", a: "25%", b: "20%", c: "40%", d: "15%", ans: "A", why: "20/80 × 100 = 25%." },
    { q: "A salary of ₹20,000 rises by 15%. The new salary is:", a: "₹23,000", b: "₹22,000", c: "₹21,500", d: "₹24,000", ans: "A", why: "Increase = ₹3000, so the new salary is ₹23,000." },
    { q: "The fraction 5/8 as a percentage is:", a: "62.5%", b: "58%", c: "65%", d: "80%", ans: "A", why: "5/8 × 100 = 62.5%." },
  ]),

  quiz("hard", "Hard level: multi-step percentage problems", [
    { q: "A price increased by 40% becomes ₹42. The original price was:", a: "₹30", b: "₹32", c: "₹25", d: "₹28", ans: "A", why: "₹42 is 140% of the original, so original = 42 ÷ 1.4 = 30." },
    { q: "After a 20% discount a book costs ₹240. Its marked price is:", a: "₹300", b: "₹288", c: "₹280", d: "₹320", ans: "A", why: "₹240 is 80% of the marked price, so MP = 240 ÷ 0.8 = 300." },
    { q: "A cycle bought for ₹4000 is sold at a 25% profit. The selling price is:", a: "₹5000", b: "₹4500", c: "₹4800", d: "₹4250", ans: "A", why: "Profit = 25% of 4000 = 1000, so SP = 5000." },
    { q: "An article sold for ₹600 gives a 25% loss. Its cost price is:", a: "₹800", b: "₹750", c: "₹700", d: "₹850", ans: "A", why: "₹600 is 75% of the cost price, so CP = 600 ÷ 0.75 = 800." },
    { q: "A price is increased by 20% and then decreased by 20%. The net change is:", a: "4% decrease", b: "no change", c: "4% increase", d: "20% decrease", ans: "A", why: "1.2 × 0.8 = 0.96, which is 4% less than the original." },
    { q: "If the population in 1991 is 165% of that in 1961, then the increase is:", a: "65%", b: "165%", c: "35%", d: "100%", ans: "A", why: "165% of p means p plus 65% of p." },
    { q: "A number increased by 25% becomes 250. The number is:", a: "200", b: "225", c: "180", d: "210", ans: "A", why: "250 is 125% of the number, so the number is 250 ÷ 1.25 = 200." },
    { q: "The statement 'q is 1.65p' means q is:", a: "p increased by 65%", b: "p increased by 165%", c: "p decreased by 65%", d: "65% of p", ans: "A", why: "q = p + 0.65p = 1.65p." },
    { q: "Two successive discounts of 10% each are equivalent to a single discount of about:", a: "19%", b: "20%", c: "10%", d: "18%", ans: "A", why: "0.9 × 0.9 = 0.81, so the price falls by 19%." },
    { q: "The percentage profit is calculated as:", a: "(SP − CP) ÷ CP × 100", b: "(SP − CP) ÷ SP × 100", c: "CP ÷ SP × 100", d: "(MP − SP) ÷ MP × 100", ans: "A", why: "Profit percentage is taken with the cost price as the base, i.e. 100%." },
    { q: "An article costing ₹1200 is sold at a 15% profit. The selling price is:", a: "₹1380", b: "₹1350", c: "₹1420", d: "₹1260", ans: "A", why: "Profit = ₹180, so SP = 1380." },
    { q: "An article marked ₹800 is sold after a 12.5% discount for:", a: "₹700", b: "₹720", c: "₹680", d: "₹750", ans: "A", why: "Discount = ₹100, so SP = 700." },
    { q: "If the selling price of 10 articles equals the cost price of 12 articles, the profit percentage is:", a: "20%", b: "12%", c: "10%", d: "25%", ans: "A", why: "SP of 10 = CP of 12 means SP/CP = 12/10 = 1.2, a 20% profit." },
    { q: "37.5% of 480 is:", a: "180", b: "160", c: "200", d: "150", ans: "A", why: "480 × 3/8 = 180." },
    { q: "If 15% of a number is 45, the number is:", a: "300", b: "270", c: "315", d: "330", ans: "A", why: "The number = 45 ÷ 0.15 = 300." },
    { q: "A shopkeeper marks up an item by 40% and then gives a 25% discount. His net result is:", a: "5% profit", b: "15% profit", c: "5% loss", d: "no profit no loss", ans: "A", why: "1.4 × 0.75 = 1.05, so the selling price is 5% above cost." },
    { q: "A quantity falls from 250 to 200. The percentage decrease is:", a: "20%", b: "25%", c: "50%", d: "30%", ans: "A", why: "Decrease 50 on base 250 gives 50/250 × 100 = 20%." },
    { q: "18 is what percentage of 90?", a: "20%", b: "18%", c: "25%", d: "15%", ans: "A", why: "18/90 × 100 = 20%." },
    { q: "A student scoring 84% on a 50-mark test got:", a: "42 marks", b: "40 marks", c: "44 marks", d: "38 marks", ans: "A", why: "84% of 50 = 42." },
    { q: "A price rises by 10% and then by 20%. The total increase is:", a: "32%", b: "30%", c: "28%", d: "22%", ans: "A", why: "1.1 × 1.2 = 1.32, a 32% increase." },
  ]),
];
