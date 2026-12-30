import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from 'recharts';
import {
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  AlertCircle,
  MessageSquareText,
  Sparkles,
  BookOpen,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Badge, categoryBadgeVariant, scoreBadgeVariant } from '../components/ui/Badge';

export const DetailedEvaluationPage: React.FC = () => {
  const { id } = useParams();
  const { interviews } = useApp();

  const record = interviews.find((r) => r.id === id) ?? interviews[0];
  const [expandedQ, setExpandedQ] = useState<string | null>(
    record?.questions[0]?.questionId ?? null
  );

  const radarData = useMemo(() => {
    if (!record) return [];
    return [
      { metric: 'Technical Accuracy', score: record.dimensions.technicalAccuracy, benchmark: 80 },
      { metric: 'Communication', score: record.dimensions.communication, benchmark: 78 },
      { metric: 'Grammar', score: record.dimensions.grammar, benchmark: 82 },
      { metric: 'Vocabulary', score: record.dimensions.vocabulary, benchmark: 76 },
      { metric: 'Answer Structure', score: record.dimensions.structure, benchmark: 80 },
    ];
  }, [record]);

  if (!record) return null;

  const dimensionsList = [
    {
      key: 'technicalAccuracy',
      label: 'Technical Accuracy',
      score: record.dimensions.technicalAccuracy,
      weight: '30%',
      desc: 'Correctness of core concepts, complexity reasoning, edge cases, and system trade-offs.',
      color: 'bg-indigo-600',
    },
    {
      key: 'communication',
      label: 'Communication',
      score: record.dimensions.communication,
      weight: '22%',
      desc: 'Clarity, pacing, logical flow, and control of filler words under time pressure.',
      color: 'bg-violet-600',
    },
    {
      key: 'grammar',
      label: 'Grammar',
      score: record.dimensions.grammar,
      weight: '14%',
      desc: 'Sentence mechanics, tense consistency, article accuracy, and clean syntax.',
      color: 'bg-sky-500',
    },
    {
      key: 'vocabulary',
      label: 'Vocabulary',
      score: record.dimensions.vocabulary,
      weight: '14%',
      desc: 'Use of precise domain terminology and confident executive action verbs.',
      color: 'bg-emerald-500',
    },
    {
      key: 'structure',
      label: 'Answer Structure',
      score: record.dimensions.structure,
      weight: '20%',
      desc: 'Clear headline opening, STAR sequencing, and measurable closing outcomes.',
      color: 'bg-amber-500',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Link
            to={`/result/${record.id}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-700"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Result Summary
          </Link>
          <h1 className="mt-1.5 font-display text-2xl font-bold text-slate-900">
            {record.title} — Detailed Evaluation
          </h1>
          <p className="text-xs text-slate-500">
            5-axis AI rubric breakdown compared against the target hiring bar for {record.targetRole}
          </p>
        </div>

        <Link
          to="/coach"
          className="inline-flex items-center gap-2 rounded-xl brand-gradient px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-indigo-500/20"
        >
          <MessageSquareText className="h-4 w-4" />
          Polish Answers in Coach
        </Link>
      </div>

      {/* Radar + Rubric Cards */}
      <div className="grid gap-6 xl:grid-cols-12">
        {/* Radar Chart */}
        <div className="saas-card rounded-3xl p-6 xl:col-span-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-semibold text-slate-900">
              Competency Radar
            </h2>
            <Badge variant="indigo">Overall {record.overallScore}%</Badge>
          </div>
          <p className="mt-0.5 text-xs text-slate-500">Your score vs. campus hire benchmark</p>

          <div className="mt-4 h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData} cx="50%" cy="50%" outerRadius="72%">
                <PolarGrid stroke="#E2E8F0" />
                <PolarAngleAxis
                  dataKey="metric"
                  tick={{ fill: '#334155', fontSize: 11, fontWeight: 600 }}
                />
                <PolarRadiusAxis
                  angle={30}
                  domain={[0, 100]}
                  tick={{ fill: '#94A3B8', fontSize: 10 }}
                />
                <Radar
                  name="Your Score"
                  dataKey="score"
                  stroke="#4F46E5"
                  strokeWidth={2.5}
                  fill="#4F46E5"
                  fillOpacity={0.25}
                />
                <Radar
                  name="Hiring Bar"
                  dataKey="benchmark"
                  stroke="#0EA5E9"
                  strokeWidth={2}
                  strokeDasharray="4 4"
                  fill="#0EA5E9"
                  fillOpacity={0.08}
                />
                <Tooltip
                  contentStyle={{ borderRadius: 12, border: '1px solid #E2E8F0', fontSize: 12 }}
                />
                <Legend wrapperStyle={{ fontSize: 12 }} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 5 Dimension Score Cards */}
        <div className="grid gap-4 sm:grid-cols-2 xl:col-span-7">
          {dimensionsList.map((dim) => (
            <div
              key={dim.key}
              className={`saas-card rounded-2xl p-5 ${dim.key === 'structure' ? 'sm:col-span-2' : ''}`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Weight {dim.weight}
                  </span>
                  <h3 className="mt-0.5 font-display text-base font-semibold text-slate-900">
                    {dim.label}
                  </h3>
                </div>
                <span className="font-display text-2xl font-bold text-slate-900">
                  {dim.score}
                  <span className="text-sm font-medium text-slate-400">%</span>
                </span>
              </div>
              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className={`h-full rounded-full transition-all duration-700 ${dim.color}`}
                  style={{ width: `${dim.score}%` }}
                />
              </div>
              <p className="mt-3 text-xs leading-relaxed text-slate-500">{dim.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Question-by-Question Deep Dive Accordion */}
      <div className="saas-card rounded-3xl p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-lg font-semibold text-slate-900">
              Question-by-Question AI Breakdown
            </h2>
            <p className="text-xs text-slate-500">
              Expand any prompt to review your transcript, strengths, missed concepts, and AI notes
            </p>
          </div>
          <Badge variant="slate">{record.questions.length} graded prompts</Badge>
        </div>

        {record.questions.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-10 text-center">
            <BookOpen className="mx-auto h-8 w-8 text-slate-400" />
            <p className="mt-3 text-sm font-semibold text-slate-700">
              Transcript details are stored for your latest featured loops
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Run a new Live Interview or open your latest Full-Stack loop to inspect line-by-line notes.
            </p>
            <Link
              to={`/evaluation/${interviews[0]?.id}`}
              className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white"
            >
              Open Latest Loop
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {record.questions.map((q, idx) => {
              const isOpen = expandedQ === q.questionId;
              return (
                <div
                  key={q.questionId}
                  className={`overflow-hidden rounded-2xl border transition ${
                    isOpen ? 'border-indigo-200 bg-white shadow-sm' : 'border-slate-200/80 bg-slate-50/50'
                  }`}
                >
                  <button
                    onClick={() => setExpandedQ(isOpen ? null : q.questionId)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-md bg-indigo-600 px-2 py-0.5 text-[11px] font-bold text-white">
                          Q{idx + 1}
                        </span>
                        <Badge variant={categoryBadgeVariant(q.category)}>{q.category}</Badge>
                        <span className="text-xs font-medium text-slate-500">{q.topic}</span>
                        <span className="text-xs text-slate-400">· {q.wordCount} words</span>
                      </div>
                      <p className="mt-2 font-display text-sm font-semibold text-slate-900">
                        {q.prompt}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-3">
                      <Badge variant={scoreBadgeVariant(q.score)} className="font-bold">
                        {q.score}%
                      </Badge>
                      {isOpen ? (
                        <ChevronUp className="h-4 w-4 text-slate-400" />
                      ) : (
                        <ChevronDown className="h-4 w-4 text-slate-400" />
                      )}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="border-t border-slate-100 bg-slate-50/40 p-5 space-y-5">
                      {/* Submitted Answer */}
                      <div>
                        <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                          Your Submitted Answer
                        </p>
                        <div className="rounded-xl border border-slate-200 bg-white p-4 text-sm leading-relaxed text-slate-700">
                          “{q.userAnswer}”
                        </div>
                      </div>

                      {/* Mini Dimension Strip */}
                      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
                        {[
                          { label: 'Technical', v: q.dimensions.technicalAccuracy },
                          { label: 'Clarity', v: q.dimensions.communication },
                          { label: 'Grammar', v: q.dimensions.grammar },
                          { label: 'Vocab', v: q.dimensions.vocabulary },
                          { label: 'Structure', v: q.dimensions.structure },
                        ].map((m) => (
                          <div
                            key={m.label}
                            className="rounded-xl border border-slate-200/80 bg-white p-2.5 text-center"
                          >
                            <p className="text-[11px] text-slate-500">{m.label}</p>
                            <p className="font-display text-base font-bold text-slate-900">{m.v}%</p>
                          </div>
                        ))}
                      </div>

                      {/* Strengths & Missed */}
                      <div className="grid gap-4 md:grid-cols-2">
                        <div className="rounded-xl border border-emerald-100 bg-emerald-50/60 p-4">
                          <p className="flex items-center gap-1.5 text-xs font-semibold text-emerald-800">
                            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                            What Worked Well
                          </p>
                          <ul className="mt-2 space-y-1.5 text-xs text-emerald-900">
                            {q.strengths.map((s) => (
                              <li key={s}>• {s}</li>
                            ))}
                          </ul>
                        </div>
                        <div className="rounded-xl border border-amber-100 bg-amber-50/60 p-4">
                          <p className="flex items-center gap-1.5 text-xs font-semibold text-amber-800">
                            <AlertCircle className="h-4 w-4 text-amber-600" />
                            Concepts to Mention Next Time
                          </p>
                          <ul className="mt-2 space-y-1.5 text-xs text-amber-900">
                            {q.missedConcepts.map((m) => (
                              <li key={m}>• {m}</li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* AI Coach Feedback + Link */}
                      <div className="flex flex-col gap-3 rounded-xl border border-indigo-100 bg-indigo-50/60 p-4 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-start gap-2.5">
                          <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" />
                          <p className="text-xs leading-relaxed text-indigo-950">{q.aiFeedback}</p>
                        </div>
                        <Link
                          to="/coach"
                          className="shrink-0 rounded-xl bg-white px-3.5 py-2 text-xs font-semibold text-indigo-700 shadow-xs ring-1 ring-indigo-200 transition hover:bg-indigo-600 hover:text-white"
                        >
                          Improve in Coach →
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
