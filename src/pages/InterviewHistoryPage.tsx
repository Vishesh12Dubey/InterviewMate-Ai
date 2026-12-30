import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  BarChart3,
  Trophy,
  RotateCcw,
  Plus,
  Clock,
  TrendingUp,
  ArrowUpDown,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Badge, categoryBadgeVariant, scoreBadgeVariant } from '../components/ui/Badge';
import type { InterviewCategory } from '../types';

export const InterviewHistoryPage: React.FC = () => {
  const { interviews, updateInterviewConfig } = useApp();
  const navigate = useNavigate();

  const [query, setQuery] = useState('');
  const [catFilter, setCatFilter] = useState<'All' | InterviewCategory>('All');
  const [diffFilter, setDiffFilter] = useState('All');
  const [sortBy, setSortBy] = useState<'date' | 'score'>('date');

  const filtered = useMemo(() => {
    return interviews
      .filter((r) => (catFilter === 'All' ? true : r.category === catFilter))
      .filter((r) => (diffFilter === 'All' ? true : r.difficulty === diffFilter))
      .filter((r) => {
        const q = query.trim().toLowerCase();
        if (!q) return true;
        return (
          r.title.toLowerCase().includes(q) ||
          r.category.toLowerCase().includes(q) ||
          r.targetRole.toLowerCase().includes(q)
        );
      })
      .sort((a, b) =>
        sortBy === 'score' ? b.overallScore - a.overallScore : b.date.localeCompare(a.date)
      );
  }, [interviews, catFilter, diffFilter, query, sortBy]);

  const bestScore = interviews.length ? Math.max(...interviews.map((i) => i.overallScore)) : 0;
  const avgScore = interviews.length
    ? Math.round(interviews.reduce((a, b) => a + b.overallScore, 0) / interviews.length)
    : 0;
  const totalMins = interviews.reduce((a, b) => a + b.durationUsedMinutes, 0);

  return (
    <div className="space-y-6">
      {/* Header Summary Strip */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Total Sessions', value: `${interviews.length}`, icon: BarChart3, color: 'bg-indigo-50 text-indigo-600' },
          { label: 'Personal Best', value: `${bestScore}%`, icon: Trophy, color: 'bg-emerald-50 text-emerald-600' },
          { label: 'Overall Average', value: `${avgScore}%`, icon: TrendingUp, color: 'bg-violet-50 text-violet-600' },
          { label: 'Practice Time', value: `${totalMins} min`, icon: Clock, color: 'bg-sky-50 text-sky-600' },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="saas-card flex items-center gap-4 rounded-2xl p-5">
              <div className={`flex h-11 w-11 items-center justify-center rounded-2xl ${stat.color}`}>
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500">{stat.label}</p>
                <p className="font-display text-2xl font-bold text-slate-900">{stat.value}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Filters Toolbar */}
      <div className="saas-card rounded-2xl p-4 sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search interviews by title, category, or role..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-100"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex flex-wrap gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1">
              {(['All', 'Technical', 'Behavioral', 'HR', 'Mixed'] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCatFilter(cat)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    catFilter === cat
                      ? 'bg-white text-indigo-700 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <select
              value={diffFilter}
              onChange={(e) => setDiffFilter(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 focus:border-indigo-500 focus:outline-none"
            >
              <option value="All">All Levels</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>

            <button
              onClick={() => setSortBy((s) => (s === 'date' ? 'score' : 'date'))}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <ArrowUpDown className="h-3.5 w-3.5 text-indigo-600" />
              Sort: {sortBy === 'date' ? 'Newest' : 'Highest Score'}
            </button>

            <Link
              to="/setup"
              className="inline-flex items-center gap-1.5 rounded-xl brand-gradient px-3.5 py-2 text-xs font-semibold text-white shadow-xs"
            >
              <Plus className="h-3.5 w-3.5" />
              New Mock
            </Link>
          </div>
        </div>
      </div>

      {/* Responsive History Table */}
      <div className="saas-card overflow-hidden rounded-3xl">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] text-left text-sm">
            <thead className="border-b border-slate-100 bg-slate-50/80 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-6 py-4">Interview Session</th>
                <th className="px-4 py-4">Category</th>
                <th className="px-4 py-4">Level</th>
                <th className="px-4 py-4">Date</th>
                <th className="px-4 py-4">Score</th>
                <th className="px-4 py-4">Breakdown</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((rec) => (
                <tr key={rec.id} className="transition hover:bg-indigo-50/25">
                  <td className="px-6 py-4">
                    <Link
                      to={`/result/${rec.id}`}
                      className="font-display text-sm font-semibold text-slate-900 hover:text-indigo-700"
                    >
                      {rec.title}
                    </Link>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {rec.questionCount} questions · {rec.durationUsedMinutes} min used
                    </p>
                  </td>
                  <td className="px-4 py-4">
                    <Badge variant={categoryBadgeVariant(rec.category)}>{rec.category}</Badge>
                  </td>
                  <td className="px-4 py-4">
                    <span className="text-xs font-medium text-slate-600">{rec.difficulty}</span>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-xs text-slate-500 tabular-nums">{rec.date}</td>
                  <td className="px-4 py-4">
                    <Badge variant={scoreBadgeVariant(rec.overallScore)} className="font-bold">
                      {rec.overallScore}%
                    </Badge>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2 text-[11px] font-medium text-slate-500">
                      <span>Tech {rec.dimensions.technicalAccuracy}%</span>
                      <span className="text-slate-300">|</span>
                      <span>Comm {rec.dimensions.communication}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <Link
                        to={`/result/${rec.id}`}
                        className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:border-indigo-200 hover:text-indigo-700"
                      >
                        Result
                      </Link>
                      <Link
                        to={`/evaluation/${rec.id}`}
                        className="rounded-lg bg-indigo-50 px-2.5 py-1.5 text-xs font-semibold text-indigo-700 hover:bg-indigo-100"
                      >
                        Rubric
                      </Link>
                      <button
                        onClick={() => {
                          updateInterviewConfig({
                            title: `${rec.title} (Retake)`,
                            category: rec.category,
                            difficulty: rec.difficulty,
                            durationMinutes: rec.durationMinutes,
                          });
                          navigate('/setup');
                        }}
                        className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-indigo-600"
                        title="Retake session"
                      >
                        <RotateCcw className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-sm text-slate-500">
                    No interview sessions match your current filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
