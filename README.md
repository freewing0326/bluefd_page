# BLUEFIELD IT Consulting

Next.js App Router와 React로 제작한 한국어 IT 컨설팅 홈페이지 시안입니다.

## 구성

- 메인: 히어로, 회사 소개, 서비스, 신뢰도, 프로젝트, 인사이트, 문의 배너, 푸터
- 회사 소개, 4개 서비스 상세, 3개 수행 이력 상세, 3개 인사이트 상세
- 프로젝트 분야 필터, 수행 기관 목록, 모바일 메뉴, 키보드 탐색
- 4개 필수 문의 항목과 확인 체크, 로컬 문의 초안 생성 및 텍스트 다운로드

문의 내용은 서버에 전송하거나 저장하지 않습니다. 회사명과 로고는 제공된 블루필드 자료를 사용하며, 프로젝트와 수행 기관은 제공된 소개서의 2023년 6월까지 이력을 반영했습니다. 공개 전 최신 회사 정보와 실적 공개 범위 확인 및 문의 접수 연동이 필요합니다.

## 디자인

`DESIGN.md`는 사용자가 제공한 `DESIGN-meta.md`의 원본 복사본입니다.

- `app/globals.css`: 기존 배치, 반응형 규칙 및 모션
- `app/theme.css`: DESIGN.md 기반 색상, 폰트, 간격, 표면 표현
- 구조·배치·모션과 기존 모서리 형태를 보존하고 흰색·옅은 회색 표면, 검정 CTA, 폼 활성 상태의 파란색 적용
- Optimistic VF는 설치된 경우 사용하며, 파일이 제공되지 않아 문서의 대체 폰트인 로컬 Montserrat와 한국어 Pretendard를 사용
- Phosphor Icons 사용

## 실행

### Sites 배포

현재 배포 주소: https://bluefield-it-consulting.blue-field-8913.chatgpt.site

본인 계정으로만 접근할 수 있는 비공개 배포입니다. 식별 정보는 `.openai/hosting.json`, 배포 결과와 실제 소스 체크아웃 경로는 `.openai/deployment.json`에 기록되어 있습니다.

배포용 소스는 Next.js 정적 내보내기와 이미지 정적 경로를 사용합니다. `scripts/build-export.cjs`는 Windows에서 생성되는 사전 로딩 파일 경로를 보정합니다. 디자인·본문·컴포넌트와 원본 에셋은 기존 사이트를 그대로 유지합니다. 향후 배포에는 같은 Sites 프로젝트 ID와 이 빌드 처리를 재사용합니다.

### 로컬 실행

Node.js 22 이상에서 `npm ci`, `npm run dev`를 사용합니다. `npm run build`, `npm start`는 프로덕션 빌드 및 서버 실행 명령입니다. `npm run check`는 TypeScript 검사입니다.

이 환경에는 `.tools/node-v22.23.5-win-x64`에 프로젝트 전용 런타임을 준비했습니다. `start-local.ps1`은 해당 런타임 또는 시스템 Node.js를 사용해 개발 서버를 실행합니다.

## 검증

`scripts/verify-revision.mjs`는 실제 Chromium으로 1920, 1280, 768, 390, 360px를 점검합니다. 필터·모바일 메뉴·문의 초안 작성·상세 경로와 가로 넘침을 확인합니다.

`test-results/`에는 변경 전후 화면 PNG와 `report.json`이 저장됩니다. 테스트용 문의 데이터는 가상 데이터입니다.

## 에셋 출처

- 사진: Unsplash — [상담 팀](https://images.unsplash.com/photo-1521737711867-e3b97375f902), [협업](https://images.unsplash.com/photo-1522071820081-009f0129c71c), [건축](https://images.unsplash.com/photo-1486406146926-c627a92ad1ab), [데이터센터](https://images.unsplash.com/photo-1558494949-ef010cbdcc31)
- 영문 글꼴: Montserrat (SIL Open Font License, Google Fonts 공식 저장소)
- 한국어 글꼴: Pretendard 1.3.9 (SIL Open Font License)
- 아이콘: `@phosphor-icons/react` (MIT)

참고 PPT의 이미지는 분석용 `reference-assets/`에만 추출했으며 사이트 화면에 사용하지 않았습니다.
