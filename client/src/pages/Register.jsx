import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';

const Register = ({ onAuth }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await api.post('/auth/register', { name, email, password });
      onAuth(res.data.token, res.data.user);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Unable to register. Please try a different email.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center py-10 px-4 bg-gradient-to-b from-slate-950 via-slate-950 to-slate-950">
      <div className="cw-shell flex justify-center">
        <div className="w-full max-w-md cw-glass px-6 py-7">
          <div className="mb-6 text-center">
            <span className="inline-flex items-center justify-center cw-chip px-3 py-1 text-[11px] text-indigo-100">
              Create your CardWise AI account
            </span>
            <h1 className="font-display text-2xl mt-4 font-semibold tracking-tight">
              Join CardWise AI
            </h1>
            <p className="mt-2 text-xs text-slate-300">
              Add your cards once, then let CardWise handle the optimisations.
            </p>
          </div>

          {error && (
            <div className="mb-4 text-xs text-red-400 bg-red-500/10 border border-red-500/40 rounded-md px-3 py-2">
              {error}
            </div>
          )}

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="space-y-1">
              <label className="block text-xs text-slate-300">Name</label>
              <input
                type="text"
                className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                required
              />
            </div>
            <div className="space-y-1">
              <label className="block text-xs text-slate-300">Email</label>
              <input
                type="email"
                className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
              />
            </div>
            <div className="space-y-1">
              <label className="block text-xs text-slate-300">Password</label>
              <input
                type="password"
                className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Choose a strong password"
                required
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-full bg-gradient-to-r from-indigo-500 to-fuchsia-500 hover:from-indigo-400 hover:to-fuchsia-400 disabled:opacity-60 disabled:cursor-not-allowed text-sm font-medium py-2.5 mt-1 shadow-lg shadow-indigo-500/30 transition-transform active:scale-[0.99]"
            >
              {loading ? 'Creating account…' : 'Create account'}
            </button>
          </form>

          <p className="mt-5 text-[11px] text-slate-400 text-center">
            Already using CardWise AI?{' '}
            <Link to="/login" className="text-indigo-400 hover:text-indigo-300">
              Sign in instead
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;




