# WatchNow 🎬

A modern, full-stack video streaming platform built with MERN stack featuring blockchain authentication and real-time video playback.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/React-19.1.1-61DAFB?logo=react)
![Node](https://img.shields.io/badge/Node.js-Express-339933?logo=node.js)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?logo=mongodb)

## 🌟 Features

- 🎥 **Custom Video Player** - Built-in video player with full playback controls (play/pause, seek, volume, fullscreen)
- 🔐 **Blockchain Authentication** - Secure login via MetaMask wallet integration
- 💳 **Subscription Management** - Basic (₹499/month) and Premium (₹1499/month) plans
- 🔍 **Smart Search** - Real-time content search across all categories
- 📱 **Responsive Design** - Seamless experience on desktop, tablet, and mobile
- ⭐ **Watchlist** - Save and manage your favorite content
- 🎯 **Content Categories** - Movies, TV Shows, Sports, and Premium content
- 🎨 **Modern UI** - Sleek interface with smooth animations and auto-playing slider
- 🔒 **JWT Authentication** - Secure API endpoints with token-based auth
- 📊 **View Tracking** - Track content views and popularity

## 🛠️ Tech Stack

### Frontend
- **React 19** - Modern UI library
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client for API calls
- **Web3.js** - Ethereum blockchain integration
- **CSS3** - Custom styling with animations

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing
- **Web3** - Blockchain integration

## 📁 Project Structure

```
WatchNow/
├── backend/              # Backend server
│   ├── config/          # Database configuration
│   ├── middleware/      # Authentication middleware
│   ├── models/          # MongoDB models (User, Content, Subscription)
│   ├── routes/          # API routes
│   ├── server.js        # Main server file
│   ├── seed.js          # Database seeding script
│   └── .env             # Environment variables
├── client/              # React frontend
│   ├── public/          # Static assets
│   └── src/
│       ├── components/  # React components
│       ├── services/    # API services
│       └── App.js       # Main app component
├── assets/              # Images and videos
│   ├── images/         # Posters and UI images
│   └── videos/         # Sample video files
└── start.bat           # Windows startup script
```

## 🚀 Quick Start

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (running on localhost:27017)
- MetaMask browser extension

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/PiyushJi040/WatchNow.git
cd WatchNow
```

2. **Install dependencies**
```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../client
npm install
```

3. **Configure environment variables**

Backend `.env` file is already configured in `backend/.env`:
```env
MONGODB_URI=mongodb://localhost:27017/hotstar-clone
JWT_SECRET=your_jwt_secret_key_here
PORT=5000
```

4. **Seed the database**
```bash
cd backend
npm run seed
```

5. **Start the application**

**Option 1: Using startup script (Windows)**
```bash
start.bat
```

**Option 2: Manual start**

Terminal 1 - Backend:
```bash
cd backend
npm start
```

Terminal 2 - Frontend:
```bash
cd client
npm start
```

The application will be available at:
- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000

## 📖 Usage

1. **Browse Content** - Navigate through TV, Movies, Sports, and Premium categories
2. **Search** - Use the search bar to find specific content
3. **Login** - Connect your MetaMask wallet for authentication
4. **Watch** - Click on any content to view details and play video
5. **Subscribe** - Choose a subscription plan to access premium content
6. **Watchlist** - Add content to your personal watchlist

## 📝 API Endpoints

### Users
- `POST /api/users/register` - Register new user
- `POST /api/users/login` - Login user
- `GET /api/users/profile` - Get user profile (protected)

### Content
- `GET /api/content` - Get all content (supports filters: type, category, search)
- `GET /api/content/:id` - Get content by ID
- `POST /api/content/:id/watchlist` - Add to watchlist (protected)
- `DELETE /api/content/:id/watchlist` - Remove from watchlist (protected)
- `GET /api/content/user/watchlist` - Get user watchlist (protected)
- `POST /api/content/:id/view` - Increment view count

### Subscription
- `GET /api/subscription` - Get user subscription (protected)
- `POST /api/subscription/upgrade` - Upgrade subscription (protected)
- `POST /api/subscription/cancel` - Cancel subscription (protected)

## 🎨 Features in Detail

### Video Player
- Custom-built HTML5 video player
- Play/Pause controls
- Seek bar with time display
- Volume control
- Fullscreen mode
- Skip forward/backward (10 seconds)

### Authentication
- MetaMask wallet integration
- JWT token-based authentication
- Secure password hashing with bcryptjs
- Protected API routes

### Content Management
- Dynamic content loading from MongoDB
- Category-based filtering
- Search functionality
- View count tracking
- Premium content flagging

### Subscription System
- Two-tier subscription model
- Basic: ₹499/month
- Premium: ₹1499/month
- Subscription status tracking
- Auto-renewal support

## 🔒 Security

- JWT token authentication
- Password hashing with bcryptjs
- CORS enabled for secure cross-origin requests
- Environment variables for sensitive data
- Protected API routes with middleware

## 📱 Responsive Design

- Mobile-first approach
- Tablet optimization
- Desktop experience
- Smooth animations and transitions

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Piyush Ji**
- GitHub: [@PiyushJi040](https://github.com/PiyushJi040)

## 🙏 Acknowledgments

- Inspired by Disney+ Hotstar
- Built for educational purposes
- Sample videos from Google Cloud Storage

## 📧 Contact

For any queries or suggestions, please open an issue on GitHub.

---

⭐ Star this repository if you found it helpful!
