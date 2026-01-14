# 🎵 MoodMix

**Music recommendations based on your mood and activity**

MoodMix is a full-stack web application that curates personalized music playlists by analyzing your current mood and activity. Built with React, Node.js, and a custom recommendation algorithm, it delivers an intuitive and delightful music discovery experience.

![MoodMix Screenshot Placeholder](./docs/screenshot-placeholder.png)

---

## ✨ Features

### Core Functionality
- **🎭 Mood-Based Recommendations** - Choose from 7 moods: Chill, Happy, Hype, Moody, Focused, Romantic, Stressed
- **🎯 Activity Matching** - Get music perfect for Working, Driving, Gym, Cooking, Studying, Parties, or Relaxing
- **⚡ Smart Algorithm** - Analyzes energy, tempo, positivity, focus, and danceability
- **🎚️ Personalized Controls** - Fine-tune with energy level (1-10) and discovery mode (1-10) sliders
- **❤️ Favorites System** - Save and manage your favorite tracks
- **🔄 Instant Shuffle** - Re-roll recommendations without changing mood/activity
- **📊 Mood History** - Track your last 5 mood searches (backend feature)

### User Experience
- **🎨 Modern UI** - Clean, responsive design with Tailwind CSS
- **⚡ Fast Performance** - Built with Vite for lightning-fast development and production builds
- **🌊 Smooth Animations** - Subtle transitions and loading states
- **📱 Mobile-First** - Fully responsive across all device sizes
- **♿ Accessible** - Keyboard navigation and semantic HTML

---

## 🛠️ Tech Stack

### Frontend
- **React 19** - Modern UI with functional components and hooks
- **Vite** - Next-generation frontend tooling
- **React Router 6** - Client-side routing
- **Tailwind CSS** - Utility-first styling
- **Axios** - Promise-based HTTP client
- **Context API** - Global state management

### Backend
- **Node.js** - JavaScript runtime
- **Express 4** - Minimal web framework
- **CORS** - Cross-origin resource sharing
- **UUID** - Unique identifier generation

### Data & Algorithm
- Custom recommendation engine with scoring algorithm
- 100-track curated dataset with rich metadata
- In-memory storage (easily extensible to database)

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v16 or higher)
- **npm** or **yarn**

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd mood-mix
   ```

2. **Install all dependencies**
   ```bash
   npm run install-all
   ```

   This will install dependencies for both client and server.

   Or install them separately:
   ```bash
   # Client
   cd client
   npm install

   # Server
   cd ../server
   npm install
   ```

3. **Set up environment variables** (optional)
   
   **Client:**
   ```bash
   cd client
   cp .env.example .env.local
   # Edit .env.local if you need to change the API URL
   ```

   **Server:**
   ```bash
   cd server
   cp .env.example .env
   # Edit .env if you need to change the port
   ```

### Running the Application

#### Development Mode (Both servers)

From the root directory:
```bash
npm run dev
```

This starts both the frontend and backend concurrently:
- **Frontend:** http://localhost:5173
- **Backend:** http://localhost:5001

#### Run Separately

**Frontend only:**
```bash
npm run dev:client
# or
cd client && npm run dev
```

**Backend only:**
```bash
npm run dev:server
# or
cd server && npm run dev
```

### Building for Production

```bash
npm run build
```

This builds the client for production. The optimized files will be in `client/dist`.

---

## 📁 Project Structure

```
mood-mix/
├── client/                  # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   │   ├── Navbar.jsx
│   │   │   ├── TrackCard.jsx
│   │   │   ├── LoadingSkeleton.jsx
│   │   │   ├── ErrorState.jsx
│   │   │   └── EmptyState.jsx
│   │   ├── context/         # React Context for state management
│   │   │   └── AppContext.jsx
│   │   ├── pages/           # Page components
│   │   │   ├── Home.jsx
│   │   │   ├── Mix.jsx
│   │   │   ├── Results.jsx
│   │   │   ├── Favorites.jsx
│   │   │   └── About.jsx
│   │   ├── services/        # API communication
│   │   │   └── api.js
│   │   ├── App.jsx          # Main app component
│   │   ├── main.jsx         # Entry point
│   │   └── index.css        # Global styles
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
│
├── server/                  # Node.js backend
│   ├── data/
│   │   └── tracks.json      # Music dataset
│   ├── services/
│   │   └── recommendationEngine.js  # Core algorithm
│   ├── server.js            # Express app
│   └── package.json
│
├── package.json             # Root package for scripts
└── README.md
```

---

## 🎯 How It Works

### The Recommendation Algorithm

MoodMix uses a multi-factor scoring system to match tracks to your preferences:

1. **Vibe Profile Creation**
   - When you select a mood and activity, the system creates a "vibe profile"
   - This profile defines target ranges for:
     - **Energy** (1-10): How intense/calm the music should be
     - **Tempo** (60-180 BPM): The speed of the track
     - **Positivity** (1-10): How uplifting/melancholic it feels
     - **Focus** (1-10): Suitability for concentration
     - **Danceability** (1-10): How groovy/danceable it is

2. **Activity Adjustments**
   - Activities modify the base mood profile
   - Examples:
     - **Gym** → Boost energy and tempo
     - **Studying** → Increase focus, reduce danceability
     - **Relaxing** → Lower energy and tempo
     - **Party** → Maximize energy, positivity, and danceability

3. **Track Scoring**
   - Each track in the database is scored (0-100) based on how well it matches your vibe
   - Scoring considers:
     - Direct mood/activity tag matches (+45 points max)
     - Proximity to target energy range (+20 points max)
     - Positivity alignment (+15 points max)
     - Focus level match (+10 points max)
     - Danceability fit (+10 points max)

4. **Smart Selection**
   - **Discovery Mode** influences variety:
     - **Low (1-5)**: Prioritize top matches (familiar favorites)
     - **High (6-10)**: Mix in medium-scored tracks for exploration
   - **Energy Level** slider shifts all energy values up or down

### API Endpoints

#### `POST /api/recommendations`
Get personalized track recommendations.

**Request:**
```json
{
  "mood": "happy",
  "activity": "gym",
  "energy": 8,
  "discovery": 5
}
```

**Response:**
```json
{
  "recommendations": [
    {
      "id": "10",
      "track": "Industry Baby",
      "artist": "Lil Nas X & Jack Harlow",
      "genre": "Hip Hop",
      "tags": ["bold", "confident", "energetic"],
      "previewUrl": "https://...",
      "reason": "Perfect for a happy mood • High energy to keep you going",
      "matchScore": 95,
      "energy": 9,
      "positivity": 8
    }
  ],
  "vibeProfile": { "mood": "happy", "activity": "gym", ... },
  "totalMatches": 42
}
```

#### `GET /api/favorites`
Get all saved favorites.

#### `POST /api/favorites`
Add a track to favorites.

#### `DELETE /api/favorites/:id`
Remove a track from favorites.

#### `GET /api/mood-history`
Get recent mood search history (last 5).

#### `GET /api/stats`
Get user statistics (total mixes, favorites, top mood/activity).

---

## 🎨 Design Decisions

### Why These Technologies?

- **React + Vite**: Modern, fast, and great developer experience
- **Tailwind CSS**: Rapid UI development with consistent design
- **Context API**: Sufficient for this app's state needs (no Redux overhead)
- **Express**: Lightweight, flexible, perfect for REST APIs
- **In-Memory Storage**: Keeps setup simple; easily replaceable with a database

### Code Quality

- **Clean Component Structure**: Each component has a single responsibility
- **Reusable Components**: TrackCard, LoadingSkeleton, ErrorState, EmptyState
- **Consistent Styling**: Tailwind utility classes with custom theme
- **Error Handling**: Comprehensive error states and user feedback
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints
- **Accessibility**: Semantic HTML, ARIA labels, keyboard navigation

---

## 🔮 Future Enhancements

- [ ] **Spotify Integration**: Real track previews and playback
- [ ] **User Authentication**: Persistent accounts with JWT/OAuth
- [ ] **Database Integration**: PostgreSQL/MongoDB for production
- [ ] **Export Playlists**: Send to Spotify/Apple Music
- [ ] **Dark Mode**: Theme toggle with local storage
- [ ] **Advanced Filters**: Genre, decade, artist preferences
- [ ] **Social Sharing**: Share mixes with unique links
- [ ] **Analytics Dashboard**: Visualize listening patterns
- [ ] **Machine Learning**: Improve recommendations over time
- [ ] **PWA Support**: Offline mode and installability
- [ ] **Mobile Apps**: Native iOS/Android versions

---

## 🤝 Contributing

This is a portfolio project, but suggestions and feedback are welcome! Feel free to:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

---

## 👨‍💻 Author

Built with ❤️ as a full-stack portfolio project to showcase:
- Modern React development patterns
- RESTful API design
- Algorithm implementation
- UI/UX design principles
- Full-stack integration

---

## 🙏 Acknowledgments

- Music metadata inspired by popular streaming services
- UI design influenced by Spotify and Apple Music
- Color palette and animations crafted for accessibility and delight

---

**🎵 Enjoy discovering music that matches your vibe with MoodMix!**

