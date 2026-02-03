'use client';

import { useState } from 'react';

const CORRECT_CODE = '03042025';

export default function AccessCard({ onVerify }: { onVerify: (verified: boolean) => void }) {
  const [showCodeInput, setShowCodeInput] = useState(false);
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [cardImage, setCardImage] = useState<string | null>(null);

  const handleVerify = () => {
    if (code === CORRECT_CODE) {
      setSuccess(true);
      setError('');
      setTimeout(() => {
        onVerify(true);
      }, 1200);
    } else {
      setError('Invalid code. Please check your access card.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-rose-100 flex items-center justify-center p-3 sm:p-4 relative overflow-hidden">
      {/* Ambient Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-pink-300/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-300/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="w-full max-w-sm relative z-10 space-y-4 sm:space-y-6">
        {/* Premium Access Card */}
        <div className={`transition-all duration-700 ${success ? 'scale-95 opacity-0' : 'scale-100 opacity-100'}`}>
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-pink-400/40 to-purple-400/40 rounded-3xl blur-2xl"></div>

            <div className="relative bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-pink-200/50 overflow-hidden">
              {/* Gradient Header */}
              <div className="h-24 sm:h-28 bg-gradient-to-br from-pink-400 via-purple-400 to-rose-400 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                  <div className="absolute top-2 left-3 sm:left-4 text-xl sm:text-2xl animate-float">✨</div>
                  <div className="absolute bottom-2 sm:bottom-3 right-4 sm:right-6 text-xl sm:text-2xl animate-float" style={{ animationDelay: '0.5s' }}>💝</div>
                </div>
                <div className="relative text-center px-4">
                  <p className="text-white/90 text-xs sm:text-sm font-semibold uppercase tracking-widest mb-0.5 sm:mb-1">Your Special</p>
                  <p className="text-white text-xl sm:text-2xl font-bold">Access Pass</p>
                </div>
              </div>

              {/* Card Scan Area */}
              <div className="px-4 sm:px-6 pt-4 sm:pt-6">
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-br from-pink-300 to-purple-300 rounded-xl sm:rounded-2xl blur-lg opacity-40 group-hover:opacity-60 transition-opacity"></div>
                  <div className="relative bg-gradient-to-br from-pink-100 to-purple-100 rounded-xl sm:rounded-2xl overflow-hidden h-32 sm:h-40 flex items-center justify-center border-2 sm:border-3 border-dashed border-pink-300/50 hover:border-pink-400 transition-colors">
                    {!cardImage ? (
                      <label className="cursor-pointer w-full h-full flex items-center justify-center">
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              const reader = new FileReader();
                              reader.onload = (event) => {
                                setCardImage(event.target?.result as string);
                                // Auto verify when image is uploaded
                                setTimeout(() => {
                                  setSuccess(true);
                                  setTimeout(() => {
                                    onVerify(true);
                                  }, 1200);
                                }, 500);
                              };
                              reader.readAsDataURL(file);
                            }
                          }}
                        />
                        <div className="text-center space-y-1.5 sm:space-y-2 px-2">
                          <div className="text-4xl sm:text-5xl animate-pulse">💳</div>
                          <p className="text-xs sm:text-sm font-semibold text-purple-700">Attach Access Card</p>
                          <p className="text-[10px] sm:text-xs text-purple-600">Tap to upload card image</p>
                        </div>
                      </label>
                    ) : (
                      <div className="relative w-full h-full">
                        <img src={cardImage} alt="Access Card" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-green-500/20 flex items-center justify-center">
                          <div className="text-4xl">✅</div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Name & Info */}
              <div className="px-4 sm:px-6 py-4 sm:py-5 space-y-3 sm:space-y-4">
                <div className="border-t border-pink-200/50 pt-3 sm:pt-4">
                  <p className="text-[10px] sm:text-xs text-purple-600 uppercase tracking-widest font-bold mb-1.5 sm:mb-2">Name</p>
                  <p className="text-2xl sm:text-3xl font-bold text-transparent bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text">Ekta</p>
                  <p className="text-xs sm:text-sm text-purple-600 mt-0.5 sm:mt-1">A.K.A. Dumbo 🐘</p>
                </div>

                <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-xl sm:rounded-2xl p-3 sm:p-4 border border-pink-200/50">
                  <p className="text-[10px] sm:text-xs text-purple-700 uppercase tracking-wider font-bold mb-2 sm:mb-3">Access Code</p>
                  <div className="bg-white/50 rounded-lg p-2 sm:p-3 font-mono text-lg sm:text-xl font-bold text-transparent bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text tracking-[0.15em] sm:tracking-[0.2em] text-center">
                    •••• ••••
                  </div>
                </div>

                {!cardImage && (
                  <div className="text-center">
                    <p className="text-xs text-purple-600 mb-2">No card attached. Please attach your access card or use code below.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Code Input Section */}
        {showCodeInput && (
          <div className={`transition-all duration-300 ${showCodeInput ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-pink-300 to-purple-300 rounded-3xl blur-xl opacity-30"></div>

              <div className="relative bg-white/95 backdrop-blur-xl rounded-2xl sm:rounded-3xl shadow-xl border border-pink-200/50 p-4 sm:p-6 space-y-3 sm:space-y-4">
                <h3 className="text-lg sm:text-xl font-bold text-transparent bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-center">
                  Enter Your Code
                </h3>

                <input
                  type="text"
                  value={code}
                  onChange={(e) => {
                    setCode(e.target.value.replace(/\D/g, '').slice(0, 8));
                    setError('');
                  }}
                  onKeyPress={(e) => e.key === 'Enter' && handleVerify()}
                  placeholder="Enter 8-digit code"
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-center text-xl sm:text-2xl font-mono font-bold rounded-lg sm:rounded-xl border-2 border-pink-300 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-300/50 transition-all tracking-[0.1em] sm:tracking-widest"
                  maxLength={8}
                  autoFocus
                />

                {error && (
                  <div className="bg-red-50 border border-red-200 rounded-xl p-3 text-sm text-red-700 font-semibold text-center">
                    {error}
                  </div>
                )}

                <button
                  onClick={handleVerify}
                  disabled={code.length === 0}
                  className="w-full py-2.5 rounded-lg bg-gradient-to-r from-pink-400 to-purple-400 text-white font-semibold shadow-md hover:shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                >
                  Unlock Birthday ✨
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Don't Have Access Card Option */}
        {!showCodeInput && !cardImage && (
          <div className="text-center">
            <button
              onClick={() => setShowCodeInput(true)}
              className="text-sm text-purple-600 hover:text-purple-700 font-medium underline hover:no-underline transition-all"
            >
              Don't have access card? Use code instead
            </button>
          </div>
        )}

        {/* Success Animation */}
        {success && (
          <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-50">
            <div className="animate-bounce text-7xl">🎉</div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
