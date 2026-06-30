import { Mail } from "lucide-react";
import { profile } from "@/lib/content";
import { GithubIcon } from "./icons";

export function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-center sm:flex-row sm:text-left">
        <p className="font-mono text-xs text-fg-subtle">
          © 2026 {profile.name} ({profile.nameEn})
        </p>
        <p className="order-last text-xs text-fg-subtle sm:order-none">
          Built with Next.js · Tailwind CSS · Deployed on Vercel
        </p>
        <div className="flex items-center gap-2">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="grid h-9 w-9 place-items-center rounded-lg border border-line text-fg-muted transition-colors hover:bg-white/5 hover:text-fg"
          >
            <GithubIcon size={16} />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="이메일"
            className="grid h-9 w-9 place-items-center rounded-lg border border-line text-fg-muted transition-colors hover:bg-white/5 hover:text-fg"
          >
            <Mail size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
