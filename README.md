# 이민건 (Mingeon Lee) · AI 개발자 포트폴리오

외부 서버 없이 현장에서 동작하는 **온디바이스 LLM·RAG 시스템**을 만드는 동아대학교 AI학과 학생, 이민건의 포트폴리오 웹사이트입니다.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38BDF8?logo=tailwindcss&logoColor=white)

## ✨ 기술 스택

- **프레임워크**: Next.js 16 (App Router) · React 19 · TypeScript
- **스타일**: Tailwind CSS v4 (모던 다크 테마)
- **애니메이션**: Framer Motion (스크롤 리빌)
- **아이콘**: lucide-react + 커스텀 SVG
- **폰트**: Pretendard (본문) · JetBrains Mono (코드/라벨)
- **배포**: Vercel

## 📑 구성 섹션

`소개 · 기술 스택 · 프로젝트 · 마인크래프트(개발 원점) · 경력·활동 · 학력·자격증 · 연락처`

## 🚀 로컬 실행

```bash
npm install      # 의존성 설치
npm run dev      # 개발 서버 (http://localhost:3000)
npm run build    # 프로덕션 빌드
npm start        # 빌드된 결과물 실행
```

## ✏️ 내용 수정 방법

모든 콘텐츠는 **[`lib/content.ts`](lib/content.ts) 한 파일**에 모여 있습니다. 이 파일만 수정하면 사이트 내용이 바뀝니다.

- `profile` — 이름·소개·연락처
- `projects` — 프로젝트 목록
- `skillGroups` — 기술 스택
- `experiences` / `education` / `credentials` — 경력·학력·자격증
- `minecraft` — 마인크래프트 섹션 ⚠️ **아래 "할 일" 참고**

### ⚠️ 나중에 채울 부분 (마인크래프트)

`lib/content.ts`의 `minecraft.cards[].details` 배열이 비어 있으면 "추가 예정" 안내가 표시됩니다.
아래처럼 내용을 채우면 자동으로 목록이 나타납니다.

```ts
// 플러그인 개발 카드 예시
details: [
  "만든 플러그인: ○○○ (기능 한 줄 설명)",
  "사용 언어/API: Java + Spigot/Paper",
  "GitHub: https://github.com/...",
],
```

## ☁️ Vercel 배포

### 방법 A — GitHub 연동 (권장)

1. 이 코드를 GitHub 레포에 푸시합니다.
2. [vercel.com/new](https://vercel.com/new) 접속 → GitHub 레포 **Import**.
3. 별도 설정 없이 **Deploy** 클릭 (Next.js 자동 감지, 제로 설정).
4. 푸시할 때마다 자동 재배포됩니다.

### 방법 B — Vercel CLI

```bash
npm i -g vercel
vercel            # 최초 1회 로그인 + 프로젝트 연결
vercel --prod     # 프로덕션 배포
```

---

© 2026 이민건 (Mingeon Lee)
