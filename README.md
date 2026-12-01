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

## 소스 기준 및 협업

- 초기 개발 기준: [v1.0.0-initial](https://github.com/freewing0326/bluefd_page/tree/baseline/v1.0.0-initial), Commit `baae922bb6c9c89b377ee01640ac8f6081fd1608`. 운영 출시 승인을 의미하지 않는다.
- `main`은 승인된 변경만 반영하는 목표 운영 브랜치이다. 직접 Push하지 않는다.
- [CONTRIBUTING.md](CONTRIBUTING.md): 팀원 작업, 리뷰, 배포 및 복구 절차.
- [AGENTS.md](AGENTS.md): 기존 디자인과 기능 및 AI 작업 기준.
- [CHANGELOG.md](CHANGELOG.md): 변경 및 릴리스 이력.
- [자료 분리 계획](docs/REFERENCE-MATERIALS.md): 참고 원본 보존 및 별도 보관 절차.

## 디렉터리 및 변경 대상

| 경로 | 역할 |
| --- | --- |
| app/ | 페이지, 공통 레이아웃, 전역 CSS |
| components/ | 메뉴, FAQ, 문의 초안, 홈 인터랙션 |
| lib/content.ts, lib/faq.ts | 홈페이지 콘텐츠와 FAQ |
| public/ | 실제 서비스 리소스와 라이선스 |
| scripts/ | 검증 스크립트 |
| docs/ | 협업 및 운영 문서 |
| package.json, package-lock.json, next.config.ts, tsconfig.json | 실행 및 빌드 설정 |
| assets/, ref1/, ref_Data/, ref_DESIGNmd/, reference-assets/, .ppt-build/, .openai/, 임시/ | 원본, 참고 자료 또는 배포 메타데이터; 분리 계획 참조 |

## 로컬 실행

Node.js 22 이상 및 npm을 사용한다. 잠금 파일을 기준으로 설치한다.

```bash
npm ci
npm run dev
```

브라우저에서 http://localhost:3000 접속. Windows에서는 `start-local.ps1`을 사용할 수 있으며, 로컬 전용 런타임이 없으면 시스템 Node.js를 사용한다.

```bash
npm run check
npm run build
npm start
```

위 명령은 TypeScript 검사, 프로덕션 빌드 및 서버 실행이다. 개발 서버와 운영 테스트 서버를 같은 포트에서 동시에 실행하지 않는다. package.json에 latest 범위가 있으므로 의존성 변경은 별도 PR에서 검토하며 package-lock.json을 함께 관리한다.

## 검증

- Chromium 설치: `npx playwright install chromium`.
- `npm run test:browser`는 실행 중인 서버(기본 http://localhost:3000, TEST_URL로 변경 가능) 및 과거 기준 파일 `test-results/meta-before/baseline.json`을 요구한다. 해당 파일은 현재 Git에 없으며, 검증된 원본 기준 파일을 확보하기 전에는 전체 회귀 테스트 완료로 보고하지 않는다. 현재 화면으로 과거 기준을 임의 대체하지 않는다.
- `scripts/verify-revision.mjs`, `scripts/verify-faq.cjs` 등은 별도 검증 도구이다. 실행 전 현재 화면 및 경로와 기대값의 정합성을 확인한다.
- 1920, 1280, 768, 390, 360px 화면에서 메뉴, 링크, 프로젝트 필터, FAQ, 문의 초안 및 다운로드, 가로 넘침을 확인한다. 문의 테스트는 가상 데이터로 한다.
- 테스트 결과는 test-results/에 보관하고 공개 Git에는 올리지 않는다. PR에 실행 명령, 결과, 미실행 사유를 기록한다.

## 배포 상태 및 유의사항

기존 README에는 비공개 ChatGPT Sites 배포 이력이 기록되어 있었다. 실제 접속 가능 여부와 현재 배포 상태는 미검증이다. 기존 배포 메타데이터는 .openai/에 보존하며 외부 공유 전에 공개 범위를 확인한다.

현재 next.config.ts에는 정적 내보내기 설정(output: export)이 없고, 과거 README가 언급한 scripts/build-export.cjs도 기준 소스에 없다. 따라서 정적 배포가 준비되었다고 판단하지 않는다. 기존 Sites 주소 및 배포 이력은 초기 Commit의 README에서 확인할 수 있다.

Netlify 연계는 향후 목표이며 연결 및 배포 성공은 확인하지 않았다. 실제 호스팅 방식, 빌드 설정, 운영 브랜치, Preview 및 복구 절차를 별도 PR과 관리자 승인으로 확정한다. 인증 정보는 Git에 저장하지 않는다. 현재 문의 폼은 실제 접수 기능이 없고 검색 노출도 제한되어 있어 공식 공개 전 별도 확인이 필요하다.

## 에셋 출처

- 사진: Unsplash — [상담 팀](https://images.unsplash.com/photo-1521737711867-e3b97375f902), [협업](https://images.unsplash.com/photo-1522071820081-009f0129c71c), [건축](https://images.unsplash.com/photo-1486406146926-c627a92ad1ab), [데이터센터](https://images.unsplash.com/photo-1558494949-ef010cbdcc31)
- 영문 글꼴: Montserrat (SIL Open Font License, Google Fonts 공식 저장소)
- 한국어 글꼴: Pretendard 1.3.9 (SIL Open Font License)
- 아이콘: `@phosphor-icons/react` (MIT)

참고 PPT의 이미지는 분석용 `reference-assets/`에만 추출했으며 사이트 화면에 사용하지 않았습니다.
