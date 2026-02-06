const mongoose = require('mongoose');
const Content = require('./models/Content');
require('dotenv').config();

const sampleContent = [
  {
    title: 'Loki',
    description: 'Loki, the God of Mischief, embarks on a journey through time and alternate realities.',
    type: 'tv-show',
    category: 'action',
    posterUrl: '/poster 1.png',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    duration: 45,
    releaseYear: 2021,
    rating: 8.5,
    isPremium: true
  },
  {
    title: 'Star Wars: The Mandalorian',
    description: 'A lone bounty hunter makes his way through the outer reaches of the galaxy.',
    type: 'tv-show',
    category: 'action',
    posterUrl: '/poster 2.png',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    duration: 40,
    releaseYear: 2019,
    rating: 8.7,
    isPremium: true
  },
  {
    title: 'Avengers: Endgame',
    description: 'The Avengers assemble once more to reverse Thanos\' actions.',
    type: 'movie',
    category: 'action',
    posterUrl: '/poster 3.png',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    duration: 181,
    releaseYear: 2019,
    rating: 8.4,
    isPremium: false
  },
  {
    title: 'Toy Story',
    description: 'A cowboy doll is profoundly threatened when a new spaceman figure supplants him.',
    type: 'movie',
    category: 'kids',
    posterUrl: '/poster 4.png',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    duration: 81,
    releaseYear: 1995,
    rating: 8.3,
    isPremium: false
  },
  {
    title: 'The Lion King',
    description: 'Lion prince Simba flees his kingdom after the murder of his father.',
    type: 'movie',
    category: 'kids',
    posterUrl: '/poster 5.png',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
    duration: 88,
    releaseYear: 2019,
    rating: 6.8,
    isPremium: false
  },
  {
    title: 'National Geographic Wild',
    description: 'Explore the world\'s wildlife and natural wonders.',
    type: 'tv-show',
    category: 'documentary',
    posterUrl: '/poster 6.png',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
    duration: 50,
    releaseYear: 2023,
    rating: 8.0,
    isPremium: true
  },
  {
    title: 'IPL 2024',
    description: 'Watch live cricket action from the Indian Premier League.',
    type: 'sports',
    category: 'premium',
    posterUrl: '/poster 7.png',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
    duration: 240,
    releaseYear: 2024,
    rating: 9.0,
    isPremium: true
  },
  {
    title: 'Spider-Man: No Way Home',
    description: 'Peter Parker seeks help from Doctor Strange when his identity is revealed.',
    type: 'movie',
    category: 'action',
    posterUrl: '/poster 8.png',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
    duration: 148,
    releaseYear: 2021,
    rating: 8.3,
    isPremium: false
  },
  {
    title: 'Finding Nemo',
    description: 'A clown fish searches for his missing son with a forgetful fish.',
    type: 'movie',
    category: 'kids',
    posterUrl: '/poster 9.png',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4',
    duration: 100,
    releaseYear: 2003,
    rating: 8.1,
    isPremium: false
  },
  {
    title: 'Frozen',
    description: 'A fearless princess sets off on a journey to find her sister.',
    type: 'movie',
    category: 'kids',
    posterUrl: '/poster 10.png',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    duration: 102,
    releaseYear: 2013,
    rating: 7.4,
    isPremium: false
  },
  {
    title: 'Black Panther',
    description: 'T\'Challa returns home to take his place as king of Wakanda.',
    type: 'movie',
    category: 'action',
    posterUrl: '/poster 11.png',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/VolkswagenGTIReview.mp4',
    duration: 134,
    releaseYear: 2018,
    rating: 7.3,
    isPremium: false
  },
  {
    title: 'The Incredibles',
    description: 'A family of superheroes is forced to hide their powers.',
    type: 'movie',
    category: 'kids',
    posterUrl: '/poster 12.png',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4',
    duration: 115,
    releaseYear: 2004,
    rating: 8.0,
    isPremium: false
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/hotstar-clone');
    console.log('MongoDB connected');
    
    await Content.deleteMany({});
    console.log('Cleared existing content');
    
    await Content.insertMany(sampleContent);
    console.log('Sample content added successfully');
    
    mongoose.connection.close();
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDB();
