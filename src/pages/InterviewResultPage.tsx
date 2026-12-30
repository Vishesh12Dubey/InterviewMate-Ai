import React from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BarChart3,
  CheckCircle2,
  Clock,
  Map,
  MessageSquareText,
  RotateCcw,
  Sparkles,
  Target,
  TrendingUp,
  AlertTriangle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ScoreRing } from '../components/ui/ScoreRing';
import { Badge, categoryBadgeVariant, scoreBadgeVariant } from '../components/ui/Badge';
import { formatOrdinal } from '../utils/evaluator';

export const InterviewResultPage: React.FC = () => {
  const { id } = useParams();
  const { interviews, updateInterviewConfig } = useApp();
  const navigate = useNavigate();

  const record = interviews.find((r) => r.id === id) ?? interviews[0];

  if (!record) {
    return (
      <div className="saas-card rounded-3xl p-12 text-center">
        <p className="font-display text-lg font-semibold text-slate-900">No interview results yet</p>
        <Link
          to="/setup"
          className="mt-4 inline-flex items-center gap-2 rounded-xl brand-gradient px-5 py-2.5 text-sm font-semibold text-white"
        >
          Start your first interview
        </Link>
      </div>
    );
  }

  const handleRetake = () => {
    updateInterviewConfig({
      title: `${record.title} (Retake)`,
      category: record.category,
      difficulty: record.difficulty,
      targetRole: record.targetRole,
      questionCount: Math.max(3, Math.min(8, record.questionCount)),
      durationMinutes: record.durationMinutes,
    });
    navigate('/setup');
  };

  return (
    <div className="space-y-6">
      {/* Executive Score Hero */}
      <div className="saas-card overflow-hidden rounded-3xl">
        <div className="grid gap-8 bg-gradient-to-br from-indigo-50/80 via-white to-violet-50/60 p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
          <div className="flex flex-col items-center lg:col-span-4 lg:border-r lg:border-indigo-100/80 lg:pr-8">
            <ScoreRing
              score={record.overallScore}
              size={184}
              strokeWidth={14}
              label={record.verdict.split(' ')[0] === 'Strong' ? 'Top Tier' : 'Graded'}
              sublabel={`${formatOrdinal(record.percentile)} percentile`}
            />
            <Badge
              variant={scoreBadgeVariant(record.overallScore)}
              className="mt-4 px-3 py-1 text-xs font-semibold"
            >
              <Award className="h-3.5 w-3.5" />
              {record.verdict}
            </Badge>
          </div>

          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant={categoryBadgeVariant(record.category)}>{record.category}</Badge>
              <Badge variant="slate">{record.difficulty}</Badge>
              <span className="text-xs text-slate-500">{record.date}</span>
            </div>

            <h1 className="mt-3 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
              {record.title}
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{record.summary}</p>

            {/* Peer Benchmark Bar */}
            <div className="mt-5 rounded-2xl border border-indigo-100 bg-white/90 p-4">
              <div className="mb-2 flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-700">
                  Benchmark vs. {record.targetRole} peers
                </span>
                <span className="font-bold text-indigo-700">
                  Top {100 - record.percentile}%
                </span>
              </div>
              <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full brand-gradient transition-all duration-700"
                  style={{ width: `${record.percentile}%` }}
                />
              </div>
              <div className="mt-1.5 flex justify-between text-[10px] font-medium text-slate-400">
                <span>0%</span>
                <span>Peer Avg (68%)</span>
                <span>Hire Bar (80%)</span>
                <span>100%</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to={`/evaluation/${record.id}`}
                className="inline-flex items-center gap-2 rounded-xl brand-gradient px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 hover:opacity-95"
              >
                <BarChart3 className="h-4 w-4" />
                Detailed Evaluation
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/coach"
                className="inline-flex items-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 px-5 py-2.5 text-sm font-semibold text-indigo-700 hover:bg-indigo-100"
              >
                <MessageSquareText className="h-4 w-4" />
                Communication Coach
              </Link>
              <button
                onClick={handleRetake}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                <RotateCcw className="h-4 w-4" />
                Retake Round
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 4 Quick Highlights */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Technical Accuracy', value: `${record.dimensions.technicalAccuracy}%`, icon: Target, color: 'text-indigo-600 bg-indigo-50' },
          { label: 'Communication', value: `${record.dimensions.communication}%`, icon: MessageSquareText, color: 'text-violet-600 bg-violet-50' },
          { label: 'Answer Structure', value: `${record.dimensions.structure}%`, icon: TrendingUp, color: 'text-sky-600 bg-sky-50' },
          { label: 'Time Efficiency', value: `${record.durationUsedMinutes} / ${record.durationMinutes}m`, icon: Clock, color: 'text-emerald-600 bg-emerald-50' },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="saas-card flex items-center gap-3.5 rounded-2xl p-5">
              <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${item.color}`}>
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500">{item.label}</p>
                <p className="font-display text-xl font-bold text-slate-900">{item.value}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Strengths vs Focus Areas */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="saas-card rounded-2xl p-6">
          <h2 className="flex items-center gap-2 font-display text-base font-semibold text-slate-900">
            <CheckCircle2 className="h-5 w-5 text-emerald-500" />
            Top Strengths Demonstrated
          </h2>
          <ul className="mt-4 space-y-3">
            {record.topStrengths.map((s) => (
              <li
                key={s}
                className="flex items-start gap-2.5 rounded-xl bg-emerald-50/60 p-3 text-sm text-emerald-950"
              >
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="saas-card rounded-2xl p-6">
          <h2 className="flex items-center gap-2 font-display text-base font-semibold text-slate-900">
            <AlertTriangle className="h-5 w-5 text-amber-500" />
            High-Impact Areas to Improve
          </h2>
          <ul className="mt-4 space-y-3">
            {record.focusAreas.map((area) => (
              <li
                key={area}
                className="flex items-start gap-2.5 rounded-xl bg-amber-50/70 p-3 text-sm text-amber-950"
              >
                <Target className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                <span>{area}</span>
              </li>
            ))}
          </ul>
          <Link
            to="/roadmap"
            className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-700"
          >
            <Map className="h-3.5 w-3.5" />
            Open personalized improvement roadmap →
          </Link>
        </div>
      </div>

      {/* Per-Question Breakdown Strip */}
      {record.questions.length > 0 && (
        <div className="saas-card rounded-2xl p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-base font-semibold text-slate-900">
              Question-by-Question Snapshot
            </h2>
            <Link
              to={`/evaluation/${record.id}`}
              className="text-xs font-semibold text-indigo-600 hover:text-indigo-700"
            >
              Read full AI rubric →
            </Link>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {record.questions.map((q, idx) => (
              <Link
                key={q.questionId}
                to={`/evaluation/${record.id}`}
                className="flex items-center justify-between gap-4 rounded-2xl border border-slate-100 bg-slate-50/70 p-4 transition hover:border-indigo-200 hover:bg-indigo-50/40"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-indigo-600">Q{idx + 1}</span>
                    <span className="text-xs font-medium text-slate-500">{q.topic}</span>
                  </div>
                  <p className="mt-1 truncate text-sm font-medium text-slate-900">{q.prompt}</p>
                </div>
                <Badge variant={scoreBadgeVariant(q.score)} className="shrink-0 font-bold">
                  {q.score}%
                </Badge>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
