import React, { useEffect } from 'react';
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { AppShell } from './components/layout/AppShell';
import { ToastContainer } from './components/ui/ToastContainer';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

import { LandingPage } from './pages/LandingPage';
import { SignUpPage } from './pages/SignUpPage';
import { LoginPage } from './pages/LoginPage';
import { OnboardingPage } from './pages/OnboardingPage';
import { DashboardPage } from './pages/DashboardPage';
import { InterviewSetupPage } from './pages/InterviewSetupPage';
import { InterviewInstructionsPage } from './pages/InterviewInstructionsPage';
import { LiveInterviewPage } from './pages/LiveInterviewPage';
import { InterviewResultPage } from './pages/InterviewResultPage';
import { DetailedEvaluationPage } from './pages/DetailedEvaluationPage';
import { CommunicationCoachPage } from './pages/CommunicationCoachPage';
import { InterviewHistoryPage } from './pages/InterviewHistoryPage';
import { LearningRoadmapPage } from './pages/LearningRoadmapPage';
import { StudentProfilePage } from './pages/StudentProfilePage';

function withShell(node: React.ReactNode) {
  return <AppShell>{node}</AppShell>;
}

export function App() {
  return (
    <AppProvider>
      <HashRouter>
        <ScrollToTop />
        <Routes>
          {/* Public & Auth / Onboarding Screens */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/onboarding" element={<OnboardingPage />} />

          {/* Distraction-free Live Interview Studio */}
          <Route path="/interview" element={<LiveInterviewPage />} />

          {/* Authenticated SaaS Shell Screens */}
          <Route path="/dashboard" element={withShell(<DashboardPage />)} />
          <Route path="/setup" element={withShell(<InterviewSetupPage />)} />
          <Route path="/instructions" element={withShell(<InterviewInstructionsPage />)} />
          <Route path="/result" element={withShell(<InterviewResultPage />)} />
          <Route path="/result/:id" element={withShell(<InterviewResultPage />)} />
          <Route path="/evaluation" element={withShell(<DetailedEvaluationPage />)} />
          <Route path="/evaluation/:id" element={withShell(<DetailedEvaluationPage />)} />
          <Route path="/coach" element={withShell(<CommunicationCoachPage />)} />
          <Route path="/history" element={withShell(<InterviewHistoryPage />)} />
          <Route path="/roadmap" element={withShell(<LearningRoadmapPage />)} />
          <Route path="/profile" element={withShell(<StudentProfilePage />)} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <ToastContainer />
      </HashRouter>
    </AppProvider>
  );
}

export default App;
