import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { getRecommendations } from '../services/api';
import TrackCard from '../components/TrackCard';
import EmptyState from '../components/EmptyState';

function Results() {
  const navigate = useNavigate();
  const { currentRecommendations, currentVibeProfile, setRecommendations } = useApp();
  const [shuffling, setShuffling] = useState(false);

  const handleShuffle = async () => {
    if (!currentVibeProfile) return;

    setShuffling(true);
    try {
      const data = await getRecommendations(currentVibeProfile);
      setRecommendations(data.recommendations, data.vibeProfile);
    } catch (error) {
      console.error('Error shuffling:', error);
    } finally {
      setShuffling(false);
    }
  };

  const handleNewMix = () => {
    navigate('/mix');
  };

  if (!currentRecommendations || currentRecommendations.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <EmptyState
          title="No recommendations yet"
          message="Create your first mix to get personalized music recommendations!"
          actionLabel="Create Mix"
          onAction={handleNewMix}
          icon={
            <svg
              className="w-16 h-16 text-gray-300 mx-auto"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3"
              />
            </svg>
          }
        />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-8 animate-fade-in">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-orange-600 to-yellow-500 bg-clip-text text-transparent">
          Your Perfect Mix
        </h1>
        
        {currentVibeProfile && (
          <div className="flex flex-wrap justify-center gap-3 mb-6">
            <span className="bg-orange-100 text-orange-700 px-4 py-2 rounded-full font-semibold border-2 border-orange-300">
              Mood: {currentVibeProfile.mood}
            </span>
            <span className="bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full font-semibold border-2 border-yellow-300">
              Activity: {currentVibeProfile.activity}
            </span>
            <span className="bg-fire-100 text-fire-700 px-4 py-2 rounded-full font-semibold border-2 border-fire-300">
              Energy: {currentVibeProfile.energy}/10
            </span>
          </div>
        )}

        <p className="text-lg text-gray-600 mb-6">
          Found {currentRecommendations.length} tracks that match your vibe
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap justify-center gap-4">
          <button
            onClick={handleShuffle}
            disabled={shuffling}
            className="btn-secondary flex items-center gap-2"
          >
            <svg
              className={`w-5 h-5 ${shuffling ? 'animate-spin' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              />
            </svg>
            {shuffling ? 'Shuffling...' : 'Shuffle'}
          </button>
          
          <button onClick={handleNewMix} className="btn-primary flex items-center gap-2">
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4v16m8-8H4"
              />
            </svg>
            New Mix
          </button>
        </div>
      </div>

      {/* Recommendations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {currentRecommendations.map((track, index) => (
          <div
            key={track.id}
            style={{ animationDelay: `${index * 0.05}s` }}
            className="animate-slide-up"
          >
            <TrackCard track={track} showAddToFavorites={true} />
          </div>
        ))}
      </div>

      {/* Bottom CTA */}
      <div className="text-center mt-12 animate-fade-in">
        <div className="card max-w-2xl mx-auto bg-gradient-to-r from-orange-50 to-yellow-50">
          <h3 className="text-xl font-bold mb-2 text-gray-800">Love these vibes?</h3>
          <p className="text-gray-600 mb-4">
            Save your favorites and create a new mix for a different mood!
          </p>
          <button onClick={handleNewMix} className="btn-primary">
            Create Another Mix
          </button>
        </div>
      </div>
    </div>
  );
}

export default Results;
