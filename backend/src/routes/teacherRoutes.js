import express from 'express';
import { protect, authorizeRoles } from '../middleware/authMiddleware.js';
import { Question } from '../models/Question.js';
import { Test } from '../models/Test.js';
import { Submission } from '../models/Submission.js';

const router = express.Router();

router.use(protect, authorizeRoles('teacher'));

router.post('/questions', async (req, res) => {
  try {
    const payload = { ...req.body, teacher: req.user._id };
    const question = await Question.create(payload);
    res.status(201).json(question);
  } catch (error) {
    console.error('Create question error', error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/questions', async (req, res) => {
  try {
    const { subject, difficulty } = req.query;
    const filter = { teacher: req.user._id };
    if (subject) filter.subject = subject;
    if (difficulty) filter.difficulty = difficulty;
    const questions = await Question.find(filter).sort({ createdAt: -1 });
    res.json(questions);
  } catch (error) {
    console.error('List questions error', error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

router.put('/questions/:id', async (req, res) => {
  try {
    const question = await Question.findOneAndUpdate(
      { _id: req.params.id, teacher: req.user._id },
      req.body,
      { new: true }
    );
    if (!question) return res.status(404).json({ message: 'Question not found' });
    res.json(question);
  } catch (error) {
    console.error('Update question error', error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

router.delete('/questions/:id', async (req, res) => {
  try {
    const question = await Question.findOneAndDelete({ _id: req.params.id, teacher: req.user._id });
    if (!question) return res.status(404).json({ message: 'Question not found' });
    res.json({ message: 'Question deleted' });
  } catch (error) {
    console.error('Delete question error', error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/tests', async (req, res) => {
  try {
    const payload = { ...req.body, teacher: req.user._id };
    const test = await Test.create(payload);
    res.status(201).json(test);
  } catch (error) {
    console.error('Create test error', error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/tests', async (req, res) => {
  try {
    const tests = await Test.find({ teacher: req.user._id }).populate('questions.question');
    res.json(tests);
  } catch (error) {
    console.error('List tests error', error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/tests/:id', async (req, res) => {
  try {
    const test = await Test.findOne({ _id: req.params.id, teacher: req.user._id }).populate(
      'questions.question'
    );
    if (!test) return res.status(404).json({ message: 'Test not found' });
    res.json(test);
  } catch (error) {
    console.error('Get test error', error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

router.put('/tests/:id', async (req, res) => {
  try {
    const test = await Test.findOneAndUpdate(
      { _id: req.params.id, teacher: req.user._id },
      req.body,
      { new: true }
    );
    if (!test) return res.status(404).json({ message: 'Test not found' });
    res.json(test);
  } catch (error) {
    console.error('Update test error', error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/tests/:id/assign', async (req, res) => {
  try {
    const { studentIds = [], batches = [] } = req.body;
    const test = await Test.findOne({ _id: req.params.id, teacher: req.user._id });
    if (!test) return res.status(404).json({ message: 'Test not found' });

    test.assignedToStudents = studentIds;
    test.assignedToBatches = batches;
    test.isPublished = true;
    await test.save();

    res.json(test);
  } catch (error) {
    console.error('Assign test error', error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/tests/:id/submissions', async (req, res) => {
  try {
    const submissions = await Submission.find({ test: req.params.id })
      .populate('student', 'name email')
      .sort({ createdAt: -1 });
    res.json(submissions);
  } catch (error) {
    console.error('List submissions error', error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/tests/:testId/submissions/:submissionId/grade', async (req, res) => {
  try {
    const { answers } = req.body;
    const submission = await Submission.findById(req.params.submissionId);
    if (!submission) return res.status(404).json({ message: 'Submission not found' });

    let total = 0;
    submission.answers.forEach((ans) => {
      const updated = answers.find((a) => String(a.question) === String(ans.question));
      if (updated) {
        ans.marksAwarded = updated.marksAwarded ?? ans.marksAwarded;
        ans.evaluatedBy = req.user._id;
        ans.evaluatedAt = new Date();
      }
      total += ans.marksAwarded || 0;
    });
    submission.totalMarksObtained = total;
    submission.status = 'evaluated';
    await submission.save();

    res.json(submission);
  } catch (error) {
    console.error('Grade submission error', error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/analytics/overview', async (req, res) => {
  try {
    const tests = await Test.find({ teacher: req.user._id });
    const testIds = tests.map((t) => t._id);
    const submissions = await Submission.find({ test: { $in: testIds } });

    const totalSubmissions = submissions.length;
    const averageScore =
      totalSubmissions === 0
        ? 0
        : submissions.reduce((sum, s) => sum + (s.totalMarksObtained || 0), 0) /
          totalSubmissions;

    res.json({
      totalTests: tests.length,
      totalSubmissions,
      averageScore
    });
  } catch (error) {
    console.error('Teacher analytics error', error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
