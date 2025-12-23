import React, { useEffect, useState } from 'react';
import api from '../../lib/apiClient.js';

const AdminDashboard = () => {
  const [overview, setOverview] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get('/admin/analytics/overview');
        setOverview(res.data);
      } catch {
        setOverview(null);
      }
    };
    load();
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight">Platform overview</h2>
        <p className="text-xs text-slate-400 mt-1">
          Monitor usage across teachers, students, tests, and submissions.
        </p>
      </div>

      <div className="grid md:grid-cols-4 gap-4">
        <div className="glass-panel p-4 card-3d">
          <p className="text-xs text-slate-400 mb-1">Users</p>
          <p className="text-3xl font-semibold">{overview?.totalUsers ?? '–'}</p>
        </div>
        <div className="glass-panel p-4 card-3d">
          <p className="text-xs text-slate-400 mb-1">Teachers</p>
          <p className="text-3xl font-semibold">{overview?.totalTeachers ?? '–'}</p>
        </div>
        <div className="glass-panel p-4 card-3d">
          <p className="text-xs text-slate-400 mb-1">Students</p>
          <p className="text-3xl font-semibold">{overview?.totalStudents ?? '–'}</p>
        </div>
        <div className="glass-panel p-4 card-3d">
          <p className="text-xs text-slate-400 mb-1">Submissions</p>
          <p className="text-3xl font-semibold">{overview?.totalSubmissions ?? '–'}</p>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
