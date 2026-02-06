const express = require('express');
const router = express.Router();
const Subscription = require('../models/Subscription');
const User = require('../models/User');
const auth = require('../middleware/auth');

// Get user's subscription
router.get('/', auth, async (req, res) => {
  try {
    const subscription = await Subscription.findOne({ userId: req.userId, isActive: true });
    res.json(subscription || { plan: 'free' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Upgrade subscription
router.post('/upgrade', auth, async (req, res) => {
  try {
    const { plan } = req.body;

    await Subscription.updateMany({ userId: req.userId }, { isActive: false });

    const endDate = new Date();
    if (plan === 'basic') {
      endDate.setMonth(endDate.getMonth() + 1);
    } else if (plan === 'premium') {
      endDate.setMonth(endDate.getMonth() + 1);
    }

    const subscription = new Subscription({
      userId: req.userId,
      plan,
      endDate,
    });

    await subscription.save();
    await User.findByIdAndUpdate(req.userId, { subscriptionStatus: plan });

    res.json({ message: 'Subscription upgraded successfully', subscription });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Cancel subscription
router.post('/cancel', auth, async (req, res) => {
  try {
    await Subscription.updateMany({ userId: req.userId }, { isActive: false });
    await User.findByIdAndUpdate(req.userId, { subscriptionStatus: 'free' });
    res.json({ message: 'Subscription cancelled' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
