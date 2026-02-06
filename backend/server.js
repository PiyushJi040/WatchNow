const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { Web3 } = require('web3');
require('dotenv').config();
const connectDB = require('./config/db');

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Connect to Ethereum network
const web3 = new Web3(process.env.INFURA_URL || 'https://sepolia.infura.io/v3/YOUR_INFURA_PROJECT_ID');

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'Hotstar Clone API is running!' });
});

app.use('/api/users', require('./routes/users'));
app.use('/api/content', require('./routes/content'));
app.use('/api/subscription', require('./routes/subscription'));

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
