import { Navigate, useParams } from "react-router-dom";
import Footer from "../../components/common/footer/Footer";
import { ProjectCard } from "../../components/project/ProjectDialog";
import { useProjectDetail } from "../../hooks/useProjectDetail";
import * as S from "./ProjectDetailPage.styles";

function ProjectDetail({ id }: { id: string }) {
  const detail = useProjectDetail(id);
  return (
    <S.Page>
      <S.Back to="/project">← 프로젝트 목록</S.Back>
      {detail.status === "ready" ? (
        <ProjectCard project={detail.project} />
      ) : (
        <p role="status">{detail.status === "loading" ? "불러오는 중입니다." : "프로젝트를 불러오지 못했습니다."}</p>
      )}
    </S.Page>
  );
}

export default function ProjectDetailPage() {
  const { projectId } = useParams();
  if (!projectId || !/^[1-9]\d*$/.test(projectId)) return <Navigate replace to="/project" />;

  return (
    <>
      <ProjectDetail id={projectId} />
      <Footer />
    </>
  );
}
