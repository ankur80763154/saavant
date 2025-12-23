import express from 'express';
import { protect, authorizeRoles } from '../middleware/authMiddleware.js';
import { Test } from '../models/Test.js';
import { Submission } from '../models/Submission.js';

const router = express.Router();

router.use(protect, authorizeRoles('student'));

router.get('/tests', async (req, res) => {
  try {
    const tests = await Test.find({
      $or: [{ assignedToStudents: req.user._id }, { assignedToBatches: { $exists: true } }],
      isPublished: true
    }).select('title subject totalMarks timeLimitMinutes scheduledAt closesAt');

    res.json(tests);
  } catch (error) {
    console.error('Student tests error', error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/tests/:id', async (req, res) => {
  try {
    const test = await Test.findById(req.params.id).populate('questions.question');
    if (!test || !test.isPublished) return res.status(404).json({ message: 'Test not found' });
    res.json(test);
  } catch (error) {
    console.error('Get student test error', error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/tests/:id/submit', async (req, res) => {
  try {
    const test = await Test.findById(req.params.id).populate('questions.question');
    if (!test || !test.isPublished) return res.status(404).json({ message: 'Test not found' });

    const { answers } = req.body;
    const maxMarks = test.questions.reduce((sum, q) => sum + q.marks, 0);

    const answerDocs = test.questions.map((q) => {
      const answerPayload = answers.find((a) => String(a.question) === String(q.question._id));
      let isCorrect = undefined;
      let marksAwarded = 0;

      if (q.question.type === 'mcq' && answerPayload) {
        isCorrect = String(answerPayload.response) === String(q.question.correctAnswer);
        marksAwarded = isCorrect ? q.marks : test.negativeMarking ? -test.negativeMarking : 0;
      }

      return {
        question: q.question._id,
        response: answerPayload ? answerPayload.response : null,
        isCorrect,
        marksAwarded
      };
    });

    let totalMarksObtained = answerDocs.reduce((sum, a) => sum + (a.marksAwarded || 0), 0);
    if (totalMarksObtained < 0) totalMarksObtained = 0;

    const submission = await Submission.create({
      test: test._id,
      student: req.user._id,
      answers: answerDocs,
      totalMarksObtained,
      maxMarks,
      submittedAt: new Date(),
      status: 'submitted'
    });

    res.status(201).json(submission);
  } catch (error) {
    console.error('Submit test error', error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/analytics/progress', async (req, res) => {
  try {
    const submissions = await Submission.find({ student: req.user._id })
      .populate('test', 'subject createdAt')
      .sort({ createdAt: 1 });

    const points = submissions.map((s) => ({
      date: s.createdAt,
      score: s.maxMarks ? (s.totalMarksObtained / s.maxMarks) * 100 : 0,
      subject: s.test?.subject || 'General'
    }));

    res.json({ submissions: points });
  } catch (error) {
    console.error('Student progress error', error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
