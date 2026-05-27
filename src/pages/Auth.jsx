import { Globe2, GraduationCap, Mail, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Logo from '../components/layout/Logo.jsx';
import Button from '../components/ui/Button.jsx';
import { useAuth } from '../hooks/useAuth.js';

export default function Auth() {
  const [mode, setMode] = useState('signup');
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    classLevel: 'Class 9',
    languagePreference: 'Hindi + English'
  });
  const { login, register, googleLogin, hasFirebaseConfig } = useAuth();
  const navigate = useNavigate();

  function updateField(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    try {
      if (mode === 'signup') await register(form);
      else await login(form);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleGoogle() {
    setError('');
    try {
      await googleLogin();
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="neo-bg grid min-h-screen text-[#111111] lg:grid-cols-[0.95fr_1.05fr]">
      <div className="page-pad relative flex min-h-[42vh] items-center overflow-hidden border-b-2 border-[#111111] bg-[#bfe5df] lg:border-b-0 lg:border-r-2">
        <div className="mx-auto max-w-xl py-12">
          <Logo />
          <h1 className="mt-10 text-4xl font-extrabold leading-tight sm:text-5xl">Your first step into technology should feel calm.</h1>
          <p className="mt-5 text-lg leading-8 text-white/68">
            Create a student profile, choose language support, and begin with guided lessons made for complete beginners.
          </p>
          <div className="mt-8 grid gap-3">
            {['Beginner onboarding flow', 'Role-based student/admin profiles', 'Firebase Auth + Firestore ready'].map((item) => (
              <div key={item} className="flex items-center gap-3 text-sm font-bold text-white/72">
                <ShieldCheck className="h-4 w-4 text-mint" />
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="page-pad flex items-center justify-center py-10">
        <form onSubmit={handleSubmit} className="glass w-full max-w-md rounded-2xl p-5 sm:p-7">
          <div className="mb-6 flex rounded-lg bg-white/8 p-1">
            {['signup', 'login'].map((item) => (
              <button
                type="button"
                key={item}
                onClick={() => setMode(item)}
                className={`flex-1 rounded-md px-4 py-3 text-sm font-bold capitalize transition ${mode === item ? 'bg-mint text-ink' : 'text-white/62'}`}
              >
                {item}
              </button>
            ))}
          </div>
          {!hasFirebaseConfig ? (
            <div className="mb-5 rounded-lg border border-amber/25 bg-amber/10 p-3 text-sm leading-6 text-amber">
              Demo mode is active. Add Firebase values to `.env` to enable real authentication.
            </div>
          ) : null}
          {mode === 'signup' ? (
            <>
              <label className="mb-4 block">
                <span className="mb-2 block text-sm font-bold text-white/72">Student name</span>
                <input className="focus-ring w-full rounded-lg border border-white/10 bg-white/8 px-4 py-3 text-white" name="name" value={form.name} onChange={updateField} required />
              </label>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-sm font-bold text-white/72">Class</span>
                  <select className="focus-ring w-full rounded-lg border border-white/10 bg-white/8 px-4 py-3 text-white" name="classLevel" value={form.classLevel} onChange={updateField}>
                    {['Class 9', 'Class 10', 'Class 11', 'Class 12', 'College', 'Other'].map((item) => <option key={item}>{item}</option>)}
                  </select>
                </label>
                <label className="block">
                  <span className="mb-2 block text-sm font-bold text-white/72">Language</span>
                  <select className="focus-ring w-full rounded-lg border border-white/10 bg-white/8 px-4 py-3 text-white" name="languagePreference" value={form.languagePreference} onChange={updateField}>
                    {['Hindi + English', 'Simple English', 'Hindi first'].map((item) => <option key={item}>{item}</option>)}
                  </select>
                </label>
              </div>
            </>
          ) : null}
          <label className="my-4 block">
            <span className="mb-2 block text-sm font-bold text-white/72">Email</span>
            <input className="focus-ring w-full rounded-lg border border-white/10 bg-white/8 px-4 py-3 text-white" name="email" type="email" value={form.email} onChange={updateField} required />
          </label>
          <label className="mb-5 block">
            <span className="mb-2 block text-sm font-bold text-white/72">Password</span>
            <input className="focus-ring w-full rounded-lg border border-white/10 bg-white/8 px-4 py-3 text-white" name="password" type="password" value={form.password} onChange={updateField} required minLength={6} />
          </label>
          {error ? <p className="mb-4 rounded-lg bg-coral/10 p-3 text-sm text-coral">{error}</p> : null}
          <Button type="submit" className="w-full" icon={mode === 'signup' ? GraduationCap : Mail}>
            {mode === 'signup' ? 'Create profile' : 'Login'}
          </Button>
          <Button type="button" variant="secondary" className="mt-3 w-full" icon={Globe2} onClick={handleGoogle}>
            Continue with Google
          </Button>
          <Link to="/" className="mt-5 block text-center text-sm font-semibold text-white/58 hover:text-white">
            Back to landing page
          </Link>
        </form>
      </div>
    </div>
  );
}
