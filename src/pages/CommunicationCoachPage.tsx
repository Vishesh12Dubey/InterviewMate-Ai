import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Copy,
  Check,
  Sparkles,
  BookOpenCheck,
  AlertTriangle,
  Wand2,
  MessageSquareText,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Badge, scoreBadgeVariant } from '../components/ui/Badge';
import { evaluateAnswer } from '../utils/evaluator';
import { QUESTION_BANK } from '../data/mockData';

type RewriteTone = 'concise' | 'technical' | 'executive';

export const CommunicationCoachPage: React.FC = () => {
  const { interviews, markCoachReviewed, addToast } = useApp();

  const coachEntries = useMemo(() => {
    const entries: { interviewId: string; interviewTitle: string; q: (typeof interviews)[0]['questions'][0] }[] = [];
    for (const rec of interviews) {
      for (const q of rec.questions) {
        entries.push({ interviewId: rec.id, interviewTitle: rec.title, q });
      }
    }
    return entries;
  }, [interviews]);

  const [selectedIdx, setSelectedIdx] = useState(0);
  const [tone, setTone] = useState<RewriteTone>('executive');
  const [copied, setCopied] = useState(false);
  const [customMode, setCustomMode] = useState(false);
  const [customText, setCustomText] = useState(
    'So basically in my project i worked on making the API very fast because it was having huge table issues. I fixed the problem by adding index and things got better.'
  );

  const customEval = useMemo(
    () => evaluateAnswer(QUESTION_BANK[3], customText, 60),
    [customText]
  );

  const activeEntry = coachEntries[selectedIdx] ?? coachEntries[0];
  const activeQ = customMode ? customEval : activeEntry?.q;

  if (!activeQ) return null;

  const improvedText =
    tone === 'concise'
      ? activeQ.improvedAnswerConcise
      : tone === 'technical'
        ? activeQ.improvedAnswerTechnical
        : activeQ.improvedAnswerExecutive;

  const copyImproved = () => {
    navigator.clipboard?.writeText(improvedText).catch(() => {});
    setCopied(true);
    addToast({ title: 'Copied polished answer', variant: 'success' });
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="space-y-6">
      {/* Mode Switch Header */}
      <div className="saas-card flex flex-col gap-4 rounded-3xl p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700">
            <Sparkles className="h-3.5 w-3.5" />
            AI Writing & Speaking Studio
          </span>
          <h1 className="mt-2 font-display text-2xl font-bold text-slate-900">
            Communication Coach
          </h1>
          <p className="mt-0.5 text-xs text-slate-500">
            Eliminate grammar slips, weak verbs, and filler words with instant executive rewrites
          </p>
        </div>

        <div className="flex rounded-xl border border-slate-200 bg-slate-50 p-1">
          <button
            onClick={() => setCustomMode(false)}
            className={`rounded-lg px-4 py-2 text-xs font-semibold transition ${
              !customMode ? 'bg-white text-indigo-700 shadow-xs' : 'text-slate-600'
            }`}
          >
            Interview Answers ({coachEntries.length})
          </button>
          <button
            onClick={() => setCustomMode(true)}
            className={`rounded-lg px-4 py-2 text-xs font-semibold transition ${
              customMode ? 'bg-white text-indigo-700 shadow-xs' : 'text-slate-600'
            }`}
          >
            Paste Custom Text
          </button>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid gap-6 xl:grid-cols-12">
        {/* Left Answer Selector (or Custom Box) */}
        <div className="xl:col-span-4">
          {!customMode ? (
            <div className="saas-card rounded-2xl p-4">
              <p className="mb-3 px-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                Select Graded Response
              </p>
              <div className="space-y-2 max-h-[540px] overflow-y-auto pr-1">
                {coachEntries.map((entry, idx) => {
                  const active = idx === selectedIdx;
                  return (
                    <button
                      key={`${entry.interviewId}-${entry.q.questionId}-${idx}`}
                      onClick={() => setSelectedIdx(idx)}
                      className={`w-full rounded-2xl border p-3.5 text-left transition ${
                        active
                          ? 'border-indigo-500 bg-indigo-50/70 ring-2 ring-indigo-100'
                          : 'border-slate-100 bg-slate-50/60 hover:border-indigo-200 hover:bg-white'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate text-[11px] font-semibold text-indigo-600">
                          {entry.q.topic}
                        </span>
                        <Badge variant={scoreBadgeVariant(entry.q.score)}>{entry.q.score}%</Badge>
                      </div>
                      <p className="mt-1.5 line-clamp-2 text-xs font-medium text-slate-800">
                        {entry.q.prompt}
                      </p>
                      <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400">
                        <span>{entry.q.grammarCorrections.length} edits suggested</span>
                        {entry.q.coachReviewed && (
                          <span className="inline-flex items-center gap-1 font-semibold text-emerald-600">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Reviewed
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="saas-card rounded-2xl p-5">
              <p className="flex items-center gap-1.5 font-display text-sm font-semibold text-slate-900">
                <Wand2 className="h-4 w-4 text-indigo-600" />
                Live Draft Analyzer
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Paste any interview answer below—our coach highlights grammar issues, fillers, and vocabulary upgrades instantly.
              </p>
              <textarea
                value={customText}
                onChange={(e) => setCustomText(e.target.value)}
                rows={10}
                className="mt-4 w-full resize-none rounded-2xl border border-slate-200 bg-slate-50 p-3.5 text-sm leading-relaxed text-slate-800 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-100"
              />
              <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
                <span>{customEval.wordCount} words</span>
                <span className="font-semibold text-indigo-600">
                  Clarity Score: {customEval.dimensions.communication}%
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Right Coaching Studio */}
        <div className="space-y-6 xl:col-span-8">
          {/* Prompt Banner */}
          <div className="saas-card rounded-2xl p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <MessageSquareText className="h-4 w-4 text-indigo-600" />
                <span className="text-xs font-semibold text-indigo-700">{activeQ.topic}</span>
                {activeQ.fillerWordsFound.length > 0 && (
                  <Badge variant="amber">
                    <AlertTriangle className="h-3 w-3" />
                    {activeQ.fillerWordsFound.reduce((a, f) => a + f.count, 0)} filler words detected
                  </Badge>
                )}
              </div>
              {!customMode && activeEntry && (
                <button
                  onClick={() => markCoachReviewed(activeEntry.interviewId, activeEntry.q.questionId)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                    activeEntry.q.coachReviewed
                      ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200'
                      : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {activeEntry.q.coachReviewed ? 'Marked Reviewed' : 'Mark as Reviewed'}
                </button>
              )}
            </div>
            <p className="mt-2 font-display text-base font-semibold text-slate-900">
              {activeQ.prompt}
            </p>
          </div>

          {/* Side-by-Side Comparison */}
          <div className="grid gap-4 lg:grid-cols-2">
            {/* Original */}
            <div className="saas-card flex flex-col rounded-2xl p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-rose-600">
                  Your Original Answer
                </span>
                <span className="text-xs font-medium text-slate-400">
                  Grammar {activeQ.dimensions.grammar}%
                </span>
              </div>
              <p className="mt-3 flex-1 rounded-xl border border-rose-100 bg-rose-50/40 p-4 text-sm leading-relaxed text-slate-700">
                “{activeQ.userAnswer}”
              </p>
              {activeQ.fillerWordsFound.length > 0 && (
                <div className="mt-3 flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] font-semibold text-slate-500">Flagged fillers:</span>
                  {activeQ.fillerWordsFound.map((f) => (
                    <span
                      key={f.word}
                      className="rounded-md bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-800"
                    >
                      “{f.word}” ×{f.count}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* AI Polished */}
            <div className="saas-card flex flex-col rounded-2xl border-indigo-200/80 bg-gradient-to-br from-indigo-50/50 via-white to-violet-50/40 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-700">
                  <Sparkles className="h-3.5 w-3.5" />
                  AI-Polished Upgrade
                </span>
                <button
                  onClick={copyImproved}
                  className="inline-flex items-center gap-1 rounded-lg border border-indigo-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-indigo-700 hover:bg-indigo-50"
                >
                  {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>

              {/* Tone Switcher */}
              <div className="mt-3 flex gap-1.5">
                {(
                  [
                    { id: 'concise', label: 'Concise' },
                    { id: 'technical', label: 'Technical Depth' },
                    { id: 'executive', label: 'Executive STAR' },
                  ] as const
                ).map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setTone(t.id)}
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                      tone === t.id
                        ? 'bg-indigo-600 text-white shadow-xs'
                        : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:text-indigo-700'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              <p className="mt-3 flex-1 rounded-xl border border-indigo-100 bg-white p-4 text-sm leading-relaxed text-slate-800 shadow-xs">
                “{improvedText}”
              </p>
            </div>
          </div>

          {/* Grammar Corrections */}
          <div className="saas-card rounded-2xl p-6">
            <h3 className="flex items-center gap-2 font-display text-base font-semibold text-slate-900">
              <BookOpenCheck className="h-5 w-5 text-indigo-600" />
              Grammar & Clarity Corrections
            </h3>
            <div className="mt-4 space-y-3">
              {activeQ.grammarCorrections.map((gc) => (
                <div
                  key={gc.id}
                  className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant={gc.issueType === 'Filler Word' ? 'amber' : 'indigo'}>
                      {gc.issueType}
                    </Badge>
                  </div>
                  <div className="mt-2.5 grid gap-2 sm:grid-cols-11 sm:items-center">
                    <div className="rounded-lg bg-rose-50 px-3 py-2 text-xs text-rose-800 line-through sm:col-span-5">
                      {gc.original}
                    </div>
                    <div className="hidden justify-center sm:col-span-1 sm:flex">
                      <ArrowRight className="h-4 w-4 text-slate-400" />
                    </div>
                    <div className="rounded-lg bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-800 sm:col-span-5">
                      {gc.corrected}
                    </div>
                  </div>
                  <p className="mt-2 text-xs text-slate-500">{gc.explanation}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Vocabulary Upgrades */}
          <div className="saas-card rounded-2xl p-6">
            <h3 className="font-display text-base font-semibold text-slate-900">
              High-Impact Vocabulary Upgrades
            </h3>
            <p className="mt-0.5 text-xs text-slate-500">
              Swap everyday student phrasing for precise engineering & leadership language
            </p>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {activeQ.vocabSuggestions.map((vs) => (
                <div
                  key={vs.id}
                  className="rounded-2xl border border-violet-100 bg-violet-50/40 p-4"
                >
                  <span className="text-[10px] font-bold uppercase tracking-wider text-violet-700">
                    {vs.category}
                  </span>
                  <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
                    <span className="rounded-md bg-white px-2 py-1 text-slate-500 line-through ring-1 ring-slate-200">
                      {vs.weakPhrase}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-violet-500" />
                    <span className="rounded-md bg-violet-600 px-2.5 py-1 font-semibold text-white">
                      {vs.strongPhrase}
                    </span>
                  </div>
                  <p className="mt-2.5 text-xs italic text-slate-600">“{vs.example}”</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
