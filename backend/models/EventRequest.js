const mongoose = require('mongoose');

const eventRequestSchema = new mongoose.Schema({
  userInput: {
    type: String,
    required: true,
    trim: true
  },
  aiSuggestion: {
    venueName: {
      type: String,
      required: true
    },
    location: {
      type: String,
      required: true
    },
    estimatedCost: {
      type: String,
      required: true
    },
    whyItFits: {
      type: String,
      required: true
    }
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('EventRequest', eventRequestSchema);
