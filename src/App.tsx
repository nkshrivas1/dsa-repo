import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { LandingPage } from './pages/LandingPage';
import { useAppStore } from './store/useAppStore';

const DashboardPage = lazy(() =>
  import('./pages/DashboardPage').then((m) => ({ default: m.DashboardPage }))
);
const TopicLearnPage = lazy(() =>
  import('./pages/TopicLearnPage').then((m) => ({ default: m.TopicLearnPage }))
);
const ComplexityPage = lazy(() =>
  import('./pages/ComplexityPage').then((m) => ({ default: m.ComplexityPage }))
);
const PracticePage = lazy(() =>
  import('./pages/PracticePage').then((m) => ({ default: m.PracticePage }))
);
const RoadmapPage = lazy(() =>
  import('./pages/RoadmapPage').then((m) => ({ default: m.RoadmapPage }))
);
const PracticeTrackerPage = lazy(() =>
  import('./pages/PracticeTrackerPage').then((m) => ({ default: m.PracticeTrackerPage }))
);

const RouteFallback = () => (
  <div className="flex min-h-screen items-center justify-center bg-[#f7f8fa] text-sm text-slate-600 dark:bg-[#111318] dark:text-slate-300">
    Loading DSAverse...
  </div>
);

export function App() {
  const theme = useAppStore((s) => s.theme);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
  }, [theme]);

  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/learn" element={<Navigate to="/learn/dsa/singly-linked-list-insertion" replace />} />
          <Route path="/learn/dsa" element={<Navigate to="/learn/dsa/singly-linked-list-insertion" replace />} />
          <Route path="/learn/oops" element={<Navigate to="/learn/oops/oop-intro-concepts" replace />} />
          <Route path="/learn/dsa/:topicId" element={<TopicLearnPage expectedSubject="dsa" />} />
          <Route path="/learn/oops/:topicId" element={<TopicLearnPage expectedSubject="oops" />} />
          <Route path="/learn/:topicId" element={<TopicLearnPage />} />
          <Route path="/complexity" element={<ComplexityPage />} />
          <Route path="/practice" element={<PracticePage />} />
          <Route path="/practice/dsa" element={<PracticePage initialTrack="dsa" />} />
          <Route path="/practice/oops" element={<PracticePage initialTrack="oops" />} />
          <Route path="/practice/daa" element={<PracticePage initialTrack="daa" />} />
          <Route path="/practice/daa/:unitSlug" element={<PracticePage initialTrack="daa" />} />
          <Route path="/roadmap" element={<RoadmapPage />} />
          <Route path="/tracker" element={<PracticeTrackerPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
