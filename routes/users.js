const express = require('express');
const router = express.Router();
const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { Web3 } = require('web3');

// Initialize Web3
const web3 = new Web3(process.env.INFURA_URL);

// Smart contract ABI and address (to be deployed)
const contractABI = [
  // Add smart contract ABI here
];
const contractAddress = '0x742d35Cc6634C0532925a3b844Bc454e4438f44e'; // Example contract address
const contract = new web3.eth.Contract(contractABI, contractAddress);

// Register user with blockchain
router.post('/register', async (req, res) => {
  try {
    const { email, password, walletAddress } = req.body;

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user in database
    const user = new User({
      email,
      password: hashedPassword,
      walletAddress,
    });

    await user.save();

    // Store user data on blockchain (simplified)
    // In a real implementation, you'd call the smart contract method

    res.status(201).json({ message: 'User registered successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Login user
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Verify with blockchain (simplified)
    // In a real implementation, you'd verify against the smart contract

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });

    res.json({ token, user: { id: user._id, email: user.email, walletAddress: user.walletAddress } });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get user profile
router.get('/profile', async (req, res) => {
  try {
    const token = req.header('Authorization').replace('Bearer ', '');
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.userId).select('-password');
    res.json(user);
  } catch (error) {
    res.status(401).json({ message: 'Unauthorized' });
  }
});

module.exports = router;
