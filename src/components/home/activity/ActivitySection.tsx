import { useState } from "react";
import studyPhoto from "../../../assets/images/project-study.jpg";
import toyPhoto from "../../../assets/images/project-toy.jpg";
import mainPhoto from "../../../assets/images/project-main.jpg";
import { useActivityPhotos } from "../../../hooks/useActivityPhotos";
import { Header, Heading, Inner, Section } from "../HomeSection.styles";
import * as S from "./ActivitySection.styles";

const activities = [
  {
    title: "메인 프로젝트",
    name: /main|메인/i,
    photo: mainPhoto,
    headline: "기획부터 개발까지, 한 팀으로",
    description: "해결하고 싶은 문제를 찾고 역할을 나눠요. 화면과 서버를 연결하고 테스트하며 하나의 서비스를 완성해요.",
  },
  {
    title: "토이 프로젝트",
    name: /toy|토이/i,
    photo: toyPhoto,
    headline: "작은 아이디어를 직접 만들어 봐요",
    description: "써 보고 싶었던 기술로 작은 기능 하나부터 만들어요. 팀원들과 코드를 합치며 협업을 익혀요.",
  },
  {
    title: "스터디",
    name: /study|스터디/i,
    photo: studyPhoto,
    headline: "궁금한 기술을 함께 파고들어요",
    description: "관심사가 비슷한 부원들과 주제를 정하고, 직접 써 본 코드와 막혔던 부분을 서로 나눠요.",
  },
];

export default function ActivitySection() {
  const [selected, setSelected] = useState(0);
  const getPhoto = useActivityPhotos();

  return (
    <Section id="activities" aria-labelledby="activities-title">
      <Inner>
        <Header>
          <Heading id="activities-title">Activities</Heading>
        </Header>
        <S.Panels>
          {activities.map(({ title, name, photo, headline, description }, index) => {
            const open = selected === index;
            return (
              <S.Panel
                key={title}
                type="button"
                aria-expanded={open}
                aria-label={title}
                aria-describedby={open ? `activity-${index}` : undefined}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") setSelected(index);
                }}
                onFocus={(event) => {
                  if (event.currentTarget.matches(":focus-visible")) setSelected(index);
                }}
                onClick={() => setSelected(index)}
              >
                <img
                  src={getPhoto(name) || photo}
                  alt=""
                  loading="lazy"
                  onError={({ currentTarget }) => {
                    if (currentTarget.getAttribute("src") !== photo) currentTarget.src = photo;
                  }}
                />
                <S.Label aria-hidden="true">{title}</S.Label>
                <S.Details id={`activity-${index}`} aria-hidden={!open}>
                  <span>{title}</span>
                  <strong>{headline}</strong>
                  {description}
                </S.Details>
              </S.Panel>
            );
          })}
        </S.Panels>
      </Inner>
    </Section>
  );
}
