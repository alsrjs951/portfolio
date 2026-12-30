import type { Metadata } from "next";
import { profile } from "@/lib/content";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import "./print.css";

const title = `${profile.name} (${profile.nameEn}) · AI 개발자 포트폴리오`;
const description = `${profile.summary} AsterGraph, 트라이톤 6위 CLUE, AI 민원 처리 시스템의 담당 업무와 실험 결과를 소개합니다.`;

export const metadata: Metadata = {
  metadataBase: new URL(profile.website),
  alternates: { canonical: "/" },
  title,
  description,
  authors: [{ name: profile.name }],
  openGraph: {
    title,
    description,
    type: "website",
    locale: "ko_KR",
    siteName: "Mingeon Lee Portfolio",
    url: "/",
  },
  twitter: { card: "summary_large_image", title, description },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
