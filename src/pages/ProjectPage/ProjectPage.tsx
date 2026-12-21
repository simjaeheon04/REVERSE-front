import { useEffect, useState } from "react";
import Footer from "../../components/common/footer/Footer";
import ProjectGallery from "./ProjectGallery";
import * as S from "./ProjectPage.styles";

export default function ProjectPage() {
  const [search, setSearch] = useState("");
  const [keyword, setKeyword] = useState("");

  useEffect(() => {
    const timer = window.setTimeout(() => setKeyword(search.trim()), 300);
    return () => window.clearTimeout(timer);
  }, [search]);

  return (
    <>
      <S.Page>
        <S.Intro>
          <S.Title>Projects</S.Title>
          <S.Filters role="search" onSubmit={(event) => {
            event.preventDefault();
            setKeyword(search.trim());
          }}>
            <S.Search>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                <circle cx="10.5" cy="10.5" r="6.8" /><path d="m16 16 5 5" />
              </svg>
              <input type="search" placeholder="프로젝트 검색" aria-label="프로젝트 검색"
                value={search} onChange={(event) => setSearch(event.target.value)} />
            </S.Search>
          </S.Filters>
        </S.Intro>
        <ProjectGallery key={keyword} keyword={keyword} />
      </S.Page>
      <Footer />
    </>
  );
}
