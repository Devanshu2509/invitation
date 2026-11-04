import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Loading } from './components/ui/Loading';
import './App.css';

// Each page loads on demand, so a guest opening an invitation downloads only the invitation,
// not the marketing site, dashboard or editor.
const Home = lazy(() => import('./pages/Home'));
const Auth = lazy(() => import('./pages/Auth'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const EventPage = lazy(() => import('./pages/EventPage'));
const EditorPage = lazy(() => import('./pages/EditorPage'));
const DemoPage = lazy(() => import('./pages/DemoPage'));
const AdminPage = lazy(() => import('./pages/AdminPage'));

function App() {
  return (
    <Suspense fallback={<Loading message="Opening" />}>
    <Routes>
      {/* SaaS Landing Page */}
      <Route path="/" element={<Home />} />
      
      {/* Authentication */}
      <Route path="/login" element={<Auth />} />
      <Route path="/signup" element={<Auth />} />
      
      {/* Protected Dashboard */}
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/dashboard/:tab" element={<Dashboard />} />

      {/* Demos */}
      <Route path="/demo/:themeId" element={<DemoPage />} />

      {/* Admin Panel */}
      <Route path="/admin" element={<AdminPage />} />

      {/* Builder/Editor — owner only */}
      <Route path="/editor/:slug" element={<EditorPage />} />
      
      {/* Public Live Invitation — must be LAST */}
      <Route path="/:slug" element={<EventPage />} />
      
      {/* Redirect unknown routes to home */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
    </Suspense>
  );
}

export default App;
