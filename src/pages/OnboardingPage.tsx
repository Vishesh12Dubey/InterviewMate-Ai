import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  GraduationCap,
  Code2,
  Briefcase,
  CheckCircle2,
  Plus,
  X,
  Sparkles,
} from 'lucide-react';
import { Logo } from '../components/Logo';
import { useApp } from '../context/AppContext';

const SKILL_SUGGESTIONS = [
  'Data Structures & Algorithms',
  'React & TypeScript',
  'Node.js & Express',
  'Python',
  'Java',
  'C++',
  'PostgreSQL & Redis',
  'System Design Basics',
  'REST & GraphQL APIs',
  'Machine Learning',
  'Docker & Git',
  'Public Speaking',
];

const ROLE_OPTIONS = [
  'Software Development Engineer (Full-Stack)',
  'Frontend Engineer (React / TypeScript)',
  'Backend Engineer (Node / Java / Python)',
  'Data Analyst / Data Scientist',
  'Product Management Intern',
  'Cloud & DevOps Engineer',
];

const COMPANY_OPTIONS = ['Google', 'Microsoft', 'Atlassian', 'Amazon', 'Razorpay', 'Stripe', 'Adobe', 'Flipkart'];

export const OnboardingPage: React.FC = () => {
  const { user, updateProfile, addToast } = useApp();
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [university, setUniversity] = useState(user.university);
  const [degree, setDegree] = useState(user.degree);
  const [branch, setBranch] = useState(user.branch);
  const [graduationYear, setGraduationYear] = useState(user.graduationYear);
  const [cgpa, setCgpa] = useState(user.cgpa);

  const [selectedSkills, setSelectedSkills] = useState<string[]>(user.skills.map((s) => s.name));
  const [customSkill, setCustomSkill] = useState('');

  const [targetRole, setTargetRole] = useState(user.targetRole);
  const [experienceLevel, setExperienceLevel] = useState(user.experienceLevel);
  const [preferredCompanies, setPreferredCompanies] = useState<string[]>(user.preferredCompanies);
  const [weeklyGoalHours, setWeeklyGoalHours] = useState(user.weeklyGoalHours);

  const toggleSkill = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const addCustomSkill = () => {
    const trimmed = customSkill.trim();
    if (!trimmed) return;
    if (!selectedSkills.includes(trimmed)) {
      setSelectedSkills((prev) => [...prev, trimmed]);
    }
    setCustomSkill('');
  };

  const toggleCompany = (company: string) => {
    setPreferredCompanies((prev) =>
      prev.includes(company) ? prev.filter((c) => c !== company) : [...prev, company]
    );
  };

  const handleFinish = () => {
    updateProfile({
      university,
      degree,
      branch,
      graduationYear,
      cgpa,
      skills: selectedSkills.map((name) => ({
        name,
        level: user.skills.find((s) => s.name === name)?.level ?? 'Intermediate',
      })),
      targetRole,
      experienceLevel,
      preferredCompanies,
      weeklyGoalHours,
      onboarded: true,
    });
    addToast({
      title: 'Profile personalized!',
      description: 'Your AI interviewer & roadmap are now tuned for your target role.',
      variant: 'success',
    });
    navigate('/dashboard');
  };

  const stepsMeta = [
    { num: 1, title: 'Education', icon: GraduationCap },
    { num: 2, title: 'Skills', icon: Code2 },
    { num: 3, title: 'Target Role', icon: Briefcase },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="border-b border-slate-200/80 bg-white">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
          <Link to="/">
            <Logo />
          </Link>
          <button
            onClick={() => navigate('/dashboard')}
            className="text-xs font-semibold text-slate-500 transition hover:text-indigo-600"
          >
            Skip for now
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        {/* Progress Stepper */}
        <div className="mx-auto mb-10 max-w-xl">
          <div className="flex items-center justify-between">
            {stepsMeta.map((s, idx) => {
              const Icon = s.icon;
              const active = step === s.num;
              const done = step > s.num;
              return (
                <React.Fragment key={s.num}>
                  <button
                    onClick={() => setStep(s.num)}
                    className="flex flex-col items-center gap-2 focus:outline-none"
                  >
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-2xl border transition-all ${
                        done
                          ? 'border-emerald-200 bg-emerald-50 text-emerald-600'
                          : active
                            ? 'brand-gradient border-transparent text-white shadow-md shadow-indigo-500/25'
                            : 'border-slate-200 bg-white text-slate-400'
                      }`}
                    >
                      {done ? <CheckCircle2 className="h-5 w-5" /> : <Icon className="h-5 w-5" />}
                    </div>
                    <span
                      className={`text-xs font-semibold ${
                        active ? 'text-indigo-700' : done ? 'text-emerald-700' : 'text-slate-400'
                      }`}
                    >
                      {s.title}
                    </span>
                  </button>
                  {idx < stepsMeta.length - 1 && (
                    <div
                      className={`mx-3 h-1 flex-1 rounded-full transition-colors ${
                        step > s.num ? 'bg-indigo-500' : 'bg-slate-200'
                      }`}
                    />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Main Wizard Card */}
          <div className="saas-card rounded-3xl p-6 sm:p-8 lg:col-span-8">
            {step === 1 && (
              <div className="animate-fade-up">
                <h1 className="font-display text-2xl font-bold text-slate-900">
                  Tell us about your academic background
                </h1>
                <p className="mt-1.5 text-sm text-slate-500">
                  We calibrate technical depth and campus placement benchmarks around your degree.
                </p>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                      College / University
                    </label>
                    <input
                      value={university}
                      onChange={(e) => setUniversity(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-100"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                      Degree
                    </label>
                    <select
                      value={degree}
                      onChange={(e) => setDegree(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-100"
                    >
                      <option>B.Tech</option>
                      <option>B.E.</option>
                      <option>M.Tech</option>
                      <option>BCA</option>
                      <option>MCA</option>
                      <option>B.Sc Computer Science</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                      Graduation Year
                    </label>
                    <select
                      value={graduationYear}
                      onChange={(e) => setGraduationYear(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-100"
                    >
                      <option>2025</option>
                      <option>2026</option>
                      <option>2027</option>
                      <option>2028</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                      Branch / Major
                    </label>
                    <input
                      value={branch}
                      onChange={(e) => setBranch(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-100"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                      Current CGPA / Percentage
                    </label>
                    <input
                      value={cgpa}
                      onChange={(e) => setCgpa(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-100"
                    />
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="animate-fade-up">
                <h1 className="font-display text-2xl font-bold text-slate-900">
                  Highlight your core skills
                </h1>
                <p className="mt-1.5 text-sm text-slate-500">
                  Select technical and communication strengths so AI questions stay relevant.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {Array.from(new Set([...SKILL_SUGGESTIONS, ...selectedSkills])).map((skill) => {
                    const active = selectedSkills.includes(skill);
                    return (
                      <button
                        key={skill}
                        type="button"
                        onClick={() => toggleSkill(skill)}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition ${
                          active
                            ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-500/20'
                            : 'border border-slate-200 bg-white text-slate-700 hover:border-indigo-300 hover:bg-indigo-50/60'
                        }`}
                      >
                        {skill}
                        {active && <X className="h-3.5 w-3.5 opacity-80" />}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-6 flex gap-2.5">
                  <input
                    value={customSkill}
                    onChange={(e) => setCustomSkill(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addCustomSkill())}
                    placeholder="Add another skill (e.g., Kubernetes, AWS, Next.js)"
                    className="flex-1 rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-100"
                  />
                  <button
                    type="button"
                    onClick={addCustomSkill}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-2.5 text-xs font-semibold text-indigo-700 hover:bg-indigo-100"
                  >
                    <Plus className="h-4 w-4" />
                    Add
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="animate-fade-up">
                <h1 className="font-display text-2xl font-bold text-slate-900">
                  Choose your target job role
                </h1>
                <p className="mt-1.5 text-sm text-slate-500">
                  We will tailor mock loops, benchmark percentiles, and your weekly roadmap.
                </p>

                <div className="mt-6 space-y-2.5">
                  <label className="block text-xs font-semibold text-slate-700">
                    Primary Target Role
                  </label>
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {ROLE_OPTIONS.map((role) => {
                      const active = targetRole === role;
                      return (
                        <button
                          key={role}
                          type="button"
                          onClick={() => setTargetRole(role)}
                          className={`flex items-center justify-between rounded-xl border p-3.5 text-left text-xs font-semibold transition ${
                            active
                              ? 'border-indigo-500 bg-indigo-50 text-indigo-800 ring-2 ring-indigo-100'
                              : 'border-slate-200 bg-white text-slate-700 hover:border-indigo-200 hover:bg-slate-50'
                          }`}
                        >
                          <span>{role}</span>
                          {active && <CheckCircle2 className="h-4 w-4 shrink-0 text-indigo-600" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                      Experience Level
                    </label>
                    <select
                      value={experienceLevel}
                      onChange={(e) => setExperienceLevel(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-100"
                    >
                      <option>Final-Year Student / Fresher</option>
                      <option>Sophomore / Junior (Internship Prep)</option>
                      <option>0–1 Years Experience</option>
                      <option>1–3 Years Experience</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                      Weekly Practice Goal ({weeklyGoalHours} hrs / week)
                    </label>
                    <input
                      type="range"
                      min={2}
                      max={15}
                      value={weeklyGoalHours}
                      onChange={(e) => setWeeklyGoalHours(Number(e.target.value))}
                      className="mt-2.5 w-full accent-indigo-600"
                    />
                  </div>
                </div>

                <div className="mt-6">
                  <label className="mb-2 block text-xs font-semibold text-slate-700">
                    Dream Companies (Optional)
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {COMPANY_OPTIONS.map((c) => {
                      const active = preferredCompanies.includes(c);
                      return (
                        <button
                          key={c}
                          type="button"
                          onClick={() => toggleCompany(c)}
                          className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                            active
                              ? 'bg-violet-600 text-white'
                              : 'border border-slate-200 bg-white text-slate-600 hover:border-violet-300'
                          }`}
                        >
                          {c}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Footer */}
            <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-6">
              <button
                type="button"
                disabled={step === 1}
                onClick={() => setStep((s) => Math.max(1, s - 1))}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-40"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </button>

              {step < 3 ? (
                <button
                  type="button"
                  onClick={() => setStep((s) => s + 1)}
                  className="inline-flex items-center gap-1.5 rounded-xl brand-gradient px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 hover:opacity-95"
                >
                  Continue
                  <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleFinish}
                  className="inline-flex items-center gap-1.5 rounded-xl brand-gradient px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 hover:opacity-95"
                >
                  Complete Setup & Open Dashboard
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          {/* Right Live Preview Card */}
          <div className="lg:col-span-4">
            <div className="sticky top-8 rounded-3xl border border-indigo-100 bg-gradient-to-br from-indigo-50/90 via-white to-violet-50/60 p-6">
              <div className="flex items-center gap-2 text-xs font-semibold text-indigo-700">
                <Sparkles className="h-4 w-4" />
                Live Profile Blueprint
              </div>
              <div className="mt-4 flex items-center gap-3">
                <img
                  src={user.avatarUrl}
                  alt={user.fullName}
                  className="h-12 w-12 rounded-2xl object-cover ring-2 ring-white shadow-sm"
                />
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-bold text-slate-900">
                    {user.fullName}
                  </p>
                  <p className="truncate text-xs text-slate-500">
                    {degree} · {graduationYear}
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-3 rounded-2xl border border-white bg-white/90 p-4 text-xs shadow-xs">
                <div>
                  <span className="text-slate-400">University</span>
                  <p className="mt-0.5 font-semibold text-slate-800">{university || '—'}</p>
                </div>
                <div>
                  <span className="text-slate-400">Target Role</span>
                  <p className="mt-0.5 font-semibold text-indigo-700">{targetRole}</p>
                </div>
                <div>
                  <span className="text-slate-400">Skills Added</span>
                  <p className="mt-0.5 font-semibold text-slate-800">
                    {selectedSkills.length} selected
                  </p>
                </div>
                <div>
                  <span className="text-slate-400">Commitment</span>
                  <p className="mt-0.5 font-semibold text-slate-800">
                    {weeklyGoalHours} hrs / week · {preferredCompanies.length} target companies
                  </p>
                </div>
              </div>

              <p className="mt-4 text-[11px] leading-relaxed text-slate-500">
                You can update your skills, CGPA, target companies, or resume anytime in Student
                Profile.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
