import express from 'express';
import { protect, authorizeRoles } from '../middleware/authMiddleware.js';
import { User } from '../models/User.js';
import { Test } from '../models/Test.js';
import { Submission } from '../models/Submission.js';

const router = express.Router();

router.use(protect, authorizeRoles('admin'));

router.get('/users', async (req, res) => {
  try {
    const users = await User.find().select('-password -refreshTokens');
    res.json(users);
  } catch (error) {
    console.error('Admin list users error', error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

router.put('/users/:id/status', async (req, res) => {
  try {
    const { isActive } = req.body;
    const user = await User.findByIdAndUpdate(req.params.id, { isActive }, { new: true })
      .select('-password -refreshTokens');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (error) {
    console.error('Admin update user status error', error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/analytics/overview', async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalTeachers = await User.countDocuments({ role: 'teacher' });
    const totalStudents = await User.countDocuments({ role: 'student' });
    const totalTests = await Test.countDocuments();
    const totalSubmissions = await Submission.countDocuments();

    res.json({
      totalUsers,
      totalTeachers,
      totalStudents,
      totalTests,
      totalSubmissions
    });
  } catch (error) {
    console.error('Admin analytics error', error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
