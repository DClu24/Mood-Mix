# 🚀 Quick Start Guide

## Your MoodMix Application is Ready!

Both servers are currently running:
- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:5001/api

## What You Can Do Now

### 1. Test the Application
Open your browser and go to **http://localhost:5173**

Try the following flow:
1. Click "Start Your Mix" on the home page
2. Select a mood (e.g., "Happy")
3. Select an activity (e.g., "Gym")
4. Adjust the energy and discovery sliders
5. Click "Generate My Mix"
6. Browse the recommendations
7. Click the heart icon to add tracks to favorites
8. Visit the Favorites page to see your saved tracks
9. Try the "Shuffle" button to get new recommendations
10. Check out the "About" page to learn how it works

### 2. API Endpoints

Test the API directly:

```bash
# Health check
curl http://localhost:5001/api/health

# Get recommendations
curl -X POST http://localhost:5001/api/recommendations \
  -H "Content-Type: application/json" \
  -d '{"mood": "happy", "activity": "gym", "energy": 8, "discovery": 5}'

# Get favorites
curl http://localhost:5001/api/favorites

# Get mood history
curl http://localhost:5001/api/mood-history

# Get stats
curl http://localhost:5001/api/stats
```

### 3. Development Commands

From the root directory:

```bash
# Run both servers
npm run dev

# Run frontend only
npm run dev:client

# Run backend only
npm run dev:server

# Install all dependencies
npm run install-all

# Build for production
npm run build
```

### 4. Project Structure

```
mood-mix/
├── client/          # React frontend (Vite)
├── server/          # Express backend
├── package.json     # Root package with scripts
└── README.md        # Full documentation
```

### 5. Features to Test

✅ **Mood Selection**: 7 different moods (Chill, Happy, Hype, Moody, Focused, Romantic, Stressed)
✅ **Activity Matching**: 7 activities (Working, Driving, Gym, Cooking, Studying, Party, Relaxing)
✅ **Energy Control**: 1-10 slider to adjust intensity
✅ **Discovery Mode**: 1-10 slider for familiar vs. new tracks
✅ **Smart Recommendations**: Algorithm scores 100 tracks based on your vibe
✅ **Favorites System**: Save and manage your favorite tracks
✅ **Shuffle Feature**: Get new recommendations without changing settings
✅ **Responsive Design**: Works on mobile, tablet, and desktop
✅ **Smooth Animations**: Fade-ins, slide-ups, and loading states

### 6. Tech Stack Highlights

**Frontend:**
- React 19 with hooks
- React Router for navigation
- Context API for state management
- Tailwind CSS for styling
- Axios for API calls

**Backend:**
- Express.js REST API
- Custom recommendation algorithm
- In-memory storage (favorites, history)
- CORS enabled
- Comprehensive error handling

### 7. Next Steps

Want to enhance the app? Check out the "Future Enhancements" section in README.md:
- Spotify API integration
- User authentication
- Database persistence
- Dark mode
- And more!

### 8. Troubleshooting

**Port Already in Use?**
```bash
# Kill processes on ports 5001 and 5173
lsof -ti:5001,5173 | xargs kill -9

# Restart
npm run dev
```

**Dependencies Issues?**
```bash
# Clean install
rm -rf node_modules client/node_modules server/node_modules
npm run install-all
```

**API Not Connecting?**
Check that `client/.env.local` has:
```
VITE_API_URL=http://localhost:5001/api
```

---

## 🎉 Enjoy Building with MoodMix!

This is a portfolio-quality full-stack application. Feel free to:
- Customize the colors and styling
- Add more tracks to the dataset
- Integrate with real music APIs
- Deploy to production

Check out the full **README.md** for detailed documentation.
