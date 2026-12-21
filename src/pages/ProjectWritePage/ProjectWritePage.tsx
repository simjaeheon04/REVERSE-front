import { Link, Navigate, useParams } from "react-router-dom";
import { ProjectCard } from "../../components/project/ProjectDialog";
import { useProjectDetail } from "../../hooks/useProjectDetail";
import type { ProjectContent } from "../../services/projectAPI";
import { useProjectEditor } from "./useProjectEditor";
import * as S from "./ProjectWritePage.styles";

function ProjectEditor({ initial, projectId }: { initial: ProjectContent; projectId?: string }) {
  const editor = useProjectEditor(initial, projectId);
  const { project, saving } = editor;
  return (
    <S.Page>
      <S.Title>프로젝트 {projectId ? "수정" : "작성"}</S.Title>
      <S.Columns>
        <form onSubmit={editor.submit} aria-busy={saving}>
          <S.Fields disabled={saving}>
            <div>
              <label htmlFor="project-image">대표 이미지</label>
              <S.Upload>
                <label>
                  <input id="project-image" type="file" accept="image/*"
                    onChange={(event) => {
                      const file = event.target.files?.[0];
                      if (file) editor.selectCover(file);
                      event.target.value = "";
                    }} />
                  {project.photoUrl ? "이미지 변경" : "이미지 선택"}
                </label>
                <span>{editor.fileName || (project.photoUrl ? "등록된 이미지" : "가로형 이미지 권장")}</span>
                {project.photoUrl && (
                  <button type="button" onClick={() => editor.selectCover()}>삭제</button>
                )}
              </S.Upload>
            </div>
            <div>
              <label htmlFor="project-name">프로젝트 제목 <small>{editor.title.length} / 100</small></label>
              <input id="project-name" value={editor.title} maxLength={100} required
                placeholder="프로젝트 이름을 입력해 주세요"
                onChange={(event) => editor.setTitle(event.target.value)} />
            </div>
            <div>
              <label htmlFor="project-description">프로젝트 소개</label>
              <textarea id="project-description" rows={5} value={editor.description} required
                placeholder="어떤 프로젝트인지 소개해 주세요"
                onChange={(event) => editor.setDescription(event.target.value)} />
            </div>
            <div>
              <label htmlFor="project-makers">만든 사람들</label>
              <textarea id="project-makers" rows={2} value={editor.names}
                placeholder="이름을 쉼표나 줄바꿈으로 구분해 주세요"
                onChange={(event) => editor.setNames(event.target.value)} />
            </div>
            {editor.error && <S.ErrorText role="alert">{editor.error}</S.ErrorText>}
            <S.Actions>
              <S.Back to="/admin/project-monitoring">취소</S.Back>
              <button type="submit">{saving ? "저장 중…" : projectId ? "수정 저장" : "등록하기"}</button>
            </S.Actions>
          </S.Fields>
        </form>
        <S.Preview aria-label="미리보기">
          <h2>미리보기</h2>
          <ProjectCard project={{
            ...project,
            projectName: project.projectName || "프로젝트 제목",
            description: project.description || "프로젝트 소개가 여기에 표시됩니다.",
          }} />
        </S.Preview>
      </S.Columns>
    </S.Page>
  );
}

export default function ProjectWritePage() {
  return <ProjectEditor initial={{ projectName: "", photoUrl: "", description: "", makers: [] }} />;
}

function EditProject({ id }: { id: string }) {
  const detail = useProjectDetail(id);
  if (detail.status !== "ready") {
    return (
      <S.Page>
        <p role="status">{detail.status === "loading" ? "불러오는 중입니다." : "프로젝트를 불러오지 못했습니다."}</p>
        <Link to="/admin/project-monitoring">목록으로</Link>
      </S.Page>
    );
  }
  return <ProjectEditor initial={detail.project} projectId={id} />;
}

export function ProjectEditPage() {
  const { projectId } = useParams();
  return projectId && /^[1-9]\d*$/.test(projectId)
    ? <EditProject key={projectId} id={projectId} />
    : <Navigate replace to="/admin/project-monitoring" />;
}
