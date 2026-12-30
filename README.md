# 이민건 · AI 개발자 포트폴리오

[웹사이트](https://portfolio-five-gold-43.vercel.app) · [포트폴리오 PDF](https://portfolio-five-gold-43.vercel.app/projects/mingeon-lee-portfolio.pdf)

지식그래프, 한국어 검색, AI 신뢰성 평가 프로젝트에서 맡은 일과 검증한 결과를 소개합니다.

- [AsterGraph](https://portfolio-five-gold-43.vercel.app/#astergraph)에서 상품과 행사, 매장의 관계를 따라가고 시연용 검수 화면을 볼 수 있습니다.
- [CLUE](https://portfolio-five-gold-43.vercel.app/#clue)는 트라이톤 본선의 역할 분담과 검토자 간 판정 일치도, 공개 정책을 결정한 근거를 다룹니다.
- [AI 민원 처리 시스템](https://portfolio-five-gold-43.vercel.app/#civil)은 한국어 토큰화 방식에 따른 검색 실험과 평가 코드를 담았습니다.
- [개인 프로젝트](https://portfolio-five-gold-43.vercel.app/#groundtruth)에서 GroundTruth Lab의 재정렬 실험과 상담메이트 AI의 분류·검색 결과를 비교할 수 있습니다.

## 로컬 실행

Node.js 24와 npm을 사용합니다. 환경 변수나 별도의 데이터베이스는 필요하지 않습니다.

```sh
npm ci
npm run dev
```

[개발 서버](http://localhost:3000)에서 확인하고 아래 명령으로 배포용 빌드를 검사합니다.

```sh
npm run lint
npm run build
npx tsc --noEmit
npm start
```

## 내용과 자료 관리

- [lib/content.ts](lib/content.ts)에서 프로젝트 본문, 원본 자료 링크, 기술 역량과 학력을 수정합니다. 민원 시스템 자료는 저장소의 프로젝트 전환 전 커밋에 연결합니다.
- [components/projects.tsx](components/projects.tsx)에서 시연 영상, 판정 비교, 검색 결과와 표를 구성합니다. 측정값을 갱신하면 본문과 비교 그림을 함께 확인합니다.
- [components/network.tsx](components/network.tsx)와 [배경 그래프](public/projects/network.svg)가 첫 화면의 시연 데이터와 강조 경로를 구성합니다. 동영상은 재생 요청 시 불러옵니다.
- 글꼴은 Pretendard와 JetBrains Mono를 앱에 포함합니다. [공유 이미지](app/opengraph-image.tsx)는 빌드 시 생성합니다.
- [인쇄 스타일](app/print.css)은 A4 두 쪽에 맞춰져 있습니다. 본문 수정 후 Chrome에서 머리글과 바닥글을 끄고 배율 100%로 PDF를 저장해 [배포용 파일](public/projects/mingeon-lee-portfolio.pdf)을 갱신합니다.

## 배포

이 저장소의 `main` 브랜치가 기존 Vercel 프로젝트와 연결되어 있습니다. 배포 후 공개 주소에서 모바일 메뉴, 경로 추적, 영상 재생, 근거 링크와 PDF 다운로드를 확인합니다.
