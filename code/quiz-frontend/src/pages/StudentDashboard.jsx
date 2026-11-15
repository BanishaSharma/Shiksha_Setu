import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { TrendAreaChart, Sparkline } from '../components/ScoreTrendChart.jsx';

export default function StudentDashboard() {
  const { user, apiFetch, language, t } = useAuth();
  const navigate = useNavigate();

  // Navigation & Page Tab States
  const [activeTab, setActiveTab] = useState('quizzes'); // 'quizzes' | 'history' | 'progress' | 'doubts'

  // Curriculum Hierarchy States
  const [classesList, setClassesList] = useState([]);
  const [selectedClassId, setSelectedClassId] = useState(null);
  const [subjectsList, setSubjectsList] = useState([]);
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [chaptersList, setChaptersList] = useState([]);
  const [selectedChapter, setSelectedChapter] = useState(null);
  const [quizzesList, setQuizzesList] = useState([]);
  const [activeQuiz, setActiveQuiz] = useState(null);

  // Quiz Engine Active States
  const [quizQuestions, setQuizQuestions] = useState([]);
  const [isQuizRunning, setIsQuizRunning] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState({}); // { [index]: 'A' | 'B' | 'C' | 'D' }
  const [markedForReview, setMarkedForReview] = useState({}); // { [index]: boolean }
  const [timeLeft, setTimeLeft] = useState(600);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [showExitModal, setShowExitModal] = useState(false);
  const [quizResult, setQuizResult] = useState(null);
  const [isReviewingMode, setIsReviewingMode] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState(null);

  // Attempt History
  const [historyRecords, setHistoryRecords] = useState([]);
  const [progressRecords, setProgressRecords] = useState([]);
  const [progressSort, setProgressSort] = useState('subject'); // 'subject' | 'marksHigh' | 'marksLow' | 'attempted'
  const [progressSubject, setProgressSubject] = useState('all'); // 'all' | subject name

  // Doubts State
  const [doubtsList, setDoubtsList] = useState([]);
  const [doubtSubjectId, setDoubtSubjectId] = useState('');
  const [doubtTitle, setDoubtTitle] = useState('');
  const [doubtDescription, setDoubtDescription] = useState('');
  const [isSubmittingDoubt, setIsSubmittingDoubt] = useState(false);
  const [doubtToast, setDoubtToast] = useState(null);

  // Class announcements from teachers
  const [announcements, setAnnouncements] = useState([]);

  const loadAnnouncements = async () => {
    try {
      const res = await apiFetch('/api/announcements');
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) setAnnouncements(json.data);
    } catch (err) {
      console.error('Failed to load announcements:', err);
    }
  };

  useEffect(() => {
    loadAnnouncements();
  }, []);

  // Shared doubt feed filters (Brainly-style: everyone sees all doubts)
  const [doubtScope, setDoubtScope] = useState('all'); // 'all' | 'mine'
  const [doubtFilterClassId, setDoubtFilterClassId] = useState('all');
  const [doubtFilterSubjectId, setDoubtFilterSubjectId] = useState('all');
  const [feedClasses, setFeedClasses] = useState([]); // {id,name} snapshot from the unfiltered feed
  const [feedSubjects, setFeedSubjects] = useState([]); // {id,name,classId,className} snapshot from the unfiltered feed
  const [answerDrafts, setAnswerDrafts] = useState({});

  // 1. Fetch Classes on mount (scoped to student's class)
  useEffect(() => {
    async function loadClasses() {
      try {
        setIsLoading(true);
        const res = await apiFetch('/api/classes');
        const json = await res.json();
        if (json.success && Array.isArray(json.data) && json.data.length > 0) {
          setClassesList(json.data);
          setSelectedClassId(json.data[0].id);
        }
      } catch (err) {
        console.error('Failed to load classes:', err);
        setApiError(t('unableToLoadCurriculum'));
      } finally {
        setIsLoading(false);
      }
    }
    loadClasses();
  }, []);

  // 2. Fetch Subjects when selectedClassId changes
  useEffect(() => {
    if (!selectedClassId) return;
    async function loadSubjects() {
      try {
        setIsLoading(true);
        const res = await apiFetch(`/api/classes/${selectedClassId}/subjects`);
        const json = await res.json();
        if (json.success && Array.isArray(json.data)) {
          setSubjectsList(json.data);
          if (json.data.length > 0) {
            setSelectedSubject(json.data[0]);
            setDoubtSubjectId(json.data[0].id);
          }
        }
      } catch (err) {
        console.error('Failed to load subjects:', err);
      } finally {
        setIsLoading(false);
      }
    }
    loadSubjects();
  }, [selectedClassId]);

  // 3. Fetch Chapters when selectedSubject changes
  useEffect(() => {
    if (!selectedSubject) {
      setChaptersList([]);
      return;
    }
    async function loadChapters() {
      try {
        setIsLoading(true);
        const res = await apiFetch(`/api/subjects/${selectedSubject.id}/chapters`);
        const json = await res.json();
        if (json.success && Array.isArray(json.data)) {
          setChaptersList(json.data);
          if (json.data.length > 0) {
            setSelectedChapter(json.data[0]);
          } else {
            setSelectedChapter(null);
            setQuizzesList([]);
          }
        }
      } catch (err) {
        console.error('Failed to load chapters:', err);
      } finally {
        setIsLoading(false);
      }
    }
    loadChapters();
  }, [selectedSubject]);

  // 4. Fetch Quizzes when selectedChapter changes
  useEffect(() => {
    if (!selectedChapter) {
      setQuizzesList([]);
      return;
    }
    async function loadQuizzes() {
      try {
        setIsLoading(true);
        const res = await apiFetch(`/api/chapters/${selectedChapter.id}/quizzes`);
        const json = await res.json();
        if (json.success && Array.isArray(json.data)) {
          setQuizzesList(json.data);
        }
      } catch (err) {
        console.error('Failed to load quizzes:', err);
      } finally {
        setIsLoading(false);
      }
    }
    loadQuizzes();
  }, [selectedChapter]);

  // Load history records
  const loadAttemptsHistory = async () => {
    try {
      const res = await apiFetch('/api/attempts');
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        setHistoryRecords(json.data);
      }
    } catch (err) {
      console.error('Failed to load attempt history:', err);
    }
  };

  const loadProgress = async () => {
    try {
      const res = await apiFetch('/api/progress');
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        setProgressRecords(json.data);
      }
    } catch (err) {
      console.error('Failed to load chapter progress:', err);
    }
  };

  // Load the shared doubt feed (all students' doubts; class/subject/scope filters)
  const loadStudentDoubts = async () => {
    try {
      const params = new URLSearchParams();
      if (doubtFilterClassId !== 'all') params.set('classId', doubtFilterClassId);
      if (doubtFilterSubjectId !== 'all') params.set('subjectId', doubtFilterSubjectId);
      if (doubtScope !== 'all') params.set('scope', doubtScope);
      const qs = params.toString();
      const res = await apiFetch(`/api/queries${qs ? `?${qs}` : ''}`);
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        setDoubtsList(json.data);
        // Snapshot class/subject filter options from the UNFILTERED feed.
        // A student's own /api/classes is scoped to their class and other
        // classes' subjects return 403, so the visible feed is the only
        // source of cross-class options. Only refresh while showing the
        // default view so filtered loads never shrink the option lists.
        if (doubtScope === 'all' && doubtFilterClassId === 'all' && doubtFilterSubjectId === 'all') {
          const classMap = new Map();
          const subjectMap = new Map();
          for (const item of json.data) {
            if (item.classId && item.className) classMap.set(item.classId, { id: item.classId, name: item.className });
            if (item.subjectId && item.subjectName) {
              subjectMap.set(`${item.classId}:${item.subjectId}`, {
                id: item.subjectId,
                name: item.subjectName,
                classId: item.classId,
                className: item.className
              });
            }
          }
          setFeedClasses([...classMap.values()].sort((a, b) => a.id - b.id));
          setFeedSubjects([...subjectMap.values()].sort((a, b) => a.name.localeCompare(b.name)));
        }
      }
    } catch (err) {
      console.error('Failed to load doubts feed:', err);
    }
  };

  // Answer any doubt — students, teachers and admins all answer each other
  const handleAnswerDoubt = async (queryId) => {
    const text = (answerDrafts[queryId] || '').trim();
    if (!text) return;
    try {
      const res = await apiFetch(`/api/queries/${queryId}/responses`, {
        method: 'POST',
        body: JSON.stringify({ responseText: text })
      });
      const json = await res.json();
      if (json.success) {
        setAnswerDrafts((prev) => ({ ...prev, [queryId]: '' }));
        loadStudentDoubts();
      } else {
        console.error('Failed to post answer:', json.message);
      }
    } catch (err) {
      console.error('Failed to post answer:', err);
    }
  };

  useEffect(() => {
    loadAttemptsHistory();
    loadProgress();
    loadStudentDoubts();
  }, []);

  useEffect(() => {
    if (activeTab === 'history') loadAttemptsHistory();
    if (activeTab === 'progress') loadProgress();
    if (activeTab === 'doubts') loadStudentDoubts();
  }, [activeTab]);

  // Reload the feed whenever a class/subject/scope filter changes
  useEffect(() => {
    if (activeTab === 'doubts') loadStudentDoubts();
  }, [doubtFilterClassId, doubtFilterSubjectId, doubtScope]);

  // Subject options derived from the feed snapshot (labelled per class when
  // showing all classes; plain names once a class is selected)
  const subjectOptionList =
    doubtFilterClassId === 'all'
      ? feedSubjects.map((s) => ({ key: `${s.classId}:${s.id}`, id: s.id, label: `${s.className} — ${s.name}` }))
      : feedSubjects
          .filter((s) => s.classId === Number(doubtFilterClassId))
          .map((s) => ({ key: `${s.classId}:${s.id}`, id: s.id, label: s.name }));

  // Active Timer Effect for Quiz
  useEffect(() => {
    let timer;
    if (isQuizRunning && timeLeft > 0) {
      timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    } else if (timeLeft === 0 && isQuizRunning) {
      handleFinalSubmission();
    }
    return () => clearInterval(timer);
  }, [isQuizRunning, timeLeft]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  // Start Quiz Handler
  const handleStartQuiz = async (quiz) => {
    try {
      setIsLoading(true);
      setActiveQuiz(quiz);
      const res = await apiFetch(`/api/quizzes/${quiz.id}/questions`);
      const json = await res.json();
      if (json.success && Array.isArray(json.data) && json.data.length > 0) {
        setQuizQuestions(json.data);
        setIsQuizRunning(true);
        setCurrentQuestionIndex(0);
        setUserAnswers({});
        setMarkedForReview({});
        setTimeLeft((quiz.durationMinutes || 10) * 60);
        setQuizResult(null);
        setIsReviewingMode(false);
      } else {
        alert(t('noQuestionsAssigned'));
      }
    } catch (err) {
      alert(t('failedLoadQuestions'));
    } finally {
      setIsLoading(false);
    }
  };

  // Option selection
  const handleSelectOption = (optKey) => {
    setUserAnswers((prev) => ({
      ...prev,
      [currentQuestionIndex]: optKey
    }));
  };

  const toggleMarkForReview = () => {
    setMarkedForReview((prev) => ({
      ...prev,
      [currentQuestionIndex]: !prev[currentQuestionIndex]
    }));
  };

  // Submit Quiz
  const handleFinalSubmission = async () => {
    if (!activeQuiz) return;
    try {
      setIsSubmitting(true);
      const answersPayload = quizQuestions.map((q, idx) => {
        const chosen = userAnswers[idx];
        return chosen ? { questionId: q.id, selectedAnswer: chosen } : null;
      }).filter(Boolean);

      const res = await apiFetch(`/api/quizzes/${activeQuiz.id}/attempts`, {
        method: 'POST',
        body: JSON.stringify({ answers: answersPayload })
      });
      const json = await res.json();
      if (json.success && json.data) {
        setQuizResult(json.data);
        setIsQuizRunning(false);
        setShowSubmitModal(false);
        loadAttemptsHistory();
      } else {
        alert(json.error || t('failedSubmitQuiz'));
      }
    } catch (err) {
      alert(t('networkError'));
    } finally {
      setIsSubmitting(false);
    }
  };

  // Submit Doubt
  const handleSubmitDoubt = async (e) => {
    e.preventDefault();
    if (!doubtTitle.trim() || !doubtDescription.trim()) return;

    setIsSubmittingDoubt(true);
    try {
      const res = await apiFetch('/api/queries', {
        method: 'POST',
        body: JSON.stringify({
          subjectId: doubtSubjectId ? Number(doubtSubjectId) : undefined,
          chapterId: selectedChapter ? Number(selectedChapter.id) : undefined,
          title: doubtTitle.trim(),
          description: doubtDescription.trim()
        })
      });
      const json = await res.json();
      if (json.success) {
        setDoubtTitle('');
        setDoubtDescription('');
        setDoubtToast(t('doubtSubmitted'));
        loadStudentDoubts();
      } else {
        alert(json.error || 'Failed to submit doubt.');
      }
    } catch (err) {
      alert(err.message);
    } finally {
      setIsSubmittingDoubt(false);
    }
  };

  const handleResolveOwnDoubt = async (queryId) => {
    try {
      const res = await apiFetch(`/api/queries/${queryId}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status: 'resolved' })
      });
      const json = await res.json();
      if (json.success) {
        loadStudentDoubts();
      } else {
        alert(json.error || t('networkError'));
      }
    } catch (err) {
      alert(err.message);
    }
  };

  // Get current question localized text
  const getCurrentQuestionText = (q) => {
    if (!q) return '';
    if (language === 'pa' && q.questionTextPa) return q.questionTextPa;
    return q.questionText;
  };

  const getOptionText = (q, key) => {
    if (!q) return '';
    if (language === 'pa') {
      if (key === 'A' && q.optionAPa) return q.optionAPa;
      if (key === 'B' && q.optionBPa) return q.optionBPa;
      if (key === 'C' && q.optionCPa) return q.optionCPa;
      if (key === 'D' && q.optionDPa) return q.optionDPa;
    }
    if (key === 'A') return q.optionA;
    if (key === 'B') return q.optionB;
    if (key === 'C') return q.optionC;
    if (key === 'D') return q.optionD;
    return '';
  };

  // Top-left back button: closes a finished quiz, steps up a chapter, returns to the Quizzes tab, then the page
  const canStepBack =
    quizResult != null || activeTab !== 'quizzes' || selectedChapter != null;
  const handleBack = () => {
    if (quizResult) {
      setQuizResult(null);
      setIsReviewingMode(false);
      return;
    }
    if (activeTab === 'quizzes') {
      if (selectedChapter != null) return setSelectedChapter(null);
    } else {
      return setActiveTab('quizzes');
    }
    if (window.history.length > 1) navigate(-1);
    else navigate('/');
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-8">
        {/* Top Student Banner — hidden while a quiz is running so the questions own the screen */}
        <div className={`flex flex-col md:flex-row justify-between items-start md:items-center mb-5 sm:mb-8 gap-4 ${isQuizRunning ? 'hidden' : ''}`}>
          <div className="flex items-start gap-3 min-w-0">
            {!isQuizRunning && (
              <button
                type="button"
                onClick={handleBack}
                aria-label={canStepBack ? 'Go back one level' : 'Go back'}
                title={canStepBack ? 'Back to previous level' : 'Back'}
                className="mt-0.5 shrink-0 h-10 w-10 rounded-xl bg-white border border-slate-200 shadow-xs text-slate-600 hover:text-slate-900 hover:border-blue-400 hover:shadow-sm transition flex items-center justify-center text-lg font-black"
              >
                ←
              </button>
            )}

            <div className="min-w-0">
              <div className="flex items-center space-x-2">
                <h2 className="text-2xl font-black text-slate-900 tracking-tight">
                  {t('welcome')}, {user?.name}
                </h2>
                <span className="px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 font-bold text-xs border border-blue-200">
                  {user?.className || 'Class 8'}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                {t('enrolledCurriculum')}
              </p>
            </div>
          </div>

          {/* Navigation Tabs */}
          {!isQuizRunning && !quizResult && (
            <div className="scroll-x flex bg-white p-1 rounded-2xl border border-slate-200 shadow-xs text-xs font-bold w-full md:w-auto">
              <button
                onClick={() => setActiveTab('quizzes')}
                className={`flex-1 md:flex-none whitespace-nowrap px-4 py-2.5 min-h-[44px] rounded-xl transition ${
                  activeTab === 'quizzes' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                📚 {t('quizzes')}
              </button>
              <button
                onClick={() => setActiveTab('history')}
                className={`flex-1 md:flex-none whitespace-nowrap px-4 py-2.5 min-h-[44px] rounded-xl transition ${
                  activeTab === 'history' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                📜 {t('history')} ({historyRecords.length})
              </button>
              <button
                onClick={() => setActiveTab('progress')}
                className={`flex-1 md:flex-none whitespace-nowrap px-4 py-2.5 min-h-[44px] rounded-xl transition ${
                  activeTab === 'progress' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                📈 {t('progress')}
              </button>
              <button
                onClick={() => setActiveTab('doubts')}
                className={`flex-1 md:flex-none whitespace-nowrap px-4 py-2.5 min-h-[44px] rounded-xl transition ${
                  activeTab === 'doubts' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                💬 {t('doubts')} ({doubtsList.length})
              </button>
              <button
                onClick={() => setActiveTab('announcements')}
                className={`flex-1 md:flex-none whitespace-nowrap px-4 py-2.5 min-h-[44px] rounded-xl transition ${
                  activeTab === 'announcements' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                📢 {t('announcements')} ({announcements.length})
              </button>
            </div>
          )}
        </div>

        {/* ------------------------------------------------------------- */}
        {/* VIEW 1: ACTIVE QUIZ ENGINE */}
        {/* ------------------------------------------------------------- */}
        {isQuizRunning && quizQuestions.length > 0 && (
          <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 shadow-lg p-4 sm:p-6 md:p-8 pb-6 sm:pb-6 md:pb-8 space-y-4 sm:space-y-6">
            {/* Quiz Header Bar — sticks under the site header so the timer and submit stay reachable */}
            <div className="sticky top-[56px] sm:top-[64px] z-20 -mx-4 sm:-mx-6 md:-mx-8 px-4 sm:px-6 md:px-8 pt-3 sm:pt-0 pb-3 flex flex-wrap justify-between items-center border-b border-slate-100 gap-2 sm:gap-4 bg-white/95 backdrop-blur">
              <div className="min-w-0 flex-1">
                <span className="text-[10px] sm:text-[11px] font-bold text-blue-600 uppercase tracking-wider block truncate">
                  {selectedSubject?.name} • {selectedChapter?.name}
                </span>
                <h3 className="text-sm sm:text-lg font-black text-slate-900 leading-tight">{activeQuiz?.title}</h3>
              </div>

              <div className="flex items-center space-x-2 sm:space-x-3 shrink-0">
                {/* Timer Pill */}
                <div className={`px-3 sm:px-4 py-2 rounded-full font-mono font-bold text-sm flex items-center space-x-1.5 ${
                  timeLeft < 120 ? 'bg-red-100 text-red-700 animate-pulse' : 'bg-slate-100 text-slate-700'
                }`}>
                  <span>⏱️</span>
                  <span>{formatTime(timeLeft)}</span>
                </div>

                <button
                  onClick={() => setShowSubmitModal(true)}
                  className="px-3 sm:px-4 py-2.5 min-h-[44px] bg-emerald-600 text-white text-xs font-bold rounded-xl hover:bg-emerald-700 shadow-md transition"
                >
                  {t('submitQuiz')}
                </button>
              </div>
            </div>

            {/* Question Progress Grid */}
            <div className="scroll-x flex flex-nowrap sm:flex-wrap gap-1.5 pb-1">
              {quizQuestions.map((_, idx) => (
                <button
                  key={idx}
                  aria-label={`Question ${idx + 1}`}
                  onClick={() => setCurrentQuestionIndex(idx)}
                  className={`shrink-0 w-11 h-11 sm:w-8 sm:h-8 rounded-lg text-xs font-bold transition flex items-center justify-center ${
                    currentQuestionIndex === idx
                      ? 'bg-blue-600 text-white ring-2 ring-blue-300'
                      : userAnswers[idx]
                      ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                      : markedForReview[idx]
                      ? 'bg-amber-100 text-amber-800 border border-amber-300'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {idx + 1}
                </button>
              ))}
            </div>

            {/* Current Question */}
            {(() => {
              const currentQ = quizQuestions[currentQuestionIndex];
              return (
                <div className="space-y-6 pt-2">
                  <div className="flex justify-between items-start">
                    <span className="text-xs font-bold text-slate-400">
                      {t('question')} {currentQuestionIndex + 1} {t('of')} {quizQuestions.length}
                    </span>
                    <button
                      type="button"
                      onClick={toggleMarkForReview}
                      className={`text-xs font-bold px-3 py-2.5 min-h-[44px] rounded-lg border transition ${
                        markedForReview[currentQuestionIndex]
                          ? 'bg-amber-50 text-amber-700 border-amber-300'
                          : 'border-slate-200 text-slate-500 hover:bg-slate-50'
                      }`}
                    >
                      🚩 {markedForReview[currentQuestionIndex] ? t('marked') : t('markForReview')}
                    </button>
                  </div>

                  <div className="text-base sm:text-lg font-bold text-slate-900 leading-relaxed">
                    {getCurrentQuestionText(currentQ)}
                  </div>

                  {/* Options */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {['A', 'B', 'C', 'D'].map((optKey) => {
                      const isSelected = userAnswers[currentQuestionIndex] === optKey;
                      const text = getOptionText(currentQ, optKey);
                      return (
                        <button
                          key={optKey}
                          onClick={() => handleSelectOption(optKey)}
                          className={`p-4 min-h-[56px] rounded-2xl text-left text-sm font-semibold border-2 transition flex items-center space-x-3 ${
                            isSelected
                              ? 'border-blue-600 bg-blue-50 text-blue-900 shadow-sm'
                              : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
                          }`}
                        >
                          <div className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs ${
                            isSelected ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600'
                          }`}>
                            {optKey}
                          </div>
                          <span className="flex-1">{text}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Navigation Buttons */}
                  <div className="flex justify-between items-center gap-3 pt-5 border-t border-slate-100">
                    <button
                      onClick={() => setCurrentQuestionIndex((prev) => Math.max(0, prev - 1))}
                      disabled={currentQuestionIndex === 0}
                      className="flex-1 sm:flex-none px-4 py-3 min-h-[44px] rounded-xl text-xs font-bold bg-slate-100 text-slate-600 disabled:opacity-30 hover:bg-slate-200 transition"
                    >
                      ← {t('previous')}
                    </button>

                    {currentQuestionIndex < quizQuestions.length - 1 ? (
                      <button
                        onClick={() => setCurrentQuestionIndex((prev) => prev + 1)}
                        className="flex-1 sm:flex-none px-5 py-3 min-h-[44px] rounded-xl text-xs font-bold bg-blue-600 text-white hover:bg-blue-700 shadow-md transition"
                      >
                        {t('next')} →
                      </button>
                    ) : (
                      <button
                        onClick={() => setShowSubmitModal(true)}
                        className="flex-1 sm:flex-none px-5 py-3 min-h-[44px] rounded-xl text-xs font-bold bg-emerald-600 text-white hover:bg-emerald-700 shadow-md transition"
                      >
                        {t('submitQuiz')}
                      </button>
                    )}
                  </div>
                </div>
              );
            })()}
          </div>
        )}

        {/* ------------------------------------------------------------- */}
        {/* VIEW 2: QUIZ RESULT SCORECARD */}
        {/* ------------------------------------------------------------- */}
        {quizResult && (
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-6 sm:p-8 max-w-3xl mx-auto space-y-6 text-center">
            <div className="text-5xl mb-2">
              {quizResult.percentage >= 50 ? '🏆' : '📚'}
            </div>
            <h3 className="text-2xl font-black text-slate-900">
              {t('quizCompleted')}
            </h3>
            <p className="text-xs text-slate-400">
              {activeQuiz?.title} • {selectedSubject?.name}
            </p>

            {/* Score summary — big percentage, progress bar, correct / incorrect breakdown */}
            <div className={`rounded-2xl border-2 p-5 space-y-4 ${quizResult.percentage >= 50 ? 'bg-emerald-50/60 border-emerald-100' : 'bg-amber-50/60 border-amber-100'}`}>
              <div>
                <div className={`text-5xl font-black tracking-tight ${quizResult.percentage >= 50 ? 'text-emerald-600' : 'text-amber-600'}`}>
                  {quizResult.percentage}%
                </div>
                <div className="text-[11px] font-bold text-slate-500 uppercase mt-1">{t('percentage')}</div>
              </div>

              <div className="h-2.5 w-full bg-white rounded-full border border-slate-200 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-700 ${quizResult.percentage >= 50 ? 'bg-emerald-500' : 'bg-amber-500'}`}
                  style={{ width: `${Math.max(0, Math.min(100, Number(quizResult.percentage) || 0))}%` }}
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="bg-white rounded-xl border border-slate-100 py-3">
                  <div className="text-xl font-black text-blue-600">
                    {quizResult.score} / {quizResult.totalMarks || quizResult.totalQuestions}
                  </div>
                  <div className="text-[10px] font-bold text-slate-500 uppercase mt-1">{t('yourScore')}</div>
                </div>
                <div className="bg-white rounded-xl border border-slate-100 py-3">
                  <div className="text-xl font-black text-emerald-600">
                    {(quizResult.results || quizResult.answers || []).filter((r) => r.isCorrect).length}
                  </div>
                  <div className="text-[10px] font-bold text-slate-500 uppercase mt-1">✅ {t('correct')}</div>
                </div>
                <div className="bg-white rounded-xl border border-slate-100 py-3">
                  <div className="text-xl font-black text-red-500">
                    {(quizResult.results || quizResult.answers || []).filter((r) => !r.isCorrect).length}
                  </div>
                  <div className="text-[10px] font-bold text-slate-500 uppercase mt-1">❌ {t('incorrect')}</div>
                </div>
              </div>

              <div className="inline-flex flex-col items-center gap-1">
                <span className={`px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wide ${quizResult.percentage >= 50 ? 'bg-emerald-600 text-white' : 'bg-amber-500 text-white'}`}>
                  {quizResult.percentage >= 50 ? t('passed') : t('needsPractice')}
                </span>
                <span className="text-[10px] font-bold text-slate-500 uppercase">{t('status')}</span>
              </div>
            </div>

            {/* Answer Review — full question, every option marked, explanation */}
            {(quizResult.results || quizResult.answers) && (
              <AnswerReview
                results={quizResult.results || quizResult.answers}
                questions={quizQuestions}
                getQuestionText={getCurrentQuestionText}
                getOptionText={getOptionText}
                language={language}
                t={t}
              />
            )}

            <button
              onClick={() => {
                setQuizResult(null);
                setActiveQuiz(null);
                setActiveTab('quizzes');
              }}
              className="w-full py-3.5 min-h-[48px] bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md transition cursor-pointer"
            >
              {t('backToDashboard')}
            </button>
          </div>
        )}

        {/* ------------------------------------------------------------- */}
        {/* VIEW 3: CURRICULUM BROWSER & QUIZ LIST (DEFAULT) */}
        {/* ------------------------------------------------------------- */}
        {!isQuizRunning && !quizResult && activeTab === 'quizzes' && (
          <div className="space-y-6">
            {/* Subject Selector Pills */}
            <div className="flex flex-wrap gap-2">
              {subjectsList.map((subj) => (
                <button
                  key={subj.id}
                  onClick={() => setSelectedSubject(subj)}
                  className={`px-4 py-2.5 min-h-[44px] rounded-xl text-xs font-bold transition shadow-2xs ${
                    selectedSubject?.id === subj.id
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                  }`}
                >
                  {subj.name}
                </button>
              ))}
            </div>

            {/* Main Curriculum Two-Column View */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Left Column: Chapters */}
              <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 p-4 sm:p-6 shadow-xs space-y-4">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                  <h3 className="font-bold text-slate-900 text-sm">{t('chapters')}</h3>
                  <span className="text-[11px] text-slate-400 font-semibold">{chaptersList.length} {t('chaptersTotal')}</span>
                </div>

                <div className="space-y-1.5 max-h-72 overflow-y-auto md:max-h-none md:overflow-visible pr-1 md:pr-0">
                  {chaptersList.length === 0 ? (
                    <div className="text-xs text-slate-400 py-6 text-center">{t('noChapters')}</div>
                  ) : (
                    chaptersList.map((ch) => (
                      <button
                        key={ch.id}
                        onClick={() => setSelectedChapter(ch)}
                        className={`w-full text-left px-3.5 py-3 md:py-2.5 min-h-[44px] md:min-h-0 rounded-xl text-xs font-semibold transition flex justify-between items-center gap-2 ${
                          selectedChapter?.id === ch.id
                            ? 'bg-blue-50 text-blue-700 border border-blue-200 font-bold'
                            : 'text-slate-600 hover:bg-slate-50 border border-transparent'
                        }`}
                      >
                        <span className="truncate flex-1">{ch.name}</span>
                        <span>→</span>
                      </button>
                    ))
                  )}
                </div>
              </div>

              {/* Right Column: Quizzes in Selected Chapter */}
              <div className="md:col-span-2 bg-white rounded-2xl sm:rounded-3xl border border-slate-200 p-4 sm:p-6 shadow-xs space-y-4">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm">
                      {selectedChapter?.name || t('quizzesAvailable')}
                    </h3>
                    <p className="text-xs text-slate-400">{selectedSubject?.name} • Class-scoped assessments</p>
                  </div>
                  <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full border border-blue-100">
                    {quizzesList.length} {t('quizzes')}
                  </span>
                </div>

                <div className="space-y-3">
                  {quizzesList.length === 0 ? (
                    <div className="py-12 text-center text-xs text-slate-400">
                      {t('noQuizzes')}
                    </div>
                  ) : (
                    quizzesList.map((quiz) => (
                      <div
                        key={quiz.id}
                        className="p-4 sm:p-5 rounded-2xl border border-slate-200 hover:border-blue-300 transition bg-slate-50/50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4"
                      >
                        <div className="space-y-1">
                          <h4 className="font-bold text-slate-900 text-sm">{quiz.title}</h4>
                          <p className="text-xs text-slate-500">
                            {quiz.description || 'Comprehensive curriculum assessment'}
                          </p>
                          <div className="flex items-center space-x-3 text-[11px] text-slate-400 pt-1">
                            <span>⏱️ {quiz.durationMinutes} {t('minutes')}</span>
                            <span>•</span>
                            <span>🎯 {quiz.totalMarks} {t('marks')}</span>
                          </div>
                        </div>

                        <button
                          onClick={() => handleStartQuiz(quiz)}
                          className="w-full sm:w-auto px-5 py-3 min-h-[44px] bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md transition cursor-pointer whitespace-nowrap"
                        >
                          {t('startQuiz')} →
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ------------------------------------------------------------- */}
        {/* VIEW 4: STUDENT ATTEMPT HISTORY */}
        {/* ------------------------------------------------------------- */}
        {!isQuizRunning && !quizResult && activeTab === 'history' && (
          <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs">
            <div className="p-6 border-b border-slate-100">
              <h3 className="font-bold text-slate-900 text-sm">{t('attemptHistory')}</h3>
              <p className="text-xs text-slate-400">{t('recordedScores')}</p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-400 uppercase tracking-wider font-bold border-b border-slate-100">
                  <tr>
                    <th className="px-6 py-3">{t('quizTitleCol')}</th>
                    <th className="px-6 py-3">{t('subjectCol')}</th>
                    <th className="px-6 py-3">{t('scoreCol')}</th>
                    <th className="px-6 py-3">{t('percentage')}</th>
                    <th className="px-6 py-3">{t('resultCol')}</th>
                    <th className="px-6 py-3">{t('dateCol')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {historyRecords.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-6 py-8 text-center text-slate-400">
                        {t('noAttemptsYet')}
                      </td>
                    </tr>
                  ) : (
                    historyRecords.map((att) => (
                      <tr key={att.id} className="hover:bg-slate-50/60">
                        <td className="px-6 py-4 font-bold text-slate-900">{att.quizTitle}</td>
                        <td className="px-6 py-4 text-slate-600">{att.subjectName}</td>
                        <td className="px-6 py-4 font-bold text-slate-800">{att.score} / {att.totalMarks || att.totalQuestions}</td>
                        <td className="px-6 py-4 font-semibold text-slate-700">{att.percentage}%</td>
                        <td className="px-6 py-4">
                          <span
                            className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                              att.percentage >= 50
                                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                : 'bg-red-50 text-red-700 border border-red-200'
                            }`}
                          >
                            {att.percentage >= 50 ? t('passed') : t('needsPractice')}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-slate-400 text-[11px]">
                          {new Date(att.attemptedAt).toLocaleDateString()}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ------------------------------------------------------------- */}
        {/* VIEW 4b: STUDENT PROGRESS — KPIs, subject chart, sortable table */}
        {/* ------------------------------------------------------------- */}
        {!isQuizRunning && !quizResult && activeTab === 'progress' && (() => {
          // --- subject filter ----------------------------------------------------
          const subjectOptions = [...new Set(progressRecords.map((r) => r.subjectName || '—'))]
            .sort((a, b) => a.localeCompare(b));
          const activeSubject = subjectOptions.includes(progressSubject) ? progressSubject : 'all';
          const visibleRecords = activeSubject === 'all'
            ? progressRecords
            : progressRecords.filter((r) => (r.subjectName || '—') === activeSubject);
          const visibleHistory = activeSubject === 'all'
            ? historyRecords
            : historyRecords.filter((h) => (h.subjectName || '—') === activeSubject);

          // --- derived analytics -------------------------------------------------
          const attemptedRows = visibleRecords.filter((r) => r.latestPercentage != null);
          const overallAvg = attemptedRows.length
            ? Math.round(attemptedRows.reduce((sum, r) => sum + Number(r.latestPercentage || 0), 0) / attemptedRows.length)
            : null;

          // Roll chapter rows up to subjects
          const subjectMap = {};
          visibleRecords.forEach((r) => {
            const key = r.subjectName || '—';
            if (!subjectMap[key]) subjectMap[key] = { subject: key, chapters: 0, attemptedChapters: 0, bestSum: 0, bestN: 0, latestSum: 0, latestN: 0 };
            const s = subjectMap[key];
            s.chapters += 1;
            if (Number(r.quizzesAttempted) > 0) {
              s.attemptedChapters += 1;
              if (r.bestPercentage != null) { s.bestSum += Number(r.bestPercentage); s.bestN += 1; }
              if (r.latestPercentage != null) { s.latestSum += Number(r.latestPercentage); s.latestN += 1; }
            }
          });

          // Attempt history per subject, oldest → newest, to detect the trend
          const historyBySubject = {};
          [...visibleHistory]
            .sort((a, b) => new Date(a.attemptedAt) - new Date(b.attemptedAt))
            .forEach((h) => {
              const key = h.subjectName || '—';
              if (!historyBySubject[key]) historyBySubject[key] = [];
              historyBySubject[key].push(Number(h.percentage) || 0);
            });

          const subjects = Object.values(subjectMap).map((s) => {
            const series = historyBySubject[s.subject] || [];
            let trend = 'none';
            if (series.length >= 2) {
              const diff = series[series.length - 1] - series[series.length - 2];
              trend = diff > 3 ? 'up' : diff < -3 ? 'down' : 'flat';
            }
            return {
              ...s,
              avgBest: s.bestN ? Math.round(s.bestSum / s.bestN) : null,
              avgLatest: s.latestN ? Math.round(s.latestSum / s.latestN) : null,
              attempts: series.length,
              trend,
            };
          });

          const withData = subjects.filter((s) => s.avgLatest != null);
          const strongest = withData.length ? withData.reduce((a, b) => (b.avgLatest > a.avgLatest ? b : a)) : null;
          const weakest = withData.length > 1 ? withData.reduce((a, b) => (b.avgLatest < a.avgLatest ? b : a)) : null;

          // --- sort control -------------------------------------------------------
          const sortedRows = [...visibleRecords].sort((a, b) => {
            if (progressSort === 'marksHigh') return (b.latestPercentage ?? -1) - (a.latestPercentage ?? -1);
            if (progressSort === 'marksLow') return (a.latestPercentage ?? 101) - (b.latestPercentage ?? 101);
            if (progressSort === 'attempted') return (Number(b.quizzesAttempted) || 0) - (Number(a.quizzesAttempted) || 0);
            return (
              String(a.subjectName || '').localeCompare(String(b.subjectName || '')) ||
              String(a.chapterName || '').localeCompare(String(b.chapterName || ''))
            );
          });

          const barColor = (v) => (v == null ? 'bg-slate-300' : v >= 75 ? 'bg-emerald-500' : v >= 50 ? 'bg-amber-500' : 'bg-red-500');

          // Chronological attempt history used by the trend chart
          const trendHistory = [...visibleHistory].sort((a, b) => new Date(a.attemptedAt) - new Date(b.attemptedAt));
          const trendValues = trendHistory.map((h) => Number(h.percentage) || 0);
          const trendDelta = trendValues.length >= 2
            ? Math.round(trendValues[trendValues.length - 1] - trendValues[0])
            : null;
          const trendTone = trendDelta == null ? 'slate' : trendDelta >= 0 ? 'emerald' : 'red';
          const numColor = (v) => (v == null ? 'text-slate-400' : v >= 75 ? 'text-emerald-600' : v >= 50 ? 'text-amber-600' : 'text-red-500');
          const trendBadge = (trend) => {
            if (trend === 'up') return <span className="text-[10px] font-black text-emerald-600">↗ {t('trendUp')}</span>;
            if (trend === 'down') return <span className="text-[10px] font-black text-red-500">↘ {t('trendDown')}</span>;
            if (trend === 'flat') return <span className="text-[10px] font-black text-slate-400">→ {t('trendFlat')}</span>;
            return null;
          };

          return (
            <div className="space-y-6">
              {/* Header + sort control */}
              <div className="bg-white rounded-3xl border border-slate-200 shadow-xs p-6 flex flex-wrap justify-between items-center gap-4">
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">{t('chapterProgress')}</h3>
                  <p className="text-xs text-slate-400">{t('recordedScores')}</p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <label className="flex items-center gap-2 text-xs font-bold text-slate-500">
                    {t('filterSubject')}
                    <select
                      value={activeSubject}
                      onChange={(e) => setProgressSubject(e.target.value)}
                      className="px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 cursor-pointer focus:border-blue-400 outline-none"
                    >
                      <option value="all">{t('allSubjects')}</option>
                      {subjectOptions.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </label>
                  <label className="flex items-center gap-2 text-xs font-bold text-slate-500">
                    {t('sortBy')}
                    <select
                      value={progressSort}
                      onChange={(e) => setProgressSort(e.target.value)}
                      className="px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 cursor-pointer focus:border-blue-400 outline-none"
                    >
                      <option value="subject">{t('sortSubject')}</option>
                      <option value="marksHigh">{t('sortMarksHigh')}</option>
                      <option value="marksLow">{t('sortMarksLow')}</option>
                      <option value="attempted">{t('sortAttempted')}</option>
                    </select>
                  </label>
                </div>
              </div>

              {/* KPI cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs">
                  <div className={`text-2xl font-black ${numColor(overallAvg)}`}>{overallAvg == null ? '—' : `${overallAvg}%`}</div>
                  <div className="text-[10px] font-bold text-slate-500 uppercase mt-1">{t('overallAverage')}</div>
                </div>
                <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs">
                  <div className="text-2xl font-black text-emerald-600 truncate">{strongest ? strongest.subject : '—'}</div>
                  <div className="text-[10px] font-bold text-slate-500 uppercase mt-1">{t('strongestSubject')}</div>
                </div>
                <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs">
                  <div className="text-2xl font-black text-red-500 truncate">{weakest ? weakest.subject : '—'}</div>
                  <div className="text-[10px] font-bold text-slate-500 uppercase mt-1">{t('needsAttention')}</div>
                </div>
                <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs">
                  <div className="text-2xl font-black text-blue-600">{visibleHistory.length}</div>
                  <div className="text-[10px] font-bold text-slate-500 uppercase mt-1">{t('attemptCount')}</div>
                </div>
              </div>

              {/* Score trend — smooth area chart of every attempt, oldest to newest */}
              <div className="bg-white rounded-3xl border border-slate-200 shadow-xs p-6">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">{t('scoreTrend')}</h4>
                    <p className="text-xs text-slate-400">{t('scoreTrendDesc')}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                    <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-600">
                      {t('attemptCount')}: {trendValues.length}
                    </span>
                    {trendDelta != null && (
                      <span
                        className={`px-2.5 py-1 rounded-full border ${
                          trendDelta >= 0
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : 'bg-red-50 text-red-700 border-red-200'
                        }`}
                      >
                        {trendDelta >= 0 ? '▲' : '▼'} {Math.abs(trendDelta)}%
                      </span>
                    )}
                  </div>
                </div>
                <div className="pt-5">
                  <TrendAreaChart
                    values={trendValues}
                    tone={trendTone}
                    height={180}
                    startLabel={trendHistory.length ? new Date(trendHistory[0].attemptedAt).toLocaleDateString() : ''}
                    endLabel={trendHistory.length ? new Date(trendHistory[trendHistory.length - 1].attemptedAt).toLocaleDateString() : ''}
                    emptyLabel={t('noAttemptsYet')}
                  />
                </div>
              </div>

              {/* Subject overview — horizontal bar chart with trend arrows */}
              <div className="bg-white rounded-3xl border border-slate-200 shadow-xs p-6 space-y-5">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                  <h4 className="font-bold text-slate-900 text-sm">{t('subjectOverview')}</h4>
                  <span className="text-[11px] text-slate-400 font-semibold">{t('latestScore')}</span>
                </div>
                {subjects.length === 0 ? (
                  <div className="text-xs text-slate-400 py-6 text-center">{t('noAttemptsYet')}</div>
                ) : (
                  subjects.map((s) => (
                    <div key={s.subject} className="space-y-1.5">
                      <div className="flex flex-wrap justify-between items-center gap-2 text-xs">
                        <span className="font-black text-slate-800">{s.subject}</span>
                        <span className="flex items-center gap-2 font-bold text-slate-500">
                          <Sparkline
                            values={historyBySubject[s.subject] || []}
                            tone={s.trend === 'down' ? 'red' : s.trend === 'up' ? 'emerald' : 'slate'}
                          />
                          {trendBadge(s.trend)}
                          <span className={`font-black ${numColor(s.avgLatest)}`}>
                            {s.avgLatest == null ? t('noDataYet') : `${s.avgLatest}%`}
                          </span>
                        </span>
                      </div>
                      <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-700 ${barColor(s.avgLatest)}`}
                          style={{ width: `${Math.max(0, Math.min(100, s.avgLatest || 0))}%` }}
                        />
                      </div>
                      <div className="flex flex-wrap gap-3 text-[10px] text-slate-400 font-semibold">
                        <span>{t('bestScore')}: {s.avgBest == null ? '—' : `${s.avgBest}%`}</span>
                        <span>{t('chapters')}: {s.attemptedChapters}/{s.chapters}</span>
                        <span>{t('attemptCount')}: {s.attempts}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Chapter table — sorted by the control above, bars in the latest-score column */}
              <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 text-slate-400 uppercase tracking-wider font-bold border-b border-slate-100">
                      <tr>
                        <th className="px-6 py-3">{t('subjectCol')}</th>
                        <th className="px-6 py-3">{t('chapters')}</th>
                        <th className="px-6 py-3">{t('quizzes')}</th>
                        <th className="px-6 py-3">{t('quizzesAttempted')}</th>
                        <th className="px-6 py-3">{t('bestScore')}</th>
                        <th className="px-6 py-3">{t('latestScore')}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {sortedRows.length === 0 ? (
                        <tr>
                          <td colSpan={6} className="px-6 py-8 text-center text-slate-400">
                            {t('noAttemptsYet')}
                          </td>
                        </tr>
                      ) : (
                        sortedRows.map((row) => (
                          <tr key={row.chapterId} className="hover:bg-slate-50/60">
                            <td className="px-6 py-4 text-slate-700">{row.subjectName}</td>
                            <td className="px-6 py-4 font-bold text-slate-900">{row.chapterName}</td>
                            <td className="px-6 py-4">{row.quizzesAvailable}</td>
                            <td className="px-6 py-4">{row.quizzesAttempted}</td>
                            <td className="px-6 py-4 font-semibold">{row.bestPercentage == null ? '—' : `${row.bestPercentage}%`}</td>
                            <td className="px-6 py-4">
                              {row.latestPercentage == null ? (
                                <span className="text-slate-400">—</span>
                              ) : (
                                <div className="flex items-center gap-2">
                                  <span className={`font-black w-9 ${numColor(row.latestPercentage)}`}>{row.latestPercentage}%</span>
                                  <span className="h-1.5 w-20 bg-slate-100 rounded-full overflow-hidden inline-block">
                                    <span
                                      className={`block h-full ${barColor(row.latestPercentage)}`}
                                      style={{ width: `${Math.max(0, Math.min(100, Number(row.latestPercentage)))}%` }}
                                    />
                                  </span>
                                </div>
                              )}
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          );
        })()}

        {/* ------------------------------------------------------------- */}
        {/* VIEW 6: CLASS ANNOUNCEMENTS */}
        {/* ------------------------------------------------------------- */}
        {!isQuizRunning && !quizResult && activeTab === 'announcements' && (
          <div className="space-y-4">
            <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs">
              <h3 className="font-bold text-slate-900 text-sm">{t('announcements')}</h3>
              <p className="text-xs text-slate-400">
                Messages from the teachers of {user?.className || 'your class'}
              </p>
            </div>

            {announcements.length === 0 ? (
              <div className="bg-white rounded-3xl border border-slate-200 p-8 text-center text-xs text-slate-400 shadow-xs">
                {t('noAnnouncements')}
              </div>
            ) : (
              announcements.map((a) => (
                <div key={a.id} className="bg-white rounded-3xl border border-slate-200 p-5 shadow-xs space-y-2">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h4 className="font-bold text-slate-900 text-sm">{a.title}</h4>
                    <span className="text-[11px] text-slate-400">{new Date(a.createdAt).toLocaleString()}</span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed whitespace-pre-wrap">{a.body}</p>
                  <div className="text-[11px] font-bold text-blue-700">
                    {a.teacherName}
                    <span className="text-slate-400 font-normal">
                      {' '}• {a.className}
                      {a.subjectName ? ` • ${a.subjectName}` : ''}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* VIEW 5: DOUBTS & INQUIRIES */}
        {/* ------------------------------------------------------------- */}
        {!isQuizRunning && !quizResult && activeTab === 'doubts' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Ask Doubt Form */}
            <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-4">
              <div>
                <h3 className="font-bold text-slate-900 text-sm">{t('askTeacher')}</h3>
                <p className="text-xs text-slate-400">{t('askTeacherDesc')}</p>
              </div>

              {doubtToast && (
                <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-xl">
                  {doubtToast}
                </div>
              )}

              <form onSubmit={handleSubmitDoubt} className="space-y-3 text-xs">
                <div>
                  <label className="font-bold text-slate-600 block mb-1">{t('selectSubject')}</label>
                  <select
                    value={doubtSubjectId}
                    onChange={(e) => setDoubtSubjectId(e.target.value)}
                    className="w-full p-2.5 border border-slate-200 rounded-xl bg-white"
                  >
                    {subjectsList.map((s) => (
                      <option key={s.id} value={s.id}>{s.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="font-bold text-slate-600 block mb-1">{t('doubtTitle')}</label>
                  <input
                    type="text"
                    required
                    value={doubtTitle}
                    onChange={(e) => setDoubtTitle(e.target.value)}
                    placeholder={t('doubtTitlePlaceholder')}
                    className="w-full p-2.5 border border-slate-200 rounded-xl"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-600 block mb-1">{t('doubtDesc')}</label>
                  <textarea
                    rows={4}
                    required
                    value={doubtDescription}
                    onChange={(e) => setDoubtDescription(e.target.value)}
                    placeholder={t('doubtDescPlaceholder')}
                    className="w-full p-2.5 border border-slate-200 rounded-xl"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmittingDoubt}
                  className="w-full py-2.5 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 shadow-md transition cursor-pointer disabled:opacity-50"
                >
                  {isSubmittingDoubt ? t('submittingDoubt') : t('submitDoubt')}
                </button>
              </form>
            </div>

            {/* Shared Doubt Feed with class/subject filters */}
            <div className="md:col-span-2 space-y-4">
              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-3">
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">{t('doubtBoard')}</h3>
                  <p className="text-xs text-slate-400">{t('doubtBoardDesc')}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <select
                    value={doubtScope}
                    onChange={(e) => setDoubtScope(e.target.value)}
                    className="p-2 text-xs border border-slate-200 rounded-xl bg-white"
                  >
                    <option value="all">{t('allDoubts')}</option>
                    <option value="mine">{t('myDoubts')}</option>
                  </select>
                  <select
                    value={doubtFilterClassId}
                    onChange={(e) => { setDoubtFilterClassId(e.target.value); setDoubtFilterSubjectId('all'); }}
                    className="p-2 text-xs border border-slate-200 rounded-xl bg-white"
                  >
                    <option value="all">{t('allClasses')}</option>
                    {feedClasses.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                  <select
                    value={doubtFilterSubjectId}
                    onChange={(e) => setDoubtFilterSubjectId(e.target.value)}
                    className="p-2 text-xs border border-slate-200 rounded-xl bg-white"
                  >
                    <option value="all">{t('allSubjects')}</option>
                    {subjectOptionList.map((s) => (
                      <option key={s.key} value={s.id}>{s.label}</option>
                    ))}
                  </select>
                </div>
              </div>

              {doubtsList.length === 0 ? (
                <div className="bg-white p-12 rounded-3xl border border-slate-200 text-center text-slate-400 text-xs shadow-xs">
                  {t('noDoubtsFound')}
                </div>
              ) : (
                doubtsList.map((d) => (
                  <div key={d.id} className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-3">
                    <div className="flex justify-between items-start gap-3">
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="font-black text-slate-900 text-sm">{d.title}</span>
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              d.status === 'resolved'
                                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                : d.status === 'answered'
                                ? 'bg-blue-50 text-blue-700 border border-blue-200'
                                : 'bg-amber-50 text-amber-700 border border-amber-200'
                            }`}
                          >
                            {d.status === 'resolved' ? t('resolved') : d.status === 'answered' ? t('answered') : t('open')}
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-400 mt-0.5">
                          <span className="font-bold text-slate-600">{d.studentName}</span> • {d.className} • {d.subjectName || t('allSubjects')} • {new Date(d.createdAt).toLocaleDateString()}
                        </div>
                        {d.assignedTeacherName && (
                          <div className="text-[10px] font-bold text-emerald-700 mt-1">
                            👩‍🏫 {t('assignedTo')}: {d.assignedTeacherName}
                          </div>
                        )}
                      </div>
                      {d.studentId === user?.studentId && d.status !== 'resolved' && (
                        <button
                          type="button"
                          onClick={() => handleResolveOwnDoubt(d.id)}
                          className="px-3 py-1 text-[11px] font-bold rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                        >
                          {t('markResolved')}
                        </button>
                      )}
                    </div>

                    <div className="p-3.5 bg-slate-50 rounded-2xl text-xs text-slate-700 border border-slate-100">
                      {d.description}
                    </div>

                    {/* Answers from teachers & students */}
                    {d.responses && d.responses.length > 0 ? (
                      <div className="space-y-2 pl-4 border-l-2 border-emerald-200">
                        {d.responses.map((resp) => (
                          <div key={resp.id} className="p-3 bg-emerald-50/60 rounded-xl text-xs border border-emerald-100">
                            <div className="flex justify-between text-[10px] text-emerald-900 font-bold mb-1">
                              <span>
                                {resp.responderRole === 'teacher' ? '👩‍🏫' : resp.responderRole === 'admin' ? '🛡️' : '🧑‍🎓'} {resp.responderName} ({resp.responderRole})
                              </span>
                              <span className="text-slate-400">{new Date(resp.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                            </div>
                            <div className="text-slate-800">{resp.responseText}</div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-[11px] text-slate-400 italic">
                        ⏳ {t('noAnswersYet')}
                      </div>
                    )}

                    {/* Anyone can answer any doubt */}
                    <div className="flex gap-2 pt-1">
                      <input
                        type="text"
                        value={answerDrafts[d.id] || ''}
                        onChange={(e) => setAnswerDrafts({ ...answerDrafts, [d.id]: e.target.value })}
                        placeholder={t('writeAnswer')}
                        className="flex-1 p-2.5 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <button
                        type="button"
                        onClick={() => handleAnswerDoubt(d.id)}
                        className="px-4 py-2 bg-blue-600 text-white font-bold text-xs rounded-xl hover:bg-blue-700 transition"
                      >
                        {t('send')}
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* SUBMIT CONFIRMATION MODAL */}
        {showSubmitModal && (
          <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 overflow-y-auto">
            <div className="bg-white rounded-3xl max-w-sm w-full p-5 sm:p-6 shadow-2xl border border-slate-100 text-center space-y-4">
              <div className="text-4xl">📝</div>
              <h3 className="font-bold text-slate-900 text-base">{t('submitQuiz')}</h3>
              <p className="text-xs text-slate-500">{t('confirmSubmit')}</p>
              <div className="flex flex-col-reverse sm:flex-row gap-2 justify-center pt-2">
                <button
                  type="button"
                  onClick={() => setShowSubmitModal(false)}
                  className="px-4 py-3 min-h-[44px] text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl transition"
                >
                  {t('continueQuiz')}
                </button>
                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={handleFinalSubmission}
                  className="px-5 py-3 min-h-[44px] text-xs font-bold bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 shadow-md transition disabled:opacity-50"
                >
                  {isSubmitting ? t('submitting') : t('yesSubmit')}
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Post-submission answer review                                      */
/* Each question is a clickable card: opening it shows the full        */
/* question, all four options (correct = green, wrong pick = red),     */
/* the unanswered state and the explanation.                           */
/* ------------------------------------------------------------------ */
function AnswerReview({ results, questions, getQuestionText, getOptionText, language, t }) {
  const [collapsed, setCollapsed] = useState({});
  const list = Array.isArray(results) ? results : [];

  const questionFor = (r) => (questions || []).find((q) => q.id === r.questionId) || null;
  const correctCount = list.filter((r) => r.isCorrect).length;
  const wrongCount = list.filter((r) => !r.isCorrect && r.selectedAnswer).length;
  const skippedCount = list.length - correctCount - wrongCount;
  const allOpen = list.length > 0 && list.every((_, idx) => !collapsed[idx]);

  const toggleOne = (idx) => setCollapsed((prev) => ({ ...prev, [idx]: !prev[idx] }));
  const toggleAll = () =>
    setCollapsed(
      allOpen ? Object.fromEntries(list.map((_, idx) => [idx, true])) : {}
    );

  if (list.length === 0) return null;

  return (
    <div className="text-left space-y-3 pt-4 border-t border-slate-100">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider">
            {t('reviewAnswers')}
          </h4>
          <p className="text-[11px] font-bold text-slate-500 mt-1">
            ✅ {correctCount} &nbsp;•&nbsp; ❌ {wrongCount}
            {skippedCount > 0 ? ` • ⏳ ${skippedCount} ${t('notAnswered')}` : ''}
          </p>
          <p className="text-[11px] text-slate-400 mt-1">👉 {t('tapToOpen')}</p>
        </div>
        <button
          type="button"
          onClick={toggleAll}
          className="px-3 py-2.5 min-h-[44px] rounded-lg border border-slate-200 text-[11px] font-bold text-slate-600 hover:bg-slate-50 transition cursor-pointer"
        >
          {allOpen ? t('collapseAll') : t('expandAll')}
        </button>
      </div>

      <div className="space-y-2">
        {list.map((r, idx) => {
          const q = questionFor(r);
          const open = !collapsed[idx];
          const picked = r.selectedAnswer;
          const explanationText =
            language === 'pa' && r.explanationPa ? r.explanationPa : r.explanation;

          return (
            <div
              key={r.questionId ?? idx}
              className={`rounded-2xl border-2 overflow-hidden ${
                r.isCorrect ? 'border-emerald-200' : 'border-red-200'
              }`}
            >
              {/* Collapsed header — clickable */}
              <button
                type="button"
                aria-expanded={open}
                onClick={() => toggleOne(idx)}
                className={`w-full flex items-start gap-3 p-3.5 text-left cursor-pointer transition ${
                  r.isCorrect
                    ? 'bg-emerald-50/70 hover:bg-emerald-50'
                    : 'bg-red-50/70 hover:bg-red-50'
                }`}
              >
                <span
                  className={`shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-sm font-black text-white ${
                    r.isCorrect ? 'bg-emerald-500' : 'bg-red-500'
                  }`}
                >
                  {r.isCorrect ? '✓' : '✗'}
                </span>
                <span className="flex-1 min-w-0 space-y-0.5">
                  <span className="block text-[10px] font-black uppercase tracking-wider text-slate-500">
                    {t('question')} {idx + 1} • {t('yourAnswer')}:{' '}
                    <span className="font-mono">{picked || t('none')}</span> • {t('correctAnswer')}:{' '}
                    <span className="font-mono text-emerald-700">{r.correctAnswer}</span>
                  </span>
                  <span className="block text-xs font-semibold text-slate-700 truncate">
                    {q ? getQuestionText(q) : `${t('question')} ${idx + 1}`}
                  </span>
                </span>
                <span className="shrink-0 text-slate-400 text-sm font-black">{open ? '▾' : '▸'}</span>
              </button>

              {/* Opened body — full question, all options, explanation */}
              {open && (
                <div className="p-4 space-y-3 border-t border-slate-100">
                  <div className="text-sm sm:text-base font-bold text-slate-900 leading-relaxed">
                    <span className="text-slate-400">{idx + 1}.</span>{' '}
                    {q ? getQuestionText(q) : `${t('question')} ${idx + 1}`}
                  </div>

                  <div className="grid gap-2">
                    {['A', 'B', 'C', 'D'].map((optKey) => {
                      const isRight = optKey === r.correctAnswer;
                      const isPicked = optKey === picked;
                      const text = q ? getOptionText(q, optKey) : '';
                      return (
                        <div
                          key={optKey}
                          className={`flex items-center gap-3 p-3 rounded-xl border-2 text-xs sm:text-sm font-semibold ${
                            isRight
                              ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                              : isPicked
                              ? 'border-red-500 bg-red-50 text-red-900'
                              : 'border-slate-200 bg-slate-50 text-slate-500'
                          }`}
                        >
                          <span
                            className={`shrink-0 w-6 h-6 rounded-md flex items-center justify-center font-black text-[11px] ${
                              isRight
                                ? 'bg-emerald-500 text-white'
                                : isPicked
                                ? 'bg-red-500 text-white'
                                : 'bg-slate-200 text-slate-600'
                            }`}
                          >
                            {optKey}
                          </span>
                          <span className="flex-1">{text}</span>
                          {isRight && (
                            <span className="shrink-0 text-[10px] font-black uppercase tracking-wide text-emerald-700">
                              ✓ {t('correctAnswer')}
                            </span>
                          )}
                          {!isRight && isPicked && (
                            <span className="shrink-0 text-[10px] font-black uppercase tracking-wide text-red-600">
                              ✗ {t('yourAnswer')}
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {!picked && (
                    <p className="text-[11px] font-bold text-amber-600">⚠ {t('notAnswered')}</p>
                  )}

                  {explanationText && (
                    <div className="p-3 rounded-xl bg-blue-50 border border-blue-100">
                      <div className="text-[10px] font-black uppercase tracking-wider text-blue-700">
                        💡 {t('explanation')}
                      </div>
                      <p className="text-xs text-slate-700 leading-relaxed mt-1">{explanationText}</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}