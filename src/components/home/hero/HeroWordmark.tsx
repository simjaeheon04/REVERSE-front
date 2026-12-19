import * as S from "./HeroWordmark.styles";

export default function HeroWordmark() {
  return (
    <S.Content>
      <S.Kicker>
        <svg width="22" height="18" viewBox="0 0 22 18" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
          <path d="m1 3 6 6-6 6m9 0h11" />
        </svg>
        Developer Club
      </S.Kicker>
      <S.Title>REVERSE</S.Title>
      <S.Subtitle>남서울대학교 컴퓨터소프트웨어학과 동아리</S.Subtitle>
      <S.Actions>
        <S.Explore href="#project-intro">
          프로젝트 보기
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path d="M8 2v12m-5-5 5 5 5-5" />
          </svg>
        </S.Explore>
        <S.Recruit to="/recruit">
          모집 안내
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path d="M3 13 13 3M4 3h9v9" />
          </svg>
        </S.Recruit>
      </S.Actions>
    </S.Content>
  );
}
