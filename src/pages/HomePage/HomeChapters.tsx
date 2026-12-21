import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import * as S from "./HomePage.styles";

const chapters = [
  ["home-start", "홈"],
  ["club-intro", "About"],
  ["project-intro", "Projects"],
  ["activities", "Activities"],
  ["instagram", "Instagram"],
  ["recruitment", "모집 신청"],
] as const;

export default function HomeChapters() {
  const navigate = useNavigate();
  const [active, setActive] = useState<string>(chapters[0][0]);
  const progress = useRef<HTMLProgressElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const chapter = [...chapters].reverse().find(([id]) => {
        const element = document.getElementById(id);
        return element && element.getBoundingClientRect().top <= window.innerHeight * .4;
      });
      const end = document.getElementById("home-content-end")?.getBoundingClientRect().top ?? Infinity;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const atBottom = total > 0 && window.scrollY >= total - 1;
      const current = atBottom ? chapters[chapters.length - 1] : chapter;
      setActive(end < window.innerHeight * .4 ? "" : current?.[0] ?? chapters[0][0]);
      if (progress.current) {
        progress.current.value = total > 0 ? Math.min(1, Math.max(0, window.scrollY / total)) : 0;
      }
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(schedule);
    const home = document.getElementById("home-content");
    if (home) observer?.observe(home);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      observer?.disconnect();
    };
  }, []);

  return <>
    <S.ChapterProgress ref={progress} max={1} defaultValue={0} aria-label="홈 스크롤 진행률" />
    {active && <S.Chapters aria-label="홈 목차">
      {chapters.map(([id, label]) => (
        <S.ChapterLink key={id} href={`#${id}`} aria-label={label}
          aria-current={active === id ? "location" : undefined}
          onClick={(event) => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            const target = document.getElementById(id);
            if (!target) return;
            event.preventDefault();
            const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            target.scrollIntoView({ behavior: reduce ? "instant" : "smooth" });
            void navigate({ hash: id }, { replace: true, preventScrollReset: true });
          }}>
          <span aria-hidden="true">{label}</span>
        </S.ChapterLink>
      ))}
    </S.Chapters>}
  </>;
}
