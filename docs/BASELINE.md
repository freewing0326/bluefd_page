# 홈페이지 초기 소스 기준선

- 기준일: 2026-12-01 (KST)
- 기준 소스: `baae922bb6c9c89b377ee01640ac8f6081fd1608` (Initial Commit)
- 보존 브랜치: `baseline/v1.0.0-initial` (직접 수정하지 않음)
- 상태: 개발 기준선 v1.0.0-initial; 운영 출시 승인 또는 배포 완료를 의미하지 않음.

## 구조

| 경로 | 역할 |
|---|---|
| app/ | Next.js App Router 페이지, 공통 레이아웃 및 CSS |
| components/ | 공통 UI, FAQ, 문의 초안, 홈 인터랙션 |
| lib/content.ts, lib/faq.ts | 콘텐츠 및 FAQ |
| public/ | 서비스 이미지와 폰트 |
| scripts/ | 브라우저 및 기능 검증 스크립트 |
| package.json, package-lock.json | npm 명령과 의존성 |
| AGENTS.md, DESIGN.md, README.md | 기존 개발, 디자인 및 실행 지침 |

## 검토 사항

- 현재 package.json은 Next.js, React 등의 버전 범위로 latest를 사용한다. npm ci로 잠금 파일을 기준으로 설치하고 의존성 변경은 별도 PR에서 검토한다.
- README는 정적 내보내기 및 scripts/build-export.cjs를 설명하지만 기준 트리에 해당 스크립트가 없고 next.config.ts에도 output: export가 없다. 배포 방식을 확정한 뒤 문서와 실제 설정을 일치시킨다.
- 문의 기능은 로컬 초안 생성 및 다운로드만 제공한다. 실제 접수로 오인되지 않도록 유지한다.
- robots 설정은 index:false, follow:false이다. 공개 출시 전 검색 노출 정책을 결정한다.
- 홈페이지 개발과 직접 관계없는 참고 문서, 백업 및 생성 중간 산출물은 공개 범위와 보관 정책을 검토한 뒤 별도 정리한다. 초기 기준선에서는 원본을 삭제하지 않는다.
- 저장소 공개 상태와 main 보호 미설정은 운영 전 검토가 필요하다.

## 기준선 검증 절차 (아직 실행하지 않음)

1. Node.js 22 이상에서 npm ci
2. npm run check
3. npm run build
4. npx playwright install chromium 후 개발/검증 서버 및 테스트 스크립트 요구 사항을 확인하고 npm run test:browser 실행
5. 데스크톱, 태블릿, 모바일에서 메뉴, 링크, FAQ, 문의 초안, 다운로드 및 가로 넘침을 검증한다.
6. 공개 콘텐츠 정확성, 개인정보 안내, 외부 리소스 사용 권리와 배포 환경을 확인한다.

소스 목록과 주요 설정 및 컴포넌트를 검토했으며 실제 설치, 빌드, 브라우저 테스트 및 배포는 이번 기준선 기록에서 수행하지 않았다.
