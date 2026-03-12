import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogOut, User, Home, BookOpen, Settings, Menu, X, Sparkles } from 'lucide-react';
import { useAccessibility } from '../context/AccessibilityContext';

const Navbar = () => {
  const navigate = useNavigate();
  const userStr = localStorage.getItem('user');
  const user = userStr ? JSON.parse(userStr) : null;
  const [mobileOpen, setMobileOpen] = useState(false);
  const { darkMode, setDarkMode } = useAccessibility();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
    setMobileOpen(false);
  };

  const disabilityColors = {
    'Blind': 'from-blue-600 to-indigo-600',
    'Deaf & Dumb': 'from-purple-600 to-pink-600',
    'Physical Disability': 'from-emerald-600 to-teal-600',
    'None': 'from-gray-600 to-slate-600',
  };
  const badgeGradient = user ? (disabilityColors[user.disabilityType] || 'from-blue-600 to-indigo-600') : 'from-blue-600 to-indigo-600';

  return (
    <nav
      className="sticky top-0 z-50 shadow-lg"
      style={{ background: 'var(--card-bg)', borderBottom: '1px solid var(--border)' }}
      role="navigation"
      aria-label="Main Navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 text-xl font-extrabold tracking-tight focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-lg p-1"
            aria-label="Inclusive Learning Platform Home"
            style={{ color: 'var(--text)' }}
          >
            <div className={`bg-gradient-to-br ${badgeGradient} w-9 h-9 rounded-xl flex items-center justify-center shadow-md`}>
              <Sparkles size={18} color="white" />
            </div>
            <span className="hidden sm:block">
              <span style={{ color: 'var(--primary)' }}>ABLEED</span> Platform
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-2">
            {!user ? (
              <>
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className="p-2 rounded-lg text-sm font-medium transition hover:opacity-80"
                  style={{ color: 'var(--text-muted)', background: 'var(--bg)' }}
                  aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
                  title={darkMode ? 'Light Mode' : 'Dark Mode'}
                >
                  {darkMode ? '☀️' : '🌙'}
                </button>
                <Link
                  to="/login"
                  className="px-4 py-2 rounded-xl text-sm font-semibold transition hover:opacity-80"
                  style={{ color: 'var(--text)', background: 'var(--bg)' }}
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 rounded-xl text-sm font-bold text-white shadow-md transition hover:opacity-90"
                  style={{ background: 'linear-gradient(135deg, var(--primary), #7c3aed)' }}
                >
                  Sign Up
                </Link>
              </>
            ) : (
              <>
                <Link
                  to="/dashboard"
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold transition hover:opacity-80"
                  style={{ color: 'var(--text)', background: 'var(--bg)' }}
                  aria-label="Dashboard"
                >
                  <Home size={16} /> Dashboard
                </Link>
                <Link
                  to="/courses"
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold transition hover:opacity-80"
                  style={{ color: 'var(--text)', background: 'var(--bg)' }}
                >
                  <BookOpen size={16} /> Courses
                </Link>
                <Link
                  to="/accessibility"
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold transition hover:opacity-80"
                  style={{ color: 'var(--text)', background: 'var(--bg)' }}
                  aria-label="Accessibility Settings"
                >
                  <Settings size={16} /> A11y
                </Link>
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className="p-2 rounded-xl transition hover:opacity-80"
                  style={{ color: 'var(--text-muted)', background: 'var(--bg)' }}
                  aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
                >
                  {darkMode ? '☀️' : '🌙'}
                </button>

                {/* User badge */}
                <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r ${badgeGradient} text-white text-sm font-semibold shadow-sm`}>
                  <User size={14} />
                  <span>{user.name.split(' ')[0]}</span>
                </div>

                <button
                  onClick={handleLogout}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold transition hover:bg-red-50 hover:text-red-600 focus:outline-none focus:ring-2 focus:ring-red-400"
                  style={{ color: 'var(--text-muted)' }}
                  aria-label="Logout"
                >
                  <LogOut size={16} />
                </button>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-xl"
            style={{ background: 'var(--bg)', color: 'var(--text)' }}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle mobile menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div
            className="md:hidden py-4 border-t space-y-2 animate-fade-up"
            style={{ borderColor: 'var(--border)' }}
            role="menu"
          >
            {!user ? (
              <>
                <Link to="/login" onClick={() => setMobileOpen(false)} className="block px-4 py-3 rounded-xl font-semibold" style={{ color: 'var(--text)', background: 'var(--bg)' }}>Sign In</Link>
                <Link to="/register" onClick={() => setMobileOpen(false)} className="block px-4 py-3 rounded-xl font-bold text-white" style={{ background: 'var(--primary)' }}>Sign Up</Link>
              </>
            ) : (
              <>
                <Link to="/dashboard" onClick={() => setMobileOpen(false)} className="flex items-center gap-2 px-4 py-3 rounded-xl font-semibold" style={{ color: 'var(--text)' }}><Home size={16} />Dashboard</Link>
                <Link to="/courses" onClick={() => setMobileOpen(false)} className="flex items-center gap-2 px-4 py-3 rounded-xl font-semibold" style={{ color: 'var(--text)' }}><BookOpen size={16} />Courses</Link>
                <Link to="/accessibility" onClick={() => setMobileOpen(false)} className="flex items-center gap-2 px-4 py-3 rounded-xl font-semibold" style={{ color: 'var(--text)' }}><Settings size={16} />Accessibility Settings</Link>
                <button onClick={handleLogout} className="flex items-center gap-2 px-4 py-3 rounded-xl font-semibold text-red-500 w-full"><LogOut size={16} />Logout</button>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
