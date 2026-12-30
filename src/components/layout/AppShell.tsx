import React, { useMemo, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  SlidersHorizontal,
  History,
  Map,
  Trophy,
  BarChart3,
  MessageSquareText,
  UserCircle2,
  Sparkles,
  Bell,
  Search,
  Menu,
  X,
  LogOut,
  Compass,
  ExternalLink,
  Plus,
  ChevronRight,
  RotateCcw,
} from 'lucide-react';
import { Logo } from '../Logo';
import { useApp } from '../../context/AppContext';

interface NavItem {
  label: string;
  to: string;
  icon: React.FC<{ className?: string }>;
  matchPrefix?: string;
  badge?: string;
}

const ROUTE_META: Record<string, { title: string; subtitle: string }> = {
  '/dashboard': {
    title: 'Dashboard',
    subtitle: 'Track your interview readiness, progress trends, and next placement actions',
  },
  '/setup': {
    title: 'Interview Setup',
    subtitle: 'Configure your AI mock interview category, difficulty, and duration',
  },
  '/instructions': {
    title: 'Interview Instructions',
    subtitle: 'Review the rules, evaluation rubric, and device checks before starting',
  },
  '/result': {
    title: 'Interview Result',
    subtitle: 'Executive score summary, placement verdict, and key takeaways',
  },
  '/evaluation': {
    title: 'Detailed Evaluation',
    subtitle: 'Rubric breakdown across technical accuracy, communication, grammar, and structure',
  },
  '/coach': {
    title: 'Communication Coach',
    subtitle: 'Side-by-side grammar fixes, vocabulary upgrades, and AI-polished rewrites',
  },
  '/history': {
    title: 'Interview History',
    subtitle: 'Review past mock interviews, compare scores, and retake weak topics',
  },
  '/roadmap': {
    title: 'Learning Roadmap',
    subtitle: 'Adaptive 4-week plan tailored to your lowest rubric dimensions',
  },
  '/profile': {
    title: 'Student Profile',
    subtitle: 'Manage academic credentials, technical skills, target roles, and preferences',
  },
};

export const AppShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, interviews, roadmap, logout, resetDemo } = useApp();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);

  const latestId = interviews[0]?.id;

  const pendingTasks = useMemo(
    () => roadmap.reduce((acc, p) => acc + p.tasks.filter((t) => !t.completed).length, 0),
    [roadmap]
  );

  const mainNav: NavItem[] = [
    { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },
    { label: 'New Interview', to: '/setup', icon: SlidersHorizontal, matchPrefix: '/instructions' },
    { label: 'Interview History', to: '/history', icon: History },
    {
      label: 'Learning Roadmap',
      to: '/roadmap',
      icon: Map,
      badge: pendingTasks > 0 ? `${pendingTasks}` : undefined,
    },
  ];

  const insightsNav: NavItem[] = [
    {
      label: 'Latest Result',
      to: latestId ? `/result/${latestId}` : '/result',
      icon: Trophy,
      matchPrefix: '/result',
    },
    {
      label: 'Detailed Evaluation',
      to: latestId ? `/evaluation/${latestId}` : '/evaluation',
      icon: BarChart3,
      matchPrefix: '/evaluation',
    },
    { label: 'Communication Coach', to: '/coach', icon: MessageSquareText },
  ];

  const accountNav: NavItem[] = [{ label: 'Student Profile', to: '/profile', icon: UserCircle2 }];

  const allQuickTargets = [
    ...mainNav,
    ...insightsNav,
    ...accountNav,
    { label: 'Interview Instructions', to: '/instructions', icon: Sparkles },
    { label: 'Live Interview Studio', to: '/interview', icon: Sparkles },
    { label: 'Student Onboarding', to: '/onboarding', icon: Compass },
    { label: 'Landing Page', to: '/', icon: ExternalLink },
  ];

  const filteredTargets = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return allQuickTargets.slice(0, 6);
    return allQuickTargets.filter((t) => t.label.toLowerCase().includes(q)).slice(0, 6);
  }, [searchQuery]);

  const meta = useMemo(() => {
    const base = '/' + location.pathname.split('/')[1];
    return ROUTE_META[base] ?? { title: 'InterviewMate AI', subtitle: 'Placement Readiness Platform' };
  }, [location.pathname]);

  const isActive = (item: NavItem) => {
    if (item.matchPrefix && location.pathname.startsWith(item.matchPrefix)) return true;
    const base = '/' + location.pathname.split('/')[1];
    const targetBase = '/' + item.to.split('/')[1];
    return base === targetBase;
  };

  const renderNavSection = (title: string, items: NavItem[]) => (
    <div className="mb-6">
      <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
        {title}
      </p>
      <div className="space-y-1">
        {items.map((item) => {
          const Icon = item.icon;
          const active = isActive(item);
          return (
            <Link
              key={item.label}
              to={item.to}
              onClick={() => setMobileOpen(false)}
              className={`group flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
                active
                  ? 'bg-indigo-50 text-indigo-700 shadow-xs ring-1 ring-inset ring-indigo-100'
                  : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900'
              }`}
            >
              <span className="flex items-center gap-3 truncate">
                <Icon
                  className={`h-[18px] w-[18px] shrink-0 transition ${
                    active ? 'text-indigo-600' : 'text-slate-400 group-hover:text-slate-600'
                  }`}
                />
                <span className="truncate">{item.label}</span>
              </span>
              {item.badge && (
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                    active ? 'bg-indigo-600 text-white' : 'bg-slate-200/80 text-slate-700'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );

  const sidebarContent = (
    <div className="flex h-full flex-col bg-white">
      <div className="flex h-16 shrink-0 items-center justify-between border-b border-slate-100 px-5">
        <Link to="/" onClick={() => setMobileOpen(false)} className="focus:outline-none">
          <Logo />
        </Link>
        <button
          onClick={() => setMobileOpen(false)}
          className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 lg:hidden"
          aria-label="Close navigation"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-5">
        {/* Compact readiness card */}
        <div className="mb-6 rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50/90 via-white to-violet-50/70 p-3.5">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-indigo-700">
              <Sparkles className="h-3.5 w-3.5" />
              AI Readiness
            </span>
            <span className="font-display text-sm font-bold text-indigo-700">
              {interviews[0]?.overallScore ?? 0}%
            </span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-indigo-100">
            <div
              className="h-full rounded-full brand-gradient transition-all duration-500"
              style={{ width: `${Math.min(100, interviews[0]?.overallScore ?? 72)}%` }}
            />
          </div>
          <p className="mt-2 text-[11px] leading-relaxed text-slate-600">
            {interviews[0]?.overallScore >= 85
              ? 'Strong placement readiness! Keep refining edge cases.'
              : 'On track for 90%+! Complete your next mock loop.'}
          </p>
        </div>

        {renderNavSection('Workspace', mainNav)}
        {renderNavSection('AI Insights', insightsNav)}
        {renderNavSection('Account', accountNav)}
      </div>

      <div className="border-t border-slate-100 p-3">
        <div className="mb-2 grid grid-cols-2 gap-1.5">
          <Link
            to="/onboarding"
            onClick={() => setMobileOpen(false)}
            className="flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 px-2 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-50 hover:text-slate-900"
          >
            <Compass className="h-3.5 w-3.5" />
            Onboarding
          </Link>
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 px-2 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-50 hover:text-slate-900"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Home
          </Link>
        </div>
        <button
          onClick={() => {
            logout();
            navigate('/login');
          }}
          className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-rose-50 hover:text-rose-600"
        >
          <LogOut className="h-4 w-4" />
          Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Desktop Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-slate-200/80 lg:block">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-[2px]"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 w-72 max-w-[82vw] shadow-2xl">{sidebarContent}</aside>
        </div>
      )}

      {/* Main Column */}
      <div className="flex min-h-screen flex-col lg:pl-64">
        {/* Top Navbar */}
        <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center justify-between gap-4 border-b border-slate-200/80 bg-white/85 px-4 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              onClick={() => setMobileOpen(true)}
              className="rounded-xl border border-slate-200 bg-white p-2 text-slate-600 hover:bg-slate-50 lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-xs text-slate-400">
                <span className="hidden sm:inline">InterviewMate AI</span>
                <ChevronRight className="hidden h-3.5 w-3.5 sm:inline" />
                <span className="truncate font-medium text-indigo-600">{meta.title}</span>
              </div>
              <p className="hidden truncate text-xs text-slate-500 md:block">{meta.subtitle}</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* Quick search */}
            <div className="relative hidden md:block">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onFocus={() => setSearchOpen(true)}
                onBlur={() => window.setTimeout(() => setSearchOpen(false), 160)}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Jump to screen..."
                className="w-48 rounded-xl border border-slate-200 bg-slate-50 py-1.5 pl-9 pr-3 text-sm text-slate-700 placeholder:text-slate-400 transition focus:w-60 focus:border-indigo-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-100"
              />
              {searchOpen && (
                <div className="absolute right-0 mt-2 w-64 overflow-hidden rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xl shadow-slate-900/10">
                  {filteredTargets.map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.label}
                        onMouseDown={() => {
                          navigate(item.to);
                          setSearchQuery('');
                          setSearchOpen(false);
                        }}
                        className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-700"
                      >
                        <Icon className="h-4 w-4 text-slate-400" />
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <Link
              to="/setup"
              className="inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-xl brand-gradient px-3.5 py-2 text-xs font-semibold text-white shadow-sm shadow-indigo-500/25 transition hover:opacity-95 sm:px-4 sm:text-sm"
            >
              <Plus className="h-4 w-4 shrink-0" />
              <span className="hidden sm:inline">Start Interview</span>
              <span className="sm:hidden">New</span>
            </Link>

            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => {
                  setNotifOpen((v) => !v);
                  setProfileOpen(false);
                }}
                className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50"
                aria-label="Notifications"
              >
                <Bell className="h-[18px] w-[18px]" />
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-indigo-600 ring-2 ring-white" />
              </button>
              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-900/10">
                  <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
                    <span className="font-display text-sm font-semibold text-slate-900">
                      Notifications
                    </span>
                    <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold text-indigo-600">
                      2 New
                    </span>
                  </div>
                  <div className="divide-y divide-slate-100">
                    <button
                      onClick={() => {
                        setNotifOpen(false);
                        navigate(latestId ? `/evaluation/${latestId}` : '/evaluation');
                      }}
                      className="block w-full px-4 py-3 text-left transition hover:bg-slate-50"
                    >
                      <p className="text-xs font-semibold text-slate-900">
                        AI Evaluation ready ({interviews[0]?.overallScore ?? 86}%)
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        Full feedback & rubric chart generated for your latest loop.
                      </p>
                    </button>
                    <button
                      onClick={() => {
                        setNotifOpen(false);
                        navigate('/roadmap');
                      }}
                      className="block w-full px-4 py-3 text-left transition hover:bg-slate-50"
                    >
                      <p className="text-xs font-semibold text-slate-900">
                        Weekly Roadmap Reminder
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {pendingTasks} personalized practice tasks left to reach 90%+ readiness.
                      </p>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Profile Menu */}
            <div className="relative">
              <button
                onClick={() => {
                  setProfileOpen((v) => !v);
                  setNotifOpen(false);
                }}
                className="flex items-center gap-2.5 rounded-xl border border-slate-200/80 bg-white p-1 pr-2.5 transition hover:border-indigo-200 hover:bg-indigo-50/40"
              >
                <img
                  src={user.avatarUrl}
                  alt={user.fullName}
                  className="h-7 w-7 rounded-lg object-cover"
                />
                <span className="hidden text-left sm:block">
                  <span className="block text-xs font-semibold leading-tight text-slate-900">
                    {user.fullName.split(' ')[0]}
                  </span>
                  <span className="block text-[10px] leading-tight text-slate-500">
                    {user.graduationYear} Batch
                  </span>
                </span>
              </button>
              {profileOpen && (
                <div className="absolute right-0 mt-2 w-56 overflow-hidden rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xl shadow-slate-900/10">
                  <div className="border-b border-slate-100 px-3 py-2.5">
                    <p className="truncate text-sm font-semibold text-slate-900">{user.fullName}</p>
                    <p className="truncate text-xs text-slate-500">{user.email}</p>
                  </div>
                  <button
                    onClick={() => {
                      setProfileOpen(false);
                      navigate('/profile');
                    }}
                    className="mt-1 flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-slate-700 hover:bg-slate-50"
                  >
                    <UserCircle2 className="h-4 w-4 text-slate-400" />
                    Student Profile
                  </button>
                  <button
                    onClick={() => {
                      setProfileOpen(false);
                      navigate('/onboarding');
                    }}
                    className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-slate-700 hover:bg-slate-50"
                  >
                    <Compass className="h-4 w-4 text-slate-400" />
                    Re-run Onboarding
                  </button>
                  <button
                    onClick={() => {
                      setProfileOpen(false);
                      resetDemo();
                    }}
                    className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-slate-700 hover:bg-slate-50"
                  >
                    <RotateCcw className="h-4 w-4 text-slate-400" />
                    Reset Sample Data
                  </button>
                  <div className="my-1 border-t border-slate-100" />
                  <button
                    onClick={() => {
                      setProfileOpen(false);
                      logout();
                      navigate('/login');
                    }}
                    className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-rose-600 hover:bg-rose-50"
                  >
                    <LogOut className="h-4 w-4" />
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <div className="animate-fade-up">{children}</div>
        </main>
      </div>
    </div>
  );
};
