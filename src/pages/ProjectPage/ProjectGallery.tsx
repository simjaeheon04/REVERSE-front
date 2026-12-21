import { useState } from "react";
import ProjectDialog from "../../components/project/ProjectDialog";
import fallbackImage from "../../assets/images/project-main.jpg";
import type { ShowcaseProject } from "../../hooks/useHomeContent";
import { useGalleryDrag } from "./useGalleryDrag";
import { useGalleryMotion } from "./useGalleryMotion";
import { useProjectGallery } from "./useProjectGallery";
import * as S from "./ProjectPage.styles";

function Cover({ project }: { project: ShowcaseProject }) {
  const [failed, setFailed] = useState(false);
  return (
    <S.Frame>
      <img src={(!failed && project.photoUrl.trim()) || fallbackImage} alt=""
        draggable={false} onError={() => setFailed(true)} />
    </S.Frame>
  );
}

export default function ProjectGallery({ keyword }: { keyword: string }) {
  const { current, slots, count, radius, loading, failed, move, retry } = useProjectGallery(keyword);
  const selected = slots.find(({ offset }) => offset === 0)?.project;

  const { gallery, dialog } = useGalleryMotion(selected ? count : 0, current, move);
  const drag = useGalleryDrag(move);

  if (!selected) {
    return (
      <S.Message role="status">
        {failed ? <>프로젝트를 불러오지 못했습니다.<button type="button" onClick={retry}>다시 시도</button></>
          : loading ? "프로젝트를 불러오는 중입니다."
            : keyword ? "검색 결과가 없습니다." : "아직 등록된 프로젝트가 없습니다."}
      </S.Message>
    );
  }

  return (
    <>
      <S.Gallery ref={gallery} tabIndex={0} aria-label="프로젝트" aria-keyshortcuts="ArrowLeft ArrowRight" aria-roledescription="캐러셀"
        onKeyDown={(event) => {
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
          event.preventDefault();
          if (event.target === gallery.current?.querySelector("[aria-current]")) {
            gallery.current?.focus({ preventScroll: true });
          }
          move(event.key === "ArrowRight" ? 1 : -1);
        }}>
        <S.Stage {...(count > 1 ? drag : {})}>
          {slots.map(({ project, key, offset }) => {
            const active = offset === 0;
            const hidden = Math.abs(offset) > radius;
            return (
              <S.Card key={key} type="button" $offset={offset} $hidden={hidden}
                tabIndex={active ? 0 : -1} aria-hidden={hidden} aria-current={active || undefined}
                aria-label={project.projectName + (active ? " 상세 보기" : " 선택")}
                aria-haspopup={active ? "dialog" : undefined}
                onClick={() => active ? dialog.current?.showModal() : move(offset)}>
                <Cover project={project} />
                <S.Name>{project.projectName}</S.Name>
                <S.Description>{project.description.trim() || project.goal}</S.Description>
              </S.Card>
            );
          })}
        </S.Stage>
        <S.SrOnly aria-live="off">{current + 1} / {count} {selected.projectName}</S.SrOnly>
        {failed && <S.Retry type="button" onClick={retry}>추가 프로젝트 다시 불러오기</S.Retry>}
      </S.Gallery>
      <ProjectDialog ref={dialog} project={selected} />
    </>
  );
}
