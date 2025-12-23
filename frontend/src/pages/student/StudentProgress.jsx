import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ResponsiveContainer, LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, Tooltip } from 'recharts';
import api from '../../lib/apiClient.js';

const COLORS = ['#22c55e', '#ef4444'];

const StudentProgress = () => {
  const [data, setData] = useState([]);
  const [subject, setSubject] = useState('All');
  const reportRef = useRef(null);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get('/student/analytics/progress');
        setData(res.data.submissions || []);
      } catch {
        setData([]);
      }
    };
    load();
  }, []);

  const subjects = useMemo(() => {
    const set = new Set(data.map((d) => d.subject || 'General'));
    return ['All', ...Array.from(set)];
  }, [data]);

  const filtered = data.filter((d) => subject === 'All' || d.subject === subject);

  const lineData = filtered.map((d) => ({
    date: new Date(d.date).toLocaleDateString(),
    score: d.score
  }));

  const barData = Object.values(
    filtered.reduce((acc, d) => {
      const key = d.subject || 'General';
      if (!acc[key]) acc[key] = { subject: key, total: 0, count: 0 };
      acc[key].total += d.score;
      acc[key].count += 1;
      return acc;
    }, {})
  ).map((row) => ({ subject: row.subject, avg: row.count ? row.total / row.count : 0 }));

  const accuracy = useMemo(() => {
    if (filtered.length === 0) return { correct: 0, incorrect: 0 };
    const correct = filtered.reduce((sum, d) => sum + d.score, 0) / (filtered.length * 100);
    const pct = Math.round(correct * 100);
    return { correct: pct, incorrect: 100 - pct };
  }, [filtered]);

  const pieData = [
    { name: 'Correct', value: accuracy.correct },
    { name: 'Mistakes', value: accuracy.incorrect }
  ];

  const downloadAsPdf = () => {
    if (!reportRef.current) return;
    const printContents = reportRef.current.innerHTML;
    const w = window.open('', '', 'height=600,width=800');
    w.document.write('<html><head><title>Saavant Progress Report</title></head><body>');
    w.document.write(printContents);
    w.document.write('</body></html>');
    w.document.close();
    w.focus();
    w.print();
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Progress report</h2>
          <p className="text-xs text-slate-400 mt-1">
            Visualize performance over time, by subject, and by accuracy.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <span className="text-slate-400">Subject</span>
          <select
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="rounded-lg bg-slate-900/70 border border-slate-700/80 px-3 py-1.5 outline-none focus:ring-1 focus:ring-accent"
          >
            {subjects.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          <button
            onClick={downloadAsPdf}
            className="ml-2 rounded-full bg-accent hover:bg-accentSoft text-slate-950 px-3 py-1.5 font-semibold shadow-3d-soft"
          >
            Download PDF
          </button>
        </div>
      </div>

      <div ref={reportRef} className="space-y-4">
        <div className="glass-panel p-4 card-3d h-64">
          <p className="text-xs text-slate-400 mb-2">Performance over time</p>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={lineData}>
              <XAxis dataKey="date" stroke="#64748b" fontSize={10} />
              <YAxis stroke="#64748b" fontSize={10} />
              <Tooltip contentStyle={{ background: '#020617', border: '1px solid #1e293b' }} />
              <Line type="monotone" dataKey="score" stroke="#38bdf8" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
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

          <div className="glass-panel p-4 card-3d h-64 flex flex-col items-center justify-center">
            <p className="text-xs text-slate-400 mb-2">Accuracy vs mistakes</p>
            <ResponsiveContainer width="100%" height="80%">
              <PieChart>
                <Pie data={pieData} dataKey="value" nameKey="name" outerRadius={70} label>
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: '#020617', border: '1px solid #1e293b' }} />
              </PieChart>
            </ResponsiveContainer>
            <p className="mt-2 text-xs text-slate-300">
              Accuracy: <span className="font-semibold text-emerald-400">{accuracy.correct}%</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentProgress;
