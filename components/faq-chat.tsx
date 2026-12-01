'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ChatCircleDots, X, ArrowCounterClockwise, ArrowUpRight } from '@phosphor-icons/react';
import { faqs } from '@/lib/faq';
import styles from './faq-chat.module.css';

export function FAQChat() {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const firstQuestionRef = useRef<HTMLButtonElement>(null);
  const answerRef = useRef<HTMLDivElement>(null);
  const conversationRef = useRef<HTMLDivElement>(null);
  const active = faqs.find(faq => faq.id === activeId);

  useEffect(() => {
    if (!open) return;
    if (activeId) answerRef.current?.focus({ preventScroll: true });
    else firstQuestionRef.current?.focus({ preventScroll: true });
    if (conversationRef.current) conversationRef.current.scrollTop = 0;
  }, [open, activeId]);

  function close() { setOpen(false); launcherRef.current?.focus(); }

  return <div className={styles.widget}>
    {open && <section id="bluefield-faq" className={styles.panel} role="dialog" aria-label="블루필드 FAQ 안내" onKeyDown={e => { if (e.key === 'Escape') { e.stopPropagation(); close(); } }}>
      <header className={styles.header}><div><strong>블루필드 FAQ 안내</strong><span>궁금한 질문을 선택해 주세요.</span></div><div className={styles.controls}><button type="button" aria-label="처음 질문 목록으로" onClick={() => { setActiveId(null); firstQuestionRef.current?.focus(); }}><ArrowCounterClockwise size={20}/></button><button type="button" aria-label="FAQ 창 닫기" onClick={close}><X size={22}/></button></div></header>
      <div ref={conversationRef} className={styles.conversation}>
        {active ? <>
          <div className={styles.answer} ref={answerRef} tabIndex={-1} role="region" aria-label="선택한 질문의 답변"><h3>{active.question}</h3><p>{active.answer}</p>{'link' in active && active.link && <Link href={active.link.href} onClick={close}>{active.link.label}<ArrowUpRight size={16}/></Link>}</div>
          <button type="button" className={styles.back} onClick={() => setActiveId(null)}>다른 질문 보기</button>
        </> : <>
          <div className={styles.intro}><span>BLUEFIELD FAQ</span><h2>무엇이 궁금하신가요?</h2><p>회사소개, 서비스와 수행 이력을 안내해 드립니다. 아래 질문을 선택하면 답변을 바로 확인할 수 있습니다.</p></div>
          <div className={styles.suggestions} role="group" aria-label="자주 묻는 질문 목록">{faqs.map((faq, index) => <button ref={index === 0 ? firstQuestionRef : undefined} key={faq.id} type="button" onClick={() => setActiveId(faq.id)}>{faq.question}<ArrowUpRight size={15}/></button>)}</div>
        </>}
      </div>
      <div className={styles.composer}><p className={styles.notice}>더 자세한 상담이 필요하신가요?</p><Link href="/contact" className={styles.contact} onClick={close}>프로젝트 문의<ArrowUpRight size={17}/></Link></div>
    </section>}
    <button ref={launcherRef} type="button" className={styles.launcher} aria-label={open ? '자주 묻는 질문 닫기' : '자주 묻는 질문 열기'} aria-expanded={open} aria-controls="bluefield-faq" onClick={() => open ? close() : setOpen(true)}>{open ? <X size={23}/> : <ChatCircleDots size={25}/>}<span>FAQ 안내</span></button>
  </div>;
}
