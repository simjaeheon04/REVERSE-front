import HeroWordmark from "./HeroWordmark";
import HeroKeypad from "./HeroKeypad";
import * as S from "./HeroSection.styles";

export default function HeroSection() {
  return (
    <S.Section id="home-start" aria-label="REVERSE 소개">
      <S.Inner>
        <HeroWordmark />
        <HeroKeypad />
      </S.Inner>
    </S.Section>
  );
}
