import { ArrowUp, ArrowUpRight, FileDown, Mail } from "lucide-react";
import { profile } from "@/lib/content";
import { GithubIcon } from "./icons";

export function Contact() {
  return (
    <footer id="contact">
      <div className="wrap">
        <div className="contact-row">
          <div>
            <h2>연락처</h2>
            <p>AI 연구개발과 서비스 개발 직무를 희망합니다.</p>
          </div>
          <div className="actions">
            <a href={`mailto:${profile.email}`} className="button primary">
              <Mail size={17} />
              {profile.email}
            </a>
            <a
              href={profile.github}
              className="button"
              target="_blank"
              rel="noopener noreferrer"
            >
              <GithubIcon /> GitHub <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
        <div className="colophon">
          <span>
            © 2026 {profile.name} · {profile.nameEn}
          </span>
          <a
            className="text-link"
            href="/projects/mingeon-lee-portfolio.pdf"
            download="이민건-포트폴리오.pdf"
          >
            <FileDown size={16} /> 포트폴리오 PDF 받기
          </a>
          <a href="#home">
            맨 위로 <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
