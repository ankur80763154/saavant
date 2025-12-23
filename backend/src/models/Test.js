import mongoose from 'mongoose';

const testSchema = new mongoose.Schema(
  {
    teacher: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true },
    description: { type: String },
    subject: { type: String },
    totalMarks: { type: Number, required: true },
    timeLimitMinutes: { type: Number, required: true },
    negativeMarking: { type: Number, default: 0 },
    questions: [
      {
        question: { type: mongoose.Schema.Types.ObjectId, ref: 'Question', required: true },
        marks: { type: Number, required: true }
      }
    ],
    assignedToStudents: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    assignedToBatches: [{ type: String }],
    isPublished: { type: Boolean, default: true },
    scheduledAt: { type: Date },
    closesAt: { type: Date }
  },
  { timestamps: true }
);

export const Test = mongoose.model('Test', testSchema);
