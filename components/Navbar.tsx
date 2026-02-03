'use client';

import { useState } from 'react';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-white/80 border-b border-pink-200/30 shadow-sm">
      <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-between">
        <h1 className="text-lg sm:text-xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
          Ekta's Special Day ✨
        </h1>
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="p-2 hover:bg-pink-100 rounded-lg transition-colors"
          aria-label="Menu"
        >
          <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="max-w-md mx-auto px-4 pb-4 space-y-2 animate-in fade-in duration-200">
          <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-pink-200/50">
            <p className="text-sm text-purple-700 font-medium">
              Made with 💕 for Ekta
            </p>
            <p className="text-xs text-purple-600 mt-1">
              Your special birthday surprise
            </p>
          </div>
        </div>
      )}
    </nav>
  );
}

