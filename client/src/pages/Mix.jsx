import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getRecommendations } from '../services/api';
import { useApp } from '../context/AppContext';
import ErrorState from '../components/ErrorState';

function Mix() {
  const navigate = useNavigate();
  const { setRecommendations } = useApp();
  
  const [formData, setFormData] = useState({
    mood: '',
    activity: '',
    energy: 5,
    discovery: 5,
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const moods = [
    { value: 'chill', label: 'Chill', emoji: '😌', color: 'from-blue-400 to-cyan-400' },
    { value: 'happy', label: 'Happy', emoji: '😊', color: 'from-yellow-400 to-orange-400' },
    { value: 'hype', label: 'Hype', emoji: '🔥', color: 'from-red-500 to-orange-500' },
    { value: 'moody', label: 'Moody', emoji: '🌧️', color: 'from-gray-500 to-blue-500' },
    { value: 'focused', label: 'Focused', emoji: '🎯', color: 'from-orange-500 to-yellow-500' },
    { value: 'romantic', label: 'Romantic', emoji: '💕', color: 'from-rose-400 to-orange-400' },
    { value: 'stressed', label: 'Stressed', emoji: '😤', color: 'from-orange-500 to-red-500' },
  ];

  const activities = [
    { value: 'working', label: 'Working', emoji: '💼' },
    { value: 'driving', label: 'Driving', emoji: '🚗' },
    { value: 'gym', label: 'Gym', emoji: '💪' },
    { value: 'cooking', label: 'Cooking', emoji: '🍳' },
    { value: 'studying', label: 'Studying', emoji: '📚' },
    { value: 'party', label: 'Party', emoji: '🎉' },
    { value: 'relaxing', label: 'Relaxing', emoji: '🧘' },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.mood || !formData.activity) {
      setError('Please select both a mood and an activity');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const data = await getRecommendations(formData);
      setRecommendations(data.recommendations, data.vibeProfile);
      navigate('/results');
    } catch (err) {
      console.error('Error fetching recommendations:', err);
      setError(err.response?.data?.message || 'Failed to get recommendations. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-8 animate-fade-in">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-orange-600 to-yellow-500 bg-clip-text text-transparent">
          Create Your Mix
        </h1>
        <p className="text-lg text-gray-600">
          Tell us your vibe and we'll find the perfect tracks
        </p>
      </div>

      {error && (
        <div className="mb-6">
          <ErrorState message={error} onRetry={() => setError(null)} />
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Mood Selection */}
        <div className="card animate-slide-up">
          <h2 className="text-2xl font-bold mb-4 text-gray-800">
            How are you feeling? <span className="text-lg font-normal text-gray-500">(required)</span>
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {moods.map((mood) => (
              <button
                key={mood.value}
                type="button"
                onClick={() => setFormData({ ...formData, mood: mood.value })}
                className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                  formData.mood === mood.value
                    ? 'border-orange-500 bg-gradient-to-r ' + mood.color + ' text-white shadow-lg scale-105'
                    : 'border-gray-200 hover:border-orange-300 hover:shadow-md'
                }`}
              >
                <div className="text-3xl mb-2">{mood.emoji}</div>
                <div className="font-semibold">{mood.label}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Activity Selection */}
        <div className="card animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <h2 className="text-2xl font-bold mb-4 text-gray-800">
            What are you doing? <span className="text-lg font-normal text-gray-500">(required)</span>
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {activities.map((activity) => (
              <button
                key={activity.value}
                type="button"
                onClick={() => setFormData({ ...formData, activity: activity.value })}
                className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                  formData.activity === activity.value
                    ? 'border-orange-500 bg-gradient-to-r from-orange-600 to-yellow-500 text-white shadow-lg scale-105'
                    : 'border-gray-200 hover:border-orange-300 hover:shadow-md'
                }`}
              >
                <div className="text-3xl mb-2">{activity.emoji}</div>
                <div className="font-semibold">{activity.label}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Energy Level Slider */}
        <div className="card animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <h2 className="text-2xl font-bold mb-4 text-gray-800">Energy Level</h2>
          <p className="text-gray-600 mb-4">How much energy do you want in your music?</p>
          
          <div className="space-y-4">
            <input
              type="range"
              min="1"
              max="10"
              value={formData.energy}
              onChange={(e) => setFormData({ ...formData, energy: parseInt(e.target.value) })}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-orange-600"
            />
            
            <div className="flex justify-between text-sm text-gray-600">
              <span>😴 Low</span>
              <span className="text-2xl font-bold text-orange-600">{formData.energy}</span>
              <span>⚡ High</span>
            </div>
          </div>
        </div>

        {/* Discovery Slider */}
        <div className="card animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <h2 className="text-2xl font-bold mb-4 text-gray-800">Discovery Mode</h2>
          <p className="text-gray-600 mb-4">Do you want familiar hits or fresh discoveries?</p>
          
          <div className="space-y-4">
            <input
              type="range"
              min="1"
              max="10"
              value={formData.discovery}
              onChange={(e) => setFormData({ ...formData, discovery: parseInt(e.target.value) })}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-yellow-600"
            />
            
            <div className="flex justify-between text-sm text-gray-600">
              <span>🎵 Familiar</span>
              <span className="text-2xl font-bold text-yellow-600">{formData.discovery}</span>
              <span>🔍 Explore</span>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="text-center animate-slide-up" style={{ animationDelay: '0.4s' }}>
          <button
            type="submit"
            disabled={loading || !formData.mood || !formData.activity}
            className="btn-primary text-lg px-12 py-4"
          >
            {loading ? (
              <span className="flex items-center gap-3">
                <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Finding your perfect mix...
              </span>
            ) : (
              'Generate My Mix 🎵'
            )}
          </button>
        </div>
      </form>
    </div>
  );
}

export default Mix;
