import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, Mail, Lock, Eye, EyeOff, ArrowRight, Accessibility } from 'lucide-react';
import api from '../services/api';

const DISABILITY_OPTIONS = [
  { value: 'None', label: 'No Disability', emoji: '👤', desc: 'General learner' },
  { value: 'Blind', label: 'Visual Impairment (Blind)', emoji: '👁️', desc: 'Braille & audio-based lessons' },
  { value: 'Deaf & Dumb', label: 'Deaf & Mute', emoji: '🤟', desc: 'Sign language & visual learning' },
  { value: 'Physical Disability', label: 'Physical Disability', emoji: '♿', desc: 'Voice navigation & simplified UI' },
];

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', email: '', password: '', disabilityType: 'None' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [step, setStep] = useState(1); // Step 1: basic info, Step 2: disability selection

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleNext = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.password) {
      setError('Please fill in all fields.');
      return;
    }
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    setError('');
    setStep(2);
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await api.post('/auth/register', formData);
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data));
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Please try again.');
      setStep(1);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[90vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg relative animate-fade-up">
        <div className="card shadow-2xl p-8 sm:p-10" style={{ background: 'var(--card-bg)' }}>

          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 hero-gradient rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
              <Accessibility size={28} color="white" />
            </div>
            <h1 className="text-3xl font-black" style={{ color: 'var(--text)' }}>Create Account</h1>
            <p style={{ color: 'var(--text-muted)' }}>Join our inclusive learning community</p>

            {/* Step indicator */}
            <div className="flex justify-center gap-3 mt-4">
              {[1, 2].map(s => (
                <div key={s} className={`w-3 h-3 rounded-full transition-all duration-300 ${step === s ? 'w-8 bg-blue-600' : step > s ? 'bg-green-500' : 'bg-gray-300'}`} />
              ))}
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-medium" role="alert" aria-live="assertive">
              ⚠ {error}
            </div>
          )}

          {/* Step 1: Info */}
          {step === 1 && (
            <form onSubmit={handleNext} className="space-y-5" noValidate>
              <div>
                <label className="form-label" htmlFor="name">Full Name</label>
                <div className="relative">
                  <User size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
                  <input type="text" name="name" id="name" value={formData.name} onChange={handleChange} required placeholder="Enter Name" className="form-input pl-10" aria-required="true" autoComplete="name" />
                </div>
              </div>
              <div>
                <label className="form-label" htmlFor="email">Email Address</label>
                <div className="relative">
                  <Mail size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
                  <input type="email" name="email" id="email" value={formData.email} onChange={handleChange} required placeholder="you@example.com" className="form-input pl-10" aria-required="true" autoComplete="email" />
                </div>
              </div>
              <div>
                <label className="form-label" htmlFor="password">Password</label>
                <div className="relative">
                  <Lock size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
                  <input type={showPass ? 'text' : 'password'} name="password" id="password" value={formData.password} onChange={handleChange} required placeholder="Minimum 6 characters" className="form-input pl-10 pr-12" aria-required="true" autoComplete="new-password" />
                  <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3.5 top-1/2 -translate-y-1/2" aria-label={showPass ? 'Hide password' : 'Show password'} style={{ color: 'var(--text-muted)' }}>
                    {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
              <button type="submit" className="btn-primary w-full justify-center text-lg py-4 mt-2">
                Continue <ArrowRight size={18} />
              </button>
            </form>
          )}

          {/* Step 2: Disability Selection */}
          {step === 2 && (
            <div className="space-y-4">
              <p className="text-sm font-semibold mb-1" style={{ color: 'var(--text)' }}>
                Select your profile so we can personalize your learning experience:
              </p>
              <div className="space-y-3" role="radiogroup" aria-label="Disability type selection">
                {DISABILITY_OPTIONS.map(opt => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setFormData({ ...formData, disabilityType: opt.value })}
                    className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 flex items-center gap-4 ${formData.disabilityType === opt.value ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-blue-300'}`}
                    style={formData.disabilityType === opt.value ? { borderColor: 'var(--primary)', background: 'rgba(37,99,235,0.08)' } : { borderColor: 'var(--border)', background: 'var(--card-bg)' }}
                    aria-pressed={formData.disabilityType === opt.value}
                    aria-label={opt.label}
                  >
                    <span className="text-3xl">{opt.emoji}</span>
                    <div>
                      <div className="font-bold text-sm" style={{ color: 'var(--text)' }}>{opt.label}</div>
                      <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{opt.desc}</div>
                    </div>
                    {formData.disabilityType === opt.value && (
                      <div className="ml-auto w-5 h-5 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
                        <span className="text-white text-xs">✓</span>
                      </div>
                    )}
                  </button>
                ))}
              </div>
              <div className="flex gap-3 mt-4">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="flex-1 py-3 rounded-xl font-semibold border-2 transition"
                  style={{ borderColor: 'var(--border)', color: 'var(--text)', background: 'var(--bg)' }}
                >
                  ← Back
                </button>
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={loading}
                  className="flex-1 btn-primary justify-center py-3 rounded-xl disabled:opacity-60"
                >
                  {loading ? (
                    <span className="flex items-center gap-2"><span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />Creating…</span>
                  ) : 'Create Account 🎉'}
                </button>
              </div>
            </div>
          )}

          <p className="mt-6 text-center text-sm" style={{ color: 'var(--text-muted)' }}>
            Already have an account?{' '}
            <Link to="/login" className="font-bold hover:underline" style={{ color: 'var(--primary)' }}>Sign in</Link>
          </p>
        </div>

        <p className="text-center text-xs mt-4" style={{ color: 'var(--text-muted)' }}>
          🎙️ Voice command: <strong>"Sign up"</strong> | ♿ Fully keyboard accessible
        </p>
      </div>
    </div>
  );
};

export default Register;
