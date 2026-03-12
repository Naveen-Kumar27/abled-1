import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, ArrowRight, Eye, EyeOff } from 'lucide-react';
import api from '../services/api';

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const response = await api.post('/auth/login', formData);
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data));
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[90vh] flex items-center justify-center px-4 py-12">
      {/* Background gradient */}
      <div className="absolute inset-0 hero-gradient opacity-5 pointer-events-none" />

      <div className="w-full max-w-md relative animate-fade-up">
        {/* Card */}
        <div className="card shadow-2xl p-8 sm:p-10" style={{ background: 'var(--card-bg)' }}>
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 hero-gradient rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
              <Lock size={28} color="white" />
            </div>
            <h1 className="text-3xl font-black" style={{ color: 'var(--text)' }}>Welcome Back</h1>
            <p className="mt-1" style={{ color: 'var(--text-muted)' }}>Sign in to continue learning</p>
          </div>

          {/* Error */}
          {error && (
            <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-medium flex items-start gap-2" role="alert" aria-live="assertive">
              <span className="text-red-500 mt-0.5">⚠</span> {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            {/* Email */}
            <div>
              <label className="form-label" htmlFor="email">Email Address</label>
              <div className="relative">
                <Mail size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'var(--text-muted)' }} />
                <input
                  type="email"
                  name="email"
                  id="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                  className="form-input pl-10"
                  aria-required="true"
                  aria-label="Email address"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="form-label" htmlFor="password">Password</label>
              <div className="relative">
                <Lock size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'var(--text-muted)' }} />
                <input
                  type={showPass ? 'text' : 'password'}
                  name="password"
                  id="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  className="form-input pl-10 pr-12"
                  aria-required="true"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 rounded"
                  aria-label={showPass ? 'Hide password' : 'Show password'}
                  style={{ color: 'var(--text-muted)' }}
                >
                  {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full justify-center text-lg py-4 mt-2 disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none"
              aria-label={loading ? 'Signing in, please wait' : 'Sign In'}
            >
              {loading ? (
                <span className="flex items-center gap-2"><span className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" /> Signing In…</span>
              ) : (
                <span className="flex items-center gap-2">Sign In <ArrowRight size={18} /></span>
              )}
            </button>
          </form>

          <p className="mt-6 text-center text-sm" style={{ color: 'var(--text-muted)' }}>
            Don't have an account?{' '}
            <Link to="/register" className="font-bold hover:underline" style={{ color: 'var(--primary)' }}>
              Create one free
            </Link>
          </p>
        </div>

        {/* Accessibility note */}
        <p className="text-center text-xs mt-4" style={{ color: 'var(--text-muted)' }}>
          🎙️ Voice command: <strong>"Sign in"</strong> | ♿ Fully keyboard accessible
        </p>
      </div>
    </div>
  );
};

export default Login;
