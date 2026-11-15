import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { createQuerySchema, updateStatusSchema } from "./query.schema.js";
import { createQuizSchema } from "./teacher.schema.js";
import { createClassSchema, createSubjectSchema, createChapterSchema } from "./admin.schema.js";

describe("validation schemas", () => {
  it("accepts open, answered, and resolved doubt statuses", () => {
    assert.equal(updateStatusSchema.parse({ status: "open" }).status, "open");
    assert.equal(updateStatusSchema.parse({ status: "answered" }).status, "answered");
    assert.equal(updateStatusSchema.parse({ status: "resolved" }).status, "resolved");
    assert.throws(() => updateStatusSchema.parse({ status: "closed" }));
  });

  it("does not auto-translate Punjabi user content", () => {
    const input = createQuerySchema.parse({
      subjectId: 1,
      title: "ਵਰਗਮੂਲ ਕਿਵੇਂ ਕੱਢੀਏ?",
      description: "ਮੈਂ ਅਧਿਆਇ 1 ਵਿੱਚ ਫਸ ਗਿਆ ਹਾਂ ਅਤੇ ਹੋਰ ਵਿਆਖਿਆ ਚਾਹੁੰਦਾ ਹਾਂ।"
    });
    assert.equal(input.title, "ਵਰਗਮੂਲ ਕਿਵੇਂ ਕੱਢੀਏ?");
    assert.equal(input.description.includes("ਅਧਿਆਇ"), true);
  });

  it("requires four MCQ options and a correct answer", () => {
    const quiz = createQuizSchema.parse({
      chapterId: 1,
      title: "Chapter Test",
      questions: [
        {
          questionText: "2 + 2 = ?",
          questionTextPa: "2 + 2 = ?",
          optionA: "3",
          optionB: "4",
          optionC: "5",
          optionD: "6",
          correctAnswer: "B",
          explanation: "2 + 2 is 4."
        }
      ]
    });
    assert.equal(quiz.questions[0]?.correctAnswer, "B");
    assert.equal(quiz.questions[0]?.explanation, "2 + 2 is 4.");
  });

  it("validates curriculum names for admin management", () => {
    assert.equal(createClassSchema.parse({ name: "Class 8" }).name, "Class 8");
    assert.equal(createSubjectSchema.parse({ classId: 1, name: "Mathematics" }).name, "Mathematics");
    assert.equal(createChapterSchema.parse({ subjectId: 2, name: "Real Numbers" }).name, "Real Numbers");
  });
});
