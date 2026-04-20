import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '사주 명가 솔음 (SOLUM) | 운명 기록관',
  description: '500년 전통의 해석 방식으로 당신의 삶을 연·월·주 단위로 읽어드립니다. 당신의 운명은 이미 기록되어 있다.',
  openGraph: {
    title: '사주 명가 솔음 (SOLUM)',
    description: '당신의 운명은 이미 기록되어 있다.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
