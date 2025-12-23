import React, { useEffect, useState } from 'react';
import api from '../../lib/apiClient.js';

const CreateTest = () => {
  const [questions, setQuestions] = useState([]);
  const [selected, setSelected] = useState([]);
  const [form, setForm] = useState({
    title: '',
    description: '',
    subject: '',
    totalMarks: 0,
    timeLimitMinutes: 60,
    negativeMarking: 0,
    studentIds: ''
  });
  const [shareLink, setShareLink] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get('/teacher/questions');
        setQuestions(res.data);
      } catch {
        setQuestions([]);
      }
    };
    load();
  }, []);

  const toggleQuestion = (q) => {
    if (selected.some((s) => s._id === q._id)) {
      setSelected(selected.filter((s) => s._id !== q._id));
    } else {
      setSelected([...selected, q]);
    }
  };

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onCreate = async (e) => {
    e.preventDefault();
    const questionsPayload = selected.map((q) => ({ question: q._id, marks: 1 }));
    const payload = {
      title: form.title,
      description: form.description,
      subject: form.subject,
      totalMarks: questionsPayload.length,
      timeLimitMinutes: Number(form.timeLimitMinutes),
      negativeMarking: Number(form.negativeMarking),
      questions: questionsPayload
    };
    const res = await api.post('/teacher/tests', payload);
    const studentIds = form.studentIds
      .split(',')
      .map((id) => id.trim())
      .filter(Boolean);
    if (studentIds.length) {
      await api.post(`/teacher/tests/${res.data._id}/assign`, { studentIds });
    }
    const origin = window.location.origin;
    setShareLink(`${origin}/student/tests/${res.data._id}`);
    setForm({
      title: '',
      description: '',
      subject: '',
      totalMarks: 0,
      timeLimitMinutes: 60,
      negativeMarking: 0,
      studentIds: ''
    });
    setSelected([]);
  };

  return (
    <div className="grid md:grid-cols-[1.1fr,1fr] gap-6 items-start">
      <div className="glass-panel p-5 card-3d">
        <h2 className="text-lg font-semibold mb-1">Compose a test</h2>
        <p className="text-xs text-slate-400 mb-4">
          Mix MCQ and subjective questions, then assign to learners or share a link.
        </p>

        <form onSubmit={onCreate} className="space-y-3 text-xs">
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
          <div className="space-y-1">
            <label className="text-slate-300">Description</label>
            <textarea
              name="description"
              value={form.description}
              onChange={onChange}
              rows={3}
              className="w-full rounded-lg bg-slate-900/70 border border-slate-700/80 px-3 py-2 outline-none focus:ring-1 focus:ring-accent"
            />
          </div>

          <div className="grid md:grid-cols-3 gap-3">
            <div className="space-y-1">
              <label className="text-slate-300">Time limit (min)</label>
              <input
                type="number"
                name="timeLimitMinutes"
                value={form.timeLimitMinutes}
                onChange={onChange}
                className="w-full rounded-lg bg-slate-900/70 border border-slate-700/80 px-3 py-2 outline-none focus:ring-1 focus:ring-accent"
              />
            </div>
            <div className="space-y-1">
              <label className="text-slate-300">Negative marking</label>
              <input
                type="number"
                name="negativeMarking"
                value={form.negativeMarking}
                onChange={onChange}
                className="w-full rounded-lg bg-slate-900/70 border border-slate-700/80 px-3 py-2 outline-none focus:ring-1 focus:ring-accent"
              />
            </div>
            <div className="space-y-1">
              <label className="text-slate-300">Assign to student IDs</label>
              <input
                name="studentIds"
                value={form.studentIds}
                onChange={onChange}
                placeholder="comma-separated IDs"
                className="w-full rounded-lg bg-slate-900/70 border border-slate-700/80 px-3 py-2 outline-none focus:ring-1 focus:ring-accent"
              />
            </div>
          </div>

          <button
            type="submit"
            className="mt-2 inline-flex items-center justify-center rounded-lg bg-accent hover:bg-accentSoft text-slate-950 text-xs font-semibold px-4 py-2 shadow-3d-soft"
            disabled={selected.length === 0}
          >
            Publish test ({selected.length} questions)
          </button>

          {shareLink && (
            <div className="mt-3 text-[11px] text-slate-300">
              <p className="mb-1 text-slate-400">Share this link with students:</p>
              <div className="flex items-center gap-2">
                <input
                  value={shareLink}
                  readOnly
                  className="flex-1 rounded-lg bg-slate-900/70 border border-slate-700/80 px-3 py-1.5 outline-none text-[11px]"
                />
                <button
                  type="button"
                  onClick={() => navigator.clipboard.writeText(shareLink)}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px]"
                >
                  Copy
                </button>
              </div>
            </div>
          )}
        </form>
      </div>

      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-slate-200">Select from bank</h3>
        <div className="space-y-2 max-h-[460px] overflow-y-auto pr-1">
          {questions.map((q) => {
            const active = selected.some((s) => s._id === q._id);
            return (
              <button
                key={q._id}
                type="button"
                onClick={() => toggleQuestion(q)}
                className={`w-full text-left glass-panel p-3 text-xs transition-colors border-2 ${
                  active ? 'border-accent/80 bg-accent/5' : 'border-transparent'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <p className="font-semibold text-slate-100">{q.title}</p>
                  <span className="text-[10px] uppercase tracking-[0.15em] text-slate-400">
                    {q.subject} · {q.difficulty}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 line-clamp-2">{q.solution}</p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CreateTest;
