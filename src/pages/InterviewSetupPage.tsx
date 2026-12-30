import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Code2,
  Users,
  MessageCircleHeart,
  Layers,
  Mic,
  Keyboard,
  Clock,
  HelpCircle,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { TOPIC_OPTIONS } from '../data/mockData';
import type { DifficultyLevel, InterviewCategory, InterviewMode } from '../types';

const CATEGORIES: {
  id: InterviewCategory;
  title: string;
  desc: string;
  icon: React.FC<{ className?: string }>;
  accent: string;
}[] = [
  {
    id: 'Technical',
    title: 'Technical Round',
    desc: 'DSA, React, System Design, SQL indexing & OS fundamentals.',
    icon: Code2,
    accent: 'text-indigo-600 bg-indigo-50',
  },
  {
    id: 'Behavioral',
    title: 'Behavioral (STAR)',
    desc: 'Leadership, conflict resolution, ownership & handling failure.',
    icon: MessageCircleHeart,
    accent: 'text-violet-600 bg-violet-50',
  },
  {
    id: 'HR',
    title: 'HR Screening',
    desc: 'Self-introduction, career trajectory, culture fit & strengths.',
    icon: Users,
    accent: 'text-sky-600 bg-sky-50',
  },
  {
    id: 'Mixed',
    title: 'Full-Loop Mixed',
    desc: 'Realistic placement loop combining Technical, STAR & HR prompts.',
    icon: Layers,
    accent: 'text-emerald-600 bg-emerald-50',
  },
];

const DIFFICULTIES: { id: DifficultyLevel; desc: string }[] = [
  { id: 'Beginner', desc: 'Campus warm-up & core fundamentals' },
  { id: 'Intermediate', desc: 'Standard product company loop' },
  { id: 'Advanced', desc: 'Deep trade-offs & senior follow-ups' },
];

const PERSONAS = [
  { name: 'Maya (Senior Tech Lead)', style: 'Balanced, encouraging, analytical' },
  { name: 'Arjun (HR Director)', style: 'Warm, structured, culture-focused' },
  { name: 'Elena (Engineering Manager)', style: 'Concise, metric-driven, strategic' },
] as const;

export const InterviewSetupPage: React.FC = () => {
  const { interviewConfig, updateInterviewConfig, user } = useApp();
  const navigate = useNavigate();

  const availableTopics = TOPIC_OPTIONS[interviewConfig.category] ?? TOPIC_OPTIONS.Mixed;

  const toggleTopic = (topic: string) => {
    const exists = interviewConfig.focusTopics.includes(topic);
    const next = exists
      ? interviewConfig.focusTopics.filter((t) => t !== topic)
      : [...interviewConfig.focusTopics, topic];
    updateInterviewConfig({ focusTopics: next.length ? next : [topic] });
  };

  const handleCategoryChange = (cat: InterviewCategory) => {
    updateInterviewConfig({
      category: cat,
      focusTopics: (TOPIC_OPTIONS[cat] ?? []).slice(0, 3),
      title: `${cat} ${interviewConfig.difficulty} Mock`,
    });
  };

  return (
    <div className="grid gap-6 xl:grid-cols-12">
      {/* Left Configuration Form */}
      <div className="space-y-6 xl:col-span-8">
        {/* Session Name & Target Role */}
        <div className="saas-card rounded-2xl p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Session Title
              </label>
              <input
                value={interviewConfig.title}
                onChange={(e) => updateInterviewConfig({ title: e.target.value })}
                placeholder="e.g., Full-Stack SDE Mock Loop"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm font-medium text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-100"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Target Role Context
              </label>
              <input
                value={interviewConfig.targetRole || user.targetRole}
                onChange={(e) => updateInterviewConfig({ targetRole: e.target.value })}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm font-medium text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-100"
              />
            </div>
          </div>
        </div>

        {/* Category Selection */}
        <div className="saas-card rounded-2xl p-6">
          <h2 className="font-display text-lg font-semibold text-slate-900">
            1. Choose Interview Category
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Select the round format you want Maya to simulate today.
          </p>

          <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const active = interviewConfig.category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`flex items-start gap-3.5 rounded-2xl border p-4 text-left transition ${
                    active
                      ? 'border-indigo-500 bg-indigo-50/60 ring-2 ring-indigo-100'
                      : 'border-slate-200 bg-white hover:border-indigo-200 hover:bg-slate-50/80'
                  }`}
                >
                  <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${cat.accent}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-sm font-semibold text-slate-900">
                        {cat.title}
                      </span>
                      {active && <CheckCircle2 className="h-4 w-4 shrink-0 text-indigo-600" />}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-500">{cat.desc}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Focus Topics */}
          <div className="mt-6 border-t border-slate-100 pt-5">
            <label className="mb-2.5 block text-xs font-semibold text-slate-700">
              Focus Topics (Select one or more)
            </label>
            <div className="flex flex-wrap gap-2">
              {availableTopics.map((topic) => {
                const selected = interviewConfig.focusTopics.includes(topic);
                return (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => toggleTopic(topic)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                      selected
                        ? 'bg-indigo-600 text-white shadow-xs'
                        : 'border border-slate-200 bg-white text-slate-600 hover:border-indigo-300 hover:text-indigo-700'
                    }`}
                  >
                    {topic}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Difficulty, Count, Duration */}
        <div className="saas-card rounded-2xl p-6">
          <h2 className="font-display text-lg font-semibold text-slate-900">
            2. Difficulty, Length & Pacing
          </h2>

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {DIFFICULTIES.map((diff) => {
              const active = interviewConfig.difficulty === diff.id;
              return (
                <button
                  key={diff.id}
                  type="button"
                  onClick={() => updateInterviewConfig({ difficulty: diff.id })}
                  className={`rounded-2xl border p-4 text-left transition ${
                    active
                      ? 'border-indigo-500 bg-indigo-50/70 ring-2 ring-indigo-100'
                      : 'border-slate-200 bg-white hover:border-indigo-200'
                  }`}
                >
                  <p className="font-display text-sm font-semibold text-slate-900">{diff.id}</p>
                  <p className="mt-1 text-xs text-slate-500">{diff.desc}</p>
                </button>
              );
            })}
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div>
              <label className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                <HelpCircle className="h-3.5 w-3.5 text-indigo-500" />
                Question Count
              </label>
              <div className="grid grid-cols-4 gap-2">
                {[3, 4, 5, 8].map((count) => {
                  const active = interviewConfig.questionCount === count;
                  return (
                    <button
                      key={count}
                      type="button"
                      onClick={() => updateInterviewConfig({ questionCount: count })}
                      className={`rounded-xl py-2.5 text-sm font-semibold transition ${
                        active
                          ? 'bg-indigo-600 text-white shadow-sm'
                          : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-indigo-50'
                      }`}
                    >
                      {count} Qs
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                <Clock className="h-3.5 w-3.5 text-indigo-500" />
                Session Duration
              </label>
              <div className="grid grid-cols-4 gap-2">
                {[10, 15, 20, 30].map((mins) => {
                  const active = interviewConfig.durationMinutes === mins;
                  return (
                    <button
                      key={mins}
                      type="button"
                      onClick={() => updateInterviewConfig({ durationMinutes: mins })}
                      className={`rounded-xl py-2.5 text-sm font-semibold transition ${
                        active
                          ? 'bg-indigo-600 text-white shadow-sm'
                          : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-indigo-50'
                      }`}
                    >
                      {mins}m
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Mode & Persona */}
          <div className="mt-6 grid gap-6 border-t border-slate-100 pt-5 sm:grid-cols-2">
            <div>
              <label className="mb-2.5 block text-xs font-semibold text-slate-700">
                Response Mode
              </label>
              <div className="grid grid-cols-2 gap-2.5">
                {(['Voice + Text', 'Text Only'] as InterviewMode[]).map((mode) => {
                  const active = interviewConfig.mode === mode;
                  const Icon = mode === 'Voice + Text' ? Mic : Keyboard;
                  return (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => updateInterviewConfig({ mode })}
                      className={`flex items-center justify-center gap-2 rounded-xl border py-2.5 text-xs font-semibold transition ${
                        active
                          ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                          : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      {mode}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="mb-2.5 block text-xs font-semibold text-slate-700">
                AI Interviewer Persona
              </label>
              <select
                value={interviewConfig.persona}
                onChange={(e) =>
                  updateInterviewConfig({
                    persona: e.target.value as (typeof PERSONAS)[number]['name'],
                  })
                }
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-semibold text-slate-800 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-100"
              >
                {PERSONAS.map((p) => (
                  <option key={p.name} value={p.name}>
                    {p.name} — {p.style}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Right Sticky Summary */}
      <div className="xl:col-span-4">
        <div className="sticky top-24 saas-card overflow-hidden rounded-3xl">
          <div className="brand-gradient p-6 text-white">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold">
              <Sparkles className="h-3.5 w-3.5" />
              Session Blueprint
            </span>
            <h3 className="mt-3 font-display text-xl font-bold">{interviewConfig.title}</h3>
            <p className="mt-1 text-xs text-indigo-100">{interviewConfig.targetRole}</p>
          </div>

          <div className="space-y-4 p-6">
            <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-3">
              <img
                src="/images/ai-interviewer.jpg"
                alt="AI Interviewer"
                className="h-11 w-11 rounded-xl object-cover"
              />
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-slate-900">
                  {interviewConfig.persona}
                </p>
                <p className="text-[11px] text-emerald-600 font-medium">Ready to host live</p>
              </div>
            </div>

            <div className="space-y-2.5 text-sm">
              {[
                { label: 'Category', value: interviewConfig.category },
                { label: 'Difficulty', value: interviewConfig.difficulty },
                { label: 'Questions', value: `${interviewConfig.questionCount} curated prompts` },
                { label: 'Duration', value: `${interviewConfig.durationMinutes} minutes` },
                { label: 'Input Mode', value: interviewConfig.mode },
              ].map((row) => (
                <div key={row.label} className="flex items-center justify-between border-b border-slate-100 pb-2 text-xs">
                  <span className="text-slate-500">{row.label}</span>
                  <span className="font-semibold text-slate-900">{row.value}</span>
                </div>
              ))}
            </div>

            <div>
              <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Selected Topics
              </p>
              <div className="flex flex-wrap gap-1.5">
                {interviewConfig.focusTopics.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-medium text-indigo-700"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <button
              onClick={() => navigate('/instructions')}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-2xl brand-gradient py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:opacity-95"
            >
              Continue to Instructions
              <ArrowRight className="h-4 w-4" />
            </button>
            <p className="text-center text-[11px] text-slate-400">
              Instant 5-axis rubric report generated upon completion
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
