-- ============================================================
-- ShikshaSetu — Sample quizzes for every class and subject
-- Seed: 004_seed_class_subject_quizzes.sql
--
-- SAMPLE DEVELOPMENT DATA (not official complete syllabus).
-- Adds Punjabi plus missing English/Social Science chapters,
-- then one 5-question published practice quiz per class-subject.
-- ============================================================

-- ---------- SUBJECTS: Punjabi for Classes 8, 9, 10 ----------
INSERT INTO subjects (id, class_id, name) VALUES
(13, 1, 'Punjabi'),
(14, 2, 'Punjabi'),
(15, 3, 'Punjabi')
ON CONFLICT (id) DO UPDATE SET class_id = EXCLUDED.class_id, name = EXCLUDED.name;

SELECT setval('subjects_id_seq', (SELECT MAX(id) FROM subjects));

-- ---------- CHAPTERS for subjects that had none ----------
INSERT INTO chapters (id, subject_id, name) VALUES
-- Class 8 English, Social Science, Punjabi
(11, 11, 'The Best Christmas Present in the World'),
(12, 12, 'How, When and Where'),
(13, 13, 'ਵਿਆਕਰਣ: ਨਾਂਵ ਅਤੇ ਲਿੰਗ'),
-- Class 9 English, Social Science, Punjabi
(14, 9, 'The Fun They Had'),
(15, 10, 'The French Revolution'),
(16, 14, 'ਵਿਆਕਰਣ: ਕਿਰਿਆ ਅਤੇ ਕਾਲ'),
-- Class 10 Punjabi
(17, 15, 'ਵਿਆਕਰਣ: ਵਾਕ ਅਤੇ ਵਿਸ਼ਰਾਮ ਚਿੰਨ੍ਹ')
ON CONFLICT (id) DO UPDATE SET subject_id = EXCLUDED.subject_id, name = EXCLUDED.name;

SELECT setval('chapters_id_seq', (SELECT MAX(id) FROM chapters));

-- ---------- QUIZZES: one 5-mark practice set per class-subject ----------
INSERT INTO quizzes (id, chapter_id, title, description, duration_minutes, total_marks, status) VALUES
(13, 1,  'Class 8 Mathematics — Rational Numbers Practice', 'Sample Class 8 Mathematics practice. Not a complete official syllabus.', 15, 5, 'published'),
(14, 3,  'Class 8 Science — Force and Pressure Practice', 'Sample Class 8 Science practice. Not a complete official syllabus.', 15, 5, 'published'),
(15, 11, 'Class 8 English — Comprehension Practice', 'Sample Class 8 English practice. Not a complete official syllabus.', 15, 5, 'published'),
(16, 12, 'Class 8 Social Science — How, When and Where', 'Sample Class 8 Social Science practice. Not a complete official syllabus.', 15, 5, 'published'),
(17, 13, 'Class 8 Punjabi — ਨਾਂਵ ਅਤੇ ਲਿੰਗ ਅਭਿਆਸ', 'ਸੈਂਪਲ ਕਲਾਸ 8 ਪੰਜਾਬੀ ਅਭਿਆਸ। ਇਹ ਪੂਰਾ ਅਧਿਕਾਰਤ ਸਿਲੇਬਸ ਨਹੀਂ ਹੈ।', 15, 5, 'published'),
(18, 4,  'Class 9 Mathematics — Number Systems Practice', 'Sample Class 9 Mathematics practice. Not a complete official syllabus.', 15, 5, 'published'),
(19, 6,  'Class 9 Science — Matter in Our Surroundings', 'Sample Class 9 Science practice. Not a complete official syllabus.', 15, 5, 'published'),
(20, 14, 'Class 9 English — The Fun They Had', 'Sample Class 9 English practice. Not a complete official syllabus.', 15, 5, 'published'),
(21, 15, 'Class 9 Social Science — French Revolution', 'Sample Class 9 Social Science practice. Not a complete official syllabus.', 15, 5, 'published'),
(22, 16, 'Class 9 Punjabi — ਕਿਰਿਆ ਅਤੇ ਕਾਲ ਅਭਿਆਸ', 'ਸੈਂਪਲ ਕਲਾਸ 9 ਪੰਜਾਬੀ ਅਭਿਆਸ। ਇਹ ਪੂਰਾ ਅਧਿਕਾਰਤ ਸਿਲੇਬਸ ਨਹੀਂ ਹੈ।', 15, 5, 'published'),
(23, 7,  'Class 10 Mathematics — Real Numbers Practice', 'Sample Class 10 Mathematics practice. Not a complete official syllabus.', 15, 5, 'published'),
(24, 8,  'Class 10 Science — Light Practice', 'Sample Class 10 Science practice. Not a complete official syllabus.', 15, 5, 'published'),
(25, 9,  'Class 10 English — A Letter to God Practice', 'Sample Class 10 English practice. Not a complete official syllabus.', 15, 5, 'published'),
(26, 10, 'Class 10 Social Science — Nationalism in Europe', 'Sample Class 10 Social Science practice. Not a complete official syllabus.', 15, 5, 'published'),
(27, 17, 'Class 10 Punjabi — ਵਾਕ ਅਤੇ ਵਿਸ਼ਰਾਮ ਚਿੰਨ੍ਹ', 'ਸੈਂਪਲ ਕਲਾਸ 10 ਪੰਜਾਬੀ ਅਭਿਆਸ। ਇਹ ਪੂਰਾ ਅਧਿਕਾਰਤ ਸਿਲੇਬਸ ਨਹੀਂ ਹੈ।', 15, 5, 'published')
ON CONFLICT (id) DO UPDATE SET
    chapter_id = EXCLUDED.chapter_id,
    title = EXCLUDED.title,
    description = EXCLUDED.description,
    duration_minutes = EXCLUDED.duration_minutes,
    total_marks = EXCLUDED.total_marks,
    status = EXCLUDED.status;

SELECT setval('quizzes_id_seq', (SELECT MAX(id) FROM quizzes));

-- Attribute quizzes to teachers so they appear in teacher workspaces
UPDATE quizzes SET created_by = (SELECT id FROM users WHERE email = 'harpreet.math@punjab.gov.in'), status = 'published'
WHERE id IN (13, 14, 15, 16, 17);

UPDATE quizzes SET created_by = (SELECT id FROM users WHERE email = 'manjit.math@punjab.gov.in'), status = 'published'
WHERE id IN (18, 19, 20, 21, 22);

UPDATE quizzes SET created_by = (SELECT id FROM users WHERE email = 'gurpreet.teacher@punjab.gov.in'), status = 'published'
WHERE id IN (23, 24, 25, 26, 27);

UPDATE quizzes SET created_by = (SELECT id FROM users WHERE email = 'gurpreet.teacher@punjab.gov.in'), status = 'published'
WHERE id IN (7, 8, 9, 10) AND created_by IS NULL;

-- ---------- QUESTIONS (5 per new quiz) ----------
INSERT INTO questions (
    id, quiz_id, question_text, option_a, option_b, option_c, option_d, correct_answer, question_order,
    question_text_pa, option_a_pa, option_b_pa, option_c_pa, option_d_pa
) VALUES
-- Quiz 13: Class 8 Mathematics
(33, 13, 'The additive inverse of 7/9 is:', '-7/9', '9/7', '-9/7', '7/9', 'A', 1,
 '7/9 ਦਾ ਯੋਗਾਤਮਕ ਉਲਟ ਕੀ ਹੈ?', '-7/9', '9/7', '-9/7', '7/9'),
(34, 13, 'Which property is shown by a + b = b + a for rational numbers?', 'Associative', 'Commutative', 'Distributive', 'Closure', 'B', 2,
 'ਪਰਿਮੇਯ ਸੰਖਿਆਵਾਂ ਲਈ a + b = b + a ਕਿਹੜੀ ਵਿਸ਼ੇਸ਼ਤਾ ਦਰਸਾਉਂਦੀ ਹੈ?', 'ਸਹਚਰੀ', 'ਵਿਨਿਮਯ', 'ਵਿਸਤਾਰਕ', 'ਸੰਵਰਣ'),
(35, 13, 'A number which can be expressed as p/q, where p and q are integers and q ≠ 0, is called:', 'An integer', 'A whole number', 'A rational number', 'A natural number', 'C', 3,
 'ਉਹ ਸੰਖਿਆ ਜੋ p/q ਵਜੋਂ ਲਿਖੀ ਜਾ ਸਕਦੀ ਹੈ, ਜਿੱਥੇ p ਅਤੇ q ਪੂਰਨ ਸੰਖਿਆਵਾਂ ਹਨ ਅਤੇ q ≠ 0, ਕੀ ਕਹਾਉਂਦੀ ਹੈ?', 'ਪੂਰਨ ਸੰਖਿਆ', 'ਪੂਰਨ ਅੰਕ', 'ਪਰਿਮੇਯ ਸੰਖਿਆ', 'ਕੁਦਰਤੀ ਸੰਖਿਆ'),
(36, 13, 'The reciprocal of -5/8 is:', '5/8', '-8/5', '8/5', '-5/8', 'B', 4,
 '-5/8 ਦਾ ਗੁਣਨਫਲ ਉਲਟ ਕੀ ਹੈ?', '5/8', '-8/5', '8/5', '-5/8'),
(37, 13, 'Which rational number is greater: -3/7 or -5/7?', '-3/7', '-5/7', 'Both are equal', 'Cannot be compared', 'A', 5,
 'ਕਿਹੜੀ ਪਰਿਮੇਯ ਸੰਖਿਆ ਵੱਡੀ ਹੈ: -3/7 ਜਾਂ -5/7?', '-3/7', '-5/7', 'ਦੋਵੇਂ ਬਰਾਬਰ ਹਨ', 'ਤੁਲਨਾ ਨਹੀਂ ਹੋ ਸਕਦੀ'),

-- Quiz 14: Class 8 Science
(38, 14, 'The SI unit of force is the:', 'Pascal', 'Newton', 'Joule', 'Watt', 'B', 1,
 'ਬਲ ਦੀ SI ਇਕਾਈ ਕੀ ਹੈ?', 'ਪਾਸਕਲ', 'ਨਿਊਟਨ', 'ਜੂਲ', 'ਵਾਟ'),
(39, 14, 'Pressure is equal to:', 'Force × Area', 'Force / Area', 'Mass / Volume', 'Area / Force', 'B', 2,
 'ਦਬਾਅ ਕਿਸ ਦੇ ਬਰਾਬਰ ਹੁੰਦਾ ਹੈ?', 'ਬਲ × ਖੇਤਰਫਲ', 'ਬਲ / ਖੇਤਰਫਲ', 'ਪੁੰਜ / ਆਇਤਨ', 'ਖੇਤਰਫਲ / ਬਲ'),
(40, 14, 'Atmospheric pressure is measured using a:', 'Thermometer', 'Barometer', 'Manometer only for liquids', 'Speedometer', 'B', 3,
 'ਵਾਯੂਮੰਡਲੀ ਦਬਾਅ ਨਾਪਣ ਲਈ ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ:', 'ਥਰਮਾਮੀਟਰ', 'ਬੈਰੋਮੀਟਰ', 'ਸਿਰਫ਼ ਤਰਲਾਂ ਲਈ ਮੈਨੋਮੀਟਰ', 'ਸਪੀਡੋਮੀਟਰ'),
(41, 14, 'Which of these is a contact force?', 'Gravitational force', 'Magnetic force', 'Frictional force', 'Electrostatic force', 'C', 4,
 'ਇਹਨਾਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਸੰਪਰਕ ਬਲ ਹੈ?', 'ਗੁਰੂਤਾਕਰਸ਼ਣ ਬਲ', 'ਚੁੰਬਕੀ ਬਲ', 'ਰਗੜ ਬਲ', 'ਸਥਿਰ ਬਿਜਲੀ ਬਲ'),
(42, 14, 'If the same force is applied on a smaller area, the pressure:', 'Decreases', 'Remains the same', 'Increases', 'Becomes zero', 'C', 5,
 'ਜੇ ਉਹੀ ਬਲ ਛੋਟੇ ਖੇਤਰਫਲ ਉੱਤੇ ਲਗਾਇਆ ਜਾਵੇ, ਤਾਂ ਦਬਾਅ:', 'ਘਟਦਾ ਹੈ', 'ਉਹੀ ਰਹਿੰਦਾ ਹੈ', 'ਵਧਦਾ ਹੈ', 'ਸਿਫ਼ਰ ਹੋ ਜਾਂਦਾ ਹੈ'),

-- Quiz 15: Class 8 English
(43, 15, 'In "The Best Christmas Present in the World", Jim Macpherson was a soldier in which war?', 'World War I', 'World War II', 'The Indian Mutiny', 'The Crimean War', 'A', 1,
 '"The Best Christmas Present in the World" ਵਿੱਚ ਜਿਮ ਮੈਕਫਰਸਨ ਕਿਹੜੀ ਜੰਗ ਵਿੱਚ ਸਿਪਾਹੀ ਸੀ?', 'ਪਹਿਲੀ ਵਿਸ਼ਵ ਜੰਗ', 'ਦੂਜੀ ਵਿਸ਼ਵ ਜੰਗ', '1857 ਦਾ ਵਿਦਰੋਹ', 'ਕ੍ਰੀਮੀਆ ਯੁੱਧ'),
(44, 15, 'Who found the old letter in the roll-top desk?', 'Connie Macpherson', 'Jim Macpherson', 'The narrator', 'A German soldier', 'C', 2,
 'ਰੋਲ-ਟਾਪ ਮੇਜ਼ ਵਿੱਚ ਪੁਰਾਣੀ ਚਿੱਠੀ ਕਿਸ ਨੇ ਲੱਭੀ?', 'ਕੌਨੀ ਮੈਕਫਰਸਨ', 'ਜਿਮ ਮੈਕਫਰਸਨ', 'ਕਹਾਣੀਕਾਰ', 'ਇੱਕ ਜਰਮਨ ਸਿਪਾਹੀ'),
(45, 15, 'Where was Connie Macpherson living when the narrator visited her?', 'A hospital', 'A nursing home in Burlington', 'A cottage in Germany', 'A school hostel', 'B', 3,
 'ਕਹਾਣੀਕਾਰ ਦੇ ਆਉਣ ਵੇਲੇ ਕੌਨੀ ਮੈਕਫਰਸਨ ਕਿੱਥੇ ਰਹਿੰਦੀ ਸੀ?', 'ਹਸਪਤਾਲ', 'ਬਰਲਿੰਗਟਨ ਦੇ ਇੱਕ ਨਰਸਿੰਗ ਹੋਮ ਵਿੱਚ', 'ਜਰਮਨੀ ਦੇ ਇੱਕ ਕੁਟੀਆ ਵਿੱਚ', 'ਸਕੂਲ ਹੋਸਟਲ'),
(46, 15, 'The Christmas truce in the story took place in the year:', '1914', '1918', '1939', '1945', 'A', 4,
 'ਕਹਾਣੀ ਵਿੱਚ ਕ੍ਰਿਸਮਸ ਜੰਗ-ਬੰਦੀ ਕਿਹੜੇ ਸਾਲ ਹੋਈ?', '1914', '1918', '1939', '1945'),
(47, 15, 'Jim described the German soldier Hans Wolf as someone who:', 'Hated all Englishmen', 'Spoke English and loved chocolate cake', 'Refused to play football', 'Was the enemy commander in 1945', 'B', 5,
 'ਜਿਮ ਨੇ ਜਰਮਨ ਸਿਪਾਹੀ ਹਾਂਸ ਵੁਲਫ ਨੂੰ ਕਿਵੇਂ ਦੱਸਿਆ?', 'ਉਹ ਸਾਰੇ ਅੰਗਰੇਜ਼ਾਂ ਨੂੰ ਨਫ਼ਰਤ ਕਰਦਾ ਸੀ', 'ਉਹ ਅੰਗਰੇਜ਼ੀ ਬੋਲਦਾ ਸੀ ਅਤੇ ਚਾਕਲੇਟ ਕੇਕ ਪਸੰਦ ਕਰਦਾ ਸੀ', 'ਉਸਨੇ ਫੁੱਟਬਾਲ ਖੇਡਣ ਤੋਂ ਇਨਕਾਰ ਕਰ ਦਿੱਤਾ', 'ਉਹ 1945 ਵਿੱਚ ਦੁਸ਼ਮਣ ਕਮਾਂਡਰ ਸੀ'),

-- Quiz 16: Class 8 Social Science
(48, 16, 'James Mill divided Indian history into which three periods?', 'Ancient, medieval and modern', 'Hindu, Muslim and British', 'Vedic, Mughal and colonial', 'Early, middle and late', 'B', 1,
 'ਜੇਮਸ ਮਿਲ ਨੇ ਭਾਰਤੀ ਇਤਿਹਾਸ ਨੂੰ ਕਿਹੜੇ ਤਿੰਨ ਕਾਲਾਂ ਵਿੱਚ ਵੰਡਿਆ?', 'ਪ੍ਰਾਚੀਨ, ਮੱਧਕਾਲੀਨ ਅਤੇ ਆਧੁਨਿਕ', 'ਹਿੰਦੂ, ਮੁਸਲਿਮ ਅਤੇ ਬ੍ਰਿਟਿਸ਼', 'ਵੈਦਿਕ, ਮੁਗਲ ਅਤੇ ਬਸਤੀਵਾਦੀ', 'ਸ਼ੁਰੂਆਤੀ, ਮੱਧ ਅਤੇ ਅੰਤਲਾ'),
(49, 16, 'Official records of the British administration were mainly preserved in:', 'Temples', 'Archives and museums', 'Village panchayats only', 'Newspaper offices', 'B', 2,
 'ਬ੍ਰਿਟਿਸ਼ ਪ੍ਰਸ਼ਾਸਨ ਦੇ ਅਧਿਕਾਰਤ ਰਿਕਾਰਡ ਮੁੱਖ ਤੌਰ ਤੇ ਕਿੱਥੇ ਰੱਖੇ ਜਾਂਦੇ ਸਨ?', 'ਮੰਦਿਰਾਂ ਵਿੱਚ', 'ਪੁਰਾਲੇਖਾਂ ਅਤੇ ਅਜਾਇਬ ਘਰਾਂ ਵਿੱਚ', 'ਸਿਰਫ਼ ਪਿੰਡ ਪੰਚਾਇਤਾਂ ਵਿੱਚ', 'ਅਖਬਾਰ ਦਫ਼ਤਰਾਂ ਵਿੱਚ'),
(50, 16, 'Historians often prefer the term "colonial" for the British period because it emphasises:', 'Only kings and battles', 'British political, economic and social control', 'Only railway building', 'Only religious change', 'B', 3,
 'ਇਤਿਹਾਸਕਾਰ ਬ੍ਰਿਟਿਸ਼ ਕਾਲ ਲਈ "ਬਸਤੀਵਾਦੀ" ਸ਼ਬਦ ਇਸ ਲਈ ਵਰਤਦੇ ਹਨ ਕਿਉਂਕਿ ਇਹ ਜ਼ੋਰ ਦਿੰਦਾ ਹੈ:', 'ਸਿਰਫ਼ ਰਾਜਿਆਂ ਅਤੇ ਯੁੱਧਾਂ ਉੱਤੇ', 'ਬ੍ਰਿਟਿਸ਼ ਰਾਜਨੀਤਕ, ਆਰਥਿਕ ਅਤੇ ਸਮਾਜਿਕ ਕੰਟਰੋਲ ਉੱਤੇ', 'ਸਿਰਫ਼ ਰੇਲਵੇ ਉਸਾਰੀ ਉੱਤੇ', 'ਸਿਰਫ਼ ਧਾਰਮਿਕ ਤਬਦੀਲੀ ਉੱਤੇ'),
(51, 16, 'Which of the following is a limitation of official British records?', 'They were never written', 'They often reflect the views of officials, not ordinary people', 'They are all destroyed', 'They are written only in Punjabi', 'B', 4,
 'ਬ੍ਰਿਟਿਸ਼ ਅਧਿਕਾਰਤ ਰਿਕਾਰਡਾਂ ਦੀ ਇੱਕ ਸੀਮਾ ਕੀ ਹੈ?', 'ਉਹ ਕਦੇ ਲਿਖੇ ਹੀ ਨਹੀਂ ਗਏ', 'ਉਹ ਅਕਸਰ ਅਧਿਕਾਰੀਆਂ ਦੇ ਵਿਚਾਰ ਦਰਸਾਉਂਦੇ ਹਨ, ਆਮ ਲੋਕਾਂ ਦੇ ਨਹੀਂ', 'ਉਹ ਸਾਰੇ ਨਸ਼ਟ ਹੋ ਗਏ ਹਨ', 'ਉਹ ਸਿਰਫ਼ ਪੰਜਾਬੀ ਵਿੱਚ ਹਨ'),
(52, 16, 'Diaries, travellers accounts and newspapers help historians because they:', 'Replace the need for dates', 'Give voices and experiences beyond official files', 'Are always more accurate than archives', 'Were written by James Mill', 'B', 5,
 'ਡਾਇਰੀਆਂ, ਯਾਤਰੀਆਂ ਦੇ ਵਰਣਨ ਅਤੇ ਅਖਬਾਰ ਇਤਿਹਾਸਕਾਰਾਂ ਦੀ ਮਦਦ ਕਿਉਂ ਕਰਦੇ ਹਨ?', 'ਉਹ ਤਾਰੀਖਾਂ ਦੀ ਲੋੜ ਖਤਮ ਕਰ ਦਿੰਦੇ ਹਨ', 'ਉਹ ਅਧਿਕਾਰਤ ਫਾਈਲਾਂ ਤੋਂ ਬਾਹਰਲੀਆਂ ਆਵਾਜ਼ਾਂ ਅਤੇ ਅਨੁਭਵ ਦਿੰਦੇ ਹਨ', 'ਉਹ ਹਮੇਸ਼ਾ ਪੁਰਾਲੇਖਾਂ ਨਾਲੋਂ ਸਹੀ ਹੁੰਦੇ ਹਨ', 'ਉਹ ਜੇਮਸ ਮਿਲ ਨੇ ਲਿਖੇ ਸਨ'),

-- Quiz 17: Class 8 Punjabi
(53, 17, 'ਨਾਂਵ ਕਿਸ ਨੂੰ ਕਿਹਾ ਜਾਂਦਾ ਹੈ?', 'ਕੇਵਲ ਕਿਰਿਆ ਨੂੰ', 'ਵਿਅਕਤੀ, ਵਸਤੂ, ਸਥਾਨ ਜਾਂ ਭਾਵ ਦੇ ਨਾਂ ਨੂੰ', 'ਸਿਰਫ਼ ਰੰਗ ਨੂੰ', 'ਸਿਰਫ਼ ਗਿਣਤੀ ਨੂੰ', 'B', 1,
 'ਨਾਂਵ ਕਿਸ ਨੂੰ ਕਿਹਾ ਜਾਂਦਾ ਹੈ?', 'ਕੇਵਲ ਕਿਰਿਆ ਨੂੰ', 'ਵਿਅਕਤੀ, ਵਸਤੂ, ਸਥਾਨ ਜਾਂ ਭਾਵ ਦੇ ਨਾਂ ਨੂੰ', 'ਸਿਰਫ਼ ਰੰਗ ਨੂੰ', 'ਸਿਰਫ਼ ਗਿਣਤੀ ਨੂੰ'),
(54, 17, '"ਕੁੜੀ" ਸ਼ਬਦ ਦਾ ਲਿੰਗ ਕੀ ਹੈ?', 'ਪੁਲਿੰਗ', 'ਇਸਤਰੀ ਲਿੰਗ', 'ਨਪੁੰਸਕ ਲਿੰਗ', 'ਦੋਵੇਂ ਲਿੰਗ', 'B', 2,
 '"ਕੁੜੀ" ਸ਼ਬਦ ਦਾ ਲਿੰਗ ਕੀ ਹੈ?', 'ਪੁਲਿੰਗ', 'ਇਸਤਰੀ ਲਿੰਗ', 'ਨਪੁੰਸਕ ਲਿੰਗ', 'ਦੋਵੇਂ ਲਿੰਗ'),
(55, 17, '"ਮੁੰਡਾ" ਦਾ ਬਹੁਵਚਨ ਕੀ ਹੈ?', 'ਮੁੰਡੀ', 'ਮੁੰਡੇ', 'ਮੁੰਡਿਆਂਵਾਲਾ', 'ਮੁੰਡ', 'B', 3,
 '"ਮੁੰਡਾ" ਦਾ ਬਹੁਵਚਨ ਕੀ ਹੈ?', 'ਮੁੰਡੀ', 'ਮੁੰਡੇ', 'ਮੁੰਡਿਆਂਵਾਲਾ', 'ਮੁੰਡ'),
(56, 17, 'ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਸ਼ਬਦ ਪੁਲਿੰਗ ਹੈ?', 'ਕਿਤਾਬ', 'ਮੇਜ਼', 'ਕੁਰਸੀ', 'ਖਿੜਕੀ', 'B', 4,
 'ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਸ਼ਬਦ ਪੁਲਿੰਗ ਹੈ?', 'ਕਿਤਾਬ', 'ਮੇਜ਼', 'ਕੁਰਸੀ', 'ਖਿੜਕੀ'),
(57, 17, '"ਅੰਮ੍ਰਿਤਸਰ" ਕਿਸ ਪ੍ਰਕਾਰ ਦਾ ਨਾਂਵ ਹੈ?', 'ਜਾਤਿ ਵਾਚਕ', 'ਵਿਅਕਤੀ ਵਾਚਕ', 'ਭਾਵ ਵਾਚਕ', 'ਸਰਵਨਾਂਵ', 'B', 5,
 '"ਅੰਮ੍ਰਿਤਸਰ" ਕਿਸ ਪ੍ਰਕਾਰ ਦਾ ਨਾਂਵ ਹੈ?', 'ਜਾਤਿ ਵਾਚਕ', 'ਵਿਅਕਤੀ ਵਾਚਕ', 'ਭਾਵ ਵਾਚਕ', 'ਸਰਵਨਾਂਵ'),

-- Quiz 18: Class 9 Mathematics
(58, 18, '√2 is an example of:', 'A rational number', 'An integer', 'An irrational number', 'A whole number', 'C', 1,
 '√2 ਕਿਸਦੀ ਉਦਾਹਰਨ ਹੈ?', 'ਪਰਿਮੇਯ ਸੰਖਿਆ', 'ਪੂਰਨ ਸੰਖਿਆ', 'ਅਪਰਿਮੇਯ ਸੰਖਿਆ', 'ਪੂਰਨ ਅੰਕ'),
(59, 18, 'A rational number has a decimal expansion that is:', 'Only non-terminating non-repeating', 'Terminating or non-terminating repeating', 'Always infinite and non-repeating', 'Always a whole number', 'B', 2,
 'ਪਰਿਮੇਯ ਸੰਖਿਆ ਦਾ ਦਸ਼ਮਲਵ ਵਿਸਤਾਰ ਹੁੰਦਾ ਹੈ:', 'ਸਿਰਫ਼ ਅਨੰਤ ਅਤੇ ਅਣ-ਦੁਹਰਾਉਣ ਵਾਲਾ', 'ਸਮਾਪਤ ਹੋਣ ਵਾਲਾ ਜਾਂ ਅਨੰਤ ਦੁਹਰਾਉਣ ਵਾਲਾ', 'ਹਮੇਸ਼ਾ ਅਨੰਤ ਅਤੇ ਅਣ-ਦੁਹਰਾਉਣ ਵਾਲਾ', 'ਹਮੇਸ਼ਾ ਪੂਰਨ ਅੰਕ'),
(60, 18, 'Which of the following is a rational number?', 'π', '√3', '0.333... (repeating)', '√5', 'C', 3,
 'ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜੀ ਪਰਿਮੇਯ ਸੰਖਿਆ ਹੈ?', 'π', '√3', '0.333... (ਦੁਹਰਾਉਣ ਵਾਲੀ)', '√5'),
(61, 18, 'The decimal 0.375 in p/q form is:', '3/8', '375/100', '37/5', '8/3', 'A', 4,
 'ਦਸ਼ਮਲਵ 0.375 ਨੂੰ p/q ਰੂਪ ਵਿੱਚ ਲਿਖੋ:', '3/8', '375/100', '37/5', '8/3'),
(62, 18, 'Every integer is also:', 'An irrational number', 'A natural number', 'A rational number', 'A prime number', 'C', 5,
 'ਹਰ ਪੂਰਨ ਸੰਖਿਆ ਇਹ ਵੀ ਹੁੰਦੀ ਹੈ:', 'ਅਪਰਿਮੇਯ ਸੰਖਿਆ', 'ਕੁਦਰਤੀ ਸੰਖਿਆ', 'ਪਰਿਮੇਯ ਸੰਖਿਆ', 'ਅਭਾਜ ਸੰਖਿਆ'),

-- Quiz 19: Class 9 Science
(63, 19, 'The process of conversion of a solid directly into gas is called:', 'Evaporation', 'Condensation', 'Sublimation', 'Freezing', 'C', 1,
 'ਠੋਸ ਦਾ ਸਿੱਧਾ ਗੈਸ ਵਿੱਚ ਬਦਲਣਾ ਕੀ ਕਹਾਉਂਦਾ ਹੈ?', 'ਵਾਸ਼ਪੀਕਰਨ', 'ਸੰਘਣਨ', 'ਊਰਧਪਾਤਨ', 'ਠੰਡਾ ਹੋਣਾ'),
(64, 19, 'Which state of matter has a definite volume but no definite shape?', 'Solid', 'Liquid', 'Gas', 'Plasma', 'B', 2,
 'ਕਿਹੜੀ ਅਵਸਥਾ ਦਾ ਆਇਤਨ ਨਿਸ਼ਚਿਤ ਹੈ ਪਰ ਆਕਾਰ ਨਿਸ਼ਚਿਤ ਨਹੀਂ?', 'ਠੋਸ', 'ਤਰਲ', 'ਗੈਸ', 'ਪਲਾਜ਼ਮਾ'),
(65, 19, 'Dry ice is the solid form of:', 'Water', 'Oxygen', 'Carbon dioxide', 'Nitrogen', 'C', 3,
 'ਡਰਾਈ ਆਈਸ ਕਿਸਦਾ ਠੋਸ ਰੂਪ ਹੈ?', 'ਪਾਣੀ', 'ਆਕਸੀਜਨ', 'ਕਾਰਬਨ ਡਾਈਆਕਸਾਈਡ', 'ਨਾਈਟ੍ਰੋਜਨ'),
(66, 19, 'As temperature of a liquid increases, the rate of evaporation generally:', 'Decreases', 'Increases', 'Becomes zero', 'Remains exactly the same', 'B', 4,
 'ਤਰਲ ਦਾ ਤਾਪਮਾਨ ਵਧਣ ਨਾਲ ਵਾਸ਼ਪੀਕਰਨ ਦੀ ਦਰ ਆਮ ਤੌਰ ਤੇ:', 'ਘਟਦੀ ਹੈ', 'ਵਧਦੀ ਹੈ', 'ਸਿਫ਼ਰ ਹੋ ਜਾਂਦੀ ਹੈ', 'ਬਿਲਕੁਲ ਉਹੀ ਰਹਿੰਦੀ ਹੈ'),
(67, 19, 'The boiling point of water at 1 atmosphere pressure is:', '0 °C', '100 °C', '273 °C', '32 °C', 'B', 5,
 '1 ਵਾਯੂਮੰਡਲ ਦਬਾਅ ਉੱਤੇ ਪਾਣੀ ਦਾ ਉਬਾਲ ਬਿੰਦੂ ਹੈ:', '0 °C', '100 °C', '273 °C', '32 °C'),

-- Quiz 20: Class 9 English
(68, 20, 'In "The Fun They Had", Margie and Tommy find a real book that is:', 'Printed on paper', 'Shown only on a television screen', 'Written on a clay tablet', 'Stored in a robot', 'A', 1,
 '"The Fun They Had" ਵਿੱਚ ਮਾਰਜੀ ਅਤੇ ਟੌਮੀ ਨੂੰ ਅਸਲ ਕਿਤਾਬ ਕਿਵੇਂ ਮਿਲਦੀ ਹੈ?', 'ਕਾਗਜ਼ ਉੱਤੇ ਛਪੀ ਹੋਈ', 'ਸਿਰਫ਼ ਟੈਲੀਵਿਜ਼ਨ ਸਕ੍ਰੀਨ ਉੱਤੇ', 'ਮਿੱਟੀ ਦੀ ਟੈਬਲੇਟ ਉੱਤੇ', 'ਰੋਬੋਟ ਵਿੱਚ ਸੰਭਾਲੀ'),
(69, 20, 'Margie is taught mainly by a:', 'Human teacher in a school', 'Mechanical teacher at home', 'Village elder', 'Television newsreader', 'B', 2,
 'ਮਾਰਜੀ ਨੂੰ ਮੁੱਖ ਤੌਰ ਤੇ ਕੌਣ ਪੜ੍ਹਾਉਂਦਾ ਹੈ?', 'ਸਕੂਲ ਵਿੱਚ ਮਨੁੱਖੀ ਅਧਿਆਪਕ', 'ਘਰ ਵਿੱਚ ਮਸ਼ੀਨੀ ਅਧਿਆਪਕ', 'ਪਿੰਡ ਦਾ ਬਜ਼ੁਰਗ', 'ਟੀਵੀ ਨਿਊਜ਼ਰੀਡਰ'),
(70, 20, 'The story is set in the year:', '1957', '2057', '2157', '2000', 'C', 3,
 'ਕਹਾਣੀ ਕਿਹੜੇ ਸਾਲ ਵਿੱਚ ਸੈੱਟ ਹੈ?', '1957', '2057', '2157', '2000'),
(71, 20, 'Tommy found the book in:', 'The attic', 'The school library', 'Margie''s classroom', 'A museum', 'A', 4,
 'ਟੌਮੀ ਨੂੰ ਕਿਤਾਬ ਕਿੱਥੇ ਮਿਲੀ?', 'ਅਟਾਰੀ ਵਿੱਚ', 'ਸਕੂਲ ਲਾਇਬ੍ਰੇਰੀ ਵਿੱਚ', 'ਮਾਰਜੀ ਦੀ ਕਲਾਸ ਵਿੱਚ', 'ਅਜਾਇਬ ਘਰ ਵਿੱਚ'),
(72, 20, 'Margie thinks old schools were fun mainly because:', 'There were no tests', 'Children learned together and could help one another', 'Books never existed', 'Teachers were robots', 'B', 5,
 'ਮਾਰਜੀ ਪੁਰਾਣੇ ਸਕੂਲਾਂ ਨੂੰ ਮਜ਼ੇਦਾਰ ਕਿਉਂ ਸੋਚਦੀ ਹੈ?', 'ਉੱਥੇ ਟੈਸਟ ਨਹੀਂ ਹੁੰਦੇ ਸਨ', 'ਬੱਚੇ ਇਕੱਠੇ ਪੜ੍ਹਦੇ ਸਨ ਅਤੇ ਇੱਕ ਦੂਜੇ ਦੀ ਮਦਦ ਕਰਦੇ ਸਨ', 'ਕਿਤਾਬਾਂ ਕਦੇ ਹੁੰਦੀਆਂ ਹੀ ਨਹੀਂ ਸਨ', 'ਅਧਿਆਪਕ ਰੋਬੋਟ ਸਨ'),

-- Quiz 21: Class 9 Social Science
(73, 21, 'The French Revolution began in the year:', '1776', '1789', '1815', '1848', 'B', 1,
 'ਫਰਾਂਸੀਸੀ ਕ੍ਰਾਂਤੀ ਕਿਹੜੇ ਸਾਲ ਸ਼ੁਰੂ ਹੋਈ?', '1776', '1789', '1815', '1848'),
(74, 21, 'Which estate in France before 1789 paid the most taxes?', 'The clergy (First Estate)', 'The nobility (Second Estate)', 'The Third Estate', 'The king''s family only', 'C', 2,
 '1789 ਤੋਂ ਪਹਿਲਾਂ ਫਰਾਂਸ ਵਿੱਚ ਸਭ ਤੋਂ ਵੱਧ ਟੈਕਸ ਕੌਣ ਭਰਦਾ ਸੀ?', 'ਪਾਦਰੀ ਵਰਗ (ਪਹਿਲੀ ਸ਼੍ਰੇਣੀ)', 'ਕੁਲੀਨ ਵਰਗ (ਦੂਜੀ ਸ਼੍ਰੇਣੀ)', 'ਤੀਜੀ ਸ਼੍ਰੇਣੀ', 'ਸਿਰਫ਼ ਰਾਜੇ ਦਾ ਪਰਿਵਾਰ'),
(75, 21, 'The prison stormed on 14 July 1789 was the:', 'Louvre', 'Bastille', 'Versailles chapel', 'Tuileries', 'B', 3,
 '14 ਜੁਲਾਈ 1789 ਨੂੰ ਕਿਹੜੀ ਜੇਲ੍ਹ ਉੱਤੇ ਹਮਲਾ ਹੋਇਆ?', 'ਲੂਵਰ', 'ਬਾਸਤੀਲ', 'ਵਰਸਾਏ ਚੈਪਲ', 'ਟਿਊਲਰੀਜ਼'),
(76, 21, 'The document "Declaration of the Rights of Man and Citizen" emphasised:', 'Divine right of kings', 'Liberty, equality and rights of citizens', 'Only church privileges', 'Colonial expansion', 'B', 4,
 '"ਮਨੁੱਖ ਅਤੇ ਨਾਗਰਿਕ ਦੇ ਅਧਿਕਾਰਾਂ ਦੀ ਘੋਸ਼ਣਾ" ਕਿਸ ਉੱਤੇ ਜ਼ੋਰ ਦਿੰਦੀ ਸੀ?', 'ਰਾਜਿਆਂ ਦਾ ਦੈਵੀ ਅਧਿਕਾਰ', 'ਆਜ਼ਾਦੀ, ਸਮਾਨਤਾ ਅਤੇ ਨਾਗਰਿਕ ਅਧਿਕਾਰ', 'ਸਿਰਫ਼ ਚਰਚ ਦੇ ਵਿਸ਼ੇਸ਼ ਅਧਿਕਾਰ', 'ਬਸਤੀਵਾਦੀ ਫੈਲਾਅ'),
(77, 21, 'Louis XVI belonged to which dynasty?', 'Bourbon', 'Tudor', 'Habsburg only in Spain', 'Romanov', 'A', 5,
 'ਲੂਈ XVI ਕਿਹੜੇ ਵੰਸ਼ ਨਾਲ ਸੰਬੰਧਿਤ ਸੀ?', 'ਬੋਰਬਨ', 'ਟਿਊਡਰ', 'ਸਿਰਫ਼ ਸਪੇਨ ਵਿੱਚ ਹੈਬਸਬਰਗ', 'ਰੋਮਾਨੋਵ'),

-- Quiz 22: Class 9 Punjabi
(78, 22, 'ਕਿਰਿਆ ਕਿਸ ਨੂੰ ਕਿਹਾ ਜਾਂਦਾ ਹੈ?', 'ਨਾਂ ਵਾਲੇ ਸ਼ਬਦ ਨੂੰ', 'ਕੰਮ ਜਾਂ ਹਾਲਤ ਦੱਸਣ ਵਾਲੇ ਸ਼ਬਦ ਨੂੰ', 'ਸਿਰਫ਼ ਵਿਸ਼ੇਸ਼ਣ ਨੂੰ', 'ਸਿਰਫ਼ ਸਰਵਨਾਂਵ ਨੂੰ', 'B', 1,
 'ਕਿਰਿਆ ਕਿਸ ਨੂੰ ਕਿਹਾ ਜਾਂਦਾ ਹੈ?', 'ਨਾਂ ਵਾਲੇ ਸ਼ਬਦ ਨੂੰ', 'ਕੰਮ ਜਾਂ ਹਾਲਤ ਦੱਸਣ ਵਾਲੇ ਸ਼ਬਦ ਨੂੰ', 'ਸਿਰਫ਼ ਵਿਸ਼ੇਸ਼ਣ ਨੂੰ', 'ਸਿਰਫ਼ ਸਰਵਨਾਂਵ ਨੂੰ'),
(79, 22, '"ਉਹ ਪੜ੍ਹਦਾ ਹੈ" ਵਾਕ ਵਿੱਚ ਕਾਲ ਕੀ ਹੈ?', 'ਭੂਤ ਕਾਲ', 'ਵਰਤਮਾਨ ਕਾਲ', 'ਭਵਿੱਖਤ ਕਾਲ', 'ਸੰਦਿਗਧ ਕਾਲ', 'B', 2,
 '"ਉਹ ਪੜ੍ਹਦਾ ਹੈ" ਵਾਕ ਵਿੱਚ ਕਾਲ ਕੀ ਹੈ?', 'ਭੂਤ ਕਾਲ', 'ਵਰਤਮਾਨ ਕਾਲ', 'ਭਵਿੱਖਤ ਕਾਲ', 'ਸੰਦਿਗਧ ਕਾਲ'),
(80, 22, '"ਅਸੀਂ ਕੱਲ੍ਹ ਸਕੂਲ ਗਏ" ਵਾਕ ਵਿੱਚ ਕਾਲ ਹੈ:', 'ਵਰਤਮਾਨ', 'ਭੂਤ', 'ਭਵਿੱਖਤ', 'ਆਦੇਸ਼', 'B', 3,
 '"ਅਸੀਂ ਕੱਲ੍ਹ ਸਕੂਲ ਗਏ" ਵਾਕ ਵਿੱਚ ਕਾਲ ਹੈ:', 'ਵਰਤਮਾਨ', 'ਭੂਤ', 'ਭਵਿੱਖਤ', 'ਆਦੇਸ਼'),
(81, 22, 'ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਸ਼ਬਦ ਕਿਰਿਆ ਹੈ?', 'ਸੁੰਦਰ', 'ਲਿਖਣਾ', 'ਲਾਲ', 'ਪੰਜਾਬ', 'B', 4,
 'ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਸ਼ਬਦ ਕਿਰਿਆ ਹੈ?', 'ਸੁੰਦਰ', 'ਲਿਖਣਾ', 'ਲਾਲ', 'ਪੰਜਾਬ'),
(82, 22, '"ਉਹ ਭਲਕੇ ਆਵੇਗਾ" ਵਾਕ ਦਾ ਕਾਲ ਹੈ:', 'ਭੂਤ ਕਾਲ', 'ਵਰਤਮਾਨ ਕਾਲ', 'ਭਵਿੱਖਤ ਕਾਲ', 'ਅਪੂਰਨ ਭੂਤ', 'C', 5,
 '"ਉਹ ਭਲਕੇ ਆਵੇਗਾ" ਵਾਕ ਦਾ ਕਾਲ ਹੈ:', 'ਭੂਤ ਕਾਲ', 'ਵਰਤਮਾਨ ਕਾਲ', 'ਭਵਿੱਖਤ ਕਾਲ', 'ਅਪੂਰਨ ਭੂਤ'),

-- Quiz 23: Class 10 Mathematics
(83, 23, 'By Euclid''s division lemma, for integers a and b (b > 0) there exist unique integers q and r such that a = bq + r, where:', '0 < r < b', '0 ≤ r < b', '0 ≤ r ≤ b', 'r > b', 'B', 1,
 'ਯੂਕਲਿਡ ਵਿਭਾਜਨ ਲੈਮਾ ਅਨੁਸਾਰ a = bq + r ਵਿੱਚ r ਦੀ ਸ਼ਰਤ ਹੈ:', '0 < r < b', '0 ≤ r < b', '0 ≤ r ≤ b', 'r > b'),
(84, 23, 'The HCF of 96 and 404 is:', '4', '8', '12', '16', 'A', 2,
 '96 ਅਤੇ 404 ਦਾ ਮ.ਸ.ਫ਼ ਹੈ:', '4', '8', '12', '16'),
(85, 23, 'If HCF(a, b) = 12 and a × b = 1800, then LCM(a, b) is:', '120', '150', '180', '1500', 'B', 3,
 'ਜੇ ਮ.ਸ.ਫ਼(a, b) = 12 ਅਤੇ a × b = 1800, ਤਾਂ ਲ.ਸ.ਗੁ(a, b) ਹੈ:', '120', '150', '180', '1500'),
(86, 23, 'The decimal expansion of 7/8 is:', 'Terminating', 'Non-terminating repeating', 'Non-terminating non-repeating', 'Undefined', 'A', 4,
 '7/8 ਦਾ ਦਸ਼ਮਲਵ ਵਿਸਤਾਰ ਹੈ:', 'ਸਮਾਪਤ ਹੋਣ ਵਾਲਾ', 'ਅਨੰਤ ਦੁਹਰਾਉਣ ਵਾਲਾ', 'ਅਨੰਤ ਅਣ-ਦੁਹਰਾਉਣ ਵਾਲਾ', 'ਅਪਰਿਭਾਸ਼ਿਤ'),
(87, 23, '√7 is:', 'A rational number', 'An integer', 'An irrational number', 'A terminating decimal', 'C', 5,
 '√7 ਹੈ:', 'ਪਰਿਮੇਯ ਸੰਖਿਆ', 'ਪੂਰਨ ਸੰਖਿਆ', 'ਅਪਰਿਮੇਯ ਸੰਖਿਆ', 'ਸਮਾਪਤ ਦਸ਼ਮਲਵ'),

-- Quiz 24: Class 10 Science
(88, 24, 'The relationship between focal length f and radius of curvature R of a spherical mirror is:', 'f = R', 'f = R/2', 'f = 2R', 'f = R/4', 'B', 1,
 'ਗੋਲੀਯ ਦਰਪਣ ਲਈ ਫੋਕਸ ਲੰਬਾਈ f ਅਤੇ ਵਕਰਤਾ ਤ੍ਰਿਜਿਆ R ਦਾ ਸੰਬੰਧ ਹੈ:', 'f = R', 'f = R/2', 'f = 2R', 'f = R/4'),
(89, 24, 'A ray parallel to the principal axis of a concave mirror after reflection:', 'Goes parallel to the axis', 'Passes through the focus', 'Passes through the pole', 'Goes to infinity without meeting the axis', 'B', 2,
 'ਅੰਤਰਗੋਲ ਦਰਪਣ ਦੇ ਮੁੱਖ ਧੁਰੇ ਦੇ ਸਮਾਨਾਂਤਰ ਕਿਰਨ ਪਰਾਵਰਤਨ ਤੋਂ ਬਾਅਦ:', 'ਧੁਰੇ ਦੇ ਸਮਾਨਾਂਤਰ ਜਾਂਦੀ ਹੈ', 'ਫੋਕਸ ਵਿੱਚੋਂ ਲੰਘਦੀ ਹੈ', 'ਧ੍ਰੁਵ ਵਿੱਚੋਂ ਲੰਘਦੀ ਹੈ', 'ਬਿਨਾਂ ਧੁਰਾ ਮਿਲੇ ਅਨੰਤ ਵੱਲ ਜਾਂਦੀ ਹੈ'),
(90, 24, 'The SI unit of power of a lens is the:', 'Metre', 'Dioptre', 'Newton', 'Candela', 'B', 3,
 'ਲੈਂਸ ਦੀ ਸ਼ਕਤੀ ਦੀ SI ਇਕਾਈ ਹੈ:', 'ਮੀਟਰ', 'ਡਾਇਓਪਟਰ', 'ਨਿਊਟਨ', 'ਕੈਂਡੇਲਾ'),
(91, 24, 'A convex lens is also called a:', 'Diverging lens', 'Converging lens', 'Plane lens', 'Cylindrical mirror', 'B', 4,
 'ਉੱਤਲ ਲੈਂਸ ਨੂੰ ਇਹ ਵੀ ਕਿਹਾ ਜਾਂਦਾ ਹੈ:', 'ਅਪਸਾਰੀ ਲੈਂਸ', 'ਅਭਿਸਾਰੀ ਲੈਂਸ', 'ਸਮਤਲ ਲੈਂਸ', 'ਬੇਲਨਾਕਾਰ ਦਰਪਣ'),
(92, 24, 'If object distance u = -30 cm and image distance v = -15 cm for a mirror, magnification m is:', '+2', '-2', '+1/2', '-1/2', 'D', 5,
 'ਜੇ ਦਰਪਣ ਲਈ u = -30 cm ਅਤੇ v = -15 cm ਹੋਵੇ, ਤਾਂ ਆਵਰਧਨ m ਹੈ:', '+2', '-2', '+1/2', '-1/2'),

-- Quiz 25: Class 10 English
(93, 25, 'Lencho wrote a letter asking God for how many pesos?', '70', '100', '10', '50', 'B', 1,
 'ਲੈਂਚੋ ਨੇ ਰੱਬ ਨੂੰ ਕਿੰਨੇ ਪੇਸੋ ਮੰਗਦਿਆਂ ਚਿੱਠੀ ਲਿਖੀ?', '70', '100', '10', '50'),
(94, 25, 'The hailstorm in the story destroyed:', 'Only the house', 'The entire corn crop', 'Only the forest', 'The post office', 'B', 2,
 'ਕਹਾਣੀ ਵਿੱਚ ਗੜੇ ਦੇ ਤੂਫ਼ਾਨ ਨੇ ਕੀ ਤਬਾਹ ਕੀਤਾ?', 'ਸਿਰਫ਼ ਘਰ', 'ਸਾਰੀ ਮੱਕੀ ਦੀ ਫਸਲ', 'ਸਿਰਫ਼ ਜੰਗਲ', 'ਡਾਕਘਰ'),
(95, 25, 'Who actually sent money to Lencho?', 'God', 'The postmaster and the post-office employees', 'Lencho''s sons', 'A bank manager', 'B', 3,
 'ਲੈਂਚੋ ਨੂੰ ਪੈਸੇ ਅਸਲ ਵਿੱਚ ਕਿਸ ਨੇ ਭੇਜੇ?', 'ਰੱਬ', 'ਪੋਸਟਮਾਸਟਰ ਅਤੇ ਡਾਕਘਰ ਦੇ ਕਰਮਚਾਰੀ', 'ਲੈਂਚੋ ਦੇ ਪੁੱਤਰ', 'ਬੈਂਕ ਮੈਨੇਜਰ'),
(96, 25, 'Lencho called the post-office employees:', 'Helpful friends', 'A bunch of crooks', 'Kind angels', 'Government officers', 'B', 4,
 'ਲੈਂਚੋ ਨੇ ਡਾਕਘਰ ਕਰਮਚਾਰੀਆਂ ਨੂੰ ਕੀ ਕਿਹਾ?', 'ਮਦਦਗਾਰ ਦੋਸਤ', 'ਠੱਗਾਂ ਦਾ ਇੱਕ ਗਰੋਹ', 'ਦਯਾਲੂ ਫ਼ਰਿਸ਼ਤੇ', 'ਸਰਕਾਰੀ ਅਫ਼ਸਰ'),
(97, 25, 'The main theme of the story includes:', 'Faith, kindness and irony', 'A scientific experiment', 'A school examination', 'A cricket match', 'A', 5,
 'ਕਹਾਣੀ ਦਾ ਮੁੱਖ ਵਿਸ਼ਾ ਹੈ:', 'ਵਿਸ਼ਵਾਸ, ਦਯਾ ਅਤੇ ਵਿਅੰਗ', 'ਇੱਕ ਵਿਗਿਆਨਕ ਪ੍ਰਯੋਗ', 'ਸਕੂਲ ਦੀ ਪ੍ਰੀਖਿਆ', 'ਕ੍ਰਿਕਟ ਮੈਚ'),

-- Quiz 26: Class 10 Social Science
(98, 26, 'The artist Frederic Sorrieu prepared a series of prints visualising:', 'Industrial machines', 'A world of democratic and social republics', 'Only the map of India', 'The American Civil War', 'B', 1,
 'ਕਲਾਕਾਰ ਫਰੈਡਰਿਕ ਸੋਰੀਊ ਨੇ ਕਿਸ ਚੀਜ਼ ਦੀ ਕਲਪਨਾ ਵਾਲੇ ਪ੍ਰਿੰਟ ਬਣਾਏ?', 'ਉਦਯੋਗਿਕ ਮਸ਼ੀਨਾਂ', 'ਲੋਕਤੰਤਰੀ ਅਤੇ ਸਮਾਜਿਕ ਗਣਰਾਜਾਂ ਦੀ ਦੁਨੀਆ', 'ਸਿਰਫ਼ ਭਾਰਤ ਦਾ ਨਕਸ਼ਾ', 'ਅਮਰੀਕੀ ਘਰੇਲੂ ਯੁੱਧ'),
(99, 26, 'The Napoleonic Code was introduced in:', '1789', '1804', '1815', '1848', 'B', 2,
 'ਨੈਪੋਲੀਅਨ ਕੋਡ ਕਦੋਂ ਲਾਗੂ ਹੋਇਆ?', '1789', '1804', '1815', '1848'),
(100, 26, 'Giuseppe Mazzini founded Young Italy in:', '1831', '1859', '1861', '1870', 'A', 3,
 'ਜੁਸੈਪੇ ਮੈਜ਼ੀਨੀ ਨੇ ਯੰਗ ਇਟਲੀ ਦੀ ਸਥਾਪਨਾ ਕਦੋਂ ਕੀਤੀ?', '1831', '1859', '1861', '1870'),
(101, 26, 'Otto von Bismarck is associated with the unification of:', 'Italy', 'Germany', 'Britain', 'Greece', 'B', 4,
 'ਓਟੋ ਵਾਨ ਬਿਸਮਾਰਕ ਕਿਸ ਦੇ ਏਕੀਕਰਨ ਨਾਲ ਜੁੜਿਆ ਹੈ?', 'ਇਟਲੀ', 'ਜਰਮਨੀ', 'ਬਰਤਾਨੀਆ', 'ਗ੍ਰੀਸ'),
(102, 26, 'The Zollverein of 1834 was mainly a:', 'Customs union of German states', 'Military pact with France', 'Religious peace treaty', 'Colonial company', 'A', 5,
 '1834 ਦਾ ਜ਼ੋਲਵੇਰਾਈਨ ਮੁੱਖ ਤੌਰ ਤੇ ਸੀ:', 'ਜਰਮਨ ਰਾਜਾਂ ਦਾ ਕਸਟਮ ਯੂਨੀਅਨ', 'ਫਰਾਂਸ ਨਾਲ ਫੌਜੀ ਸਮਝੌਤਾ', 'ਧਾਰਮਿਕ ਸ਼ਾਂਤੀ ਸੰਧੀ', 'ਬਸਤੀਵਾਦੀ ਕੰਪਨੀ'),

-- Quiz 27: Class 10 Punjabi
(103, 27, 'ਪੂਰਨ ਵਾਕ ਵਿੱਚ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ:', 'ਸਿਰਫ਼ ਇੱਕ ਸ਼ਬਦ', 'ਉਦੇਸ਼ ਅਤੇ ਵਿਧੇਯ', 'ਸਿਰਫ਼ ਵਿਸਮਿਕ ਚਿੰਨ੍ਹ', 'ਸਿਰਫ਼ ਅੰਕ', 'B', 1,
 'ਪੂਰਨ ਵਾਕ ਵਿੱਚ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ:', 'ਸਿਰਫ਼ ਇੱਕ ਸ਼ਬਦ', 'ਉਦੇਸ਼ ਅਤੇ ਵਿਧੇਯ', 'ਸਿਰਫ਼ ਵਿਸਮਿਕ ਚਿੰਨ੍ਹ', 'ਸਿਰਫ਼ ਅੰਕ'),
(104, 27, 'ਪ੍ਰਸ਼ਨਵਾਚਕ ਵਾਕ ਦੇ ਅੰਤ ਵਿੱਚ ਲਗਦਾ ਹੈ:', 'ਪੂਰਨ ਵਿਰਾਮ', 'ਪ੍ਰਸ਼ਨ ਚਿੰਨ੍ਹ', 'ਅਲਪ ਵਿਰਾਮ', 'ਯੋਜਕ ਚਿੰਨ੍ਹ', 'B', 2,
 'ਪ੍ਰਸ਼ਨਵਾਚਕ ਵਾਕ ਦੇ ਅੰਤ ਵਿੱਚ ਲਗਦਾ ਹੈ:', 'ਪੂਰਨ ਵਿਰਾਮ', 'ਪ੍ਰਸ਼ਨ ਚਿੰਨ੍ਹ', 'ਅਲਪ ਵਿਰਾਮ', 'ਯੋਜਕ ਚਿੰਨ੍ਹ'),
(105, 27, '"ਵਾਹ, ਕੀ ਸੋਹਣਾ ਦ੍ਰਿਸ਼ ਹੈ!" ਵਾਕ ਦੇ ਅੰਤ ਵਿੱਚ ਚਿੰਨ੍ਹ ਹੈ:', 'ਪੂਰਨ ਵਿਰਾਮ', 'ਵਿਸਮਿਕ ਚਿੰਨ੍ਹ', 'ਯੋਜਕ', 'ਅਲਪ ਵਿਰਾਮ', 'B', 3,
 '"ਵਾਹ, ਕੀ ਸੋਹਣਾ ਦ੍ਰਿਸ਼ ਹੈ!" ਵਾਕ ਦੇ ਅੰਤ ਵਿੱਚ ਚਿੰਨ੍ਹ ਹੈ:', 'ਪੂਰਨ ਵਿਰਾਮ', 'ਵਿਸਮਿਕ ਚਿੰਨ੍ਹ', 'ਯੋਜਕ', 'ਅਲਪ ਵਿਰਾਮ'),
(106, 27, 'ਦੋ ਸਮਾਨ ਵਾਕਾਂ ਨੂੰ ਜੋੜਨ ਲਈ ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ:', 'ਪ੍ਰਸ਼ਨ ਚਿੰਨ੍ਹ', 'ਯੋਜਕ ਚਿੰਨ੍ਹ (ਜਿਵੇਂ ਅਤੇ)', 'ਗੁਣਾ ਚਿੰਨ੍ਹ', 'ਫੁੱਟਨੋਟ', 'B', 4,
 'ਦੋ ਸਮਾਨ ਵਾਕਾਂ ਨੂੰ ਜੋੜਨ ਲਈ ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ:', 'ਪ੍ਰਸ਼ਨ ਚਿੰਨ੍ਹ', 'ਯੋਜਕ ਚਿੰਨ੍ਹ (ਜਿਵੇਂ ਅਤੇ)', 'ਗੁਣਾ ਚਿੰਨ੍ਹ', 'ਫੁੱਟਨੋਟ'),
(107, 27, '"ਉਹ ਪੜ੍ਹਦਾ ਹੈ।" ਵਾਕ ਦੇ ਅੰਤ ਵਿੱਚ ਲਗਦਾ ਹੈ:', 'ਪ੍ਰਸ਼ਨ ਚਿੰਨ੍ਹ', 'ਪੂਰਨ ਵਿਰਾਮ', 'ਵਿਸਮਿਕ ਚਿੰਨ੍ਹ', 'ਅਧੋਰੇਖਾ', 'B', 5,
 '"ਉਹ ਪੜ੍ਹਦਾ ਹੈ।" ਵਾਕ ਦੇ ਅੰਤ ਵਿੱਚ ਲਗਦਾ ਹੈ:', 'ਪ੍ਰਸ਼ਨ ਚਿੰਨ੍ਹ', 'ਪੂਰਨ ਵਿਰਾਮ', 'ਵਿਸਮਿਕ ਚਿੰਨ੍ਹ', 'ਅਧੋਰੇਖਾ')
ON CONFLICT (id) DO UPDATE SET
    quiz_id = EXCLUDED.quiz_id,
    question_text = EXCLUDED.question_text,
    option_a = EXCLUDED.option_a,
    option_b = EXCLUDED.option_b,
    option_c = EXCLUDED.option_c,
    option_d = EXCLUDED.option_d,
    correct_answer = EXCLUDED.correct_answer,
    question_order = EXCLUDED.question_order,
    question_text_pa = EXCLUDED.question_text_pa,
    option_a_pa = EXCLUDED.option_a_pa,
    option_b_pa = EXCLUDED.option_b_pa,
    option_c_pa = EXCLUDED.option_c_pa,
    option_d_pa = EXCLUDED.option_d_pa;

SELECT setval('questions_id_seq', (SELECT MAX(id) FROM questions));

-- ---------- Teacher assignments so each class-subject has a teacher ----------
-- Harpreet: all Class 8 subjects
INSERT INTO teacher_class_assignments (teacher_id, class_id, subject_id)
SELECT t.id, 1, s.id
FROM teachers t
CROSS JOIN subjects s
WHERE t.user_id = (SELECT id FROM users WHERE email = 'harpreet.math@punjab.gov.in')
  AND s.class_id = 1
ON CONFLICT DO NOTHING;

-- Manjit: all Class 9 subjects
INSERT INTO teacher_class_assignments (teacher_id, class_id, subject_id)
SELECT t.id, 2, s.id
FROM teachers t
CROSS JOIN subjects s
WHERE t.user_id = (SELECT id FROM users WHERE email = 'manjit.math@punjab.gov.in')
  AND s.class_id = 2
ON CONFLICT DO NOTHING;

-- Gurpreet: all Class 10 subjects
INSERT INTO teacher_class_assignments (teacher_id, class_id, subject_id)
SELECT t.id, 3, s.id
FROM teachers t
CROSS JOIN subjects s
WHERE t.user_id = (SELECT id FROM users WHERE email = 'gurpreet.teacher@punjab.gov.in')
  AND s.class_id = 3
ON CONFLICT DO NOTHING;
