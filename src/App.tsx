import { Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import EventPage from './pages/EventPage';
import DemoPage from './pages/DemoPage';
import './App.css';

function App() {
  return (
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
      
      {/* Slug-based Event Pages (Public & Builder) - Must be LAST */}
      <Route path="/:slug" element={<EventPage />} />
      
      {/* Redirect unknown routes to home */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
