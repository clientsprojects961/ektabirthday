'use client';

import { useState, useEffect } from 'react';

export default function CountdownTimer({ onSkip }: { onSkip?: () => void }) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      // Jan 4, 2025 at 12:00 AM (midnight)
      const birthdayTime = new Date('2025-01-04T00:00:00').getTime();
      const now = new Date().getTime();
      const difference = birthdayTime - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, []);

  const TimeUnit = ({ value, label }: { value: number; label: string }) => (
    <div className="flex flex-col items-center">
      <div className="bg-gradient-to-br from-pink-400 to-purple-400 rounded-xl sm:rounded-2xl p-3 sm:p-4 w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center shadow-lg">
        <span className="text-2xl sm:text-3xl font-bold text-white">{String(value).padStart(2, '0')}</span>
      </div>
      <p className="text-xs sm:text-sm font-semibold text-purple-700 mt-1.5 sm:mt-2">{label}</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-rose-100 flex items-center justify-center p-4 pt-20 relative overflow-hidden">
      {/* Ambient Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-pink-300/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-purple-300/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="relative z-10 text-center max-w-md w-full space-y-6 sm:space-y-8 px-4">
        {/* Main Icon */}
        <div className="inline-block">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-pink-400/40 to-purple-400/40 rounded-full blur-2xl"></div>
            <div className="relative text-5xl sm:text-7xl animate-bounce">⏰</div>
          </div>
        </div>

        <div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-pink-600 via-purple-600 to-rose-600 bg-clip-text text-transparent mb-2 sm:mb-3 px-2">
            Birthday Countdown
          </h1>
          
          <p className="text-base sm:text-lg text-purple-700 px-2">
            Ekta, your birthday is arriving in just a few hours!
          </p>
        </div>

        {/* Countdown Grid */}
        <div className="grid grid-cols-4 gap-2 sm:gap-3 px-2">
          <TimeUnit value={timeLeft.days} label="Days" />
          <TimeUnit value={timeLeft.hours} label="Hours" />
          <TimeUnit value={timeLeft.minutes} label="Mins" />
          <TimeUnit value={timeLeft.seconds} label="Secs" />
        </div>

        {/* Message Card */}
        <div className="relative px-2">
          <div className="absolute inset-0 bg-gradient-to-br from-pink-300/30 to-purple-300/30 rounded-xl sm:rounded-2xl blur-xl"></div>
          <div className="relative bg-white/90 backdrop-blur-xl rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-xl border border-pink-200/50">
            <p className="text-xl sm:text-2xl font-bold text-purple-700 mb-2">
              Happy Birthday 🎉
            </p>
            <p className="text-sm sm:text-base text-purple-600 font-medium">
              Your birthday arrives at midnight! Get ready for a magical surprise! 🐘✨
            </p>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="flex justify-center gap-4 sm:gap-6 text-3xl sm:text-4xl px-2">
          <span className="animate-bounce">🎁</span>
          <span className="animate-bounce" style={{ animationDelay: '0.2s' }}>✨</span>
          <span className="animate-bounce" style={{ animationDelay: '0.4s' }}>🎉</span>
        </div>

        {/* Skip Countdown Option */}
        {onSkip && (
          <div className="text-center pt-4">
            <button
              onClick={onSkip}
              className="text-xs sm:text-sm text-purple-500 hover:text-purple-600 font-medium underline hover:no-underline transition-all"
            >
              Skip countdown
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
