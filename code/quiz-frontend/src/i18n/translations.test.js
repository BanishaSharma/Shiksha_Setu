import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { translations } from "./translations.js";

describe("bilingual dictionary", () => {
  it("keeps matching English and Punjabi keys", () => {
    const enKeys = Object.keys(translations.en).sort();
    const paKeys = Object.keys(translations.pa).sort();
    assert.deepEqual(paKeys, enKeys);
  });

  it("covers quiz, dashboard, and error strings", () => {
    const required = [
      "submitQuiz",
      "quizCompleted",
      "explanation",
      "weakChapters",
      "curriculum",
      "networkError",
      "answered"
    ];
    for (const key of required) {
      assert.ok(translations.en[key]);
      assert.ok(translations.pa[key]);
    }
  });
});
