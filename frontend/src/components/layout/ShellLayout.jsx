import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { logout } from '../../store/authSlice.js';

const ShellLayout = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  const roleLinks = {
    teacher: [
      { to: '/teacher/dashboard', label: 'Dashboard' },
      { to: '/teacher/questions', label: 'Question Bank' },
      { to: '/teacher/tests/create', label: 'Create Test' },
      { to: '/teacher/analytics', label: 'Analytics' }
    ],
    student: [
      { to: '/student/dashboard', label: 'Dashboard' },
      { to: '/student/progress', label: 'Progress' }
    ],
    admin: [
      { to: '/admin/dashboard', label: 'Dashboard' },
      { to: '/admin/users', label: 'Users' }
    ]
  };

  const links = user ? roleLinks[user.role] || [] : [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <header className="sticky top-0 z-40 backdrop-blur-md bg-slate-950/70 border-b border-slate-800/60">
        <div className="mx-auto max-w-6xl flex items-center justify-between px-4 py-3">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-accent to-accentSoft shadow-3d-soft flex items-center justify-center">
              <span className="text-xl font-black text-slate-950">S</span>
            </div>
            <div className="flex flex-col">
              <span className="font-semibold tracking-tight">Saavant</span>
              <span className="text-xs text-slate-400">Smart Assessments</span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`relative transition-colors ${
                  location.pathname === link.to ? 'text-accent' : 'text-slate-300 hover:text-accent'
                }`}
              >
                {location.pathname === link.to && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute -bottom-2 left-0 right-0 h-0.5 bg-accent rounded-full"
                  />
                )}
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {user ? (
              <>
                <span className="hidden md:flex text-xs text-slate-400 uppercase tracking-[0.15em]">
                  {user.role}
                </span>
                <button
                  onClick={handleLogout}
                  className="px-3 py-1.5 rounded-full text-xs font-medium bg-slate-800/70 hover:bg-slate-700 text-slate-100 border border-slate-700/80"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-3 py-1.5 rounded-full text-xs font-medium border border-slate-700/80 text-slate-100 hover:bg-slate-800/70"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-1.5 rounded-full text-xs font-semibold bg-accent hover:bg-accentSoft text-slate-950 shadow-3d-soft"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        >
          {children}
        </motion.div>
      </main>
    </div>
  );
};

export default ShellLayout;
