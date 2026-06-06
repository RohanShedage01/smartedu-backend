const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true
    },
    subject: {
      type: String,
      required: true,
      trim: true
    },
    message: {
      type: String,
      required: true
    },
    phone: {
      type: String,
      default: null
    },
    status: {
      type: String,
      enum: ['new', 'read', 'replied', 'resolved'],
      default: 'new'
    },
    category: {
      type: String,
      enum: ['general', 'support', 'feedback', 'complaint'],
      default: 'general'
    },
    replies: [
      {
        message: String,
        repliedBy: mongoose.Schema.Types.ObjectId,
        repliedAt: Date
      }
    ]
  },
  { timestamps: true }
);

module.exports = mongoose.model('Contact', contactSchema);
