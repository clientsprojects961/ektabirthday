'use client';

import { useState, useEffect } from 'react';

export default function BirthdayMessage({ onNext }: { onNext: () => void }) {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
  }, []);

  return (
    <div className="max-w-md mx-auto px-4 py-12">
      {/* Celebration Animation */}
      <div className="relative mb-8 h-32 flex items-center justify-center overflow-hidden">
        <div className={`absolute transition-all duration-1000 ${animate ? 'opacity-100 scale-100' : 'opacity-0 scale-0'}`}>
          <span className="text-8xl animate-bounce">🎉</span>
        </div>
        <div className={`absolute transition-all duration-1000 delay-200 ${animate ? 'opacity-100 scale-100' : 'opacity-0 scale-0'}`} style={{ left: '20px', animationDelay: '0.3s' }}>
          <span className="text-6xl animate-bounce">🎊</span>
        </div>
        <div className={`absolute transition-all duration-1000 delay-300 ${animate ? 'opacity-100 scale-100' : 'opacity-0 scale-0'}`} style={{ right: '20px', animationDelay: '0.5s' }}>
          <span className="text-6xl animate-bounce">✨</span>
        </div>
      </div>

      {/* Main Message */}
      <div className={`bg-white rounded-3xl shadow-2xl p-8 text-center transition-all duration-1000 ${
        animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}>
        <h1 className="text-3xl font-bold mb-3">
          <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-red-500 bg-clip-text text-transparent">
            Hey Babe
          </span>
        </h1>
        
        <h2 className="text-5xl font-black mb-6 animate-pulse">
          <span className="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
            It's Your Birthday!
          </span>
        </h2>

        <div className="space-y-4 mb-8">
          <p className="text-lg text-purple-700 font-semibold">
            🐘 Happy Birthday, Dumbo! 🐘
          </p>
          <p className="text-gray-600 leading-relaxed">
            Today is the day we celebrate YOU. Your smile, your laugh, your beautiful soul. You make every day magical just by being you.
          </p>
          <p className="text-gray-600 leading-relaxed">
            I created this special website because you deserve a birthday that's as special as you are. 💕
          </p>
        </div>

        {/* Decorative Line */}
        <div className="w-20 h-1 bg-gradient-to-r from-pink-400 to-purple-400 mx-auto mb-8 rounded-full"></div>

        {/* Features Preview */}
        <div className="grid grid-cols-2 gap-3 mb-8">
          <div className="bg-pink-50 rounded-xl p-3 border border-pink-200">
            <span className="text-2xl block mb-1">💌</span>
            <p className="text-xs font-semibold text-purple-700">Love Letter</p>
          </div>
          <div className="bg-blue-50 rounded-xl p-3 border border-blue-200">
            <span className="text-2xl block mb-1">🎂</span>
            <p className="text-xs font-semibold text-purple-700">Cake Cutting</p>
          </div>
          <div className="bg-purple-50 rounded-xl p-3 border border-purple-200">
            <span className="text-2xl block mb-1">📸</span>
            <p className="text-xs font-semibold text-purple-700">Photo Gallery</p>
          </div>
          <div className="bg-red-50 rounded-xl p-3 border border-red-200">
            <span className="text-2xl block mb-1">🎬</span>
            <p className="text-xs font-semibold text-purple-700">Movie Date</p>
          </div>
        </div>

        <button
          onClick={onNext}
          className="w-full py-4 rounded-xl bg-gradient-to-r from-pink-400 to-purple-400 text-white font-bold text-lg shadow-lg hover:shadow-xl transition-all hover:scale-105 active:scale-95"
        >
          Continue to Letter 💌
        </button>
      </div>

      {/* Floating sparkles */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="absolute text-2xl animate-bounce"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 0.5}s`,
              opacity: 0.3,
            }}
          >
            ✨
          </div>
        ))}
      </div>
    </div>
  );
}
