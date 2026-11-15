// Class 8 Mathematics — Ganita Prakash Part II, Chapter 12: Tales by Dots and Lines
// 3 quizzes (easy / medium / hard), 20 questions each, 20 minutes.

const chapter = "Tales by Dots and Lines";
const book = "Ganita Prakash Part II";
const chapterNumber = 12;

const quiz = (level, blurb, questions) => ({
  book, chapter, chapterNumber, level,
  quizTitle: `Class 8 Maths: Tales by Dots and Lines (${level[0].toUpperCase()}${level.slice(1)} Level)`,
  description: `NCERT Class 8 Ganita Prakash, Part II, Chapter 12 — Tales by Dots and Lines. ${blurb} (20 questions, 20 minutes)`,
  durationMinutes: 20,
  questions,
});

export default [
  quiz("easy", "Easy level: mean, median and simple graphs", [
    { q: "The mean of a set of values is:", a: "sum of values ÷ number of values", b: "the middle value", c: "the largest value", d: "the most frequent value", ans: "A", why: "The arithmetic mean divides the total by the count." },
    { q: "The mean of 3 and 7 is:", a: "5", b: "4", c: "10", d: "3.5", ans: "A", why: "(3 + 7) ÷ 2 = 5." },
    { q: "The median is:", a: "the middle value when data is sorted", b: "the sum of values", c: "the largest value", d: "the average of all values", ans: "A", why: "The median splits sorted data into two equal halves." },
    { q: "The median of 2, 5, 9 is:", a: "5", b: "2", c: "9", d: "16", ans: "A", why: "The middle value of the sorted data is 5." },
    { q: "For an even number of values, the median is:", a: "the mean of the two middle values", b: "the first middle value", c: "the largest value", d: "the smallest value", ans: "A", why: "With no single middle value, the average of the two middle ones is used." },
    { q: "A dot plot shows each value as:", a: "a dot above a number line", b: "a bar", c: "a line joining points", d: "a circle", ans: "A", why: "Each dot stands for one observation at its value." },
    { q: "If a value greater than the mean is added, the mean:", a: "increases", b: "decreases", c: "stays the same", d: "becomes zero", ans: "A", why: "A high value pulls the average upward." },
    { q: "If a value smaller than the mean is added, the mean:", a: "decreases", b: "increases", c: "stays the same", d: "doubles", ans: "A", why: "A low value pulls the average downward." },
    { q: "If a value equal to the mean is added, the mean:", a: "stays the same", b: "increases", c: "decreases", d: "halves", ans: "A", why: "Adding the balance point does not move the balance." },
    { q: "Line graphs are generally used to show data:", a: "across time", b: "with no order", c: "of only two values", d: "that is not numerical", ans: "A", why: "Joining points with lines highlights trends over time." },
    { q: "Bar graphs are useful for:", a: "comparing categories", b: "showing exact fractions", c: "drawing solids", d: "finding medians", ans: "A", why: "Bars of different heights make comparisons easy." },
    { q: "The mean of 10, 10, 11 and 17 is:", a: "12", b: "11", c: "10", d: "14", ans: "A", why: "48 ÷ 4 = 12." },
    { q: "The mean of 2, 4, 6 and 8 is:", a: "5", b: "4", c: "6", d: "20", ans: "A", why: "20 ÷ 4 = 5." },
    { q: "If every value of a data set is increased by 10, its mean:", a: "increases by 10", b: "stays the same", c: "doubles", d: "increases by 20", ans: "A", why: "Shifting all values shifts the balance point equally." },
    { q: "The mean and median are both measures of:", a: "central tendency", b: "spread", c: "area", d: "probability", ans: "A", why: "They describe the centre of the data." },
    { q: "The sum of the deviations of all values from the mean is:", a: "0", b: "1", c: "the mean", d: "twice the mean", ans: "A", why: "The mean is the balance point, so positive and negative deviations cancel." },
    { q: "The median of 5, 7, 9, 11 is:", a: "8", b: "9", c: "7", d: "6", ans: "A", why: "The two middle values 7 and 9 average to 8." },
    { q: "If every value is doubled, the mean:", a: "doubles", b: "stays the same", c: "increases by 2", d: "becomes half", ans: "A", why: "Sum doubles while the count stays the same." },
    { q: "The mode of a data set is:", a: "the most frequent value", b: "the middle value", c: "the average", d: "the largest value", ans: "A", why: "The mode is the value occurring most often." },
    { q: "If all values in a data set are equal, the mean equals:", a: "that value", b: "zero", c: "twice that value", d: "the number of values", ans: "A", why: "The total divided by the count returns the same value." },
  ]),

  quiz("medium", "Medium level: computing and adjusting mean and median", [
    { q: "The mean of 8, 3, 10, 13, 4, 6, 7, 7, 8, 8, 5 is about:", a: "7.18", b: "7", c: "8", d: "6.5", ans: "A", why: "The sum is 79 and there are 11 values, so the mean is 79 ÷ 11 ≈ 7.18." },
    { q: "If every value in that data set is increased by 10, the new mean is about:", a: "17.18", b: "7.18", c: "10", d: "27.18", ans: "A", why: "The mean rises by the same 10." },
    { q: "For 8 sorted values, the median is:", a: "the average of the 4th and 5th values", b: "the 4th value", c: "the 5th value", d: "the average of the 1st and 8th", ans: "A", why: "With an even count, use the mean of the two middle values." },
    { q: "Data with median 8 gets a new value 11 (greater than the median). The new median is:", a: "9.5", b: "8", c: "11", d: "9", ans: "A", why: "The new middle pair is 8 and 11, whose mean is 9.5." },
    { q: "Adding a value equal to the mean leaves the mean:", a: "unchanged", b: "increased", c: "decreased", d: "zero", ans: "A", why: "The added value sits exactly at the balance point." },
    { q: "If every value is reduced by 1, the mean:", a: "decreases by 1", b: "increases by 1", c: "stays the same", d: "halves", ans: "A", why: "Shifting all values shifts the mean equally." },
    { q: "The mean of 10, 12, 14, 16 and 18 is:", a: "14", b: "15", c: "12", d: "16", ans: "A", why: "70 ÷ 5 = 14." },
    { q: "The median of 10, 12, 14, 16, 18 is:", a: "14", b: "12", c: "16", d: "15", ans: "A", why: "The middle value is 14." },
    { q: "For the data 6, 8, 8, 10, the mean and median are:", a: "both 8", b: "8 and 9", c: "9 and 8", d: "both 9", ans: "A", why: "32 ÷ 4 = 8, and the middle pair 8, 8 gives 8." },
    { q: "The mean of 4, 6, 8 and 0 is:", a: "4.5", b: "6", c: "4", d: "5", ans: "A", why: "18 ÷ 4 = 4.5." },
    { q: "Removing a value greater than the mean makes the mean:", a: "decrease", b: "increase", c: "stay the same", d: "undefined", ans: "A", why: "Removing a high value lowers the balance point." },
    { q: "Removing a value equal to the mean leaves the mean:", a: "unchanged", b: "increased", c: "decreased", d: "zero", ans: "A", why: "The balance point itself is removed." },
    { q: "Five numbers have mean 12. Their total is:", a: "60", b: "12", c: "24", d: "50", ans: "A", why: "Total = mean × count = 12 × 5 = 60." },
    { q: "The mean of four numbers is 15 and three of them are 10, 12 and 20. The fourth is:", a: "18", b: "15", c: "16", d: "20", ans: "A", why: "Total 60 minus 42 leaves 18." },
    { q: "On a line graph, a rising line shows:", a: "the quantity increasing over time", b: "the quantity is zero", c: "no change", d: "a decrease", ans: "A", why: "An upward slope means the values are growing." },
    { q: "In a bar graph, a taller bar represents:", a: "a larger value", b: "a smaller value", c: "a negative value", d: "no value", ans: "A", why: "Bar height is proportional to the quantity." },
    { q: "The median of 3, 3, 5, 8, 9, 10 is:", a: "6.5", b: "5", c: "8", d: "7", ans: "A", why: "The middle values 5 and 8 average to 6.5." },
    { q: "The mean of 1, 2, 3, 4, 5, 6 is:", a: "3.5", b: "3", c: "4", d: "21", ans: "A", why: "21 ÷ 6 = 3.5." },
    { q: "The median of 1, 2, 3, 4, 5, 6 is:", a: "3.5", b: "3", c: "4", d: "6", ans: "A", why: "The middle values 3 and 4 average to 3.5." },
    { q: "If two values are added whose total equals twice the mean, the mean:", a: "remains the same", b: "increases", c: "decreases", d: "doubles", ans: "A", why: "Their combined pull matches the balance point exactly." },
  ]),

  quiz("hard", "Hard level: reasoning about changes in mean and median", [
    { q: "Five numbers have mean 20. The number 25 is removed. The new mean is:", a: "18.75", b: "20", c: "19", d: "17.5", ans: "A", why: "Total 100 − 25 = 75 over 4 values, so 75 ÷ 4 = 18.75." },
    { q: "Eleven values have mean 15. The value 25 is removed. The new mean is:", a: "14", b: "15", c: "13.5", d: "16", ans: "A", why: "Total 165 − 25 = 140 over 10 values, giving 14." },
    { q: "For a data set of 7 sorted values, the median is:", a: "the 4th value", b: "the 3rd value", c: "the average of the 3rd and 4th", d: "the 7th value", ans: "A", why: "The 4th value has three values on each side." },
    { q: "For the data 4, 7, 9, 13, 15, which is true?", a: "mean > median", b: "mean < median", c: "mean = median", d: "median > 13", ans: "A", why: "The mean is 48 ÷ 5 = 9.6 while the median is 9." },
    { q: "If the mean of n numbers is m and each number is increased by k, the new mean is:", a: "m + k", b: "m × k", c: "m", d: "m − k", ans: "A", why: "Adding k to every value adds k to the mean." },
    { q: "Ten numbers have mean 40. A new value 60 is added. The new mean is about:", a: "41.8", b: "50", c: "40", d: "45", ans: "A", why: "Total 400 + 60 = 460 over 11 values, about 41.8." },
    { q: "The median of 2, 4, 6, 8, 10, 12 is:", a: "7", b: "6", c: "8", d: "6.5", ans: "A", why: "The middle values 6 and 8 average to 7." },
    { q: "In a symmetric data set, the mean and median are:", a: "equal", b: "always different", c: "both zero", d: "both the extremes", ans: "A", why: "Symmetry places both at the centre." },
    { q: "Five values have mean 8. Four of them are 6, 7, 9, 10. The fifth is:", a: "8", b: "10", c: "9", d: "11", ans: "A", why: "Total = 8 × 5 = 40; the four known values add to 32, so the fifth is 8." },
    { q: "Adding two values whose sum equals twice the mean leaves the mean:", a: "unchanged", b: "higher", c: "lower", d: "doubled", ans: "A", why: "Their average equals the mean, so the balance point does not move." },
    { q: "For the data 12, 15, 18, 21, 24, the mean and median are:", a: "both 18", b: "20 and 18", c: "18 and 21", d: "both 20", ans: "A", why: "90 ÷ 5 = 18 and the middle value is 18." },
    { q: "The mean of the first 10 natural numbers is:", a: "5.5", b: "5", c: "6", d: "55", ans: "A", why: "55 ÷ 10 = 5.5." },
    { q: "The median of the first 10 natural numbers is:", a: "5.5", b: "5", c: "6", d: "10", ans: "A", why: "The middle values 5 and 6 average to 5.5." },
    { q: "If every value is multiplied by 3, the mean:", a: "triples", b: "stays the same", c: "increases by 3", d: "becomes one-third", ans: "A", why: "The total triples while the count is unchanged." },
    { q: "Seven numbers have mean 21. A value equal to 21 is removed. The new mean is:", a: "21", b: "18", c: "24", d: "20", ans: "A", why: "Removing the balance point itself leaves the mean unchanged." },
    { q: "The median of 15, 18, 20, 25, 30, 35 is:", a: "22.5", b: "20", c: "25", d: "23", ans: "A", why: "The middle values 20 and 25 average to 22.5." },
    { q: "In the data 3, 5, 5, 7, 9, the mode is:", a: "5", b: "3", c: "9", d: "7", ans: "A", why: "5 occurs more often than any other value." },
    { q: "Four numbers have mean 25. The number 40 is removed. The new mean is:", a: "20", b: "25", c: "22", d: "18", ans: "A", why: "Total 100 − 40 = 60 over 3 values, giving 20." },
    { q: "The sum of the deviations of all values from the mean is always:", a: "0", b: "1", c: "the mean", d: "the median", ans: "A", why: "Positive and negative deviations balance exactly." },
    { q: "A data set of 5 values has median 10. If a value much larger than 10 is added, the median:", a: "may stay the same or shift", b: "becomes that value", c: "always doubles", d: "becomes zero", ans: "A", why: "For 6 values the median is the mean of the two middle values, so it depends on where the new value falls." },
  ]),
];
