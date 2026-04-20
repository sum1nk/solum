'use client';

interface LandingPageProps {
  onStart: () => void;
}

export default function LandingPage({ onStart }: LandingPageProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-20 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full"
          style={{ background: 'radial-gradient(circle, #C9A84C08 0%, transparent 70%)' }} />
      </div>

      {/* Top emblem */}
      <div className="mb-12 text-center animate-fade-in">
        <p className="text-xs tracking-[0.4em] text-gold-600 mb-4">— SOLUM —</p>
        <div className="gold-divider" />
      </div>

      {/* Brand name */}
      <div className="text-center mb-16 animate-fade-in">
        <h1 className="text-5xl md:text-6xl font-serif text-cream mb-3 tracking-wider" style={{ letterSpacing: '0.15em' }}>
          사주 명가
        </h1>
        <h2 className="text-4xl md:text-5xl font-serif text-gold-400 tracking-[0.3em]">
          솔음
        </h2>
      </div>

      {/* Main copy */}
      <div className="text-center max-w-lg mb-16 animate-slide-up">
        <p className="text-2xl md:text-3xl text-cream mb-6 font-serif leading-relaxed" style={{ letterSpacing: '0.05em' }}>
          당신의 운명은<br />이미 기록되어 있다
        </p>
        <div className="gold-divider mb-6" />
        <p className="text-sm text-parchment leading-relaxed opacity-80" style={{ letterSpacing: '0.03em' }}>
          이름과 태어난 순간은 단순한 정보가 아니라<br />
          반복되는 삶의 결을 기록한 시작점이다
        </p>
      </div>

      {/* Description */}
      <div className="text-center max-w-md mb-16 animate-fade-in">
        <p className="text-xs text-gold-600 leading-relaxed tracking-wider">
          사주 명가 솔음은 500년 전통의 해석 방식으로<br />
          당신의 삶을 연·월·주 단위로 읽어드립니다
        </p>
      </div>

      {/* CTA */}
      <div className="flex flex-col gap-4 items-center animate-slide-up">
        <button
          onClick={onStart}
          className="px-12 py-4 border border-gold-500 text-gold-400 font-serif text-sm tracking-[0.3em] hover:bg-gold-500 hover:text-stone-950 transition-all duration-500"
        >
          운세 기록 열람하기
        </button>
        <p className="text-xs text-gold-700 tracking-widest">▼</p>
      </div>

      {/* Bottom watermark */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center">
        <p className="text-xs tracking-[0.3em] text-gold-700 opacity-50">
          五百年 命理 記錄館
        </p>
      </div>
    </div>
  );
}
