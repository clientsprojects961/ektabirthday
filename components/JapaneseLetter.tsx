'use client';

import { useState } from 'react';
import Image from 'next/image';

const LETTER_TRANSLATION = `Happy Birthday, my Dumbo ❤️

I don’t know if I’m perfect with words, but I know how I feel — and today I want you to hear that clearly.

I know sometimes your mind asks questions…
What if he’s not genuine? What if he doesn’t feel as much? What if this is just online?
I want you to know one thing — none of this is a game for me.

I may not always know what the future holds, and I won’t make promises I can’t control.
But what I do know for sure is this:
As long as you and I are together, I am completely, honestly, 100% into you.

I don’t talk to you out of habit.
I don’t stay because it’s convenient.
I stay because you matter to me — your thoughts, your fears, your happiness, all of it.

You don’t need to compete with anyone.
You don’t need to doubt your worth.
You are already enough — exactly as you are.

Thank you for trusting me, for being soft in a world that isn’t always kind, and for choosing me every day even when your heart feels unsure.

No matter the distance, no matter the doubts — today I just want you to feel loved, safe, and special… because you truly are.

Happy Birthday, Dumbo.
I’m really glad you exist 💙`;

export default function JapaneseLetter({ onNext }: { onNext: () => void }) {
  const [showTranslation, setShowTranslation] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-rose-100 py-6 sm:py-8">
      <div className="max-w-md mx-auto px-3 sm:px-4 space-y-4 sm:space-y-6">
        {/* Header */}
        <div className="text-center space-y-2 sm:space-y-3">
          <div className="inline-block text-4xl sm:text-5xl animate-bounce">💌</div>
          <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-pink-600 via-purple-600 to-rose-600 bg-clip-text text-transparent">
            Your Love Letter
          </h1>
          <p className="text-sm sm:text-base text-purple-700 px-2">Written in Japanese with all my love for you 💕</p>
        </div>

        {/* Letter Container */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-br from-pink-300/30 to-purple-300/30 rounded-2xl sm:rounded-3xl blur-2xl"></div>
          
          <div className="relative bg-white/95 backdrop-blur-xl rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden border border-pink-200/50 p-4 sm:p-6">
            {/* Letter Image */}
            <div className="relative w-full bg-gradient-to-b from-yellow-50/50 to-amber-50/50 rounded-xl sm:rounded-2xl overflow-hidden">
              <Image
                src="/letter.jpeg"
                alt="Love Letter"
                width={400}
                height={600}
                className="w-full h-auto rounded-xl sm:rounded-2xl"
                priority
              />
            </div>

            {/* Translation Toggle Button */}
            <button
              onClick={() => setShowTranslation(!showTranslation)}
              className={`w-full mt-4 sm:mt-6 px-4 py-2.5 rounded-lg font-semibold text-sm transition-all shadow-md hover:shadow-lg ${
                showTranslation
                  ? 'bg-gradient-to-r from-pink-400 to-purple-400 text-white'
                  : 'bg-white border border-pink-300 text-pink-600 hover:bg-pink-50'
              }`}
            >
              {showTranslation ? 'Hide' : 'Show'} Translation 📖
            </button>
          </div>
        </div>

        {/* Translation Section */}
        {showTranslation && (
          <div className="relative animate-in fade-in duration-500">
            <div className="absolute inset-0 bg-gradient-to-br from-pink-300/20 to-purple-300/20 rounded-2xl sm:rounded-3xl blur-xl"></div>
            
            <div className="relative bg-white/95 backdrop-blur-xl rounded-2xl sm:rounded-3xl shadow-xl border border-pink-200/50 p-4 sm:p-6 space-y-3 sm:space-y-4">
              <h3 className="font-bold text-xl sm:text-2xl bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                English Translation ✨
              </h3>
              <div className="space-y-3 sm:space-y-4 text-purple-700 leading-relaxed text-xs sm:text-sm">
                {LETTER_TRANSLATION.split('\n\n').map((paragraph, idx) => (
                  <p key={idx} className="text-justify font-medium">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Message Card */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-br from-rose-300/20 to-pink-300/20 rounded-xl sm:rounded-2xl blur-lg"></div>
          <div className="relative bg-white/90 backdrop-blur-xl rounded-xl sm:rounded-2xl p-4 sm:p-5 shadow-lg border border-pink-200/50 text-center space-y-1.5 sm:space-y-2">
            <p className="text-base sm:text-lg font-bold text-purple-700">
              Every word in this letter is true 💕
            </p>
            <p className="text-xs sm:text-sm text-purple-600">
              This is my way of telling you how much you mean to me, Dumbo.
            </p>
          </div>
        </div>

        {/* Continue Button */}
        <button
          onClick={onNext}
          className="w-full py-2.5 rounded-lg bg-gradient-to-r from-pink-400 to-purple-400 text-white font-semibold shadow-md hover:shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98] text-sm"
        >
          Continue to It All Started 💕
        </button>

      </div>
      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.5s ease-out;
        }
      `}</style>
    </div>
  );
}
