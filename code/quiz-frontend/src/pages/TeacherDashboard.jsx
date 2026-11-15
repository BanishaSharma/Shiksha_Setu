import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { TrendAreaChart, Sparkline } from '../components/ScoreTrendChart.jsx';

export default function TeacherDashboard() {
  const { user, apiFetch, t } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('quizzes'); // 'quizzes' | 'builder' | 'excel' | 'results' | 'analytics' | 'doubts'
  const [assignedClasses, setAssignedClasses] = useState([]);
  const [quizzes, setQuizzes] = useState([]);
  const [results, setResults] = useState([]);
  const [doubts, setDoubts] = useState([]);
  const [chapters, setChapters] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);

  // Quiz Builder state
  const [selectedAssignment, setSelectedAssignment] = useState(null); // { classId, subjectId }
  const [builderChapterId, setBuilderChapterId] = useState('');
  const [builderTitle, setBuilderTitle] = useState('');
  const [builderDescription, setBuilderDescription] = useState('');
  const [builderDuration, setBuilderDuration] = useState(15);
  const [builderTotalMarks, setBuilderTotalMarks] = useState(10);
  const emptyQuestion = () => ({
    questionText: '',
    questionTextPa: '',
    optionA: '',
    optionAPa: '',
    optionB: '',
    optionBPa: '',
    optionC: '',
    optionCPa: '',
    optionD: '',
    optionDPa: '',
    correctAnswer: 'A',
    explanation: '',
    explanationPa: ''
  });
  const [builderQuestions, setBuilderQuestions] = useState([emptyQuestion()]);
  const [editingQuizId, setEditingQuizId] = useState(null);
  const [assignedStudents, setAssignedStudents] = useState([]);
  const [classAverages, setClassAverages] = useState([]);
  const [weakChapters, setWeakChapters] = useState([]);

  // Drill-down hierarchy: Class -> Student -> Subject -> Chapter score
  const [selectedClassId, setSelectedClassId] = useState(null);
  const [selectedStudentId, setSelectedStudentId] = useState(null);
  const [selectedSubjectId, setSelectedSubjectId] = useState(null);

  // Trends controls
  const [trendTagFilter, setTrendTagFilter] = useState('all'); // 'all' | 'lacking' | 'medium' | 'strong'
  const [trendSort, setTrendSort] = useState('avg-asc'); // 'avg-asc' | 'avg-desc' | 'attempts-desc' | 'name-asc'

  // Excel upload state
  const [excelFile, setExcelFile] = useState(null);
  const [excelChapterId, setExcelChapterId] = useState('');
  const [excelTitle, setExcelTitle] = useState('');
  const [excelDuration, setExcelDuration] = useState(15);
  const [isUploading, setIsUploading] = useState(false);
  const [excelErrors, setExcelErrors] = useState([]);

    // Doubt Reply state
  const [replyTexts, setReplyTexts] = useState({}); // { [queryId]: string }

  // Announcements state
  const [announcements, setAnnouncements] = useState([]);
  const [annClassId, setAnnClassId] = useState('');
  const [annSubjectId, setAnnSubjectId] = useState(''); // '' = whole class
  const [annTitle, setAnnTitle] = useState('');
  const [annBody, setAnnBody] = useState('');
  const [isPostingAnnouncement, setIsPostingAnnouncement] = useState(false);


  // Doubt feed filters (default: doubts routed to this teacher)
  const [doubtScope, setDoubtScope] = useState('mine'); // 'mine' | 'all'
  const [doubtFilterClassId, setDoubtFilterClassId] = useState('all');
  const [doubtFilterSubjectId, setDoubtFilterSubjectId] = useState('all');
  const [doubtClasses, setDoubtClasses] = useState([]);
  const [doubtFeedSubjects, setDoubtFeedSubjects] = useState([]);

  // Shared doubt feed loader with class/subject/scope filters
  const doubtQueryParams = () => {
    const params = new URLSearchParams();
    if (doubtFilterClassId !== 'all') params.set('classId', doubtFilterClassId);
    if (doubtFilterSubjectId !== 'all') params.set('subjectId', doubtFilterSubjectId);
    params.set('scope', doubtScope);
    return params.toString();
  };

  const loadDoubts = async () => {
    try {
      const dRes = await apiFetch(`/api/queries?${doubtQueryParams()}`);
      const dJson = await dRes.json();
      if (dJson.success) setDoubts(dJson.data);
    } catch (err) {
      console.error('Failed to load doubts feed:', err);
    }
  };

  // Load teacher baseline data
  const loadTeacherData = async () => {
    setIsLoading(true);
    try {
      // 1. Assigned classes & subjects
      const acRes = await apiFetch('/api/teacher/classes');
      const acJson = await acRes.json();
      if (acJson.success && Array.isArray(acJson.data)) {
        setAssignedClasses(acJson.data);
        if (acJson.data.length > 0 && !selectedAssignment) {
          setSelectedAssignment(acJson.data[0]);
        }
        if (acJson.data.length > 0) {
          setAnnClassId((prev) => prev || String(acJson.data[0].classId));
        }
      }

      // 2. Teacher Quizzes
      const qRes = await apiFetch('/api/teacher/quizzes');
      const qJson = await qRes.json();
      if (qJson.success) setQuizzes(qJson.data);

      // Announcements for the classes this teacher handles
      const annRes = await apiFetch('/api/announcements');
      const annJson = await annRes.json();
      if (annJson.success) setAnnouncements(annJson.data);

      // 3. Student Results
      const rRes = await apiFetch('/api/teacher/results');
      const rJson = await rRes.json();
      if (rJson.success) setResults(rJson.data);

      // 4. Doubts (scope/class/subject filters applied)
      await loadDoubts();

      const stRes = await apiFetch('/api/teacher/students');
      const stJson = await stRes.json();
      if (stJson.success) setAssignedStudents(stJson.data);

      const avgRes = await apiFetch('/api/teacher/averages');
      const avgJson = await avgRes.json();
      if (avgJson.success) setClassAverages(avgJson.data);

      const weakRes = await apiFetch('/api/teacher/weak-chapters');
      const weakJson = await weakRes.json();
      if (weakJson.success) setWeakChapters(weakJson.data);
    } catch (err) {
      console.error('Failed to load teacher workspace:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadTeacherData();
  }, []);

  // Class list for the doubt filters
  useEffect(() => {
    async function loadFilterClasses() {
      try {
        const res = await apiFetch('/api/classes');
        const json = await res.json();
        if (json.success && Array.isArray(json.data)) setDoubtClasses(json.data);
      } catch (err) {
        console.error('Failed to load classes for doubt filters:', err);
      }
    }
    loadFilterClasses();
  }, []);

  // Reload the doubt feed whenever a filter (or tab) changes
  useEffect(() => {
    loadDoubts();
  }, [doubtScope, doubtFilterClassId, doubtFilterSubjectId, activeTab]);

  // Subject options for the doubt subject filter (labelled per class when showing all classes)
  useEffect(() => {
    let cancelled = false;
    async function loadFeedSubjects() {
      if (doubtClasses.length === 0) return;
      try {
        if (doubtFilterClassId !== 'all') {
          const cls = doubtClasses.find((c) => c.id === Number(doubtFilterClassId));
          const res = await apiFetch(`/api/classes/${doubtFilterClassId}/subjects`);
          const json = await res.json();
          if (!cancelled && json.success && Array.isArray(json.data)) {
            setDoubtFeedSubjects(json.data.map((s) => ({ id: s.id, label: cls ? `${cls.name} — ${s.name}` : s.name })));
          }
        } else {
          const perClass = await Promise.all(
            doubtClasses.map(async (c) => {
              const res = await apiFetch(`/api/classes/${c.id}/subjects`);
              const json = await res.json();
              return json.success && Array.isArray(json.data)
                ? json.data.map((s) => ({ id: s.id, label: `${c.name} — ${s.name}` }))
                : [];
            })
          );
          if (!cancelled) setDoubtFeedSubjects(perClass.flat());
        }
      } catch (err) {
        console.error('Failed to load doubt filter subjects:', err);
      }
    }
    loadFeedSubjects();
    return () => { cancelled = true; };
  }, [doubtFilterClassId, doubtClasses]);

  // When selected assignment changes, fetch chapters
  useEffect(() => {
    async function loadChapters() {
      if (!selectedAssignment?.subjectId) return;
      try {
        const res = await apiFetch(`/api/subjects/${selectedAssignment.subjectId}/chapters`);
        const json = await res.json();
        if (json.success && json.data.length > 0) {
          setChapters(json.data);
          setBuilderChapterId(json.data[0].id);
          setExcelChapterId(json.data[0].id);
        } else {
          setChapters([]);
        }
      } catch (err) {
        console.error('Failed to load chapters:', err);
      }
    }
    loadChapters();
  }, [selectedAssignment]);

  // Quiz Builder methods
  const handleAddQuestionRow = () => {
    setBuilderQuestions([...builderQuestions, emptyQuestion()]);
  };

  const handleQuestionChange = (index, field, value) => {
    const updated = [...builderQuestions];
    updated[index][field] = value;
    setBuilderQuestions(updated);
  };

  const handleRemoveQuestionRow = (index) => {
    if (builderQuestions.length <= 1) return;
    setBuilderQuestions(builderQuestions.filter((_, i) => i !== index));
  };

  const handleSaveQuiz = async (statusToSet = 'draft') => {
    if (!builderTitle.trim()) {
      alert(t('enterQuizTitle'));
      return;
    }
    if (!builderChapterId) {
      alert(t('selectChapter'));
      return;
    }

    const payload = {
      chapterId: Number(builderChapterId),
      title: builderTitle.trim(),
      description: builderDescription.trim() || undefined,
      durationMinutes: Number(builderDuration),
      totalMarks: Number(builderTotalMarks),
      status: statusToSet,
      questions: builderQuestions.map((q) => ({
        questionText: q.questionText.trim(),
        questionTextPa: q.questionTextPa.trim() || undefined,
        optionA: q.optionA.trim(),
        optionAPa: q.optionAPa.trim() || undefined,
        optionB: q.optionB.trim(),
        optionBPa: q.optionBPa.trim() || undefined,
        optionC: q.optionC.trim(),
        optionCPa: q.optionCPa.trim() || undefined,
        optionD: q.optionD.trim(),
        optionDPa: q.optionDPa.trim() || undefined,
        correctAnswer: q.correctAnswer,
        explanation: q.explanation.trim() || undefined,
        explanationPa: q.explanationPa.trim() || undefined
      }))
    };

    try {
      const url = editingQuizId ? `/api/teacher/quizzes/${editingQuizId}` : '/api/teacher/quizzes';
      const res = await apiFetch(url, {
        method: editingQuizId ? 'PUT' : 'POST',
        body: JSON.stringify(payload)
      });
      const json = await res.json();
      if (json.success) {
        setStatusMessage(statusToSet === 'published' ? t('quizSavedPublished') : t('quizSavedDraft'));
        setActiveTab('quizzes');
        setBuilderTitle('');
        setBuilderDescription('');
        setBuilderQuestions([emptyQuestion()]);
        setEditingQuizId(null);
        loadTeacherData();
      } else {
        alert(json.error || t('failedSubmitQuiz'));
      }
    } catch (err) {
      alert(err.message);
    }
  };

  const handleEditQuiz = async (quiz) => {
    try {
      const res = await apiFetch(`/api/teacher/quizzes/${quiz.id}`);
      const json = await res.json();
      if (!json.success || !json.data) {
        alert(json.error || t('failedLoadQuestions'));
        return;
      }
      const detail = json.data;
      const loadedQuiz = detail.quiz || {};
      const loadedQuestions = Array.isArray(detail.questions) ? detail.questions : [];
      setEditingQuizId(loadedQuiz.id || quiz.id);
      setBuilderTitle(loadedQuiz.title || quiz.title || '');
      setBuilderDescription(loadedQuiz.description || '');
      setBuilderDuration(loadedQuiz.durationMinutes || quiz.durationMinutes || 15);
      setBuilderTotalMarks(loadedQuiz.totalMarks || quiz.totalMarks || 10);
      setBuilderChapterId(loadedQuiz.chapterId || quiz.chapterId);
      const match = assignedClasses.find(
        (a) => a.classId === quiz.classId && a.subjectId === quiz.subjectId
      );
      if (match) setSelectedAssignment(match);
      setBuilderQuestions(
        loadedQuestions.length > 0
          ? loadedQuestions.map((q) => ({
              questionText: q.questionText || '',
              questionTextPa: q.questionTextPa || '',
              optionA: q.optionA || '',
              optionAPa: q.optionAPa || '',
              optionB: q.optionB || '',
              optionBPa: q.optionBPa || '',
              optionC: q.optionC || '',
              optionCPa: q.optionCPa || '',
              optionD: q.optionD || '',
              optionDPa: q.optionDPa || '',
              correctAnswer: q.correctAnswer || 'A',
              explanation: q.explanation || '',
              explanationPa: q.explanationPa || ''
            }))
          : [emptyQuestion()]
      );
      setActiveTab('builder');
    } catch (err) {
      alert(err.message);
    }
  };

  const handleTogglePublish = async (quizId, currentStatus) => {
    const newStatus = currentStatus === 'published' ? 'draft' : 'published';
    try {
      const res = await apiFetch(`/api/teacher/quizzes/${quizId}`, {
        method: 'PATCH',
        body: JSON.stringify({ status: newStatus })
      });
      const json = await res.json();
      if (json.success) {
        setStatusMessage(`Quiz status updated to ${newStatus}`);
        loadTeacherData();
      }
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDeleteQuiz = async (quizId) => {
    if (!window.confirm(t('confirmDeleteQuiz'))) return;
    try {
      const res = await apiFetch(`/api/teacher/quizzes/${quizId}`, {
        method: 'DELETE'
      });
      const json = await res.json();
      if (json.success) {
        setStatusMessage('Quiz deleted successfully');
        loadTeacherData();
      }
    } catch (err) {
      alert(err.message);
    }
  };

  const handlePostAnnouncement = async (e) => {
    e.preventDefault();
    if (!annClassId) {
      alert('No class assigned to your account yet.');
      return;
    }
    if (!annTitle.trim() || !annBody.trim()) {
      alert('Please add a title and the announcement text.');
      return;
    }

    setIsPostingAnnouncement(true);
    try {
      const res = await apiFetch('/api/announcements', {
        method: 'POST',
        body: JSON.stringify({
          classId: Number(annClassId),
          subjectId: annSubjectId ? Number(annSubjectId) : null,
          title: annTitle.trim(),
          body: annBody.trim()
        })
      });
      const json = await res.json();
      if (json.success) {
        setStatusMessage('Announcement posted to the class');
        setAnnTitle('');
        setAnnBody('');
        const annRes = await apiFetch('/api/announcements');
        const annJson = await annRes.json();
        if (annJson.success) setAnnouncements(annJson.data);
      } else {
        alert(json.error || 'Could not post the announcement');
      }
    } catch (err) {
      alert(err.message);
    } finally {
      setIsPostingAnnouncement(false);
    }
  };

  const handleDeleteAnnouncement = async (announcementId) => {
    if (!window.confirm('Delete this announcement?')) return;
    try {
      const res = await apiFetch(`/api/announcements/${announcementId}`, { method: 'DELETE' });
      const json = await res.json();
      if (json.success) {
        setAnnouncements(announcements.filter((a) => a.id !== announcementId));
        setStatusMessage('Announcement deleted');
      } else {
        alert(json.error || 'Could not delete the announcement');
      }
    } catch (err) {
      alert(err.message);
    }
  };

  // Excel upload handler
  const handleExcelUpload = async (e) => {
    e.preventDefault();
    if (!excelFile) {
      alert('Please select an .xlsx Excel file to upload');
      return;
    }

    setExcelErrors([]);
    const formData = new FormData();
    formData.append('file', excelFile);
    if (excelChapterId && excelChapterId !== 'auto') {
      formData.append('chapterId', excelChapterId);
    }
    if (excelTitle.trim()) {
      formData.append('title', excelTitle.trim());
    }
    if (excelDuration) {
      formData.append('durationMinutes', excelDuration);
    }

    setIsUploading(true);
    try {
      const res = await apiFetch('/api/teacher/quizzes/upload-excel', {
        method: 'POST',
        body: formData
      });
      const json = await res.json();
      if (json.success) {
        if (json.data.failedCount > 0 && json.data.errors?.length > 0) {
          setExcelErrors(json.data.errors);
          setStatusMessage(`⚠️ Partially imported ${json.data.importedCount} questions. ${json.data.failedCount} rows had errors.`);
        } else {
          const msg = json.data.quizzesCreated && json.data.quizzesCreated > 1
            ? `🎉 Successfully created ${json.data.quizzesCreated} quizzes with ${json.data.questionCount} questions from Excel!`
            : `🎉 Successfully created quiz with ${json.data.questionCount} questions from Excel!`;
          setStatusMessage(msg);
          setActiveTab('quizzes');
          setExcelFile(null);
          setExcelTitle('');
          setExcelErrors([]);
        }
        loadTeacherData();
      } else {
        if (json.data?.errors?.length > 0) {
          setExcelErrors(json.data.errors);
        }
        alert(json.error || 'Failed to import Excel file. Check error details below.');
      }
    } catch (err) {
      alert(err.message);
    } finally {
      setIsUploading(false);
    }
  };

  // Download template and sample helpers
  const handleDownloadTemplate = async () => {
    try {
      const res = await apiFetch('/api/teacher/quizzes/template-excel');
      if (!res.ok) throw new Error('Failed to download template');
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'shikshasetu_quiz_template.xlsx';
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      // Direct fallback to static public URL
      window.open('/templates/shikshasetu_quiz_template.xlsx', '_blank');
    }
  };

  const handleDownloadSample = async (level) => {
    try {
      const res = await apiFetch(`/api/teacher/quizzes/sample-excel/${level}`);
      if (!res.ok) throw new Error(`Failed to download ${level} sample`);
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      const downloadName = level.startsWith('class') ? `${level}.xlsx` : `class10_real_numbers_${level}.xlsx`;
      a.download = downloadName;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      window.open(`/templates/${level}.xlsx`, '_blank');
    }
  };

  // Doubts responses handler
  const handleSendReply = async (queryId) => {
    const text = replyTexts[queryId]?.trim();
    if (!text) return;

    try {
      const res = await apiFetch(`/api/queries/${queryId}/responses`, {
        method: 'POST',
        body: JSON.stringify({ responseText: text })
      });
      const json = await res.json();
      if (json.success) {
        setReplyTexts({ ...replyTexts, [queryId]: '' });
        setStatusMessage('Response submitted successfully');
        loadTeacherData();
      }
    } catch (err) {
      alert(err.message);
    }
  };

  const handleResolveDoubt = async (queryId, currentStatus) => {
    const newStatus = currentStatus === 'resolved' ? 'open' : 'resolved';
    try {
      const res = await apiFetch(`/api/queries/${queryId}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status: newStatus })
      });
      const json = await res.json();
      if (json.success) {
        loadTeacherData();
      }
    } catch (err) {
      alert(err.message);
    }
  };

  // ---------------------------------------------------------------------------
  // Derived data: Class -> Student -> Subject -> Chapter drill-down + trends
  // ---------------------------------------------------------------------------
  const classesGrouped = assignedClasses.reduce((acc, a) => {
    const found = acc.find((c) => c.classId === a.classId);
    if (found) found.subjects.push(a);
    else acc.push({ classId: a.classId, className: a.className, subjects: [a] });
    return acc;
  }, []);

  const statsOf = (list) => {
    if (!list || list.length === 0) {
      return { attempts: 0, avg: null, best: null, stddev: null, lastAt: null };
    }
    const pcts = list.map((r) => Number(r.percentage) || 0);
    const avg = Math.round(pcts.reduce((a, b) => a + b, 0) / pcts.length);
    const variance = pcts.reduce((s, p) => s + (p - avg) * (p - avg), 0) / pcts.length;
    const lastAt = list.reduce(
      (latest, r) => (!latest || r.attemptedAt > latest ? r.attemptedAt : latest),
      null
    );
    return {
      attempts: list.length,
      avg,
      best: Math.max(...pcts),
      stddev: Math.round(Math.sqrt(variance)),
      lastAt
    };
  };

  const TAGS = {
    lacking: { key: 'lacking', label: 'Lacking', chip: 'bg-red-50 text-red-700 border-red-200', bar: 'bg-red-500' },
    medium: { key: 'medium', label: 'Medium', chip: 'bg-amber-50 text-amber-700 border-amber-200', bar: 'bg-amber-500' },
    strong: { key: 'strong', label: 'Strong', chip: 'bg-emerald-50 text-emerald-700 border-emerald-200', bar: 'bg-emerald-500' }
  };
  const tagFor = (avg) => (avg == null ? null : avg < 50 ? TAGS.lacking : avg < 75 ? TAGS.medium : TAGS.strong);
  const colorFor = (avg) => (avg == null ? 'bg-slate-200' : avg < 50 ? 'bg-red-500' : avg < 75 ? 'bg-amber-500' : 'bg-emerald-500');

  // attempts grouped by student / chapter, scoped to this teacher's classes
  const attemptsByStudent = results.reduce((acc, r) => {
    (acc[r.studentId] ||= []).push(r);
    return acc;
  }, {});

  const summaryFor = (studentId) => statsOf(attemptsByStudent[studentId] || []);

  const selectedClass = classesGrouped.find((c) => c.classId === selectedClassId) || null;
  const studentsInClass = assignedStudents
    .filter((s) => s.classId === selectedClassId)
    .map((s) => ({ ...s, ...summaryFor(s.studentId) }))
    .sort((a, b) => (a.rollNumber || '').localeCompare(b.rollNumber || '') || a.name.localeCompare(b.name));
  const selectedStudent = assignedStudents.find((s) => s.studentId === selectedStudentId) || null;
  const studentAttempts = attemptsByStudent[selectedStudentId] || [];
  const studentOverall = statsOf(studentAttempts);
  const subjectsTaught = selectedClass ? selectedClass.subjects : [];
  const selectedSubject = subjectsTaught.find((s) => s.subjectId === selectedSubjectId) || null;

  const subjectRowsForStudent = subjectsTaught.map((sub) => {
    const list = studentAttempts.filter((r) => r.subjectId === sub.subjectId);
    return { ...sub, ...statsOf(list) };
  });

  const chapterRowsForStudent = selectedSubject
    ? Object.values(
        studentAttempts
          .filter((r) => r.subjectId === selectedSubject.subjectId)
          .reduce((acc, r) => {
            const key = r.chapterId;
            if (!acc[key]) acc[key] = { chapterId: r.chapterId, chapterName: r.chapterName, subjectName: r.subjectName, list: [] };
            acc[key].list.push(r);
            return acc;
          }, {})
      )
        .map((row) => ({ ...row, ...statsOf(row.list) }))
        .sort((a, b) => a.chapterName.localeCompare(b.chapterName))
    : [];

  // Class-level summary used by the first drill-down step
  const classCards = classesGrouped.map((c) => {
    const roster = assignedStudents.filter((s) => s.classId === c.classId);
    const inClass = results.filter((r) => r.classId === c.classId);
    const tagged = roster.map((s) => summaryFor(s.studentId)).filter((s) => s.avg != null);
    return {
      ...c,
      studentCount: roster.length,
      ...statsOf(inClass),
      lacking: tagged.filter((s) => s.avg < 50).length
    };
  });

  // ---------------------------------------------------------------------------
  // Trends: class x chapter performance matrix + tagged student league table
  // ---------------------------------------------------------------------------
  const chapterMatrix = classesGrouped.map((c) => {
    const rows = Object.values(
      results
        .filter((r) => r.classId === c.classId)
        .reduce((acc, r) => {
          const key = r.chapterId;
          if (!acc[key]) {
            acc[key] = {
              chapterId: r.chapterId,
              chapterName: r.chapterName,
              subjectName: r.subjectName,
              subjectId: r.subjectId,
              list: []
            };
          }
          acc[key].list.push(r);
          return acc;
        }, {})
    )
      .map((row) => ({ ...row, ...statsOf(row.list) }))
      .sort((a, b) => (a.avg ?? 0) - (b.avg ?? 0));
    return { classId: c.classId, className: c.className, chapters: rows };
  });

  const trendStudents = assignedStudents
    .map((s) => {
      const st = summaryFor(s.studentId);
      return {
        ...s,
        ...st,
        tag: tagFor(st.avg),
        consistent: st.attempts >= 2 && st.stddev != null && st.stddev <= 10
      };
    })
    .filter((s) => trendTagFilter === 'all' || (s.tag && s.tag.key === trendTagFilter))
    .sort((a, b) => {
      if (trendSort === 'name-asc') return a.name.localeCompare(b.name);
      if (trendSort === 'attempts-desc') return b.attempts - a.attempts;
      if (trendSort === 'avg-desc') return (b.avg ?? -1) - (a.avg ?? -1);
      return (a.avg ?? 101) - (b.avg ?? 101); // weakest first
    });

  const trendKpis = (() => {
    const all = statsOf(results);
    const tagged = assignedStudents.map((s) => summaryFor(s.studentId).avg).filter((v) => v != null);
    const count = (fn) => tagged.filter(fn).length;
    return {
      students: assignedStudents.length,
      attempts: all.attempts,
      average: all.avg,
      lacking: count((v) => v < 50),
      medium: count((v) => v >= 50 && v < 75),
      strong: count((v) => v >= 75)
    };
  })();

  // Class score trend: attempts in date order, averaged inside equal buckets
  const classTrendValues = (() => {
    const sorted = [...results].sort((a, b) => new Date(a.attemptedAt) - new Date(b.attemptedAt));
    if (sorted.length === 0) return [];
    const buckets = Math.min(12, sorted.length);
    const size = sorted.length / buckets;
    return Array.from({ length: buckets }, (_, i) => {
      const slice = sorted.slice(Math.floor(i * size), Math.floor((i + 1) * size));
      const pcts = slice.map((r) => Number(r.percentage) || 0);
      return Math.round(pcts.reduce((a, b) => a + b, 0) / pcts.length);
    });
  })();

  // Chronological percentages for one student, used by the inline sparklines
  const sparkFor = (studentId) =>
    [...(attemptsByStudent[studentId] || [])]
      .sort((a, b) => new Date(a.attemptedAt) - new Date(b.attemptedAt))
      .map((r) => Number(r.percentage) || 0);

  const resetDrillDown = () => {
    setSelectedClassId(null);
    setSelectedStudentId(null);
    setSelectedSubjectId(null);
  };

  // Top-left back button: steps up one drill-down level, returns to the quiz list, then leaves the page
  const canStepBack =
    activeTab !== 'quizzes' || selectedSubjectId != null || selectedStudentId != null || selectedClassId != null;
  const handleBack = () => {
    if (activeTab === 'results') {
      if (selectedSubjectId != null) return setSelectedSubjectId(null);
      if (selectedStudentId != null) return setSelectedStudentId(null);
      if (selectedClassId != null) return resetDrillDown();
      return setActiveTab('quizzes');
    }
    if (activeTab !== 'quizzes') return setActiveTab('quizzes');
    if (window.history.length > 1) navigate(-1);
    else navigate('/');
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-8">
        {/* Top Banner */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div className="flex items-start gap-3 min-w-0">
            <button
              type="button"
              onClick={handleBack}
              aria-label={canStepBack ? 'Go back one level' : 'Go back'}
              title={canStepBack ? 'Back to previous level' : 'Back'}
              className="mt-0.5 shrink-0 h-10 w-10 rounded-xl bg-white border border-slate-200 shadow-xs text-slate-600 hover:text-slate-900 hover:border-emerald-400 hover:shadow-sm transition flex items-center justify-center text-lg font-black"
            >
              ←
            </button>

            <div className="min-w-0 flex-1">
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              {t('teacherWorkspace')}
            </h2>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 mt-1">
              <span className="truncate max-w-full">{user?.name}</span>
              <span className="hidden sm:inline">•</span>
              <div className="flex flex-wrap gap-1">
                {assignedClasses.map((ac, idx) => (
                  <span key={idx} className="bg-emerald-50 text-emerald-700 font-bold px-2 py-0.5 rounded border border-emerald-200">
                    {ac.className}: {ac.subjectName}
                  </span>
                ))}
              </div>
            </div>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="scroll-x flex flex-nowrap md:flex-wrap w-full md:w-auto bg-white p-1 rounded-2xl border border-slate-200 shadow-xs text-xs font-bold gap-1">
            <button
              onClick={() => setActiveTab('quizzes')}
              className={`shrink-0 whitespace-nowrap px-3.5 py-2.5 min-h-[44px] rounded-xl transition ${
                activeTab === 'quizzes' ? 'bg-emerald-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              📋 {t('myQuizzes')} ({quizzes.length})
            </button>
            <button
              onClick={() => setActiveTab('builder')}
              className={`shrink-0 whitespace-nowrap px-3.5 py-2.5 min-h-[44px] rounded-xl transition ${
                activeTab === 'builder' ? 'bg-emerald-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              ✏️ {t('createQuiz')}
            </button>
            <button
              onClick={() => setActiveTab('excel')}
              className={`shrink-0 whitespace-nowrap px-3.5 py-2.5 min-h-[44px] rounded-xl transition ${
                activeTab === 'excel' ? 'bg-emerald-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              📑 {t('excelImport')}
            </button>
            <button
              onClick={() => setActiveTab('results')}
              className={`shrink-0 whitespace-nowrap px-3.5 py-2.5 min-h-[44px] rounded-xl transition ${
                activeTab === 'results' ? 'bg-emerald-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              👥 Classes & Students
            </button>
            <button
              onClick={() => setActiveTab('analytics')}
              className={`shrink-0 whitespace-nowrap px-3.5 py-2.5 min-h-[44px] rounded-xl transition ${
                activeTab === 'analytics' ? 'bg-emerald-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              📈 Trends
            </button>
            <button
              onClick={() => setActiveTab('doubts')}
              className={`shrink-0 whitespace-nowrap px-3.5 py-2.5 min-h-[44px] rounded-xl transition ${
                activeTab === 'doubts' ? 'bg-emerald-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              💬 {t('doubts')} ({doubts.filter(d => d.status === 'open').length} open)
            </button>
            <button
              onClick={() => setActiveTab('announcements')}
              className={`shrink-0 whitespace-nowrap px-3.5 py-2.5 min-h-[44px] rounded-xl transition ${
                activeTab === 'announcements' ? 'bg-emerald-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              📢 {t('announcements')} ({announcements.length})
            </button>
          </div>
        </div>

        {/* Status Toast */}
        {statusMessage && (
          <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-2xl flex justify-between items-center">
            <span>✅ {statusMessage}</span>
            <button onClick={() => setStatusMessage(null)} className="text-emerald-600 font-bold ml-4">✕</button>
          </div>
        )}

        {/* TAB 1: MY QUIZZES */}
        {activeTab === 'quizzes' && (
          <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <div>
                <h3 className="font-bold text-slate-900 text-sm">Class Quizzes</h3>
                <p className="text-xs text-slate-400">Assessments published to enrolled students</p>
              </div>
              <button
                onClick={() => {
                  setEditingQuizId(null);
                  setBuilderTitle('');
                  setBuilderDescription('');
                  setBuilderQuestions([emptyQuestion()]);
                  setActiveTab('builder');
                }}
                className="px-4 py-2 bg-emerald-600 text-white text-xs font-bold rounded-xl hover:bg-emerald-700 transition"
              >
                + {t('createQuiz')}
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-400 uppercase tracking-wider font-bold border-b border-slate-100">
                  <tr>
                    <th className="px-6 py-3">Quiz Title</th>
                    <th className="px-6 py-3">Curriculum Scope</th>
                    <th className="px-6 py-3">Questions</th>
                    <th className="px-6 py-3">Duration</th>
                    <th className="px-6 py-3">Status</th>
                    <th className="px-6 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {quizzes.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-6 py-8 text-center text-slate-400">
                        {t('noQuizzesTeacher')}
                      </td>
                    </tr>
                  ) : (
                    quizzes.map((quiz) => (
                      <tr key={quiz.id} className="hover:bg-slate-50/60">
                        <td className="px-6 py-4">
                          <div className="font-bold text-slate-900">{quiz.title}</div>
                          <div className="text-[11px] text-slate-400">{quiz.description || 'Standard Chapter Assessment'}</div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="font-semibold text-slate-700">{quiz.className}</span> • {quiz.subjectName}
                          <div className="text-[10px] text-slate-400">{quiz.chapterName}</div>
                        </td>
                        <td className="px-6 py-4 font-semibold text-slate-700">
                          {quiz.questionCount} questions
                        </td>
                        <td className="px-6 py-4 text-slate-600">
                          {quiz.durationMinutes} mins
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                              quiz.status === 'published'
                                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                : 'bg-amber-50 text-amber-700 border border-amber-200'
                            }`}
                          >
                            {quiz.status === 'published' ? t('published') : t('draft')}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right space-x-2">
                          <button
                            onClick={() => handleEditQuiz(quiz)}
                            className="px-3 py-1 rounded-lg text-[11px] font-bold bg-slate-100 text-slate-700 hover:bg-slate-200 transition"
                          >
                            {t('editQuiz')}
                          </button>
                          <button
                            onClick={() => handleTogglePublish(quiz.id, quiz.status)}
                            className={`px-3 py-1 rounded-lg text-[11px] font-bold transition ${
                              quiz.status === 'published'
                                ? 'bg-amber-50 text-amber-700 hover:bg-amber-100'
                                : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                            }`}
                          >
                            {quiz.status === 'published' ? t('unpublish') : t('publish')}
                          </button>
                          <button
                            onClick={() => handleDeleteQuiz(quiz.id)}
                            className="px-2.5 py-1 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg text-[11px] font-bold transition"
                          >
                            {t('delete')}
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: QUIZ BUILDER */}
        {activeTab === 'builder' && (
          <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-xs space-y-6">
            <div>
              <h3 className="text-lg font-black text-slate-900">
                {editingQuizId ? t('editQuiz') : t('quizBuilder')}
              </h3>
              <p className="text-xs text-slate-400">{t('askTeacherDesc')}</p>
            </div>

            {/* Scope selectors */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Class & Subject</label>
                <select
                  value={selectedAssignment ? `${selectedAssignment.classId}-${selectedAssignment.subjectId}` : ''}
                  onChange={(e) => {
                    const [cId, sId] = e.target.value.split('-').map(Number);
                    const match = assignedClasses.find(a => a.classId === cId && a.subjectId === sId);
                    if (match) setSelectedAssignment(match);
                  }}
                  className="w-full p-2.5 border border-slate-200 rounded-xl bg-white"
                >
                  {assignedClasses.map((ac, idx) => (
                    <option key={idx} value={`${ac.classId}-${ac.subjectId}`}>
                      {ac.className}: {ac.subjectName}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">{t('quizChapter')}</label>
                <select
                  value={builderChapterId}
                  onChange={(e) => setBuilderChapterId(Number(e.target.value))}
                  className="w-full p-2.5 border border-slate-200 rounded-xl bg-white"
                >
                  {chapters.map((ch) => (
                    <option key={ch.id} value={ch.id}>{ch.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">{t('quizTitle')}</label>
                <input
                  type="text"
                  required
                  value={builderTitle}
                  onChange={(e) => setBuilderTitle(e.target.value)}
                  placeholder="e.g. Chapter Test: Rational Numbers"
                  className="w-full p-2.5 border border-slate-200 rounded-xl"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Duration (Minutes)</label>
                <input
                  type="number"
                  min="5"
                  max="180"
                  value={builderDuration}
                  onChange={(e) => setBuilderDuration(e.target.value)}
                  className="w-full p-2.5 border border-slate-200 rounded-xl"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Total Marks</label>
                <input
                  type="number"
                  min="1"
                  value={builderTotalMarks}
                  onChange={(e) => setBuilderTotalMarks(e.target.value)}
                  className="w-full p-2.5 border border-slate-200 rounded-xl"
                />
              </div>
            </div>

            {/* Questions List */}
            <div className="space-y-4 pt-4 border-t border-slate-100">
              <div className="flex justify-between items-center">
                <h4 className="font-bold text-slate-800 text-sm">
                  {t('questionsList')} ({builderQuestions.length})
                </h4>
                <button
                  type="button"
                  onClick={handleAddQuestionRow}
                  className="px-3.5 py-1.5 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-xl text-xs font-bold hover:bg-emerald-100 transition"
                >
                  + Add Question
                </button>
              </div>

              {builderQuestions.map((q, idx) => (
                <div key={idx} className="p-5 bg-slate-50/80 rounded-2xl border border-slate-200/80 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="font-black text-xs text-slate-700">Question {idx + 1}</span>
                    {builderQuestions.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveQuestionRow(idx)}
                        className="text-xs text-red-500 hover:text-red-700 font-semibold"
                      >
                        Remove
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                    <div>
                      <label className="font-bold text-slate-600 block mb-1">Question Text (English)</label>
                      <input
                        type="text"
                        required
                        value={q.questionText}
                        onChange={(e) => handleQuestionChange(idx, 'questionText', e.target.value)}
                        placeholder="What is the square root of 64?"
                        className="w-full p-2 border border-slate-200 rounded-lg bg-white"
                      />
                    </div>
                    <div>
                      <label className="font-bold text-slate-600 block mb-1">Question Text (ਪੰਜਾਬੀ - Optional)</label>
                      <input
                        type="text"
                        value={q.questionTextPa}
                        onChange={(e) => handleQuestionChange(idx, 'questionTextPa', e.target.value)}
                        placeholder="64 ਦਾ ਵਰਗਮੂਲ ਕੀ ਹੈ?"
                        className="w-full p-2 border border-slate-200 rounded-lg bg-white"
                      />
                    </div>
                  </div>

                  {/* Options A, B, C, D */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                    <div>
                      <label className="font-bold text-slate-600 block mb-1">Option A (EN)</label>
                      <input
                        type="text"
                        required
                        value={q.optionA}
                        onChange={(e) => handleQuestionChange(idx, 'optionA', e.target.value)}
                        className="w-full p-2 border border-slate-200 rounded-lg bg-white"
                      />
                      <input
                        type="text"
                        value={q.optionAPa}
                        placeholder="ਪੰਜਾਬੀ"
                        onChange={(e) => handleQuestionChange(idx, 'optionAPa', e.target.value)}
                        className="w-full mt-1 p-1.5 text-[11px] border border-slate-200 rounded-lg bg-white"
                      />
                    </div>
                    <div>
                      <label className="font-bold text-slate-600 block mb-1">Option B (EN)</label>
                      <input
                        type="text"
                        required
                        value={q.optionB}
                        onChange={(e) => handleQuestionChange(idx, 'optionB', e.target.value)}
                        className="w-full p-2 border border-slate-200 rounded-lg bg-white"
                      />
                      <input
                        type="text"
                        value={q.optionBPa}
                        placeholder="ਪੰਜਾਬੀ"
                        onChange={(e) => handleQuestionChange(idx, 'optionBPa', e.target.value)}
                        className="w-full mt-1 p-1.5 text-[11px] border border-slate-200 rounded-lg bg-white"
                      />
                    </div>
                    <div>
                      <label className="font-bold text-slate-600 block mb-1">Option C (EN)</label>
                      <input
                        type="text"
                        required
                        value={q.optionC}
                        onChange={(e) => handleQuestionChange(idx, 'optionC', e.target.value)}
                        className="w-full p-2 border border-slate-200 rounded-lg bg-white"
                      />
                      <input
                        type="text"
                        value={q.optionCPa}
                        placeholder="ਪੰਜਾਬੀ"
                        onChange={(e) => handleQuestionChange(idx, 'optionCPa', e.target.value)}
                        className="w-full mt-1 p-1.5 text-[11px] border border-slate-200 rounded-lg bg-white"
                      />
                    </div>
                    <div>
                      <label className="font-bold text-slate-600 block mb-1">Option D (EN)</label>
                      <input
                        type="text"
                        required
                        value={q.optionD}
                        onChange={(e) => handleQuestionChange(idx, 'optionD', e.target.value)}
                        className="w-full p-2 border border-slate-200 rounded-lg bg-white"
                      />
                      <input
                        type="text"
                        value={q.optionDPa}
                        placeholder="ਪੰਜਾਬੀ"
                        onChange={(e) => handleQuestionChange(idx, 'optionDPa', e.target.value)}
                        className="w-full mt-1 p-1.5 text-[11px] border border-slate-200 rounded-lg bg-white"
                      />
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 pt-1 text-xs">
                    <label className="font-bold text-slate-700">{t('correctAnswerLabel')}:</label>
                    <select
                      value={q.correctAnswer}
                      onChange={(e) => handleQuestionChange(idx, 'correctAnswer', e.target.value)}
                      className="px-3 py-1 border border-slate-200 rounded-lg bg-white font-bold text-emerald-700"
                    >
                      <option value="A">A</option>
                      <option value="B">B</option>
                      <option value="C">C</option>
                      <option value="D">D</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                    <div>
                      <label className="font-bold text-slate-600 block mb-1">{t('explanation')}</label>
                      <textarea
                        rows={2}
                        value={q.explanation}
                        onChange={(e) => handleQuestionChange(idx, 'explanation', e.target.value)}
                        className="w-full p-2 border border-slate-200 rounded-lg bg-white"
                      />
                    </div>
                    <div>
                      <label className="font-bold text-slate-600 block mb-1">{t('explanationPa')}</label>
                      <textarea
                        rows={2}
                        value={q.explanationPa}
                        onChange={(e) => handleQuestionChange(idx, 'explanationPa', e.target.value)}
                        className="w-full p-2 border border-slate-200 rounded-lg bg-white"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={() => handleSaveQuiz('draft')}
                className="px-5 py-2.5 bg-slate-100 text-slate-700 rounded-xl text-xs font-bold hover:bg-slate-200 transition"
              >
                {t('saveAsDraft')}
              </button>
              <button
                type="button"
                onClick={() => handleSaveQuiz('published')}
                className="px-5 py-2.5 bg-emerald-600 text-white rounded-xl text-xs font-bold hover:bg-emerald-700 shadow-md transition"
              >
                {t('publishQuiz')}
              </button>
            </div>
          </div>
        )}

        {/* TAB 3: EXCEL IMPORT */}
        {activeTab === 'excel' && (
          <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-xs max-w-3xl mx-auto space-y-6">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">📊</span>
                <h3 className="text-lg font-black text-slate-900">{t('uploadExcelFile')} & Question Bank</h3>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                Upload batch questions via Microsoft Excel spreadsheet (.xlsx). Automatically detects class, subject, chapter, and title from the spreadsheet. Full bilingual support (English + Punjabi).
              </p>
            </div>

            {/* Template & Sample Quizzes Download Card */}
            <div className="bg-gradient-to-br from-emerald-50/80 via-teal-50/60 to-sky-50/80 border border-emerald-200/90 rounded-2xl p-5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h4 className="font-bold text-emerald-950 text-xs flex items-center gap-2">
                    <span>📥</span> Official Excel Template & Guides
                  </h4>
                  <p className="text-[11px] text-emerald-800/80 mt-0.5">
                    Download the standardized template with sample questions and column guide.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleDownloadTemplate}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs shadow-xs transition flex items-center justify-center gap-1.5 shrink-0 cursor-pointer"
                >
                  <span>📄</span> Download Blank Template (.xlsx)
                </button>
              </div>

              <div className="pt-3 border-t border-emerald-200/60 space-y-3">
                <div>
                  <span className="text-[11px] font-bold text-emerald-900 block mb-2">
                    ⚡ Pre-generated NCERT Class 10 Mathematics (Real Numbers - Bilingual):
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => handleDownloadSample('easy')}
                      className="px-3 py-2 bg-white hover:bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 font-semibold text-xs transition flex items-center justify-between shadow-2xs cursor-pointer"
                    >
                      <span>🟢 Easy Level</span>
                      <span className="text-[10px] text-emerald-600 font-bold">20 Qs ⬇️</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDownloadSample('medium')}
                      className="px-3 py-2 bg-white hover:bg-amber-50 border border-amber-200 rounded-xl text-amber-900 font-semibold text-xs transition flex items-center justify-between shadow-2xs cursor-pointer"
                    >
                      <span>🟡 Medium Level</span>
                      <span className="text-[10px] text-amber-700 font-bold">20 Qs ⬇️</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDownloadSample('hard')}
                      className="px-3 py-2 bg-white hover:bg-rose-50 border border-rose-200 rounded-xl text-rose-900 font-semibold text-xs transition flex items-center justify-between shadow-2xs cursor-pointer"
                    >
                      <span>🔴 Hard Level</span>
                      <span className="text-[10px] text-rose-700 font-bold">20 Qs ⬇️</span>
                    </button>
                  </div>
                </div>

                <div>
                  <span className="text-[11px] font-bold text-emerald-900 block mb-2">
                    📚 Pre-generated Subject Question Banks (Classes 8, 9 & 10):
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => handleDownloadSample('class8-science')}
                      className="px-3 py-2 bg-white hover:bg-teal-50 border border-teal-200 rounded-xl text-teal-900 font-semibold text-xs transition flex items-center justify-between shadow-2xs cursor-pointer"
                    >
                      <span>🔬 Class 8 Science</span>
                      <span className="text-[10px] text-teal-600 font-bold">Force & Pressure ⬇️</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDownloadSample('class9-math')}
                      className="px-3 py-2 bg-white hover:bg-indigo-50 border border-indigo-200 rounded-xl text-indigo-900 font-semibold text-xs transition flex items-center justify-between shadow-2xs cursor-pointer"
                    >
                      <span>📐 Class 9 Math</span>
                      <span className="text-[10px] text-indigo-600 font-bold">Number Systems ⬇️</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDownloadSample('class10-science')}
                      className="px-3 py-2 bg-white hover:bg-purple-50 border border-purple-200 rounded-xl text-purple-900 font-semibold text-xs transition flex items-center justify-between shadow-2xs cursor-pointer"
                    >
                      <span>💡 Class 10 Science</span>
                      <span className="text-[10px] text-purple-600 font-bold">Light ⬇️</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Error Display Alert */}
            {excelErrors.length > 0 && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-2xl space-y-2">
                <div className="flex items-center gap-2 text-red-800 font-bold text-xs">
                  <span>⚠️</span> {excelErrors.length} Issue(s) Detected in Uploaded Spreadsheet:
                </div>
                <div className="max-h-36 overflow-y-auto space-y-1 text-[11px] text-red-700 pr-2">
                  {excelErrors.map((err, idx) => (
                    <div key={idx} className="flex gap-2 items-start bg-red-100/60 p-1.5 rounded-lg">
                      <span className="font-mono font-bold bg-red-200/80 px-1.5 py-0.5 rounded text-[10px]">Row {err.row}</span>
                      <span>{err.reason}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <form onSubmit={handleExcelUpload} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Class & Subject</label>
                  <select
                    value={selectedAssignment ? `${selectedAssignment.classId}-${selectedAssignment.subjectId}` : 'auto'}
                    onChange={(e) => {
                      if (e.target.value === 'auto') {
                        // Keep auto-detection
                        return;
                      }
                      const [cId, sId] = e.target.value.split('-').map(Number);
                      const match = assignedClasses.find(a => a.classId === cId && a.subjectId === sId);
                      if (match) setSelectedAssignment(match);
                    }}
                    className="w-full p-2.5 border border-slate-200 rounded-xl bg-white"
                  >
                    <option value="auto">✨ Auto-detect from Excel file (Recommended)</option>
                    {assignedClasses.map((ac, idx) => (
                      <option key={idx} value={`${ac.classId}-${ac.subjectId}`}>
                        {ac.className}: {ac.subjectName}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Target Chapter</label>
                  <select
                    value={excelChapterId}
                    onChange={(e) => setExcelChapterId(e.target.value === 'auto' ? 'auto' : Number(e.target.value))}
                    className="w-full p-2.5 border border-slate-200 rounded-xl bg-white"
                  >
                    <option value="auto">✨ Auto-detect from Excel file (Recommended)</option>
                    {chapters.map((ch) => (
                      <option key={ch.id} value={ch.id}>{ch.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Quiz Title (Optional)</label>
                <input
                  type="text"
                  value={excelTitle}
                  onChange={(e) => setExcelTitle(e.target.value)}
                  placeholder="Leave blank to use title from spreadsheet or chapter name"
                  className="w-full p-2.5 border border-slate-200 rounded-xl"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Duration in Minutes (Optional)</label>
                <input
                  type="number"
                  min="5"
                  max="180"
                  value={excelDuration}
                  onChange={(e) => setExcelDuration(e.target.value)}
                  placeholder="Defaults to 15 mins or value from file"
                  className="w-full p-2.5 border border-slate-200 rounded-xl"
                />
              </div>

              {/* File Dropzone */}
              <div className={`border-2 border-dashed rounded-2xl p-6 text-center transition ${
                excelFile ? 'border-emerald-400 bg-emerald-50/40' : 'border-slate-200 bg-slate-50 hover:bg-slate-100/50'
              }`}>
                <input
                  type="file"
                  id="excelUploadInput"
                  accept=".xlsx, .xls"
                  onChange={(e) => {
                    const file = e.target.files[0] || null;
                    setExcelFile(file);
                    setExcelErrors([]);
                  }}
                  className="hidden"
                />
                <label htmlFor="excelUploadInput" className="cursor-pointer space-y-2 block">
                  <div className="text-3xl">{excelFile ? '📄' : '📊'}</div>
                  <div className="font-bold text-slate-700 text-sm">
                    {excelFile ? (
                      <span className="text-emerald-800">
                        {excelFile.name} ({(excelFile.size / 1024).toFixed(1)} KB)
                      </span>
                    ) : (
                      'Click to select .xlsx spreadsheet file'
                    )}
                  </div>
                  <div className="text-[11px] text-slate-400">
                    {excelFile ? 'Click again if you wish to choose a different file' : 'Accepts .xlsx files with bilingual English and Punjabi columns'}
                  </div>
                </label>
              </div>

              <button
                type="submit"
                disabled={isUploading || !excelFile}
                className="w-full py-3 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 shadow-md transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isUploading ? (
                  <>
                    <span className="animate-spin inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full"></span>
                    <span>Parsing & Importing Questions into Database...</span>
                  </>
                ) : (
                  <span>🚀 Import Quiz from Excel</span>
                )}
              </button>
            </form>
          </div>
        )}

        {/* TAB 4: CLASS -> STUDENT -> SUBJECT -> CHAPTER DRILL-DOWN */}
        {activeTab === 'results' && (
          <div className="space-y-6">
            {/* Breadcrumb */}
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
              <button
                onClick={resetDrillDown}
                className={`px-3 py-1.5 rounded-lg transition ${
                  !selectedClass ? 'bg-emerald-600 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900'
                }`}
              >
                🏫 All classes
              </button>
              {selectedClass && (
                <>
                  <span className="text-slate-400">›</span>
                  <button
                    onClick={() => {
                      setSelectedStudentId(null);
                      setSelectedSubjectId(null);
                    }}
                    className={`px-3 py-1.5 rounded-lg transition ${
                      !selectedStudent ? 'bg-emerald-600 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {selectedClass.className}
                  </button>
                </>
              )}
              {selectedStudent && (
                <>
                  <span className="text-slate-400">›</span>
                  <button
                    onClick={() => setSelectedSubjectId(null)}
                    className={`px-3 py-1.5 rounded-lg transition ${
                      !selectedSubject ? 'bg-emerald-600 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {selectedStudent.name}
                  </button>
                </>
              )}
              {selectedSubject && (
                <>
                  <span className="text-slate-400">›</span>
                  <span className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white">{selectedSubject.subjectName}</span>
                </>
              )}
            </div>

            {/* LEVEL 1: my classes */}
            {!selectedClass && (
              <>
                <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs">
                  <h3 className="font-bold text-slate-900 text-sm">Classes you teach</h3>
                  <p className="text-xs text-slate-400">
                    Pick a class → its students → a subject you teach → chapter-level scores.
                  </p>
                </div>

                {classesGrouped.length === 0 ? (
                  <div className="bg-white p-12 rounded-3xl border border-slate-200 text-center text-slate-400 text-xs shadow-xs">
                    No classes are assigned to you yet.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {classCards.map((c) => (
                      <button
                        key={c.classId}
                        onClick={() => {
                          setSelectedClassId(c.classId);
                          setSelectedStudentId(null);
                          setSelectedSubjectId(null);
                        }}
                        className="text-left bg-white rounded-2xl border border-slate-200 p-5 hover:border-emerald-400 hover:shadow-sm transition group"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-black text-slate-900">{c.className}</span>
                          <span className="text-[10px] font-bold text-slate-400 group-hover:text-emerald-600">View students →</span>
                        </div>

                        <div className="mt-3 flex flex-wrap gap-1">
                          {c.subjects.map((s) => (
                            <span
                              key={s.subjectId}
                              className="bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded text-[10px] font-bold"
                            >
                              {s.subjectName}
                            </span>
                          ))}
                        </div>

                        <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                          <div>
                            <div className="font-black text-slate-900 text-sm">{c.studentCount}</div>
                            <div className="text-[10px] text-slate-400 font-bold">Students</div>
                          </div>
                          <div>
                            <div className="font-black text-slate-900 text-sm">{c.attempts}</div>
                            <div className="text-[10px] text-slate-400 font-bold">Attempts</div>
                          </div>
                          <div>
                            <div className="font-black text-slate-900 text-sm">{c.avg == null ? '—' : `${c.avg}%`}</div>
                            <div className="text-[10px] text-slate-400 font-bold">Average</div>
                          </div>
                        </div>

                        <div className="mt-3 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                          <div className={`h-full rounded-full ${colorFor(c.avg)}`} style={{ width: `${c.avg ?? 0}%` }} />
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </>
            )}

            {/* LEVEL 2: students in the selected class */}
            {selectedClass && !selectedStudent && (
              <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs">
                <div className="p-6 border-b border-slate-100 flex flex-wrap justify-between items-center gap-3">
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm">{selectedClass.className} · Students</h3>
                    <p className="text-xs text-slate-400">
                      {selectedClass.subjects.map((s) => s.subjectName).join(' • ')} — click a student to open their subject and chapter scores
                    </p>
                  </div>
                  <span className="text-[11px] font-bold text-slate-400">{studentsInClass.length} students</span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 text-slate-400 uppercase tracking-wider font-bold border-b border-slate-100">
                      <tr>
                        <th className="px-6 py-3">Roll</th>
                        <th className="px-6 py-3">Student</th>
                        <th className="px-6 py-3">Attempts</th>
                        <th className="px-6 py-3">Average</th>
                        <th className="px-6 py-3">Best</th>
                        <th className="px-6 py-3">Performance</th>
                        <th className="px-6 py-3 text-right"></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {studentsInClass.length === 0 ? (
                        <tr>
                          <td colSpan={7} className="px-6 py-8 text-center text-slate-400">
                            No students enrolled in this class yet.
                          </td>
                        </tr>
                      ) : (
                        studentsInClass.map((st) => {
                          const tag = tagFor(st.avg);
                          return (
                            <tr
                              key={st.studentId}
                              onClick={() => setSelectedStudentId(st.studentId)}
                              className="hover:bg-slate-50/60 cursor-pointer"
                            >
                              <td className="px-6 py-4 font-bold text-slate-500">{st.rollNumber || '—'}</td>
                              <td className="px-6 py-4">
                                <div className="font-bold text-slate-900">{st.name}</div>
                                <div className="text-[11px] text-slate-400">
                                  {st.section ? `Section ${st.section}` : 'Section A'}
                                </div>
                              </td>
                              <td className="px-6 py-4 font-semibold text-slate-700">{st.attempts}</td>
                              <td className="px-6 py-4 font-bold text-slate-900">{st.avg == null ? '—' : `${st.avg}%`}</td>
                              <td className="px-6 py-4 text-slate-600">{st.best == null ? '—' : `${st.best}%`}</td>
                              <td className="px-6 py-4">
                                {tag ? (
                                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${tag.chip}`}>{tag.label}</span>
                                ) : (
                                  <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-slate-100 text-slate-500 border border-slate-200">
                                    No attempts
                                  </span>
                                )}
                              </td>
                              <td className="px-6 py-4 text-right text-[11px] font-bold text-emerald-600">Open →</td>
                            </tr>
                          );
                        })
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* LEVEL 3: subjects this teacher teaches, for the selected student */}
            {selectedClass && selectedStudent && !selectedSubject && (
              <>
                <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h3 className="font-black text-slate-900 text-lg">{selectedStudent.name}</h3>
                      <p className="text-xs text-slate-400">
                        {selectedClass.className} · Roll {selectedStudent.rollNumber || '—'} ·{' '}
                        {selectedStudent.section ? `Section ${selectedStudent.section}` : 'Section A'} · {selectedStudent.email}
                      </p>
                    </div>
                    <div className="flex gap-6 text-center">
                      <div>
                        <div className="font-black text-slate-900 text-xl">{studentOverall.attempts}</div>
                        <div className="text-[10px] text-slate-400 font-bold uppercase">Attempts</div>
                      </div>
                      <div>
                        <div className="font-black text-slate-900 text-xl">
                          {studentOverall.avg == null ? '—' : `${studentOverall.avg}%`}
                        </div>
                        <div className="text-[10px] text-slate-400 font-bold uppercase">Average</div>
                      </div>
                      <div>
                        <div className="font-black text-slate-900 text-xl">
                          {studentOverall.stddev == null ? '—' : `±${studentOverall.stddev}%`}
                        </div>
                        <div className="text-[10px] text-slate-400 font-bold uppercase">Variation</div>
                      </div>
                      <div>
                        {(() => {
                          const tag = tagFor(studentOverall.avg);
                          return tag ? (
                            <span className={`px-3 py-1.5 rounded-full text-[11px] font-bold border ${tag.chip}`}>{tag.label}</span>
                          ) : (
                            <span className="px-3 py-1.5 rounded-full text-[11px] font-bold bg-slate-100 text-slate-500 border border-slate-200">
                              No attempts
                            </span>
                          );
                        })()}
                        <div className="text-[10px] text-slate-400 font-bold uppercase mt-1">Performance</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs">
                  <h3 className="font-bold text-slate-900 text-sm">Subjects you teach · {selectedClass.className}</h3>
                  <p className="text-xs text-slate-400">Only your assigned subjects are listed. Pick one for chapter-wise scores.</p>

                  {subjectRowsForStudent.length === 0 ? (
                    <p className="text-xs text-slate-400 mt-4">No subjects assigned to you for this class.</p>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
                      {subjectRowsForStudent.map((sub) => (
                        <button
                          key={sub.subjectId}
                          onClick={() => setSelectedSubjectId(sub.subjectId)}
                          className="text-left rounded-2xl border border-slate-200 p-4 hover:border-emerald-400 hover:shadow-sm transition group"
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-black text-slate-900 text-xs">{sub.subjectName}</span>
                            <span className="text-[10px] font-bold text-slate-400 group-hover:text-emerald-600">Chapters →</span>
                          </div>
                          <div className="mt-3 flex items-end justify-between">
                            <span className="font-black text-2xl text-slate-900">{sub.avg == null ? '—' : `${sub.avg}%`}</span>
                            <span className="text-[10px] text-slate-400 font-bold">{sub.attempts} attempts</span>
                          </div>
                          <div className="mt-2 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                            <div className={`h-full rounded-full ${colorFor(sub.avg)}`} style={{ width: `${sub.avg ?? 0}%` }} />
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </>
            )}

            {/* LEVEL 4: chapter-wise score for the student in the chosen subject */}
            {selectedClass && selectedStudent && selectedSubject && (
              <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs">
                <div className="p-6 border-b border-slate-100">
                  <h3 className="font-bold text-slate-900 text-sm">
                    {selectedStudent.name} · {selectedSubject.subjectName} · Chapter scores
                  </h3>
                  <p className="text-xs text-slate-400">
                    {selectedClass.className} · only chapters attempted by this student are shown
                  </p>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 text-slate-400 uppercase tracking-wider font-bold border-b border-slate-100">
                      <tr>
                        <th className="px-6 py-3">Chapter</th>
                        <th className="px-6 py-3">Attempts</th>
                        <th className="px-6 py-3">Average</th>
                        <th className="px-6 py-3">Best</th>
                        <th className="px-6 py-3">Score trend</th>
                        <th className="px-6 py-3">Last attempted</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {chapterRowsForStudent.length === 0 ? (
                        <tr>
                          <td colSpan={6} className="px-6 py-8 text-center text-slate-400">
                            No attempts in this subject yet — assign a quiz to get chapter scores.
                          </td>
                        </tr>
                      ) : (
                        chapterRowsForStudent.map((row) => {
                          const tag = tagFor(row.avg);
                          return (
                            <tr key={row.chapterId} className="hover:bg-slate-50/60">
                              <td className="px-6 py-4 font-bold text-slate-900">{row.chapterName}</td>
                              <td className="px-6 py-4 font-semibold text-slate-700">{row.attempts}</td>
                              <td className="px-6 py-4 font-bold text-slate-900">{row.avg == null ? '—' : `${row.avg}%`}</td>
                              <td className="px-6 py-4 text-slate-600">{row.best == null ? '—' : `${row.best}%`}</td>
                              <td className="px-6 py-4">
                                <div className="flex items-center gap-2 min-w-[160px]">
                                  <div className="flex-1 h-2 rounded-full bg-slate-100 overflow-hidden">
                                    <div className={`h-full rounded-full ${colorFor(row.avg)}`} style={{ width: `${row.avg ?? 0}%` }} />
                                  </div>
                                  <Sparkline
                                    values={[...row.list]
                                      .sort((a, b) => new Date(a.attemptedAt) - new Date(b.attemptedAt))
                                      .map((r) => Number(r.percentage) || 0)}
                                    tone={row.avg == null ? 'slate' : row.avg < 50 ? 'red' : row.avg < 75 ? 'amber' : 'emerald'}
                                    width={64}
                                    height={20}
                                  />
                                  {tag && (
                                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${tag.chip}`}>{tag.label}</span>
                                  )}
                                </div>
                              </td>
                              <td className="px-6 py-4 text-slate-400 text-[11px]">
                                {row.lastAt ? new Date(row.lastAt).toLocaleDateString() : '—'}
                              </td>
                            </tr>
                          );
                        })
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="space-y-6">
            {/* KPI STRIP */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Students tracked', value: trendKpis.students, tone: 'text-slate-900' },
                { label: 'Quiz attempts', value: trendKpis.attempts, tone: 'text-slate-900' },
                { label: 'Class average', value: trendKpis.average == null ? '—' : `${trendKpis.average}%`, tone: 'text-slate-900' },
                {
                  label: 'Lacking (below 50%)',
                  value: trendKpis.lacking,
                  tone: 'text-red-600'
                }
              ].map((k) => (
                <div key={k.label} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
                  <div className={`font-black text-2xl ${k.tone}`}>{k.value}</div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mt-1">{k.label}</div>
                </div>
              ))}
            </div>

            {/* CLASS SCORE TREND */}
            <div className="bg-white rounded-3xl border border-slate-200 shadow-xs p-6">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">Class score trend</h3>
                  <p className="text-xs text-slate-400">Average percentage across attempts, oldest to newest</p>
                </div>
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                  <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-600">
                    {trendKpis.attempts} attempts
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                    {trendKpis.average == null ? '—' : `${trendKpis.average}%`} average
                  </span>
                </div>
              </div>
              <div className="pt-5">
                <TrendAreaChart
                  values={classTrendValues}
                  tone="emerald"
                  height={180}
                  emptyLabel="No attempts recorded yet"
                />
              </div>
            </div>

            {/* CLASS x CHAPTER PERFORMANCE */}
            <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs">
              <div className="p-6 border-b border-slate-100">
                <h3 className="font-bold text-slate-900 text-sm">Class performance across chapters</h3>
                <p className="text-xs text-slate-400">
                  Average score per chapter for each class you teach — weakest chapter first
                </p>
              </div>

              {chapterMatrix.every((c) => c.chapters.length === 0) ? (
                <div className="p-12 text-center text-slate-400 text-xs">
                  No attempts recorded yet — chapter trends appear once students start quizzes.
                </div>
              ) : (
                <div className="divide-y divide-slate-100">
                  {chapterMatrix.map(
                    (cls) =>
                      cls.chapters.length > 0 && (
                        <div key={cls.classId} className="p-6">
                          <div className="flex items-center justify-between mb-4">
                            <span className="font-black text-slate-900 text-xs uppercase tracking-wider">{cls.className}</span>
                            <span className="text-[10px] font-bold text-slate-400">
                              {cls.chapters.length} chapters attempted
                            </span>
                          </div>

                          <div className="space-y-3">
                            {cls.chapters.map((row) => (
                              <div key={row.chapterId} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
                                <div className="sm:col-span-4 min-w-0">
                                  <div className="text-xs font-bold text-slate-800 truncate">{row.chapterName}</div>
                                  <div className="text-[10px] text-slate-400">{row.subjectName}</div>
                                </div>
                                <div className="sm:col-span-6 flex items-center gap-3">
                                  <div className="flex-1 h-2.5 rounded-full bg-slate-100 overflow-hidden">
                                    <div
                                      className={`h-full rounded-full ${colorFor(row.avg)}`}
                                      style={{ width: `${row.avg ?? 0}%` }}
                                    />
                                  </div>
                                  <span className="w-12 text-right text-xs font-black text-slate-900">
                                    {row.avg == null ? '—' : `${row.avg}%`}
                                  </span>
                                </div>
                                <div className="sm:col-span-2 text-[11px] text-slate-400 font-semibold">
                                  {row.attempts} attempt{row.attempts === 1 ? '' : 's'}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )
                  )}
                </div>
              )}
            </div>

            {/* STUDENT PERFORMANCE TAGS */}
            <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs">
              <div className="p-6 border-b border-slate-100 flex flex-wrap justify-between items-center gap-4">
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">Student performance</h3>
                  <p className="text-xs text-slate-400">
                    Lacking = average below 50% · Medium = 50–74% · Strong = 75% and above · “Consistent” = varies by 10 points or less
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                  {[
                    { key: 'all', label: 'All', count: trendKpis.students, cls: 'bg-slate-100 text-slate-700 border-slate-200' },
                    {
                      key: 'lacking',
                      label: 'Lacking',
                      count: trendKpis.lacking,
                      cls: 'bg-red-50 text-red-700 border-red-200'
                    },
                    { key: 'medium', label: 'Medium', count: trendKpis.medium, cls: 'bg-amber-50 text-amber-700 border-amber-200' },
                    {
                      key: 'strong',
                      label: 'Strong',
                      count: trendKpis.strong,
                      cls: 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    }
                  ].map((f) => (
                    <button
                      key={f.key}
                      onClick={() => setTrendTagFilter(f.key)}
                      className={`px-3 py-1.5 rounded-lg border transition ${
                        trendTagFilter === f.key ? 'ring-2 ring-emerald-400 ' + f.cls : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {f.label} ({f.count})
                    </button>
                  ))}

                  <select
                    value={trendSort}
                    onChange={(e) => setTrendSort(e.target.value)}
                    className="ml-2 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-600 font-bold"
                  >
                    <option value="avg-asc">Lowest average first</option>
                    <option value="avg-desc">Highest average first</option>
                    <option value="attempts-desc">Most attempts</option>
                    <option value="name-asc">Name A–Z</option>
                  </select>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-400 uppercase tracking-wider font-bold border-b border-slate-100">
                    <tr>
                      <th className="px-6 py-3">Student</th>
                      <th className="px-6 py-3">Class</th>
                      <th className="px-6 py-3">Attempts</th>
                      <th className="px-6 py-3">Average</th>
                      <th className="px-6 py-3">Consistency</th>
                      <th className="px-6 py-3">Tag</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {trendStudents.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="px-6 py-8 text-center text-slate-400">
                          No students match this filter.
                        </td>
                      </tr>
                    ) : (
                      trendStudents.map((st) => (
                        <tr key={st.studentId} className="hover:bg-slate-50/60">
                          <td className="px-6 py-4">
                            <div className="font-bold text-slate-900">{st.name}</div>
                            <div className="text-[11px] text-slate-400">
                              Roll {st.rollNumber || '—'} · {st.section ? `Sec ${st.section}` : 'Sec A'}
                            </div>
                          </td>
                          <td className="px-6 py-4 font-semibold text-slate-700">{st.className}</td>
                          <td className="px-6 py-4 font-semibold text-slate-700">{st.attempts}</td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2 min-w-[140px]">
                              <div className="flex-1 h-2 rounded-full bg-slate-100 overflow-hidden">
                                <div className={`h-full rounded-full ${colorFor(st.avg)}`} style={{ width: `${st.avg ?? 0}%` }} />
                              </div>
                              <Sparkline
                                values={sparkFor(st.studentId)}
                                tone={st.avg == null ? 'slate' : st.avg < 50 ? 'red' : st.avg < 75 ? 'amber' : 'emerald'}
                                width={64}
                                height={20}
                              />
                              <span className="w-10 text-right font-black text-slate-900">{st.avg == null ? '—' : `${st.avg}%`}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            {st.stddev == null ? (
                              <span className="text-slate-400">—</span>
                            ) : (
                              <span
                                className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${
                                  st.consistent
                                    ? 'bg-sky-50 text-sky-700 border-sky-200'
                                    : 'bg-slate-100 text-slate-500 border-slate-200'
                                }`}
                              >
                                {st.consistent ? 'Consistent' : 'Variable'} ±{st.stddev}%
                              </span>
                            )}
                          </td>
                          <td className="px-6 py-4">
                            {st.tag ? (
                              <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${st.tag.chip}`}>
                                {st.tag.label}
                              </span>
                            ) : (
                              <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-slate-100 text-slate-500 border border-slate-200">
                                No attempts
                              </span>
                            )}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* SUPPORTING TABLES */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs">
                <div className="p-6 border-b border-slate-100">
                  <h3 className="font-bold text-slate-900 text-sm">{t('classAverage')}</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 text-slate-400 uppercase tracking-wider font-bold border-b border-slate-100">
                      <tr>
                        <th className="px-6 py-3">{t('classAndSubject')}</th>
                        <th className="px-6 py-3">{t('studentCount')}</th>
                        <th className="px-6 py-3">{t('attemptCount')}</th>
                        <th className="px-6 py-3">{t('average')}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {classAverages.length === 0 ? (
                        <tr>
                          <td colSpan={4} className="px-6 py-8 text-center text-slate-400">{t('noAveragesYet')}</td>
                        </tr>
                      ) : (
                        classAverages.map((row) => (
                          <tr key={`${row.classId}-${row.subjectId}`}>
                            <td className="px-6 py-3 font-semibold">{row.className}: {row.subjectName}</td>
                            <td className="px-6 py-3">{row.studentCount}</td>
                            <td className="px-6 py-3">{row.attemptCount}</td>
                            <td className="px-6 py-3 font-bold">{row.averagePercentage == null ? '—' : `${row.averagePercentage}%`}</td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs">
                <div className="p-6 border-b border-slate-100">
                  <h3 className="font-bold text-slate-900 text-sm">{t('weakChapters')}</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 text-slate-400 uppercase tracking-wider font-bold border-b border-slate-100">
                      <tr>
                        <th className="px-6 py-3">{t('chapterName')}</th>
                        <th className="px-6 py-3">{t('subjectCol')}</th>
                        <th className="px-6 py-3">{t('attemptCount')}</th>
                        <th className="px-6 py-3">{t('average')}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {weakChapters.length === 0 ? (
                        <tr>
                          <td colSpan={4} className="px-6 py-8 text-center text-slate-400">{t('noWeakChapters')}</td>
                        </tr>
                      ) : (
                        weakChapters.map((row) => (
                          <tr key={row.chapterId}>
                            <td className="px-6 py-3 font-bold">{row.chapterName}</td>
                            <td className="px-6 py-3">{row.className}: {row.subjectName}</td>
                            <td className="px-6 py-3">{row.attemptCount}</td>
                            <td className="px-6 py-3">
                              <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-red-50 text-red-700 border border-red-200">
                                {row.averagePercentage}%
                              </span>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: CLASS ANNOUNCEMENTS */}
        {activeTab === 'announcements' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <form
              onSubmit={handlePostAnnouncement}
              className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-3 text-xs h-fit"
            >
              <div>
                <h3 className="font-bold text-slate-900 text-sm">{t('postAnnouncement')}</h3>
                <p className="text-xs text-slate-400">
                  Every student of the class sees this on their dashboard.
                </p>
              </div>

              <div>
                <label className="font-bold text-slate-600 block mb-1">Class</label>
                <select
                  value={annClassId}
                  onChange={(e) => { setAnnClassId(e.target.value); setAnnSubjectId(''); }}
                  className="w-full p-2.5 border border-slate-200 rounded-xl bg-white"
                >
                  {Array.from(new Map(assignedClasses.map((a) => [a.classId, a.className])).entries()).map(
                    ([classId, className]) => (
                      <option key={classId} value={classId}>{className}</option>
                    )
                  )}
                </select>
              </div>

              <div>
                <label className="font-bold text-slate-600 block mb-1">Subject</label>
                <select
                  value={annSubjectId}
                  onChange={(e) => setAnnSubjectId(e.target.value)}
                  className="w-full p-2.5 border border-slate-200 rounded-xl bg-white"
                >
                  <option value="">Whole class</option>
                  {assignedClasses
                    .filter((a) => a.classId === Number(annClassId))
                    .map((a) => (
                      <option key={a.subjectId} value={a.subjectId}>{a.subjectName}</option>
                    ))}
                </select>
              </div>

              <div>
                <label className="font-bold text-slate-600 block mb-1">{t('announcementTitle')}</label>
                <input
                  type="text"
                  value={annTitle}
                  onChange={(e) => setAnnTitle(e.target.value)}
                  placeholder="e.g. Unit test on Friday"
                  className="w-full p-2.5 border border-slate-200 rounded-xl"
                />
              </div>

              <div>
                <label className="font-bold text-slate-600 block mb-1">{t('announcementMessage')}</label>
                <textarea
                  rows={5}
                  value={annBody}
                  onChange={(e) => setAnnBody(e.target.value)}
                  placeholder="Write the details students need to know..."
                  className="w-full p-2.5 border border-slate-200 rounded-xl"
                />
              </div>

              <button
                type="submit"
                disabled={isPostingAnnouncement}
                className="w-full px-4 py-2.5 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 disabled:opacity-60 transition"
              >
                {isPostingAnnouncement ? 'Posting...' : `📢 ${t('postAnnouncement')}`}
              </button>
            </form>

            <div className="lg:col-span-2 space-y-3">
              {announcements.length === 0 ? (
                <div className="bg-white rounded-3xl border border-slate-200 p-8 text-center text-xs text-slate-400 shadow-xs">
                  {t('noAnnouncements')}
                </div>
              ) : (
                announcements.map((a) => (
                  <div key={a.id} className="bg-white rounded-3xl border border-slate-200 p-5 shadow-xs space-y-2">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h4 className="font-bold text-slate-900 text-sm">{a.title}</h4>
                        <div className="text-[11px] text-slate-400 mt-0.5">
                          {a.className}
                          {a.subjectName ? ` • ${a.subjectName}` : ' • Whole class'} • {a.teacherName} •{' '}
                          {new Date(a.createdAt).toLocaleString()}
                        </div>
                      </div>
                      <button
                        onClick={() => handleDeleteAnnouncement(a.id)}
                        className="px-3 py-1 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg text-[11px] font-bold transition shrink-0"
                      >
                        {t('delete')}
                      </button>
                    </div>
                    <p className="text-xs text-slate-700 leading-relaxed whitespace-pre-wrap">{a.body}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* TAB 5: STUDENT DOUBTS / Q&A */}
        {activeTab === 'doubts' && (
          <div className="space-y-4">
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-3">
              <div>
                <h3 className="font-bold text-slate-900 text-sm">{t('studentDoubtsInbox')}</h3>
                <p className="text-xs text-slate-400">{t('doubtBoardDesc')}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <select
                  value={doubtScope}
                  onChange={(e) => setDoubtScope(e.target.value)}
                  className="p-2 text-xs border border-slate-200 rounded-xl bg-white"
                >
                  <option value="mine">{t('assignedToMe')}</option>
                  <option value="all">{t('allDoubts')}</option>
                </select>
                <select
                  value={doubtFilterClassId}
                  onChange={(e) => { setDoubtFilterClassId(e.target.value); setDoubtFilterSubjectId('all'); }}
                  className="p-2 text-xs border border-slate-200 rounded-xl bg-white"
                >
                  <option value="all">{t('allClasses')}</option>
                  {doubtClasses.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
                <select
                  value={doubtFilterSubjectId}
                  onChange={(e) => setDoubtFilterSubjectId(e.target.value)}
                  className="p-2 text-xs border border-slate-200 rounded-xl bg-white"
                >
                  <option value="all">{t('allSubjects')}</option>
                  {doubtFeedSubjects.map((s) => (
                    <option key={s.id} value={s.id}>{s.label}</option>
                  ))}
                </select>
              </div>
            </div>

            {doubts.length === 0 ? (
              <div className="bg-white p-12 rounded-3xl border border-slate-200 text-center text-slate-400 text-xs shadow-xs">
                {t('noPendingDoubts')}
              </div>
            ) : (
              doubts.map((d) => (
                <div key={d.id} className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-4">
                  <div className="flex justify-between items-start">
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
                      <div className="text-[11px] text-slate-400 mt-1">
                        Asked by <span className="font-bold text-slate-700">{d.studentName}</span> ({d.className}) • {d.subjectName || 'General'} • {new Date(d.createdAt).toLocaleDateString()}
                      </div>
                      {d.assignedTeacherName && (
                        <div className="text-[10px] font-bold text-emerald-700 mt-1">
                          👩‍🏫 {t('assignedTo')}: {d.assignedTeacherName}
                        </div>
                      )}
                    </div>

                    <button
                      onClick={() => handleResolveDoubt(d.id, d.status)}
                      className={`px-3 py-1 text-[11px] font-bold rounded-lg border transition ${
                        d.status === 'resolved'
                          ? 'border-slate-200 text-slate-600 hover:bg-slate-50'
                          : 'border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                      }`}
                    >
                      {d.status === 'resolved' ? t('reopen') : t('markResolved')}
                    </button>
                  </div>

                  <div className="p-4 bg-slate-50 rounded-2xl text-xs text-slate-700 border border-slate-100">
                    {d.description}
                  </div>

                  {/* Thread Responses */}
                  {d.responses && d.responses.length > 0 && (
                    <div className="space-y-2 pl-4 border-l-2 border-slate-100">
                      {d.responses.map((resp) => (
                        <div key={resp.id} className="p-3 bg-blue-50/60 rounded-xl text-xs border border-blue-100">
                          <div className="flex justify-between text-[10px] text-blue-900 font-bold mb-1">
                            <span>{resp.responderRole === 'teacher' ? '👩‍🏫' : resp.responderRole === 'admin' ? '🛡️' : '🧑‍🎓'} {resp.responderName} ({resp.responderRole})</span>
                            <span className="text-slate-400">{new Date(resp.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                          </div>
                          <div className="text-slate-800">{resp.responseText}</div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Reply Form */}
                  <div className="flex gap-2 pt-2">
                    <input
                      type="text"
                      value={replyTexts[d.id] || ''}
                      onChange={(e) => setReplyTexts({ ...replyTexts, [d.id]: e.target.value })}
                      placeholder={t('writeReply')}
                      className="flex-1 p-2.5 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                    <button
                      onClick={() => handleSendReply(d.id)}
                      className="px-4 py-2 bg-emerald-600 text-white font-bold text-xs rounded-xl hover:bg-emerald-700 transition"
                    >
                      {t('send')}
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </main>
    </div>
  );
}