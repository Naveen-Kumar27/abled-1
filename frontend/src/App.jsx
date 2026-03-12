import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AccessibilityProvider } from './context/AccessibilityContext';
import Navbar from './components/Navbar';
import VoiceIndicator from './components/VoiceIndicator';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import CourseList from './pages/CourseList';
import Chapter from './pages/Chapter';
import AccessibilitySettings from './pages/AccessibilitySettings';
import useVoiceNavigation from './hooks/useVoiceNavigation';

const GlobalVoiceNavigation = () => {
  useVoiceNavigation();
  return null;
};

function App() {
  return (
    <AccessibilityProvider>
      <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <GlobalVoiceNavigation />
        <a href="#main-content" className="skip-nav">Skip to Main Content</a>
        <div className="min-h-screen" style={{ backgroundColor: 'var(--bg)', color: 'var(--text)' }}>
          <Navbar />
          <main id="main-content" className="pb-16">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/courses" element={<CourseList />} />
              <Route path="/courses/:id" element={<CourseList />} />
              <Route path="/courses/:courseId/chapter/:chapterId" element={<Chapter />} />
              <Route path="/accessibility" element={<AccessibilitySettings />} />
            </Routes>
          </main>
          <VoiceIndicator />
        </div>
      </Router>
    </AccessibilityProvider>
  );
}

export default App;
