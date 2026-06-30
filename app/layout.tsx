import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-five-gold-43.vercel.app"),
  title: "이민건 (Mingeon Lee) · AI 개발자 포트폴리오",
  description:
    "외부 서버 없이 현장에서 동작하는 온디바이스 LLM·RAG 시스템을 만드는 동아대학교 AI학과 4학년 이민건의 포트폴리오. RAG 검색 파이프라인, 정보 검색(IR), 온디바이스 AI.",
  keywords: [
    "이민건",
    "Mingeon Lee",
    "AI 개발자",
    "RAG",
    "온디바이스 AI",
    "On-device AI",
    "LLM",
    "Retrieval",
    "정보 검색",
    "동아대학교",
    "AI학과",
    "포트폴리오",
  ],
  authors: [{ name: "이민건 (Mingeon Lee)" }],
  creator: "이민건 (Mingeon Lee)",
  openGraph: {
    title: "이민건 (Mingeon Lee) · AI 개발자 포트폴리오",
    description:
      "외부 서버 없이 현장에서 동작하는 온디바이스 LLM·RAG 시스템을 만드는 AI 개발자, 이민건의 포트폴리오.",
    url: "https://portfolio-five-gold-43.vercel.app",
    type: "website",
    locale: "ko_KR",
    siteName: "Mingeon Lee Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "이민건 (Mingeon Lee) · AI 개발자 포트폴리오",
    description:
      "외부 서버 없이 현장에서 동작하는 온디바이스 LLM·RAG 시스템을 만드는 AI 개발자, 이민건의 포트폴리오.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendard-dynamic-subset.min.css"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&display=swap"
        />
      </head>
      <body className="min-h-screen bg-bg font-sans text-fg antialiased">
        {children}
      </body>
    </html>
  );
}
