import mongoose from 'mongoose';

const questionSchema = new mongoose.Schema(
  {
    teacher: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    type: { type: String, enum: ['mcq', 'subjective', 'coding'], required: true },
    subject: { type: String, required: true },
    chapter: { type: String },
    difficulty: { type: String, enum: ['easy', 'medium', 'hard'], default: 'medium' },
    title: { type: String, required: true },
    description: { type: String },
    options: [{ label: String, value: String }],
    correctAnswer: { type: mongoose.Schema.Types.Mixed },
    solution: { type: String },
    tags: [String]
  },
  { timestamps: true }
);

export const Question = mongoose.model('Question', questionSchema);
