import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

/** Landing route for a signed-in role. */
const homeForRole = (role) =>
  role === 'admin' ? '/admin' : role === 'teacher' ? '/teacher' : '/student';

/** Eye / eye-off button that sits inside a password field. */
function PasswordVisibilityToggle({ visible, onToggle, label }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={label}
      aria-pressed={visible}
      title={label}
      className="absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-r-xl text-slate-400 hover:text-slate-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.8}
        stroke="currentColor"
        className="w-[18px] h-[18px]"
        aria-hidden="true"
      >
        {visible ? (
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88"
          />
        ) : (
          <>
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
            />
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </>
        )}
      </svg>
    </button>
  );
}

export default function LoginPage() {
  const navigate = useNavigate();
  const { login, language, changeLanguage, t, user, loading } = useAuth();

  // Mode: 'login' | 'register_student' | 'verify_email' | 'accept_invite' | 'forgot_password' | 'reset_password'
  // Deep links from emails land directly on the right flow with the token prefilled
  const initialToken = new URLSearchParams(window.location.search).get('token') || '';
  const initialMode = window.location.pathname.startsWith('/accept-invite')
    ? 'accept_invite'
    : window.location.pathname.startsWith('/forgot-password')
      ? 'forgot_password'
      : window.location.pathname.startsWith('/reset-password')
      ? 'reset_password'
      : 'login';
  const [mode, setMode] = useState(initialMode);

  // Login form state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [selectedRole, setSelectedRole] = useState('student');

  // Student registration state
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [showRegPassword, setShowRegPassword] = useState(false);
  const [regClassId, setRegClassId] = useState(2);
  const [regRollNumber, setRegRollNumber] = useState('');
  const [regSection, setRegSection] = useState('A');

  // Token operations state
  const [tokenInput, setTokenInput] = useState(initialToken);
  const [newPasswordInput, setNewPasswordInput] = useState('');
  const [showInvitePassword, setShowInvitePassword] = useState(false);
  const [resendEmailInput, setResendEmailInput] = useState('');

  // Forgotten-password flow
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSent, setForgotSent] = useState(false);
  const [confirmPasswordInput, setConfirmPasswordInput] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  // 'idle' | 'checking' | 'ready' | 'invalid' | 'used' | 'expired' | 'inactive' | 'error'
  const [resetTokenState, setResetTokenState] = useState({
    status: initialToken ? 'checking' : 'idle',
    email: ''
  });

  // UI state
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Validate an emailed reset link on arrival, and strip the token from the
  // address bar immediately so it is not left in history or sent as a Referer.
  useEffect(() => {
    if (!initialToken || initialMode !== 'reset_password') return;
    window.history.replaceState({}, '', '/reset-password');

    let cancelled = false;
    (async () => {
      try {
        const res = await fetch(`/api/auth/reset-password/${encodeURIComponent(initialToken)}`);
        const data = await res.json();
        if (cancelled) return;
        if (res.ok && data.success && data.data?.valid) {
          setResetTokenState({ status: 'ready', email: data.data.email || '' });
        } else {
          setResetTokenState({ status: data.data?.reason || 'invalid', email: '' });
        }
      } catch {
        if (!cancelled) setResetTokenState({ status: 'error', email: '' });
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  // A signed-in user must never be parked on the sign-in screen. Pressing the
  // browser Back button (or reopening "/") would otherwise show the login form
  // again, where a student session could try to sign in as another account.
  useEffect(() => {
    if (loading || !user || initialToken) return;
    if (mode === 'login' || mode === 'register_student') {
      navigate(homeForRole(user.role), { replace: true });
    }
  }, [loading, user, mode, initialToken, navigate]);

  const clearMessages = () => {
    setErrorMsg('');
    setSuccessMsg('');
  };

  const handleRoleSelect = (roleKey) => {
    setSelectedRole(roleKey);
    clearMessages();
  };

  // Standard Login
  const handleLogin = async (e) => {
    e.preventDefault();
    clearMessages();
    setShowPassword(false);
    setIsLoading(true);

    try {
      const user = await login(email, password);
      // replace: the signed-out screen leaves the history stack, so Back cannot
      // return to it once the session is open.
      navigate(homeForRole(user.role), { replace: true });
    } catch (err) {
      setErrorMsg(err.message || t('invalidCreds'));
    } finally {
      setIsLoading(false);
    }
  };

  // Student Self-Registration
  const handleRegisterStudent = async (e) => {
    e.preventDefault();
    clearMessages();
    setShowRegPassword(false);
    setIsLoading(true);

    try {
      const res = await fetch('/api/auth/register/student', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: regName,
          email: regEmail,
          password: regPassword,
          classId: Number(regClassId),
          rollNumber: regRollNumber,
          section: regSection
        })
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Student registration failed');
      }

      setSuccessMsg(`Registration successful! Your email verification token is: ${data.data.verificationToken}`);
      setTokenInput(data.data.verificationToken || '');
      setMode('verify_email');
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  // Verify Email
  const handleVerifyEmail = async (e) => {
    e.preventDefault();
    clearMessages();
    setIsLoading(true);

    try {
      const res = await fetch('/api/auth/verify-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: tokenInput.trim() })
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Verification failed');
      }

      setSuccessMsg('Email verified successfully!');
      if (regEmail && regPassword) {
        // Auto-login with the freshly registered credentials
        const user = await login(regEmail, regPassword);
        navigate(homeForRole(user.role), { replace: true });
      } else {
        setEmail(regEmail || '');
        setMode('login');
        setTokenInput('');
      }
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  // Resend Email Verification
  const handleResendVerification = async (e) => {
    e.preventDefault();
    clearMessages();
    setIsLoading(true);

    try {
      const res = await fetch('/api/auth/resend-verification', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: resendEmailInput.trim() })
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to resend verification email');
      }

      setSuccessMsg(`New verification token generated: ${data.data.verificationToken}`);
      setTokenInput(data.data.verificationToken || '');
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  // Accept Invitation (teacher or student)
  const handleAcceptInvite = async (e) => {
    e.preventDefault();
    clearMessages();
    setIsLoading(true);

    try {
      const res = await fetch('/api/auth/accept-invite', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          token: tokenInput.trim(),
          password: newPasswordInput
        })
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to accept invitation');
      }

      setSuccessMsg('Account activated! You can now log in with your new password.');
      setMode('login');
      setTokenInput('');
      setNewPasswordInput('');
      setShowInvitePassword(false);
      window.history.replaceState({}, '', '/');
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  // Forgot Password Request
  const handleForgotPassword = async (e) => {
    e?.preventDefault?.();
    clearMessages();

    const address = forgotEmail.trim();
    if (!address) {
      setErrorMsg(t('emailRequired'));
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: address })
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(
          res.status === 429 ? t('tooManyRequests') : data.error || t('forgotPasswordFailed')
        );
      }

      setForgotSent(true);
      setSuccessMsg(t('resetLinkSent'));

      if (data.data?.resetToken) {
        // Local development only: SMTP could not deliver, so the API hands the
        // raw token back instead of hiding it inside an email.
        setTokenInput(data.data.resetToken);
        setResetTokenState({ status: 'ready', email: address });
        setMode('reset_password');
        window.history.replaceState({}, '', '/reset-password');
      }
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  // Reset Password Action
  const handleResetPassword = async (e) => {
    e.preventDefault();
    clearMessages();
    setShowNewPassword(false);
    setShowConfirmPassword(false);

    if (resetTokenState.status !== 'ready' || !tokenInput) {
      setResetTokenState({ status: 'invalid', email: resetTokenState.email || '' });
      setErrorMsg(t('resetLinkInvalidBody'));
      return;
    }
    if (newPasswordInput.length < 8) {
      setErrorMsg(t('passwordTooShort'));
      return;
    }
    if (newPasswordInput !== confirmPasswordInput) {
      setErrorMsg(t('passwordsDontMatch'));
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: tokenInput, newPassword: newPasswordInput })
      });
      const data = await res.json();

      if (!res.ok || !data.success) {
        const message = data.error || t('resetPasswordFailed');
        if (/expired/i.test(message)) {
          setResetTokenState({ status: 'expired', email: '' });
        } else if (/already been used/i.test(message)) {
          setResetTokenState({ status: 'used', email: '' });
        }
        throw new Error(message);
      }

      const accountEmail = data.data?.email || resetTokenState.email || '';
      // The link is spent: drop the token from memory and from the address bar.
      setTokenInput('');
      setNewPasswordInput('');
      setConfirmPasswordInput('');
      setResetTokenState({ status: 'done', email: accountEmail });
      setForgotSent(false);
      setEmail(accountEmail);
      setPassword('');
      setMode('login');
      setSuccessMsg(t('resetSuccess'));
      window.history.replaceState({}, '', '/');
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 flex flex-col justify-between font-sans">
      {/* Top Bar with Language Selector */}
      <header className="px-4 sm:px-6 py-4 flex justify-between items-center gap-2 max-w-6xl w-full mx-auto">
        <div className="flex items-center space-x-2.5">
          <div className="w-9 h-9 rounded-lg bg-blue-700 text-white flex items-center justify-center font-black text-lg shadow-sm">
            ਸ
          </div>
          <div>
            <div className="text-sm font-black text-slate-900 leading-none">
              {t('appTitle')}
            </div>
            <div className="text-[10px] text-slate-500 font-medium">
              {t('govtPunjab')}
            </div>
          </div>
        </div>

        <div className="flex bg-white/80 backdrop-blur-xs p-1 rounded-lg border border-slate-200 text-xs shadow-xs">
          <button
            type="button"
            onClick={() => changeLanguage('en')}
            className={`px-3 py-2.5 min-h-[40px] rounded font-medium transition ${
              language === 'en' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            English
          </button>
          <button
            type="button"
            onClick={() => changeLanguage('pa')}
            className={`px-3 py-2.5 min-h-[40px] rounded font-medium transition ${
              language === 'pa' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            ਪੰਜਾਬੀ
          </button>
        </div>
      </header>

      {/* Main Container Card */}
      <main className="flex-1 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-5 sm:p-10 w-full max-w-md">
          {/* Header */}
          <div className="text-center mb-6">
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">
              {mode === 'login' && t('login')}
              {mode === 'register_student' && t('studentRegistration')}
              {mode === 'verify_email' && t('verifyEmail')}
              {mode === 'accept_invite' && t('activateAccount')}
              {mode === 'forgot_password' && t('forgotPasswordTitle')}
              {mode === 'reset_password' && t('setNewPassword')}
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              {mode === 'login' && t('signInPrompt')}
              {mode === 'register_student' && 'Create your student account with personal or school email'}
              {mode === 'verify_email' && 'Enter the verification token received during registration'}
              {mode === 'accept_invite' && 'Enter your invitation token and choose a password'}
              {mode === 'forgot_password' && t('forgotPasswordPrompt')}
              {mode === 'reset_password' && t('resetPasswordPrompt')}
            </p>
          </div>

          {/* Feedback Banners */}
          {errorMsg && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl flex items-start space-x-2">
              <span className="text-sm leading-none">⚠️</span>
              <span className="flex-1">{errorMsg}</span>
            </div>
          )}
          {successMsg && (
            <div className="mb-4 p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-xl flex items-start space-x-2">
              <span className="text-sm leading-none">✅</span>
              <span className="flex-1 font-medium">{successMsg}</span>
            </div>
          )}

          {/* 1. LOGIN FORM */}
          {mode === 'login' && (
            <div>
              {/* Role selector tabs */}
              <div className="grid grid-cols-3 gap-1 bg-slate-100 p-1 rounded-xl mb-6 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => handleRoleSelect('student')}
                  className={`py-2.5 min-h-[44px] rounded-lg transition ${
                    selectedRole === 'student'
                      ? 'bg-white text-blue-700 shadow-xs'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  👨‍🎓 {t('studentRole')}
                </button>
                <button
                  type="button"
                  onClick={() => handleRoleSelect('teacher')}
                  className={`py-2.5 min-h-[44px] rounded-lg transition ${
                    selectedRole === 'teacher'
                      ? 'bg-white text-blue-700 shadow-xs'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  👩‍🏫 {t('teacherRole')}
                </button>
                <button
                  type="button"
                  onClick={() => handleRoleSelect('admin')}
                  className={`py-2.5 min-h-[44px] rounded-lg transition ${
                    selectedRole === 'admin'
                      ? 'bg-white text-blue-700 shadow-xs'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  🛡️ {t('adminRole')}
                </button>
              </div>

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {t('email')}
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@punjab.gov.in"
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition bg-slate-50/50"
                  />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1 gap-2">
                    <label className="block text-xs font-bold text-slate-700">
                      {t('password')}
                    </label>
                    <button
                      type="button"
                      onClick={() => { clearMessages(); setForgotEmail(email); setForgotSent(false); setResetTokenState({ status: 'idle', email: '' }); setMode('forgot_password'); window.history.replaceState({}, '', '/forgot-password'); }}
                      className="text-[11px] text-blue-600 hover:underline font-semibold py-2 -my-2 min-h-[36px]"
                    >
                      {t('forgotPassword')}
                    </button>
                  </div>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-3.5 pr-11 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition bg-slate-50/50"
                    />
                    <PasswordVisibilityToggle
                      visible={showPassword}
                      onToggle={() => setShowPassword((visible) => !visible)}
                      label={showPassword ? t('hidePassword') : t('showPassword')}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3.5 px-4 min-h-[48px] bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-sm font-bold rounded-xl shadow-md transition flex items-center justify-center space-x-2 cursor-pointer"
                >
                  {isLoading ? <span>{t('signingIn')}</span> : <span>{t('login')} →</span>}
                </button>
              </form>

              {/* Navigation Links */}
              <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap gap-2 justify-between text-xs font-semibold text-slate-600">
                <button
                  type="button"
                  onClick={() => { clearMessages(); setMode('register_student'); }}
                  className="text-blue-600 hover:underline py-2.5 min-h-[44px]"
                >
                  {t('newStudentRegister')}
                </button>
                <button
                  type="button"
                  onClick={() => { clearMessages(); setMode('accept_invite'); }}
                  className="text-purple-600 hover:underline py-2.5 min-h-[44px]"
                >
                  {t('teacherInvite')}
                </button>
              </div>

            </div>
          )}

          {/* 2. STUDENT SELF-REGISTRATION FORM */}
          {mode === 'register_student' && (
            <form onSubmit={handleRegisterStudent} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  placeholder="e.g. Harmanpreet Singh"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50/50"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Student Email Address</label>
                <input
                  type="email"
                  required
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  placeholder="e.g. yourname@gmail.com or school ID"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50/50"
                />
                <span className="text-[10px] text-slate-400">Personal emails (Gmail, Yahoo, etc.) and school emails are accepted</span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Class</label>
                  <select
                    value={regClassId}
                    onChange={(e) => setRegClassId(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white"
                  >
                    <option value={1}>Class 8</option>
                    <option value={2}>Class 9</option>
                    <option value={3}>Class 10</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Roll Number (Optional)</label>
                  <input
                    type="text"
                    value={regRollNumber}
                    onChange={(e) => setRegRollNumber(e.target.value)}
                    placeholder="e.g. 101 (optional)"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50/50"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Section</label>
                <select
                  value={regSection}
                  onChange={(e) => setRegSection(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white"
                >
                  <option value="A">Section A</option>
                  <option value="B">Section B</option>
                  <option value="C">Section C</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Set Password (min 8 characters)</label>
                <div className="relative">
                  <input
                    type={showRegPassword ? 'text' : 'password'}
                    required
                    minLength={8}
                    autoComplete="new-password"
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-3 pr-11 py-2 rounded-xl border border-slate-200 bg-slate-50/50"
                  />
                  <PasswordVisibilityToggle
                    visible={showRegPassword}
                    onToggle={() => setShowRegPassword((visible) => !visible)}
                    label={showRegPassword ? t('hidePassword') : t('showPassword')}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md transition cursor-pointer disabled:opacity-50 mt-2"
              >
                {isLoading ? 'Registering...' : 'Register Student Account'}
              </button>

              <div className="text-center pt-2">
                <button
                  type="button"
                  onClick={() => { clearMessages(); setMode('login'); }}
                  className="text-blue-600 hover:underline font-semibold"
                >
                  ← Back to Login
                </button>
              </div>
            </form>
          )}

          {/* 3. VERIFY EMAIL FORM */}
          {mode === 'verify_email' && (
            <form onSubmit={handleVerifyEmail} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Verification Token</label>
                <input
                  type="text"
                  required
                  value={tokenInput}
                  onChange={(e) => setTokenInput(e.target.value)}
                  placeholder="Paste 64-character token"
                  className="w-full px-3 py-2.5 font-mono text-[11px] rounded-xl border border-slate-200 bg-slate-50/50"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-md transition cursor-pointer disabled:opacity-50"
              >
                {isLoading ? 'Verifying...' : 'Verify Email Address'}
              </button>

              <div className="pt-3 border-t border-slate-100">
                <label className="block font-bold text-slate-600 mb-1">Need a new token?</label>
                <div className="flex gap-2">
                  <input
                    type="email"
                    value={resendEmailInput}
                    onChange={(e) => setResendEmailInput(e.target.value)}
                    placeholder="Enter student email"
                    className="flex-1 px-3 py-1.5 rounded-lg border border-slate-200 text-xs"
                  />
                  <button
                    type="button"
                    onClick={handleResendVerification}
                    className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 rounded-lg font-bold text-slate-700"
                  >
                    Resend
                  </button>
                </div>
              </div>

              <div className="text-center pt-2">
                <button
                  type="button"
                  onClick={() => { clearMessages(); setMode('login'); }}
                  className="text-blue-600 hover:underline font-semibold"
                >
                  ← Back to Login
                </button>
              </div>
            </form>
          )}

          {/* 4. ACCEPT INVITATION FORM (teacher or student) */}
          {mode === 'accept_invite' && (
            <form onSubmit={handleAcceptInvite} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Invitation Token</label>
                <input
                  type="text"
                  required
                  value={tokenInput}
                  onChange={(e) => setTokenInput(e.target.value)}
                  placeholder="Enter token from admin invitation"
                  className="w-full px-3 py-2 font-mono text-[11px] rounded-xl border border-slate-200 bg-slate-50/50"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Set Password (min 8 characters)</label>
                <div className="relative">
                  <input
                    type={showInvitePassword ? 'text' : 'password'}
                    required
                    minLength={8}
                    maxLength={72}
                    autoComplete="new-password"
                    value={newPasswordInput}
                    onChange={(e) => setNewPasswordInput(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-3 pr-11 py-2 rounded-xl border border-slate-200 bg-slate-50/50 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                  <PasswordVisibilityToggle
                    visible={showInvitePassword}
                    onToggle={() => setShowInvitePassword((visible) => !visible)}
                    label={showInvitePassword ? t('hidePassword') : t('showPassword')}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-2.5 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl shadow-md transition cursor-pointer disabled:opacity-50 mt-2"
              >
                {isLoading ? 'Activating...' : 'Activate Account'}
              </button>

              <div className="text-center pt-2">
                <button
                  type="button"
                  onClick={() => { clearMessages(); setMode('login'); }}
                  className="text-purple-600 hover:underline font-semibold"
                >
                  ← Back to Login
                </button>
              </div>
            </form>
          )}

          {/* 5. FORGOT PASSWORD FORM */}
          {mode === 'forgot_password' && (
            <div className="text-xs">
              {!forgotSent ? (
                <form onSubmit={handleForgotPassword} className="space-y-4" noValidate>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">{t('email')}</label>
                    <input
                      type="email"
                      required
                      autoComplete="email"
                      value={forgotEmail}
                      onChange={(e) => setForgotEmail(e.target.value)}
                      placeholder="name@punjab.gov.in"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <span className="block text-[10px] text-slate-400 mt-1">
                      {t('forgotPasswordPrompt')}
                    </span>
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md transition cursor-pointer disabled:opacity-50"
                  >
                    {isLoading ? t('sendingResetLink') : t('sendResetLink')}
                  </button>

                  <div className="text-center pt-2">
                    <button
                      type="button"
                      onClick={() => { clearMessages(); setMode('login'); }}
                      className="text-blue-600 hover:underline font-semibold"
                    >
                      ← {t('backToLogin')}
                    </button>
                  </div>
                </form>
              ) : (
                <div className="space-y-4">
                  <div className="p-3 bg-blue-50 border border-blue-100 rounded-xl text-blue-900 text-[11px] leading-relaxed">
                    <p className="font-bold mb-1">📬 {t('checkInbox')}</p>
                    <p>
                      {t('resetEmailSentTo')}{' '}
                      <strong className="break-all">{forgotEmail.trim()}</strong>
                    </p>
                    <p className="mt-1 text-blue-700">{t('resetLinkValidity')}</p>
                  </div>

                  <button
                    type="button"
                    onClick={handleForgotPassword}
                    disabled={isLoading}
                    className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-xl transition cursor-pointer disabled:opacity-50"
                  >
                    {isLoading ? t('sendingResetLink') : t('resendLink')}
                  </button>

                  <div className="text-center pt-1">
                    <button
                      type="button"
                      onClick={() => { clearMessages(); setForgotSent(false); setMode('login'); }}
                      className="text-blue-600 hover:underline font-semibold"
                    >
                      ← {t('backToLogin')}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 6. RESET PASSWORD FORM */}
          {mode === 'reset_password' && (
            <div className="text-xs">
              {resetTokenState.status === 'checking' && (
                <div className="py-10 text-center text-slate-500">
                  <div className="mx-auto mb-3 h-6 w-6 animate-spin rounded-full border-2 border-blue-500 border-t-transparent" />
                  {t('checkingResetLink')}
                </div>
              )}

              {['idle', 'invalid', 'used', 'expired', 'inactive', 'error'].includes(resetTokenState.status) && (
                <div className="space-y-4">
                  <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-amber-900 text-[11px] leading-relaxed">
                    <p className="font-bold mb-1">
                      {resetTokenState.status === 'expired' && t('resetLinkExpiredTitle')}
                      {resetTokenState.status === 'used' && t('resetLinkUsedTitle')}
                      {resetTokenState.status === 'inactive' && t('resetLinkInactiveTitle')}
                      {['idle', 'invalid', 'error'].includes(resetTokenState.status) && t('resetLinkInvalidTitle')}
                    </p>
                    <p className="mt-1">{t('resetLinkInvalidBody')}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      clearMessages();
                      setForgotSent(false);
                      setForgotEmail(resetTokenState.email || '');
                      setResetTokenState({ status: 'idle', email: '' });
                      setMode('forgot_password');
                      window.history.replaceState({}, '', '/');
                    }}
                    className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md transition cursor-pointer"
                  >
                    {t('sendResetLink')}
                  </button>

                  <div className="text-center">
                    <button
                      type="button"
                      onClick={() => { clearMessages(); setMode('login'); window.history.replaceState({}, '', '/'); }}
                      className="text-blue-600 hover:underline font-semibold"
                    >
                      ← {t('backToLogin')}
                    </button>
                  </div>
                </div>
              )}

              {resetTokenState.status === 'ready' && (
                <form onSubmit={handleResetPassword} className="space-y-3" noValidate>
                  {resetTokenState.email && (
                    <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-[11px] text-slate-600">
                      {t('resettingFor')} <strong className="break-all">{resetTokenState.email}</strong>
                    </div>
                  )}

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">{t('newPasswordLabel')}</label>
                    <div className="relative">
                      <input
                        type={showNewPassword ? 'text' : 'password'}
                        required
                        minLength={8}
                        maxLength={72}
                        autoComplete="new-password"
                        value={newPasswordInput}
                        onChange={(e) => setNewPasswordInput(e.target.value)}
                        placeholder="••••••••"
                        className="w-full pl-3 pr-11 py-2 rounded-xl border border-slate-200 bg-slate-50/50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                      <PasswordVisibilityToggle
                        visible={showNewPassword}
                        onToggle={() => setShowNewPassword((visible) => !visible)}
                        label={showNewPassword ? t('hidePassword') : t('showPassword')}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">{t('confirmPasswordLabel')}</label>
                    <div className="relative">
                      <input
                        type={showConfirmPassword ? 'text' : 'password'}
                        required
                        minLength={8}
                        maxLength={72}
                        autoComplete="new-password"
                        value={confirmPasswordInput}
                        onChange={(e) => setConfirmPasswordInput(e.target.value)}
                        placeholder="••••••••"
                        className={`w-full pl-3 pr-11 py-2 rounded-xl border bg-slate-50/50 focus:outline-none focus:ring-2 focus:border-transparent ${
                          confirmPasswordInput && confirmPasswordInput !== newPasswordInput
                            ? 'border-red-300 focus:ring-red-400'
                            : 'border-slate-200 focus:ring-blue-500'
                        }`}
                      />
                      <PasswordVisibilityToggle
                        visible={showConfirmPassword}
                        onToggle={() => setShowConfirmPassword((visible) => !visible)}
                        label={showConfirmPassword ? t('hidePassword') : t('showPassword')}
                      />
                    </div>
                    {confirmPasswordInput && confirmPasswordInput !== newPasswordInput && (
                      <span className="block text-[10px] text-red-600 mt-1">{t('passwordsDontMatch')}</span>
                    )}
                  </div>

                  <p className="text-[10px] text-slate-400">{t('passwordRule')}</p>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md transition cursor-pointer disabled:opacity-50"
                  >
                    {isLoading ? t('updatingPassword') : t('updatePasswordBtn')}
                  </button>

                  <div className="text-center pt-1">
                    <button
                      type="button"
                      onClick={() => { clearMessages(); setMode('login'); window.history.replaceState({}, '', '/'); }}
                      className="text-blue-600 hover:underline font-semibold"
                    >
                      ← {t('backToLogin')}
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}

        </div>
      </main>

      {/* Footer */}
      <footer className="text-center py-4 text-xs text-slate-400">
        <div>ShikshaSetu • Government of Punjab Department of School Education</div>
        <Link to="/privacy" className="inline-block mt-1 text-slate-500 hover:text-blue-600 hover:underline font-semibold">
          Privacy Policy
        </Link>
      </footer>
    </div>
  );
}