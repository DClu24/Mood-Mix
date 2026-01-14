import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <div className="text-center mb-16 animate-fade-in">
        <div className="mb-8">
          <img 
            src="/images/moodmix-logo.png" 
            alt="MoodMix Logo" 
            className="w-64 h-auto mx-auto animate-pulse-slow drop-shadow-2xl"
          />
        </div>

        <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-orange-600 via-yellow-500 to-orange-600 bg-clip-text text-transparent">
          Welcome to MoodMix
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-700 mb-4 max-w-3xl mx-auto">
          Music that matches your vibe
        </p>
        
        <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
          Tell us how you're feeling and what you're doing, and we'll curate the perfect playlist for your moment.
        </p>

        <Link to="/mix" className="btn-primary text-lg inline-block">
          Start Your Mix 🎵
        </Link>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        <div className="card text-center animate-slide-up">
          <div className="inline-block bg-orange-100 p-4 rounded-full mb-4">
            <svg
              className="w-8 h-8 text-orange-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <h3 className="text-xl font-bold mb-2">Mood-Based</h3>
          <p className="text-gray-600">
            Choose from 7 moods: Chill, Happy, Hype, Moody, Focused, Romantic, or Stressed
          </p>
        </div>

        <div className="card text-center animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <div className="inline-block bg-yellow-100 p-4 rounded-full mb-4">
            <svg
              className="w-8 h-8 text-yellow-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 10V3L4 14h7v7l9-11h-7z"
              />
            </svg>
          </div>
          <h3 className="text-xl font-bold mb-2">Activity-Matched</h3>
          <p className="text-gray-600">
            Get music perfect for working, driving, gym, cooking, studying, parties, or relaxing
          </p>
        </div>

        <div className="card text-center animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <div className="inline-block bg-fire-100 p-4 rounded-full mb-4">
            <svg
              className="w-8 h-8 text-fire-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
              />
            </svg>
          </div>
          <h3 className="text-xl font-bold mb-2">Smart Algorithm</h3>
          <p className="text-gray-600">
            Our engine analyzes energy, tempo, positivity, and focus to find your perfect tracks
          </p>
        </div>
      </div>

      {/* How It Works */}
      <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 mb-16 animate-fade-in">
        <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">How It Works</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="bg-gradient-to-r from-orange-600 to-yellow-500 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4 border-2 border-orange-700">
              1
            </div>
            <h4 className="font-bold mb-2">Pick Your Mood</h4>
            <p className="text-sm text-gray-600">Select how you're feeling right now</p>
          </div>

          <div className="text-center">
            <div className="bg-gradient-to-r from-orange-600 to-yellow-500 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4 border-2 border-orange-700">
              2
            </div>
            <h4 className="font-bold mb-2">Choose Activity</h4>
            <p className="text-sm text-gray-600">Tell us what you're doing</p>
          </div>

          <div className="text-center">
            <div className="bg-gradient-to-r from-orange-600 to-yellow-500 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4 border-2 border-orange-700">
              3
            </div>
            <h4 className="font-bold mb-2">Fine-Tune</h4>
            <p className="text-sm text-gray-600">Adjust energy and discovery levels</p>
          </div>

          <div className="text-center">
            <div className="bg-gradient-to-r from-orange-600 to-yellow-500 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4 border-2 border-orange-700">
              4
            </div>
            <h4 className="font-bold mb-2">Get Vibes</h4>
            <p className="text-sm text-gray-600">Enjoy your personalized mix!</p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="text-center animate-fade-in">
        <div className="bg-gradient-to-r from-orange-600 to-yellow-500 rounded-2xl shadow-2xl p-12 text-white border-2 border-orange-700">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to find your perfect soundtrack?</h2>
          <p className="text-lg mb-6 opacity-90">Create your first mood mix in seconds</p>
          <Link to="/mix" className="bg-white text-orange-600 font-bold py-3 px-8 rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 inline-block border-2 border-orange-700">
            Create Your Mix Now →
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Home;
