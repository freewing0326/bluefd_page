'use client';
import Link from 'next/link';
import { useState } from 'react';
import { ArrowUpRight, DownloadSimple } from '@phosphor-icons/react';

export function InquiryForm() {
  const [status, setStatus] = useState<'idle'|'busy'|'ready'|'error'>('idle');
  const [draft, setDraft] = useState('');
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('busy');
    try {
      const data = new FormData(e.currentTarget);
      const text = `프로젝트 문의 초안\n\n이름: ${String(data.get('name')).trim()}\n연락처: ${String(data.get('contact')).trim()}\n프로젝트 종류: ${data.get('type')}\n예산 범위: ${data.get('budget')}\n\n이 문서는 로컬에서 생성된 초안이며 회사에 전송되지 않았습니다.`;
      setDraft(text);
      setStatus('ready');
    } catch { setStatus('error'); }
  }
  function download() {
    const blob = new Blob(['\uFEFF'+draft], {type:'text/plain;charset=utf-8'});
    const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href=url; a.download='BLUEFIELD-프로젝트-문의-초안.txt'; a.click(); URL.revokeObjectURL(url);
  }
  return <form className="inquiry-form" onSubmit={submit} onChange={() => { if(status !== 'idle') setStatus('idle'); }}><p className="form-wide form-required">* 필수 입력 항목</p><label className="field"><span>이름<span>*</span></span><input name="name" autoComplete="name" placeholder="성함을 입력해 주세요" required maxLength={50} pattern=".*\S.*"/></label><label className="field"><span>연락처<span>*</span></span><input name="contact" autoComplete="tel" placeholder="전화번호 또는 이메일" required maxLength={100} pattern="(\+?[0-9][0-9 \-]{7,24}|[^\s@]+@[^\s@]+\.[^\s@]+)" title="전화번호 또는 이메일 주소를 입력해 주세요."/></label><label className="field"><span>프로젝트 종류<span>*</span></span><select name="type" defaultValue="" required><option value="" disabled>프로젝트 종류 선택</option><option>정보화 전략계획 · ISP</option><option>정보시스템 마스터플랜 · ISMP</option><option>업무 프로세스 혁신 · BPR</option><option>EA · 성과분석 · 경영전략</option><option>기타 · 상담 후 결정</option></select></label><label className="field"><span>예산 범위<span>*</span></span><select name="budget" defaultValue="" required><option value="" disabled>예산 범위 선택</option><option>5천만 원 미만</option><option>5천만 원 ~ 1억 원</option><option>1억 원 ~ 3억 원</option><option>3억 원 이상</option><option>협의 필요</option></select></label><label className="privacy-consent form-wide"><input type="checkbox" required name="consent"/><span><Link href="/privacy" target="_blank" rel="noopener noreferrer">개인정보 안내</Link>를 확인했습니다. 입력 정보가 외부로 전송되지 않음을 이해합니다. *</span></label><p className="form-note form-wide">현재는 문의 초안만 생성됩니다. 입력 내용은 서버에 전송되거나 저장되지 않습니다.</p><div className="form-actions form-wide"><span>편하게 작성해 주세요. 모든 변화는 대화에서 시작됩니다.</span><button className="button" type="submit" disabled={status==='busy'}>{status==='busy'?'초안 작성 중…':'문의 초안 작성'}<ArrowUpRight size={19}/></button></div><div className="form-wide" aria-live="polite" aria-atomic="true">{status==='ready' && <div className="form-status"><strong>문의 초안이 준비되었습니다.</strong><br/>현재 실제 문의 접수는 연결되어 있지 않아 전송되지 않았습니다. 초안을 내려받아 보관할 수 있습니다.<br/><button type="button" className="text-link download-button" onClick={download}>초안 내려받기<DownloadSimple size={18}/></button></div>}{status==='error' && <p className="form-status" role="alert">초안을 만들지 못했습니다. 입력 내용을 확인하고 다시 시도해 주세요.</p>}</div></form>;
}
