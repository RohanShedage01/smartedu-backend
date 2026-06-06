const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    title: {
      type: String,
      required: true
    },
    message: {
      type: String,
      required: true
    },
    type: {
      type: String,
      enum: ['info', 'success', 'warning', 'error', 'announcement'],
      default: 'info'
    },
    isRead: {
      type: Boolean,
      default: false
    },
    relatedResource: {
      resourceType: String,
      resourceId: mongoose.Schema.Types.ObjectId
    },
    actionUrl: {
      type: String,
      default: null
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Notification', notificationSchema);
