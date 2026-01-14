import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import TrackCard from '../components/TrackCard';
import EmptyState from '../components/EmptyState';

function Favorites() {
  const navigate = useNavigate();
  const { favorites } = useApp();

  const handleCreateMix = () => {
    navigate('/mix');
  };

  if (favorites.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <EmptyState
          title="No favorites yet"
          message="Start creating mixes and save your favorite tracks here!"
          actionLabel="Create Your First Mix"
          onAction={handleCreateMix}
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
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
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
          Your Favorites
        </h1>
        <p className="text-lg text-gray-600">
          {favorites.length} {favorites.length === 1 ? 'track' : 'tracks'} saved
        </p>
      </div>

      {/* Stats Card */}
      <div className="card max-w-2xl mx-auto mb-8 bg-gradient-to-r from-orange-50 to-yellow-50 animate-slide-up border-2 border-orange-300">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-1">Your Collection</h3>
            <p className="text-gray-600">
              Keep discovering and saving tracks that match your vibe
            </p>
          </div>
          <div className="text-4xl">🔥</div>
        </div>
      </div>

      {/* Favorites Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {favorites.map((track, index) => (
          <div
            key={track.id}
            style={{ animationDelay: `${index * 0.05}s` }}
            className="animate-slide-up"
          >
            <TrackCard track={track} showRemoveFromFavorites={true} />
          </div>
        ))}
      </div>

      {/* Bottom CTA */}
      <div className="text-center mt-12 animate-fade-in">
        <div className="card max-w-2xl mx-auto">
          <h3 className="text-xl font-bold mb-2 text-gray-800">Discover More Music</h3>
          <p className="text-gray-600 mb-4">
            Create a new mix to find more tracks you'll love
          </p>
          <button onClick={handleCreateMix} className="btn-primary">
            Create New Mix
          </button>
        </div>
      </div>
    </div>
  );
}

export default Favorites;
