# ShikshaSetu Platform — Data Flow Diagrams (DFD)

This document provides the complete, multi-level Data Flow Diagrams (DFDs) for the **ShikshaSetu Digital Learning and Assessment Platform**, covering **Level 0 (Context Diagram)**, **Level 1 (System Decomposition)**, and **Level 2 (Subsystem Detailed Flows)**, along with a complete Data Flow Dictionary and Data Store specifications.

---

## 1. DFD Notation Standards

The diagrams follow standard **Gane & Sarson / Yourdon-DeMarco** DFD representations implemented in Mermaid:

| Symbol Type | Notation | Description |
| :--- | :--- | :--- |
| **External Entity** | Square / Rectangle `[Entity]` | Originator or consumer of system data (Student, Teacher, Admin). |
| **Process** | Rounded Rectangle / Oval `((Process))` | Transformation of data inputs into data outputs. |
| **Data Store** | Double Line / Cylinder `[(Data Store)]` | Repository where persistent data is stored (PostgreSQL 18 tables). |
| **Data Flow** | Labeled Arrow `-->|Data Flow|` | Pipeline path and description of data in motion. |

---

## 2. Level 0 DFD — Context Diagram

The Context Diagram defines the external boundaries of ShikshaSetu, showing the system as a single high-level process interacting with three external human actors: **Students**, **Teachers**, and **School Administrators**.

```mermaid
flowchart TD
    %% External Entities
    Student[Student Candidate / Enrolled Student]
    Teacher[Subject Teacher / Faculty Member]
    Admin[School / Directorate Administrator]

    %% Central Process
    System((0.0<br/><b>ShikshaSetu Educational<br/>Portal System</b>))

    %% Student Flows
    Student -->|Registration Credentials, Roll No, Class| System
    Student -->|Email Verification Token / Password Reset| System
    Student -->|Login Credentials: Email & Password| System
    Student -->|Quiz Attempt Answers & Submissions| System
    Student -->|Academic Doubt Queries & Details| System

    System -->|Verification Link / Token Notification| Student
    System -->|JWT Access Token & Authorized Session| Student
    System -->|Scoped Subjects, Chapters & Sanitized Quizzes| Student
    System -->|Graded Scorecard, Solution Review & Explanations| Student
    System -->|Teacher Doubt Responses & Thread Updates| Student

    %% Teacher Flows
    Teacher -->|Single-Use Activation Token & Password| System
    Teacher -->|Login Credentials: Email & Password| System
    Teacher -->|Manual Bilingual Quiz Questions & Answer Keys| System
    Teacher -->|Batch Excel Spreadsheet .xlsx Upload| System
    Teacher -->|Quiz Status Toggles: Draft / Published / Delete| System
    Teacher -->|Pedagogical Guidance & Doubt Reply Responses| System

    System -->|Activation Confirmation & JWT Access Token| Teacher
    System -->|Assigned Classes & Subjects Hierarchy| Teacher
    System -->|Quiz Authoring Confirmation & Import Diagnostics| Teacher
    System -->|Student Submission Scores & Class Performance| Teacher
    System -->|Student Academic Doubts Inbox| Teacher

    %% Admin Flows
    Admin -->|Admin Login Credentials| System
    Admin -->|Teacher Profile Data & Provisioning Command| System
    Admin -->|Teacher Class & Subject Allocations| System
    Admin -->|Student Enrollment Data & Account Status Toggles| System
    Admin -->|Audit Log Filter Queries| System

    System -->|JWT Admin Access Token| Admin
    System -->|Generated Single-Use Teacher Invitation Token| Admin
    System -->|Platform Metrics & System-wide Analytics| Admin
    System -->|Faculty & Student Directory Records| Admin
    System -->|Chronological Audit Logs & Security Trails| Admin
```

---

## 3. Level 1 DFD — System Decomposition Diagram

Level 1 decomposes the central system into five core functional subsystems and the underlying persistent database stores.

```mermaid
flowchart TB
    %% External Entities
    subgraph Entities [External Entities]
        Student[Student]
        Teacher[Teacher]
        Admin[Administrator]
    end

    %% Processes
    subgraph Processes [Core Processes]
        P1((1.0<br/><b>Authentication &<br/>Lifecycle Mgmt</b>))
        P2((2.0<br/><b>Institutional<br/>Administration</b>))
        P3((3.0<br/><b>Curriculum &<br/>Assessment Authoring</b>))
        P4((4.0<br/><b>Quiz Execution &<br/>Automated Evaluation</b>))
        P5((5.0<br/><b>Academic Doubts &<br/>Q&A Threading</b>))
    end

    %% Data Stores
    subgraph DataStores [Persistent Data Stores: PostgreSQL 18]
        D1[(D1: users & profiles)]
        D2[(D2: verification & reset tokens)]
        D3[(D3: curriculum classes, subjects, chapters)]
        D4[(D4: teacher_class_assignments)]
        D5[(D5: quizzes & bilingual questions)]
        D6[(D6: quiz_attempts & submitted answers)]
        D7[(D7: student_queries & responses)]
        D8[(D8: audit_logs)]
    end

    %% Process 1.0: Auth & Lifecycle
    Student -->|Self-reg data & verify token| P1
    Teacher -->|Invite token & activation pwd| P1
    Admin -->|Admin login credentials| P1
    P1 -->|Create user record| D1
    P1 -->|Store & validate tokens| D2
    D1 -->|Verify hashed credentials| P1
    D2 -->|Validate token hash & expiry| P1
    P1 -->|JWT Auth token & User info| Student
    P1 -->|JWT Auth token & User info| Teacher
    P1 -->|JWT Auth token & User info| Admin
    P1 -->|Log login / reg / token events| D8

    %% Process 2.0: Institutional Administration
    Admin -->|Provision teacher details| P2
    Admin -->|Assign class & subject| P2
    Admin -->|Toggle user active status| P2
    P2 -->|Insert invited teacher & profile| D1
    P2 -->|Generate teacher invite token| D2
    P2 -->|Record teacher allocation| D4
    P2 -->|Update status active/deactivated| D1
    D1 -->|Read user & student records| P2
    D4 -->|Read class allocations| P2
    P2 -->|Platform stats & directory data| Admin
    P2 -->|Log admin actions| D8
    D8 -->|Read audit trail| P2

    %% Process 3.0: Curriculum & Assessment Authoring
    Teacher -->|Quiz metadata & bilingual questions| P3
    Teacher -->|Excel spreadsheet .xlsx file| P3
    Teacher -->|Toggle publish / delete quiz| P3
    D4 -->|Validate teacher class permissions| P3
    D3 -->|Fetch available subjects & chapters| P3
    P3 -->|Write quiz & bilingual question bank| D5
    D5 -->|Read existing quizzes & metadata| P3
    P3 -->|Curriculum scope & import report| Teacher
    P3 -->|Log quiz creation / excel import| D8

    %% Process 4.0: Quiz Execution & Automated Evaluation
    Student -->|Request quizzes for chapter| P4
    D1 -->|Verify student class enrollment| P4
    D3 -->|Validate curriculum scope| P4
    D5 -->|Stream questions without answer key| P4
    P4 -->|Sanitized bilingual questions| Student
    Student -->|Submit question option selections| P4
    D5 -->|Read correct answer keys| P4
    P4 -->|Atomic write attempt & answer scores| D6
    P4 -->|Graded score, percentage & solutions| Student
    D6 -->|Read student scores & class attempts| P4
    P4 -->|Performance reports| Teacher

    %% Process 5.0: Academic Doubts & Q&A Threading
    Student -->|Submit academic inquiry / doubt| P5
    P5 -->|Store student query ticket| D7
    D4 -->|Identify assigned subject teacher| P5
    D7 -->|Fetch open queries for class/subject| P5
    P5 -->|Query notification & inbox| Teacher
    Teacher -->|Post pedagogical reply / resolve| P5
    P5 -->|Write response & update status| D7
    D7 -->|Read query thread & teacher replies| P5
    P5 -->|Thread answers & explanations| Student
```

---

## 4. Level 2 DFDs — Detailed Subsystem Flows

### 4.1 Level 2 DFD: Process 1.0 — Authentication & Lifecycle Management

```mermaid
flowchart TD
    User[User / Client: Student, Teacher, Admin]

    P1_1((1.1<br/>Student<br/>Self-Registration))
    P1_2((1.2<br/>Token Validation &<br/>Email Verification))
    P1_3((1.3<br/>Teacher Account<br/>Activation))
    P1_4((1.4<br/>Credential Hashing<br/>& Login Auth))
    P1_5((1.5<br/>Password Reset<br/>Recovery))

    D1[(D1: users, students, teachers)]
    D2[(D2: verification & reset tokens)]
    D8[(D8: audit_logs)]

    User -->|Full name, email, password, class| P1_1
    P1_1 -->|Bcrypt hash password| P1_1
    P1_1 -->|Insert user status=pending_verification| D1
    P1_1 -->|Generate SHA-256 token| D2
    P1_1 -->|Log student registration| D8

    User -->|Verification token string| P1_2
    P1_2 -->|Lookup token_hash & check expiry| D2
    P1_2 -->|Mark token used_at=now| D2
    P1_2 -->|Update user status=active| D1
    P1_2 -->|Log email verified| D8

    User -->|Invite token, email, new password| P1_3
    P1_3 -->|Lookup teacher invite token| D2
    P1_3 -->|Update user status=active & pwd_hash| D1
    P1_3 -->|Mark token used_at=now| D2
    P1_3 -->|Log teacher activated| D8

    User -->|Email & Password credentials| P1_4
    P1_4 -->|Query user by email & check active| D1
    P1_4 -->|Compare bcrypt hash| P1_4
    P1_4 -->|Issue signed JWT with role & classId| User
    P1_4 -->|Log login attempt pass/fail| D8

    User -->|Email for forgot password| P1_5
    P1_5 -->|Generate reset token| D2
    User -->|Reset token & new password| P1_5
    P1_5 -->|Update password hash & consume token| D1
    P1_5 -->|Log password reset| D8
```

---

### 4.2 Level 2 DFD: Process 3.0 — Curriculum & Assessment Authoring

```mermaid
flowchart TD
    Teacher[Subject Teacher]

    P3_1((3.1<br/>Curriculum Scope<br/>& Permission Check))
    P3_2((3.2<br/>Manual Bilingual<br/>Quiz Authoring))
    P3_3((3.3<br/>Excel Spreadsheet<br/>Parser & Validator))
    P3_4((3.4<br/>Batch Database<br/>Persistence))
    P3_5((3.5<br/>Quiz Publishing<br/>& Lifecycle Toggle))

    D3[(D3: classes, subjects, chapters)]
    D4[(D4: teacher_class_assignments)]
    D5[(D5: quizzes & questions)]
    D8[(D8: audit_logs)]

    Teacher -->|Request assigned classes & subjects| P3_1
    D4 -->|Teacher class & subject allocations| P3_1
    D3 -->|Chapters under allocated subject| P3_1
    P3_1 -->|Available curriculum dropdowns| Teacher

    Teacher -->|Quiz title, duration, marks, bilingual Qs| P3_2
    P3_2 -->|Validate input schema via Zod| P3_2
    P3_2 -->|Write draft/published quiz record| D5
    P3_2 -->|Insert question bank with EN & PA texts| D5

    Teacher -->|Upload .xlsx spreadsheet file| P3_3
    P3_3 -->|Validate binary MIME & sheet headers| P3_3
    P3_3 -->|Auto-detect class, subject, chapter, title| D3
    P3_3 -->|Row-level validation: options & key| P3_3
    P3_3 -->|Format row error diagnostics if invalid| Teacher

    P3_3 -->|Sanitized question array| P3_4
    P3_4 -->|Atomic transaction: insert quiz & questions| D5
    P3_4 -->|Success notification & imported count| Teacher
    P3_4 -->|Log assessment batch import| D8

    Teacher -->|Toggle publish / unpublish / delete| P3_5
    P3_5 -->|Verify teacher authorship & update status| D5
    P3_5 -->|Log quiz lifecycle event| D8
```

---

### 4.3 Level 2 DFD: Process 4.0 — Quiz Execution & Automated Evaluation

```mermaid
flowchart TD
    Student[Enrolled Student]
    Teacher[Subject Teacher]

    P4_1((4.1<br/>Class Scoping &<br/>Quiz Discovery))
    P4_2((4.2<br/>Sanitized Question<br/>Stream Delivery))
    P4_3((4.3<br/>Server-Side Atomic<br/>Scoring Engine))
    P4_4((4.4<br/>Scorecard & Solution<br/>Review Generation))
    P4_5((4.5<br/>Teacher Gradebook<br/>Aggregation))

    D1[(D1: users & students)]
    D5[(D5: quizzes & questions)]
    D6[(D6: quiz_attempts & answers)]
    D8[(D8: audit_logs)]

    Student -->|Select chapter & request quizzes| P4_1
    D1 -->|Fetch student enrolled classId| P4_1
    P4_1 -->|Query published quizzes for class| D5
    P4_1 -->|List of available active quizzes| Student

    Student -->|Start quiz: request questions| P4_2
    D5 -->|Fetch questions: omit correct_answer| P4_2
    P4_2 -->|Bilingual questions: stems & options A-D| Student

    Student -->|Submit selected answers & timer data| P4_3
    P4_3 -->|Fetch official answer keys| D5
    P4_3 -->|Compute marks: compare selected vs correct| P4_3
    P4_3 -->|Atomic transaction: insert attempt & answers| D6
    P4_3 -->|Log quiz submission score| D8

    P4_3 -->|Computed score & attemptId| P4_4
    D5 -->|Retrieve questions, options & explanations| P4_4
    P4_4 -->|Detailed score card, percentage, review| Student

    Teacher -->|Request class performance metrics| P4_5
    D6 -->|Aggregate student scores by class & quiz| P4_5
    P4_5 -->|Tabular gradebook & attempt history| Teacher
```

---

### 4.4 Level 2 DFD: Process 5.0 — Academic Doubts & Pedagogical Q&A

```mermaid
flowchart TD
    Student[Enrolled Student]
    Teacher[Assigned Teacher]

    P5_1((5.1<br/>Doubt Ticket<br/>Creation))
    P5_2((5.2<br/>Teacher Inbox<br/>Routing))
    P5_3((5.3<br/>Pedagogical Reply<br/>Submission))
    P5_4((5.4<br/>Thread Update &<br/>Resolution Tracking))

    D1[(D1: student & user records)]
    D4[(D4: teacher_class_assignments)]
    D7[(D7: student_queries & query_responses)]

    Student -->|Title, description, subject, chapter| P5_1
    D1 -->|Verify student class profile| P5_1
    P5_1 -->|Insert query record: status='open'| D7
    P5_1 -->|Doubt submission confirmation| Student

    Teacher -->|Open doubts inbox view| P5_2
    D4 -->|Filter queries by teacher's classes| P5_2
    D7 -->|Fetch open & resolved query tickets| P5_2
    P5_2 -->|Scoped list of student inquiries| Teacher

    Teacher -->|Pedagogical response text| P5_3
    P5_3 -->|Insert record into query_responses| D7
    P5_3 -->|Response logged confirmation| Teacher

    Teacher -->|Toggle status: open / resolved| P5_4
    P5_4 -->|Update student_queries status| D7
    Student -->|View doubt thread| P5_4
    D7 -->|Stream questions, replies, timestamps| P5_4
    P5_4 -->|Complete pedagogical Q&A thread| Student
```

---

## 5. Data Flow Dictionary

| Data Flow Name | Source | Destination | Data Elements / Structure |
| :--- | :--- | :--- | :--- |
| **Student Registration Data** | Student | Process 1.1 | `name`, `email`, `password`, `classId`, `rollNumber`, `section` |
| **Verification Token** | Process 1.1 | Data Store D2 | `userId`, `tokenHash` (SHA-256), `tokenType='student_verify'`, `expiresAt` |
| **Login Credentials** | User | Process 1.4 | `email`, `password` |
| **JWT Access Token** | Process 1.4 | User (Client) | `token` (JWT signed with `id`, `role`, `classId`), `user` profile object |
| **Teacher Provisioning Data** | Admin | Process 2.0 | `name`, `email`, `employeeId`, `qualification` |
| **Invitation Token Data** | Process 2.0 | Data Store D2 | `userId`, `tokenHash` (SHA-256), `tokenType='teacher_invite'`, `expiresAt` |
| **Teacher Allocation Data** | Admin | Process 2.0 | `teacherId`, `classId`, `subjectId` |
| **Manual Quiz Definition** | Teacher | Process 3.2 | `chapterId`, `title`, `durationMinutes`, `totalMarks`, `status`, `questions[]` (`questionText`, `questionTextPa`, `options A-D`, `correctAnswer`) |
| **Excel Spreadsheet File** | Teacher | Process 3.3 | Binary stream `.xlsx` with columns: `Class`, `Subject`, `Chapter`, `Question (EN)`, `Question (PA)`, `Option A-D`, `Correct Answer` |
| **Sanitized Questions Stream** | Process 4.2 | Student | `questionId`, `questionText`, `questionTextPa`, `options A-D`, `questionOrder` *(Strictly excludes `correctAnswer`)* |
| **Quiz Submission Answers** | Student | Process 4.3 | `quizId`, `answers[]` (`questionId`, `selectedAnswer`: A/B/C/D), `timeTakenSeconds` |
| **Attempt Evaluation Record**| Process 4.3 | Data Store D6 | `studentId`, `quizId`, `score`, `totalMarks`, `attemptedAt`, `answers[]` (`selectedAnswer`, `isCorrect`) |
| **Quiz Scorecard & Review** | Process 4.4 | Student | `score`, `totalMarks`, `percentage`, `answersReview[]` (`selectedAnswer`, `correctAnswer`, `isCorrect`, `explanation`) |
| **Academic Doubt Inquiry** | Student | Process 5.1 | `studentId`, `classId`, `subjectId`, `chapterId`, `title`, `description`, `status='open'` |
| **Doubt Pedagogical Reply** | Teacher | Process 5.3 | `queryId`, `responderId`, `responseText`, `createdAt` |
| **Audit Log Event** | System Processes | Data Store D8 | `userId`, `action`, `resourceType`, `resourceId`, `details` (JSONB), `ipAddress`, `createdAt` |

---

## 6. Data Store Specifications

| Store ID | Table Name(s) | Description | Key Attributes |
| :--- | :--- | :--- | :--- |
| **D1** | `users`, `students`, `teachers`, `schools` | Core identity, institutional profiles, and account lifecycle state. | `id`, `name`, `email`, `password_hash`, `role`, `status` (`invited`, `pending_verification`, `active`, `deactivated`), `class_id`, `employee_id` |
| **D2** | `email_verification_tokens`, `password_reset_tokens` | Single-use SHA-256 hashed security tokens with 48h expiration for verification, invitation, and recovery. | `id`, `user_id`, `token_hash`, `token_type`, `expires_at`, `used_at` |
| **D3** | `classes`, `subjects`, `chapters` | Normalized hierarchical educational curriculum structure for Punjab Government Schools (Classes 8–10). | `classes(id, name)`, `subjects(id, class_id, name)`, `chapters(id, subject_id, name)` |
| **D4** | `teacher_class_assignments` | Role-based authorization matrix allocating classes and subjects to specific faculty members. | `id`, `teacher_id`, `class_id`, `subject_id`, `created_at` |
| **D5** | `quizzes`, `questions` | Bilingual assessment definitions and multiple-choice question repositories (English + Gurmukhi Punjabi). | `quizzes(id, chapter_id, title, duration, marks, status)`, `questions(id, quiz_id, question_text, question_text_pa, options A-D, correct_answer)` |
| **D6** | `quiz_attempts`, `answers` | Student attempt histories, computed scores, and question-by-question candidate selections. | `quiz_attempts(id, student_id, quiz_id, score, total_questions, attempted_at)`, `answers(id, attempt_id, question_id, selected_answer, is_correct)` |
| **D7** | `student_queries`, `query_responses` | Academic doubt tickets submitted by students and multi-turn pedagogical reply threads from subject teachers. | `student_queries(id, student_id, class_id, subject_id, title, description, status)`, `query_responses(id, query_id, responder_id, response_text)` |
| **D8** | `audit_logs` | Immutable audit trail capturing authentication, lifecycle changes, provisioning, assessment creation, and grading events. | `id`, `user_id`, `action`, `resource_type`, `resource_id`, `details` (JSONB), `ip_address`, `created_at` |
