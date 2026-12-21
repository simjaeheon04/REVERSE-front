import { useState } from "react";
import { instagramUrl } from "../../../constants/clubContact";
import { Heading, Inner, Section } from "../HomeSection.styles";
import * as S from "./InstagramSection.styles";

// Public covers are stored by post ID because Instagram's image URLs expire.
const posts = [
  { id: "DhICI-WE2Yp", title: "프로젝트 최종 발표" },
  { id: "DhANEklABuD", title: "Next Geumsan AI 해커톤" },
  { id: "DgWdCYck86B", title: "NSU Startup Stage" },
  { id: "DgCgIKaE4OU", title: "AI 창직 미래직업 아이디어 해커톤" },
  { id: "DfoznXok4ms", title: "프로젝트 중간 발표" },
  { id: "DeD5DovE5X-", title: "REVERSE MT" },
].map(({ id, title }) => ({
  href: `${instagramUrl}p/${id}/`,
  cover: new URL(`./covers/${id}.jpg`, import.meta.url).href,
  title,
}));

export default function InstagramSection() {
  const [paused, setPaused] = useState(false);
  return (
    <Section id="instagram" aria-labelledby="instagram-title">
      <Inner>
        <S.Header>
          <Heading id="instagram-title">Instagram</Heading>
          <S.Actions>
            <a href={instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="REVERSE 인스타그램 더 보기 (새 탭)">
              <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
              <span>@nsu_reverse</span> <span aria-hidden="true">↗</span>
            </a>
            <button
              type="button"
              onClick={() => setPaused(!paused)}
              aria-label={paused ? "인스타그램 자동 이동 재생" : "인스타그램 자동 이동 일시정지"}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="currentColor" d={paused ? "M7 4v16l13-8Z" : "M6 5h4v14H6zM14 5h4v14h-4z"} />
              </svg>
            </button>
          </S.Actions>
        </S.Header>
        <S.Feed>
          <S.Track $paused={paused}>
            {["original", "copy", "overflow"].map((group) => (
              <S.Group key={group} aria-hidden={group !== "original" || undefined}>
                {posts.map(({ href, title, cover }) => (
                  <S.Post
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={group !== "original" ? -1 : undefined}
                    aria-label={`${title} 인스타그램 게시물 (새 탭)`}
                  >
                    <img src={cover} width="512" height="640" alt="" loading="lazy" />
                    <span>{title} ↗</span>
                  </S.Post>
                ))}
              </S.Group>
            ))}
          </S.Track>
        </S.Feed>
      </Inner>
    </Section>
  );
}
