import React, { useEffect, useMemo, useState } from 'react';
import { ResponsiveContainer, LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';
import api from '../../lib/apiClient.js';

const TeacherAnalytics = () => {
  const [submissions, setSubmissions] = useState([]);
  const [filters, setFilters] = useState({ subject: 'All', studentId: 'All' });

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get('/teacher/tests');
        const tests = res.data;
        const allSubs = [];
        for (const t of tests) {
          const sRes = await api.get(`/teacher/tests/${t._id}/submissions`);
          sRes.data.forEach((s) => {
            allSubs.push({
              ...s,
              subject: t.subject,
              testTitle: t.title,
              studentId: s.student?._id,
              studentName: s.student?.name
            });
          });
        }
        setSubmissions(allSubs);
      } catch {
        setSubmissions([]);
      }
    };
    load();
  }, []);

  const subjects = useMemo(() => {
    const set = new Set(submissions.map((s) => s.subject || 'General'));
    return ['All', ...Array.from(set)];
  }, [submissions]);

  const students = useMemo(() => {
    const map = new Map();
    submissions.forEach((s) => {
      if (s.studentId && s.studentName && !map.has(s.studentId)) {
        map.set(s.studentId, s.studentName);
      }
    });
    return ['All', ...Array.from(map.entries()).map(([id, name]) => ({ id, name }))];
  }, [submissions]);

  const filtered = submissions.filter((s) => {
    const subjectOk = filters.subject === 'All' || s.subject === filters.subject;
    const studentOk = filters.studentId === 'All' || s.studentId === filters.studentId;
    return subjectOk && studentOk;
  });

  const lineData = filtered
    .slice()
    .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt))
    .map((s) => ({
      name: s.testTitle.slice(0, 10),
      score: s.maxMarks ? (s.totalMarksObtained / s.maxMarks) * 100 : 0
    }));

  const barData = Object.values(
    filtered.reduce((acc, s) => {
      const key = s.subject || 'General';
      if (!acc[key]) acc[key] = { subject: key, total: 0, count: 0 };
      const pct = s.maxMarks ? (s.totalMarksObtained / s.maxMarks) * 100 : 0;
      acc[key].total += pct;
      acc[key].count += 1;
      return acc;
    }, {})
  ).map((row) => ({ subject: row.subject, avg: row.count ? row.total / row.count : 0 }));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Analytics</h2>
          <p className="text-xs text-slate-400 mt-1">Track attempt and accuracy patterns per subject.</p>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <span className="text-slate-400">Subject</span>
          <select
            value={filters.subject}
            onChange={(e) => setFilters({ ...filters, subject: e.target.value })}
            className="rounded-lg bg-slate-900/70 border border-slate-700/80 px-3 py-1.5 outline-none focus:ring-1 focus:ring-accent"
          >
            {subjects.map((s) => (
              <option key={typeof s === 'string' ? s : s.subject}>{s}</option>
            ))}
          </select>

          <span className="ml-4 text-slate-400">Student</span>
          <select
            value={filters.studentId}
            onChange={(e) => setFilters({ ...filters, studentId: e.target.value })}
            className="rounded-lg bg-slate-900/70 border border-slate-700/80 px-3 py-1.5 outline-none focus:ring-1 focus:ring-accent"
          >
            <option value="All">All</option>
            {students
              .filter((s) => s !== 'All')
              .map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
          </select>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="glass-panel p-4 card-3d h-64">
          <p className="text-xs text-slate-400 mb-2">
            {filters.studentId === 'All' ? 'Attempt vs score over time' : 'Student growth over time'}
          </p>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={lineData}>
              <XAxis dataKey="name" stroke="#64748b" fontSize={10} />
              <YAxis stroke="#64748b" fontSize={10} />
              <Tooltip contentStyle={{ background: '#020617', border: '1px solid #1e293b' }} />
              <Line type="monotone" dataKey="score" stroke="#38bdf8" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="glass-panel p-4 card-3d h-64">
          <p className="text-xs text-slate-400 mb-2">Average score by subject</p>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barData}>
              <XAxis dataKey="subject" stroke="#64748b" fontSize={10} />
              <YAxis stroke="#64748b" fontSize={10} />
              <Tooltip contentStyle={{ background: '#020617', border: '1px solid #1e293b' }} />
              <Bar dataKey="avg" fill="#22c55e" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default TeacherAnalytics;
