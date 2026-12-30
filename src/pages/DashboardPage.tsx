import React, { useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
} from 'recharts';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  CheckCircle2,
  Clock,
  Flame,
  MessageSquareText,
  Play,
  Sparkles,
  Target,
  TrendingUp,
  Circle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Badge, categoryBadgeVariant, scoreBadgeVariant } from '../components/ui/Badge';
import { formatOrdinal } from '../utils/evaluator';

export const DashboardPage: React.FC = () => {
  const { user, interviews, roadmap, toggleRoadmapTask } = useApp();
  const navigate = useNavigate();

  const stats = useMemo(() => {
    const count = interviews.length;
    const avg = count
      ? Math.round(interviews.reduce((s, r) => s + r.overallScore, 0) / count)
      : 0;
    const latest = interviews[0]?.overallScore ?? 0;
    const first = interviews[interviews.length - 1]?.overallScore ?? latest;
    const delta = latest - first;
    return { count, avg, latest, delta };
  }, [interviews]);

  const progressData = useMemo(() => {
    return [...interviews]
      .reverse()
      .map((rec, idx) => ({
        name: rec.date.slice(5) || `S${idx + 1}`,
        fullTitle: rec.title,
        score: rec.overallScore,
        technical: rec.dimensions.technicalAccuracy,
        communication: rec.dimensions.communication,
      }));
  }, [interviews]);

  const skillBars = useMemo(() => {
    const latest = interviews[0];
    if (!latest) return [];
    return [
      { name: 'Technical', score: latest.dimensions.technicalAccuracy, color: '#4F46E5' },
      { name: 'Structure', score: latest.dimensions.structure, color: '#7C3AED' },
      { name: 'Grammar', score: latest.dimensions.grammar, color: '#0EA5E9' },
      { name: 'Clarity', score: latest.dimensions.communication, color: '#6366F1' },
      { name: 'Vocabulary', score: latest.dimensions.vocabulary, color: '#8B5CF6' },
    ];
  }, [interviews]);

  const upcomingTasks = useMemo(() => {
    const list: { phaseId: string; weekLabel: string; task: (typeof roadmap)[0]['tasks'][0] }[] = [];
    for (const phase of roadmap) {
      for (const task of phase.tasks) {
        if (!task.completed) list.push({ phaseId: phase.id, weekLabel: phase.weekLabel, task });
      }
    }
    return list.slice(0, 4);
  }, [roadmap]);

  const completedCount = roadmap.reduce(
    (sum, p) => sum + p.tasks.filter((t) => t.completed).length,
    0
  );
  const totalTasks = roadmap.reduce((sum, p) => sum + p.tasks.length, 0);

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl brand-gradient p-6 text-white shadow-xl shadow-indigo-500/15 sm:p-8">
        <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 right-32 h-56 w-56 rounded-full bg-sky-300/20 blur-3xl" />

        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-indigo-50 backdrop-blur">
              <Sparkles className="h-3.5 w-3.5" />
              {interviews[0]?.verdict ?? 'Placement Ready'} · {formatOrdinal(interviews[0]?.percentile ?? 89)} Percentile
            </span>
            <h1 className="mt-3 font-display text-2xl font-bold tracking-tight sm:text-3xl">
              Welcome back, {user.fullName.split(' ')[0]} 👋
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-indigo-100">
              Your mock interview scores improved by{' '}
              <span className="font-semibold text-white">+{Math.max(0, stats.delta)}%</span> since
              your diagnostic round. Complete one more System Design & Communication session this
              week to stay on pace for <span className="font-semibold text-white">90%+ readiness</span>.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/setup"
              className="inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-indigo-700 shadow-lg transition hover:-translate-y-0.5 hover:bg-indigo-50"
            >
              <Play className="h-4 w-4 fill-current" />
              Start Mock Interview
            </Link>
            <Link
              to="/coach"
              className="inline-flex items-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
            >
              <MessageSquareText className="h-4 w-4" />
              Coach Studio
            </Link>
          </div>
        </div>
      </div>

      {/* 4 KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: 'Interviews Completed',
            value: stats.count,
            suffix: '',
            trend: '+2 this week',
            trendColor: 'text-emerald-600 bg-emerald-50',
            icon: Target,
            iconBg: 'bg-indigo-50 text-indigo-600',
          },
          {
            label: 'Average Score',
            value: stats.avg,
            suffix: '%',
            trend: `Latest ${stats.latest}%`,
            trendColor: 'text-indigo-600 bg-indigo-50',
            icon: TrendingUp,
            iconBg: 'bg-violet-50 text-violet-600',
          },
          {
            label: 'Practice Streak',
            value: 9,
            suffix: ' days',
            trend: 'Personal best',
            trendColor: 'text-amber-700 bg-amber-50',
            icon: Flame,
            iconBg: 'bg-amber-50 text-amber-600',
          },
          {
            label: 'Roadmap Progress',
            value: Math.round((completedCount / Math.max(1, totalTasks)) * 100),
            suffix: '%',
            trend: `${completedCount}/${totalTasks} tasks`,
            trendColor: 'text-sky-700 bg-sky-50',
            icon: Award,
            iconBg: 'bg-sky-50 text-sky-600',
          },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.label} className="saas-card saas-card-hover rounded-2xl p-5">
              <div className="flex items-start justify-between">
                <div className={`flex h-11 w-11 items-center justify-center rounded-2xl ${kpi.iconBg}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${kpi.trendColor}`}>
                  {kpi.trend}
                </span>
              </div>
              <p className="mt-4 text-xs font-medium text-slate-500">{kpi.label}</p>
              <p className="mt-1 font-display text-3xl font-bold tracking-tight text-slate-900">
                {kpi.value}
                <span className="text-lg font-semibold text-slate-400">{kpi.suffix}</span>
              </p>
            </div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid gap-6 xl:grid-cols-12">
        {/* Progress Over Time Area Chart */}
        <div className="saas-card rounded-2xl p-6 xl:col-span-8">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-semibold text-slate-900">
                Score Progress Trajectory
              </h2>
              <p className="text-xs text-slate-500">
                Overall readiness vs. communication & technical scores across recent sessions
              </p>
            </div>
            <Link
              to="/history"
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              View all sessions
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={progressData} margin={{ top: 10, right: 12, left: -16, bottom: 0 }}>
                <defs>
                  <linearGradient id="scoreArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.28} />
                    <stop offset="95%" stopColor="#4F46E5" stopOpacity={0.02} />
                  </linearGradient>
                  <linearGradient id="commArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0EA5E9" stopOpacity={0.18} />
                    <stop offset="95%" stopColor="#0EA5E9" stopOpacity={0.01} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                <XAxis
                  dataKey="name"
                  tick={{ fill: '#64748B', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  domain={[40, 100]}
                  tick={{ fill: '#64748B', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                  unit="%"
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: 14,
                    border: '1px solid #E2E8F0',
                    boxShadow: '0 10px 30px rgba(15,23,42,0.08)',
                    fontSize: 12,
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="score"
                  name="Overall Score"
                  stroke="#4F46E5"
                  strokeWidth={2.5}
                  fill="url(#scoreArea)"
                  activeDot={{ r: 5, strokeWidth: 2, stroke: '#fff' }}
                />
                <Area
                  type="monotone"
                  dataKey="communication"
                  name="Communication"
                  stroke="#0EA5E9"
                  strokeWidth={2}
                  strokeDasharray="4 4"
                  fill="url(#commArea)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Latest Rubric Snapshot */}
        <div className="saas-card flex flex-col justify-between rounded-2xl p-6 xl:col-span-4">
          <div>
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold text-slate-900">
                Latest Skill Rubric
              </h2>
              <Badge variant="indigo">{interviews[0]?.overallScore ?? 0}% Avg</Badge>
            </div>
            <p className="mt-0.5 text-xs text-slate-500">
              {interviews[0]?.title ?? 'Most recent session'}
            </p>

            <div className="mt-4 h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={skillBars} layout="vertical" margin={{ left: 6, right: 16 }}>
                  <XAxis type="number" domain={[0, 100]} hide />
                  <YAxis
                    type="category"
                    dataKey="name"
                    width={76}
                    tick={{ fill: '#334155', fontSize: 12, fontWeight: 500 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    formatter={(value) => [`${value}%`, 'Score']}
                    contentStyle={{ borderRadius: 12, border: '1px solid #E2E8F0', fontSize: 12 }}
                  />
                  <Bar dataKey="score" radius={[0, 8, 8, 0]} barSize={16} background={{ fill: '#F1F5F9', radius: 8 }}>
                    {skillBars.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <Link
            to={interviews[0] ? `/evaluation/${interviews[0].id}` : '/evaluation'}
            className="mt-2 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-indigo-50 py-2.5 text-xs font-semibold text-indigo-700 transition hover:bg-indigo-100"
          >
            Inspect Detailed Evaluation
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Bottom Grid: Recent Activity + Upcoming Roadmap Tasks */}
      <div className="grid gap-6 xl:grid-cols-12">
        {/* Recent Interviews */}
        <div className="saas-card rounded-2xl p-6 xl:col-span-7">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="font-display text-lg font-semibold text-slate-900">
                Recent Interview Activity
              </h2>
              <p className="text-xs text-slate-500">Click any round to open AI result & feedback</p>
            </div>
            <Link to="/history" className="text-xs font-semibold text-indigo-600 hover:text-indigo-700">
              See history →
            </Link>
          </div>

          <div className="divide-y divide-slate-100">
            {interviews.slice(0, 4).map((rec) => (
              <div
                key={rec.id}
                onClick={() => navigate(`/result/${rec.id}`)}
                className="group flex cursor-pointer flex-col gap-3 py-3.5 transition hover:bg-slate-50/70 sm:flex-row sm:items-center sm:justify-between sm:rounded-xl sm:px-3"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="truncate text-sm font-semibold text-slate-900 group-hover:text-indigo-700">
                      {rec.title}
                    </p>
                    <Badge variant={categoryBadgeVariant(rec.category)}>{rec.category}</Badge>
                  </div>
                  <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-slate-500">
                    <span>{rec.date}</span>
                    <span>·</span>
                    <span>{rec.difficulty}</span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {rec.durationUsedMinutes}m
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant={scoreBadgeVariant(rec.overallScore)} className="font-bold">
                    {rec.overallScore}%
                  </Badge>
                  <ArrowRight className="h-4 w-4 text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-indigo-600" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Personalized Next Tasks */}
        <div className="saas-card rounded-2xl p-6 xl:col-span-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="font-display text-lg font-semibold text-slate-900">
                Up Next on Your Roadmap
              </h2>
              <p className="text-xs text-slate-500">Check off tasks to track placement readiness</p>
            </div>
            <Link to="/roadmap" className="text-xs font-semibold text-indigo-600 hover:text-indigo-700">
              Full plan →
            </Link>
          </div>

          <div className="space-y-3">
            {upcomingTasks.map(({ phaseId, weekLabel, task }) => (
              <div
                key={task.id}
                className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-slate-50/60 p-3.5 transition hover:border-indigo-200 hover:bg-indigo-50/30"
              >
                <button
                  onClick={() => toggleRoadmapTask(phaseId, task.id)}
                  className="mt-0.5 text-slate-400 transition hover:text-indigo-600"
                  aria-label="Mark task complete"
                >
                  {task.completed ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                  ) : (
                    <Circle className="h-5 w-5" />
                  )}
                </button>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-semibold text-indigo-600">{weekLabel}</span>
                    <span className="text-[11px] text-slate-400">· {task.estimatedMinutes} min</span>
                  </div>
                  <p className="mt-0.5 text-sm font-semibold text-slate-900">{task.title}</p>
                  <p className="mt-0.5 line-clamp-2 text-xs text-slate-500">{task.description}</p>
                </div>
              </div>
            ))}
            {upcomingTasks.length === 0 && (
              <div className="rounded-2xl bg-emerald-50 p-6 text-center">
                <CheckCircle2 className="mx-auto h-8 w-8 text-emerald-500" />
                <p className="mt-2 text-sm font-semibold text-emerald-900">
                  All roadmap tasks complete!
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
