'use client';

import { useState, useEffect } from 'react';
import AccessCard from '@/components/AccessCard';
import CountdownTimer from '@/components/CountdownTimer';
import CakeCutting from '@/components/CakeCutting';
import JapaneseLetter from '@/components/JapaneseLetter';
import ItAllStarted from '@/components/ItAllStarted';
import PhotoGallery from '@/components/PhotoGallery';
import MovieDateProposal from '@/components/MovieDateProposal';
import Navbar from '@/components/Navbar';

export default function Home() {
  const [verified, setVerified] = useState(false);
  const [birthdayStarted, setBirthdayStarted] = useState(false);
  const [currentStep, setCurrentStep] = useState<'cake' | 'letter' | 'started' | 'gallery' | 'movie'>('cake');

  useEffect(() => {
    const birthdayTime = new Date('2025-01-04T00:00:00').getTime();
    const now = new Date().getTime();
    
    if (now >= birthdayTime) {
      setBirthdayStarted(true);
    }

    const timer = setInterval(() => {
      const currentTime = new Date().getTime();
      if (currentTime >= birthdayTime && !birthdayStarted) {
        setBirthdayStarted(true);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [birthdayStarted]);

  if (!verified) {
    return <AccessCard onVerify={setVerified} />;
  }

  if (!birthdayStarted) {
    return (
      <>
        <Navbar />
        <CountdownTimer onSkip={() => setBirthdayStarted(true)} />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-rose-100">
      <Navbar />
      {/* Main Content */}
      <main className="pt-16 pb-10 px-4">
        <div className="max-w-md mx-auto">
          {currentStep === 'cake' && <CakeCutting onNext={() => setCurrentStep('letter')} />}
          {currentStep === 'letter' && <JapaneseLetter onNext={() => setCurrentStep('started')} />}
          {currentStep === 'started' && <ItAllStarted onNext={() => setCurrentStep('gallery')} />}
          {currentStep === 'gallery' && <PhotoGallery onNext={() => setCurrentStep('movie')} />}
          {currentStep === 'movie' && <MovieDateProposal />}
        </div>
      </main>
    </div>
  );
}
