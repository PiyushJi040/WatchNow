const mongoose = require('mongoose');

const ContentSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  type: {
    type: String,
    enum: ['movie', 'tv-show', 'sports', 'live-tv'],
    required: true,
  },
  category: {
    type: String,
    enum: ['action', 'comedy', 'drama', 'horror', 'documentary', 'kids', 'premium'],
  },
  posterUrl: {
    type: String,
    required: true,
  },
  videoUrl: {
    type: String,
    required: true,
  },
  duration: {
    type: Number, // in minutes
  },
  releaseYear: {
    type: Number,
  },
  rating: {
    type: Number,
    min: 0,
    max: 10,
  },
  isPremium: {
    type: Boolean,
    default: false,
  },
  views: {
    type: Number,
    default: 0,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Content', ContentSchema);
