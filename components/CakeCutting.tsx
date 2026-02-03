'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function CakeCutting({ onNext }: { onNext: () => void }) {
  const [isCutting, setIsCutting] = useState(false);
  const [showCut, setShowCut] = useState(false);

  const handleCut = () => {
    setIsCutting(true);
    setShowCut(true);
    setTimeout(() => {
      setIsCutting(false);
    }, 2000);
  };

  return (
    <div className="max-w-md mx-auto px-3 sm:px-4 py-6 sm:py-12">
      <div className="text-center mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-red-500 bg-clip-text text-transparent mb-1.5 sm:mb-2">
          Cake Cutting Ceremony
        </h1>
        <p className="text-sm sm:text-base text-gray-600">It's time to make a wish! 🎂✨</p>
      </div>

      {/* Cake Container */}
      <div className="bg-white rounded-2xl sm:rounded-3xl shadow-2xl p-4 sm:p-8 mb-4 sm:mb-6">
        <div className="text-center">
          {/* Cake ASCII Art with Animation */}
          <div className="mb-4 sm:mb-6 text-4xl sm:text-5xl">
            🎂
          </div>

          {/* Photo Display */}
          <div className="relative mb-6 sm:mb-8 h-48 sm:h-64 bg-gradient-to-b from-pink-100 to-purple-100 rounded-xl sm:rounded-2xl overflow-hidden border-2 sm:border-4 border-pink-300">
            {!showCut ? (
              <Image
                src="/cct.jpeg"
                alt="Cake Cutting"
                fill
                className="object-cover"
              />
            ) : (
              <div className="w-full h-full flex">
                {/* Left Half - Original */}
                <div className="w-1/2 overflow-hidden relative">
                  <Image
                    src="/cct.jpeg"
                    alt="Left side"
                    fill
                    className="object-cover"
                  />
                </div>
                {/* Right Half - Original */}
                <div className="w-1/2 overflow-hidden relative">
                  <Image
                    src="/cct.jpeg"
                    alt="Right side"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            )}

            {/* Cut Line Animation */}
            {isCutting && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-1 h-full bg-yellow-300 shadow-lg animate-pulse"></div>
              </div>
            )}
          </div>

          {/* Instructions */}
          <p className="text-sm sm:text-base text-gray-600 font-semibold mb-4 sm:mb-6">
            {!showCut ? 'Click the button below to cut the cake!' : 'Cake cut! Make a wish! 🌟'}
          </p>

          {/* Action Button */}
          {!showCut ? (
            <button
              onClick={handleCut}
              disabled={isCutting}
              className="w-full py-2.5 rounded-lg bg-gradient-to-r from-pink-400 to-purple-400 text-white font-semibold text-sm shadow-md hover:shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50"
            >
              {isCutting ? 'Cutting... 🔪' : 'Cut the Cake! 🔪'}
            </button>
          ) : (
            <div className="space-y-2 sm:space-y-3">
              <div className="bg-yellow-100 border-2 border-yellow-400 rounded-lg sm:rounded-xl p-3 sm:p-4 text-center">
                <p className="text-base sm:text-lg font-bold text-yellow-700">🎉 Yay! Birthday Cake Cut! 🎉</p>
                <p className="text-xs sm:text-sm text-yellow-600 mt-1">Hope you made a magical wish!</p>
              </div>
              <button
                onClick={onNext}
                className="w-full py-2.5 rounded-lg bg-gradient-to-r from-pink-400 to-purple-400 text-white font-semibold shadow-md hover:shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98] text-sm"
              >
                Continue to Letter 💌
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Celebratory Elements */}
      {showCut && (
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          {[...Array(10)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-bounce text-2xl"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 0.5}s`,
              }}
            >
              {['🎉', '🎊', '✨'][Math.floor(Math.random() * 3)]}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
