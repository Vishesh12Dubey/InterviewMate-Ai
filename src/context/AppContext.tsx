import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type {
  InterviewConfig,
  InterviewRecord,
  RoadmapPhase,
  ToastMessage,
  UserProfile,
} from '../types';
import {
  DEFAULT_INTERVIEW_CONFIG,
  DEFAULT_USER_PROFILE,
  INITIAL_INTERVIEW_HISTORY,
  INITIAL_ROADMAP_PHASES,
} from '../data/mockData';

interface AppStateContextValue {
  isAuthenticated: boolean;
  user: UserProfile;
  interviewConfig: InterviewConfig;
  interviews: InterviewRecord[];
  roadmap: RoadmapPhase[];
  toasts: ToastMessage[];
  login: (email?: string, name?: string) => void;
  signup: (name: string, email: string) => void;
  logout: () => void;
  updateProfile: (patch: Partial<UserProfile>) => void;
  updateInterviewConfig: (patch: Partial<InterviewConfig>) => void;
  addInterviewRecord: (record: InterviewRecord) => void;
  markCoachReviewed: (interviewId: string, questionId: string) => void;
  toggleRoadmapTask: (phaseId: string, taskId: string) => void;
  addToast: (toast: Omit<ToastMessage, 'id'>) => void;
  dismissToast: (id: string) => void;
  resetDemo: () => void;
}

const STORAGE_KEY = 'interviewmate_ai_state_v1';

interface PersistedState {
  isAuthenticated: boolean;
  user: UserProfile;
  interviewConfig: InterviewConfig;
  interviews: InterviewRecord[];
  roadmap: RoadmapPhase[];
}

function loadPersisted(): PersistedState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as PersistedState;
  } catch {
    return null;
  }
}

const AppContext = createContext<AppStateContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const initial = useMemo(() => loadPersisted(), []);

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(
    initial?.isAuthenticated ?? true
  );
  const [user, setUser] = useState<UserProfile>(initial?.user ?? DEFAULT_USER_PROFILE);
  const [interviewConfig, setInterviewConfig] = useState<InterviewConfig>(
    initial?.interviewConfig ?? DEFAULT_INTERVIEW_CONFIG
  );
  const [interviews, setInterviews] = useState<InterviewRecord[]>(
    initial?.interviews?.length ? initial.interviews : INITIAL_INTERVIEW_HISTORY
  );
  const [roadmap, setRoadmap] = useState<RoadmapPhase[]>(
    initial?.roadmap?.length ? initial.roadmap : INITIAL_ROADMAP_PHASES
  );
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    try {
      const payload: PersistedState = {
        isAuthenticated,
        user,
        interviewConfig,
        interviews,
        roadmap,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [isAuthenticated, user, interviewConfig, interviews, roadmap]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback((toast: Omit<ToastMessage, 'id'>) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-3), { ...toast, id }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  }, []);

  const login = useCallback(
    (email?: string, name?: string) => {
      setIsAuthenticated(true);
      if (email || name) {
        setUser((prev) => ({
          ...prev,
          email: email?.trim() || prev.email,
          fullName: name?.trim() || prev.fullName,
        }));
      }
      addToast({
        title: 'Welcome back!',
        description: `Signed in as ${name?.trim() || user.fullName}.`,
        variant: 'success',
      });
    },
    [addToast, user.fullName]
  );

  const signup = useCallback(
    (name: string, email: string) => {
      setIsAuthenticated(true);
      setUser((prev) => ({
        ...prev,
        fullName: name.trim() || prev.fullName,
        email: email.trim() || prev.email,
        onboarded: false,
      }));
      addToast({
        title: 'Account created',
        description: 'Let’s personalize your placement roadmap.',
        variant: 'success',
      });
    },
    [addToast]
  );

  const logout = useCallback(() => {
    setIsAuthenticated(false);
    addToast({
      title: 'Signed out',
      description: 'Your progress is safely saved locally.',
      variant: 'info',
    });
  }, [addToast]);

  const updateProfile = useCallback((patch: Partial<UserProfile>) => {
    setUser((prev) => ({ ...prev, ...patch }));
  }, []);

  const updateInterviewConfig = useCallback((patch: Partial<InterviewConfig>) => {
    setInterviewConfig((prev) => ({ ...prev, ...patch }));
  }, []);

  const addInterviewRecord = useCallback(
    (record: InterviewRecord) => {
      setInterviews((prev) => [record, ...prev]);
      addToast({
        title: 'Evaluation ready!',
        description: `Scored ${record.overallScore}% on ${record.title}.`,
        variant: 'success',
      });
    },
    [addToast]
  );

  const markCoachReviewed = useCallback((interviewId: string, questionId: string) => {
    setInterviews((prev) =>
      prev.map((rec) =>
        rec.id !== interviewId
          ? rec
          : {
              ...rec,
              questions: rec.questions.map((q) =>
                q.questionId === questionId ? { ...q, coachReviewed: !q.coachReviewed } : q
              ),
            }
      )
    );
  }, []);

  const toggleRoadmapTask = useCallback((phaseId: string, taskId: string) => {
    setRoadmap((prev) =>
      prev.map((phase) =>
        phase.id !== phaseId
          ? phase
          : {
              ...phase,
              tasks: phase.tasks.map((task) =>
                task.id === taskId ? { ...task, completed: !task.completed } : task
              ),
            }
      )
    );
  }, []);

  const resetDemo = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setIsAuthenticated(true);
    setUser(DEFAULT_USER_PROFILE);
    setInterviewConfig(DEFAULT_INTERVIEW_CONFIG);
    setInterviews(INITIAL_INTERVIEW_HISTORY);
    setRoadmap(INITIAL_ROADMAP_PHASES);
    addToast({
      title: 'Demo reset',
      description: 'Sample student data restored.',
      variant: 'info',
    });
  }, [addToast]);

  const value: AppStateContextValue = {
    isAuthenticated,
    user,
    interviewConfig,
    interviews,
    roadmap,
    toasts,
    login,
    signup,
    logout,
    updateProfile,
    updateInterviewConfig,
    addInterviewRecord,
    markCoachReviewed,
    toggleRoadmapTask,
    addToast,
    dismissToast,
    resetDemo,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
