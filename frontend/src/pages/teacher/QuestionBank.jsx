import React, { useEffect, useState } from 'react';
import api from '../../lib/apiClient.js';

const QuestionBank = () => {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    title: '',
    subject: '',
    chapter: '',
    difficulty: 'medium',
    type: 'mcq',
    options: ['', '', '', ''],
    correctAnswer: '',
    solution: ''
  });

  const loadQuestions = async () => {
    try {
      const res = await api.get('/teacher/questions');
      setQuestions(res.data);
    } catch {
      setQuestions([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadQuestions();
  }, []);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onOptionChange = (idx, value) => {
    const next = [...form.options];
    next[idx] = value;
    setForm({ ...form, options: next });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      options: form.options.map((v, i) => ({ label: String.fromCharCode(65 + i), value: v })),
      correctAnswer: form.correctAnswer
    };
    await api.post('/teacher/questions', payload);
    setForm({
      title: '',
      subject: '',
      chapter: '',
      difficulty: 'medium',
      type: 'mcq',
      options: ['', '', '', ''],
      correctAnswer: '',
      solution: ''
    });
    loadQuestions();
  };

  return (
    <div className="grid md:grid-cols-[1.2fr,0.9fr] gap-6 items-start">
      <div className="glass-panel p-5 card-3d">
        <h2 className="text-lg font-semibold mb-1">Question bank</h2>
        <p className="text-xs text-slate-400 mb-4">Create reusable items with answers & solutions.</p>

        <form onSubmit={onSubmit} className="space-y-3 text-xs">
          <div className="grid md:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-slate-300">Title</label>
              <input
                name="title"
                value={form.title}
                onChange={onChange}
                className="w-full rounded-lg bg-slate-900/70 border border-slate-700/80 px-3 py-2 outline-none focus:ring-1 focus:ring-accent"
                required
              />
            </div>
            <div className="space-y-1">
              <label className="text-slate-300">Subject</label>
              <input
                name="subject"
                value={form.subject}
                onChange={onChange}
                className="w-full rounded-lg bg-slate-900/70 border border-slate-700/80 px-3 py-2 outline-none focus:ring-1 focus:ring-accent"
                required
              />
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-3">
            <div className="space-y-1">
              <label className="text-slate-300">Chapter</label>
              <input
                name="chapter"
                value={form.chapter}
                onChange={onChange}
                className="w-full rounded-lg bg-slate-900/70 border border-slate-700/80 px-3 py-2 outline-none focus:ring-1 focus:ring-accent"
              />
            </div>
            <div className="space-y-1">
              <label className="text-slate-300">Difficulty</label>
              <select
                name="difficulty"
                value={form.difficulty}
                onChange={onChange}
                className="w-full rounded-lg bg-slate-900/70 border border-slate-700/80 px-3 py-2 outline-none focus:ring-1 focus:ring-accent"
              >
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-slate-300">Type</label>
              <select
                name="type"
                value={form.type}
                onChange={onChange}
                className="w-full rounded-lg bg-slate-900/70 border border-slate-700/80 px-3 py-2 outline-none focus:ring-1 focus:ring-accent"
              >
                <option value="mcq">MCQ</option>
                <option value="subjective">Subjective</option>
              </select>
            </div>
          </div>

          {form.type === 'mcq' && (
            <div className="grid grid-cols-2 gap-3">
              {form.options.map((opt, idx) => (
                <div key={idx} className="space-y-1">
                  <label className="text-slate-300 text-[11px]">Option {String.fromCharCode(65 + idx)}</label>
                  <input
                    value={opt}
                    onChange={(e) => onOptionChange(idx, e.target.value)}
                    className="w-full rounded-lg bg-slate-900/70 border border-slate-700/80 px-3 py-2 outline-none focus:ring-1 focus:ring-accent"
                  />
                </div>
              ))}
            </div>
          )}

          {form.type === 'mcq' && (
            <div className="space-y-1">
              <label className="text-slate-300">Correct option (A/B/C/D)</label>
              <input
                name="correctAnswer"
                value={form.correctAnswer}
                onChange={onChange}
                className="w-24 rounded-lg bg-slate-900/70 border border-slate-700/80 px-3 py-2 outline-none focus:ring-1 focus:ring-accent"
                maxLength={1}
              />
            </div>
          )}

          <div className="space-y-1">
            <label className="text-slate-300">Solution / explanation</label>
            <textarea
              name="solution"
              value={form.solution}
              onChange={onChange}
              rows={3}
              className="w-full rounded-lg bg-slate-900/70 border border-slate-700/80 px-3 py-2 outline-none focus:ring-1 focus:ring-accent text-xs"
            />
          </div>

          <button
            type="submit"
            className="mt-2 inline-flex items-center justify-center rounded-lg bg-accent hover:bg-accentSoft text-slate-950 text-xs font-semibold px-4 py-2 shadow-3d-soft"
          >
            Add to bank
          </button>
        </form>
      </div>

      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-slate-200">Recent questions</h3>
        <div className="space-y-2 max-h-[460px] overflow-y-auto pr-1">
          {loading && <p className="text-xs text-slate-400">Loading...</p>}
          {!loading && questions.length === 0 && (
            <p className="text-xs text-slate-500">No questions yet. Start by adding one.</p>
          )}
          {questions.map((q) => (
            <div key={q._id} className="glass-panel p-3 text-xs">
              <div className="flex items-center justify-between mb-1">
                <p className="font-semibold text-slate-100">{q.title}</p>
                <span className="text-[10px] uppercase tracking-[0.15em] text-slate-400">
                  {q.subject} · {q.difficulty}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 line-clamp-2">{q.solution}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default QuestionBank;
