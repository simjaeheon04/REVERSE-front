import HeroWordmark from "./HeroWordmark";
import HeroKeypad from "./HeroKeypad";
import * as S from "./HeroSection.styles";

export default function HeroSection() {
  return (
    <S.Section id="home-start" aria-label="REVERSE 소개">
      <S.Inner>
        <HeroWordmark />
        <HeroKeypad />
        <S.Scroll href="#club-intro" aria-label="동아리 소개로 이동">
          <svg viewBox="0 0 16 20" width="16" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M8 1v16m-6-6 6 6 6-6" />
          </svg>
          Scroll down
        </S.Scroll>
      </S.Inner>
    </S.Section>
  );
}
