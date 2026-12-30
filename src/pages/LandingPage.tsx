import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Sparkles,
  Mic,
  BarChart3,
  MessageSquareText,
  Map,
  ShieldCheck,
  BrainCircuit,
  CheckCircle2,
  PlayCircle,
  Star,
  ChevronRight,
  Users,
  TrendingUp,
  Award,
} from 'lucide-react';
import { Logo } from '../components/Logo';
import { COMPANY_LOGOS } from '../data/mockData';
import { useApp } from '../context/AppContext';

const FEATURES = [
  {
    icon: BrainCircuit,
    title: 'Adaptive AI Interviewer',
    desc: 'Realistic Technical, HR, and Behavioral loops tailored to your target role, difficulty, and campus syllabus.',
    accent: 'bg-indigo-50 text-indigo-600',
  },
  {
    icon: Mic,
    title: 'Voice + Text Live Studio',
    desc: 'Speak naturally using real-time speech transcription or type responses under realistic countdown timers.',
    accent: 'bg-violet-50 text-violet-600',
  },
  {
    icon: BarChart3,
    title: '5-Axis Rubric Evaluation',
    desc: 'Get instant scores on Technical Accuracy, Communication, Grammar, Vocabulary, and Answer Structure.',
    accent: 'bg-sky-50 text-sky-600',
  },
  {
    icon: MessageSquareText,
    title: 'Communication Coach',
    desc: 'Side-by-side grammar fixes, filler-word tracking, vocabulary upgrades, and executive STAR rewrites.',
    accent: 'bg-emerald-50 text-emerald-600',
  },
  {
    icon: Map,
    title: 'Personalized Roadmap',
    desc: 'Auto-generated 4-week practice plans laser-focused on your lowest-scoring skills and weak areas.',
    accent: 'bg-amber-50 text-amber-600',
  },
  {
    icon: ShieldCheck,
    title: 'Placement Analytics',
    desc: 'Monitor score velocity, benchmark against role percentiles, and track interview history over time.',
    accent: 'bg-rose-50 text-rose-600',
  },
];

const STEPS = [
  {
    step: '01',
    title: 'Build Your Profile',
    desc: 'Add your degree, technical skills, and target roles in 60 seconds during guided onboarding.',
    to: '/onboarding',
  },
  {
    step: '02',
    title: 'Configure & Start',
    desc: 'Choose Technical, HR, Behavioral, or Mixed rounds with custom difficulty and question counts.',
    to: '/setup',
  },
  {
    step: '03',
    title: 'Answer with AI',
    desc: 'Converse with Maya, your AI interviewer, via voice or text while tracking pacing live.',
    to: '/interview',
  },
  {
    step: '04',
    title: 'Evaluate & Level Up',
    desc: 'Review radar scores, polish wording in Coach Studio, and finish your personalized roadmap.',
    to: '/coach',
  },
];

const TESTIMONIALS = [
  {
    name: 'Ananya Verma',
    role: 'SDE Intern @ Atlassian · NIT Trichy',
    quote:
      'My communication score jumped from 64% to 89% in three weeks. The side-by-side STAR rewrites made my behavioral rounds effortless.',
    score: '+25% Score Jump',
  },
  {
    name: 'Rohan Kulkarni',
    role: 'Software Engineer @ Razorpay · BITS Pilani',
    quote:
      'InterviewMate AI caught filler words and missing failure-mode trade-offs I never noticed in my system design answers.',
    score: 'Placed in Round 1',
  },
  {
    name: 'Sneha Nair',
    role: 'Frontend Engineer @ Microsoft · IIIT Hyderabad',
    quote:
      'It feels like a real senior engineer is running the panel. The adaptive roadmap kept my placement prep focused instead of overwhelming.',
    score: '92% Readiness',
  },
];

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useApp();

  const handleLaunchDemo = () => {
    login();
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 border-b border-slate-100/90 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/">
            <Logo />
          </Link>

          <nav className="hidden items-center gap-6 whitespace-nowrap text-sm font-medium text-slate-600 lg:flex lg:gap-8">
            <a href="#features" className="whitespace-nowrap transition hover:text-indigo-600">
              Features
            </a>
            <a href="#how-it-works" className="whitespace-nowrap transition hover:text-indigo-600">
              How It Works
            </a>
            <a href="#testimonials" className="whitespace-nowrap transition hover:text-indigo-600">
              Stories
            </a>
            <button
              onClick={handleLaunchDemo}
              className="whitespace-nowrap transition hover:text-indigo-600"
            >
              Dashboard Demo
            </button>
          </nav>

          <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
            <Link
              to="/login"
              className="hidden whitespace-nowrap rounded-xl px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 sm:inline-flex"
            >
              Sign In
            </Link>
            <Link
              to="/signup"
              className="inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-xl brand-gradient px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 transition hover:opacity-95"
            >
              Get Started
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden soft-grid-bg pb-20 pt-14 sm:pt-20 lg:pb-28">
        <div className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-indigo-100/70 via-violet-100/50 to-sky-100/60 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-indigo-700 shadow-xs">
                <Sparkles className="h-3.5 w-3.5" />
                AI-Powered Mock Interviews for Campus Placements
              </div>

              <h1 className="font-display text-4xl font-bold leading-[1.12] tracking-tight text-slate-900 sm:text-5xl lg:text-[56px]">
                Practice Smart.{' '}
                <span className="gradient-text">Communicate Better.</span>{' '}
                Get Placement Ready.
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                InterviewMate AI simulates real Technical, HR, and Behavioral interviews, scores
                your accuracy and English fluency instantly, and builds a personalized roadmap to
                turn campus interviews into job offers.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/signup"
                  className="inline-flex items-center gap-2 rounded-2xl brand-gradient px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:-translate-y-0.5 hover:opacity-95"
                >
                  Start Free Practice
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <button
                  onClick={handleLaunchDemo}
                  className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 shadow-xs transition hover:border-indigo-200 hover:bg-indigo-50/40 hover:text-indigo-700"
                >
                  <PlayCircle className="h-4 w-4 text-indigo-600" />
                  Explore Live Prototype
                </button>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-6 text-xs font-medium text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  No credit card required
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  Voice + text feedback
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  5-axis placement rubric
                </span>
              </div>
            </div>

            {/* Right Visual Showcase */}
            <div className="relative lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl border border-indigo-100 bg-white p-3 shadow-2xl shadow-indigo-900/10">
                <div className="overflow-hidden rounded-2xl bg-indigo-50/40">
                  <img
                    src="/images/hero-illustration.jpg"
                    alt="InterviewMate AI interactive interview evaluation visual"
                    className="h-[320px] w-full object-cover sm:h-[380px]"
                  />
                </div>

                {/* Floating Evaluation Card */}
                <div className="absolute bottom-7 left-7 hidden rounded-2xl border border-white/80 bg-white/95 p-3.5 shadow-xl shadow-slate-900/10 backdrop-blur sm:block">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl brand-gradient font-display text-sm font-bold text-white">
                      86%
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-900">Placement Readiness</p>
                      <p className="text-[11px] text-emerald-600 font-medium">
                        +24% vs. baseline diagnostic
                      </p>
                    </div>
                  </div>
                </div>

                {/* Floating Interviewer Chip */}
                <div className="absolute right-7 top-7 hidden items-center gap-2.5 rounded-2xl border border-white/80 bg-white/95 px-3 py-2 shadow-xl shadow-slate-900/10 backdrop-blur sm:flex">
                  <img
                    src="/images/ai-interviewer.jpg"
                    alt="Maya AI Interviewer"
                    className="h-8 w-8 rounded-full object-cover ring-2 ring-indigo-100"
                  />
                  <div>
                    <p className="text-xs font-semibold text-slate-900">Maya · AI Lead</p>
                    <p className="flex items-center gap-1 text-[10px] font-medium text-emerald-600">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      Evaluating answer…
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Trusted Companies Bar */}
          <div className="mt-16 border-t border-slate-200/70 pt-10">
            <p className="text-center text-xs font-semibold uppercase tracking-widest text-slate-400">
              Built to prepare students for engineering & analyst interviews at
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
              {COMPANY_LOGOS.map((company) => (
                <span
                  key={company}
                  className="font-display text-lg font-semibold tracking-tight text-slate-400/90 transition hover:text-slate-600"
                >
                  {company}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Introduction Strip */}
      <section className="border-y border-slate-100 bg-slate-50/70 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Users, value: '28,000+', label: 'Students practicing monthly' },
              { icon: TrendingUp, value: '+26%', label: 'Avg. score gain in 4 weeks' },
              { icon: Award, value: '91%', label: 'Feel more confident in HR rounds' },
              { icon: Sparkles, value: '140K+', label: 'AI-evaluated mock answers' },
            ].map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="saas-card flex items-center gap-4 rounded-2xl p-5"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-display text-2xl font-bold text-slate-900">{stat.value}</p>
                    <p className="text-xs font-medium text-slate-500">{stat.label}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
              Platform Capabilities
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Everything you need to clear technical & HR rounds
            </h2>
            <p className="mt-4 text-base text-slate-600">
              Designed like a personal career coach and senior engineering mentor—combining deep
              technical rubrics with actionable English communication feedback.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => {
              const Icon = f.icon;
              return (
                <div
                  key={f.title}
                  className="saas-card saas-card-hover rounded-2xl p-6"
                >
                  <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${f.accent}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold text-slate-900">
                    {f.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="border-y border-slate-100 bg-slate-50/80 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <span className="inline-flex items-center rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700">
                How It Works
              </span>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                From signup to placement-ready in four focused steps
              </h2>
            </div>
            <Link
              to="/setup"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 transition hover:text-indigo-700"
            >
              Try the interview setup
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((item, idx) => (
              <Link
                key={item.step}
                to={item.to}
                className="group saas-card saas-card-hover relative flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-display text-xs font-bold tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-lg">
                      STEP {item.step}
                    </span>
                    {idx < STEPS.length - 1 && (
                      <ArrowRight className="hidden h-4 w-4 text-slate-300 transition group-hover:translate-x-1 group-hover:text-indigo-500 lg:block" />
                    )}
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1 text-xs font-semibold text-indigo-600">
                  Preview screen
                  <ChevronRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700">
              Student Outcomes
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Loved by ambitious students & placement cells
            </h2>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="saas-card flex flex-col justify-between rounded-2xl p-6">
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex gap-0.5 text-amber-400">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                      {t.score}
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-700">“{t.quote}”</p>
                </div>
                <div className="mt-6 border-t border-slate-100 pt-4">
                  <p className="font-display text-sm font-semibold text-slate-900">{t.name}</p>
                  <p className="text-xs text-slate-500">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl brand-gradient px-6 py-14 text-center text-white shadow-2xl shadow-indigo-500/20 sm:px-12 sm:py-16">
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/15 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-sky-300/20 blur-3xl" />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Ready to walk into your next interview with confidence?
              </h2>
              <p className="mt-4 text-base text-indigo-100">
                Create your free profile, take a 15-minute diagnostic mock loop, and unlock your
                personalized improvement roadmap today.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                <Link
                  to="/signup"
                  className="inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-3.5 text-sm font-semibold text-indigo-700 shadow-lg transition hover:-translate-y-0.5 hover:bg-indigo-50"
                >
                  Create Free Account
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <button
                  onClick={handleLaunchDemo}
                  className="inline-flex items-center gap-2 rounded-2xl border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
                >
                  Jump to Dashboard
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200/80 bg-white py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
          <Logo />
          <p className="text-xs text-slate-500">
            Practice Smart. Communicate Better. Get Placement Ready. © 2026 InterviewMate AI
          </p>
          <div className="flex items-center gap-5 text-xs font-medium text-slate-500">
            <Link to="/login" className="hover:text-indigo-600">
              Sign In
            </Link>
            <Link to="/signup" className="hover:text-indigo-600">
              Sign Up
            </Link>
            <Link to="/dashboard" className="hover:text-indigo-600">
              Dashboard
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
};
