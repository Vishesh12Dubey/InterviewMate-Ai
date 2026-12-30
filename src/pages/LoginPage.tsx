import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Eye, EyeOff, Lock, Mail, ShieldCheck, Sparkles, X } from 'lucide-react';
import { Logo } from '../components/Logo';
import { useApp } from '../context/AppContext';

export const LoginPage: React.FC = () => {
  const { login, addToast } = useApp();
  const navigate = useNavigate();

  const [email, setEmail] = useState('aarav.sharma@iitd.ac.in');
  const [password, setPassword] = useState('Interview@2026');
  const [showPass, setShowPass] = useState(false);
  const [remember, setRemember] = useState(true);
  const [forgotOpen, setForgotOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(email);
    navigate('/dashboard');
  };

  return (
    <div className="grid min-h-screen bg-slate-50 lg:grid-cols-12">
      {/* Left Column: Form */}
      <div className="flex items-center justify-center px-4 py-10 sm:px-8 lg:col-span-6">
        <div className="w-full max-w-md">
          <div className="mb-8 flex items-center justify-between">
            <Link to="/">
              <Logo />
            </Link>
            <Link to="/" className="text-xs font-semibold text-slate-500 hover:text-indigo-600">
              Back to home
            </Link>
          </div>

          <div className="saas-card rounded-3xl p-7 sm:p-9">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-semibold text-indigo-700">
              <ShieldCheck className="h-3.5 w-3.5" />
              Secure Student Portal
            </div>
            <h1 className="mt-4 font-display text-2xl font-bold text-slate-900">
              Welcome back
            </h1>
            <p className="mt-1.5 text-sm text-slate-500">
              Continue your mock interviews and placement roadmap.
            </p>

            {/* Quick Demo Fill */}
            <div className="mt-5 flex items-center justify-between rounded-xl border border-indigo-100 bg-indigo-50/60 px-3.5 py-2.5">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold text-indigo-800">Demo Account Ready</p>
                <p className="truncate text-[11px] text-indigo-600">aarav.sharma@iitd.ac.in</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setEmail('aarav.sharma@iitd.ac.in');
                  setPassword('Interview@2026');
                  login('aarav.sharma@iitd.ac.in', 'Aarav Sharma');
                  navigate('/dashboard');
                }}
                className="shrink-0 rounded-lg bg-indigo-600 px-2.5 py-1.5 text-[11px] font-semibold text-white transition hover:bg-indigo-700"
              >
                One-Click Demo
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@college.edu"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-100"
                  />
                </div>
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label className="text-xs font-semibold text-slate-700">Password</label>
                  <button
                    type="button"
                    onClick={() => setForgotOpen(true)}
                    className="text-xs font-semibold text-indigo-600 hover:text-indigo-700"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type={showPass ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-10 pr-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-100"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    aria-label="Toggle password"
                  >
                    {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <label className="flex cursor-pointer items-center gap-2 text-xs text-slate-600">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                />
                Keep me signed in on this device
              </label>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl brand-gradient py-3 text-sm font-semibold text-white shadow-md shadow-indigo-500/25 transition hover:opacity-95"
              >
                Sign In to Dashboard
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            <div className="mt-6 grid grid-cols-2 gap-3 border-t border-slate-100 pt-5">
              <button
                type="button"
                onClick={() => {
                  login('aarav.sharma@iitd.ac.in', 'Aarav Sharma');
                  navigate('/dashboard');
                }}
                className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                <span className="text-indigo-600 font-bold">G</span>
                Continue with Google
              </button>
              <Link
                to="/onboarding"
                className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                <Sparkles className="h-3.5 w-3.5 text-violet-600" />
                Onboarding Preview
              </Link>
            </div>

            <p className="mt-6 text-center text-xs text-slate-500">
              New to InterviewMate AI?{' '}
              <Link to="/signup" className="font-semibold text-indigo-600 hover:text-indigo-700">
                Create a free account
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* Right Column: Visual Panel */}
      <div className="relative hidden flex-col justify-between overflow-hidden bg-slate-900 p-12 text-white lg:col-span-6 lg:flex">
        <img
          src="/images/hero-illustration.jpg"
          alt="InterviewMate AI analytics preview"
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-950/90 via-indigo-900/85 to-violet-950/95" />

        <div className="relative">
          <p className="text-xs font-semibold uppercase tracking-widest text-indigo-300">
            Smart Placement Intelligence
          </p>
          <h2 className="mt-4 max-w-md font-display text-3xl font-bold leading-snug">
            Measure what real hiring panels notice most.
          </h2>
        </div>

        <div className="relative grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-md">
            <p className="text-xs font-medium text-indigo-200">Latest Readiness Score</p>
            <p className="mt-2 font-display text-4xl font-bold text-white">86%</p>
            <p className="mt-1 text-xs font-medium text-emerald-300">↑ 89th percentile · Full-Stack</p>
          </div>
          <div className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-md">
            <p className="text-xs font-medium text-indigo-200">Communication Clarity</p>
            <p className="mt-2 font-display text-4xl font-bold text-white">90%</p>
            <p className="mt-1 text-xs font-medium text-cyan-200">Zero filler words in last STAR answer</p>
          </div>
        </div>

        <div className="relative flex items-center gap-3">
          <img
            src="/images/ai-interviewer.jpg"
            alt="Maya AI"
            className="h-11 w-11 rounded-full object-cover ring-2 ring-indigo-300/60"
          />
          <div>
            <p className="text-sm font-semibold text-white">Maya is ready for your next loop</p>
            <p className="text-xs text-indigo-200">
              System Design · React Performance · STAR Behavioral
            </p>
          </div>
        </div>
      </div>

      {/* Forgot Password Modal */}
      {forgotOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-semibold text-slate-900">Reset password</h3>
              <button
                onClick={() => setForgotOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-1.5 text-xs text-slate-500">
              Enter your registered email and we will send a secure password reset link.
            </p>
            <input
              type="email"
              value={resetEmail}
              onChange={(e) => setResetEmail(e.target.value)}
              placeholder="name@college.edu"
              className="mt-4 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-100"
            />
            <button
              onClick={() => {
                setForgotOpen(false);
                addToast({
                  title: 'Reset link sent',
                  description: `Check ${resetEmail || email} for reset instructions.`,
                  variant: 'info',
                });
              }}
              className="mt-4 w-full rounded-xl brand-gradient py-2.5 text-sm font-semibold text-white"
            >
              Send Reset Link
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
