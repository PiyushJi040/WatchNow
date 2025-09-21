const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
const { Web3 } = require('web3');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/hotstar-clone', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.error('MongoDB connection error:', err));

// Connect to Ethereum network (using Infura for testnet)
const web3 = new Web3(process.env.INFURA_URL || 'https://sepolia.infura.io/v3/YOUR_INFURA_PROJECT_ID');

// Basic routes
app.get('/', (req, res) => {
  res.json({ message: 'Hotstar Clone API is running!' });
});

// User routes (to be implemented)
app.use('/api/users', require('./routes/users'));

// Content routes (to be implemented)
app.use('/api/content', require('./routes/content'));

// Subscription routes (to be implemented)
app.use('/api/subscription', require('./routes/subscription'));

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
