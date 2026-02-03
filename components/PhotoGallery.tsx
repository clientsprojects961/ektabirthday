'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

const PHOTOS = [
  { src: '/e1.jpeg', caption: 'Beautiful Memory 1' },
  { src: '/e2.jpeg', caption: 'Beautiful Memory 2' },
  { src: '/e3.jpeg', caption: 'Beautiful Memory 3' },
  { src: '/e4.jpeg', caption: 'Beautiful Memory 4' },
  { src: '/e5.jpeg', caption: 'Beautiful Memory 5' },
  { src: '/e6.jpeg', caption: 'Beautiful Memory 6' },
  { src: '/e7.jpeg', caption: 'Beautiful Memory 7' },
  { src: '/e8.jpeg', caption: 'Beautiful Memory 8' },
  { src: '/e9.jpeg', caption: 'Beautiful Memory 9' },
  { src: '/e10.jpeg', caption: 'Beautiful Memory 10' },
  { src: '/e11.jpeg', caption: 'Beautiful Memory 11' },
  { src: '/e12.jpeg', caption: 'Beautiful Memory 12' },
  { src: '/e13.jpeg', caption: 'Beautiful Memory 13' },
];

export default function PhotoGallery({ onNext }: { onNext?: () => void }) {
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const nextPhoto = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentPhotoIndex((prev) => (prev + 1) % PHOTOS.length);
      setIsAnimating(false);
    }, 300);
  };

  const prevPhoto = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentPhotoIndex((prev) => (prev - 1 + PHOTOS.length) % PHOTOS.length);
      setIsAnimating(false);
    }, 300);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-rose-100 py-6 sm:py-8 flex items-center">
      <div className="max-w-md mx-auto px-3 sm:px-4 w-full space-y-4 sm:space-y-6">
        {/* Header */}
        <div className="text-center space-y-1.5 sm:space-y-2">
          <div className="inline-block text-3xl sm:text-4xl animate-bounce">📸</div>
          <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-pink-600 via-purple-600 to-rose-600 bg-clip-text text-transparent">
            Photo Gallery
          </h1>
          <p className="text-purple-700 text-xs sm:text-sm">Beautiful memories 💕</p>
        </div>

        {/* Card Style Photo Display */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-br from-pink-300/30 to-purple-300/30 rounded-2xl sm:rounded-3xl blur-2xl"></div>

          <div className={`relative bg-white/95 backdrop-blur-xl rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden border border-pink-200/50 transition-all duration-300 ${
            isAnimating ? 'opacity-70 scale-95' : 'opacity-100 scale-100'
          }`}>
            {/* Photo Card */}
            <div className="relative w-full aspect-[4/3] bg-gradient-to-br from-pink-100 to-purple-100 overflow-hidden">
              <Image
                src={PHOTOS[currentPhotoIndex].src || "/placeholder.svg"}
                alt={PHOTOS[currentPhotoIndex].caption}
                fill
                className="object-cover transition-opacity duration-300"
                priority
              />
            </div>

            {/* Photo Info */}
            <div className="p-3 sm:p-4 space-y-2 sm:space-y-3">
              <div className="text-center">
                <p className="text-xs sm:text-sm text-purple-600 font-medium">
                  {currentPhotoIndex + 1} / {PHOTOS.length}
                </p>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-0.5 bg-pink-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-pink-400 to-purple-400 transition-all duration-300"
                  style={{ width: `${((currentPhotoIndex + 1) / PHOTOS.length) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>

          {/* Right Side Click Area for Next */}
          <button
            onClick={nextPhoto}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 sm:translate-x-4 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/90 backdrop-blur-sm border border-pink-200 shadow-lg hover:bg-white hover:scale-110 active:scale-95 transition-all flex items-center justify-center z-10"
            aria-label="Next photo"
          >
            <svg className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Left Side Click Area for Previous */}
          <button
            onClick={prevPhoto}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 sm:-translate-x-4 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/90 backdrop-blur-sm border border-pink-200 shadow-lg hover:bg-white hover:scale-110 active:scale-95 transition-all flex items-center justify-center z-10"
            aria-label="Previous photo"
          >
            <svg className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        </div>

        {/* Dots Navigation */}
        <div className="flex justify-center gap-1.5 flex-wrap mb-4">
          {PHOTOS.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                setIsAnimating(true);
                setTimeout(() => {
                  setCurrentPhotoIndex(idx);
                  setIsAnimating(false);
                }, 300);
              }}
              className={`h-1.5 rounded-full transition-all ${
                idx === currentPhotoIndex
                  ? 'bg-gradient-to-r from-pink-400 to-purple-400 w-6'
                  : 'bg-pink-200 hover:bg-pink-300 w-1.5'
              }`}
            />
          ))}
        </div>

        {/* Continue Button */}
        {onNext && (
          <button
            onClick={onNext}
            className="w-full py-2.5 rounded-lg bg-gradient-to-r from-pink-400 to-purple-400 text-white font-semibold shadow-md hover:shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98] text-sm"
          >
            Continue to Movie Date 🎬
          </button>
        )}
      </div>
    </div>
  );
}
