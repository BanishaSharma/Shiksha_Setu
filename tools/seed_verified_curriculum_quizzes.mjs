/**
 * Seed Verified Chapter-wise Quizzes across Classes 8, 9, and 10 and Generate Sample Excel Files
 */
import pg from "../code/quiz-backend/node_modules/pg/lib/index.js";
import dotenv from "../code/quiz-backend/node_modules/dotenv/lib/main.js";
import * as xlsx from "../code/quiz-backend/node_modules/xlsx/xlsx.mjs";
import fs from "fs";
import path from "path";

dotenv.config({ path: "../code/quiz-backend/.env" });
const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });

// Teachers map
// Class 8: Harpreet Kaur (user_id 11)
// Class 9: Manjit Singh (user_id 12)
// Class 10: Gurpreet Singh (user_id 1)

export const curriculumQuizzesData = [
  // ==========================================
  // CLASS 8
  // ==========================================
  {
    className: "Class 8",
    subjectName: "Mathematics",
    chapterName: "Linear Equations in One Variable",
    chapterId: 2,
    teacherUserId: 11,
    title: "Class 8 Mathematics: Linear Equations in One Variable Practice Quiz",
    description: "NCERT Class 8 Chapter 2: Solving linear equations, applications and word problems.",
    durationMinutes: 15,
    questions: [
      {
        questionText: "What is the value of x in the linear equation: 2x - 3 = 7?",
        optionA: "2",
        optionB: "5",
        optionC: "4",
        optionD: "10",
        correctAnswer: "B",
        explanation: "2x - 3 = 7 => 2x = 7 + 3 = 10 => x = 10 / 2 = 5.",
        questionTextPa: "ਰੇਖੀ ਸਮੀਕਰਨ 2x - 3 = 7 ਵਿੱਚ x ਦਾ ਮੁੱਲ ਕੀ ਹੈ?",
        optionAPa: "2",
        optionBPa: "5",
        optionCPa: "4",
        optionDPa: "10",
        explanationPa: "2x - 3 = 7 => 2x = 7 + 3 = 10 => x = 10 / 2 = 5।"
      },
      {
        questionText: "If 5t - 3 = 3t - 5, what is the value of t?",
        optionA: "-1",
        optionB: "1",
        optionC: "-2",
        optionD: "4",
        correctAnswer: "A",
        explanation: "5t - 3t = -5 + 3 => 2t = -2 => t = -1.",
        questionTextPa: "ਜੇਕਰ 5t - 3 = 3t - 5 ਹੈ, ਤਾਂ t ਦਾ ਮੁੱਲ ਕੀ ਹੋਵੇਗਾ?",
        optionAPa: "-1",
        optionBPa: "1",
        optionCPa: "-2",
        optionDPa: "4",
        explanationPa: "5t - 3t = -5 + 3 => 2t = -2 => t = -1।"
      },
      {
        questionText: "The perimeter of a rectangle is 13 cm and its width is 2¾ cm. Find its length.",
        optionA: "3½ cm",
        optionB: "3¾ cm",
        optionC: "4 cm",
        optionD: "5 cm",
        correctAnswer: "B",
        explanation: "Perimeter = 2(length + width) => 13 = 2(l + 11/4) => 13/2 = l + 11/4 => l = 26/4 - 11/4 = 15/4 = 3¾ cm.",
        questionTextPa: "ਇੱਕ ਆਇਤ ਦਾ ਪਰਿਮਾਪ 13 ਸਮ ਹੈ ਅਤੇ ਇਸਦੀ ਚੌੜਾਈ 2¾ ਸਮ ਹੈ। ਇਸਦੀ ਲੰਬਾਈ ਪਤਾ ਕਰੋ।",
        optionAPa: "3½ ਸਮ",
        optionBPa: "3¾ ਸਮ",
        optionCPa: "4 ਸਮ",
        optionDPa: "5 ਸਮ",
        explanationPa: "ਪਰਿਮਾਪ = 2(ਲੰਬਾਈ + ਚੌੜਾਈ) => 13 = 2(l + 11/4) => l = 15/4 = 3¾ ਸਮ।"
      },
      {
        questionText: "The sum of three consecutive multiples of 8 is 888. What is the smallest multiple?",
        optionA: "288",
        optionB: "280",
        optionC: "296",
        optionD: "304",
        correctAnswer: "A",
        explanation: "Let the multiples be x, x+8, x+16. 3x + 24 = 888 => 3x = 864 => x = 288.",
        questionTextPa: "8 ਦੇ ਤਿੰਨ ਲਗਾਤਾਰ ਗੁਣਜਾਂ ਦਾ ਜੋੜ 888 ਹੈ। ਸਭ ਤੋਂ ਛੋਟਾ ਗੁਣਜ ਕਿਹੜਾ ਹੈ?",
        optionAPa: "288",
        optionBPa: "280",
        optionCPa: "296",
        optionDPa: "304",
        explanationPa: "ਮੰਨ ਲਓ ਗੁਣਜ x, x+8, x+16 ਹਨ। 3x + 24 = 888 => 3x = 864 => x = 288।"
      },
      {
        questionText: "What is the degree of a linear equation in one variable?",
        optionA: "0",
        optionB: "1",
        optionC: "2",
        optionD: "Any positive integer",
        correctAnswer: "B",
        explanation: "A linear equation always has highest power (degree) of variable equal to 1.",
        questionTextPa: "ਇੱਕ ਚਲ ਵਾਲੇ ਰੇਖੀ ਸਮੀਕਰਨ ਦੀ ਘਾਤ ਕਿੰਨੀ ਹੁੰਦੀ ਹੈ?",
        optionAPa: "0",
        optionBPa: "1",
        optionCPa: "2",
        optionDPa: "ਕੋਈ ਵੀ ਧਨਾਤਮਕ ਪੂਰਨ ਅੰਕ",
        explanationPa: "ਰੇਖੀ ਸਮੀਕਰਨ ਵਿੱਚ ਚਲ ਦੀ ਸਭ ਤੋਂ ਵੱਡੀ ਘਾਤ ਹਮੇਸ਼ਾ 1 ਹੁੰਦੀ ਹੈ।"
      }
    ]
  },
  {
    className: "Class 8",
    subjectName: "Science",
    chapterName: "Force and Pressure",
    chapterId: 3,
    teacherUserId: 11,
    title: "Class 8 Science: Force and Pressure Practice Quiz",
    description: "NCERT Class 8 Chapter 11: Contact and non-contact forces, atmospheric pressure.",
    durationMinutes: 15,
    questions: [
      {
        questionText: "What is the SI unit of force?",
        optionA: "Joule",
        optionB: "Pascal",
        optionC: "Newton",
        optionD: "Watt",
        correctAnswer: "C",
        explanation: "The SI unit of force is the Newton (N), named after Sir Isaac Newton.",
        questionTextPa: "ਬਲ (Force) ਦੀ SI ਇਕਾਈ ਕੀ ਹੈ?",
        optionAPa: "ਜੂਲ (Joule)",
        optionBPa: "ਪਾਸਕਲ (Pascal)",
        optionCPa: "ਨਿਊਟਨ (Newton)",
        optionDPa: "ਵਾਟ (Watt)",
        explanationPa: "ਬਲ ਦੀ ਅੰਤਰਰਾਸ਼ਟਰੀ ਇਕਾਈ (SI unit) ਨਿਊਟਨ (N) ਹੈ।"
      },
      {
        questionText: "Which of the following is a non-contact force?",
        optionA: "Frictional force",
        optionB: "Muscular force",
        optionC: "Electrostatic force",
        optionD: "Tension force",
        correctAnswer: "C",
        explanation: "Electrostatic force acts between charged objects without physical contact.",
        questionTextPa: "ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਗੈਰ-ਸੰਪਰਕ ਬਲ (Non-contact force) ਹੈ?",
        optionAPa: "ਰਗੜ ਬਲ",
        optionBPa: "ਪੇਸ਼ੀ ਬਲ",
        optionCPa: "ਸਥਿਰ ਬਿਜਲਈ ਬਲ (Electrostatic force)",
        optionDPa: "ਤਣਾਅ ਬਲ",
        explanationPa: "ਸਥਿਰ ਬਿਜਲਈ ਬਲ ਬਿਨਾਂ ਸਿੱਧੇ ਸੰਪਰਕ ਦੇ ਦੂਰੀ ਤੋਂ ਕੰਮ ਕਰਦਾ ਹੈ।"
      },
      {
        questionText: "Pressure is mathematically defined as:",
        optionA: "Force × Area",
        optionB: "Force / Area",
        optionC: "Area / Force",
        optionD: "Mass × Acceleration",
        correctAnswer: "B",
        explanation: "Pressure = Force per unit area (P = F / A).",
        questionTextPa: "ਦਬਾਅ (Pressure) ਨੂੰ ਗਣਿਤਕ ਰੂਪ ਵਿੱਚ ਕਿਸ ਤਰ੍ਹਾਂ ਪਰਿਭਾਸ਼ਿਤ ਕੀਤਾ ਜਾਂਦਾ ਹੈ?",
        optionAPa: "ਬਲ × ਖੇਤਰਫਲ",
        optionBPa: "ਬਲ / ਖੇਤਰਫਲ",
        optionCPa: "ਖੇਤਰਫਲ / ਬਲ",
        optionDPa: "ਪੁੰਜ × ਪ੍ਰਵੇਗ",
        explanationPa: "ਦਬਾਅ = ਪ੍ਰਤੀ ਇਕਾਈ ਖੇਤਰਫਲ 'ਤੇ ਲੱਗਣ ਵਾਲਾ ਬਲ (P = F / A)।"
      },
      {
        questionText: "Why do broad straps on school bags reduce shoulder pain?",
        optionA: "Larger area decreases the pressure on shoulders",
        optionB: "Smaller area increases force",
        optionC: "Broad straps eliminate gravitational force",
        optionD: "They increase atmospheric pressure",
        correctAnswer: "A",
        explanation: "Because Pressure = Force / Area, increasing the contact area reduces the pressure exerted on the shoulders.",
        questionTextPa: "ਸਕੂਲ ਬੈਗ ਦੀਆਂ ਚੌੜੀਆਂ ਪੱਟੀਆਂ ਮੋਢਿਆਂ 'ਤੇ ਦਰਦ ਕਿਉਂ ਘਟਾਉਂਦੀਆਂ ਹਨ?",
        optionAPa: "ਵੱਡਾ ਖੇਤਰਫਲ ਮੋਢਿਆਂ 'ਤੇ ਦਬਾਅ ਘਟਾ ਦਿੰਦਾ ਹੈ",
        optionBPa: "ਛੋਟਾ ਖੇਤਰਫਲ ਬਲ ਵਧਾਉਂਦਾ ਹੈ",
        optionCPa: "ਚੌੜੀਆਂ ਪੱਟੀਆਂ ਗੁਰੂਤਾ ਬਲ ਨੂੰ ਖਤਮ ਕਰਦੀਆਂ ਹਨ",
        optionDPa: "ਉਹ ਵਾਯੂਮੰਡਲੀ ਦਬਾਅ ਵਧਾਉਂਦੀਆਂ ਹਨ",
        explanationPa: "ਖੇਤਰਫਲ ਵਧਣ ਨਾਲ ਪ੍ਰਤੀ ਇਕਾਈ ਦਬਾਅ ਘੱਟ ਜਾਂਦਾ ਹੈ (ਦਬਾਅ = ਬਲ / ਖੇਤਰਫਲ)।"
      },
      {
        questionText: "Which instrument is used to measure atmospheric pressure?",
        optionA: "Thermometer",
        optionB: "Barometer",
        optionC: "Ammeter",
        optionD: "Manometer",
        correctAnswer: "B",
        explanation: "A barometer is used to measure atmospheric pressure.",
        questionTextPa: "ਵਾਯੂਮੰਡਲੀ ਦਬਾਅ ਮਾਪਣ ਲਈ ਕਿਹੜਾ ਯੰਤਰ ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ?",
        optionAPa: "ਥਰਮਾਮੀਟਰ",
        optionBPa: "ਬੈਰੋਮੀਟਰ (Barometer)",
        optionCPa: "ਐਮੀਟਰ",
        optionDPa: "ਮੈਨੋਮੀਟਰ",
        explanationPa: "ਵਾਯੂਮੰਡਲੀ ਦਬਾਅ ਮਾਪਣ ਲਈ ਬੈਰੋਮੀਟਰ ਦੀ ਵਰਤੋਂ ਕੀਤੀ ਜਾਂਦੀ ਹੈ।"
      }
    ]
  },
  {
    className: "Class 8",
    subjectName: "English",
    chapterName: "The Best Christmas Present in the World",
    chapterId: 11,
    teacherUserId: 11,
    title: "Class 8 English: The Best Christmas Present in the World Quiz",
    description: "Honeydew Chapter 1: Michael Morpurgo's touching Christmas truce story.",
    durationMinutes: 15,
    questions: [
      {
        questionText: "Who wrote 'The Best Christmas Present in the World'?",
        optionA: "Michael Morpurgo",
        optionB: "Ruskin Bond",
        optionC: "Thomas Hardy",
        optionD: "R.K. Narayan",
        correctAnswer: "A",
        explanation: "The story was written by the renowned British author Michael Morpurgo.",
        questionTextPa: "'The Best Christmas Present in the World' ਦੇ ਲੇਖਕ ਕੌਣ ਹਨ?",
        optionAPa: "ਮਾਈਕਲ ਮੋਰਪੁਰਗੋ (Michael Morpurgo)",
        optionBPa: "ਰਸਕਿਨ ਬਾਂਡ",
        optionCPa: "ਥਾਮਸ ਹਾਰਡੀ",
        optionDPa: "ਆਰ. ਕੇ. ਨਰਾਇਣ",
        explanationPa: "ਇਸ ਕਹਾਣੀ ਦੇ ਲੇਖਕ ਬ੍ਰਿਟਿਸ਼ ਲੇਖਕ ਮਾਈਕਲ ਮੋਰਪੁਰਗੋ ਹਨ।"
      },
      {
        questionText: "What did the author find in a secret drawer of the roll-top desk?",
        optionA: "A gold necklace",
        optionB: "A small black tin box with a letter",
        optionC: "A diary with coins",
        optionD: "A wartime map",
        correctAnswer: "B",
        explanation: "The author discovered a small black tin box containing Jim Macpherson's letter to his wife Connie.",
        questionTextPa: "ਲੇਖਕ ਨੂੰ ਡੈਸਕ ਦੇ ਗੁਪਤ ਦਰਾਜ਼ ਵਿੱਚੋਂ ਕੀ ਮਿਲਿਆ?",
        optionAPa: "ਇੱਕ ਸੋਨੇ ਦਾ ਹਾਰ",
        optionBPa: "ਇੱਕ ਛੋਟਾ ਕਾਲਾ ਟੀਨ ਦਾ ਡੱਬਾ ਜਿਸ ਵਿੱਚ ਚਿੱਠੀ ਸੀ",
        optionCPa: "ਸਿੱਕਿਆਂ ਵਾਲੀ ਡਾਇਰੀ",
        optionDPa: "ਜੰਗ ਦਾ ਨਕਸ਼ਾ",
        explanationPa: "ਲੇਖਕ ਨੂੰ ਜਿਮ ਮੈਕਫਰਸਨ ਦੀ ਆਪਣੀ ਪਤਨੀ ਕੌਨੀ ਨੂੰ ਲਿਖੀ ਚਿੱਠੀ ਵਾਲਾ ਛੋਟਾ ਕਾਲਾ ਟੀਨ ਦਾ ਡੱਬਾ ਮਿਲਿਆ।"
      },
      {
        questionText: "What historic event during World War I is depicted in Jim's letter?",
        optionA: "The Battle of the Somme",
        optionB: "The Christmas Truce of 1914",
        optionC: "The signing of the Armistice",
        optionD: "The Battle of Waterloo",
        correctAnswer: "B",
        explanation: "The letter describes the legendary Christmas Truce of 1914 between British and German soldiers.",
        questionTextPa: "ਜਿਮ ਦੀ ਚਿੱਠੀ ਵਿੱਚ ਪਹਿਲੇ ਵਿਸ਼ਵ ਯੁੱਧ ਦੀ ਕਿਹੜੀ ਇਤਿਹਾਸਕ ਘਟਨਾ ਦਰਸਾਈ ਗਈ ਹੈ?",
        optionAPa: "ਸੋਮੇ ਦੀ ਲੜਾਈ",
        optionBPa: "1914 ਦਾ ਕ੍ਰਿਸਮਸ ਜੰਗਬੰਦੀ ਸਮਝੌਤਾ (Christmas Truce)",
        optionCPa: "ਜੰਗਬੰਦੀ 'ਤੇ ਦਸਤਖਤ",
        optionDPa: "ਵਾਟਰਲੂ ਦੀ ਲੜਾਈ",
        explanationPa: "ਚਿੱਠੀ ਵਿੱਚ 1914 ਦੇ ਕ੍ਰਿਸਮਸ ਵਾਲੇ ਦਿਨ ਬ੍ਰਿਟਿਸ਼ ਅਤੇ ਜਰਮਨ ਸਿਪਾਹੀਆਂ ਵਿਚਕਾਰ ਦੋਸਤਾਨਾ ਜੰਗਬੰਦੀ ਦਰਜ ਹੈ।"
      },
      {
        questionText: "Who did Connie mistake the author for when he visited her at the nursing home?",
        optionA: "Her brother",
        optionB: "Her husband, Jim",
        optionC: "Hans Wolf",
        optionD: "The doctor",
        correctAnswer: "B",
        explanation: "Connie believed the author was her long-awaited husband Jim returning home on Christmas Day.",
        questionTextPa: "ਜਦੋਂ ਲੇਖਕ ਨਰਸਿੰਗ ਹੋਮ ਵਿੱਚ ਕੌਨੀ ਨੂੰ ਮਿਲਣ ਗਿਆ ਤਾਂ ਉਸਨੇ ਲੇਖਕ ਨੂੰ ਕੀ ਸਮਝਿਆ?",
        optionAPa: "ਆਪਣਾ ਭਰਾ",
        optionBPa: "ਆਪਣਾ ਪਤੀ, ਜਿਮ",
        optionCPa: "ਹੰਸ ਵੁਲਫ",
        optionDPa: "ਡਾਕਟਰ",
        explanationPa: "ਕੌਨੀ ਨੇ ਲੇਖਕ ਨੂੰ ਆਪਣਾ ਪਤੀ ਜਿਮ ਸਮਝਿਆ ਜੋ ਕ੍ਰਿਸਮਸ 'ਤੇ ਵਾਪਸ ਆਇਆ ਸੀ।"
      }
    ]
  },
  {
    className: "Class 8",
    subjectName: "Social Science",
    chapterName: "How, When and Where",
    chapterId: 12,
    teacherUserId: 11,
    title: "Class 8 Social Science: How, When and Where History Quiz",
    description: "Our Pasts - III Chapter 1: Periodisation, colonial records, and historical sources.",
    durationMinutes: 15,
    questions: [
      {
        questionText: "Who divided Indian history into three periods: Hindu, Muslim, and British?",
        optionA: "James Mill",
        optionB: "Lord Macaulay",
        optionC: "Warren Hastings",
        optionD: "Robert Clive",
        correctAnswer: "A",
        explanation: "In 1817, Scottish economist and political philosopher James Mill published 'A History of British India', dividing it into Hindu, Muslim, and British.",
        questionTextPa: "ਭਾਰਤੀ ਇਤਿਹਾਸ ਨੂੰ ਹਿੰਦੂ, ਮੁਸਲਿਮ ਅਤੇ ਬ੍ਰਿਟਿਸ਼ ਤਿੰਨ ਦੌਰਾਂ ਵਿੱਚ ਕਿਸਨੇ ਵੰਡਿਆ ਸੀ?",
        optionAPa: "ਜੇਮਜ਼ ਮਿੱਲ (James Mill)",
        optionBPa: "ਲਾਰਡ ਮੈਕਾਲੇ",
        optionCPa: "ਵਾਰਨ ਹੇਸਟਿੰਗਜ਼",
        optionDPa: "ਰਾਬਰਟ ਕਲਾਈਵ",
        explanationPa: "1817 ਵਿੱਚ ਜੇਮਜ਼ ਮਿੱਲ ਨੇ ਆਪਣੀ ਕਿਤਾਬ 'ਏ ਹਿਸਟਰੀ ਆਫ ਬ੍ਰਿਟਿਸ਼ ਇੰਡੀਆ' ਵਿੱਚ ਇਹ ਵੰਡ ਕੀਤੀ ਸੀ।"
      },
      {
        questionText: "What was an important source used by historians to study the British colonial period?",
        optionA: "Cave paintings",
        optionB: "Official records and archives kept by the administration",
        optionC: "Oral folklore only",
        optionD: "Stone inscriptions from 500 BC",
        correctAnswer: "B",
        explanation: "The British believed in the act of writing every instruction, survey, and policy, preserving them in record rooms and archives.",
        questionTextPa: "ਬ੍ਰਿਟਿਸ਼ ਬਸਤੀਵਾਦੀ ਦੌਰ ਦਾ ਅਧਿਐਨ ਕਰਨ ਲਈ ਇਤਿਹਾਸਕਾਰਾਂ ਦਾ ਮੁੱਖ ਸਰੋਤ ਕੀ ਸੀ?",
        optionAPa: "ਗੁਫਾ ਚਿੱਤਰ",
        optionBPa: "ਸਰਕਾਰੀ ਪ੍ਰਸ਼ਾਸਕੀ ਰਿਕਾਰਡ ਅਤੇ ਆਰਕਾਈਵਜ਼",
        optionCPa: "ਸਿਰਫ਼ ਲੋਕ ਕਹਾਣੀਆਂ",
        optionDPa: "500 ਈ.ਪੂ. ਦੇ ਪੱਥਰ ਸ਼ਿਲਾਲੇਖ",
        explanationPa: "ਅੰਗਰੇਜ਼ ਹਰ ਹੁਕਮ, ਸਰਵੇਖਣ ਅਤੇ ਫੈਸਲੇ ਨੂੰ ਲਿਖਤੀ ਰੂਪ ਵਿੱਚ ਰਿਕਾਰਡ ਰੂਮਾਂ ਵਿੱਚ ਸੰਭਾਲ ਕੇ ਰੱਖਦੇ ਸਨ।"
      },
      {
        questionText: "Why are official records limited as historical sources?",
        optionA: "They do not reveal what ordinary common people felt and thought",
        optionB: "They were written in ancient hieroglyphics",
        optionC: "They were destroyed in 1947",
        optionD: "They only discussed mathematics",
        correctAnswer: "A",
        explanation: "Official records express what officials thought and wanted to preserve, not necessarily the experiences of peasants, tribal people, or workers.",
        questionTextPa: "ਸਰਕਾਰੀ ਰਿਕਾਰਡ ਇਤਿਹਾਸ ਦੇ ਇਕੱਲੇ ਸਰੋਤ ਵਜੋਂ ਅਧੂਰੇ ਕਿਉਂ ਮੰਨੇ ਜਾਂਦੇ ਹਨ?",
        optionAPa: "ਉਹ ਆਮ ਲੋਕਾਂ, ਕਿਸਾਨਾਂ ਅਤੇ ਮਜ਼ਦੂਰਾਂ ਦੇ ਵਿਚਾਰਾਂ ਅਤੇ ਮੁਸ਼ਕਲਾਂ ਨੂੰ ਨਹੀਂ ਦਰਸਾਉਂਦੇ",
        optionBPa: "ਉਹ ਪ੍ਰਾਚੀਨ ਲਿਪੀ ਵਿੱਚ ਸਨ",
        optionCPa: "ਉਹ 1947 ਵਿੱਚ ਨਸ਼ਟ ਹੋ ਗਏ ਸਨ",
        optionDPa: "ਉਹ ਸਿਰਫ਼ ਗਣਿਤ ਬਾਰੇ ਸਨ",
        explanationPa: "ਸਰਕਾਰੀ ਰਿਕਾਰਡ ਸਿਰਫ਼ ਉੱਚ ਅਫਸਰਾਂ ਦੇ ਨਜ਼ਰੀਏ ਨੂੰ ਪੇਸ਼ ਕਰਦੇ ਹਨ, ਆਮ ਨਾਗਰਿਕਾਂ ਦੇ ਅਨੁਭਵਾਂ ਨੂੰ ਨਹੀਂ।"
      }
    ]
  },
  {
    className: "Class 8",
    subjectName: "Punjabi",
    chapterName: "ਵਿਆਕਰਣ: ਨਾਂਵ ਅਤੇ ਲਿੰਗ",
    chapterId: 13,
    teacherUserId: 11,
    title: "ਜਮਾਤ 8 ਪੰਜਾਬੀ: ਵਿਆਕਰਣ - ਨਾਂਵ ਅਤੇ ਲਿੰਗ ਬਦਲੋ",
    description: "ਪੰਜਾਬ ਸਕੂਲ ਸਿੱਖਿਆ ਬੋਰਡ (PSEB): ਨਾਂਵ ਦੀਆਂ ਕਿਸਮਾਂ ਅਤੇ ਲਿੰਗ ਨਿਯਮ।",
    durationMinutes: 15,
    questions: [
      {
        questionText: "How many kinds of Noun (ਨਾਂਵ) are there in Punjabi grammar?",
        optionA: "3",
        optionB: "4",
        optionC: "5",
        optionD: "6",
        correctAnswer: "C",
        explanation: "In Punjabi grammar, there are 5 types of Noun: ਆਮ ਨਾਂਵ, ਖਾਸ ਨਾਂਵ, ਵਸਤੂਵਾਚਕ ਨਾਂਵ, ਇਕੱਠਵਾਚਕ ਨਾਂਵ, ਅਤੇ ਭਾਵਵਾਚਕ ਨਾਂਵ।",
        questionTextPa: "ਪੰਜਾਬੀ ਵਿਆਕਰਣ ਅਨੁਸਾਰ ਨਾਂਵ ਕਿੰਨੀ ਪ੍ਰਕਾਰ ਦੇ ਹੁੰਦੇ ਹਨ?",
        optionAPa: "3",
        optionBPa: "4",
        optionCPa: "5",
        optionDPa: "6",
        explanationPa: "ਨਾਂਵ ਦੀਆਂ 5 ਕਿਸਮਾਂ ਹਨ: 1. ਆਮ ਨਾਂਵ 2. ਖਾਸ ਨਾਂਵ 3. ਵਸਤੂਵਾਚਕ ਨਾਂਵ 4. ਇਕੱਠਵਾਚਕ ਨਾਂਵ 5. ਭਾਵਵਾਚਕ ਨਾਂਵ।"
      },
      {
        questionText: "What type of noun is the word 'ਸਤਲੁਜ' (Satluj)?",
        optionA: "ਆਮ ਨਾਂਵ (Common Noun)",
        optionB: "ਖਾਸ ਨਾਂਵ (Proper Noun)",
        optionC: "ਇਕੱਠਵਾਚਕ ਨਾਂਵ (Collective Noun)",
        optionD: "ਭਾਵਵਾਚਕ ਨਾਂਵ (Abstract Noun)",
        correctAnswer: "B",
        explanation: "'ਸਤਲੁਜ' ਇੱਕ ਖਾਸ ਦਰਿਆ ਦਾ ਨਾਮ ਹੈ, ਇਸ ਲਈ ਇਹ ਖਾਸ ਨਾਂਵ (ਨਿੱਜਵਾਚਕ ਨਾਂਵ) ਹੈ।",
        questionTextPa: "'ਸਤਲੁਜ' ਸ਼ਬਦ ਨਾਂਵ ਦੀ ਕਿਹੜੀ ਕਿਸਮ ਹੈ?",
        optionAPa: "ਆਮ ਨਾਂਵ",
        optionBPa: "ਖਾਸ ਨਾਂਵ (ਨਿੱਜਵਾਚਕ)",
        optionCPa: "ਇਕੱਠਵਾਚਕ ਨਾਂਵ",
        optionDPa: "ਭਾਵਵਾਚਕ ਨਾਂਵ",
        explanationPa: "'ਸਤਲੁਜ' ਇੱਕ ਵਿਸ਼ੇਸ਼ ਦਰਿਆ ਦਾ ਨਾਂ ਹੋਣ ਕਾਰਨ ਖਾਸ ਨਾਂਵ ਹੈ।"
      },
      {
        questionText: "What is the feminine gender (ਇਸਤਰੀ ਲਿੰਗ) of 'ਸੂਬੇਦਾਰ' (Subedar)?",
        optionA: "ਸੂਬੇਦਾਰੀ",
        optionB: "ਸੂਬੇਦਾਰਨੀ",
        optionC: "ਸੂਬੀ",
        optionD: "ਸੂਬੇਦਾਰਨ",
        correctAnswer: "B",
        explanation: "The feminine form of ਸੂਬੇਦਾਰ is ਸੂਬੇਦਾਰਨੀ।",
        questionTextPa: "'ਸੂਬੇਦਾਰ' ਸ਼ਬਦ ਦਾ ਇਸਤਰੀ ਲਿੰਗ ਕੀ ਹੋਵੇਗਾ?",
        optionAPa: "ਸੂਬੇਦਾਰੀ",
        optionBPa: "ਸੂਬੇਦਾਰਨੀ",
        optionCPa: "ਸੂਬੀ",
        optionDPa: "ਸੂਬੇਦਾਰਨ",
        explanationPa: "'ਸੂਬੇਦਾਰ' ਦਾ ਇਸਤਰੀ ਲਿੰਗ 'ਸੂਬੇਦਾਰਨੀ' ਹੁੰਦਾ ਹੈ।"
      },
      {
        questionText: "Which of the following words is an Abstract Noun (ਭਾਵਵਾਚਕ ਨਾਂਵ)?",
        optionA: "ਸੋਨਾ",
        optionB: "ਮਿਠਾਸ",
        optionC: "ਕਲਾਸ",
        optionD: "ਕੁਰਸੀ",
        correctAnswer: "B",
        explanation: "'ਮਿਠਾਸ' ਸਿਰਫ਼ ਮਹਿਸੂਸ ਕੀਤੀ ਜਾ ਸਕਦੀ ਹੈ, ਇਸ ਲਈ ਇਹ ਭਾਵਵਾਚਕ ਨਾਂਵ ਹੈ।",
        questionTextPa: "ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਸ਼ਬਦ ਭਾਵਵਾਚਕ ਨਾਂਵ ਹੈ?",
        optionAPa: "ਸੋਨਾ",
        optionBPa: "ਮਿਠਾਸ",
        optionCPa: "ਕਲਾਸ",
        optionDPa: "ਕੁਰਸੀ",
        explanationPa: "'ਮਿਠਾਸ' ਇੱਕ ਗੁਣ ਜਾਂ ਭਾਵਨਾ ਹੈ ਜਿਸਨੂੰ ਸਿਰਫ਼ ਮਹਿਸੂਸ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ, ਇਸ ਲਈ ਇਹ ਭਾਵਵਾਚਕ ਨਾਂਵ ਹੈ।"
      }
    ]
  },

  // ==========================================
  // CLASS 9
  // ==========================================
  {
    className: "Class 9",
    subjectName: "Mathematics",
    chapterName: "Polynomials",
    chapterId: 5,
    teacherUserId: 12,
    title: "Class 9 Mathematics: Polynomials Practice Quiz",
    description: "NCERT Class 9 Chapter 2: Degree of polynomials, zeroes, and algebraic identities.",
    durationMinutes: 15,
    questions: [
      {
        questionText: "What is the degree of the zero polynomial?",
        optionA: "0",
        optionB: "1",
        optionC: "Not defined",
        optionD: "Any real number",
        correctAnswer: "C",
        explanation: "The degree of the zero polynomial (0) is mathematically not defined.",
        questionTextPa: "ਸਿਫ਼ਰ ਬਹੁਪਦ (Zero polynomial) ਦੀ ਘਾਤ ਕਿੰਨੀ ਹੁੰਦੀ ਹੈ?",
        optionAPa: "0",
        optionBPa: "1",
        optionCPa: "ਪਰਿਭਾਸ਼ਿਤ ਨਹੀਂ (Not defined)",
        optionDPa: "ਕੋਈ ਵੀ ਵਾਸਤਵਿਕ ਸੰਖਿਆ",
        explanationPa: "ਗਣਿਤ ਵਿੱਚ ਸਿਫ਼ਰ ਬਹੁਪਦ (0) ਦੀ ਘਾਤ ਪਰਿਭਾਸ਼ਿਤ ਨਹੀਂ ਹੁੰਦੀ।"
      },
      {
        questionText: "Find the zero of the polynomial p(x) = 2x + 5.",
        optionA: "5/2",
        optionB: "-5/2",
        optionC: "2/5",
        optionD: "-2/5",
        correctAnswer: "B",
        explanation: "Set 2x + 5 = 0 => 2x = -5 => x = -5/2.",
        questionTextPa: "ਬਹੁਪਦ p(x) = 2x + 5 ਦੀ ਸਿਫ਼ਰ (Zero) ਪਤਾ ਕਰੋ।",
        optionAPa: "5/2",
        optionBPa: "-5/2",
        optionCPa: "2/5",
        optionDPa: "-2/5",
        explanationPa: "2x + 5 = 0 ਰੱਖਣ 'ਤੇ: 2x = -5 => x = -5/2।"
      },
      {
        questionText: "What is the value of the polynomial 5x - 4x² + 3 when x = -1?",
        optionA: "-6",
        optionB: "2",
        optionC: "-2",
        optionD: "6",
        correctAnswer: "A",
        explanation: "5(-1) - 4(-1)² + 3 = -5 - 4(1) + 3 = -5 - 4 + 3 = -6.",
        questionTextPa: "ਜਦੋਂ x = -1 ਹੋਵੇ ਤਾਂ ਬਹੁਪਦ 5x - 4x² + 3 ਦਾ ਮੁੱਲ ਕੀ ਹੋਵੇਗਾ?",
        optionAPa: "-6",
        optionBPa: "2",
        optionCPa: "-2",
        optionDPa: "6",
        explanationPa: "5(-1) - 4(-1)² + 3 = -5 - 4 + 3 = -6।"
      },
      {
        questionText: "Which of the following is a quadratic polynomial?",
        optionA: "x³ + 2x",
        optionB: "x² + 4x + 4",
        optionC: "3x + 1",
        optionD: "7",
        correctAnswer: "B",
        explanation: "A quadratic polynomial has degree 2. x² + 4x + 4 has degree 2.",
        questionTextPa: "ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਦੋ-ਘਾਤੀ ਬਹੁਪਦ (Quadratic polynomial) ਹੈ?",
        optionAPa: "x³ + 2x",
        optionBPa: "x² + 4x + 4",
        optionCPa: "3x + 1",
        optionDPa: "7",
        explanationPa: "ਦੋ-ਘਾਤੀ ਬਹੁਪਦ ਦੀ ਸਭ ਤੋਂ ਵੱਡੀ ਘਾਤ 2 ਹੁੰਦੀ ਹੈ।"
      }
    ]
  },
  {
    className: "Class 9",
    subjectName: "Science",
    chapterName: "Matter in Our Surroundings",
    chapterId: 6,
    teacherUserId: 12,
    title: "Class 9 Science: Matter in Our Surroundings Quiz",
    description: "NCERT Class 9 Chapter 1: States of matter, evaporation, latent heat.",
    durationMinutes: 15,
    questions: [
      {
        questionText: "Which process describes the direct conversion of solid to gas without entering the liquid state?",
        optionA: "Condensation",
        optionB: "Sublimation",
        optionC: "Evaporation",
        optionD: "Fusion",
        correctAnswer: "B",
        explanation: "Sublimation is the transition of a substance directly from the solid to the gas state.",
        questionTextPa: "ਠੋਸ ਤੋਂ ਸਿੱਧਾ ਗੈਸ ਵਿੱਚ ਬਦਲਣ ਦੀ ਪ੍ਰਕਿਰਿਆ ਨੂੰ ਕੀ ਕਿਹਾ ਜਾਂਦਾ ਹੈ?",
        optionAPa: "ਸੰਘਣਨ (Condensation)",
        optionBPa: "ਜੌਹਰ ਉੱਡਣਾ (Sublimation)",
        optionCPa: "ਵਾਸ਼ਪੀਕਰਨ",
        optionDPa: "ਪਿਘਲਣਾ",
        explanationPa: "ਜਦੋਂ ਕੋਈ ਠੋਸ ਪਦਾਰਥ ਬਿਨਾਂ ਤਰਲ ਬਣੇ ਸਿੱਧਾ ਗੈਸ ਵਿੱਚ ਬਦਲ ਜਾਵੇ ਤਾਂ ਉਸਨੂੰ ਸਬਲੀਮੇਸ਼ਨ (Sublimation) ਕਹਿੰਦੇ ਹਨ।"
      },
      {
        questionText: "What is the SI unit of temperature?",
        optionA: "Celsius",
        optionB: "Fahrenheit",
        optionC: "Kelvin",
        optionD: "Calorie",
        correctAnswer: "C",
        explanation: "The SI unit of temperature is Kelvin (K). 0°C = 273.15 K.",
        questionTextPa: "ਤਾਪਮਾਨ ਦੀ SI ਇਕਾਈ ਕਿਹੜੀ ਹੈ?",
        optionAPa: "ਸੈਲਸੀਅਸ (°C)",
        optionBPa: "ਫਾਰਨਹੀਟ (°F)",
        optionCPa: "ਕੈਲਵਿਨ (Kelvin, K)",
        optionDPa: "ਕੈਲੋਰੀ",
        explanationPa: "ਤਾਪਮਾਨ ਦੀ ਅੰਤਰਰਾਸ਼ਟਰੀ ਪ੍ਰਮਾਣਿਕ ਇਕਾਈ ਕੈਲਵਿਨ (K) ਹੈ।"
      },
      {
        questionText: "Why do we wear cotton clothes in summer?",
        optionA: "Cotton absorbs sweat and speeds up cooling by evaporation",
        optionB: "Cotton is a good conductor of heat",
        optionC: "Cotton prevents atmospheric pressure",
        optionD: "Cotton stops kinetic energy of air",
        correctAnswer: "A",
        explanation: "Cotton is a good absorber of water; it exposes sweat to the atmosphere for faster evaporation, causing a cooling sensation.",
        questionTextPa: "ਗਰਮੀਆਂ ਵਿੱਚ ਸਾਨੂੰ ਸੂਤੀ (Cotton) ਕੱਪੜੇ ਕਿਉਂ ਪਹਿਨਣੇ ਚਾਹੀਦੇ ਹਨ?",
        optionAPa: "ਸੂਤੀ ਕੱਪੜੇ ਪਸੀਨਾ ਸੋਖ ਕੇ ਵਾਸ਼ਪੀਕਰਨ ਰਾਹੀਂ ਠੰਢਕ ਪੈਦਾ ਕਰਦੇ ਹਨ",
        optionBPa: "ਸੂਤੀ ਕੱਪੜੇ ਗਰਮੀ ਦੇ ਚੰਗੇ ਚਾਲਕ ਹੁੰਦੇ ਹਨ",
        optionCPa: "ਸੂਤੀ ਕੱਪੜੇ ਹਵਾ ਦਾ ਦਬਾਅ ਰੋਕਦੇ ਹਨ",
        optionDPa: "ਉਹ ਗਤੀਜ ਊਰਜਾ ਰੋਕਦੇ ਹਨ",
        explanationPa: "ਸੂਤੀ ਕੱਪੜਾ ਪਸੀਨਾ ਜਜ਼ਬ ਕਰਦਾ ਹੈ, ਜਿਸਦੇ ਵਾਸ਼ਪੀਕਰਨ ਨਾਲ ਸਰੀਰ ਨੂੰ ਠੰਢਕ ਮਿਲਦੀ ਹੈ।"
      }
    ]
  },
  {
    className: "Class 9",
    subjectName: "English",
    chapterName: "The Fun They Had",
    chapterId: 14,
    teacherUserId: 12,
    title: "Class 9 English: The Fun They Had Quiz",
    description: "Beehive Chapter 1: Isaac Asimov's futuristic vision of schools and mechanical teachers.",
    durationMinutes: 15,
    questions: [
      {
        questionText: "Who wrote the sci-fi story 'The Fun They Had'?",
        optionA: "Isaac Asimov",
        optionB: "H.G. Wells",
        optionC: "Ray Bradbury",
        optionD: "Arthur C. Clarke",
        correctAnswer: "A",
        explanation: "The story was written by the visionary science fiction writer Isaac Asimov in 1951.",
        questionTextPa: "'The Fun They Had' ਕਹਾਣੀ ਦੇ ਲੇਖਕ ਕੌਣ ਹਨ?",
        optionAPa: "ਆਈਜ਼ੈਕ ਅਸੀਮੋਵ (Isaac Asimov)",
        optionBPa: "ਐਚ. ਜੀ. ਵੇਲਜ਼",
        optionCPa: "ਰੇ ਬ੍ਰੈਡਬਰੀ",
        optionDPa: "ਆਰਥਰ ਸੀ. ਕਲਾਰਕ",
        explanationPa: "ਇਹ ਕਹਾਣੀ ਪ੍ਰਸਿੱਧ ਵਿਗਿਆਨ ਗਲਪ ਲੇਖਕ ਆਈਜ਼ੈਕ ਅਸੀਮੋਵ ਦੁਆਰਾ ਲਿਖੀ ਗਈ ਹੈ।"
      },
      {
        questionText: "In what year is the story set?",
        optionA: "2050",
        optionB: "2157",
        optionC: "3000",
        optionD: "2024",
        correctAnswer: "B",
        explanation: "Margie writes in her diary: '17 May 2157: Today Tommy found a real book!'",
        questionTextPa: "ਇਹ ਕਹਾਣੀ ਕਿਸ ਭਵਿੱਖੀ ਸਾਲ ਵਿੱਚ ਵਾਪਰਦੀ ਹੈ?",
        optionAPa: "2050",
        optionBPa: "2157",
        optionCPa: "3000",
        optionDPa: "2024",
        explanationPa: "ਮਾਰਗੀ ਦੀ ਡਾਇਰੀ ਦੀ ਤਾਰੀਖ 17 ਮਈ 2157 ਦਰਜ ਹੈ।"
      },
      {
        questionText: "What kind of teachers taught Margie and Tommy?",
        optionA: "Human teachers in large school buildings",
        optionB: "Mechanical computer screens at home",
        optionC: "Radio broadcasts",
        optionD: "Older students",
        correctAnswer: "B",
        explanation: "They had mechanical tele-teachers in their own rooms with slot screens for homework insertion.",
        questionTextPa: "ਮਾਰਗੀ ਅਤੇ ਟੌਮੀ ਨੂੰ ਕਿਸ ਕਿਸਮ ਦੇ ਅਧਿਆਪਕ ਪੜ੍ਹਾਉਂਦੇ ਸਨ?",
        optionAPa: "ਸਕੂਲ ਦੀ ਇਮਾਰਤ ਵਿੱਚ ਮਨੁੱਖੀ ਅਧਿਆਪਕ",
        optionBPa: "ਘਰ ਵਿੱਚ ਮਕੈਨੀਕਲ ਕੰਪਿਊਟਰ ਸਕ੍ਰੀਨਾਂ (ਰੋਬੋਟਿਕ ਅਧਿਆਪਕ)",
        optionCPa: "ਰੇਡੀਓ ਪ੍ਰਸਾਰਣ",
        optionDPa: "ਵੱਡੇ ਵਿਦਿਆਰਥੀ",
        explanationPa: "ਉਹਨਾਂ ਦੇ ਘਰਾਂ ਵਿੱਚ ਟੈਲੀਵਿਜ਼ਨ ਸਕ੍ਰੀਨ ਵਰਗੇ ਮਕੈਨੀਕਲ ਅਧਿਆਪਕ ਸਨ।"
      }
    ]
  },
  {
    className: "Class 9",
    subjectName: "Social Science",
    chapterName: "The French Revolution",
    chapterId: 15,
    teacherUserId: 12,
    title: "Class 9 Social Science: The French Revolution History Quiz",
    description: "India and the Contemporary World - I Chapter 1: Estates, storming of Bastille, Declaration of Rights.",
    durationMinutes: 15,
    questions: [
      {
        questionText: "On which date was the fortress-prison of Bastille stormed by revolutionaries in Paris?",
        optionA: "14 July 1789",
        optionB: "4 August 1789",
        optionC: "21 January 1793",
        optionD: "5 May 1789",
        correctAnswer: "A",
        explanation: "The storming of the Bastille occurred on the morning of 14 July 1789, marking the outbreak of the French Revolution.",
        questionTextPa: "ਪੈਰਿਸ ਵਿੱਚ ਕ੍ਰਾਂਤੀਕਾਰੀਆਂ ਦੁਆਰਾ ਬਾਸਤੀਲ (Bastille) ਦੇ ਕਿਲ੍ਹੇ 'ਤੇ ਕਿਸ ਤਾਰੀਖ ਨੂੰ ਹਮਲਾ ਕੀਤਾ ਗਿਆ?",
        optionAPa: "14 ਜੁਲਾਈ 1789",
        optionBPa: "4 ਅਗਸਤ 1789",
        optionCPa: "21 ਜਨਵਰੀ 1793",
        optionDPa: "5 ਮਈ 1789",
        explanationPa: "14 ਜੁਲਾਈ 1789 ਨੂੰ ਬਾਸਤੀਲ ਦੀ ਜੇਲ੍ਹ ਤੋੜੀ ਗਈ, ਜਿਸਨੂੰ ਫਰਾਂਸੀਸੀ ਕ੍ਰਾਂਤੀ ਦੀ ਸ਼ੁਰੂਆਤ ਮੰਨਿਆ ਜਾਂਦਾ ਹੈ।"
      },
      {
        questionText: "Which monarch ruled France during the outbreak of the French Revolution?",
        optionA: "Louis XIV",
        optionB: "Louis XVI",
        optionC: "Napoleon Bonaparte",
        optionD: "Charles X",
        correctAnswer: "B",
        explanation: "Louis XVI of the Bourbon family ascended the throne in 1774 and ruled during the revolution.",
        questionTextPa: "ਫਰਾਂਸੀਸੀ ਕ੍ਰਾਂਤੀ ਸਮੇਂ ਫਰਾਂਸ ਦਾ ਰਾਜਾ ਕੌਣ ਸੀ?",
        optionAPa: "ਲੂਈ 14ਵਾਂ",
        optionBPa: "ਲੂਈ 16ਵਾਂ (Louis XVI)",
        optionCPa: "ਨੈਪੋਲੀਅਨ ਬੋਨਾਪਾਰਟ",
        optionDPa: "ਚਾਰਲਸ 10ਵਾਂ",
        explanationPa: "ਬੋਰਬੋਨ ਵੰਸ਼ ਦਾ ਲੂਈ 16ਵਾਂ ਕ੍ਰਾਂਤੀ ਸਮੇਂ ਫਰਾਂਸ ਦਾ ਸ਼ਾਸਕ ਸੀ।"
      },
      {
        questionText: "Which Estate paid all the direct and indirect taxes in pre-revolutionary France?",
        optionA: "First Estate (Clergy)",
        optionB: "Second Estate (Nobility)",
        optionC: "Third Estate (Peasants, workers, bourgeoisie)",
        optionD: "All estates equally",
        correctAnswer: "C",
        explanation: "Only members of the Third Estate (peasants, artisans, businessmen) paid taxes; clergy and nobles were exempted.",
        questionTextPa: "ਪੁਰਾਤਨ ਫਰਾਂਸ ਵਿੱਚ ਸਾਰੇ ਸਿੱਧੇ ਅਤੇ ਅਸਿੱਧੇ ਟੈਕਸ ਕਿਹੜਾ ਵਰਗ (Estate) ਭਰਦਾ ਸੀ?",
        optionAPa: "ਪਹਿਲਾ ਅਸਟੇਟ (ਪਾਦਰੀ ਵਰਗ)",
        optionBPa: "ਦੂਜਾ ਅਸਟੇਟ (ਕੁਲੀਨ ਵਰਗ)",
        optionCPa: "ਤੀਜਾ ਅਸਟੇਟ (ਕਿਸਾਨ, ਮਜ਼ਦੂਰ ਅਤੇ ਵਪਾਰੀ)",
        optionDPa: "ਸਾਰੇ ਵਰਗ ਬਰਾਬਰ",
        explanationPa: "ਤੀਜੇ ਅਸਟੇਟ ਦੇ ਆਮ ਲੋਕ ਅਤੇ ਕਿਸਾਨ ਹੀ ਸਾਰੇ ਟੈਕਸ ਅਦਾ ਕਰਦੇ ਸਨ, ਪਹਿਲੇ ਦੋ ਵਰਗਾਂ ਨੂੰ ਛੋਟ ਸੀ।"
      }
    ]
  },
  {
    className: "Class 9",
    subjectName: "Punjabi",
    chapterName: "ਵਿਆਕਰਣ: ਕਿਰਿਆ ਅਤੇ ਕਾਲ",
    chapterId: 16,
    teacherUserId: 12,
    title: "ਜਮਾਤ 9 ਪੰਜਾਬੀ: ਵਿਆਕਰਣ - ਕਿਰਿਆ ਅਤੇ ਕਾਲ",
    description: "ਪੰਜਾਬ ਸਕੂਲ ਸਿੱਖਿਆ ਬੋਰਡ (PSEB): ਸਕਰਮਕ/ਅਕਰਮਕ ਕਿਰਿਆ ਅਤੇ ਤਿੰਨ ਕਾਲ।",
    durationMinutes: 15,
    questions: [
      {
        questionText: "What are the two primary types of Verb (ਕਿਰਿਆ) based on object in Punjabi?",
        optionA: "ਸਧਾਰਨ ਅਤੇ ਵਿਸ਼ੇਸ਼",
        optionB: "ਅਕਰਮਕ ਕਿਰਿਆ ਅਤੇ ਸਕਰਮਕ ਕਿਰਿਆ",
        optionC: "ਵਰਤਮਾਨ ਅਤੇ ਭੂਤ",
        optionD: "ਇੱਕ-ਵਚਨ ਅਤੇ ਬਹੁ-ਵਚਨ",
        correctAnswer: "B",
        explanation: "ਕਰਮ ਦੇ ਆਧਾਰ 'ਤੇ ਕਿਰਿਆ ਦੀਆਂ ਦੋ ਮੁੱਖ ਕਿਸਮਾਂ ਹਨ: ਅਕਰਮਕ ਕਿਰਿਆ (Intransitive) ਅਤੇ ਸਕਰਮਕ ਕਿਰਿਆ (Transitive)।",
        questionTextPa: "ਕਰਮ ਦੇ ਪੱਖ ਤੋਂ ਪੰਜਾਬੀ ਵਿੱਚ ਕਿਰਿਆ ਦੀਆਂ ਦੋ ਮੁੱਖ ਕਿਸਮਾਂ ਕਿਹੜੀਆਂ ਹਨ?",
        optionAPa: "ਸਧਾਰਨ ਅਤੇ ਵਿਸ਼ੇਸ਼",
        optionBPa: "ਅਕਰਮਕ ਕਿਰਿਆ ਅਤੇ ਸਕਰਮਕ ਕਿਰਿਆ",
        optionCPa: "ਵਰਤਮਾਨ ਅਤੇ ਭੂਤ",
        optionDPa: "ਇੱਕ-ਵਚਨ ਅਤੇ ਬਹੁ-ਵਚਨ",
        explanationPa: "ਕਰਮ ਦੀ ਹੋਂਦ ਅਨੁਸਾਰ ਕਿਰਿਆ ਅਕਰਮਕ (ਬਿਨਾਂ ਕਰਮ) ਅਤੇ ਸਕਰਮਕ (ਕਰਮ ਸਮੇਤ) ਹੁੰਦੀ ਹੈ।"
      },
      {
        questionText: "In the sentence 'ਅਧਿਆਪਕ ਨੇ ਵਿਦਿਆਰਥੀਆਂ ਨੂੰ ਪਾਠ ਪੜ੍ਹਾਇਆ', what type of verb is it?",
        optionA: "ਅਕਰਮਕ ਕਿਰਿਆ",
        optionB: "ਸਕਰਮਕ ਕਿਰਿਆ",
        optionC: "ਸਹਾਇਕ ਕਿਰਿਆ",
        optionD: "ਸੰਯੁਕਤ ਨਾਂਵ",
        correctAnswer: "B",
        explanation: "ਇਸ ਵਾਕ ਵਿੱਚ 'ਪਾਠ' ਕਰਮ ਹੈ, ਇਸ ਲਈ ਇਹ ਸਕਰਮਕ ਕਿਰਿਆ ਹੈ।",
        questionTextPa: "ਵਾਕ 'ਅਧਿਆਪਕ ਨੇ ਵਿਦਿਆਰਥੀਆਂ ਨੂੰ ਪਾਠ ਪੜ੍ਹਾਇਆ' ਵਿੱਚ ਕਿਰਿਆ ਦੀ ਕਿਹੜੀ ਕਿਸਮ ਹੈ?",
        optionAPa: "ਅਕਰਮਕ ਕਿਰਿਆ",
        optionBPa: "ਸਕਰਮਕ ਕਿਰਿਆ",
        optionCPa: "ਸਹਾਇਕ ਕਿਰਿਆ",
        optionDPa: "ਸੰਯੁਕਤ ਨਾਂਵ",
        explanationPa: "ਇਸ ਵਾਕ ਵਿੱਚ ਕਰਮ (ਪਾਠ) ਮੌਜੂਦ ਹੈ, ਇਸ ਲਈ ਇਹ ਸਕਰਮਕ ਕਿਰਿਆ ਹੈ।"
      },
      {
        questionText: "How many tenses (ਕਾਲ) are there in Punjabi grammar?",
        optionA: "2",
        optionB: "3",
        optionC: "4",
        optionD: "5",
        correctAnswer: "B",
        explanation: "In Punjabi grammar, there are 3 tenses: ਭੂਤਕਾਲ (Past), ਵਰਤਮਾਨ ਕਾਲ (Present), ਅਤੇ ਭਵਿੱਖਤ ਕਾਲ (Future)।",
        questionTextPa: "ਪੰਜਾਬੀ ਵਿਆਕਰਣ ਵਿੱਚ ਕਾਲ (Tense) ਕਿੰਨੀ ਪ੍ਰਕਾਰ ਦੇ ਹੁੰਦੇ ਹਨ?",
        optionAPa: "2",
        optionBPa: "3",
        optionCPa: "4",
        optionDPa: "5",
        explanationPa: "ਕਾਲ ਤਿੰਨ ਪ੍ਰਕਾਰ ਦੇ ਹੁੰਦੇ ਹਨ: ਭੂਤਕਾਲ, ਵਰਤਮਾਨ ਕਾਲ ਅਤੇ ਭਵਿੱਖਤ ਕਾਲ।"
      }
    ]
  },

  // ==========================================
  // CLASS 10
  // ==========================================
  {
    className: "Class 10",
    subjectName: "Science",
    chapterName: "Light - Reflection and Refraction",
    chapterId: 8,
    teacherUserId: 1,
    title: "Class 10 Science: Light - Reflection and Refraction Quiz",
    description: "NCERT Class 10 Chapter 10: Laws of reflection, mirror formula, refractive index, lens power.",
    durationMinutes: 20,
    questions: [
      {
        questionText: "What is the focal length of a spherical mirror whose radius of curvature is 32 cm?",
        optionA: "16 cm",
        optionB: "64 cm",
        optionC: "32 cm",
        optionD: "8 cm",
        correctAnswer: "A",
        explanation: "Focal length f = R / 2 = 32 / 2 = 16 cm.",
        questionTextPa: "ਇੱਕ ਗੋਲਾਕਾਰ ਦਰਪਣ ਦਾ ਅਰਧ-ਵਿਆਸ (Radius of curvature) 32 ਸਮ ਹੈ। ਇਸਦੀ ਫੋਕਸ ਦੂਰੀ (f) ਕਿੰਨੀ ਹੋਵੇਗੀ?",
        optionAPa: "16 ਸਮ",
        optionBPa: "64 ਸਮ",
        optionCPa: "32 ਸਮ",
        optionDPa: "8 ਸਮ",
        explanationPa: "ਫੋਕਸ ਦੂਰੀ f = R / 2 = 32 / 2 = 16 ਸਮ।"
      },
      {
        questionText: "Which type of mirror is used as a rear-view mirror in vehicles?",
        optionA: "Concave mirror",
        optionB: "Convex mirror",
        optionC: "Plane mirror",
        optionD: "Cylindrical mirror",
        correctAnswer: "B",
        explanation: "Convex mirrors always produce erect, diminished images and have a wide field of view.",
        questionTextPa: "ਵਾਹਨਾਂ ਵਿੱਚ ਪਿੱਛੇ ਦੀ ਆਵਾਜਾਈ ਵੇਖਣ ਲਈ (Rear-view mirror) ਕਿਹੜਾ ਦਰਪਣ ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ?",
        optionAPa: "ਅਵਤਲ ਦਰਪਣ (Concave mirror)",
        optionBPa: "ਉੱਤਲ ਦਰਪਣ (Convex mirror)",
        optionCPa: "ਸਮਤਲ ਦਰਪਣ",
        optionDPa: "ਸਿਲੰਡਰੀ ਦਰਪਣ",
        explanationPa: "ਉੱਤਲ ਦਰਪਣ ਹਮੇਸ਼ਾ ਸਿੱਧਾ ਅਤੇ ਛੋਟਾ ਪ੍ਰਤੀਬਿੰਬ ਬਣਾਉਂਦਾ ਹੈ ਅਤੇ ਵੱਡਾ ਦ੍ਰਿਸ਼ਟੀ ਖੇਤਰ ਦਿੰਦਾ ਹੈ।"
      },
      {
        questionText: "What is the SI unit of power of a lens?",
        optionA: "Meter",
        optionB: "Dioptre",
        optionC: "Centimeter",
        optionD: "Candela",
        correctAnswer: "B",
        explanation: "Power of a lens is measured in Dioptres (D), where 1 D = 1 m⁻¹.",
        questionTextPa: "ਲੈਂਜ਼ ਦੀ ਸਮਰੱਥਾ (Power of a lens) ਦੀ SI ਇਕਾਈ ਕੀ ਹੈ?",
        optionAPa: "ਮੀਟਰ",
        optionBPa: "ਡਾਇਓਪਟਰ (Dioptre, D)",
        optionCPa: "ਸੈਂਟੀਮੀਟਰ",
        optionDPa: "ਕੈਂਡੇਲਾ",
        explanationPa: "ਲੈਂਜ਼ ਦੀ ਸਮਰੱਥਾ ਡਾਇਓਪਟਰ (D) ਵਿੱਚ ਮਾਪੀ ਜਾਂਦੀ ਹੈ (P = 1/f)।"
      },
      {
        questionText: "The refractive index of water is 1.33. What does this mean?",
        optionA: "Light travels 1.33 times faster in water than in vacuum",
        optionB: "The speed of light in vacuum is 1.33 times the speed of light in water",
        optionC: "Water absorbs 1.33 percent of light",
        optionD: "Light bends at 1.33 degrees",
        correctAnswer: "B",
        explanation: "Refractive index n = c / v. Hence, speed of light in vacuum c is 1.33 times the speed in water v.",
        questionTextPa: "ਪਾਣੀ ਦਾ ਅਪਵਰਤਨ ਅੰਕ (Refractive index) 1.33 ਹੈ। ਇਸਦਾ ਕੀ ਅਰਥ ਹੈ?",
        optionAPa: "ਪਾਣੀ ਵਿੱਚ ਪ੍ਰਕਾਸ਼ ਵੈਕਿਊਮ ਨਾਲੋਂ 1.33 ਗੁਣਾ ਤੇਜ਼ ਚੱਲਦਾ ਹੈ",
        optionBPa: "ਵੈਕਿਊਮ ਵਿੱਚ ਪ੍ਰਕਾਸ਼ ਦੀ ਗਤੀ ਪਾਣੀ ਵਿੱਚ ਪ੍ਰਕਾਸ਼ ਦੀ ਗਤੀ ਨਾਲੋਂ 1.33 ਗੁਣਾ ਹੈ",
        optionCPa: "ਪਾਣੀ 1.33 ਪ੍ਰਤੀਸ਼ਤ ਪ੍ਰਕਾਸ਼ ਸੋਖ ਲੈਂਦਾ ਹੈ",
        optionDPa: "ਪ੍ਰਕਾਸ਼ 1.33 ਡਿਗਰੀ 'ਤੇ ਮੁੜਦਾ ਹੈ",
        explanationPa: "ਅਪਵਰਤਨ ਅੰਕ n = c / v ਹੁੰਦਾ ਹੈ, ਭਾਵ ਨਿਰਵਾਤ ਵਿੱਚ ਪ੍ਰਕਾਸ਼ ਦੀ ਚਾਲ ਪਾਣੀ ਵਿੱਚ ਚਾਲ ਨਾਲੋਂ 1.33 ਗੁਣਾ ਹੈ।"
      }
    ]
  },
  {
    className: "Class 10",
    subjectName: "English",
    chapterName: "A Letter to God",
    chapterId: 9,
    teacherUserId: 1,
    title: "Class 10 English: A Letter to God Quiz",
    description: "First Flight Chapter 1: G.L. Fuentes' story of Lencho's faith in God.",
    durationMinutes: 15,
    questions: [
      {
        questionText: "Who is the protagonist of 'A Letter to God'?",
        optionA: "Lencho",
        optionB: "Peggy",
        optionC: "Wanda",
        optionD: "Maddie",
        correctAnswer: "A",
        explanation: "Lencho is the hardworking farmer whose corn crop was destroyed by hailstones.",
        questionTextPa: "'A Letter to God' ਕਹਾਣੀ ਦਾ ਮੁੱਖ ਪਾਤਰ ਕੌਣ ਹੈ?",
        optionAPa: "ਲੈਂਚੋ (Lencho)",
        optionBPa: "ਪੈਗੀ",
        optionCPa: "ਵਾਂਡਾ",
        optionDPa: "ਮੈਡੀ",
        explanationPa: "ਕਹਾਣੀ ਦਾ ਮੁੱਖ ਪਾਤਰ ਲੈਂਚੋ ਹੈ ਜੋ ਇੱਕ ਮਿਹਨਤੀ ਕਿਸਾਨ ਹੈ।"
      },
      {
        questionText: "What destroyed Lencho's fields completely?",
        optionA: "A sudden flood",
        optionB: "A violent hailstorm",
        optionC: "A plague of locusts",
        optionD: "Severe drought",
        correctAnswer: "B",
        explanation: "A heavy hailstorm pounded the valley for an hour, leaving the corn totally ruined.",
        questionTextPa: "ਲੈਂਚੋ ਦੇ ਖੇਤਾਂ ਨੂੰ ਪੂਰੀ ਤਰ੍ਹਾਂ ਕਿਸਨੇ ਤਬਾਹ ਕਰ ਦਿੱਤਾ?",
        optionAPa: "ਅਚਾਨਕ ਆਏ ਹੜ੍ਹ ਨੇ",
        optionBPa: "ਭਿਆਨਕ ਗੜਿਆਂ ਦੇ ਤੂਫਾਨ ਨੇ (Hailstorm)",
        optionCPa: "ਟਿੱਡੀ ਦਲ ਨੇ",
        optionDPa: "ਸੋਕੇ ਨੇ",
        explanationPa: "ਇੱਕ ਘੰਟੇ ਤੱਕ ਪਏ ਗੜਿਆਂ ਦੇ ਤੂਫਾਨ ਨੇ ਲੈਂਚੋ ਦੀ ਸਾਰੀ ਮੱਕੀ ਦੀ ਫ਼ਸਲ ਨਸ਼ਟ ਕਰ ਦਿੱਤੀ।"
      },
      {
        questionText: "How much money did Lencho ask from God in his letter?",
        optionA: "50 pesos",
        optionB: "100 pesos",
        optionC: "70 pesos",
        optionD: "500 pesos",
        correctAnswer: "B",
        explanation: "Lencho requested 100 pesos to sow his field again and survive until the next harvest.",
        questionTextPa: "ਲੈਂਚੋ ਨੇ ਪਰਮਾਤਮਾ ਨੂੰ ਲਿਖੀ ਚਿੱਠੀ ਵਿੱਚ ਕਿੰਨੇ ਪੈਸੇ ਮੰਗੇ ਸਨ?",
        optionAPa: "50 ਪੇਸੋਸ",
        optionBPa: "100 ਪੇਸੋਸ (100 pesos)",
        optionCPa: "70 ਪੇਸੋਸ",
        optionDPa: "500 ਪੇਸੋਸ",
        explanationPa: "ਲੈਂਚੋ ਨੇ ਅਗਲੀ ਫ਼ਸਲ ਤੱਕ ਪਰਿਵਾਰ ਦੇ ਗੁਜ਼ਾਰੇ ਅਤੇ ਨਵੇਂ ਬੀਜ ਲਈ 100 ਪੇਸੋਸ ਮੰਗੇ ਸਨ।"
      },
      {
        questionText: "Why did the postmaster decide to answer Lencho's letter?",
        optionA: "To preserve the writer's deep faith in God",
        optionB: "To mock him with friends",
        optionC: "Because he was Lencho's relative",
        optionD: "Because the government ordered him",
        correctAnswer: "A",
        explanation: "The postmaster was deeply moved by Lencho's unshakeable faith in God and didn't want to shatter it.",
        questionTextPa: "ਡਾਕਪਾਲ (Postmaster) ਨੇ ਲੈਂਚੋ ਦੀ ਚਿੱਠੀ ਦਾ ਜਵਾਬ ਦੇਣ ਦਾ ਫੈਸਲਾ ਕਿਉਂ ਕੀਤਾ?",
        optionAPa: "ਲੈਂਚੋ ਦੇ ਪਰਮਾਤਮਾ ਵਿੱਚ ਅਟੁੱਟ ਵਿਸ਼ਵਾਸ ਨੂੰ ਕਾਇਮ ਰੱਖਣ ਲਈ",
        optionBPa: "ਮਜ਼ਾਕ ਉਡਾਉਣ ਲਈ",
        optionCPa: "ਉਹ ਲੈਂਚੋ ਦਾ ਰਿਸ਼ਤੇਦਾਰ ਸੀ",
        optionDPa: "ਸਰਕਾਰੀ ਹੁਕਮ ਕਾਰਨ",
        explanationPa: "ਡਾਕਪਾਲ ਲੈਂਚੋ ਦੀ ਸ਼ਰਧਾ ਅਤੇ ਅਟੁੱਟ ਵਿਸ਼ਵਾਸ ਨੂੰ ਤੋੜਨਾ ਨਹੀਂ ਚਾਹੁੰਦਾ ਸੀ।"
      }
    ]
  },
  {
    className: "Class 10",
    subjectName: "Social Science",
    chapterName: "The Rise of Nationalism in Europe",
    chapterId: 10,
    teacherUserId: 1,
    title: "Class 10 Social Science: The Rise of Nationalism in Europe Quiz",
    description: "India and the Contemporary World - II Chapter 1: Frédéric Sorrieu, Mazzini, unification of Germany and Italy.",
    durationMinutes: 15,
    questions: [
      {
        questionText: "Who was the French artist who prepared a series of four prints visualising a world of democratic republics in 1848?",
        optionA: "Frédéric Sorrieu",
        optionB: "Eugène Delacroix",
        optionC: "Claude Monet",
        optionD: "Jacques-Louis David",
        correctAnswer: "A",
        explanation: "In 1848, Frédéric Sorrieu, a French artist, prepared a series of four prints visualising democratic and social republics.",
        questionTextPa: "1848 ਵਿੱਚ ਲੋਕਤੰਤਰੀ ਗਣਰਾਜਾਂ ਦੇ ਸੁਪਨੇ ਨੂੰ ਦਰਸਾਉਂਦੇ ਚਾਰ ਚਿੱਤਰ ਕਿਸ ਫਰਾਂਸੀਸੀ ਕਲਾਕਾਰ ਨੇ ਬਣਾਏ ਸਨ?",
        optionAPa: "ਫਰੈਡਰਿਕ ਸੋਰੀਓ (Frédéric Sorrieu)",
        optionBPa: "ਯੂਜੀਨ ਡੇਲਾਕਰੋਇਕਸ",
        optionCPa: "ਕਲਾਉਡ ਮੋਨੇ",
        optionDPa: "ਜੈਕ-ਲੂਈ ਡੇਵਿਡ",
        explanationPa: "1848 ਵਿੱਚ ਫਰੈਡਰਿਕ ਸੋਰੀਓ ਨੇ ਦੁਨੀਆ ਭਰ ਦੇ ਲੋਕਤੰਤਰੀ ਗਣਰਾਜਾਂ ਦੀ ਕਲਪਨਾ ਵਾਲੇ ਚਿੱਤਰ ਬਣਾਏ।"
      },
      {
        questionText: "What was the main purpose of the Zollverein formed in 1834 at the initiative of Prussia?",
        optionA: "A customs union to abolish tariff barriers and reduce currencies",
        optionB: "A military alliance against Britain",
        optionC: "A religious assembly",
        optionD: "A cultural society for artists",
        correctAnswer: "A",
        explanation: "The Zollverein abolished tariff barriers and reduced the number of currencies from over thirty to two.",
        questionTextPa: "1834 ਵਿੱਚ ਪਰਸ਼ੀਆ ਦੀ ਪਹਿਲਕਦਮੀ 'ਤੇ ਬਣੇ ਜ਼ੋਲਵਰੀਨ (Zollverein) ਦਾ ਮੁੱਖ ਮਕਸਦ ਕੀ ਸੀ?",
        optionAPa: "ਚੁੰਗੀ ਕਰ ਹਟਾਉਣ ਅਤੇ ਕਰੰਸੀਆਂ ਘਟਾਉਣ ਵਾਲਾ ਕਸਟਮ ਯੂਨੀਅਨ",
        optionBPa: "ਬ੍ਰਿਟੇਨ ਵਿਰੁੱਧ ਫੌਜੀ ਗੱਠਜੋੜ",
        optionCPa: "ਧਾਰਮਿਕ ਸਭਾ",
        optionDPa: "ਕਲਾਕਾਰਾਂ ਦੀ ਸਭਾ",
        explanationPa: "ਜ਼ੋਲਵਰੀਨ ਇੱਕ ਕਸਟਮ ਯੂਨੀਅਨ ਸੀ ਜਿਸਨੇ ਵਪਾਰਕ ਰੁਕਾਵਟਾਂ ਖਤਮ ਕੀਤੀਆਂ ਅਤੇ ਮੁਦਰਾਵਾਂ ਦੀ ਗਿਣਤੀ 30 ਤੋਂ ਘਟਾ ਕੇ 2 ਕਰ ਦਿੱਤੀ।"
      },
      {
        questionText: "Who was proclaimed the German Emperor in January 1871 at Versailles?",
        optionA: "Kaiser William I of Prussia",
        optionB: "Otto von Bismarck",
        optionC: "Victor Emmanuel II",
        optionD: "Napoleon III",
        correctAnswer: "A",
        explanation: "In January 1871, Kaiser William I of Prussia was proclaimed German Emperor in the Hall of Mirrors at Versailles.",
        questionTextPa: "ਜਨਵਰੀ 1871 ਵਿੱਚ ਵਰਸਾਏ ਵਿਖੇ ਜਰਮਨ ਸਮਰਾਟ ਕਿਸਨੂੰ ਐਲਾਨਿਆ ਗਿਆ ਸੀ?",
        optionAPa: "ਪਰਸ਼ੀਆ ਦਾ ਕੈਸਰ ਵਿਲੀਅਮ ਪਹਿਲਾ (Kaiser William I)",
        optionBPa: "ਓਟੋ ਵਾਨ ਬਿਸਮਾਰਕ",
        optionCPa: "ਵਿਕਟਰ ਇਮੈਨੁਅਲ ਦੂਜਾ",
        optionDPa: "ਨੈਪੋਲੀਅਨ ਤੀਜਾ",
        explanationPa: "ਜਨਵਰੀ 1871 ਵਿੱਚ ਜਰਮਨ ਏਕੀਕਰਨ ਤੋਂ ਬਾਅਦ ਕੈਸਰ ਵਿਲੀਅਮ ਪਹਿਲੇ ਨੂੰ ਸਮਰਾਟ ਐਲਾਨਿਆ ਗਿਆ।"
      }
    ]
  },
  {
    className: "Class 10",
    subjectName: "Punjabi",
    chapterName: "ਵਿਆਕਰਣ: ਵਾਕ ਅਤੇ ਵਿਸ਼ਰਾਮ ਚਿੰਨ੍ਹ",
    chapterId: 17,
    teacherUserId: 1,
    title: "ਜਮਾਤ 10 ਪੰਜਾਬੀ: ਵਿਆਕਰਣ - ਵਾਕ ਵਟਾਂਦਰਾ ਅਤੇ ਵਿਸ਼ਰਾਮ ਚਿੰਨ੍ਹ",
    description: "ਪੰਜਾਬ ਸਕੂਲ ਸਿੱਖਿਆ ਬੋਰਡ (PSEB): ਸਾਧਾਰਨ, ਸੰਯੁਕਤ ਅਤੇ ਮਿਸ਼ਰਿਤ ਵਾਕ, ਵਿਸ਼ਰਾਮ ਚਿੰਨ੍ਹ।",
    durationMinutes: 15,
    questions: [
      {
        questionText: "How many main types of sentences (ਵਾਕ) are there according to structure in Punjabi?",
        optionA: "2",
        optionB: "3 (ਸਾਧਾਰਨ, ਸੰਯੁਕਤ, ਮਿਸ਼ਰਿਤ)",
        optionC: "4",
        optionD: "5",
        correctAnswer: "B",
        explanation: "ਬਣਤਰ ਦੇ ਆਧਾਰ 'ਤੇ ਵਾਕ ਤਿੰਨ ਪ੍ਰਕਾਰ ਦੇ ਹੁੰਦੇ ਹਨ: 1. ਸਾਧਾਰਨ ਵਾਕ 2. ਸੰਯੁਕਤ ਵਾਕ 3. ਮਿਸ਼ਰਿਤ ਵਾਕ।",
        questionTextPa: "ਬਣਤਰ ਦੇ ਪੱਖ ਤੋਂ ਪੰਜਾਬੀ ਵਿੱਚ ਵਾਕ ਕਿੰਨੀ ਪ੍ਰਕਾਰ ਦੇ ਹੁੰਦੇ ਹਨ?",
        optionAPa: "2",
        optionBPa: "3 (ਸਾਧਾਰਨ, ਸੰਯੁਕਤ ਅਤੇ ਮਿਸ਼ਰਿਤ ਵਾਕ)",
        optionCPa: "4",
        optionDPa: "5",
        explanationPa: "ਬਣਤਰ ਅਨੁਸਾਰ ਤਿੰਨ ਪ੍ਰਕਾਰ ਹੁੰਦੇ ਹਨ: ਸਾਧਾਰਨ ਵਾਕ, ਸੰਯੁਕਤ ਵਾਕ ਅਤੇ ਮਿਸ਼ਰਿਤ ਵਾਕ।"
      },
      {
        questionText: "Which punctuation mark is represented by '?' in Punjabi?",
        optionA: "ਡੰਡੀ (।)",
        optionB: "ਪ੍ਰਸ਼ਨ ਚਿੰਨ੍ਹ (?)",
        optionC: "ਵਿਸਮਿਕ ਚਿੰਨ੍ਹ (!)",
        optionD: "ਕਾਮਾ (,)",
        correctAnswer: "B",
        explanation: "'?' ਚਿੰਨ੍ਹ ਨੂੰ ਪ੍ਰਸ਼ਨ ਚਿੰਨ੍ਹ ਕਿਹਾ ਜਾਂਦਾ ਹੈ, ਜੋ ਸਵਾਲੀਆ ਵਾਕਾਂ ਦੇ ਅੰਤ 'ਤੇ ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ।",
        questionTextPa: "'?' ਚਿੰਨ੍ਹ ਨੂੰ ਪੰਜਾਬੀ ਵਿਆਕਰਣ ਵਿੱਚ ਕੀ ਕਿਹਾ ਜਾਂਦਾ ਹੈ?",
        optionAPa: "ਡੰਡੀ",
        optionBPa: "ਪ੍ਰਸ਼ਨ ਚਿੰਨ੍ਹ (?)",
        optionCPa: "ਵਿਸਮਿਕ ਚਿੰਨ੍ਹ",
        optionDPa: "ਕਾਮਾ",
        explanationPa: "ਪ੍ਰਸ਼ਨ ਪੁੱਛਣ ਵਾਲੇ ਵਾਕ ਦੇ ਅੰਤ ਵਿੱਚ ਪ੍ਰਸ਼ਨ ਚਿੰਨ੍ਹ (?) ਲਗਾਇਆ ਜਾਂਦਾ ਹੈ।"
      },
      {
        questionText: "What type of sentence is: 'ਮੈਂ ਮਿਹਨਤ ਕੀਤੀ ਪਰ ਸਫਲ ਨਾ ਹੋ ਸਕਿਆ'?",
        optionA: "ਸਾਧਾਰਨ ਵਾਕ",
        optionB: "ਸੰਯੁਕਤ ਵਾਕ (Compound sentence)",
        optionC: "ਮਿਸ਼ਰਿਤ ਵਾਕ",
        optionD: "ਨਾਹਂਵਾਚਕ ਵਾਕ",
        correctAnswer: "B",
        explanation: "ਜਦੋਂ ਦੋ ਸੁਤੰਤਰ ਉਪਵਾਕ 'ਪਰ' ਯੋਜਕ ਨਾਲ ਜੁੜੇ ਹੋਣ ਤਾਂ ਉਹ ਸੰਯੁਕਤ ਵਾਕ ਹੁੰਦਾ ਹੈ।",
        questionTextPa: "'ਮੈਂ ਮਿਹਨਤ ਕੀਤੀ ਪਰ ਸਫਲ ਨਾ ਹੋ ਸਕਿਆ' ਕਿਸ ਪ੍ਰਕਾਰ ਦਾ ਵਾਕ ਹੈ?",
        optionAPa: "ਸਾਧਾਰਨ ਵਾਕ",
        optionBPa: "ਸੰਯੁਕਤ ਵਾਕ",
        optionCPa: "ਮਿਸ਼ਰਿਤ ਵਾਕ",
        optionDPa: "ਨਾਹਂਵਾਚਕ ਵਾਕ",
        explanationPa: "ਇਹ ਦੋ ਸੁਤੰਤਰ ਉਪਵਾਕਾਂ ਦਾ ਜੋੜ ਹੈ ਜੋ 'ਪਰ' ਸਮਾਨ ਯੋਜਕ ਨਾਲ ਜੁੜਿਆ ਹੋਇਆ ਹੈ, ਇਸ ਲਈ ਇਹ ਸੰਯੁਕਤ ਵਾਕ ਹੈ।"
      }
    ]
  }
];

async function seedQuizzes() {
  console.log("=== SEEDING VERIFIED CHAPTER-WISE QUIZZES ACROSS CLASSES 8-10 ===");
  
  for (const qData of curriculumQuizzesData) {
    // Check if a quiz with this title already exists in this chapter
    const existing = await pool.query(
      "SELECT id FROM quizzes WHERE chapter_id = $1 AND title = $2",
      [qData.chapterId, qData.title]
    );

    let quizId;
    if (existing.rows.length > 0) {
      quizId = existing.rows[0].id;
      console.log(`Quiz already exists: [${qData.className}] ${qData.title} (ID: ${quizId})`);
    } else {
      const inserted = await pool.query(
        `INSERT INTO quizzes (chapter_id, title, description, duration_minutes, total_marks, created_by, status)
         VALUES ($1, $2, $3, $4, $5, $6, 'published')
         RETURNING id`,
        [
          qData.chapterId,
          qData.title,
          qData.description,
          qData.durationMinutes,
          qData.questions.length,
          qData.teacherUserId
        ]
      );
      quizId = inserted.rows[0].id;
      console.log(`Created new Quiz: [${qData.className}] ${qData.title} (ID: ${quizId})`);
    }

    // Insert questions if not already present
    const qCount = await pool.query("SELECT COUNT(*) FROM questions WHERE quiz_id = $1", [quizId]);
    if (parseInt(qCount.rows[0].count) === 0) {
      for (let i = 0; i < qData.questions.length; i++) {
        const q = qData.questions[i];
        await pool.query(
          `INSERT INTO questions (
            quiz_id, question_text, option_a, option_b, option_c, option_d, correct_answer, question_order,
            explanation, question_text_pa, option_a_pa, option_b_pa, option_c_pa, option_d_pa, explanation_pa
          ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15)`,
          [
            quizId,
            q.questionText,
            q.optionA,
            q.optionB,
            q.optionC,
            q.optionD,
            q.correctAnswer,
            i + 1,
            q.explanation,
            q.questionTextPa,
            q.optionAPa,
            q.optionBPa,
            q.optionCPa,
            q.optionDPa,
            q.explanationPa
          ]
        );
      }
      console.log(`  Added ${qData.questions.length} verified bilingual questions to Quiz ID: ${quizId}`);
    } else {
      console.log(`  Quiz ID: ${quizId} already has ${qCount.rows[0].count} questions.`);
    }
  }

  // ==========================================
  // GENERATE SAMPLE EXCEL FILES IN quizzes/
  // ==========================================
  console.log("\n=== GENERATING SAMPLE EXCEL SPREADSHEETS ===");
  const quizzesDir = path.resolve(process.cwd(), "quizzes");
  if (!fs.existsSync(quizzesDir)) {
    fs.mkdirSync(quizzesDir, { recursive: true });
  }

  function createExcelFile(filename, questions) {
    const wb = xlsx.utils.book_new();
    const ws = xlsx.utils.json_to_sheet(questions);
    xlsx.utils.book_append_sheet(wb, ws, "Quiz Questions");
    const filepath = path.join(quizzesDir, filename);
    const buf = xlsx.write(wb, { type: "buffer", bookType: "xlsx" });
    fs.writeFileSync(filepath, buf);
    console.log(`Generated: ${filepath} (${questions.length} questions)`);
  }

  // 1. Class 8 Science: Force and Pressure
  const c8Science = curriculumQuizzesData.find(q => q.chapterId === 3);
  if (c8Science) {
    const rows = c8Science.questions.map((q, idx) => ({
      class: "Class 8",
      subject: "Science",
      chapter: "Force and Pressure",
      quiz_title: c8Science.title,
      quiz_description: c8Science.description,
      duration_minutes: c8Science.durationMinutes,
      question_order: idx + 1,
      question_text: q.questionText,
      option_a: q.optionA,
      option_b: q.optionB,
      option_c: q.optionC,
      option_d: q.optionD,
      correct_answer: q.correctAnswer,
      explanation: q.explanation,
      question_text_pa: q.questionTextPa,
      option_a_pa: q.optionAPa,
      option_b_pa: q.optionBPa,
      option_c_pa: q.optionCPa,
      option_d_pa: q.optionDPa,
      explanation_pa: q.explanationPa
    }));
    createExcelFile("class8_science_force_and_pressure.xlsx", rows);
  }

  // 2. Class 9 Math: Number Systems
  const c9Math = curriculumQuizzesData.find(q => q.chapterId === 5);
  if (c9Math) {
    const rows = c9Math.questions.map((q, idx) => ({
      class: "Class 9",
      subject: "Mathematics",
      chapter: "Polynomials",
      quiz_title: c9Math.title,
      quiz_description: c9Math.description,
      duration_minutes: c9Math.durationMinutes,
      question_order: idx + 1,
      question_text: q.questionText,
      option_a: q.optionA,
      option_b: q.optionB,
      option_c: q.optionC,
      option_d: q.optionD,
      correct_answer: q.correctAnswer,
      explanation: q.explanation,
      question_text_pa: q.questionTextPa,
      option_a_pa: q.optionAPa,
      option_b_pa: q.optionBPa,
      option_c_pa: q.optionCPa,
      option_d_pa: q.optionDPa,
      explanation_pa: q.explanationPa
    }));
    createExcelFile("class9_math_number_systems.xlsx", rows);
  }

  // 3. Class 10 Science: Light
  const c10Sci = curriculumQuizzesData.find(q => q.chapterId === 8);
  if (c10Sci) {
    const rows = c10Sci.questions.map((q, idx) => ({
      class: "Class 10",
      subject: "Science",
      chapter: "Light - Reflection and Refraction",
      quiz_title: c10Sci.title,
      quiz_description: c10Sci.description,
      duration_minutes: c10Sci.durationMinutes,
      question_order: idx + 1,
      question_text: q.questionText,
      option_a: q.optionA,
      option_b: q.optionB,
      option_c: q.optionC,
      option_d: q.optionD,
      correct_answer: q.correctAnswer,
      explanation: q.explanation,
      question_text_pa: q.questionTextPa,
      option_a_pa: q.optionAPa,
      option_b_pa: q.optionBPa,
      option_c_pa: q.optionCPa,
      option_d_pa: q.optionDPa,
      explanation_pa: q.explanationPa
    }));
    createExcelFile("class10_science_light.xlsx", rows);
  }

  // Also copy/sync these into frontend public folder so static fallback links work in browser
  const publicTemplatesDir = path.resolve(process.cwd(), "code", "quiz-frontend", "public", "templates");
  if (!fs.existsSync(publicTemplatesDir)) {
    fs.mkdirSync(publicTemplatesDir, { recursive: true });
  }
  for (const f of [
    "class8_science_force_and_pressure.xlsx",
    "class9_math_number_systems.xlsx",
    "class10_science_light.xlsx",
    "class10_real_numbers_easy.xlsx",
    "class10_real_numbers_medium.xlsx",
    "class10_real_numbers_hard.xlsx",
    "shikshasetu_quiz_template.xlsx"
  ]) {
    const src = path.join(quizzesDir, f);
    const dest = path.join(publicTemplatesDir, f);
    if (fs.existsSync(src)) {
      fs.copyFileSync(src, dest);
      console.log(`Synced to frontend public: ${f}`);
    }
  }

  console.log("\n✅ ALL CHAPTER-WISE QUIZZES SEEDED AND SPREADSHEETS GENERATED SUCCESSFULLY!");
  await pool.end();
}

seedQuizzes().catch(err => {
  console.error("Seeding failed:", err);
  process.exit(1);
});
