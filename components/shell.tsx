'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ArrowUpRight, ArrowUp, List, X, Plus } from '@phosphor-icons/react';

export function Brand({ light = false }: { light?: boolean }) {
  return <Link href="/" className={`brand ${light ? 'brand-light' : ''}`} aria-label="블루필드 홈"><Image className="brand-image" src="/images/brand/bluefield-logo.png" alt="블루필드 BLUEFIELD" width={986} height={202} unoptimized priority={!light} /></Link>;
}

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => { const handleKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); }; window.addEventListener('keydown', handleKey); return () => window.removeEventListener('keydown', handleKey); }, []);
  const links = [['회사소개', '/about'], ['사업영역', '/#services'], ['프로젝트', '/#work'], ['인사이트', '/#insights']];
  return <><div className="utility"><div className="container utility-inner"><span>Clarity in technology. Confidence in tomorrow.</span></div></div><header className="header"><div className="container nav-inner"><Brand /><nav className="desktop-nav" aria-label="주요 메뉴">{links.map(([title, href]) => <Link key={title} href={href} aria-current={pathname === href ? 'page' : undefined}>{title}</Link>)}</nav><Link className="button button-small header-cta" href="/contact">프로젝트 문의<ArrowUpRight size={17} /></Link><button className="menu-toggle" aria-label={open ? '메뉴 닫기' : '메뉴 열기'} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>{open ? <X size={26} /> : <List size={26} />}</button></div>{open && <nav id="mobile-nav" className="mobile-nav" aria-label="모바일 메뉴">{links.map(([title, href]) => <Link key={title} href={href} onClick={() => setOpen(false)}>{title}<ArrowUpRight size={18}/></Link>)}<Link href="/contact" onClick={() => setOpen(false)}>프로젝트 문의<ArrowUpRight size={18}/></Link></nav>}</header></>;
}

export function Footer() {
  return <footer className="footer"><div className="container"><div className="footer-top"><div><Brand light /><p>기술을 이해하고, 비즈니스의 다음을 만듭니다.</p></div><Link className="back-top" href="#" onClick={(e) => {e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' });}}>맨 위로<ArrowUp size={19}/></Link></div><div className="footer-grid"><div className="company-info"><strong>블루필드 IT 컨설팅</strong><p>대표 김은기 · 사업자등록번호 615-87-02058</p><p>소개서 기준 주소: 서울특별시 강남구 테헤란로70길 14-10, 4층 4B호 · 전화 02-2138-2834 (최신 정보 확인 필요) · 이메일 확인 필요</p></div><div><h3>Explore</h3><Link href="/about">회사소개</Link><Link href="/#services">사업영역</Link><Link href="/#work">프로젝트</Link></div><div><h3>Connect</h3><Link href="/contact">프로젝트 문의</Link><Link href="/#insights">인사이트</Link><span className="pending-link">SNS 채널 공개 예정</span></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} BLUEFIELD. All rights reserved.</span><div><Link href="/privacy">개인정보처리방침</Link><span className="family-site">Family site · 준비 중 <Plus size={13}/></span></div></div></div></footer>;
}
