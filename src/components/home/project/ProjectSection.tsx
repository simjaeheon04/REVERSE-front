import { useRef, useState } from "react";
import type { ShowcaseProject } from "../../../hooks/useHomeContent";
import { Heading, Inner, Section, Status } from "../HomeSection.styles";
import fallbackImage from "./art/main.svg";
import * as S from "./ProjectSection.styles";

type ProjectSectionProps = {
  showcase: ShowcaseProject[];
  isLoading: boolean;
  hasError: boolean;
};

function ProjectItem({ project }: { project: ShowcaseProject }) {
  const preview = useRef<HTMLDialogElement>(null);
  const [failedImage, setFailedImage] = useState<string>();
  const photo = project.photoUrl.trim();
  const image = photo && photo !== failedImage ? photo : fallbackImage;
  const content = (
    <>
      <S.Frame>
        <img src={image} alt="" loading="lazy" onError={() => setFailedImage(photo)} />
      </S.Frame>
      <S.Title>
        <strong>{project.projectName}</strong>
        {project.platform && <small>{project.platform}</small>}
      </S.Title>
      <S.Description>{project.description.trim() || project.goal}</S.Description>
    </>
  );

  if (project.projectId !== null) {
    return <S.ProjectLink to={`/project/${project.projectId}`}>{content}</S.ProjectLink>;
  }

  return (
    <>
      <S.PreviewButton type="button" aria-haspopup="dialog" onClick={() => preview.current?.showModal()}>
        {content}
      </S.PreviewButton>
      <S.Preview ref={preview} aria-label={project.projectName}>
        <img src={image} alt={`${project.projectName} 화면`} loading="lazy" />
        <div>
          <h3>{project.projectName}</h3>
          <p>{project.goal}</p>
          <form method="dialog"><button type="submit">닫기</button></form>
        </div>
      </S.Preview>
    </>
  );
}

export default function ProjectSection({ showcase, isLoading, hasError }: ProjectSectionProps) {
  return (
    <Section id="project-intro" aria-labelledby="projects-title">
      <Inner>
        <S.Header>
          <Heading id="projects-title">Projects</Heading>
          <S.AllLink to="/project">전체 보기 <span aria-hidden="true">↗</span></S.AllLink>
        </S.Header>
        {isLoading || !showcase.length ? (
          <Status role="status">
            {isLoading ? "프로젝트를 불러오는 중입니다."
              : hasError ? "프로젝트를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요."
                : "아직 공개된 종료 프로젝트가 없습니다."}
          </Status>
        ) : (
          <S.Gallery>
            {showcase.map((project) => (
              <li key={project.projectId ?? project.projectName}>
                <ProjectItem project={project} />
              </li>
            ))}
          </S.Gallery>
        )}
      </Inner>
    </Section>
  );
}
