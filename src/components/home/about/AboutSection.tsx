import { techStacks } from "./techStacks";
import useScrollReveal from "../../../hooks/useScrollReveal";
import type { ClubIntroResponse } from "../../../services/clubIntroApi";
import { Heading } from "../HomeSection.styles";
import ClubGallery from "./ClubGallery";
import * as S from "./AboutSection.styles";

export default function AboutSection({ banners }: { banners: ClubIntroResponse[] }) {
  const { ref, isVisible } = useScrollReveal();
  return (
    <S.Section id="club-intro" aria-labelledby="about-title">
      <S.Inner>
        <S.Introduction ref={ref} $revealed={isVisible}>
          <Heading id="about-title">About</Heading>
          <S.Description>
            <strong>REVERSE</strong>는 남서울대학교 컴퓨터소프트웨어학과의 개발 동아리입니다.
          </S.Description>
          <S.Description>
            전공에 관계없이 프로그래밍에 관심 있는 학생들이 모여 함께 공부하고 프로젝트를 만듭니다.
          </S.Description>
        </S.Introduction>
        <ClubGallery banners={banners} />
      </S.Inner>
      <S.StackArea>
        <S.Marquee>
          <S.Track>
            {[false, true].map((isDuplicate) => (
              <S.StackList
                key={String(isDuplicate)}
                $duplicate={isDuplicate}
                aria-hidden={isDuplicate || undefined}
                aria-label={isDuplicate ? undefined : "함께 배우는 기술 스택"}
              >
                {techStacks.map((stack) => (
                  <S.StackItem key={stack.name}>
                    <S.StackIcon src={stack.icon} alt="" aria-hidden="true" width={36} height={36} />
                    <span>{stack.name}</span>
                  </S.StackItem>
                ))}
              </S.StackList>
            ))}
          </S.Track>
        </S.Marquee>
      </S.StackArea>
    </S.Section>
  );
}
