import type { Metadata } from 'next';
import { Header, Footer } from '@/components/shell';
import { FAQChat } from '@/components/faq-chat';
import './globals.css';
import './theme.css';

export const metadata: Metadata = {
  title: { default: 'BLUEFIELD | 비즈니스의 다음을 설계하는 IT 컨설팅', template: '%s | BLUEFIELD' },
  description: 'IT 전략부터 디지털 전환, 데이터·AI, 시스템 구축까지. 비즈니스의 다음 단계를 함께 설계하는 IT 컨설팅 홈페이지입니다.',
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ko"><body><a className="skip-link" href="#main">본문 바로가기</a><Header />{children}<Footer /><FAQChat /></body></html>;
}
