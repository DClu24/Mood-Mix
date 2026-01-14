import React from 'react';
import { useApp } from '../context/AppContext';

function TrackCard({ track, showAddToFavorites = true, showRemoveFromFavorites = false }) {
  const { isFavorite, addFavorite, removeFavorite } = useApp();
  const [isLoading, setIsLoading] = React.useState(false);
  const [showMessage, setShowMessage] = React.useState(false);

  const handleFavoriteClick = async () => {
    setIsLoading(true);
    let result;
    
    if (isFavorite(track.id)) {
      result = await removeFavorite(track.id);
    } else {
      result = await addFavorite(track);
    }

    setIsLoading(false);

    if (result.success) {
      setShowMessage(true);
      setTimeout(() => setShowMessage(false), 2000);
    }
  };

  const favorited = isFavorite(track.id);

  return (
    <div className="card group relative animate-fade-in">
      {/* Success message */}
      {showMessage && (
        <div className="absolute top-2 right-2 bg-green-500 text-white text-sm px-3 py-1 rounded-full shadow-lg z-10 animate-slide-up">
          {favorited ? 'Added!' : 'Removed!'}
        </div>
      )}

      <div className="flex flex-col h-full">
        {/* Track Info */}
        <div className="flex-grow">
          <div className="flex justify-between items-start mb-3">
            <div className="flex-grow pr-4">
              <h3 className="text-xl font-bold text-gray-800 group-hover:text-orange-600 transition-colors line-clamp-1">
                {track.track}
              </h3>
              <p className="text-gray-600 font-medium">{track.artist}</p>
            </div>
            
            {/* Favorite Button */}
            {(showAddToFavorites || showRemoveFromFavorites) && (
              <button
                onClick={handleFavoriteClick}
                disabled={isLoading}
                className={`p-2 rounded-full transition-all duration-200 ${
                  favorited
                    ? 'bg-orange-100 text-orange-600 hover:bg-orange-200'
                    : 'bg-gray-100 text-gray-400 hover:bg-gray-200 hover:text-orange-600'
                } disabled:opacity-50`}
                aria-label={favorited ? 'Remove from favorites' : 'Add to favorites'}
              >
                <svg
                  className={`w-6 h-6 ${favorited ? 'fill-current' : ''}`}
                  fill={favorited ? 'currentColor' : 'none'}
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
              </button>
            )}
          </div>

          {/* Genre Badge */}
          {track.genre && (
            <span className="inline-block bg-orange-100 text-orange-700 text-xs font-semibold px-3 py-1 rounded-full mb-3 border-2 border-orange-300">
              {track.genre}
            </span>
          )}

          {/* Tags */}
          {track.tags && track.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-3">
              {track.tags.slice(0, 3).map((tag, index) => (
                <span
                  key={index}
                  className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* Reason */}
          {track.reason && (
            <p className="text-sm text-gray-600 italic border-l-4 border-orange-300 pl-3 mb-3">
              {track.reason}
            </p>
          )}

          {/* Stats */}
          <div className="flex gap-4 text-sm text-gray-500">
            {track.energy !== undefined && (
              <div className="flex items-center gap-1">
                <span>⚡</span>
                <span>{track.energy}/10</span>
              </div>
            )}
            {track.positivity !== undefined && (
              <div className="flex items-center gap-1">
                <span>😊</span>
                <span>{track.positivity}/10</span>
              </div>
            )}
          </div>
        </div>

        {/* Preview Button */}
        {track.previewUrl && (
          <button className="mt-4 w-full btn-secondary text-sm py-2 flex items-center justify-center gap-2">
            <svg
              className="w-5 h-5"
              fill="currentColor"
              viewBox="0 0 20 20"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"
                clipRule="evenodd"
              />
            </svg>
            Preview
          </button>
        )}
      </div>
    </div>
  );
}

export default TrackCard;
