-- ============================================================
-- ShikshaSetu Platform — Base Seed Data (PostgreSQL)
-- Seed: 002_seed_full_platform_data.sql
--
-- Only the state administrator account is seeded. Teacher and student
-- accounts are created by the administrator (teacher invitation links and
-- student registration), so no demo logins exist in the platform.
-- ============================================================

-- ---------- 1. ADMINISTRATOR ----------
INSERT INTO users (id, name, email, password_hash, role, is_active) VALUES
(10, 'State Administrator', 'admin@shikshasetu.gov.in', '$2b$10$DivI7HiqHJVS.DatPSEdWuZ/2hiFbw6sdMxTFm.65KJThRgYE0G06', 'admin', true)
ON CONFLICT (email) DO UPDATE
SET password_hash = EXCLUDED.password_hash,
    role = EXCLUDED.role,
    is_active = true;

SELECT setval('users_id_seq', GREATEST((SELECT MAX(id) FROM users), 20));

-- ---------- 2. PUNJABI TRANSLATIONS FOR THE BASE QUESTION SET ----------
-- Q1: Rational Numbers
UPDATE questions SET
    question_text_pa = 'ਸਭ ਤੋਂ ਛੋਟੀ ਪੂਰਨ ਸੰਖਿਆ (Whole Number) ਕਿਹੜੀ ਹੈ?',
    option_a_pa = '0',
    option_b_pa = '1',
    option_c_pa = '-1',
    option_d_pa = 'ਕੋਈ ਨਹੀਂ'
WHERE id = 1;

-- Q2: Rational Numbers
UPDATE questions SET
    question_text_pa = '3/4 + 1/4 ਦਾ ਮੁੱਲ ਕੀ ਹੈ?',
    option_a_pa = '1/2',
    option_b_pa = '3/8',
    option_c_pa = '1',
    option_d_pa = '4/8'
WHERE id = 2;

-- Q3: Rational Numbers
UPDATE questions SET
    question_text_pa = 'ਕਿਹੜੀ ਸੰਖਿਆ ਪਰਿਮੇਯ ਸੰਖਿਆ (Rational Number) ਨਹੀਂ ਹੈ?',
    option_a_pa = '5/0',
    option_b_pa = '2/3',
    option_c_pa = '0/1',
    option_d_pa = '-4/7'
WHERE id = 3;

-- Q4: Force & Pressure
UPDATE questions SET
    question_text_pa = 'ਬਲ (Force) ਦੀ SI ਇਕਾਈ ਕੀ ਹੈ?',
    option_a_pa = 'ਜੂਲ (Joule)',
    option_b_pa = 'ਨਿਊਟਨ (Newton)',
    option_c_pa = 'ਪਾਸਕਲ (Pascal)',
    option_d_pa = 'ਵਾਟ (Watt)'
WHERE id = 4;

-- Q5: Force & Pressure
UPDATE questions SET
    question_text_pa = 'ਪ੍ਰਤੀ ਇਕਾਈ ਖੇਤਰਫਲ ਉੱਤੇ ਲੱਗਣ ਵਾਲੇ ਬਲ ਨੂੰ ਕੀ ਕਿਹਾ ਜਾਂਦਾ ਹੈ?',
    option_a_pa = 'ਦਬਾਅ (Pressure)',
    option_b_pa = 'ਰਗੜ (Friction)',
    option_c_pa = 'ਗੁਰੂਤਾਕਰਸ਼ਣ (Gravity)',
    option_d_pa = 'ਜੜ੍ਹਤਾ (Inertia)'
WHERE id = 5;
