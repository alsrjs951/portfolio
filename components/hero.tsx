import { ArrowDown, ArrowUpRight, Trophy } from "lucide-react";
import { profile } from "@/lib/content";
import { GithubIcon } from "./icons";
import { Network } from "./network";

export function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="intro-title">
      <div className="wrap hero-grid">
        <div className="intro">
          <h1 id="intro-title">
            {profile.name}
            <span lang="en">{profile.role}</span>
          </h1>
          <p className="print-contact">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <a href={profile.website}>
              {profile.website.replace("https://", "")}
            </a>
            <a href={profile.github}>
              {profile.github.replace("https://", "")}
            </a>
          </p>
          <p className="statement">
            지식그래프와 RAG로
            <br />
            업무용 AI를 만듭니다.
          </p>
          <p className="intro-body">
            문서가 잘못 연결되거나 검색에서 빠진 원인을 추적하고, 같은 조건에서
            수정 전후를 비교합니다.
          </p>
          <a className="award-link" href="#clue">
            <Trophy size={17} />
            제2회 트라이톤 AI 신뢰성 해커톤 최종 6위
            <ArrowDown size={15} />
          </a>
          <div className="actions">
            <a className="button primary" href="#projects">
              프로젝트 보기 <ArrowDown size={17} />
            </a>
            <a
              className="button"
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <GithubIcon size={17} /> GitHub <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
        <Network />
      </div>
    </section>
  );
}
