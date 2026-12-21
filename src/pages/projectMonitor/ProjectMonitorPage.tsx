import { AxiosError } from "axios";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import * as S from "./ProjectMonitorPage.styles";
import {
  deleteProjectPost,
  getProjects,
  type ProjectListItem,
  type ProjectListPage,
} from "../../services/projectAPI";

const PAGE_SIZE = 10;

const initialPage: ProjectListPage = {
  content: [],
  pageNumber: 0,
  pageSize: PAGE_SIZE,
  totalPages: 0,
  totalElements: 0,
  last: true,
};

const getApiErrorMessage = (error: unknown, fallback: string) => {
  if (error instanceof AxiosError) {
    const responseData = error.response?.data;

    if (responseData && typeof responseData === "object") {
      const message = (responseData as { message?: unknown }).message;
      if (typeof message === "string" && message.trim()) {
        return message;
      }
    }
  }

  return fallback;
};

const getSafeText = (value: unknown, fallback: string) =>
  typeof value === "string" && value.trim() ? value : fallback;

export default function ProjectMonitorPage() {
  const [projectPage, setProjectPage] = useState<ProjectListPage>(initialPage);
  const [page, setPage] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [processingId, setProcessingId] = useState<number | null>(null);
  const [message, setMessage] = useState<{ text: string; type: "success" | "error" } | null>(null);

  const canMovePrevious = page > 0;
  const canMoveNext = projectPage.totalPages > 0 && page < projectPage.totalPages - 1;

  const pageNumbers = useMemo(() => {
    if (projectPage.totalPages <= 1) {
      return [0];
    }

    const pages = new Set([0, page - 1, page, page + 1, projectPage.totalPages - 1]);
    return Array.from(pages)
      .filter((pageNumber) => pageNumber >= 0 && pageNumber < projectPage.totalPages)
      .sort((a, b) => a - b);
  }, [page, projectPage.totalPages]);

  const loadProjects = useCallback(async () => {
    try {
      setIsLoading(true);
      setMessage(null);
      const result = await getProjects({ page, size: PAGE_SIZE, sort: "projectId,desc" });
      setProjectPage(result);
    } catch (error) {
      console.error("[admin/project] list failed", error);
      setProjectPage({ ...initialPage, pageNumber: page });
      setMessage({
        text: getApiErrorMessage(error, "프로젝트 목록을 불러오지 못했습니다."),
        type: "error",
      });
    } finally {
      setIsLoading(false);
    }
  }, [page]);

  useEffect(() => {
    void loadProjects();
  }, [loadProjects]);

  const handleDeleteProject = async (project: ProjectListItem) => {
    if (!window.confirm(`'${project.projectName}' 프로젝트를 삭제할까요?`)) {
      return;
    }

    try {
      setProcessingId(project.projectId);
      setMessage(null);
      const result = await deleteProjectPost(project.projectId);
      if (!result.success) {
        setMessage({ text: result.message || "프로젝트를 삭제하지 못했습니다.", type: "error" });
        return;
      }
      if (projectPage.content.length === 1 && page > 0) {
        setPage(page - 1);
      } else {
        await loadProjects();
      }
    } catch (error) {
      console.error("[admin/project] delete failed", error);
      setMessage({
        text: getApiErrorMessage(error, "프로젝트 삭제 처리에 실패했습니다."),
        type: "error",
      });
    } finally {
      setProcessingId(null);
    }
  };

  return (
    <S.Page>
      <S.Shell>
        <S.Header>
          <S.Eyebrow>PROJECT ADMIN</S.Eyebrow>
          <S.Title>프로젝트 갤러리 관리</S.Title>
          <S.Description>
            프로젝트 갤러리에 공개할 이미지와 소개, 만든 사람을 관리합니다.
          </S.Description>
        </S.Header>

        <S.Card>
          <S.Toolbar>
            <div>
              <S.CardTitle>전체 프로젝트 목록</S.CardTitle>
              <S.CardText>
                총 {projectPage.totalElements}개 · {projectPage.pageNumber + 1} / {Math.max(projectPage.totalPages, 1)} 페이지
              </S.CardText>
            </div>
            <S.ButtonRow>
              <S.SecondaryButton type="button" onClick={() => void loadProjects()} disabled={isLoading}>
                {isLoading ? "불러오는 중..." : "새로고침"}
              </S.SecondaryButton>
              <S.PrimaryButton as={Link} to="/admin/project/write">프로젝트 작성</S.PrimaryButton>
            </S.ButtonRow>
          </S.Toolbar>

          {message ? <S.StatusText $error={message.type === "error"}>{message.text}</S.StatusText> : null}

          <S.ProjectTable>
            <thead>
              <tr>
                <th>ID</th>
                <th>프로젝트명</th>
                <th>만든 사람</th>
                <th>관리</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan={4}>프로젝트 목록을 불러오는 중입니다.</td>
                </tr>
              ) : projectPage.content.length === 0 ? (
                <tr>
                  <td colSpan={4}>등록된 프로젝트가 없습니다.</td>
                </tr>
              ) : (
                projectPage.content.map((project) => {
                  const isProcessing = processingId === project.projectId;

                  return (
                    <tr key={project.projectId}>
                      <td>{project.projectId}</td>
                      <td>
                        <S.ProjectName>{getSafeText(project.projectName, "제목 없음")}</S.ProjectName>
                        <S.ProjectDescription>{getSafeText(project.description, "설명 없음")}</S.ProjectDescription>
                      </td>
                      <td>{project.makers.join(", ") || "—"}</td>
                      <td>
                        <S.ActionGroup>
                          <S.SecondaryButton as={Link} to={`/admin/project/${project.projectId}/edit`}>
                            수정
                          </S.SecondaryButton>
                          <S.DangerButton
                            type="button"
                            onClick={() => void handleDeleteProject(project)}
                            disabled={processingId !== null}
                          >
                            {isProcessing ? "삭제 중…" : "삭제"}
                          </S.DangerButton>
                        </S.ActionGroup>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </S.ProjectTable>

          {projectPage.totalPages > 1 ? (
            <S.Pagination>
              <S.SecondaryButton
                type="button"
                disabled={!canMovePrevious || isLoading}
                onClick={() => setPage((prev) => Math.max(prev - 1, 0))}
              >
                이전
              </S.SecondaryButton>
              {pageNumbers.map((pageNumber, index) => {
                const previousPage = pageNumbers[index - 1];
                const shouldRenderDots = previousPage !== undefined && pageNumber - previousPage > 1;

                return (
                  <S.PageGroup key={pageNumber}>
                    {shouldRenderDots ? <S.PageDots>...</S.PageDots> : null}
                    <S.PageButton
                      type="button"
                      $active={pageNumber === page}
                      onClick={() => setPage(pageNumber)}
                      disabled={isLoading}
                    >
                      {pageNumber + 1}
                    </S.PageButton>
                  </S.PageGroup>
                );
              })}
              <S.SecondaryButton
                type="button"
                disabled={!canMoveNext || isLoading}
                onClick={() => setPage((prev) => Math.min(prev + 1, projectPage.totalPages - 1))}
              >
                다음
              </S.SecondaryButton>
            </S.Pagination>
          ) : null}
        </S.Card>
      </S.Shell>
    </S.Page>
  );
}

