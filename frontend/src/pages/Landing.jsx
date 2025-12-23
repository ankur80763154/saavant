import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Landing = () => {
  return (
    <section className="grid md:grid-cols-[1.2fr,1fr] gap-10 items-center mt-8">
      <div className="space-y-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-slate-700/60 bg-slate-900/40 px-3 py-1 text-xs text-slate-300">
          <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          <span>Live-ready assessment OS for teachers & students</span>
        </div>

        <div className="space-y-4">
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight">
            A 3D-native platform for
            <span className="bg-gradient-to-tr from-accent to-accentSoft bg-clip-text text-transparent">
              {' '}
              smart assessments
            </span>
          </h1>
          <p className="text-slate-300 text-sm md:text-base max-w-xl">
            Saavant combines test authoring, auto-evaluation, and deep progress analytics into a
            single, cinematic interface for modern EdTech teams.
          </p>
        </div>

        <div className="flex gap-3 flex-wrap">
          <Link
            to="/register"
            className="px-5 py-2.5 rounded-full text-sm font-semibold bg-accent hover:bg-accentSoft text-slate-950 shadow-3d-soft"
          >
            Start as Teacher
          </Link>
          <Link
            to="/login"
            className="px-4 py-2.5 rounded-full text-sm font-medium border border-slate-700/80 text-slate-100 hover:bg-slate-900/60"
          >
            Already on Saavant?
          </Link>
        </div>

        <div className="flex gap-8 text-xs text-slate-400">
          <div>
            <p className="font-semibold text-slate-200">Role-aware dashboards</p>
            <p>Teacher, student, admin experiences tuned for daily workflows.</p>
          </div>
          <div>
            <p className="font-semibold text-slate-200">Live analytics</p>
            <p>Attempt, accuracy, and ranking charts update after each test.</p>
          </div>
        </div>
      </div>

      <div className="relative h-[360px] md:h-[420px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="absolute inset-0 glass-panel card-3d flex flex-col justify-between p-5"
        >
          <div className="flex items-center justify-between">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Live overview</p>
            <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-[10px] text-emerald-300 border border-emerald-500/30">
              98.2% uptime
            </span>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-3 text-xs">
              <div className="glass-panel p-3 card-3d">
                <p className="text-slate-400 mb-1">Active Tests</p>
                <p className="text-2xl font-semibold">24</p>
              </div>
              <div className="glass-panel p-3 card-3d">
                <p className="text-slate-400 mb-1">Avg. Score</p>
                <p className="text-2xl font-semibold">74%</p>
              </div>
              <div className="glass-panel p-3 card-3d">
                <p className="text-slate-400 mb-1">Submissions</p>
                <p className="text-2xl font-semibold">1.2k</p>
              </div>
            </div>

            <div className="glass-panel p-4 card-3d">
              <p className="text-xs text-slate-400 mb-2">Attempt vs Accuracy</p>
              <div className="h-28 bg-gradient-to-tr from-slate-900 to-slate-800 rounded-xl flex items-end gap-1 overflow-hidden">
                {Array.from({ length: 16 }).map((_, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-t-xl bg-gradient-to-t from-accentSoft/80 to-emerald-400/90"
                    style={{ height: `${40 + (i % 5) * 10}%` }}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] text-slate-400">
            <p>Designed for laptops, tablets, and exam kiosks.</p>
            <p className="text-slate-300 font-medium">JWT-secured · Mongo-backed</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Landing;
