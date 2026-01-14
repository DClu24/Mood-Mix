import React from 'react';
import { Link } from 'react-router-dom';

function About() {
  const techStack = [
    { name: 'React 19', icon: '⚛️', description: 'Modern UI library with hooks and context' },
    { name: 'Vite', icon: '⚡', description: 'Lightning-fast build tool and dev server' },
    { name: 'Tailwind CSS', icon: '🎨', description: 'Utility-first CSS framework for styling' },
    { name: 'React Router', icon: '🛣️', description: 'Client-side routing and navigation' },
    { name: 'Node.js', icon: '💚', description: 'JavaScript runtime for the backend' },
    { name: 'Express', icon: '🚂', description: 'Minimal and flexible Node.js web framework' },
    { name: 'Axios', icon: '🔗', description: 'Promise-based HTTP client for API calls' },
  ];

  const features = [
    {
      title: 'Mood-Based Recommendations',
      description: 'Choose from 7 distinct moods that influence the energy, positivity, and tempo of your music.',
    },
    {
      title: 'Activity Matching',
      description: 'Get music perfect for your current activity, from working and studying to parties and relaxation.',
    },
    {
      title: 'Smart Algorithm',
      description: 'Our recommendation engine analyzes multiple factors: energy, tempo, positivity, focus, and danceability.',
    },
    {
      title: 'Personalized Control',
      description: 'Fine-tune your mix with energy level and discovery mode sliders.',
    },
    {
      title: 'Favorites System',
      description: 'Save your favorite tracks and build your personal collection.',
    },
    {
      title: 'Instant Shuffle',
      description: 'Re-roll recommendations without changing your mood/activity selection.',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-12 animate-fade-in">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-orange-600 to-yellow-500 bg-clip-text text-transparent">
          About MoodMix
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          A full-stack portfolio project that demonstrates modern web development practices while delivering a delightful music discovery experience.
        </p>
      </div>

      {/* What is MoodMix */}
      <div className="card mb-12 animate-slide-up">
        <h2 className="text-3xl font-bold mb-4 text-gray-800">What is MoodMix?</h2>
        <p className="text-gray-600 leading-relaxed mb-4">
          MoodMix is a music recommendation application that curates personalized playlists based on your current mood and activity. Instead of browsing endless playlists, simply tell us how you're feeling and what you're doing, and we'll instantly generate a perfect mix for that moment.
        </p>
        <p className="text-gray-600 leading-relaxed">
          Built as a portfolio project, MoodMix showcases full-stack development skills with a React frontend, Node.js backend, and a custom recommendation algorithm that maps moods and activities to music characteristics.
        </p>
      </div>

      {/* How It Works */}
      <div className="card mb-12 animate-slide-up" style={{ animationDelay: '0.1s' }}>
        <h2 className="text-3xl font-bold mb-4 text-gray-800">How Recommendations Work</h2>
        <div className="space-y-4 text-gray-600">
          <div className="flex gap-4">
            <div className="text-2xl">1️⃣</div>
            <div>
              <h3 className="font-bold text-gray-800 mb-1">Vibe Profile Creation</h3>
              <p>When you select a mood and activity, the algorithm creates a "vibe profile" with target ranges for energy (1-10), tempo (60-180 BPM), positivity (1-10), focus (1-10), and danceability (1-10).</p>
            </div>
          </div>
          
          <div className="flex gap-4">
            <div className="text-2xl">2️⃣</div>
            <div>
              <h3 className="font-bold text-gray-800 mb-1">Activity Adjustments</h3>
              <p>Your chosen activity modifies the base mood profile. For example, "Gym" boosts energy and tempo, while "Studying" increases focus and reduces danceability.</p>
            </div>
          </div>
          
          <div className="flex gap-4">
            <div className="text-2xl">3️⃣</div>
            <div>
              <h3 className="font-bold text-gray-800 mb-1">Track Scoring</h3>
              <p>Each track in our database (100+ songs) is scored based on how well it matches your vibe profile. Tracks with mood/activity tags get bonus points.</p>
            </div>
          </div>
          
          <div className="flex gap-4">
            <div className="text-2xl">4️⃣</div>
            <div>
              <h3 className="font-bold text-gray-800 mb-1">Smart Selection</h3>
              <p>The discovery slider determines the mix: lower values prioritize top matches (familiar), while higher values introduce variety and exploration.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="mb-12 animate-slide-up" style={{ animationDelay: '0.2s' }}>
        <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div key={index} className="card">
              <h3 className="text-xl font-bold mb-2 text-orange-600">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Tech Stack */}
      <div className="mb-12 animate-slide-up" style={{ animationDelay: '0.3s' }}>
        <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">Tech Stack</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {techStack.map((tech, index) => (
            <div key={index} className="card text-center hover:scale-105 transition-transform">
              <div className="text-4xl mb-3">{tech.icon}</div>
              <h3 className="text-lg font-bold mb-2 text-gray-800">{tech.name}</h3>
              <p className="text-sm text-gray-600">{tech.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Architecture */}
      <div className="card mb-12 animate-slide-up" style={{ animationDelay: '0.4s' }}>
        <h2 className="text-3xl font-bold mb-4 text-gray-800">Architecture</h2>
        <div className="space-y-4 text-gray-600">
          <div>
            <h3 className="font-bold text-gray-800 mb-2">Frontend (Client)</h3>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>React with functional components and hooks</li>
              <li>Context API for global state management (favorites, recommendations)</li>
              <li>React Router for client-side navigation</li>
              <li>Tailwind CSS for responsive, modern styling</li>
              <li>Axios for API communication</li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-bold text-gray-800 mb-2">Backend (Server)</h3>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>Express.js REST API with JSON responses</li>
              <li>Custom recommendation engine with scoring algorithm</li>
              <li>In-memory storage for favorites and mood history</li>
              <li>CORS enabled for cross-origin requests</li>
              <li>Comprehensive error handling and validation</li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-bold text-gray-800 mb-2">Data</h3>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>Curated dataset of 100 tracks with rich metadata</li>
              <li>Each track tagged with moods, activities, genre, and vibe attributes</li>
              <li>Easily extensible to integrate with Spotify Web API</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Future Improvements */}
      <div className="card mb-12 animate-slide-up" style={{ animationDelay: '0.5s' }}>
        <h2 className="text-3xl font-bold mb-4 text-gray-800">Future Improvements</h2>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-gray-600">
          <li className="flex items-start gap-2">
            <span className="text-orange-600">▸</span>
            <span>Integration with Spotify Web API for real track previews</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-orange-600">▸</span>
            <span>User authentication and persistent storage</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-orange-600">▸</span>
            <span>Export playlists to Spotify/Apple Music</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-orange-600">▸</span>
            <span>Dark mode toggle with theme persistence</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-orange-600">▸</span>
            <span>Advanced filtering by genre, decade, or artist</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-orange-600">▸</span>
            <span>Shareable mix links for social sharing</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-orange-600">▸</span>
            <span>Machine learning to improve recommendations over time</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-orange-600">▸</span>
            <span>Mobile app versions (iOS/Android)</span>
          </li>
        </ul>
      </div>

      {/* CTA */}
      <div className="text-center animate-fade-in">
        <div className="card bg-gradient-to-r from-orange-600 to-yellow-500 text-white border-2 border-orange-700">
          <h2 className="text-3xl font-bold mb-4">Ready to Experience It?</h2>
          <p className="text-lg mb-6 opacity-90">
            Create your first mood mix and discover music that matches your vibe
          </p>
          <Link to="/mix" className="bg-white text-orange-600 font-bold py-3 px-8 rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 inline-block border-2 border-orange-700">
            Get Started →
          </Link>
        </div>
      </div>
    </div>
  );
}

export default About;
