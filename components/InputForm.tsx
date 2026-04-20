'use client';

import { useState } from 'react';

interface InputFormProps {
  onSubmit: (data: { name: string; gender: string; birthDate: string; birthTime: string }) => void;
  isLoading: boolean;
}

export default function InputForm({ onSubmit, isLoading }: InputFormProps) {
  const [name, setName] = useState('');
  const [gender, setGender] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [birthTime, setBirthTime] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !gender || !birthDate) return;
    onSubmit({ name, gender, birthDate, birthTime });
  };

  const isValid = name.trim() && gender && birthDate;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-20">
      {/* Header */}
      <div className="text-center mb-14 animate-fade-in">
        <p className="text-xs tracking-[0.4em] text-gold-600 mb-4">— SOLUM —</p>
        <div className="gold-divider mb-6" />
        <h2 className="text-xl font-serif text-cream tracking-widest mb-2">운명 기록 열람</h2>
        <p className="text-xs text-gold-700 tracking-wider">기록을 남기면, 판독을 시작한다</p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-10 animate-slide-up">
        {/* Name */}
        <div>
          <label className="block text-xs tracking-[0.25em] text-gold-600 mb-3">
            이름을 기록하십시오
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="solum-input"
            placeholder="성명"
          />
        </div>

        {/* Gender */}
        <div>
          <label className="block text-xs tracking-[0.25em] text-gold-600 mb-3">
            성별을 남기십시오
          </label>
          <div className="flex gap-3">
            <button
              type="button"
              className={`gender-btn flex-1 ${gender === '남' ? 'selected' : ''}`}
              onClick={() => setGender('남')}
            >
              남
            </button>
            <button
              type="button"
              className={`gender-btn flex-1 ${gender === '여' ? 'selected' : ''}`}
              onClick={() => setGender('여')}
            >
              여
            </button>
          </div>
        </div>

        {/* Birth Date */}
        <div>
          <label className="block text-xs tracking-[0.25em] text-gold-600 mb-3">
            태어난 날
          </label>
          <input
            type="date"
            value={birthDate}
            onChange={(e) => setBirthDate(e.target.value)}
            className="solum-input"
            style={{ colorScheme: 'dark' }}
          />
        </div>

        {/* Birth Time */}
        <div>
          <label className="block text-xs tracking-[0.25em] text-gold-600 mb-3">
            태어난 시각
          </label>
          <input
            type="time"
            value={birthTime}
            onChange={(e) => setBirthTime(e.target.value)}
            className="solum-input"
            style={{ colorScheme: 'dark' }}
          />
          <p className="text-xs text-gold-700 mt-2 tracking-wider">모를 경우 비워두십시오</p>
        </div>

        {/* Submit */}
        <div className="pt-4">
          <button
            type="submit"
            disabled={!isValid || isLoading}
            className="w-full py-4 border border-gold-500 text-gold-400 font-serif text-sm tracking-[0.3em] hover:bg-gold-500 hover:text-stone-950 transition-all duration-500 disabled:opacity-30 disabled:cursor-not-allowed"
          >
            {isLoading ? '기록 판독 중...' : '기록 열기'}
          </button>
        </div>
      </form>

      {/* Bottom decoration */}
      <div className="mt-16 text-center">
        <div className="gold-divider" />
        <p className="text-xs tracking-[0.3em] text-gold-700 opacity-40 mt-4">
          五百年 命理 記錄館
        </p>
      </div>
    </div>
  );
}
