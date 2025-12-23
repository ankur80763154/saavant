import React, { useEffect, useState } from 'react';
import api from '../../lib/apiClient.js';

const TeacherDashboard = () => {
  const [overview, setOverview] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get('/teacher/analytics/overview');
        setOverview(res.data);
      } catch {
        setOverview(null);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Teacher cockpit</h2>
          <p className="text-xs text-slate-400 mt-1">
            Curate question banks, orchestrate tests, and monitor student performance in real time.
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="glass-panel p-4 card-3d">
          <p className="text-xs text-slate-400 mb-1">Total tests</p>
          <p className="text-3xl font-semibold">{overview?.totalTests ?? '–'}</p>
        </div>
        <div className="glass-panel p-4 card-3d">
          <p className="text-xs text-slate-400 mb-1">Submissions</p>
          <p className="text-3xl font-semibold">{overview?.totalSubmissions ?? '–'}</p>
        </div>
        <div className="glass-panel p-4 card-3d">
          <p className="text-xs text-slate-400 mb-1">Average score</p>
          <p className="text-3xl font-semibold">
            {overview ? `${overview.averageScore.toFixed(1)}%` : '–'}
          </p>
        </div>
      </div>

      <div className="glass-panel p-4 card-3d">
        <p className="text-xs text-slate-400 mb-3">Next steps</p>
        <ol className="space-y-2 text-xs text-slate-300 list-decimal list-inside">
          <li>Create a subject-tagged question bank with detailed solutions.</li>
          <li>Assemble a time-bound test with negative marking, then assign to a batch.</li>
          <li>Watch attempt vs accuracy curves from the analytics tab after submissions.</li>
        </ol>
      </div>
    </div>
  );
};

export default TeacherDashboard;
