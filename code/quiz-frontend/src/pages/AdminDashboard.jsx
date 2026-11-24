import React, { useState, useEffect } from 'react';
import Header from '../components/Header.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function AdminDashboard() {
  const { apiFetch, t } = useAuth();

  const [activeTab, setActiveTab] = useState('stats'); // 'stats' | 'teachers' | 'students' | 'curriculum' | 'logs'
  const [stats, setStats] = useState(null);
  const [teachers, setTeachers] = useState([]);
  const [students, setStudents] = useState([]);
  const [studentSearch, setStudentSearch] = useState('');
  const [classesList, setClassesList] = useState([]);
  const [auditLogs, setAuditLogs] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);

  // Modal forms
  const [showTeacherModal, setShowTeacherModal] = useState(false);
  const [newTeacher, setNewTeacher] = useState({
    name: '',
    email: '',
    employeeId: '',
    qualification: 'B.Sc., B.Ed'
  });

  // Created teacher invitation modal
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [createdTeacherInvite, setCreatedTeacherInvite] = useState(null);
  const [tokenCopied, setTokenCopied] = useState(false);

  // Delete teacher state
  const [teacherToDelete, setTeacherToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isResending, setIsResending] = useState(false);

  // Edit teacher modal
  const [showEditTeacherModal, setShowEditTeacherModal] = useState(false);
  const [editTeacherData, setEditTeacherData] = useState({
    id: null,
    name: '',
    employeeId: '',
    qualification: ''
  });

  // Student modal
  const [showStudentModal, setShowStudentModal] = useState(false);
  const [newStudent, setNewStudent] = useState({
    name: '',
    email: '',
    classId: 1,
    rollNumber: '',
    section: 'A'
  });

  // Assign class modal
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [selectedTeacherForAssign, setSelectedTeacherForAssign] = useState(null);
  const [assignClassId, setAssignClassId] = useState(1);
  const [assignSubjectId, setAssignSubjectId] = useState(1);
  const [assignSubjects, setAssignSubjects] = useState([]);

  // Class/subject selection inside the invite (provision teacher) modal
  const [inviteClassIds, setInviteClassIds] = useState([]);
  const [inviteSubjectsByClass, setInviteSubjectsByClass] = useState({}); // classId -> subjects array (null while loading)
  const [inviteSubjectIds, setInviteSubjectIds] = useState({}); // classId -> selected subjectIds[]

  const [curriculumClassId, setCurriculumClassId] = useState(null);
  const [curriculumSubjectId, setCurriculumSubjectId] = useState(null);
  const [curriculumSubjects, setCurriculumSubjects] = useState([]);
  const [curriculumChapters, setCurriculumChapters] = useState([]);
  const [newClassName, setNewClassName] = useState('');
  const [newSubjectName, setNewSubjectName] = useState('');
  const [newChapterName, setNewChapterName] = useState('');

  const [showEditStudentModal, setShowEditStudentModal] = useState(false);
  const [editStudentData, setEditStudentData] = useState({
    id: null,
    name: '',
    classId: 1,
    rollNumber: '',
    section: 'A'
  });

  const loadData = async () => {
    setIsLoading(true);
    try {
      // 1. Stats
      const sRes = await apiFetch('/api/admin/stats');
      const sJson = await sRes.json();
      if (sJson.success) setStats(sJson.data);

      // 2. Teachers
      const tRes = await apiFetch('/api/admin/teachers');
      const tJson = await tRes.json();
      if (tJson.success) setTeachers(tJson.data);

      // 3. Students
      const stRes = await apiFetch('/api/admin/students');
      const stJson = await stRes.json();
      if (stJson.success) setStudents(stJson.data);

      // 4. Classes
      const cRes = await apiFetch('/api/classes');
      const cJson = await cRes.json();
      if (cJson.success) {
        setClassesList(cJson.data);
        if (!curriculumClassId && cJson.data.length > 0) {
          setCurriculumClassId(cJson.data[0].id);
        }
      }

      // 5. Audit Logs
      const aRes = await apiFetch('/api/admin/audit-logs?limit=50');
      const aJson = await aRes.json();
      if (aJson.success) setAuditLogs(aJson.data);
    } catch (err) {
      console.error('Failed to load admin data:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    async function loadCurriculumSubjects() {
      if (!curriculumClassId) {
        setCurriculumSubjects([]);
        setCurriculumChapters([]);
        return;
      }
      try {
        const res = await apiFetch(`/api/classes/${curriculumClassId}/subjects`);
        const json = await res.json();
        if (json.success && Array.isArray(json.data)) {
          setCurriculumSubjects(json.data);
          if (json.data.length > 0) {
            setCurriculumSubjectId(json.data[0].id);
          } else {
            setCurriculumSubjectId(null);
            setCurriculumChapters([]);
          }
        }
      } catch (err) {
        console.error('Failed to load curriculum subjects:', err);
      }
    }
    loadCurriculumSubjects();
  }, [curriculumClassId]);

  useEffect(() => {
    async function loadCurriculumChapters() {
      if (!curriculumSubjectId) {
        setCurriculumChapters([]);
        return;
      }
      try {
        const res = await apiFetch(`/api/subjects/${curriculumSubjectId}/chapters`);
        const json = await res.json();
        if (json.success && Array.isArray(json.data)) {
          setCurriculumChapters(json.data);
        }
      } catch (err) {
        console.error('Failed to load curriculum chapters:', err);
      }
    }
    loadCurriculumChapters();
  }, [curriculumSubjectId]);

  // When assignClassId changes, load available subjects
  useEffect(() => {
    async function loadSubjects() {
      if (!assignClassId) return;
      try {
        const res = await apiFetch(`/api/classes/${assignClassId}/subjects`);
        const json = await res.json();
        if (json.success && json.data.length > 0) {
          setAssignSubjects(json.data);
          setAssignSubjectId(json.data[0].id);
        }
      } catch (err) {
        console.error('Failed to load subjects for class:', err);
      }
    }
    loadSubjects();
  }, [assignClassId]);

  const handleToggleUserStatus = async (userId, currentStatus) => {
    try {
      const res = await apiFetch(`/api/admin/users/${userId}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ isActive: !currentStatus })
      });
      const json = await res.json();
      if (json.success) {
        setStatusMessage('User status updated successfully');
        loadData();
      }
    } catch (err) {
      alert(err.message);
    }
  };

  // Toggle a class inside the invite form, lazily loading its subjects
  const handleToggleInviteClass = (classId) => {
    const isSelected = inviteClassIds.includes(classId);
    if (isSelected) {
      setInviteClassIds(inviteClassIds.filter((id) => id !== classId));
      setInviteSubjectIds((prev) => {
        const next = { ...prev };
        delete next[classId];
        return next;
      });
      return;
    }
    setInviteClassIds([...inviteClassIds, classId]);
    if (!inviteSubjectsByClass[classId]) {
      setInviteSubjectsByClass((prev) => ({ ...prev, [classId]: null })); // null = loading
      apiFetch(`/api/classes/${classId}/subjects`)
        .then((res) => res.json())
        .then((json) => {
          if (json.success) {
            setInviteSubjectsByClass((prev) => ({ ...prev, [classId]: json.data }));
          }
        })
        .catch((err) => console.error('Failed to load subjects for class:', err));
    }
  };

  const handleToggleInviteSubject = (classId, subjectId) => {
    setInviteSubjectIds((prev) => {
      const current = prev[classId] || [];
      return {
        ...prev,
        [classId]: current.includes(subjectId)
          ? current.filter((id) => id !== subjectId)
          : [...current, subjectId]
      };
    });
  };

  const resetInviteAssignments = () => {
    setInviteClassIds([]);
    setInviteSubjectsByClass({});
    setInviteSubjectIds({});
  };

  const handleCreateTeacher = async (e) => {
    e.preventDefault();
    try {
      // Flatten picked class/subject pairs into the assignments array
      const assignments = [];
      inviteClassIds.forEach((classId) => {
        (inviteSubjectIds[classId] || []).forEach((subjectId) => {
          assignments.push({ classId, subjectId });
        });
      });
      if (classesList.length > 0 && assignments.length === 0) {
        alert('Please select at least one subject the teacher will take.');
        return;
      }
      const res = await apiFetch('/api/admin/teachers', {
        method: 'POST',
        body: JSON.stringify({
          ...newTeacher,
          employeeId: newTeacher.employeeId.trim() || undefined, // blank -> server auto-generates
          assignments
        })
      });
      const json = await res.json();
      if (json.success) {
        setShowTeacherModal(false);
        setCreatedTeacherInvite({
          email: newTeacher.email,
          name: newTeacher.name,
          inviteToken: json.data.inviteToken,
          inviteUrl: json.data.inviteUrl,
          inviteEmailSent: json.data.inviteEmailSent
        });
        setShowInviteModal(true);
        setNewTeacher({ name: '', email: '', employeeId: '', qualification: 'B.Sc., B.Ed' });
        resetInviteAssignments();
        setStatusMessage(
          json.data.inviteEmailSent
            ? `Teacher provisioned — invite email sent to ${newTeacher.email}`
            : 'Teacher provisioned successfully in Invited status'
        );
        loadData();
      } else {
        alert(json.error || 'Failed to create teacher');
      }
    } catch (err) {
      alert(err.message);
    }
  };

  const handleEditTeacher = async (e) => {
    e.preventDefault();
    if (!editTeacherData.id) return;
    try {
      const res = await apiFetch(`/api/admin/teachers/${editTeacherData.id}`, {
        method: 'PUT',
        body: JSON.stringify({
          name: editTeacherData.name,
          employeeId: editTeacherData.employeeId,
          qualification: editTeacherData.qualification
        })
      });
      const json = await res.json();
      if (json.success) {
        setShowEditTeacherModal(false);
        setStatusMessage('Teacher details updated successfully');
        loadData();
      } else {
        alert(json.error || 'Failed to update teacher');
      }
    } catch (err) {
      alert(err.message);
    }
  };

  const handleResendInvite = async (teacher) => {
    setIsResending(true);
    try {
      const res = await apiFetch(`/api/admin/teachers/${teacher.id}/resend-invite`, {
        method: 'POST'
      });
      const json = await res.json();
      if (json.success && json.data) {
        setCreatedTeacherInvite({
          email: teacher.email,
          name: teacher.name,
          inviteToken: json.data.inviteToken,
          inviteUrl: json.data.inviteUrl,
          inviteEmailSent: json.data.inviteEmailSent
        });
        setTokenCopied(false);
        setShowInviteModal(true);
        setStatusMessage(
          json.data.inviteEmailSent
            ? `New invitation generated and emailed to ${teacher.email}`
            : `New invitation generated for teacher "${teacher.name}".`
        );
        loadData();
      } else {
        alert(json.error || 'Failed to resend invitation');
      }
    } catch (err) {
      alert(err.message);
    } finally {
      setIsResending(false);
    }
  };

  const handleConfirmDeleteTeacher = async () => {
    if (!teacherToDelete) return;
    setIsDeleting(true);
    try {
      const res = await apiFetch(`/api/admin/teachers/${teacherToDelete.id}`, {
        method: 'DELETE'
      });
      const json = await res.json();
      if (json.success) {
        setStatusMessage(`Teacher account "${teacherToDelete.name}" was permanently deleted.`);
        setTeacherToDelete(null);
        loadData();
      } else {
        alert(json.error || 'Failed to delete teacher account');
      }
    } catch (err) {
      alert(err.message);
    } finally {
      setIsDeleting(false);
    }
  };

  const handleCreateStudent = async (e) => {
    e.preventDefault();
    try {
      const res = await apiFetch('/api/admin/students', {
        method: 'POST',
        body: JSON.stringify({
          ...newStudent,
          classId: Number(newStudent.classId)
        })
      });
      const json = await res.json();
      if (json.success) {
        setShowStudentModal(false);
        setNewStudent({
          name: '',
          email: '',
          classId: classesList[0]?.id ?? 1,
          rollNumber: '',
          section: 'A'
        });
        setCreatedTeacherInvite({
          email: newStudent.email,
          name: newStudent.name,
          inviteToken: json.data.inviteToken,
          inviteUrl: json.data.inviteUrl,
          inviteEmailSent: json.data.inviteEmailSent
        });
        setTokenCopied(false);
        setShowInviteModal(true);
        setStatusMessage(
          json.data.inviteEmailSent
            ? `Student provisioned — password setup email sent to ${newStudent.email}`
            : `Student provisioned in Invited status for ${newStudent.email}`
        );
        loadData();
      } else {
        alert(json.error || 'Failed to create student');
      }
    } catch (err) {
      alert(err.message);
    }
  };

  const handleEditStudent = async (e) => {
    e.preventDefault();
    if (!editStudentData.id) return;
    try {
      const res = await apiFetch(`/api/admin/students/${editStudentData.id}`, {
        method: 'PUT',
        body: JSON.stringify({
          name: editStudentData.name,
          classId: Number(editStudentData.classId),
          rollNumber: editStudentData.rollNumber,
          section: editStudentData.section
        })
      });
      const json = await res.json();
      if (json.success) {
        setShowEditStudentModal(false);
        setStatusMessage(t('saveChanges'));
        loadData();
      } else {
        alert(json.error || t('networkError'));
      }
    } catch (err) {
      alert(err.message);
    }
  };

  const handleCreateClass = async (e) => {
    e.preventDefault();
    if (!newClassName.trim()) return;
    try {
      const res = await apiFetch('/api/admin/classes', {
        method: 'POST',
        body: JSON.stringify({ name: newClassName.trim() })
      });
      const json = await res.json();
      if (json.success) {
        setNewClassName('');
        setStatusMessage(t('addClass'));
        loadData();
      } else {
        alert(json.error || t('networkError'));
      }
    } catch (err) {
      alert(err.message);
    }
  };

  const handleCreateSubject = async (e) => {
    e.preventDefault();
    if (!curriculumClassId || !newSubjectName.trim()) return;
    try {
      const res = await apiFetch('/api/admin/subjects', {
        method: 'POST',
        body: JSON.stringify({ classId: Number(curriculumClassId), name: newSubjectName.trim() })
      });
      const json = await res.json();
      if (json.success) {
        setNewSubjectName('');
        setStatusMessage(t('addSubject'));
        setCurriculumClassId(Number(curriculumClassId));
        const subRes = await apiFetch(`/api/classes/${curriculumClassId}/subjects`);
        const subJson = await subRes.json();
        if (subJson.success) setCurriculumSubjects(subJson.data);
      } else {
        alert(json.error || t('networkError'));
      }
    } catch (err) {
      alert(err.message);
    }
  };

  const handleCreateChapter = async (e) => {
    e.preventDefault();
    if (!curriculumSubjectId || !newChapterName.trim()) return;
    try {
      const res = await apiFetch('/api/admin/chapters', {
        method: 'POST',
        body: JSON.stringify({ subjectId: Number(curriculumSubjectId), name: newChapterName.trim() })
      });
      const json = await res.json();
      if (json.success) {
        setNewChapterName('');
        setStatusMessage(t('addChapter'));
        const chRes = await apiFetch(`/api/subjects/${curriculumSubjectId}/chapters`);
        const chJson = await chRes.json();
        if (chJson.success) setCurriculumChapters(chJson.data);
      } else {
        alert(json.error || t('networkError'));
      }
    } catch (err) {
      alert(err.message);
    }
  };

  const handleAssignClass = async (e) => {
    e.preventDefault();
    if (!selectedTeacherForAssign) return;
    try {
      const res = await apiFetch('/api/admin/assignments', {
        method: 'POST',
        body: JSON.stringify({
          teacherId: selectedTeacherForAssign.id,
          classId: Number(assignClassId),
          subjectId: Number(assignSubjectId)
        })
      });
      const json = await res.json();
      if (json.success) {
        setShowAssignModal(false);
        setStatusMessage('Class and subject assigned successfully');
        loadData();
      } else {
        alert(json.error || 'Failed to assign class');
      }
    } catch (err) {
      alert(err.message);
    }
  };

  // Student directory search: matches name, email, roll number, section or class.
  const studentQuery = studentSearch.trim().toLowerCase();
  const visibleStudents = studentQuery
    ? students.filter((student) =>
        [student.name, student.email, student.rollNumber, student.section, student.className].some(
          (field) => field?.toString().toLowerCase().includes(studentQuery)
        )
      )
    : students;

  // Top-left back button: steps up the curriculum drill-down, then back to the Stats tab.
  // At the top level there is nothing in-app to go back to — the sign-in screen is replaced
  // in history on login — so the button is not rendered at all on Stats.
  const canStepBack = activeTab !== 'stats';
  const handleBack = () => {
    if (!canStepBack) return;
    if (activeTab === 'curriculum') {
      if (curriculumSubjectId != null) return setCurriculumSubjectId(null);
      if (curriculumClassId != null) return setCurriculumClassId(null);
    }
    setActiveTab('stats');
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-8">
        {/* Top Banner */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div className="flex items-start gap-3 min-w-0">
            {canStepBack && (
              <button
                type="button"
                onClick={handleBack}
                aria-label="Go back one level"
                title="Back to previous level"
                className="mt-0.5 shrink-0 h-10 w-10 rounded-xl bg-white border border-slate-200 shadow-xs text-slate-600 hover:text-slate-900 hover:border-purple-400 hover:shadow-sm transition flex items-center justify-center text-lg font-black"
              >
                ←
              </button>
            )}

            <div className="min-w-0">
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">
                {t('adminPortal')}
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                {t('adminPortalDesc')}
              </p>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="scroll-x flex flex-nowrap md:flex-wrap w-full md:w-auto bg-white p-1 rounded-2xl border border-slate-200 shadow-xs text-xs font-bold gap-1">
            <button
              onClick={() => setActiveTab('stats')}
              className={`shrink-0 whitespace-nowrap px-4 py-2.5 min-h-[44px] rounded-xl transition ${
                activeTab === 'stats' ? 'bg-purple-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              📊 {t('platformStats')}
            </button>
            <button
              onClick={() => setActiveTab('teachers')}
              className={`shrink-0 whitespace-nowrap px-4 py-2.5 min-h-[44px] rounded-xl transition ${
                activeTab === 'teachers' ? 'bg-purple-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              👩‍🏫 {t('manageTeachers')} ({teachers.length})
            </button>
            <button
              onClick={() => setActiveTab('students')}
              className={`shrink-0 whitespace-nowrap px-4 py-2.5 min-h-[44px] rounded-xl transition ${
                activeTab === 'students' ? 'bg-purple-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              👨‍🎓 {t('manageStudents')} ({students.length})
            </button>
            <button
              onClick={() => setActiveTab('curriculum')}
              className={`shrink-0 whitespace-nowrap px-4 py-2.5 min-h-[44px] rounded-xl transition ${
                activeTab === 'curriculum' ? 'bg-purple-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              📚 {t('curriculum')}
            </button>
            <button
              onClick={() => setActiveTab('logs')}
              className={`shrink-0 whitespace-nowrap px-4 py-2.5 min-h-[44px] rounded-xl transition ${
                activeTab === 'logs' ? 'bg-purple-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              🛡️ {t('auditLogs')} ({auditLogs.length})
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

        {/* TAB 1: SYSTEM OVERVIEW / STATS */}
        {activeTab === 'stats' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
                <div className="text-2xl font-black text-blue-600">{stats?.totalStudents ?? 0}</div>
                <div className="text-xs font-bold text-slate-500 mt-1">{t('totalStudents')}</div>
                <div className="text-[10px] text-slate-400 mt-2">Classes 8, 9, 10 enrolled</div>
              </div>
              <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
                <div className="text-2xl font-black text-emerald-600">{stats?.totalTeachers ?? 0}</div>
                <div className="text-xs font-bold text-slate-500 mt-1">{t('totalTeachers')}</div>
                <div className="text-[10px] text-slate-400 mt-2">Govt-appointed faculty</div>
              </div>
              <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
                <div className="text-2xl font-black text-amber-600">{stats?.totalQuizzes ?? 0}</div>
                <div className="text-xs font-bold text-slate-500 mt-1">{t('activeQuizzes')}</div>
                <div className="text-[10px] text-slate-400 mt-2">Curriculum assessments</div>
              </div>
              <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
                <div className="text-2xl font-black text-purple-600">{stats?.totalAttempts ?? 0}</div>
                <div className="text-xs font-bold text-slate-500 mt-1">{t('totalAttempts')}</div>
                <div className="text-[10px] text-slate-400 mt-2">Submitted examinations</div>
              </div>
              <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs col-span-2 md:col-span-1">
                <div className="text-2xl font-black text-indigo-600">{stats?.activeUsers ?? 0}</div>
                <div className="text-xs font-bold text-slate-500 mt-1">{t('activeUsers')}</div>
                <div className="text-[10px] text-slate-400 mt-2">Enabled accounts</div>
              </div>
            </div>

            {/* Quick Actions Panel */}
            <div className="bg-gradient-to-r from-purple-700 to-indigo-800 rounded-3xl p-8 text-white shadow-lg flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <h3 className="text-lg font-bold">{t('administrativeOps')}</h3>
                <p className="text-xs text-purple-100 mt-1">
                  {t('administrativeOpsDesc')}
                </p>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowTeacherModal(true)}
                  className="px-4 py-2.5 bg-white text-purple-900 rounded-xl text-xs font-bold shadow-md hover:bg-purple-50 transition cursor-pointer"
                >
                  + {t('addTeacher')}
                </button>
                <button
                  onClick={() => setShowStudentModal(true)}
                  className="px-4 py-2.5 bg-purple-900/60 border border-purple-400/40 text-white rounded-xl text-xs font-bold hover:bg-purple-900 transition cursor-pointer"
                >
                  + {t('addStudent')}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: TEACHERS DIRECTORY */}
        {activeTab === 'teachers' && (
          <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <div>
                <h3 className="font-bold text-slate-900 text-sm">{t('registeredTeachers')}</h3>
                <p className="text-xs text-slate-400">{t('registeredTeachersDesc')}</p>
              </div>
              <button
                onClick={() => setShowTeacherModal(true)}
                className="px-4 py-2 bg-purple-600 text-white text-xs font-bold rounded-xl hover:bg-purple-700 transition"
              >
                + {t('addTeacher')}
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-400 uppercase tracking-wider font-bold border-b border-slate-100">
                  <tr>
                    <th className="px-6 py-3">{t('teacherRole')}</th>
                    <th className="px-6 py-3">{t('employeeId')}</th>
                    <th className="px-6 py-3">{t('qualification')}</th>
                    <th className="px-6 py-3">{t('assignedClasses')}</th>
                    <th className="px-6 py-3">{t('status')}</th>
                    <th className="px-6 py-3 text-right">{t('actions')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {teachers.map((teacher) => (
                    <tr key={teacher.id} className="hover:bg-slate-50/60">
                      <td className="px-6 py-4">
                        <div className="font-bold text-slate-900">{teacher.name}</div>
                        <div className="text-[11px] text-slate-400">{teacher.email}</div>
                      </td>
                      <td className="px-6 py-4 font-mono text-slate-600">
                        {teacher.employeeId || '—'}
                      </td>
                      <td className="px-6 py-4 text-slate-600">
                        {teacher.qualification || '—'}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-wrap gap-1">
                          {teacher.assignedClasses && teacher.assignedClasses.length > 0 ? (
                            teacher.assignedClasses.map((ac, idx) => (
                              <span
                                key={idx}
                                className="px-2 py-0.5 bg-blue-50 text-blue-700 border border-blue-100 rounded-md text-[10px] font-semibold"
                              >
                                {ac.className}: {ac.subjectName}
                              </span>
                            ))
                          ) : (
                            <span className="text-slate-400 text-[11px]">{t('noAssignments')}</span>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        {teacher.status === 'invited' && (
                          <span className="px-2 py-1 rounded-full text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
                            ✉️ Invited
                          </span>
                        )}
                        {teacher.status === 'active' && (
                          <span className="px-2 py-1 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                            ✅ Active
                          </span>
                        )}
                        {(teacher.status === 'deactivated' || (!teacher.isActive && teacher.status !== 'invited')) && (
                          <span className="px-2 py-1 rounded-full text-[10px] font-bold bg-red-50 text-red-700 border border-red-200">
                            ⛔ Deactivated
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-right space-x-1.5 whitespace-nowrap">
                        <button
                          onClick={() => {
                            setEditTeacherData({
                              id: teacher.id,
                              name: teacher.name,
                              employeeId: teacher.employeeId || '',
                              qualification: teacher.qualification || ''
                            });
                            setShowEditTeacherModal(true);
                          }}
                          className="px-2 py-1 bg-slate-100 text-slate-700 hover:bg-slate-200 rounded-lg text-[11px] font-semibold transition"
                        >
                          {t('edit')}
                        </button>
                        <button
                          onClick={() => {
                            setSelectedTeacherForAssign(teacher);
                            setShowAssignModal(true);
                          }}
                          className="px-2 py-1 bg-slate-100 text-slate-700 hover:bg-slate-200 rounded-lg text-[11px] font-semibold transition"
                        >
                          {t('assign')}
                        </button>
                        <button
                          onClick={() => handleResendInvite(teacher)}
                          disabled={isResending}
                          title="Generate and send fresh invitation token"
                          className="px-2 py-1 bg-amber-50 text-amber-700 hover:bg-amber-100 border border-amber-200 rounded-lg text-[11px] font-semibold transition"
                        >
                          ✉️ {t('resendInvite')}
                        </button>
                        <button
                          onClick={() => handleToggleUserStatus(teacher.userId, teacher.isActive)}
                          className={`px-2 py-1 rounded-lg text-[11px] font-semibold transition ${
                            teacher.isActive
                              ? 'bg-red-50 text-red-600 hover:bg-red-100'
                              : 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100'
                          }`}
                        >
                          {teacher.isActive ? t('deactivate') : t('activate')}
                        </button>
                        <button
                          onClick={() => setTeacherToDelete(teacher)}
                          title="Permanently delete teacher account"
                          className="px-2 py-1 bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200 rounded-lg text-[11px] font-semibold transition"
                        >
                          🗑️ {t('delete')}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: STUDENTS DIRECTORY */}
        {activeTab === 'students' && (
          <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs">
            <div className="p-6 border-b border-slate-100 flex flex-wrap gap-3 justify-between items-center">
              <div>
                <h3 className="font-bold text-slate-900 text-sm">{t('enrolledStudents')}</h3>
                <p className="text-xs text-slate-400">{t('enrolledStudentsDesc')}</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="relative">
                  <svg
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <input
                    type="search"
                    value={studentSearch}
                    onChange={(e) => setStudentSearch(e.target.value)}
                    placeholder={t('searchStudents')}
                    aria-label={t('searchStudents')}
                    className="w-48 sm:w-64 pl-8 pr-3 py-2 rounded-xl border border-slate-200 bg-slate-50/60 text-xs text-slate-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
                {studentSearch && (
                  <button
                    type="button"
                    onClick={() => setStudentSearch('')}
                    className="px-2.5 py-2 text-[11px] font-semibold text-slate-500 hover:text-slate-800"
                  >
                    {t('clearSearch')}
                  </button>
                )}
                <button
                  onClick={() => setShowStudentModal(true)}
                  className="px-4 py-2 bg-purple-600 text-white text-xs font-bold rounded-xl hover:bg-purple-700 transition"
                >
                  + {t('addStudent')}
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-400 uppercase tracking-wider font-bold border-b border-slate-100">
                  <tr>
                    <th className="px-6 py-3">{t('studentRole')}</th>
                    <th className="px-6 py-3">{t('className')}</th>
                    <th className="px-6 py-3">{t('rollNumber')}</th>
                    <th className="px-6 py-3">{t('section')}</th>
                    <th className="px-6 py-3">{t('status')}</th>
                    <th className="px-6 py-3 text-right">{t('actions')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {visibleStudents.map((student) => (
                    <tr key={student.id} className="hover:bg-slate-50/60">
                      <td className="px-6 py-4">
                        <div className="font-bold text-slate-900">{student.name}</div>
                        <div className="text-[11px] text-slate-400">{student.email}</div>
                      </td>
                      <td className="px-6 py-4 font-semibold text-slate-700">
                        {student.className}
                      </td>
                      <td className="px-6 py-4 font-mono text-slate-600">
                        {student.rollNumber || '—'}
                      </td>
                      <td className="px-6 py-4 text-slate-600">
                        {student.section || 'A'}
                      </td>
                      <td className="px-6 py-4">
                        {student.status === 'invited' ? (
                          <span className="px-2 py-1 rounded-full text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
                            ✉️ Invited
                          </span>
                        ) : (
                          <span
                            className={`px-2 py-1 rounded-full text-[10px] font-bold ${
                              student.isActive
                                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                : 'bg-red-50 text-red-700 border border-red-200'
                            }`}
                          >
                            {student.isActive ? t('active') : t('inactive')}
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-right space-x-1.5">
                        <button
                          onClick={() => {
                            setEditStudentData({
                              id: student.id,
                              name: student.name,
                              classId: student.classId || classesList[0]?.id || 1,
                              rollNumber: student.rollNumber || '',
                              section: student.section || 'A'
                            });
                            setShowEditStudentModal(true);
                          }}
                          className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200"
                        >
                          {t('edit')}
                        </button>
                        <button
                          onClick={() => handleToggleUserStatus(student.userId, student.isActive)}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition ${
                            student.isActive
                              ? 'bg-red-50 text-red-600 hover:bg-red-100'
                              : 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100'
                          }`}
                        >
                          {student.isActive ? t('deactivate') : t('activate')}
                        </button>
                      </td>
                    </tr>
                  ))}
                  {visibleStudents.length === 0 && (
                    <tr>
                      <td colSpan={6} className="px-6 py-10 text-center text-slate-400">
                        {t('noStudentsMatch')}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'curriculum' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-4">
              <h3 className="font-bold text-slate-900 text-sm">{t('addClass')}</h3>
              <form onSubmit={handleCreateClass} className="space-y-3 text-xs">
                <input
                  type="text"
                  value={newClassName}
                  onChange={(e) => setNewClassName(e.target.value)}
                  placeholder={t('className')}
                  className="w-full p-2.5 border border-slate-200 rounded-xl"
                />
                <button type="submit" className="w-full py-2.5 bg-purple-600 text-white font-bold rounded-xl">
                  {t('addClass')}
                </button>
              </form>
              <div className="space-y-1.5 pt-2">
                {classesList.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setCurriculumClassId(c.id)}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold ${
                      curriculumClassId === c.id ? 'bg-purple-50 text-purple-800 border border-purple-200' : 'hover:bg-slate-50'
                    }`}
                  >
                    {c.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-4">
              <h3 className="font-bold text-slate-900 text-sm">{t('addSubject')}</h3>
              <form onSubmit={handleCreateSubject} className="space-y-3 text-xs">
                <input
                  type="text"
                  value={newSubjectName}
                  onChange={(e) => setNewSubjectName(e.target.value)}
                  placeholder={t('subjectName')}
                  className="w-full p-2.5 border border-slate-200 rounded-xl"
                />
                <button type="submit" className="w-full py-2.5 bg-purple-600 text-white font-bold rounded-xl">
                  {t('addSubject')}
                </button>
              </form>
              <div className="space-y-1.5 pt-2">
                {curriculumSubjects.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setCurriculumSubjectId(s.id)}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold ${
                      curriculumSubjectId === s.id ? 'bg-purple-50 text-purple-800 border border-purple-200' : 'hover:bg-slate-50'
                    }`}
                  >
                    {s.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-4">
              <h3 className="font-bold text-slate-900 text-sm">{t('addChapter')}</h3>
              <form onSubmit={handleCreateChapter} className="space-y-3 text-xs">
                <input
                  type="text"
                  value={newChapterName}
                  onChange={(e) => setNewChapterName(e.target.value)}
                  placeholder={t('chapterName')}
                  className="w-full p-2.5 border border-slate-200 rounded-xl"
                />
                <button type="submit" className="w-full py-2.5 bg-purple-600 text-white font-bold rounded-xl">
                  {t('addChapter')}
                </button>
              </form>
              <div className="space-y-1.5 pt-2 text-xs">
                {curriculumChapters.length === 0 ? (
                  <p className="text-slate-400">{t('noChapters')}</p>
                ) : (
                  curriculumChapters.map((ch) => (
                    <div key={ch.id} className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-100 font-semibold">
                      {ch.name}
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: AUDIT LOGS */}
        {activeTab === 'logs' && (
          <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs">
            <div className="p-6 border-b border-slate-100">
              <h3 className="font-bold text-slate-900 text-sm">{t('systemAuditTrail')}</h3>
              <p className="text-xs text-slate-400">{t('auditTrailDesc')}</p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-400 uppercase tracking-wider font-bold border-b border-slate-100">
                  <tr>
                    <th className="px-6 py-3">{t('timestamp')}</th>
                    <th className="px-6 py-3">{t('action')}</th>
                    <th className="px-6 py-3">{t('actorUser')}</th>
                    <th className="px-6 py-3">{t('resource')}</th>
                    <th className="px-6 py-3">{t('ipAddress')}</th>
                    <th className="px-6 py-3">{t('metadata')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {auditLogs.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-6 py-8 text-center text-slate-400">
                        {t('noAuditLogs')}
                      </td>
                    </tr>
                  ) : (
                    auditLogs.map((log) => (
                      <tr key={log.id} className="hover:bg-slate-50/60 font-mono text-[11px]">
                        <td className="px-6 py-3 text-slate-500 whitespace-nowrap">
                          {new Date(log.createdAt).toLocaleString()}
                        </td>
                        <td className="px-6 py-3">
                          <span className="px-2 py-0.5 rounded bg-purple-50 text-purple-700 font-bold border border-purple-100">
                            {log.action}
                          </span>
                        </td>
                        <td className="px-6 py-3 text-slate-700">
                          {log.userName ? `${log.userName} (${log.userEmail})` : 'System / Guest'}
                        </td>
                        <td className="px-6 py-3 text-slate-600">
                          {log.resourceType || '—'} {log.resourceId ? `#${log.resourceId}` : ''}
                        </td>
                        <td className="px-6 py-3 text-slate-500">
                          {log.ipAddress || '127.0.0.1'}
                        </td>
                        <td className="px-6 py-3 text-slate-500 max-w-xs truncate">
                          {log.details ? JSON.stringify(log.details) : '—'}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      {/* MODAL: PROVISION TEACHER */}
      {showTeacherModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-100 max-h-[85vh] overflow-y-auto">
            <h3 className="text-base font-bold text-slate-900 mb-1">{t('addTeacher')}</h3>
            <p className="text-xs text-slate-400 mb-4">
              {t('provisionTeacherDesc')}
            </p>
            <form onSubmit={handleCreateTeacher} className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-600 block mb-1">
                  {t('fullName')} <span className="text-rose-500" aria-hidden="true">*</span>
                </label>
                <input
                  type="text"
                  required
                  minLength={2}
                  maxLength={100}
                  pattern="[A-Za-z][A-Za-z .'-]*"
                  title="Letters, spaces, dots, hyphens and apostrophes only"
                  value={newTeacher.name}
                  onChange={(e) => setNewTeacher({ ...newTeacher, name: e.target.value })}
                  placeholder="e.g. Jaswinder Kaur"
                  className="w-full p-2.5 border border-slate-200 rounded-xl"
                />
              </div>
              <div>
                <label className="font-bold text-slate-600 block mb-1">
                  {t('officialEmail')} <span className="text-rose-500" aria-hidden="true">*</span>
                </label>
                <input
                  type="email"
                  required
                  maxLength={120}
                  value={newTeacher.email}
                  onChange={(e) => setNewTeacher({ ...newTeacher, email: e.target.value })}
                  placeholder="e.g. jaswinder.math@punjab.gov.in"
                  className="w-full p-2.5 border border-slate-200 rounded-xl"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-bold text-slate-600 block mb-1">Employee ID (optional)</label>
                  <input
                    type="text"
                    minLength={2}
                    maxLength={20}
                    pattern="[A-Za-z0-9-]{2,20}"
                    title="Letters, digits and hyphens only, 2-20 characters"
                    value={newTeacher.employeeId}
                    onChange={(e) =>
                      setNewTeacher({ ...newTeacher, employeeId: e.target.value.replace(/[^A-Za-z0-9-]/g, '').toUpperCase().slice(0, 20) })
                    }
                    placeholder="PUN-T-2026 or leave blank"
                    className="w-full p-2.5 border border-slate-200 rounded-xl"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-600 block mb-1">Qualification</label>
                  <input
                    type="text"
                    maxLength={100}
                    value={newTeacher.qualification}
                    onChange={(e) => setNewTeacher({ ...newTeacher, qualification: e.target.value })}
                    className="w-full p-2.5 border border-slate-200 rounded-xl"
                  />
                </div>
              </div>
              <div className="border-t border-slate-100 pt-3">
                <label className="font-bold text-slate-600 block mb-1">
                  Classes & Subjects Taught <span className="text-rose-500" aria-hidden="true">*</span>
                </label>
                <p className="text-[11px] text-slate-400 mb-2">
                  Select the classes this teacher is invited for, then tick every subject they will take (multiple allowed).
                </p>
                {classesList.length === 0 ? (
                  <p className="text-[11px] text-amber-700 bg-amber-50 border border-amber-200 rounded-xl p-2.5">
                    No classes found. Add classes and subjects in the Curriculum tab first.
                  </p>
                ) : (
                  <div className="space-y-2">
                    <div className="flex flex-wrap gap-1.5">
                      {classesList.map((c) => {
                        const active = inviteClassIds.includes(c.id);
                        return (
                          <button
                            key={c.id}
                            type="button"
                            onClick={() => handleToggleInviteClass(c.id)}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition ${
                              active
                                ? 'bg-purple-600 text-white border-purple-600'
                                : 'bg-white text-slate-600 border-slate-200 hover:border-purple-300'
                            }`}
                          >
                            {c.name}
                          </button>
                        );
                      })}
                    </div>
                    {inviteClassIds.map((classId) => {
                      const cls = classesList.find((c) => c.id === classId);
                      const subjects = inviteSubjectsByClass[classId];
                      return (
                        <div key={classId} className="p-2.5 bg-slate-50 border border-slate-100 rounded-xl">
                          <div className="font-bold text-slate-700 mb-1.5">{cls?.name}</div>
                          {subjects === null || subjects === undefined ? (
                            <p className="text-slate-400">Loading subjects…</p>
                          ) : subjects.length === 0 ? (
                            <p className="text-slate-400">No subjects added to this class yet.</p>
                          ) : (
                            <div className="flex flex-wrap gap-1.5">
                              {subjects.map((s) => {
                                const checked = (inviteSubjectIds[classId] || []).includes(s.id);
                                return (
                                  <label
                                    key={s.id}
                                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold border cursor-pointer transition ${
                                      checked
                                        ? 'bg-indigo-50 text-indigo-700 border-indigo-300'
                                        : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-300'
                                    }`}
                                  >
                                    <input
                                      type="checkbox"
                                      checked={checked}
                                      onChange={() => handleToggleInviteSubject(classId, s.id)}
                                      className="accent-indigo-600"
                                    />
                                    {s.name}
                                  </label>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
              <div className="flex gap-2 justify-end pt-3">
                <button
                  type="button"
                  onClick={() => { resetInviteAssignments(); setShowTeacherModal(false); }}
                  className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-xl font-bold"
                >
                  {t('cancel')}
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-purple-600 text-white font-bold rounded-xl hover:bg-purple-700"
                >
                  {t('provisionGenerateInvite')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: TEACHER INVITATION TOKEN DISPLAY */}
      {showInviteModal && createdTeacherInvite && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100 text-xs">
            <h3 className="text-base font-bold text-slate-900 mb-1">✉️ {t('teacherInviteTokenTitle')}</h3>
            <p className="text-slate-500 mb-4">
              Invitation for <span className="font-bold">{createdTeacherInvite.name}</span> ({createdTeacherInvite.email}):
            </p>

            {createdTeacherInvite.inviteEmailSent ? (
              <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-700 text-[11px] mb-4">
                📧 {t('inviteEmailSentDesc')} <span className="font-bold">{createdTeacherInvite.email}</span>
              </div>
            ) : (
              <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-amber-700 text-[11px] mb-4">
                ⚠️ {t('inviteEmailManualDesc')}
              </div>
            )}

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 mb-4 space-y-2">
              <label className="font-bold text-slate-700 block">{t('singleUseInviteNotice')}:</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  readOnly
                  value={createdTeacherInvite.inviteToken || ''}
                  className="w-full p-2 font-mono text-[11px] bg-white border border-slate-200 rounded-lg select-all"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (createdTeacherInvite.inviteToken) {
                      navigator.clipboard.writeText(createdTeacherInvite.inviteToken);
                      setTokenCopied(true);
                      setTimeout(() => setTokenCopied(false), 2500);
                    }
                  }}
                  className="px-3 py-1.5 bg-slate-800 text-white font-bold rounded-lg text-[11px] hover:bg-slate-900 transition shrink-0"
                >
                  {tokenCopied ? '✓ ' + t('copied') : t('copy')}
                </button>
              </div>
            </div>

            <p className="text-[11px] text-slate-400 mb-4">
              {t('teacherInviteInstructions')}
            </p>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setShowInviteModal(false)}
                className="px-4 py-2 bg-purple-600 text-white font-bold rounded-xl hover:bg-purple-700"
              >
                {t('done')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: CONFIRM DELETE TEACHER */}
      {teacherToDelete && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-rose-100 text-xs">
            <div className="w-12 h-12 bg-rose-50 border border-rose-200 text-rose-600 rounded-2xl flex items-center justify-center text-xl mb-4">
              ⚠️
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-1">{t('deleteTeacherModalTitle')}</h3>
            <p className="text-slate-600 mb-4 leading-relaxed">
              Are you sure you want to permanently delete teacher <span className="font-bold text-slate-900">{teacherToDelete.name}</span> (<span className="font-mono text-slate-700">{teacherToDelete.email}</span>)?
            </p>
            <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-[11px] mb-5">
              <strong>Warning:</strong> All assigned classes for this teacher will be unassigned and login credentials will be permanently removed. This action cannot be undone.
            </div>
            <div className="flex gap-2 justify-end">
              <button
                type="button"
                disabled={isDeleting}
                onClick={() => setTeacherToDelete(null)}
                className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-xl font-bold transition"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={isDeleting}
                onClick={handleConfirmDeleteTeacher}
                className="px-4 py-2 bg-rose-600 text-white font-bold rounded-xl hover:bg-rose-700 transition flex items-center gap-1.5 shadow-sm"
              >
                {isDeleting ? 'Deleting...' : 'Yes, Delete Account'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: EDIT TEACHER */}
      {showEditTeacherModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100 text-xs">
            <h3 className="text-base font-bold text-slate-900 mb-1">Edit Teacher Details</h3>
            <p className="text-slate-400 mb-4">Update government faculty profile attributes</p>
            <form onSubmit={handleEditTeacher} className="space-y-3">
              <div>
                <label className="font-bold text-slate-600 block mb-1">{t('fullName')}</label>
                <input
                  type="text"
                  required
                  value={editTeacherData.name}
                  onChange={(e) => setEditTeacherData({ ...editTeacherData, name: e.target.value })}
                  className="w-full p-2.5 border border-slate-200 rounded-xl"
                />
              </div>
              <div>
                <label className="font-bold text-slate-600 block mb-1">Employee ID</label>
                <input
                  type="text"
                  value={editTeacherData.employeeId}
                  onChange={(e) => setEditTeacherData({ ...editTeacherData, employeeId: e.target.value })}
                  className="w-full p-2.5 border border-slate-200 rounded-xl"
                />
              </div>
              <div>
                <label className="font-bold text-slate-600 block mb-1">Qualification</label>
                <input
                  type="text"
                  value={editTeacherData.qualification}
                  onChange={(e) => setEditTeacherData({ ...editTeacherData, qualification: e.target.value })}
                  className="w-full p-2.5 border border-slate-200 rounded-xl"
                />
              </div>
              <div className="flex gap-2 justify-end pt-3">
                <button
                  type="button"
                  onClick={() => setShowEditTeacherModal(false)}
                  className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-xl font-bold"
                >
                  {t('cancel')}
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-purple-600 text-white font-bold rounded-xl hover:bg-purple-700"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: PROVISION STUDENT */}
      {showStudentModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100">
            <h3 className="text-base font-bold text-slate-900 mb-1">{t('addStudent')}</h3>
            <p className="text-xs text-slate-400 mb-4">Enroll a student into Class 8, 9, or 10</p>
            <form onSubmit={handleCreateStudent} className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-600 block mb-1">
                  {t('fullName')} <span className="text-rose-500" aria-hidden="true">*</span>
                </label>
                <input
                  type="text"
                  required
                  minLength={2}
                  maxLength={100}
                  pattern="[A-Za-z][A-Za-z .'-]*"
                  title="Letters, spaces, dots, hyphens and apostrophes only"
                  value={newStudent.name}
                  onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })}
                  placeholder="e.g. Amanpreet Singh"
                  className="w-full p-2.5 border border-slate-200 rounded-xl"
                />
              </div>
              <div>
                <label className="font-bold text-slate-600 block mb-1">
                  Student Email <span className="text-rose-500" aria-hidden="true">*</span>
                </label>
                <input
                  type="email"
                  required
                  maxLength={120}
                  value={newStudent.email}
                  onChange={(e) => setNewStudent({ ...newStudent, email: e.target.value })}
                  placeholder="e.g. amanpreet.class8@punjab.gov.in"
                  className="w-full p-2.5 border border-slate-200 rounded-xl"
                />
              </div>
              <p className="text-[11px] text-blue-800 bg-blue-50 border border-blue-100 rounded-xl p-2.5 leading-relaxed">
                The student sets their own password: a single-use setup link is emailed to this address.
              </p>
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="font-bold text-slate-600 block mb-1">
                    Enrolled Class <span className="text-rose-500" aria-hidden="true">*</span>
                  </label>
                  <select
                    value={newStudent.classId}
                    onChange={(e) => setNewStudent({ ...newStudent, classId: Number(e.target.value) })}
                    className="w-full p-2.5 border border-slate-200 rounded-xl bg-white"
                  >
                    {classesList.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="font-bold text-slate-600 block mb-1">
                    Roll No <span className="text-rose-500" aria-hidden="true">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    inputMode="numeric"
                    pattern="[0-9]{1,10}"
                    maxLength={10}
                    title="Digits only, up to 10 digits"
                    value={newStudent.rollNumber}
                    onChange={(e) =>
                      setNewStudent({ ...newStudent, rollNumber: e.target.value.replace(/\D/g, '').slice(0, 10) })
                    }
                    placeholder="101"
                    className="w-full p-2.5 border border-slate-200 rounded-xl"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-600 block mb-1">
                    Section <span className="text-rose-500" aria-hidden="true">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={1}
                    pattern="[A-Za-z]"
                    title="A single letter, e.g. A"
                    value={newStudent.section}
                    onChange={(e) =>
                      setNewStudent({ ...newStudent, section: e.target.value.replace(/[^A-Za-z]/g, '').slice(0, 1).toUpperCase() })
                    }
                    placeholder="A"
                    className="w-full p-2.5 border border-slate-200 rounded-xl"
                  />
                </div>
              </div>
              <div className="flex gap-2 justify-end pt-3">
                <button
                  type="button"
                  onClick={() => setShowStudentModal(false)}
                  className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-xl font-bold"
                >
                  {t('cancel')}
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-purple-600 text-white font-bold rounded-xl hover:bg-purple-700"
                >
                  Enroll Student
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showEditStudentModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100">
            <h3 className="text-base font-bold text-slate-900 mb-1">{t('editStudent')}</h3>
            <form onSubmit={handleEditStudent} className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-600 block mb-1">{t('studentCol')}</label>
                <input
                  type="text"
                  required
                  value={editStudentData.name}
                  onChange={(e) => setEditStudentData({ ...editStudentData, name: e.target.value })}
                  className="w-full p-2.5 border border-slate-200 rounded-xl"
                />
              </div>
              <div>
                <label className="font-bold text-slate-600 block mb-1">{t('enrolledClass') || t('className')}</label>
                <select
                  value={editStudentData.classId}
                  onChange={(e) => setEditStudentData({ ...editStudentData, classId: Number(e.target.value) })}
                  className="w-full p-2.5 border border-slate-200 rounded-xl bg-white"
                >
                  {classesList.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-bold text-slate-600 block mb-1">{t('rollNumber')}</label>
                  <input
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]{1,10}"
                    maxLength={10}
                    title="Digits only, up to 10 digits"
                    value={editStudentData.rollNumber}
                    onChange={(e) =>
                      setEditStudentData({
                        ...editStudentData,
                        rollNumber: e.target.value.replace(/\D/g, '').slice(0, 10)
                      })
                    }
                    className="w-full p-2.5 border border-slate-200 rounded-xl"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-600 block mb-1">{t('section')}</label>
                  <input
                    type="text"
                    value={editStudentData.section}
                    onChange={(e) => setEditStudentData({ ...editStudentData, section: e.target.value })}
                    className="w-full p-2.5 border border-slate-200 rounded-xl"
                  />
                </div>
              </div>
              <div className="flex gap-2 justify-end pt-3">
                <button type="button" onClick={() => setShowEditStudentModal(false)} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-xl font-bold">
                  {t('cancel')}
                </button>
                <button type="submit" className="px-4 py-2 bg-purple-600 text-white font-bold rounded-xl hover:bg-purple-700">
                  {t('saveChanges')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: ASSIGN CLASS TO TEACHER */}
      {showAssignModal && selectedTeacherForAssign && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100">
            <h3 className="text-base font-bold text-slate-900 mb-1">Assign Class & Subject</h3>
            <p className="text-xs text-slate-400 mb-4">
              Allocate teaching responsibility for <span className="font-bold text-slate-700">{selectedTeacherForAssign.name}</span>
            </p>
            <form onSubmit={handleAssignClass} className="space-y-4 text-xs">
              <div>
                <label className="font-bold text-slate-600 block mb-1">Select Class</label>
                <select
                  value={assignClassId}
                  onChange={(e) => setAssignClassId(Number(e.target.value))}
                  className="w-full p-2.5 border border-slate-200 rounded-xl bg-white"
                >
                  {classesList.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="font-bold text-slate-600 block mb-1">Select Subject</label>
                <select
                  value={assignSubjectId}
                  onChange={(e) => setAssignSubjectId(Number(e.target.value))}
                  className="w-full p-2.5 border border-slate-200 rounded-xl bg-white"
                >
                  {assignSubjects.map((s) => (
                    <option key={s.id} value={s.id}>{s.name}</option>
                  ))}
                </select>
              </div>
              <div className="flex gap-2 justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setShowAssignModal(false)}
                  className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-xl font-bold"
                >
                  {t('cancel')}
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-purple-600 text-white font-bold rounded-xl hover:bg-purple-700"
                >
                  Assign Responsibility
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
