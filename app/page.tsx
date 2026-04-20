'use client';

import { useState } from 'react';
import LandingPage from '@/components/LandingPage';
import InputForm from '@/components/InputForm';
import LoadingScreen from '@/components/LoadingScreen';
import FortuneReport from '@/components/FortuneReport';
import ShareCard from '@/components/ShareCard';

type AppState = 'landing' | 'input' | 'loading' | 'report' | 'card';

interface UserData {
  name: string;
  gender: string;
  birthDate: string;
  birthTime: string;
}

interface FortuneData {
  essence: string;
  summary: string;
  yearly: Record<string, string>;
  monthly: Record<string, string>;
  weekly: Record<string, string>;
}

export default function Home() {
  const [appState, setAppState] = useState<AppState>('landing');
  const [userData, setUserData] = useState<UserData | null>(null);
  const [fortune, setFortune] = useState<FortuneData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleStart = () => {
    setAppState('input');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (data: UserData) => {
    setUserData(data);
    setAppState('loading');
    setError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    try {
      const res = await fetch('/api/fortune', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const json = await res.json();

      if (!res.ok || json.error) {
        throw new Error(json.error || '오류가 발생했습니다.');
      }

      setFortune(json.fortune);
      setAppState('report');
    } catch (err) {
      setError(err instanceof Error ? err.message : '오류가 발생했습니다.');
      setAppState('input');
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRestart = () => {
    setFortune(null);
    setUserData(null);
    setError(null);
    setAppState('landing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main className="min-h-screen bg-stone-950 text-cream overflow-x-hidden">
      {appState === 'landing' && <LandingPage onStart={handleStart} />}

      {appState === 'input' && (
        <>
          <InputForm onSubmit={handleSubmit} isLoading={false} />
          {error && (
            <div className="fixed bottom-6 left-1/2 -translate-x-1/2 px-6 py-3 border border-red-800 text-red-400 text-xs tracking-wider">
              {error}
            </div>
          )}
        </>
      )}

      {appState === 'loading' && <LoadingScreen />}

      {appState === 'report' && fortune && userData && (
        <FortuneReport
          fortune={fortune}
          name={userData.name}
          birthDate={userData.birthDate}
          onRestart={handleRestart}
          onShowCard={() => setAppState('card')}
        />
      )}

      {appState === 'card' && fortune && userData && (
        <ShareCard
          essence={fortune.essence}
          summary={fortune.summary}
          name={userData.name}
          onBack={() => setAppState('report')}
        />
      )}
    </main>
  );
}
