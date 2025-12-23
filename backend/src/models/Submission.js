import mongoose from 'mongoose';

const answerSchema = new mongoose.Schema(
  {
    question: { type: mongoose.Schema.Types.ObjectId, ref: 'Question', required: true },
    response: mongoose.Schema.Types.Mixed,
    isCorrect: { type: Boolean },
    marksAwarded: { type: Number, default: 0 },
    evaluatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    evaluatedAt: { type: Date }
  },
  { _id: false }
);

const submissionSchema = new mongoose.Schema(
  {
    test: { type: mongoose.Schema.Types.ObjectId, ref: 'Test', required: true },
    student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    answers: [answerSchema],
    totalMarksObtained: { type: Number, default: 0 },
    maxMarks: { type: Number, required: true },
    startedAt: { type: Date, default: Date.now },
    submittedAt: { type: Date },
    status: {
      type: String,
      enum: ['in-progress', 'submitted', 'evaluated'],
      default: 'in-progress'
    }
  },
  { timestamps: true }
);

export const Submission = mongoose.model('Submission', submissionSchema);
