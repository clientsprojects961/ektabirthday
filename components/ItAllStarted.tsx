'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

export default function ItAllStarted({ onNext }: { onNext: () => void }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setIsVisible(true), 100);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-rose-100 py-6 sm:py-8">
      <div className="max-w-md mx-auto px-3 sm:px-4 space-y-4 sm:space-y-6">
        {/* Header */}
        <div className="text-center space-y-2 sm:space-y-3">
          <div className="inline-block text-4xl sm:text-5xl animate-bounce">💕</div>
          <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-pink-600 via-purple-600 to-rose-600 bg-clip-text text-transparent">
            It All Started Here
          </h1>
          <p className="text-sm sm:text-base text-purple-700 px-2">Baby, this is where our beautiful journey began ✨</p>
        </div>

        {/* Image Container */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-br from-pink-300/30 to-purple-300/30 rounded-2xl sm:rounded-3xl blur-2xl"></div>
          
          <div className={`relative bg-white/95 backdrop-blur-xl rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden border border-pink-200/50 transition-all duration-700 ${
            isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}>
            <div className="relative w-full aspect-[4/3] bg-gradient-to-br from-pink-100 to-purple-100 overflow-hidden">
              <Image
                src="/st.jpeg"
                alt="It All Started Here"
                fill
                className="object-cover"
                priority
              />
            </div>

            {/* Message Overlay */}
            <div className="p-4 sm:p-6 space-y-3 sm:space-y-4">
              <div className="text-center space-y-1.5 sm:space-y-2">
                <p className="text-lg sm:text-xl font-bold text-transparent bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text">
                  Every beautiful story has a beginning
                </p>
                <p className="text-purple-600 text-xs sm:text-sm leading-relaxed">
                  And ours started right here, in this moment. This is where I knew you were special, where I knew you were going to change my world in the most beautiful way.
                </p>
                <p className="text-purple-700 font-semibold mt-3 sm:mt-4 text-sm sm:text-base">
                  From this moment, everything changed 💕
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Continue Button */}
        <button
          onClick={onNext}
          className="w-full py-2.5 rounded-lg bg-gradient-to-r from-pink-400 to-purple-400 text-white font-semibold shadow-md hover:shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98] text-sm"
        >
          Continue to Gallery 📸
        </button>
      </div>
    </div>
  );
}

