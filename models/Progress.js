const mongoose = require('mongoose');

const progressSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Course',
      required: true
    },
    lessonsCompleted: [
      {
        lesson: mongoose.Schema.Types.ObjectId,
        completedAt: Date
      }
    ],
    overallProgress: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    },
    timeSpent: {
      type: Number, // in minutes
      default: 0
    },
    lastAccessedAt: {
      type: Date,
      default: null
    },
    quiz: [
      {
        quizId: mongoose.Schema.Types.ObjectId,
        score: Number,
        attempts: Number,
        completedAt: Date
      }
    ],
    status: {
      type: String,
      enum: ['started', 'in-progress', 'completed', 'abandoned'],
      default: 'started'
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Progress', progressSchema);
