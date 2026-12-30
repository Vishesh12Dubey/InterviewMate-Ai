import React, { useState } from 'react';
import {
  User,
  GraduationCap,
  Briefcase,
  ShieldCheck,
  Save,
  Plus,
  X,
  FileText,
  Upload,
  CheckCircle2,
  MapPin,
  Mail,
  Phone,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Badge } from '../components/ui/Badge';
import type { UserSkill } from '../types';

type ProfileTab = 'personal' | 'academic' | 'targets' | 'preferences';

export const StudentProfilePage: React.FC = () => {
  const { user, updateProfile, addToast, interviews } = useApp();
  const [tab, setTab] = useState<ProfileTab>('personal');
  const [draft, setDraft] = useState(user);
  const [newSkill, setNewSkill] = useState('');
  const [newSkillLevel, setNewSkillLevel] = useState<UserSkill['level']>('Intermediate');
  const [newCompany, setNewCompany] = useState('');

  const handleSave = () => {
    updateProfile(draft);
    addToast({
      title: 'Profile updated',
      description: 'Your personal, academic, and role settings are saved.',
      variant: 'success',
    });
  };

  const addSkill = () => {
    const trimmed = newSkill.trim();
    if (!trimmed) return;
    if (!draft.skills.some((s) => s.name.toLowerCase() === trimmed.toLowerCase())) {
      setDraft((d) => ({
        ...d,
        skills: [...d.skills, { name: trimmed, level: newSkillLevel }],
      }));
    }
    setNewSkill('');
  };

  const removeSkill = (name: string) => {
    setDraft((d) => ({ ...d, skills: d.skills.filter((s) => s.name !== name) }));
  };

  const addCompany = () => {
    const trimmed = newCompany.trim();
    if (!trimmed || draft.preferredCompanies.includes(trimmed)) return;
    setDraft((d) => ({ ...d, preferredCompanies: [...d.preferredCompanies, trimmed] }));
    setNewCompany('');
  };

  const tabs: { id: ProfileTab; label: string; icon: React.FC<{ className?: string }> }[] = [
    { id: 'personal', label: 'Personal Info', icon: User },
    { id: 'academic', label: 'Academic & Skills', icon: GraduationCap },
    { id: 'targets', label: 'Target Roles', icon: Briefcase },
    { id: 'preferences', label: 'Preferences', icon: ShieldCheck },
  ];

  const completeness = Math.min(
    100,
    Math.round(
      ((draft.fullName ? 15 : 0) +
        (draft.bio ? 15 : 0) +
        (draft.university ? 20 : 0) +
        (draft.skills.length >= 4 ? 20 : 10) +
        (draft.targetRole ? 15 : 0) +
        (draft.resumeName ? 15 : 0))
    )
  );

  return (
    <div className="space-y-6">
      {/* Profile Hero */}
      <div className="saas-card overflow-hidden rounded-3xl">
        <div className="h-24 brand-gradient sm:h-28" />
        <div className="px-6 pb-6 sm:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
              <img
                src={draft.avatarUrl}
                alt={draft.fullName}
                className="-mt-12 h-24 w-24 rounded-2xl border-4 border-white object-cover shadow-lg sm:h-28 sm:w-28"
              />
              <div className="pb-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="font-display text-2xl font-bold text-slate-900">
                    {draft.fullName}
                  </h1>
                  <Badge variant="emerald">
                    <CheckCircle2 className="h-3 w-3" />
                    Placement Verified
                  </Badge>
                </div>
                <p className="mt-0.5 text-sm font-medium text-indigo-700">{draft.targetRole}</p>
                <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1">
                    <GraduationCap className="h-3.5 w-3.5" />
                    {draft.university}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" />
                    {draft.location}
                  </span>
                </div>
              </div>
            </div>

            <button
              onClick={handleSave}
              className="inline-flex items-center justify-center gap-2 rounded-xl brand-gradient px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 hover:opacity-95"
            >
              <Save className="h-4 w-4" />
              Save Changes
            </button>
          </div>

          {/* Profile completeness bar */}
          <div className="mt-6 grid gap-4 border-t border-slate-100 pt-5 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-slate-600">Profile Completeness</span>
                <span className="text-indigo-700">{completeness}%</span>
              </div>
              <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full brand-gradient transition-all"
                  style={{ width: `${completeness}%` }}
                />
              </div>
            </div>
            <div className="flex items-center justify-start gap-6 text-xs sm:justify-end">
              <div>
                <p className="text-slate-400">Mocks Taken</p>
                <p className="font-display text-base font-bold text-slate-900">{interviews.length}</p>
              </div>
              <div>
                <p className="text-slate-400">ATS Resume</p>
                <p className="font-display text-base font-bold text-emerald-600">{draft.resumeScore}/100</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex flex-wrap gap-2">
        {tabs.map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
                active
                  ? 'brand-gradient text-white shadow-sm shadow-indigo-500/20'
                  : 'border border-slate-200 bg-white text-slate-600 hover:border-indigo-200 hover:text-indigo-700'
              }`}
            >
              <Icon className="h-4 w-4" />
              {t.label}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="saas-card rounded-3xl p-6 sm:p-8 lg:col-span-8">
          {tab === 'personal' && (
            <div className="space-y-5">
              <h2 className="font-display text-lg font-semibold text-slate-900">
                Personal Information
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Full Name
                  </label>
                  <input
                    value={draft.fullName}
                    onChange={(e) => setDraft({ ...draft, fullName: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-100"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      value={draft.email}
                      onChange={(e) => setDraft({ ...draft, email: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-10 pr-4 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-100"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Phone Number
                  </label>
                  <div className="relative">
                    <Phone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      value={draft.phone}
                      onChange={(e) => setDraft({ ...draft, phone: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-10 pr-4 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-100"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Location
                  </label>
                  <input
                    value={draft.location}
                    onChange={(e) => setDraft({ ...draft, location: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-100"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Professional Bio / Elevator Pitch
                  </label>
                  <textarea
                    rows={4}
                    value={draft.bio}
                    onChange={(e) => setDraft({ ...draft, bio: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-sm leading-relaxed focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-100"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    LinkedIn URL
                  </label>
                  <input
                    value={draft.linkedinUrl}
                    onChange={(e) => setDraft({ ...draft, linkedinUrl: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-100"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    GitHub / Portfolio URL
                  </label>
                  <input
                    value={draft.githubUrl}
                    onChange={(e) => setDraft({ ...draft, githubUrl: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-100"
                  />
                </div>
              </div>
            </div>
          )}

          {tab === 'academic' && (
            <div className="space-y-6">
              <div>
                <h2 className="font-display text-lg font-semibold text-slate-900">
                  Academic Credentials
                </h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                      University / Institute
                    </label>
                    <input
                      value={draft.university}
                      onChange={(e) => setDraft({ ...draft, university: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-100"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                      Degree
                    </label>
                    <input
                      value={draft.degree}
                      onChange={(e) => setDraft({ ...draft, degree: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-100"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                      Branch / Specialization
                    </label>
                    <input
                      value={draft.branch}
                      onChange={(e) => setDraft({ ...draft, branch: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-100"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                      Graduation Year
                    </label>
                    <input
                      value={draft.graduationYear}
                      onChange={(e) => setDraft({ ...draft, graduationYear: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-100"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                      CGPA / Score
                    </label>
                    <input
                      value={draft.cgpa}
                      onChange={(e) => setDraft({ ...draft, cgpa: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-100"
                    />
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-5">
                <h3 className="font-display text-base font-semibold text-slate-900">
                  Technical & Soft Skills
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {draft.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50/70 px-3 py-1.5 text-xs font-semibold text-indigo-800"
                    >
                      {skill.name}
                      <span className="rounded-full bg-white px-1.5 py-0.5 text-[10px] text-indigo-600">
                        {skill.level}
                      </span>
                      <button
                        onClick={() => removeSkill(skill.name)}
                        className="text-indigo-400 hover:text-rose-500"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  <input
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                    placeholder="Add skill (e.g., AWS, Next.js)"
                    className="flex-1 min-w-[180px] rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs focus:border-indigo-500 focus:bg-white focus:outline-none"
                  />
                  <select
                    value={newSkillLevel}
                    onChange={(e) => setNewSkillLevel(e.target.value as UserSkill['level'])}
                    className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium"
                  >
                    <option>Beginner</option>
                    <option>Intermediate</option>
                    <option>Advanced</option>
                  </select>
                  <button
                    onClick={addSkill}
                    className="inline-flex items-center gap-1 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add
                  </button>
                </div>
              </div>
            </div>
          )}

          {tab === 'targets' && (
            <div className="space-y-5">
              <h2 className="font-display text-lg font-semibold text-slate-900">
                Target Career Goals
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Primary Target Role
                  </label>
                  <input
                    value={draft.targetRole}
                    onChange={(e) => setDraft({ ...draft, targetRole: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Experience Tier
                  </label>
                  <input
                    value={draft.experienceLevel}
                    onChange={(e) => setDraft({ ...draft, experienceLevel: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Weekly Mock Goal ({draft.weeklyInterviewsGoal} sessions)
                  </label>
                  <input
                    type="range"
                    min={1}
                    max={10}
                    value={draft.weeklyInterviewsGoal}
                    onChange={(e) =>
                      setDraft({ ...draft, weeklyInterviewsGoal: Number(e.target.value) })
                    }
                    className="mt-2.5 w-full accent-indigo-600"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold text-slate-700">
                  Target Companies
                </label>
                <div className="flex flex-wrap gap-2">
                  {draft.preferredCompanies.map((c) => (
                    <span
                      key={c}
                      className="inline-flex items-center gap-1.5 rounded-full bg-violet-50 px-3 py-1.5 text-xs font-semibold text-violet-700 ring-1 ring-violet-200"
                    >
                      {c}
                      <button
                        onClick={() =>
                          setDraft((d) => ({
                            ...d,
                            preferredCompanies: d.preferredCompanies.filter((x) => x !== c),
                          }))
                        }
                        className="text-violet-400 hover:text-rose-500"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  ))}
                </div>
                <div className="mt-3 flex gap-2">
                  <input
                    value={newCompany}
                    onChange={(e) => setNewCompany(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addCompany())}
                    placeholder="Add target company..."
                    className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs focus:border-indigo-500 focus:bg-white focus:outline-none"
                  />
                  <button
                    onClick={addCompany}
                    className="rounded-xl bg-violet-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-violet-700"
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>
          )}

          {tab === 'preferences' && (
            <div className="space-y-4">
              <h2 className="font-display text-lg font-semibold text-slate-900">
                AI Coach & Account Preferences
              </h2>
              {[
                {
                  key: 'aiVoiceEnabled' as const,
                  title: 'AI Voice Playback & Speech Prompting',
                  desc: 'Enable live voice cues and waveform indicator during mock interviews.',
                },
                {
                  key: 'strictGrammarMode' as const,
                  title: 'Strict Grammar & Filler Word Detection',
                  desc: 'Flag subtle hedging words ("basically", "actually") and tense drift in Communication Coach.',
                },
                {
                  key: 'notificationsEnabled' as const,
                  title: 'Weekly Readiness Reminders',
                  desc: 'Receive smart nudges when you have pending roadmap tasks or streak milestones.',
                },
              ].map((item) => {
                const enabled = draft[item.key];
                return (
                  <div
                    key={item.key}
                    className="flex items-center justify-between gap-4 rounded-2xl border border-slate-100 bg-slate-50/70 p-4"
                  >
                    <div>
                      <p className="text-sm font-semibold text-slate-900">{item.title}</p>
                      <p className="mt-0.5 text-xs text-slate-500">{item.desc}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setDraft((d) => ({ ...d, [item.key]: !d[item.key] }))}
                      className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                        enabled ? 'bg-indigo-600' : 'bg-slate-300'
                      }`}
                    >
                      <span
                        className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-xs transition-all ${
                          enabled ? 'left-[22px]' : 'left-0.5'
                        }`}
                      />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Side Resume Card */}
        <div className="space-y-5 lg:col-span-4">
          <div className="saas-card rounded-3xl p-6">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-base font-semibold text-slate-900">Resume File</h3>
              <Badge variant="emerald">ATS {draft.resumeScore}/100</Badge>
            </div>
            <div className="mt-4 flex items-center gap-3 rounded-2xl border border-indigo-100 bg-indigo-50/60 p-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-indigo-600 shadow-xs">
                <FileText className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-slate-900">{draft.resumeName}</p>
                <p className="text-[11px] text-slate-500">PDF · Updated Dec 2026</p>
              </div>
            </div>
            <button
              onClick={() =>
                addToast({
                  title: 'Resume scan refreshed',
                  description: `${draft.resumeName} scored ${draft.resumeScore}/100 ATS compatibility.`,
                  variant: 'success',
                })
              }
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <Upload className="h-4 w-4 text-indigo-600" />
              Upload Updated Resume
            </button>
          </div>

          <div className="rounded-3xl border border-indigo-100 bg-gradient-to-br from-indigo-50 via-white to-violet-50 p-6">
            <div className="flex items-center gap-2 text-xs font-semibold text-indigo-700">
              <Sparkles className="h-4 w-4" />
              AI Personalization Status
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              Maya uses your <span className="font-semibold text-slate-800">{draft.skills.length} skills</span> and{' '}
              <span className="font-semibold text-slate-800">{draft.targetRole}</span> goal to craft
              realistic campus placement questions and evaluate technical depth.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
