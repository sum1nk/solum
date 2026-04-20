'use client';

interface ShareCardProps {
  essence: string;
  summary: string;
  name: string;
  onBack: () => void;
}

export default function ShareCard({ essence, summary, name, onBack }: ShareCardProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-16">
      <div className="text-center mb-8 animate-fade-in">
        <p className="text-xs tracking-[0.4em] text-gold-600 mb-3">— 인스타 카드 —</p>
        <div className="gold-divider" />
      </div>

      {/* Card */}
      <div
        id="share-card"
        className="w-full max-w-sm aspect-square flex flex-col items-center justify-between p-10 seal-border animate-slide-up"
        style={{ background: 'linear-gradient(160deg, #0A0805 0%, #110F0A 50%, #0A0805 100%)' }}
      >
        {/* Top */}
        <div className="text-center w-full">
          <p className="text-xs tracking-[0.4em] text-gold-600 mb-3">SOLUM SEAL RECORD</p>
          <div className="gold-divider" />
        </div>

        {/* Center */}
        <div className="text-center px-4">
          <div className="w-8 h-px bg-gold-700 mx-auto mb-6 opacity-50" />
          <p className="text-cream font-serif leading-relaxed text-base" style={{ letterSpacing: '0.05em', lineHeight: '1.8' }}>
            &ldquo;{essence}&rdquo;
          </p>
          <div className="w-8 h-px bg-gold-700 mx-auto mt-6 opacity-50" />
        </div>

        {/* Bottom */}
        <div className="text-center w-full">
          <div className="gold-divider mb-4" />
          <p className="text-xs text-gold-600 tracking-wider mb-4">{summary}</p>
          <p className="text-xs text-gold-700 tracking-widest opacity-60">
            #솔음 #사주명가 #운명기록 #500년해석
          </p>
        </div>
      </div>

      {/* Name watermark below card */}
      <p className="mt-4 text-xs text-gold-700 tracking-widest opacity-50">{name}</p>

      {/* Actions */}
      <div className="mt-10 w-full max-w-sm space-y-3">
        <button
          onClick={() => {
            const card = document.getElementById('share-card');
            if (card) {
              window.print();
            }
          }}
          className="w-full py-3 border border-gold-500 text-gold-400 font-serif text-xs tracking-[0.25em] hover:bg-gold-500 hover:text-stone-950 transition-all duration-500"
        >
          카드 저장하기
        </button>
        <button
          onClick={onBack}
          className="w-full py-3 text-gold-700 font-serif text-xs tracking-[0.2em] hover:text-gold-500 transition-colors"
        >
          리포트로 돌아가기
        </button>
      </div>
    </div>
  );
}
