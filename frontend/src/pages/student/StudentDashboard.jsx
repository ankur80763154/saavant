import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../lib/apiClient.js';

const StudentDashboard = () => {
  const [tests, setTests] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get('/student/tests');
        setTests(res.data);
      } catch {
        setTests([]);
      }
    };
    load();
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight">Your tests</h2>
        <p className="text-xs text-slate-400 mt-1">
          Attempt tests with a live timer, then review detailed solutions.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {tests.map((t) => (
          <Link key={t._id} to={`/student/tests/${t._id}`} className="glass-panel p-4 card-3d">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-semibold text-slate-100">{t.title}</h3>
              <span className="text-[10px] uppercase tracking-[0.15em] text-slate-400">
                {t.subject}
              </span>
            </div>
            <p className="text-xs text-slate-400 mb-2">Total marks: {t.totalMarks}</p>
            <p className="text-[11px] text-slate-500">Time limit: {t.timeLimitMinutes} min</p>
          </Link>
        ))}
        {tests.length === 0 && (
          <p className="text-xs text-slate-500">No tests assigned yet.</p>
        )}
      </div>
    </div>
  );
};

export default StudentDashboard;
