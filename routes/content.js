const express = require('express');
const router = express.Router();
const Content = require('../models/Content');
const User = require('../models/User');
const jwt = require('jsonwebtoken');

// Middleware to verify JWT token
const auth = (req, res, next) => {
  try {
    const token = req.header('Authorization').replace('Bearer ', '');
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.userId;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Unauthorized' });
  }
};

// Get all content
router.get('/', async (req, res) => {
  try {
    const { type, category, search } = req.query;
    let query = {};

    if (type) query.type = type;
    if (category) query.category = category;
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    const content = await Content.find(query).sort({ createdAt: -1 });
    res.json(content);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get content by ID
router.get('/:id', async (req, res) => {
  try {
    const content = await Content.findById(req.params.id);
    if (!content) {
      return res.status(404).json({ message: 'Content not found' });
    }
    res.json(content);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add to watchlist
router.post('/:id/watchlist', auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user.watchlist.includes(req.params.id)) {
      user.watchlist.push(req.params.id);
      await user.save();
    }
    res.json({ message: 'Added to watchlist' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Remove from watchlist
router.delete('/:id/watchlist', auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    user.watchlist = user.watchlist.filter(id => id.toString() !== req.params.id);
    await user.save();
    res.json({ message: 'Removed from watchlist' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get user's watchlist
router.get('/user/watchlist', auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId).populate('watchlist');
    res.json(user.watchlist);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Increment view count
router.post('/:id/view', async (req, res) => {
  try {
    await Content.findByIdAndUpdate(req.params.id, { $inc: { views: 1 } });
    res.json({ message: 'View count updated' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
