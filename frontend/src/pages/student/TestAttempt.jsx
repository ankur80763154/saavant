import React, { useEffect, useMemo, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../lib/apiClient.js';

const formatTime = (seconds) => {
  const m = Math.floor(seconds / 60)
    .toString()
    .padStart(2, '0');
  const s = (seconds % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
};

const TestAttempt = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [test, setTest] = useState(null);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const load = async () => {
      const res = await api.get(`/student/tests/${id}`);
      setTest(res.data);
      setTimeLeft(res.data.timeLimitMinutes * 60);
    };
    load();
  }, [id]);

  useEffect(() => {
    if (timeLeft === null) return;
    if (timeLeft <= 0) {
      handleSubmit();
      return;
    }
    const timer = setTimeout(() => setTimeLeft((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [timeLeft]);

  const handleChange = (qid, value) => {
    setAnswers((prev) => ({ ...prev, [qid]: value }));
  };

  const handleSubmit = async () => {
    if (!test || submitting) return;
    setSubmitting(true);
    const payload = {
      answers: test.questions.map((q) => ({
        question: q.question._id,
        response: answers[q.question._id] ?? null
      }))
    };
    const res = await api.post(`/student/tests/${test._id}/submit`, payload);
    alert(`Submitted. Score: ${res.data.totalMarksObtained}/${res.data.maxMarks}`);
    navigate('/student/dashboard');
  };

  if (!test) return <p className="text-xs text-slate-400">Loading test…</p>;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-100">{test.title}</h2>
          <p className="text-xs text-slate-400">Subject: {test.subject}</p>
        </div>
        <div className="glass-panel px-4 py-2 text-xs flex flex-col items-end">
          <span className="text-slate-400">Time left</span>
          <span className="text-base font-mono text-accent">{formatTime(timeLeft || 0)}</span>
        </div>
      </div>

      <div className="space-y-3">
        {test.questions.map((q, idx) => (
          <div key={q._id || q.question._id} className="glass-panel p-4 text-xs">
            <p className="text-slate-300 font-medium mb-2">
              Q{idx + 1}. {q.question.title}
            </p>
            {q.question.type === 'mcq' ? (
              <div className="grid md:grid-cols-2 gap-2">
                {q.question.options.map((opt) => (
                  <label
                    key={opt.label}
                    className={`flex items-center gap-2 rounded-lg border px-3 py-2 cursor-pointer text-[11px] ${
                      answers[q.question._id] === opt.label
                        ? 'border-accent bg-accent/10 text-accent'
                        : 'border-slate-700/80 bg-slate-900/70 text-slate-300 hover:border-slate-500'
                    }`}
                  >
                    <input
                      type="radio"
                      className="hidden"
                      name={q.question._id}
                      value={opt.label}
                      checked={answers[q.question._id] === opt.label}
                      onChange={(e) => handleChange(q.question._id, e.target.value)}
                    />
                    <span className="font-semibold">{opt.label}</span>
                    <span>{opt.value}</span>
                  </label>
                ))}
              </div>
            ) : (
              <textarea
                rows={4}
                value={answers[q.question._id] || ''}
                onChange={(e) => handleChange(q.question._id, e.target.value)}
                className="w-full rounded-lg bg-slate-900/70 border border-slate-700/80 px-3 py-2 outline-none focus:ring-1 focus:ring-accent text-xs"
              />
            )}
          </div>
        ))}
      </div>

      <button
        onClick={handleSubmit}
        disabled={submitting}
        className="mt-2 inline-flex items-center justify-center rounded-lg bg-accent hover:bg-accentSoft text-slate-950 text-xs font-semibold px-4 py-2 shadow-3d-soft disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {submitting ? 'Submitting…' : 'Submit test'}
      </button>
    </div>
  );
};

export default TestAttempt;
