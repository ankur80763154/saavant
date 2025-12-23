import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../../lib/apiClient.js';
import { setCredentials } from '../../store/authSlice.js';

const Register = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'teacher' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await api.post('/auth/register', form);
      dispatch(setCredentials(res.data));
      const role = res.data.user.role;
      if (role === 'teacher') navigate('/teacher/dashboard');
      else if (role === 'student') navigate('/student/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to register');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel p-6 card-3d"
      >
        <h2 className="text-xl font-semibold mb-1">Create your space</h2>
        <p className="text-xs text-slate-400 mb-6">
          Choose your role now—you can always invite others later.
        </p>

        <form onSubmit={onSubmit} className="space-y-4 text-sm">
          <div className="space-y-1">
            <label className="text-slate-300">Full name</label>
            <input
              name="name"
              value={form.name}
              onChange={onChange}
              className="w-full rounded-lg bg-slate-900/70 border border-slate-700/80 px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-accent"
              required
            />
          </div>
          <div className="space-y-1">
            <label className="text-slate-300">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={onChange}
              className="w-full rounded-lg bg-slate-900/70 border border-slate-700/80 px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-accent"
              required
            />
          </div>
          <div className="space-y-1">
            <label className="text-slate-300">Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={onChange}
              className="w-full rounded-lg bg-slate-900/70 border border-slate-700/80 px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-accent"
              required
            />
          </div>
          <div className="space-y-1">
            <label className="text-slate-300">I’m signing up as</label>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {['teacher', 'student'].map((role) => (
                <button
                  key={role}
                  type="button"
                  onClick={() => setForm({ ...form, role })}
                  className={`rounded-lg border px-3 py-2 text-left transition-colors ${
                    form.role === role
                      ? 'border-accent bg-accent/10 text-accent'
                      : 'border-slate-700/80 bg-slate-900/70 text-slate-300 hover:border-slate-500'
                  }`}
                >
                  <span className="block font-semibold capitalize">{role}</span>
                  <span className="block text-[10px] text-slate-400">
                    {role === 'teacher' ? 'Create banks, tests & analytics' : 'Attempt tests & track progress'}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {error && <p className="text-xs text-red-400">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 px-4 py-2 rounded-lg bg-accent hover:bg-accentSoft text-slate-950 text-sm font-semibold shadow-3d-soft disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? 'Creating...' : 'Create account'}
          </button>
        </form>

        <p className="mt-4 text-xs text-slate-400">
          Already have an account?{' '}
          <Link to="/login" className="text-accent hover:text-accentSoft">
            Sign in
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Register;
