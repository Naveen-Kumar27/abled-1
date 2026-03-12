import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BookOpen, ChevronRight, Sparkles, Mic, Volume2, Eye, Ear, Hand, LogOut } from 'lucide-react';
import api from '../services/api';

const DISABILITY_META = {
  'Blind': {
    label: 'Visual Impairment',
    emoji: '👁️',
    color: 'from-blue-500 to-indigo-600',
    lightBg: 'bg-blue-50',
    textColor: 'text-blue-700',
    borderColor: 'border-blue-400',
    icon: Eye,
    tips: ['Voice navigation active', 'Text-to-speech on every lesson', 'Audio tracks included', 'Screen reader optimized'],
    greeting: 'Your lessons include audio guides and text-to-speech support.',
  },
  'Deaf & Dumb': {
    label: 'Deaf & Mute',
    emoji: '🤟',
    color: 'from-purple-500 to-pink-600',
    lightBg: 'bg-purple-50',
    textColor: 'text-purple-700',
    borderColor: 'border-purple-400',
    icon: Ear,
    tips: ['Visual-first content', 'Video sign language tutorials', 'Image-based lessons', 'No audio dependency'],
    greeting: 'Your lessons focus on visual learning with images and sign language videos.',
  },
  'Physical Disability': {
    label: 'Physical Disability',
    emoji: '♿',
    color: 'from-emerald-500 to-teal-600',
    lightBg: 'bg-emerald-50',
    textColor: 'text-emerald-700',
    borderColor: 'border-emerald-400',
    icon: Hand,
    tips: ['Full voice navigation', 'Large click targets', 'Simplified layouts', 'Keyboard-only mode'],
    greeting: 'Navigate everything with your voice or keyboard — no mouse needed.',
  },
  'None': {
    label: 'General Learner',
    emoji: '📚',
    color: 'from-gray-500 to-slate-600',
    lightBg: 'bg-gray-50',
    textColor: 'text-gray-700',
    borderColor: 'border-gray-400',
    icon: BookOpen,
    tips: ['All courses available', 'Choose your learning style', 'Explore available tools', 'Full accessibility options'],
    greeting: 'All courses and accessibility tools are available to you.',
  },
};

const CourseCard = ({ course, index }) => (
  <div
    className="card flex flex-col animate-fade-up"
    style={{ animationDelay: `${index * 80}ms` }}
  >
    <div className="p-7 flex-1">
      <div className="flex items-start justify-between mb-4">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-bold" style={{ background: 'rgba(37,99,235,0.1)', color: 'var(--primary)' }}>
          {course.disabilityType}
        </span>
        <BookOpen size={20} style={{ color: 'var(--text-muted)' }} />
      </div>
      <h3 className="text-xl font-bold mb-3" style={{ color: 'var(--text)' }}>{course.title}</h3>
      <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>{course.description}</p>
    </div>
    <div className="px-7 pb-7">
      <Link
        to={`/courses/${course._id}`}
        className="btn-primary w-full justify-center"
        aria-label={`Open ${course.title} course`}
      >
        Start Course <ChevronRight size={16} />
      </Link>
    </div>
  </div>
);

const Dashboard = () => {
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = (() => { try { return JSON.parse(localStorage.getItem('user')); } catch { return null; } })();
  const meta = DISABILITY_META[user?.disabilityType] || DISABILITY_META['None'];
  const DisabilityIcon = meta.icon;

  useEffect(() => {
    if (!user) { navigate('/login'); return; }
    (async () => {
      try {
        const res = await api.get(`/courses?disabilityType=${user.disabilityType}`);
        setCourses(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  if (loading) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4" aria-live="polite" aria-label="Loading dashboard">
      <div className="w-16 h-16 hero-gradient rounded-full animate-pulse" />
      <p className="text-lg font-bold" style={{ color: 'var(--text)' }}>Loading your dashboard…</p>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

      {/* Welcome Banner */}
      <div className={`relative overflow-hidden rounded-3xl bg-gradient-to-r ${meta.color} p-8 mb-10 shadow-xl`}>
        <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full translate-x-1/4 -translate-y-1/4 blur-2xl" />
        <div className="relative flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center text-3xl shadow-lg animate-float">
              {meta.emoji}
            </div>
            <div>
              <p className="text-white/80 text-sm font-semibold">Welcome back,</p>
              <h1 className="text-3xl sm:text-4xl font-black text-white">{user?.name}</h1>
              <p className="text-white/70 text-sm mt-1">{meta.greeting}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-xl text-sm font-semibold transition"
            aria-label="Logout"
          >
            <LogOut size={16} /> Logout
          </button>
        </div>

        {/* Accessibility Tips */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {meta.tips.map(tip => (
            <div key={tip} className="flex items-center gap-2 bg-white/15 rounded-xl px-3 py-2">
              <span className="w-1.5 h-1.5 bg-white rounded-full flex-shrink-0" />
              <span className="text-white/90 text-xs font-medium">{tip}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Voice Commands Quick Reference */}
      <div className="card p-6 mb-10 flex flex-wrap gap-4 items-center" aria-label="Quick voice commands">
        <div className="flex items-center gap-2">
          <Mic size={20} style={{ color: 'var(--primary)' }} />
          <span className="font-bold text-sm" style={{ color: 'var(--text)' }}>Voice Commands:</span>
        </div>
        {['"Read Lesson"', '"Next Chapter"', '"Previous Chapter"', '"Open Courses"', '"Sign Out"'].map(cmd => (
          <span key={cmd} className="px-3 py-1 rounded-full text-xs font-semibold" style={{ background: 'rgba(37,99,235,0.1)', color: 'var(--primary)' }}>
            {cmd}
          </span>
        ))}
      </div>

      {/* Courses Section */}
      <div className="flex items-center justify-between mb-7">
        <h2 className="text-2xl font-black" style={{ color: 'var(--text)' }}>
          <span className="gradient-text">Your Recommended</span> Courses
        </h2>
        <Link to="/courses" className="text-sm font-semibold hover:underline flex items-center gap-1" style={{ color: 'var(--primary)' }}>
          Browse All <ChevronRight size={16} />
        </Link>
      </div>

      {courses.length === 0 ? (
        <div className="card p-10 text-center" role="alert">
          <Sparkles size={40} className="mx-auto mb-4" style={{ color: 'var(--text-muted)' }} />
          <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--text)' }}>No specific courses yet</h3>
          <p className="mb-5" style={{ color: 'var(--text-muted)' }}>Explore all available courses to get started.</p>
          <Link to="/courses" className="btn-primary inline-flex">Browse All Courses <ChevronRight size={16} /></Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {courses.map((course, i) => <CourseCard key={course._id} course={course} index={i} />)}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
