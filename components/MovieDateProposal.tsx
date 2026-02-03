'use client';

import React from "react"

import { useState } from 'react';

export default function MovieDateProposal() {
  const [phase, setPhase] = useState<'question' | 'accepted' | 'discord'>('question');
  const [attemptedNo, setAttemptedNo] = useState(false);
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });

  const handleNoHover = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (attemptedNo) {
      const newX = Math.random() * 100 - 50;
      const newY = Math.random() * 100 - 50;
      setNoButtonPosition({ x: newX, y: newY });
    }
  };

  const handleNoClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setAttemptedNo(true);
    // Move button far away
    const newX = (Math.random() - 0.5) * 300;
    const newY = (Math.random() - 0.5) * 300;
    setNoButtonPosition({ x: newX, y: newY });
  };

  const handleNoMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (attemptedNo) {
      // Move button away from cursor
      const rect = e.currentTarget.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const deltaX = e.clientX - centerX;
      const deltaY = e.clientY - centerY;
      const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
      
      if (distance < 100) {
        const newX = (Math.random() - 0.5) * 400;
        const newY = (Math.random() - 0.5) * 400;
        setNoButtonPosition({ x: newX, y: newY });
      }
    }
  };

  const handleYes = () => {
    setPhase('accepted');
    setTimeout(() => {
      setPhase('discord');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-rose-100 py-6 sm:py-12">
      <div className="max-w-md mx-auto px-3 sm:px-4">
      {phase === 'question' && (
        <>
          <div className="text-center mb-6 sm:mb-8">
            <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-red-500 bg-clip-text text-transparent mb-1.5 sm:mb-2">
              A Special Proposal
            </h1>
            <p className="text-sm sm:text-base text-purple-600">One last thing for your birthday... 🎬✨</p>
          </div>

          <div className="bg-white/95 backdrop-blur-xl rounded-2xl sm:rounded-3xl shadow-2xl p-6 sm:p-8 text-center mb-4 sm:mb-6 border border-pink-200/50">
            <div className="text-5xl sm:text-6xl animate-bounce mb-4 sm:mb-6">🍿</div>
            
            <h2 className="text-2xl sm:text-3xl font-bold text-purple-700 mb-4 sm:mb-6">
              Wanna have a movie date with me, cutie? 🎬💕
            </h2>

            <p className="text-sm sm:text-base text-purple-600 mb-6 sm:mb-8 leading-relaxed">
              After all these surprises, let's spend some quality time together watching a movie on Discord. You, me, and our favorite film. What do you say? 💜
            </p>

            {/* Buttons */}
            <div className="relative h-32 sm:h-24 flex items-center justify-center gap-4 mb-6">
              <button
                onClick={handleYes}
                className="flex-1 py-3 sm:py-4 px-4 sm:px-6 rounded-lg sm:rounded-xl bg-gradient-to-r from-pink-400 to-purple-400 text-white font-bold text-base sm:text-lg shadow-lg hover:shadow-xl transition-all hover:scale-110 active:scale-95 z-10 relative"
              >
                Yes! 💕
              </button>

              <button
                onClick={handleNoClick}
                onMouseEnter={handleNoHover}
                onMouseMove={handleNoMouseMove}
                style={{
                  transform: `translate(${noButtonPosition.x}px, ${noButtonPosition.y}px)`,
                  transition: attemptedNo ? 'transform 0.2s ease-out' : 'transform 0.3s ease-out',
                  position: 'absolute' as const,
                }}
                className="py-2 px-4 rounded-lg bg-gray-300 text-gray-700 font-semibold text-sm cursor-pointer z-20"
              >
                No
              </button>
            </div>

            {attemptedNo && (
              <p className="text-pink-600 font-semibold animate-pulse text-sm sm:text-base">
                You can't escape this! 😄 Say YES! 💕
              </p>
            )}
          </div>
        </>
      )}

      {phase === 'accepted' && (
        <>
          <div className="text-center mb-6 sm:mb-8">
            <div className="inline-block animate-bounce mb-3 sm:mb-4">
              <span className="text-6xl sm:text-8xl">🎉</span>
            </div>
          </div>

          <div className="bg-white/95 backdrop-blur-xl rounded-2xl sm:rounded-3xl shadow-2xl p-6 sm:p-8 text-center mb-4 sm:mb-6 animate-scale-in border border-pink-200/50">
            <h2 className="text-3xl sm:text-4xl font-bold mb-3 sm:mb-4">
              <span className="bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
                YESSS! 🎉
              </span>
            </h2>

            <p className="text-base sm:text-lg text-purple-700 font-semibold mb-3 sm:mb-4">
              Let's have a movie night! 🍿🎬
            </p>

            <p className="text-sm sm:text-base text-purple-600 mb-4 sm:mb-6">
              Getting ready to take you to Discord...
            </p>

            <div className="space-y-2">
              <div className="h-2 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full overflow-hidden">
                <div className="h-full bg-white animate-pulse" style={{ width: '100%' }}></div>
              </div>
            </div>
          </div>
        </>
      )}

      {phase === 'discord' && (
        <>
          <div className="text-center mb-6 sm:mb-8">
            <div className="text-6xl sm:text-8xl mb-3 sm:mb-4">🎬</div>
          </div>

          <div className="bg-white/95 backdrop-blur-xl rounded-2xl sm:rounded-3xl shadow-2xl p-6 sm:p-8 text-center mb-4 sm:mb-6 border border-pink-200/50">
            <h2 className="text-2xl sm:text-3xl font-bold text-purple-700 mb-3 sm:mb-4">
              Let's Watch a Movie! 🎬
            </h2>

            <p className="text-sm sm:text-base text-purple-600 mb-6 sm:mb-8">
              Our movie date awaits on Discord. Let's create more beautiful memories together! 💕
            </p>

            <a
              href="https://discord.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block w-full py-3 sm:py-4 px-4 sm:px-6 rounded-lg sm:rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold text-base sm:text-lg shadow-lg hover:shadow-xl transition-all hover:scale-105 active:scale-95 mb-4"
            >
              Open Discord 💜
            </a>

            <div className="bg-pink-50 rounded-xl p-4 border-2 border-pink-200">
              <p className="text-pink-700 font-semibold mb-2 text-sm sm:text-base">
                Happy Birthday, Ekta! 🎂
              </p>
              <p className="text-xs sm:text-sm text-gray-700">
                Thank you for being the most amazing person in my life. Every moment with you is special. I love you so much! 💕✨
              </p>
            </div>

            {/* Footer with Hearts */}
            <div className="mt-6 sm:mt-8 flex justify-center gap-2 text-2xl sm:text-3xl">
              <span className="animate-bounce">💕</span>
              <span className="animate-bounce" style={{ animationDelay: '0.1s' }}>✨</span>
              <span className="animate-bounce" style={{ animationDelay: '0.2s' }}>💕</span>
            </div>
          </div>
        </>
      )}

      <style>{`
        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-scale-in {
          animation: scale-in 0.5s ease-out;
        }
      `}</style>
      </div>
    </div>
  );
}
