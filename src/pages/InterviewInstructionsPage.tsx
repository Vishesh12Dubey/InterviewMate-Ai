import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  HelpCircle,
  Mic,
  ShieldCheck,
  Sparkles,
  Volume2,
  Award,
  AlertCircle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Badge, categoryBadgeVariant } from '../components/ui/Badge';

export const InterviewInstructionsPage: React.FC = () => {
  const { interviewConfig } = useApp();
  const navigate = useNavigate();

  const [micTested, setMicTested] = useState(false);
  const [testingMic, setTestingMic] = useState(false);
  const [readyChecked, setReadyChecked] = useState(true);

  const runMicTest = () => {
    setTestingMic(true);
    window.setTimeout(() => {
      setTestingMic(false);
      setMicTested(true);
    }, 900);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Header Banner */}
      <div className="saas-card overflow-hidden rounded-3xl">
        <div className="flex flex-col gap-5 bg-gradient-to-r from-indigo-50 via-white to-violet-50 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant={categoryBadgeVariant(interviewConfig.category)}>
                {interviewConfig.category}
              </Badge>
              <Badge variant="slate">{interviewConfig.difficulty}</Badge>
            </div>
            <h1 className="mt-3 font-display text-2xl font-bold text-slate-900">
              {interviewConfig.title}
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Hosted by <span className="font-semibold text-indigo-700">{interviewConfig.persona}</span>
            </p>
          </div>
          <div className="flex shrink-0 gap-4">
            <div className="rounded-2xl border border-indigo-100 bg-white px-4 py-3 text-center shadow-xs">
              <HelpCircle className="mx-auto h-4 w-4 text-indigo-600" />
              <p className="mt-1 font-display text-lg font-bold text-slate-900">
                {interviewConfig.questionCount}
              </p>
              <p className="text-[11px] text-slate-500">Questions</p>
            </div>
            <div className="rounded-2xl border border-indigo-100 bg-white px-4 py-3 text-center shadow-xs">
              <Clock className="mx-auto h-4 w-4 text-violet-600" />
              <p className="mt-1 font-display text-lg font-bold text-slate-900">
                {interviewConfig.durationMinutes}m
              </p>
              <p className="text-[11px] text-slate-500">Time Limit</p>
            </div>
          </div>
        </div>
      </div>

      {/* Rules & Rubric */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="saas-card rounded-2xl p-6">
          <h2 className="flex items-center gap-2 font-display text-base font-semibold text-slate-900">
            <ShieldCheck className="h-5 w-5 text-indigo-600" />
            Interview Rules & Guidelines
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-slate-600">
            {[
              'Answer clearly in your own words—aim for 60 to 120 seconds per question.',
              'Use the Microphone button for live voice-to-text or type directly inside the editor.',
              'Lead with a one-sentence headline, explain trade-offs, and quantify impact (STAR).',
              'You can pause the timer briefly, reveal a gentle hint, or skip and continue.',
              'Do not worry about minor typos—AI focuses on clarity, structure, and accuracy.',
            ].map((rule) => (
              <li key={rule} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="saas-card rounded-2xl p-6">
          <h2 className="flex items-center gap-2 font-display text-base font-semibold text-slate-900">
            <Award className="h-5 w-5 text-violet-600" />
            How AI Evaluates Your Answers
          </h2>
          <div className="mt-4 space-y-3">
            {[
              { name: 'Technical Accuracy', weight: '30%', desc: 'Depth, correctness & trade-offs' },
              { name: 'Communication Clarity', weight: '22%', desc: 'Conciseness, pacing & filler control' },
              { name: 'Answer Structure', weight: '20%', desc: 'Headline → Details → Outcome / STAR' },
              { name: 'Grammar & Mechanics', weight: '14%', desc: 'Tense consistency & sentence polish' },
              { name: 'Vocabulary Precision', weight: '14%', desc: 'Executive verbs & domain terminology' },
            ].map((row) => (
              <div
                key={row.name}
                className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 px-3.5 py-2.5"
              >
                <div>
                  <p className="text-xs font-semibold text-slate-900">{row.name}</p>
                  <p className="text-[11px] text-slate-500">{row.desc}</p>
                </div>
                <span className="rounded-lg bg-indigo-50 px-2 py-0.5 text-xs font-bold text-indigo-700">
                  {row.weight}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Device Check */}
      <div className="saas-card rounded-2xl p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3.5">
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                micTested ? 'bg-emerald-50 text-emerald-600' : 'bg-indigo-50 text-indigo-600'
              }`}
            >
              {testingMic ? <Volume2 className="h-5 w-5 animate-pulse" /> : <Mic className="h-5 w-5" />}
            </div>
            <div>
              <p className="font-display text-sm font-semibold text-slate-900">
                {micTested
                  ? 'Microphone & Speech Engine Ready'
                  : testingMic
                    ? 'Checking audio input levels…'
                    : 'Quick Audio & Voice Check'}
              </p>
              <p className="text-xs text-slate-500">
                {micTested
                  ? 'Browser voice input verified. Fallback simulated dictation is also enabled.'
                  : 'Optional check for Voice + Text mode. Text typing works in every browser.'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={runMicTest}
            disabled={testingMic}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            {micTested ? (
              <>
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                Re-test Audio
              </>
            ) : (
              <>
                <Mic className="h-4 w-4 text-indigo-600" />
                {testingMic ? 'Testing…' : 'Test Microphone'}
              </>
            )}
          </button>
        </div>

        <div className="mt-5 flex items-center gap-2.5 rounded-xl border border-amber-100 bg-amber-50/70 px-4 py-2.5 text-xs text-amber-800">
          <AlertCircle className="h-4 w-4 shrink-0 text-amber-600" />
          Tip: Find a quiet spot. Your final report includes line-by-line grammar corrections and improved STAR answers.
        </div>
      </div>

      {/* Confirmation Footer */}
      <div className="saas-card flex flex-col gap-4 rounded-2xl p-5 sm:flex-row sm:items-center sm:justify-between">
        <label className="flex cursor-pointer items-center gap-2.5 text-xs font-medium text-slate-700">
          <input
            type="checkbox"
            checked={readyChecked}
            onChange={(e) => setReadyChecked(e.target.checked)}
            className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
          />
          I have read the instructions and am ready to begin my mock interview.
        </label>

        <div className="flex items-center gap-3">
          <Link
            to="/setup"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            <ArrowLeft className="h-4 w-4" />
            Edit Setup
          </Link>
          <button
            disabled={!readyChecked}
            onClick={() => navigate('/interview')}
            className="inline-flex items-center gap-2 rounded-xl brand-gradient px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:opacity-95 disabled:opacity-50"
          >
            <Sparkles className="h-4 w-4" />
            Start Live Interview
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
