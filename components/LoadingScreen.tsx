'use client';

import { useEffect, useState } from 'react';

const MESSAGES = [
  '오행의 기운을 읽는 중...',
  '태어난 순간의 결을 판독하는 중...',
  '연간 흐름을 기록하는 중...',
  '월간 흐름을 기록하는 중...',
  '주간 흐름을 기록하는 중...',
  '운명 기록을 완성하는 중...',
];

export default function LoadingScreen() {
  const [messageIndex, setMessageIndex] = useState(0);
  const [dots, setDots] = useState('');

  useEffect(() => {
    const msgInterval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % MESSAGES.length);
    }, 2000);

    const dotInterval = setInterval(() => {
      setDots((prev) => (prev.length >= 3 ? '' : prev + '·'));
    }, 500);

    return () => {
      clearInterval(msgInterval);
      clearInterval(dotInterval);
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6">
      {/* Seal symbol */}
      <div className="relative mb-12">
        <div className="w-24 h-24 border border-gold-600 rotate-45 flex items-center justify-center"
          style={{ boxShadow: '0 0 40px #C9A84C22' }}>
          <div className="w-16 h-16 border border-gold-700 rotate-0 flex items-center justify-center">
            <span className="text-gold-500 text-2xl font-serif -rotate-45">溯</span>
          </div>
        </div>
        <div className="scanline" style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }} />
      </div>

      {/* Loading text */}
      <div className="text-center">
        <p className="text-gold-500 font-serif text-sm tracking-[0.2em] animate-pulse-gold">
          {MESSAGES[messageIndex]}{dots}
        </p>
        <div className="gold-divider mt-6" />
        <p className="text-xs text-gold-700 tracking-widest mt-4 opacity-60">
          당신의 운명이 기록되고 있습니다
        </p>
      </div>
    </div>
  );
}
