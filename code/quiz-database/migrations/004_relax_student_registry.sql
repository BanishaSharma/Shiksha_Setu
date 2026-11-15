-- ============================================================
-- ShikshaSetu Platform — Relax Student Registry for Open Student Registration
-- Migration: 004_relax_student_registry.sql
-- ============================================================

-- Allow self-registered students to be stored without a pre-assigned school
ALTER TABLE student_registry ALTER COLUMN school_id DROP NOT NULL;

-- Allow roll_number to have default or be optional
ALTER TABLE student_registry ALTER COLUMN roll_number DROP NOT NULL;

-- Drop rigid unique constraint on school + class + roll so open student registrations do not conflict
ALTER TABLE student_registry DROP CONSTRAINT IF EXISTS uq_registry_school_class_roll;
