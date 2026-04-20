'use client';

import { useState } from 'react';

const CATEGORIES = [
  { key: '재물운', label: '財 재물운' },
  { key: '건강운', label: '健 건강운' },
  { key: '연애운', label: '愛 연애운' },
  { key: '사업운', label: '業 사업운' },
  { key: '직장운', label: '職 직장운' },
  { key: '인간관계운', label: '人 인간관계운' },
  { key: '성장기회운', label: '機 성장기회운' },
] as const;

type TabType = 'yearly' | 'monthly' | 'weekly';

interface FortuneData {
  essence: string;
  summary: string;
  yearly: Record<string, string>;
  monthly: Record<string, string>;
  weekly: Record<string, string>;
}

interface FortuneReportProps {
  fortune: FortuneData;
  name: string;
  birthDate: string;
  onRestart: () => void;
  onShowCard: () => void;
}

export default function FortuneReport({ fortune, name, birthDate, onRestart, onShowCard }: FortuneReportProps) {
  const [activeTab, setActiveTab] = useState<TabType>('yearly');

  const tabData = fortune[activeTab];

  const TAB_LABELS: Record<TabType, string> = {
    yearly: '연간 運',
    monthly: '월간 運',
    weekly: '주간 運',
  };

  const TAB_SUBTITLES: Record<TabType, string> = {
    yearly: 'Yearly Flow',
    monthly: 'Monthly Flow',
    weekly: 'Weekly Flow',
  };

  return (
    <div className="min-h-screen px-6 py-16 max-w-2xl mx-auto">
      {/* Header */}
      <div className="text-center mb-12 animate-fade-in">
        <p className="text-xs tracking-[0.4em] text-gold-600 mb-3">— SOLUM RECORD —</p>
        <div className="gold-divider mb-6" />
        <h2 className="text-2xl font-serif text-cream tracking-widest mb-1">{name}</h2>
        <p className="text-xs text-gold-700 tracking-wider">{birthDate}</p>
        <div className="gold-divider mt-6" />
      </div>

      {/* Essence quote */}
      <div className="seal-border p-8 mb-12 text-center animate-slide-up">
        <p className="text-xs tracking-[0.3em] text-gold-600 mb-4">본질 판독</p>
        <p className="text-lg font-serif text-cream leading-relaxed" style={{ letterSpacing: '0.05em' }}>
          &ldquo;{fortune.essence}&rdquo;
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-0 mb-8 border border-gold-700 border-opacity-30">
        {(Object.keys(TAB_LABELS) as TabType[]).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-3 text-xs tracking-[0.2em] transition-all duration-300 font-serif ${
              activeTab === tab
                ? 'bg-gold-500 bg-opacity-15 text-gold-400 border-b border-gold-500'
                : 'text-gold-700 hover:text-gold-500'
            }`}
          >
            {TAB_LABELS[tab]}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="animate-fade-in" key={activeTab}>
        {/* Subtitle */}
        <div className="text-center mb-8">
          <p className="text-xs tracking-[0.3em] text-gold-700">{TAB_SUBTITLES[activeTab]}</p>
        </div>

        {/* Overall */}
        <div className="mb-10 pb-8 border-b border-gold-800 border-opacity-30">
          <p className="text-sm text-cream leading-relaxed" style={{ lineHeight: '2' }}>
            {tabData.overall}
          </p>
        </div>

        {/* Categories */}
        <div className="space-y-8">
          {CATEGORIES.map(({ key, label }) => (
            <div key={key} className="category-card">
              <h3 className="text-xs tracking-[0.3em]">{label}</h3>
              <p>{tabData[key]}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="mt-16 pt-10 border-t border-gold-800 border-opacity-30 space-y-4">
        <button
          onClick={onShowCard}
          className="w-full py-4 border border-gold-500 text-gold-400 font-serif text-sm tracking-[0.25em] hover:bg-gold-500 hover:text-stone-950 transition-all duration-500"
        >
          인스타 카드 열람
        </button>
        <button
          onClick={onRestart}
          className="w-full py-3 text-gold-700 font-serif text-xs tracking-[0.25em] hover:text-gold-500 transition-colors"
        >
          처음으로
        </button>
      </div>

      {/* Footer */}
      <div className="mt-10 text-center">
        <p className="text-xs tracking-[0.3em] text-gold-700 opacity-40">五百年 命理 記錄館</p>
      </div>
    </div>
  );
}
