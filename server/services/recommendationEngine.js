import fs from 'fs';
import { fileURLToPath } from 'url';
import path from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load tracks data
const tracksData = JSON.parse(
  fs.readFileSync(path.join(__dirname, '../data/tracks.json'), 'utf-8')
);

/**
 * Map mood and activity to a vibe profile
 * Profile includes: energy, tempo, positivity, focus, danceability ranges
 */
export function createVibeProfile(mood, activity, energyLevel = 5, discovery = 5) {
  // Base profiles for each mood
  const moodProfiles = {
    chill: { energy: [2, 6], positivity: [5, 8], focus: [4, 8], tempo: [60, 110], danceability: [2, 6] },
    happy: { energy: [6, 9], positivity: [7, 10], focus: [3, 6], tempo: [100, 140], danceability: [6, 10] },
    hype: { energy: [8, 10], positivity: [6, 10], focus: [3, 7], tempo: [120, 180], danceability: [7, 10] },
    moody: { energy: [3, 7], positivity: [2, 6], focus: [4, 8], tempo: [70, 130], danceability: [3, 7] },
    focused: { energy: [4, 8], positivity: [5, 8], focus: [7, 10], tempo: [80, 130], danceability: [2, 7] },
    romantic: { energy: [3, 7], positivity: [6, 9], focus: [4, 7], tempo: [60, 120], danceability: [3, 7] },
    stressed: { energy: [3, 8], positivity: [3, 7], focus: [5, 9], tempo: [60, 140], danceability: [2, 7] }
  };

  // Activity adjustments
  const activityAdjustments = {
    working: { energy: [0, 2], focus: [2, 3], danceability: [-2, 0] },
    driving: { energy: [1, 3], positivity: [0, 2], tempo: [10, 20] },
    gym: { energy: [3, 4], positivity: [1, 2], tempo: [20, 40], danceability: [1, 2] },
    cooking: { energy: [-1, 2], positivity: [1, 3], danceability: [0, 2] },
    studying: { energy: [-2, 0], focus: [3, 4], danceability: [-3, -1], tempo: [-20, 0] },
    party: { energy: [2, 3], positivity: [2, 3], danceability: [3, 4], tempo: [10, 30] },
    relaxing: { energy: [-3, -1], focus: [-1, 2], tempo: [-30, -10], danceability: [-2, 0] }
  };

  // Get base profile
  const baseProfile = moodProfiles[mood.toLowerCase()] || moodProfiles.chill;
  
  // Apply activity adjustments
  const adjustment = activityAdjustments[activity.toLowerCase()] || { energy: [0, 0], focus: [0, 0] };
  
  const adjustRange = (range, adj) => {
    return [
      Math.max(1, Math.min(10, range[0] + adj[0])),
      Math.max(1, Math.min(10, range[1] + adj[1]))
    ];
  };

  const profile = {
    energy: adjustRange(baseProfile.energy, adjustment.energy || [0, 0]),
    positivity: adjustRange(baseProfile.positivity, adjustment.positivity || [0, 0]),
    focus: adjustRange(baseProfile.focus, adjustment.focus || [0, 0]),
    tempo: [
      baseProfile.tempo[0] + (adjustment.tempo ? adjustment.tempo[0] : 0),
      baseProfile.tempo[1] + (adjustment.tempo ? adjustment.tempo[1] : 0)
    ],
    danceability: adjustRange(baseProfile.danceability, adjustment.danceability || [0, 0])
  };

  // Apply user's energy preference (1-10 scale)
  if (energyLevel) {
    const energyShift = (energyLevel - 5) * 0.4; // -2 to +2 shift
    profile.energy = [
      Math.max(1, Math.min(10, profile.energy[0] + energyShift)),
      Math.max(1, Math.min(10, profile.energy[1] + energyShift))
    ];
  }

  return { ...profile, mood, activity, energyLevel, discovery };
}

/**
 * Calculate how well a track matches the vibe profile (0-100 score)
 */
function calculateMatchScore(track, vibeProfile) {
  let score = 0;
  let weights = 0;

  // Check if track has mood/activity tags that match
  const hasMoodMatch = track.moods?.includes(vibeProfile.mood.toLowerCase());
  const hasActivityMatch = track.activities?.includes(vibeProfile.activity.toLowerCase());
  
  if (hasMoodMatch) score += 25;
  if (hasActivityMatch) score += 20;
  weights += 45;

  // Energy match (weight: 20)
  if (track.energy >= vibeProfile.energy[0] && track.energy <= vibeProfile.energy[1]) {
    score += 20;
  } else {
    const energyDiff = Math.min(
      Math.abs(track.energy - vibeProfile.energy[0]),
      Math.abs(track.energy - vibeProfile.energy[1])
    );
    score += Math.max(0, 20 - energyDiff * 3);
  }
  weights += 20;

  // Positivity match (weight: 15)
  if (track.positivity >= vibeProfile.positivity[0] && track.positivity <= vibeProfile.positivity[1]) {
    score += 15;
  } else {
    const posDiff = Math.min(
      Math.abs(track.positivity - vibeProfile.positivity[0]),
      Math.abs(track.positivity - vibeProfile.positivity[1])
    );
    score += Math.max(0, 15 - posDiff * 2);
  }
  weights += 15;

  // Focus match (weight: 10)
  if (track.focus >= vibeProfile.focus[0] && track.focus <= vibeProfile.focus[1]) {
    score += 10;
  } else {
    const focusDiff = Math.min(
      Math.abs(track.focus - vibeProfile.focus[0]),
      Math.abs(track.focus - vibeProfile.focus[1])
    );
    score += Math.max(0, 10 - focusDiff * 1.5);
  }
  weights += 10;

  // Danceability match (weight: 10)
  if (track.danceability >= vibeProfile.danceability[0] && track.danceability <= vibeProfile.danceability[1]) {
    score += 10;
  } else {
    const danceDiff = Math.min(
      Math.abs(track.danceability - vibeProfile.danceability[0]),
      Math.abs(track.danceability - vibeProfile.danceability[1])
    );
    score += Math.max(0, 10 - danceDiff * 1.5);
  }
  weights += 10;

  // Normalize score to 0-100
  return Math.round((score / weights) * 100);
}

/**
 * Generate a "reason" why this track fits the vibe
 */
function generateReason(track, vibeProfile, score) {
  const reasons = [];

  if (track.moods?.includes(vibeProfile.mood.toLowerCase())) {
    reasons.push(`Perfect for a ${vibeProfile.mood.toLowerCase()} mood`);
  }

  if (track.activities?.includes(vibeProfile.activity.toLowerCase())) {
    reasons.push(`Great for ${vibeProfile.activity.toLowerCase()}`);
  }

  // Energy description
  if (track.energy >= 8) {
    reasons.push('High energy to keep you going');
  } else if (track.energy <= 3) {
    reasons.push('Calming and relaxed');
  } else if (track.energy >= 6) {
    reasons.push('Energetic and upbeat');
  }

  // Add a tag-based reason
  if (track.tags && track.tags.length > 0) {
    const tag = track.tags[0];
    reasons.push(`${tag.charAt(0).toUpperCase() + tag.slice(1)} vibes`);
  }

  return reasons.slice(0, 2).join(' • ') || 'Matches your vibe profile';
}

/**
 * Get recommendations based on mood and activity
 */
export function getRecommendations({ mood, activity, energy = 5, discovery = 5 }) {
  // Create vibe profile
  const vibeProfile = createVibeProfile(mood, activity, energy, discovery);

  // Score all tracks
  const scoredTracks = tracksData.map(track => ({
    ...track,
    matchScore: calculateMatchScore(track, vibeProfile),
    reason: ''
  }));

  // Sort by match score
  scoredTracks.sort((a, b) => b.matchScore - a.matchScore);

  // Apply discovery preference
  // discovery 1-5: prefer familiar/popular (top matches)
  // discovery 6-10: add variety, mix in medium scores
  let recommendations;
  if (discovery <= 5) {
    // Take top matches
    recommendations = scoredTracks.slice(0, 20);
  } else {
    // Mix top matches with some variety
    const topMatches = scoredTracks.slice(0, 12);
    const mediumMatches = scoredTracks.slice(12, 40);
    
    // Randomly sample from medium matches
    const variety = mediumMatches
      .sort(() => 0.5 - Math.random())
      .slice(0, 8);
    
    recommendations = [...topMatches, ...variety].sort(() => 0.5 - Math.random());
  }

  // Add reasons and format output
  const formattedRecommendations = recommendations.map(track => ({
    id: track.id,
    track: track.track,
    artist: track.artist,
    genre: track.genre,
    tags: track.tags,
    previewUrl: generatePreviewUrl(track), // Mock preview URL
    reason: generateReason(track, vibeProfile, track.matchScore),
    matchScore: track.matchScore,
    energy: track.energy,
    positivity: track.positivity
  }));

  return {
    recommendations: formattedRecommendations,
    vibeProfile: {
      mood,
      activity,
      energy,
      discovery
    },
    totalMatches: scoredTracks.filter(t => t.matchScore > 50).length
  };
}

/**
 * Generate a mock preview URL (in real app, this would come from Spotify API)
 */
function generatePreviewUrl(track) {
  // For demo purposes, return a placeholder
  // In production, this would be the actual Spotify preview URL
  return `https://p.scdn.co/mp3-preview/${track.id}`;
}

export default {
  getRecommendations,
  createVibeProfile
};
