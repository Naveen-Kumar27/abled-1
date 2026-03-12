import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Eye, Ear, Hand, ArrowRight, Mic, Volume2, Keyboard, BookOpen, Users, Award } from 'lucide-react';

const FeatureCard = ({ icon: Icon, title, desc, color, delay }) => (
  <div 
    className="animate-fade-up card p-8 flex flex-col items-center text-center group cursor-default"
    style={{ animationDelay: `${delay}ms` }}
  >
    <div className={`w-20 h-20 rounded-2xl flex items-center justify-center mb-5 shadow-lg ${color} group-hover:scale-110 transition-transform duration-300`}>
      <Icon size={36} color="white" />
    </div>
    <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--text)' }}>{title}</h3>
    <p style={{ color: 'var(--text-muted)' }}>{desc}</p>
  </div>
);

const StatCard = ({ number, label }) => (
  <div className="text-center">
    <div className="text-4xl font-black text-white mb-1">{number}</div>
    <div className="text-blue-200 text-sm font-medium">{label}</div>
  </div>
);

const Home = () => {
  return (
    <div>
      {/* ── Hero Section ──────────────────────────────── */}
      <section className="hero-gradient relative overflow-hidden py-24 px-4">
        {/* Background orbs */}
        <div className="absolute top-0 left-0 w-72 h-72 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/20 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl" />

        <div className="relative max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-6 glass-card text-blue-100">
            <Award size={14} /> Inclusive · Accessible · Empowering
          </div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white mb-6 leading-tight animate-fade-up">
            Learning Without <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-400">Barriers</span>
          </h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-10 animate-fade-up" style={{ animationDelay: '100ms' }}>
            A fully accessible learning platform designed for the Blind, Deaf & Dumb, and Physically Disabled — 
            with voice navigation, text-to-speech, and Braille &amp; Sign Language courses.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up" style={{ animationDelay: '200ms' }}>
            <Link 
              to="/register" 
              className="btn-primary text-lg px-8 py-4 justify-center"
              aria-label="Get started, Sign up for free"
            >
              Get Started Free <ArrowRight size={20} />
            </Link>
            <Link 
              to="/login" 
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-full text-lg font-bold text-white glass-card hover:bg-white/20 transition"
              aria-label="Sign in to your account"
            >
              Sign In
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto animate-fade-up" style={{ animationDelay: '300ms' }}>
            <StatCard number="3+" label="Disability Types" />
            <StatCard number="10+" label="Courses" />
            <StatCard number="100%" label="Accessible" />
          </div>
        </div>
      </section>

      {/* ── Disability Categories ─────────────────────── */}
      <section className="py-20 px-4 max-w-7xl mx-auto" aria-label="Disability Support Categories">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-black mb-4" style={{ color: 'var(--text)' }}>
            Built For <span className="gradient-text">Every Learner</span>
          </h2>
          <p style={{ color: 'var(--text-muted)' }} className="text-lg max-w-xl mx-auto">
            Tailored learning paths for every type of disability with specialized tools and content.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 stagger">
          <FeatureCard icon={Eye} title="Visual Support" desc="Audio-based Braille lessons, text-to-speech for every lesson, and full screen reader compatibility." color="bg-gradient-to-br from-blue-500 to-indigo-600" delay={0} />
          <FeatureCard icon={Ear} title="Auditory Support" desc="Visual Sign Language tutorials, captioned videos, and image-based learning for Deaf users." color="bg-gradient-to-br from-purple-500 to-pink-600" delay={100} />
          <FeatureCard icon={Hand} title="Physical Support" desc="Voice-controlled navigation, keyboard-only mode, large UI elements, and simplified layouts." color="bg-gradient-to-br from-emerald-500 to-teal-600" delay={200} />
        </div>
      </section>

      {/* ── Accessibility Features ───────────────────── */}
      <section className="py-20 px-4" style={{ background: 'var(--card-bg)' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-black mb-4" style={{ color: 'var(--text)' }}>
              Powerful <span className="gradient-text">Accessibility Tools</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 stagger">
            {[
              { icon: Mic, label: 'Voice Navigation', desc: 'Navigate hands-free with voice commands', bg: 'bg-blue-50 text-blue-600' },
              { icon: Volume2, label: 'Text-to-Speech', desc: 'Every lesson can be read aloud', bg: 'bg-purple-50 text-purple-600' },
              { icon: Keyboard, label: 'Keyboard Nav', desc: 'Full keyboard-only navigation support', bg: 'bg-emerald-50 text-emerald-600' },
              { icon: BookOpen, label: 'Braille & Sign', desc: 'Specialized courses for communication', bg: 'bg-orange-50 text-orange-600' },
            ].map(({ icon: Icon, label, desc, bg }) => (
              <div key={label} className="card p-6 animate-fade-up">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${bg}`}>
                  <Icon size={22} />
                </div>
                <h3 className="font-bold text-lg mb-2" style={{ color: 'var(--text)' }}>{label}</h3>
                <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ───────────────────────────────── */}
      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <div className="hero-gradient rounded-3xl p-12 shadow-2xl">
            <Users size={48} color="white" className="mx-auto mb-6 animate-float" />
            <h2 className="text-4xl font-black text-white mb-4">Start Learning Today</h2>
            <p className="text-blue-100 text-lg mb-8">No barriers. No limits. Just learning.</p>
            <Link 
              to="/register" 
              className="inline-flex items-center gap-2 bg-white font-bold py-4 px-10 rounded-full text-lg shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
              style={{ color: 'var(--primary)' }}
            >
              Create Free Account <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
