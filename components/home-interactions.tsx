'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from '@phosphor-icons/react';
import clientLogos from '@/public/images/clients/sources.json';
import styles from './project-timeline.module.css';

// Source: ref_Data/블루필드_소개01.pptx, Brief History (2023년 6월 기준).
const history = [
  { year: '2021', title: '공공 정보화 전략의 기반을 만들다', description: '2021년 3월 설립. 공공 정보화 경험을 갖춘 인력과 함께 5개 기관의 IT 컨설팅을 수행했습니다.', image: '/images/architecture.jpg', alt: '공공 업무 공간을 연상시키는 건축물 이미지', items: [
    { client: '중소기업중앙회', work: '디지털화를 통한 중소기업 서비스 고도화 방안 마련 ISP' },
    { client: '창업진흥원', work: '차세대 경영정보시스템 구축 ISMP 컨설팅', slug: 'kised-ismp' },
    { client: '국립공원공단', work: '국립공원 예약시스템 재구축 마스터플랜(ISMP) 수립', slug: 'national-park-ismp' },
    { client: '국립해양생물자원관', work: '해양생명자원 통합정보시스템(MBRIS) 중장기 ISP', slug: 'mbris-isp' },
    { client: '개인정보보호위원회', work: '통합 정보시스템 구축을 위한 정보화전략계획 수립' },
  ] },
  { year: '2022', title: '업무와 시스템의 다음 단계를 설계하다', description: '3개 기관의 시스템 구축과 정보화 전략 수립을 위한 IT 컨설팅을 수행했습니다.', image: '/images/datacenter.jpg', alt: '정보시스템 운영을 연상시키는 데이터센터 이미지', items: [
    { client: '전국택시공제조합', work: '차세대 ERP시스템 구축을 위한 IT 컨설팅' },
    { client: '한국문화예술교육진흥원', work: '아르떼 아카데미 연수 통합운영시스템 구축 ISP' },
    { client: '한국산업인력공단', work: '출제정보시스템 통합 구축 정보전략계획(ISP) 수립' },
  ] },
  { year: '2023', title: '통합 정보화의 방향을 구체화하다', description: '2023년 6월 기준, 대한장애인체육회의 차세대 통합정보시스템을 위한 정보화 전략을 수립했습니다.', image: '/images/workshop.jpg', alt: '컨설팅 협업을 연상시키는 업무 공간 이미지', items: [
    { client: '대한장애인체육회', work: '차세대 통합정보시스템 구축 전사적정보화전략계획(ISP)' },
  ] },
];

export function Portfolio() {
  const [activeIndex, setActiveIndex] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<Animation | null>(null);
  const requestRef = useRef(0);
  const enteredRef = useRef(false);
  const active = history[activeIndex];

  useEffect(() => {
    if (enteredRef.current && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      animationRef.current = panelRef.current?.animate(
        [{ opacity: 0, transform: 'translateX(20px)' }, { opacity: 1, transform: 'translateX(0)' }],
        { duration: 400, easing: 'ease-in-out' },
      ) ?? null;
    }
    enteredRef.current = true;
    return () => { animationRef.current?.cancel(); };
  }, [activeIndex]);

  useEffect(() => () => { requestRef.current++; animationRef.current?.cancel(); }, []);

  async function selectYear(index: number) {
    const request = ++requestRef.current;
    animationRef.current?.cancel();
    if (index === activeIndex) return;
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const exit = panelRef.current?.animate(
        [{ opacity: 1, transform: 'translateX(0)' }, { opacity: 0, transform: 'translateX(-20px)' }],
        { duration: 180, easing: 'ease-in-out', fill: 'forwards' },
      );
      animationRef.current = exit ?? null;
      try { await exit?.finished; } catch { return; }
    }
    if (request !== requestRef.current) return;
    animationRef.current?.cancel();
    setActiveIndex(index);
  }

  return <>
    <div className="section-top"><div><p className="eyebrow">SELECTED PROJECTS</p><h2>함께 만드는 변화의 모습</h2></div></div>
    <p className="sample-note">회사 소개서에 수록된 수행 이력입니다. 2023년 6월 기준이며, 이미지는 이해를 돕기 위한 자료입니다.</p>
    <div className={styles.timeline}>
      <div className={styles.years} role="group" aria-label="프로젝트 수행 연도">
        {history.map((item, index) => <button key={item.year} type="button" aria-pressed={activeIndex === index} aria-controls="project-history-panel" onClick={() => void selectYear(index)}>{item.year}</button>)}
      </div>
      <div className={styles.viewport}>
        <div className={styles.panel} ref={panelRef} id="project-history-panel" role="region" aria-label={`${active.year}년 수행 이력`}>
          <div className={styles.copy}>
            <p className={styles.year}>{active.year}</p>
            <h3>{active.title}</h3><p className={styles.description}>{active.description}</p>
            <ul className={styles.projects}>{active.items.map(item => <li key={item.client}>
              <strong>{item.client}</strong>
              {'slug' in item ? <Link href={`/projects/${item.slug}`}>{item.work}<ArrowUpRight size={16}/></Link> : <span>{item.work}</span>}
            </li>)}</ul>
          </div>
          <div className={styles.visual}><div className="project-image"><Image src={active.image} alt={active.alt} fill sizes="(max-width: 760px) 90vw, 40vw" /></div><p>회사 소개서 수록 수행 이력 · {active.year}</p></div>
        </div>
      </div>
    </div>
  </>;
}

export function Sectors() {
  return <div className="sectors"><div className="sectors-head"><p>소개서에 수록된<br/><strong>주요 수행 기관</strong></p></div><ul className={styles.logos} aria-label="주요 수행 기관 로고">{clientLogos.map(client => <li key={client.name}><Image src={client.src} alt={client.name} width={240} height={72} unoptimized /></li>)}</ul></div>;
}
