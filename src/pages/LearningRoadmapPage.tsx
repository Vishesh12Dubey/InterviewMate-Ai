import React, { useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  CheckCircle2,
  Circle,
  Clock,
  Sparkles,
  Target,
  Play,
  AlertTriangle,
  Award,
  ArrowRight,
  MessageSquareText,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { WEAK_AREAS_DATA } from '../data/mockData';
import { Badge } from '../components/ui/Badge';
import type { InterviewConfig } from '../types';

export const LearningRoadmapPage: React.FC = () => {
  const { roadmap, toggleRoadmapTask, updateInterviewConfig, addToast } = useApp();
  const navigate = useNavigate();

  const stats = useMemo(() => {
    const allTasks = roadmap.flatMap((p) => p.tasks);
    const done = allTasks.filter((t) => t.completed).length;
    const total = allTasks.length;
    const remainingMins = allTasks
      .filter((t) => !t.completed)
      .reduce((acc, t) => acc + t.estimatedMinutes, 0);
    return { done, total, pct: Math.round((done / Math.max(1, total)) * 100), remainingMins };
  }, [roadmap]);

  const handlePractice = (cfg: Partial<InterviewConfig>) => {
    updateInterviewConfig(cfg);
    addToast({
      title: 'Session pre-configured',
      description: `Loaded "${cfg.title}" in Interview Setup.`,
      variant: 'info',
    });
    navigate('/setup');
  };

  return (
    <div className="space-y-6">
      {/* Top Progress Hero */}
      <div className="relative overflow-hidden rounded-3xl brand-gradient p-6 text-white shadow-xl shadow-indigo-500/15 sm:p-8">
        <div className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-white/15 blur-3xl" />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-indigo-50 backdrop-blur">
              <Sparkles className="h-3.5 w-3.5" />
              Adaptive 4-Week Placement Plan
            </span>
            <h1 className="mt-3 font-display text-2xl font-bold sm:text-3xl">
              Your Personalized Improvement Roadmap
            </h1>
            <p className="mt-1.5 text-sm text-indigo-100">
              Generated directly from your weakest rubric dimensions to push every category above 85%.
            </p>
          </div>

          <div className="w-full max-w-xs rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-md">
            <div className="flex items-center justify-between text-xs font-semibold text-indigo-50">
              <span>Overall Completion</span>
              <span className="font-display text-lg font-bold text-white">{stats.pct}%</span>
            </div>
            <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-white/20">
              <div
                className="h-full rounded-full bg-cyan-300 transition-all duration-500"
                style={{ width: `${stats.pct}%` }}
              />
            </div>
            <div className="mt-2.5 flex items-center justify-between text-[11px] text-indigo-100">
              <span>
                {stats.done} of {stats.total} tasks completed
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3 w-3" />~{Math.round(stats.remainingMins / 60 * 10) / 10}h left
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Diagnosed Weak Areas */}
      <div>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-slate-900">
            <AlertTriangle className="h-5 w-5 text-amber-500" />
            Diagnosed Focus Areas
          </h2>
          <span className="text-xs font-medium text-slate-500">Auto-detected from recent evaluations</span>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {WEAK_AREAS_DATA.map((wa) => (
            <div key={wa.title} className="saas-card rounded-2xl p-5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-sm font-bold text-slate-900">{wa.title}</h3>
                <Badge variant={wa.impact === 'High Impact' ? 'rose' : 'amber'}>{wa.impact}</Badge>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-500">{wa.summary}</p>
              <div className="mt-4">
                <div className="mb-1 flex items-center justify-between text-[11px] font-semibold">
                  <span className="text-slate-600">Current: {wa.currentScore}%</span>
                  <span className="text-indigo-700">Target: {wa.targetScore}%</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${wa.currentScore}%`, backgroundColor: wa.color }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Weekly Milestone Phases */}
      <div className="space-y-5">
        {roadmap.map((phase) => {
          const doneCount = phase.tasks.filter((t) => t.completed).length;
          const phasePct = Math.round((doneCount / Math.max(1, phase.tasks.length)) * 100);

          return (
            <div key={phase.id} className="saas-card overflow-hidden rounded-3xl">
              {/* Phase Header */}
              <div className="flex flex-col gap-3 border-b border-slate-100 bg-slate-50/70 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-lg bg-indigo-600 px-2.5 py-0.5 font-display text-xs font-bold text-white">
                      {phase.weekLabel}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700">
                      <Award className="h-3.5 w-3.5" />
                      {phase.targetOutcome}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold text-slate-900">
                    {phase.title}
                  </h3>
                  <p className="text-xs text-slate-500">{phase.subtitle}</p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="text-xs font-bold text-slate-900">
                      {doneCount}/{phase.tasks.length} done
                    </p>
                    <div className="mt-1 h-1.5 w-24 overflow-hidden rounded-full bg-slate-200">
                      <div
                        className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                        style={{ width: `${phasePct}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Tasks */}
              <div className="divide-y divide-slate-100">
                {phase.tasks.map((task) => (
                  <div
                    key={task.id}
                    className={`flex flex-col gap-4 px-6 py-4 transition sm:flex-row sm:items-center sm:justify-between ${
                      task.completed ? 'bg-slate-50/40' : 'hover:bg-indigo-50/25'
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      <button
                        onClick={() => toggleRoadmapTask(phase.id, task.id)}
                        className="mt-0.5 shrink-0 transition hover:scale-105"
                        aria-label={`Toggle ${task.title}`}
                      >
                        {task.completed ? (
                          <CheckCircle2 className="h-6 w-6 text-emerald-500" />
                        ) : (
                          <Circle className="h-6 w-6 text-slate-300 hover:text-indigo-500" />
                        )}
                      </button>

                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`text-sm font-semibold ${
                              task.completed ? 'text-slate-400 line-through' : 'text-slate-900'
                            }`}
                          >
                            {task.title}
                          </span>
                          <Badge
                            variant={
                              task.priority === 'High'
                                ? 'rose'
                                : task.priority === 'Medium'
                                  ? 'amber'
                                  : 'slate'
                            }
                          >
                            {task.priority}
                          </Badge>
                          <Badge variant="indigo">{task.category}</Badge>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-slate-500">
                          {task.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-3 pl-9 sm:pl-0">
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-400">
                        <Clock className="h-3.5 w-3.5" />
                        {task.estimatedMinutes}m
                      </span>

                      {task.practiceConfig ? (
                        <button
                          onClick={() => handlePractice(task.practiceConfig!)}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700 transition hover:bg-indigo-600 hover:text-white"
                        >
                          <Play className="h-3 w-3 fill-current" />
                          Practice
                        </button>
                      ) : task.resourceLabel ? (
                        <Link
                          to="/coach"
                          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-indigo-200 hover:text-indigo-700"
                        >
                          <MessageSquareText className="h-3.5 w-3.5" />
                          {task.resourceLabel}
                        </Link>
                      ) : (
                        <button
                          onClick={() => toggleRoadmapTask(phase.id, task.id)}
                          className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                        >
                          <Target className="h-3.5 w-3.5" />
                          {task.completed ? 'Undo' : 'Complete'}
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer CTA */}
      <div className="saas-card flex flex-col items-start justify-between gap-4 rounded-2xl bg-gradient-to-r from-indigo-50 to-white p-6 sm:flex-row sm:items-center">
        <div>
          <p className="font-display text-base font-semibold text-slate-900">
            Ready to test your improvement?
          </p>
          <p className="text-xs text-slate-500">
            Run a fresh benchmark loop to update your diagnosed focus areas automatically.
          </p>
        </div>
        <Link
          to="/setup"
          className="inline-flex items-center gap-2 rounded-xl brand-gradient px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-500/20"
        >
          Start Benchmark Mock
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
};
