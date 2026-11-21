import React from 'react';
import { Link } from 'react-router-dom';

const SECTIONS = [
  {
    title: 'Who we are',
    body: [
      'ShikshaSetu is a quiz and learning platform for school students in Punjab. It is used by students, teachers and administrators to practise chapter-wise quizzes, review scores and track progress.',
      'This page explains what information the platform collects, why it is collected and the choices you have.'
    ]
  },
  {
    title: 'Information we collect',
    body: [
      'Account details: your name, email address, role (student, teacher or administrator), and for students your class, section and optional roll number.',
      'Learning activity: quizzes you attempt, the options you select, your scores and the date and time of each attempt.',
      'Doubts and replies: the questions you post to teachers and the responses you receive.',
      'Technical details needed to operate the service, such as sign-in timestamps and a session token stored in your browser so you stay logged in.'
    ]
  },
  {
    title: 'Why we use it',
    body: [
      'To create and secure your account, sign you in and keep your session active.',
      'To deliver quizzes, evaluate answers on the server and show you your results and progress.',
      'To let your teachers and school administrators see class progress and provide support.',
      'To send you account emails only: email verification, teacher invitations and password-reset links. We do not send marketing email.'
    ]
  },
  {
    title: 'Who can see your information',
    body: [
      'Your own results and profile are visible to you. Teachers assigned to your class and school administrators can see your name, class and quiz results so they can teach and support you.',
      'We do not sell your information and we do not share it with advertisers.',
      'We use service providers for hosting and database storage. They process data only to run the platform for us.'
    ]
  },
  {
    title: 'How we protect it',
    body: [
      'Passwords are stored only as one-way hashes and are never shown to staff.',
      'Password-reset and verification links expire and can be used once. Sessions expire automatically.',
      'Access to student records is limited to the roles described above and requires signing in.'
    ]
  },
  {
    title: 'Children and school use',
    body: [
      'The platform is intended for school use with students of Class 8 to Class 10. Students may register themselves or be registered by their school. We ask for the minimum information needed to run quizzes and report progress, and we do not ask for phone numbers, addresses or payment details.'
    ]
  },
  {
    title: 'How long we keep it',
    body: [
      'Account and quiz records are kept while your account is active so your progress history remains available. If you ask us to delete your account, we remove your profile and learning records, except where a school is required to retain assessment records.'
    ]
  },
  {
    title: 'Your choices',
    body: [
      'You can ask to see, correct or delete the information held about your account by writing to the contact address below. Administrators can also update or deactivate student accounts directly.',
      'You can stop using the platform at any time and ask for your account to be closed.'
    ]
  },
  {
    title: 'Changes to this policy',
    body: [
      'If this policy changes, the updated version will be published on this page with a new effective date.'
    ]
  }
];

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 font-sans">
      <header className="px-4 sm:px-6 py-4 max-w-3xl w-full mx-auto flex items-center space-x-2.5">
        <div className="w-9 h-9 rounded-lg bg-blue-700 text-white flex items-center justify-center font-black text-lg shadow-sm">
          ਸ
        </div>
        <div>
          <div className="text-sm font-black text-slate-900 leading-none">ShikshaSetu</div>
          <div className="text-[10px] text-slate-500 font-medium">Privacy Policy</div>
        </div>
      </header>

      <main className="px-4 pb-10 max-w-3xl w-full mx-auto">
        <article className="bg-white rounded-3xl shadow-xl border border-slate-100 p-5 sm:p-8">
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Privacy Policy</h1>
          <p className="text-xs text-slate-500 mt-1">Effective date: 16 November 2026</p>

          <div className="mt-6 space-y-6">
            {SECTIONS.map((section, index) => (
              <section key={section.title}>
                <h2 className="text-sm font-bold text-slate-900 mb-2">
                  {index + 1}. {section.title}
                </h2>
                <div className="space-y-2">
                  {section.body.map((paragraph) => (
                    <p key={paragraph} className="text-xs leading-relaxed text-slate-600">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            ))}

            <section>
              <h2 className="text-sm font-bold text-slate-900 mb-2">
                {SECTIONS.length + 1}. Contact
              </h2>
              <p className="text-xs leading-relaxed text-slate-600">
                Questions about this policy or your data can be sent to{' '}
                <a href="mailto:shikshasetu.team@gmail.com" className="text-blue-600 hover:underline font-semibold">
                  shikshasetu.team@gmail.com
                </a>
                .
              </p>
            </section>
          </div>

          <div className="mt-8 pt-4 border-t border-slate-100">
            <Link to="/" className="text-xs font-semibold text-blue-600 hover:underline">
              ← Back to ShikshaSetu
            </Link>
          </div>
        </article>
      </main>

      <footer className="text-center py-4 text-xs text-slate-400">
        ShikshaSetu • Government of Punjab Department of School Education
      </footer>
    </div>
  );
}
