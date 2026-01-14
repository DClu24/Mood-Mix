import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { v4 as uuidv4 } from 'uuid';
import { getRecommendations } from './services/recommendationEngine.js';

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory storage for favorites and mood history
const storage = {
  favorites: new Map(),
  moodHistory: []
};

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'MoodMix API is running' });
});

/**
 * POST /api/recommendations
 * Get track recommendations based on mood and activity
 * 
 * Body: { mood, activity, energy, discovery }
 */
app.post('/api/recommendations', (req, res) => {
  try {
    const { mood, activity, energy = 5, discovery = 5 } = req.body;

    // Validate required fields
    if (!mood || !activity) {
      return res.status(400).json({ 
        error: 'Missing required fields',
        message: 'Both mood and activity are required' 
      });
    }

    // Validate mood
    const validMoods = ['chill', 'happy', 'hype', 'moody', 'focused', 'romantic', 'stressed'];
    if (!validMoods.includes(mood.toLowerCase())) {
      return res.status(400).json({ 
        error: 'Invalid mood',
        message: `Mood must be one of: ${validMoods.join(', ')}` 
      });
    }

    // Validate activity
    const validActivities = ['working', 'driving', 'gym', 'cooking', 'studying', 'party', 'relaxing'];
    if (!validActivities.includes(activity.toLowerCase())) {
      return res.status(400).json({ 
        error: 'Invalid activity',
        message: `Activity must be one of: ${validActivities.join(', ')}` 
      });
    }

    // Get recommendations
    const result = getRecommendations({ mood, activity, energy, discovery });

    // Store in mood history (keep last 10)
    storage.moodHistory.unshift({
      id: uuidv4(),
      mood,
      activity,
      energy,
      discovery,
      timestamp: new Date().toISOString(),
      trackCount: result.recommendations.length
    });
    
    if (storage.moodHistory.length > 10) {
      storage.moodHistory = storage.moodHistory.slice(0, 10);
    }

    res.json(result);
  } catch (error) {
    console.error('Error generating recommendations:', error);
    res.status(500).json({ 
      error: 'Internal server error',
      message: 'Failed to generate recommendations' 
    });
  }
});

/**
 * GET /api/favorites
 * Get all favorite tracks
 */
app.get('/api/favorites', (req, res) => {
  try {
    const favorites = Array.from(storage.favorites.values());
    res.json({ 
      favorites,
      count: favorites.length 
    });
  } catch (error) {
    console.error('Error fetching favorites:', error);
    res.status(500).json({ 
      error: 'Internal server error',
      message: 'Failed to fetch favorites' 
    });
  }
});

/**
 * POST /api/favorites
 * Add a track to favorites
 * 
 * Body: { track object }
 */
app.post('/api/favorites', (req, res) => {
  try {
    const track = req.body;

    if (!track || !track.id) {
      return res.status(400).json({ 
        error: 'Invalid request',
        message: 'Track data with id is required' 
      });
    }

    // Check if already exists
    if (storage.favorites.has(track.id)) {
      return res.status(409).json({ 
        error: 'Already exists',
        message: 'This track is already in your favorites' 
      });
    }

    // Add timestamp
    const favoriteTrack = {
      ...track,
      addedAt: new Date().toISOString()
    };

    storage.favorites.set(track.id, favoriteTrack);

    res.status(201).json({ 
      message: 'Track added to favorites',
      favorite: favoriteTrack 
    });
  } catch (error) {
    console.error('Error adding favorite:', error);
    res.status(500).json({ 
      error: 'Internal server error',
      message: 'Failed to add favorite' 
    });
  }
});

/**
 * DELETE /api/favorites/:id
 * Remove a track from favorites
 */
app.delete('/api/favorites/:id', (req, res) => {
  try {
    const { id } = req.params;

    if (!storage.favorites.has(id)) {
      return res.status(404).json({ 
        error: 'Not found',
        message: 'Track not found in favorites' 
      });
    }

    storage.favorites.delete(id);

    res.json({ 
      message: 'Track removed from favorites',
      id 
    });
  } catch (error) {
    console.error('Error removing favorite:', error);
    res.status(500).json({ 
      error: 'Internal server error',
      message: 'Failed to remove favorite' 
    });
  }
});

/**
 * GET /api/mood-history
 * Get recent mood search history
 */
app.get('/api/mood-history', (req, res) => {
  try {
    res.json({ 
      history: storage.moodHistory.slice(0, 5),
      count: storage.moodHistory.length 
    });
  } catch (error) {
    console.error('Error fetching mood history:', error);
    res.status(500).json({ 
      error: 'Internal server error',
      message: 'Failed to fetch mood history' 
    });
  }
});

/**
 * GET /api/stats
 * Get user statistics
 */
app.get('/api/stats', (req, res) => {
  try {
    const moodCounts = storage.moodHistory.reduce((acc, item) => {
      acc[item.mood] = (acc[item.mood] || 0) + 1;
      return acc;
    }, {});

    const activityCounts = storage.moodHistory.reduce((acc, item) => {
      acc[item.activity] = (acc[item.activity] || 0) + 1;
      return acc;
    }, {});

    res.json({
      totalMixes: storage.moodHistory.length,
      totalFavorites: storage.favorites.size,
      topMood: Object.keys(moodCounts).sort((a, b) => moodCounts[b] - moodCounts[a])[0] || null,
      topActivity: Object.keys(activityCounts).sort((a, b) => activityCounts[b] - activityCounts[a])[0] || null,
      moodBreakdown: moodCounts,
      activityBreakdown: activityCounts
    });
  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({ 
      error: 'Internal server error',
      message: 'Failed to fetch stats' 
    });
  }
});

// Error handling for undefined routes
app.use((req, res) => {
  res.status(404).json({ 
    error: 'Not found',
    message: 'The requested endpoint does not exist' 
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ 
    error: 'Internal server error',
    message: err.message || 'Something went wrong' 
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🎵 MoodMix API server running on http://localhost:${PORT}`);
  console.log(`📊 Available endpoints:`);
  console.log(`   POST   /api/recommendations`);
  console.log(`   GET    /api/favorites`);
  console.log(`   POST   /api/favorites`);
  console.log(`   DELETE /api/favorites/:id`);
  console.log(`   GET    /api/mood-history`);
  console.log(`   GET    /api/stats`);
  console.log(`   GET    /api/health`);
});

export default app;
