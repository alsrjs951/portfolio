"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { profile } from "@/lib/content";

const links = [
  { id: "home", label: "홈" },
  { id: "projects", label: "프로젝트" },
  { id: "skills", label: "기술 역량" },
  { id: "about", label: "소개·학력" },
];

export function Nav() {
  const [current, setCurrent] = useState("home");
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const navigation = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sections = [...links, { id: "contact" }]
      .map(({ id }) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    function update() {
      const atEnd =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 1;
      const visible = sections.filter(
        (section) =>
          section.getBoundingClientRect().top <= window.innerHeight * 0.32,
      );
      // On taller screens the last section may never reach the scroll threshold.
      const target =
        atEnd &&
        sections.find(
          (section) =>
            location.hash === `#${section.id}` &&
            section.getBoundingClientRect().top >= 0,
        );
      setCurrent(target ? target.id : (visible.at(-1)?.id ?? "home"));
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("hashchange", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("hashchange", update);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 761px)");
    const close = () => setOpen(false);
    function dismissOutside(event: Event) {
      if (
        event.target instanceof Node &&
        !header.current?.contains(event.target)
      )
        close();
    }
    navigation.current?.querySelector("a")?.focus({ preventScroll: true });
    document.addEventListener("pointerdown", dismissOutside);
    document.addEventListener("focusin", dismissOutside);
    desktop.addEventListener("change", close);
    return () => {
      document.removeEventListener("pointerdown", dismissOutside);
      document.removeEventListener("focusin", dismissOutside);
      desktop.removeEventListener("change", close);
    };
  }, [open]);

  return (
    <header
      className="masthead"
      ref={header}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <nav className="wrap navbar" aria-label="주요 메뉴">
        <a href="#home" className="brand" onClick={() => setOpen(false)}>
          <span className="monogram" aria-hidden="true">
            ML
          </span>
          {profile.nameEn}
        </a>
        <div
          id="navigation"
          ref={navigation}
          className="nav-links"
          data-open={open}
        >
          {links.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setOpen(false)}
              aria-current={current === id ? "location" : undefined}
            >
              {label}
            </a>
          ))}
        </div>
        <a
          className="button nav-contact"
          href="#contact"
          onClick={() => setOpen(false)}
          aria-current={current === "contact" ? "location" : undefined}
        >
          연락하기 <ArrowUpRight size={16} aria-hidden="true" />
        </a>
        <button
          className="menu-toggle"
          type="button"
          ref={menuButton}
          onClick={() => setOpen(!open)}
          aria-controls="navigation"
          aria-expanded={open}
          aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>
    </header>
  );
}
