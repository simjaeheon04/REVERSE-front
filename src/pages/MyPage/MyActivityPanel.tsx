import { useState } from "react";
import { useMyPageActivities } from "../../hooks/useMyPageActivities";
import type { MyActivityTab } from "../../services/myPageActivityApi";
import * as S from "./MyPage.styles";

const PAGE_SIZE = 8;
const labels: Record<MyActivityTab, { title: string; empty: string }> = {
  votes: { title: "내가 만든 투표", empty: "아직 만든 투표가 없습니다." },
  posts: { title: "내가 쓴 게시글", empty: "아직 작성한 게시글이 없습니다." },
  projects: { title: "내가 개설한 프로젝트", empty: "아직 개설한 프로젝트가 없습니다." },
  studies: { title: "내가 개설한 스터디", empty: "아직 개설한 스터디가 없습니다." },
};

function formatDate(value?: string) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("ko-KR", { year: "numeric", month: "2-digit", day: "2-digit" }).format(date);
}

export default function MyActivityPanel({ tab, userId }: { tab: MyActivityTab; userId: string | null }) {
  const { status, items, reload } = useMyPageActivities(tab, userId);
  const [page, setPage] = useState(0);
  const totalPages = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages - 1);
  const visibleItems = items.slice(currentPage * PAGE_SIZE, (currentPage + 1) * PAGE_SIZE);

  return (
    <>
      <S.ListHeader>
        <S.SectionTitle>{labels[tab].title}</S.SectionTitle>
        {status === "success" && <S.ListCount>{items.length}개</S.ListCount>}
      </S.ListHeader>
      {status === "loading" ? <S.EmptyState role="status">목록을 불러오는 중입니다.</S.EmptyState>
        : status === "error" ? (
          <S.EmptyState role="alert">
            <p>목록을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.</p>
            <S.OutlineButton type="button" onClick={reload}>다시 시도</S.OutlineButton>
          </S.EmptyState>
        ) : items.length === 0 ? <S.EmptyState>{labels[tab].empty}</S.EmptyState> : (
          <>
            <S.ActivityList>
              {visibleItems.map((item) => (
                <S.ActivityRow key={item.id}>
                  <S.ActivityInfo>
                    <S.ActivityTitle>{item.title}</S.ActivityTitle>
                    <S.ActivityDescription>{item.description}</S.ActivityDescription>
                  </S.ActivityInfo>
                  <S.ActivityMeta>
                    {item.status && <S.ActivityStatus>{item.status}</S.ActivityStatus>}
                    {formatDate(item.date) && <S.ActivityDate>{formatDate(item.date)}</S.ActivityDate>}
                  </S.ActivityMeta>
                </S.ActivityRow>
              ))}
            </S.ActivityList>
            {totalPages > 1 && (
              <S.Pagination aria-label="활동 목록 페이지">
                <S.OutlineButton type="button" disabled={currentPage === 0} onClick={() => setPage(currentPage - 1)}>이전</S.OutlineButton>
                <S.Note role="status">{currentPage + 1} / {totalPages}</S.Note>
                <S.OutlineButton type="button" disabled={currentPage >= totalPages - 1} onClick={() => setPage(currentPage + 1)}>다음</S.OutlineButton>
              </S.Pagination>
            )}
          </>
        )}
    </>
  );
}
