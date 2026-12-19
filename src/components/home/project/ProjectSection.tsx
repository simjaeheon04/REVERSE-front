import { useState } from "react";
import { Link } from "react-router-dom";
import type { ClubProject, ProjectListItem } from "../../../services/projectAPI";
import useScrollReveal from "../../../hooks/useScrollReveal";
import { Header, Heading, Inner, Section, Status, type HomeAccent } from "../HomeSection.styles";
import laptop from "./art/main.svg";
import blocks from "./art/toy.svg";
import books from "./art/study.svg";
import * as S from "./ProjectSection.styles";

type ProjectSectionProps = {
  projects: ClubProject[];
  showcase: ProjectListItem[];
  isLoading: boolean;
  hasError: boolean;
};

type ActivityInfo = {
  art: string;
  accent: HomeAccent;
  description: string;
  to: string;
};

function activityInfo(name: string): ActivityInfo {
  if (/study|스터디/i.test(name)) {
    return { art: books, accent: "mint", to: "/study", description: "관심 있는 기술을 함께 공부하고 배운 내용을 나눠요." };
  }
  if (/toy|토이/i.test(name)) {
    return { art: blocks, accent: "coral", to: "/project", description: "작은 아이디어로 새로운 기술을 가볍게 실험해요." };
  }
  return {
    art: laptop,
    accent: "blue",
    to: "/project",
    description: /main|메인/i.test(name) ? "팀을 꾸려 기획부터 개발까지 하나의 서비스를 완성해요." : "",
  };
}

type ActivityCardProps = ActivityInfo & {
  title: string;
  photo?: string;
  order: number;
};

function ActivityCard({ title, art, accent, photo, description, to, order }: ActivityCardProps) {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();
  const [failedPhoto, setFailedPhoto] = useState<string>();
  const showPhoto = Boolean(photo && photo !== failedPhoto);

  return (
    <S.CardItem ref={ref} $revealed={isVisible} $order={order}>
      <S.CardLink to={to} $accent={accent} aria-label={`${title} 자세히 보기`}>
        <S.Frame>
          <S.Image
            src={showPhoto ? photo : art}
            $photo={showPhoto}
            alt=""
            loading="lazy"
            onError={showPhoto ? () => setFailedPhoto(photo) : undefined}
          />
        </S.Frame>
        <S.CardTitle>
          {title}
          <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M4 16 16 4M4 4h12v12" />
          </svg>
        </S.CardTitle>
        {description && <S.Description>{description}</S.Description>}
      </S.CardLink>
    </S.CardItem>
  );
}

export default function ProjectSection({ projects, showcase, isLoading, hasError }: ProjectSectionProps) {
  const featured = showcase.length > 0;
  const cards = featured
    ? showcase.map((item) => ({
        id: item.projectId,
        title: item.projectName,
        ...activityInfo(item.projectName),
        photo: item.photoUrl?.trim(),
        description: item.description || item.goal,
        to: `/project/${item.projectId}`,
      }))
    : [...projects].sort((a, b) => a.sortOrder - b.sortOrder).map((item) => ({
        id: item.projectId,
        title: item.projectName,
        photo: item.thumbnailUrl?.trim(),
        ...activityInfo(item.projectName),
      }));

  return (
    <Section id="project-intro" aria-labelledby="activities-title">
      <Inner>
        <Header>
          <Heading id="activities-title">Projects</Heading>
          <p>{featured ? "REVERSE 구성원들이 함께 만든 프로젝트입니다." : "REVERSE에서 함께하는 활동들을 소개합니다."}</p>
        </Header>
        {isLoading || cards.length === 0 ? (
          <Status role="status">
            {isLoading
              ? "활동 정보를 불러오는 중입니다."
              : hasError
                ? "활동 정보를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요."
                : "등록된 활동이 없습니다."}
          </Status>
        ) : (
          <S.Grid>
            {cards.map(({ id, ...card }, index) => (
              <ActivityCard key={id} {...card} order={index} />
            ))}
          </S.Grid>
        )}
        {featured && (
          <S.MoreLinks aria-label="활동 더보기">
            <Link to="/project">프로젝트 전체 보기 ↗</Link>
            <Link to="/study">스터디 보기 ↗</Link>
          </S.MoreLinks>
        )}
      </Inner>
    </Section>
  );
}
